(()=>{var q1=0,Up=1,X1=2;var $0=1,td=2,Ds=3,hr=0,Yn=1,oi=2,us=0,fr=1,yl=2,zp=3,Fp=4,Y1=5,Fr=100,Z1=101,$1=102,J1=103,K1=104,j1=200,Q1=201,eg=202,tg=203,Au=204,Cu=205,ng=206,ig=207,sg=208,rg=209,og=210,ag=211,cg=212,lg=213,fg=214,Ru=0,Pu=1,Iu=2,Fo=3,Lu=4,Du=5,Nu=6,Uu=7,J0=0,ug=1,hg=2,ur=0,nd=1,id=2,sd=3,Xa=4,dg=5,rd=6,od=7;var K0=300,Oo=301,Bo=302,zu=303,Fu=304,Zl=306,Vr=1e3,kr=1001,Ou=1002,mi=1003,pg=1004;var Bc=1005;var ai=1006,Xf=1007;var Gi=1008;var Fs=1009,j0=1010,Q0=1011,Na=1012,ad=1013,Os=1014,fs=1015,kn=1016,cd=1017,ld=1018,ko=1020,em=35902,tm=1021,nm=1022,Hi=1023,im=1024,sm=1025,No=1026,Vo=1027,fd=1028,ud=1029,rm=1030,hd=1031;var dd=1033,ml=33776,gl=33777,xl=33778,vl=33779,Bu=35840,ku=35841,Vu=35842,Gu=35843,Hu=36196,Wu=37492,qu=37496,Xu=37808,Yu=37809,Zu=37810,$u=37811,Ju=37812,Ku=37813,ju=37814,Qu=37815,eh=37816,th=37817,nh=37818,ih=37819,sh=37820,rh=37821,_l=36492,oh=36494,ah=36495,om=36283,ch=36284,lh=36285,fh=36286;var bl=2300,uh=2301,Yf=2302,Op=2400,Bp=2401,kp=2402;var mg=3200,gg=3201;var am=0,xg=1,lr="",ni="srgb",$o="srgb-linear",$l="linear",qt="srgb";var xo=7680;var Vp=519,vg=512,_g=513,yg=514,cm=515,bg=516,Mg=517,wg=518,Sg=519,Gp=35044;var Hp="300 es",Us=2e3,Ml=2001,dr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zf=Math.PI/180,hh=180/Math.PI;function Jo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function Un(n,e,t){return Math.max(e,Math.min(t,n))}function Tg(n,e){return(n%e+e)%e}function $f(n,e,t){return(1-t)*n+t*e}function ya(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ce=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],x=s[1],_=s[4],y=s[7],E=s[2],S=s[5],R=s[8];return r[0]=o*v+a*x+c*E,r[3]=o*p+a*_+c*S,r[6]=o*m+a*y+c*R,r[1]=l*v+f*x+h*E,r[4]=l*p+f*_+h*S,r[7]=l*m+f*y+h*R,r[2]=u*v+d*x+g*E,r[5]=u*p+d*_+g*S,r[8]=u*m+d*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,g=t*h+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-f*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(f*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jf.makeScale(e,t)),this}rotate(e){return this.premultiply(Jf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jf=new At;function lm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Eg(){let n=wl("canvas");return n.style.display="block",n}var Wp={};function Ca(n){n in Wp||(Wp[n]=!0,console.warn(n))}function Ag(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Cg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ut={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===qt&&(n.r=zs(n.r),n.g=zs(n.g),n.b=zs(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===qt&&(n.r=Uo(n.r),n.g=Uo(n.g),n.b=Uo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===lr?$l:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qp=[.64,.33,.3,.6,.15,.06],Xp=[.2126,.7152,.0722],Yp=[.3127,.329],Zp=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ut.define({[$o]:{primaries:qp,whitePoint:Yp,transfer:$l,toXYZ:Zp,fromXYZ:$p,luminanceCoefficients:Xp,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:qp,whitePoint:Yp,transfer:qt,toXYZ:Zp,fromXYZ:$p,luminanceCoefficients:Xp,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}});var vo,dh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vo===void 0&&(vo=wl("canvas")),vo.width=e.width,vo.height=e.height;let i=vo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=vo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zs(t[i]/255)*255):t[i]=zs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,Sl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Jo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kf(s[o].image)):r.push(Kf(s[o]))}else r=Kf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ig=0,ci=class n extends dr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=kr,s=kr,r=ai,o=Gi,a=Hi,c=Fs,l=n.DEFAULT_ANISOTROPY,f=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Jo(),this.name="",this.source=new Sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==K0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vr:e.x=e.x-Math.floor(e.x);break;case kr:e.x=e.x<0?0:1;break;case Ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vr:e.y=e.y-Math.floor(e.y);break;case kr:e.y=e.y<0?0:1;break;case Ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=K0;ci.DEFAULT_ANISOTROPY=1;var Kt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,E=(m+1)/2,S=(f+u)/4,R=(h+v)/4,I=(g+p)/4;return _>y&&_>E?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=R/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=I/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=I/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-v)/x,this.z=(u-f)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends dr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ci(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ph{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Tl=class extends ci{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mh=class extends ci{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==u||l!==d||f!==g){let p=1-a,m=c*u+l*d+f*g+h*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let E=Math.sqrt(_),S=Math.atan2(E,m*x);p=Math.sin(p*S)/E,a=Math.sin(a*S)/E}let y=a*x;if(c=c*p+u*y,l=l*p+d*y,f=f*p+g*y,h=h*p+v*y,p===1-a){let E=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=E,l*=E,f*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+f*h+c*d-l*u,e[t+1]=c*g+f*u+l*h-a*d,e[t+2]=l*g+f*d+a*u-c*h,e[t+3]=f*g-a*h-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),u=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h-u*d*g;break;case"YXZ":this._x=u*f*h+l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h+u*d*g;break;case"ZXY":this._x=u*f*h-l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h-u*d*g;break;case"ZYX":this._x=u*f*h-l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h+u*d*g;break;case"YZX":this._x=u*f*h+l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h-u*d*g;break;case"XZY":this._x=u*f*h-l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Un(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),f=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jf.copy(this).projectOnVector(e),this.sub(jf)}reflect(e){return this.sub(jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jf=new z,Jp=new pr,Bs=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kc.copy(i.boundingBox)),kc.applyMatrix4(e.matrixWorld),this.union(kc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),Vc.subVectors(this.max,ba),_o.subVectors(e.a,ba),yo.subVectors(e.b,ba),bo.subVectors(e.c,ba),ir.subVectors(yo,_o),sr.subVectors(bo,yo),Pr.subVectors(_o,bo);let t=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Pr.z,Pr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Pr.z,0,-Pr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Pr.y,Pr.x,0];return!Qf(t,_o,yo,bo,Vc)||(t=[1,0,0,0,1,0,0,0,1],!Qf(t,_o,yo,bo,Vc))?!1:(Gc.crossVectors(ir,sr),t=[Gc.x,Gc.y,Gc.z],Qf(t,_o,yo,bo,Vc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cs=[new z,new z,new z,new z,new z,new z,new z,new z],Bi=new z,kc=new Bs,_o=new z,yo=new z,bo=new z,ir=new z,sr=new z,Pr=new z,ba=new z,Vc=new z,Gc=new z,Ir=new z;function Qf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ir.fromArray(n,r);let a=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),c=e.dot(Ir),l=t.dot(Ir),f=i.dot(Ir);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Lg=new Bs,Ma=new z,eu=new z,ks=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(eu)),this.expandByPoint(Ma.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rs=new z,tu=new z,Hc=new z,rr=new z,nu=new z,Wc=new z,iu=new z,Ua=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rs.copy(this.origin).addScaledVector(this.direction,t),Rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){tu.copy(e).add(t).multiplyScalar(.5),Hc.copy(t).sub(e).normalize(),rr.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Hc),a=rr.dot(this.direction),c=-rr.dot(Hc),l=rr.lengthSq(),f=Math.abs(1-o*o),h,u,d,g;if(f>0)if(h=o*c-a,u=o*a-c,g=r*f,h>=0)if(u>=-g)if(u<=g){let v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(tu).addScaledVector(Hc,u),d}intersectSphere(e,t){Rs.subVectors(e.center,this.origin);let i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Rs)!==null}intersectTriangle(e,t,i,s,r){nu.subVectors(t,e),Wc.subVectors(i,e),iu.crossVectors(nu,Wc);let o=this.direction.dot(iu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rr.subVectors(this.origin,e);let c=a*this.direction.dot(Wc.crossVectors(rr,Wc));if(c<0)return null;let l=a*this.direction.dot(nu.cross(rr));if(l<0||c+l>o)return null;let f=-a*rr.dot(iu);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(e,t,i,s,r,o,a,c,l,f,h,u,d,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,f,h,u,d,g,v,p)}set(e,t,i,s,r,o,a,c,l,f,h,u,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Mo.setFromMatrixColumn(e,0).length(),r=1/Mo.setFromMatrixColumn(e,1).length(),o=1/Mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*f,d=o*h,g=a*f,v=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*f,d=c*h,g=l*f,v=l*h;t[0]=u+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-g,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*f,d=c*h,g=l*f,v=l*h;t[0]=u-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*f,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*f,d=o*h,g=a*f,v=a*h;t[0]=c*f,t[4]=g*l-d,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*f,t[4]=v-u*h,t[8]=g*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=d*h+g,t[10]=u-v*h}else if(e.order==="XZY"){let u=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+v,t[5]=o*f,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*f,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dg,e,Ng)}lookAt(e,t,i){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),or.crossVectors(i,di),or.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),or.crossVectors(i,di)),or.normalize(),qc.crossVectors(di,or),s[0]=or.x,s[4]=qc.x,s[8]=di.x,s[1]=or.y,s[5]=qc.y,s[9]=di.y,s[2]=or.z,s[6]=qc.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],x=i[3],_=i[7],y=i[11],E=i[15],S=s[0],R=s[4],I=s[8],T=s[12],w=s[1],L=s[5],Y=s[9],k=s[13],$=s[2],ne=s[6],J=s[10],ue=s[14],K=s[3],_e=s[7],Ce=s[11],Ne=s[15];return r[0]=o*S+a*w+c*$+l*K,r[4]=o*R+a*L+c*ne+l*_e,r[8]=o*I+a*Y+c*J+l*Ce,r[12]=o*T+a*k+c*ue+l*Ne,r[1]=f*S+h*w+u*$+d*K,r[5]=f*R+h*L+u*ne+d*_e,r[9]=f*I+h*Y+u*J+d*Ce,r[13]=f*T+h*k+u*ue+d*Ne,r[2]=g*S+v*w+p*$+m*K,r[6]=g*R+v*L+p*ne+m*_e,r[10]=g*I+v*Y+p*J+m*Ce,r[14]=g*T+v*k+p*ue+m*Ne,r[3]=x*S+_*w+y*$+E*K,r[7]=x*R+_*L+y*ne+E*_e,r[11]=x*I+_*Y+y*J+E*Ce,r[15]=x*T+_*k+y*ue+E*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*c*h-s*l*h-r*a*u+i*l*u+s*a*d-i*c*d)+v*(+t*c*d-t*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+p*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*f-i*l*f)+m*(-s*a*f-t*c*h+t*a*u+s*o*h-i*o*u+i*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],x=h*p*l-v*u*l+v*c*d-a*p*d-h*c*m+a*u*m,_=g*u*l-f*p*l-g*c*d+o*p*d+f*c*m-o*u*m,y=f*v*l-g*h*l+g*a*d-o*v*d-f*a*m+o*h*m,E=g*h*c-f*v*c-g*a*u+o*v*u+f*a*p-o*h*p,S=t*x+i*_+s*y+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=x*R,e[1]=(v*u*r-h*p*r-v*s*d+i*p*d+h*s*m-i*u*m)*R,e[2]=(a*p*r-v*c*r+v*s*l-i*p*l-a*s*m+i*c*m)*R,e[3]=(h*c*r-a*u*r-h*s*l+i*u*l+a*s*d-i*c*d)*R,e[4]=_*R,e[5]=(f*p*r-g*u*r+g*s*d-t*p*d-f*s*m+t*u*m)*R,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*R,e[7]=(o*u*r-f*c*r+f*s*l-t*u*l-o*s*d+t*c*d)*R,e[8]=y*R,e[9]=(g*h*r-f*v*r-g*i*d+t*v*d+f*i*m-t*h*m)*R,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*m+t*a*m)*R,e[11]=(f*a*r-o*h*r-f*i*l+t*h*l+o*i*d-t*a*d)*R,e[12]=E*R,e[13]=(f*v*s-g*h*s+g*i*u-t*v*u-f*i*p+t*h*p)*R,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*p-t*a*p)*R,e[15]=(o*h*s-f*a*s+f*i*c-t*h*c-o*i*u+t*a*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,g=r*h,v=o*f,p=o*h,m=a*h,x=c*l,_=c*f,y=c*h,E=i.x,S=i.y,R=i.z;return s[0]=(1-(v+m))*E,s[1]=(d+y)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+_)*R,s[9]=(p-x)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Mo.set(s[0],s[1],s[2]).length(),o=Mo.set(s[4],s[5],s[6]).length(),a=Mo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ki.copy(this);let l=1/r,f=1/o,h=1/a;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=f,ki.elements[5]*=f,ki.elements[6]*=f,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,t.setFromRotationMatrix(ki),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Us){let c=this.elements,l=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s),d,g;if(a===Us)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ml)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Us){let c=this.elements,l=1/(t-e),f=1/(i-s),h=1/(o-r),u=(t+e)*l,d=(i+s)*f,g,v;if(a===Us)g=(o+r)*h,v=-2*h;else if(a===Ml)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Mo=new z,ki=new re,Dg=new z(0,0,0),Ng=new z(1,1,1),or=new z,qc=new z,di=new z,Kp=new re,jp=new pr,hs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jp.setFromEuler(this),this.setFromQuaternion(jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var El=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,Qp=new z,wo=new pr,Ps=new re,Xc=new z,wa=new z,zg=new z,Fg=new pr,e0=new z(1,0,0),t0=new z(0,1,0),n0=new z(0,0,1),i0={type:"added"},Og={type:"removed"},So={type:"childadded",child:null},su={type:"childremoved",child:null},On=class n extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new hs,i=new pr,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new At}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new El,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(e0,e)}rotateY(e){return this.rotateOnAxis(t0,e)}rotateZ(e){return this.rotateOnAxis(n0,e)}translateOnAxis(e,t){return Qp.copy(e).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(e0,e)}translateY(e){return this.translateOnAxis(t0,e)}translateZ(e){return this.translateOnAxis(n0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xc.copy(e):Xc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(wa,Xc,this.up):Ps.lookAt(Xc,wa,this.up),this.quaternion.setFromRotationMatrix(Ps),s&&(Ps.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(Ps),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(i0),So.child=e,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(i0),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};On.DEFAULT_UP=new z(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new z,Is=new z,ru=new z,Ls=new z,To=new z,Eo=new z,s0=new z,ou=new z,au=new z,cu=new z,lu=new Kt,fu=new Kt,uu=new Kt,Or=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vi.subVectors(s,t),Is.subVectors(i,t),ru.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(Is),c=Vi.dot(ru),l=Is.dot(Is),f=Is.dot(ru),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-a*f)*u,g=(o*f-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ls)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ls.x),c.addScaledVector(o,Ls.y),c.addScaledVector(a,Ls.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return lu.setScalar(0),fu.setScalar(0),uu.setScalar(0),lu.fromBufferAttribute(e,t),fu.fromBufferAttribute(e,i),uu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lu,r.x),o.addScaledVector(fu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(e,t,i,s){return Vi.subVectors(i,t),Is.subVectors(e,t),Vi.cross(Is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),Vi.cross(Is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;To.subVectors(s,i),Eo.subVectors(r,i),ou.subVectors(e,i);let c=To.dot(ou),l=Eo.dot(ou);if(c<=0&&l<=0)return t.copy(i);au.subVectors(e,s);let f=To.dot(au),h=Eo.dot(au);if(f>=0&&h<=f)return t.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(To,o);cu.subVectors(e,r);let d=To.dot(cu),g=Eo.dot(cu);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Eo,a);let p=f*g-d*h;if(p<=0&&h-f>=0&&d-g>=0)return s0.subVectors(r,s),a=(h-f)/(h-f+(d-g)),t.copy(s).addScaledVector(s0,a);let m=1/(p+v+u);return o=v*m,a=u*m,t.copy(i).addScaledVector(To,o).addScaledVector(Eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Yc={h:0,s:0,l:0};function hu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ut.workingColorSpace){if(e=Tg(e,1),t=Un(t,0,1),i=Un(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=hu(o,r,e+1/3),this.g=hu(o,r,e),this.b=hu(o,r,e-1/3)}return Ut.toWorkingColorSpace(this,s),this}setStyle(e,t=ni){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let i=fm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return Ut.fromWorkingColorSpace(Xn.copy(this),e),Math.round(Un(Xn.r*255,0,255))*65536+Math.round(Un(Xn.g*255,0,255))*256+Math.round(Un(Xn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(Xn.copy(this),t);let i=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=ni){Ut.fromWorkingColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,s=Xn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(Yc);let i=$f(ar.h,Yc.h,t),s=$f(ar.s,Yc.s,t),r=$f(ar.l,Yc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new at;at.NAMES=fm;var Bg=0,Vs=class extends dr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Jo(),this.name="",this.blending=fr,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Au,this.blendDst=Cu,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==hr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Au&&(i.blendSrc=this.blendSrc),this.blendDst!==Cu&&(i.blendDst=this.blendDst),this.blendEquation!==Fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ds=class extends Vs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=J0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mn=new z,Zc=new ce,gn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gp,this.updateRanges=[],this.gpuType=fs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ya(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ya(t,this.array)),t}setX(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ya(t,this.array)),t}setY(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ya(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ya(t,this.array)),t}setW(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array),s=ri(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array),s=ri(s,this.array),r=ri(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gp&&(e.usage=this.usage),e}};var Al=class extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Cl=class extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},kg=0,Mi=new re,du=new On,Ao=new z,pi=new Bs,Sa=new Bs,Nn=new z,Bt=class n extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lm(e)?Cl:Al)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new At().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(pi.min,Sa.min),pi.expandByPoint(Nn),Nn.addVectors(pi.max,Sa.max),pi.expandByPoint(Nn)):(pi.expandByPoint(Sa.min),pi.expandByPoint(Sa.max))}pi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Nn.fromBufferAttribute(a,l),c&&(Ao.fromBufferAttribute(e,l),Nn.add(Ao)),s=Math.max(s,i.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new z,c[I]=new z;let l=new z,f=new z,h=new z,u=new ce,d=new ce,g=new ce,v=new z,p=new z;function m(I,T,w){l.fromBufferAttribute(i,I),f.fromBufferAttribute(i,T),h.fromBufferAttribute(i,w),u.fromBufferAttribute(r,I),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),f.sub(l),h.sub(l),d.sub(u),g.sub(u);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(L),p.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(L),a[I].add(v),a[T].add(v),a[w].add(v),c[I].add(p),c[T].add(p),c[w].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,T=x.length;I<T;++I){let w=x[I],L=w.start,Y=w.count;for(let k=L,$=L+Y;k<$;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new z,y=new z,E=new z,S=new z;function R(I){E.fromBufferAttribute(s,I),S.copy(E);let T=a[I];_.copy(T),_.sub(E.multiplyScalar(E.dot(T))).normalize(),y.crossVectors(S,T);let L=y.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,L)}for(let I=0,T=x.length;I<T;++I){let w=x[I],L=w.start,Y=w.count;for(let k=L,$=L+Y;k<$;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,f=new z,h=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*f;for(let m=0;m<f;m++)u[g++]=l[d++]}return new gn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=e(u,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},r0=new re,Lr=new Ua,$c=new ks,o0=new z,Jc=new z,Kc=new z,jc=new z,pu=new z,Qc=new z,a0=new z,el=new z,ke=class extends On{constructor(e=new Bt,t=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(pu.fromBufferAttribute(h,e),o?Qc.addScaledVector(pu,f):Qc.addScaledVector(pu.sub(t),f))}t.add(Qc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),Lr.copy(e.ray).recast(e.near),!($c.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere($c,o0)===null||Lr.origin.distanceToSquared(o0)>(e.far-e.near)**2))&&(r0.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(r0),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,E=_;y<E;y+=3){let S=a.getX(y),R=a.getX(y+1),I=a.getX(y+2);s=tl(this,m,e,i,l,f,h,S,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let x=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=tl(this,o,e,i,l,f,h,x,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,E=_;y<E;y+=3){let S=y,R=y+1,I=y+2;s=tl(this,m,e,i,l,f,h,S,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let x=p,_=p+1,y=p+2;s=tl(this,o,e,i,l,f,h,x,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Vg(n,e,t,i,s,r,o,a){let c;if(e.side===Yn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===hr,a),c===null)return null;el.copy(a),el.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(el);return l<t.near||l>t.far?null:{distance:l,point:el.clone(),object:n}}function tl(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Jc),n.getVertexPosition(c,Kc),n.getVertexPosition(l,jc);let f=Vg(n,e,t,i,Jc,Kc,jc,a0);if(f){let h=new z;Or.getBarycoord(a0,Jc,Kc,jc,h),s&&(f.uv=Or.getInterpolatedAttribute(s,a,c,l,h,new ce)),r&&(f.uv1=Or.getInterpolatedAttribute(r,a,c,l,h,new ce)),o&&(f.normal=Or.getInterpolatedAttribute(o,a,c,l,h,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new z,materialIndex:0};Or.getNormal(Jc,Kc,jc,u.normal),f.face=u,f.barycoord=h}return f}var wi=class n extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(h,2));function g(v,p,m,x,_,y,E,S,R,I,T){let w=y/R,L=E/I,Y=y/2,k=E/2,$=S/2,ne=R+1,J=I+1,ue=0,K=0,_e=new z;for(let Ce=0;Ce<J;Ce++){let Ne=Ce*L-k;for(let it=0;it<ne;it++){let wt=it*w-Y;_e[v]=wt*x,_e[p]=Ne*_,_e[m]=$,l.push(_e.x,_e.y,_e.z),_e[v]=0,_e[p]=0,_e[m]=S>0?1:-1,f.push(_e.x,_e.y,_e.z),h.push(it/R),h.push(1-Ce/I),ue+=1}}for(let Ce=0;Ce<I;Ce++)for(let Ne=0;Ne<R;Ne++){let it=u+Ne+ne*Ce,wt=u+Ne+ne*(Ce+1),oe=u+(Ne+1)+ne*(Ce+1),ye=u+(Ne+1)+ne*Ce;c.push(it,wt,ye),c.push(wt,oe,ye),K+=6}a.addGroup(d,K,T),d+=K,u+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Go(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=Go(n[t]);for(let s in i)e[s]=i[s]}return e}function Gg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function um(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var mr={clone:Go,merge:ti},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends Vs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Go(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Rl=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new z,c0=new ce,l0=new ce,ii=class extends Rl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hh*2*Math.atan(Math.tan(Zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,c0,l0),t.subVectors(l0,c0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zf*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Co=-90,Ro=1,gh=class extends On{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ii(Co,Ro,e,t);s.layers=this.layers,this.add(s);let r=new ii(Co,Ro,e,t);r.layers=this.layers,this.add(r);let o=new ii(Co,Ro,e,t);o.layers=this.layers,this.add(o);let a=new ii(Co,Ro,e,t);a.layers=this.layers,this.add(a);let c=new ii(Co,Ro,e,t);c.layers=this.layers,this.add(c);let l=new ii(Co,Ro,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Us)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ml)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Pl=class extends ci{constructor(e,t,i,s,r,o,a,c,l,f){e=e!==void 0?e:[],t=t!==void 0?t:Oo,super(e,t,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xh=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Pl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:us});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=ai),new gh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},mu=new z,qg=new z,Xg=new At,Ns=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mu.subVectors(i,t).cross(qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(mu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xg.getNormalMatrix(e),s=this.coplanarPoint(mu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dr=new ks,nl=new z,za=class{constructor(e=new Ns,t=new Ns,i=new Ns,s=new Ns,r=new Ns,o=new Ns){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Us){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],h=s[6],u=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],x=s[13],_=s[14],y=s[15];if(i[0].setComponents(c-r,u-l,p-d,y-m).normalize(),i[1].setComponents(c+r,u+l,p+d,y+m).normalize(),i[2].setComponents(c+o,u+f,p+g,y+x).normalize(),i[3].setComponents(c-o,u-f,p-g,y-x).normalize(),i[4].setComponents(c-a,u-h,p-v,y-_).normalize(),t===Us)i[5].setComponents(c+a,u+h,p+v,y+_).normalize();else if(t===Ml)i[5].setComponents(a,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(nl.x=s.normal.x>0?e.max.x:e.min.x,nl.y=s.normal.y>0?e.max.y:e.min.y,nl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Yg(n){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<h.length;d++){let g=h[u],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];n.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gr=class n extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=e/a,u=t/c,d=[],g=[],v=[],p=[];for(let m=0;m<f;m++){let x=m*u-o;for(let _=0;_<l;_++){let y=_*h-r;g.push(y,-x,0),v.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let _=x+l*m,y=x+l*(m+1),E=x+1+l*(m+1),S=x+1+l*m;d.push(_,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e2=`#ifdef USE_AOMAP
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
#endif`,t2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n2=`#ifdef USE_BATCHING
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
#endif`,i2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a2=`#ifdef USE_IRIDESCENCE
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
#endif`,c2=`#ifdef USE_BUMPMAP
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
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x2=`#define PI 3.141592653589793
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
} // validated`,v2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_2=`vec3 transformedNormal = objectNormal;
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
#endif`,y2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S2="gl_FragColor = linearToOutputTexel( gl_FragColor );",T2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C2=`#ifdef USE_ENVMAP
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
#endif`,R2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P2=`#ifdef USE_ENVMAP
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
#endif`,I2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U2=`#ifdef USE_GRADIENTMAP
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
}`,z2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B2=`uniform bool receiveShadow;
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
#endif`,k2=`#ifdef USE_ENVMAP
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
#endif`,V2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q2=`PhysicalMaterial material;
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
#endif`,X2=`struct PhysicalMaterial {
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
}`,Y2=`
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
#endif`,Z2=`#if defined( RE_IndirectDiffuse )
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
#endif`,$2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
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
}`,ev=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,cv=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,_v=`#define TOON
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
}`,yv=`#define TOON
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
}`,bv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Zg,alphahash_pars_fragment:$g,alphamap_fragment:Jg,alphamap_pars_fragment:Kg,alphatest_fragment:jg,alphatest_pars_fragment:Qg,aomap_fragment:e2,aomap_pars_fragment:t2,batching_pars_vertex:n2,batching_vertex:i2,begin_vertex:s2,beginnormal_vertex:r2,bsdfs:o2,iridescence_fragment:a2,bumpmap_pars_fragment:c2,clipping_planes_fragment:l2,clipping_planes_pars_fragment:f2,clipping_planes_pars_vertex:u2,clipping_planes_vertex:h2,color_fragment:d2,color_pars_fragment:p2,color_pars_vertex:m2,color_vertex:g2,common:x2,cube_uv_reflection_fragment:v2,defaultnormal_vertex:_2,displacementmap_pars_vertex:y2,displacementmap_vertex:b2,emissivemap_fragment:M2,emissivemap_pars_fragment:w2,colorspace_fragment:S2,colorspace_pars_fragment:T2,envmap_fragment:E2,envmap_common_pars_fragment:A2,envmap_pars_fragment:C2,envmap_pars_vertex:R2,envmap_physical_pars_fragment:k2,envmap_vertex:P2,fog_vertex:I2,fog_pars_vertex:L2,fog_fragment:D2,fog_pars_fragment:N2,gradientmap_pars_fragment:U2,lightmap_pars_fragment:z2,lights_lambert_fragment:F2,lights_lambert_pars_fragment:O2,lights_pars_begin:B2,lights_toon_fragment:V2,lights_toon_pars_fragment:G2,lights_phong_fragment:H2,lights_phong_pars_fragment:W2,lights_physical_fragment:q2,lights_physical_pars_fragment:X2,lights_fragment_begin:Y2,lights_fragment_maps:Z2,lights_fragment_end:$2,logdepthbuf_fragment:J2,logdepthbuf_pars_fragment:K2,logdepthbuf_pars_vertex:j2,logdepthbuf_vertex:Q2,map_fragment:ex,map_pars_fragment:tx,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ox,morphcolor_vertex:ax,morphnormal_vertex:cx,morphtarget_pars_vertex:lx,morphtarget_vertex:fx,normal_fragment_begin:ux,normal_fragment_maps:hx,normal_pars_fragment:dx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:_x,iridescence_pars_fragment:yx,opaque_fragment:bx,packing:Mx,premultiplied_alpha_fragment:wx,project_vertex:Sx,dithering_fragment:Tx,dithering_pars_fragment:Ex,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Px,shadowmap_vertex:Ix,shadowmask_pars_fragment:Lx,skinbase_vertex:Dx,skinning_pars_vertex:Nx,skinning_vertex:Ux,skinnormal_vertex:zx,specularmap_fragment:Fx,specularmap_pars_fragment:Ox,tonemapping_fragment:Bx,tonemapping_pars_fragment:kx,transmission_fragment:Vx,transmission_pars_fragment:Gx,uv_pars_fragment:Hx,uv_pars_vertex:Wx,uv_vertex:qx,worldpos_vertex:Xx,background_vert:Yx,background_frag:Zx,backgroundCube_vert:$x,backgroundCube_frag:Jx,cube_vert:Kx,cube_frag:jx,depth_vert:Qx,depth_frag:ev,distanceRGBA_vert:tv,distanceRGBA_frag:nv,equirect_vert:iv,equirect_frag:sv,linedashed_vert:rv,linedashed_frag:ov,meshbasic_vert:av,meshbasic_frag:cv,meshlambert_vert:lv,meshlambert_frag:fv,meshmatcap_vert:uv,meshmatcap_frag:hv,meshnormal_vert:dv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:xv,meshphysical_frag:vv,meshtoon_vert:_v,meshtoon_frag:yv,points_vert:bv,points_frag:Mv,shadow_vert:wv,shadow_frag:Sv,sprite_vert:Tv,sprite_frag:Ev},Fe={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ls={basic:{uniforms:ti([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:ti([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new at(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:ti([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:ti([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:ti([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new at(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:ti([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:ti([Fe.points,Fe.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:ti([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:ti([Fe.common,Fe.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:ti([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:ti([Fe.sprite,Fe.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:ti([Fe.common,Fe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:ti([Fe.lights,Fe.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};ls.physical={uniforms:ti([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var il={r:0,b:0,g:0},Nr=new hs,Av=new re;function Cv(n,e,t,i,s,r,o){let a=new at(0),c=r===!0?0:1,l,f,h=null,u=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1,y=g(x);y===null?m(a,c):y&&y.isColor&&(m(y,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===Zl)?(f===void 0&&(f=new ke(new wi(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Go(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Nr.copy(_.backgroundRotation),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Nr)),f.material.toneMapped=Ut.getTransfer(y.colorSpace)!==qt,(h!==y||u!==y.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ke(new Gr(2,2),new Xt({name:"BackgroundMaterial",uniforms:Go(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(y.colorSpace)!==qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(il,um(n)),i.buffers.color.setClear(il.r,il.g,il.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:p}}function Rv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(w,L,Y,k,$){let ne=!1,J=h(k,Y,L);r!==J&&(r=J,l(r.object)),ne=d(w,k,Y,$),ne&&g(w,k,Y,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,y(w,L,Y,k),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function f(w){return n.deleteVertexArray(w)}function h(w,L,Y){let k=Y.wireframe===!0,$=i[w.id];$===void 0&&($={},i[w.id]=$);let ne=$[L.id];ne===void 0&&(ne={},$[L.id]=ne);let J=ne[k];return J===void 0&&(J=u(c()),ne[k]=J),J}function u(w){let L=[],Y=[],k=[];for(let $=0;$<t;$++)L[$]=0,Y[$]=0,k[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:Y,attributeDivisors:k,object:w,attributes:{},index:null}}function d(w,L,Y,k){let $=r.attributes,ne=L.attributes,J=0,ue=Y.getAttributes();for(let K in ue)if(ue[K].location>=0){let Ce=$[K],Ne=ne[K];if(Ne===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Ne=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Ne=w.instanceColor)),Ce===void 0||Ce.attribute!==Ne||Ne&&Ce.data!==Ne.data)return!0;J++}return r.attributesNum!==J||r.index!==k}function g(w,L,Y,k){let $={},ne=L.attributes,J=0,ue=Y.getAttributes();for(let K in ue)if(ue[K].location>=0){let Ce=ne[K];Ce===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Ce=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Ce=w.instanceColor));let Ne={};Ne.attribute=Ce,Ce&&Ce.data&&(Ne.data=Ce.data),$[K]=Ne,J++}r.attributes=$,r.attributesNum=J,r.index=k}function v(){let w=r.newAttributes;for(let L=0,Y=w.length;L<Y;L++)w[L]=0}function p(w){m(w,0)}function m(w,L){let Y=r.newAttributes,k=r.enabledAttributes,$=r.attributeDivisors;Y[w]=1,k[w]===0&&(n.enableVertexAttribArray(w),k[w]=1),$[w]!==L&&(n.vertexAttribDivisor(w,L),$[w]=L)}function x(){let w=r.newAttributes,L=r.enabledAttributes;for(let Y=0,k=L.length;Y<k;Y++)L[Y]!==w[Y]&&(n.disableVertexAttribArray(Y),L[Y]=0)}function _(w,L,Y,k,$,ne,J){J===!0?n.vertexAttribIPointer(w,L,Y,$,ne):n.vertexAttribPointer(w,L,Y,k,$,ne)}function y(w,L,Y,k){v();let $=k.attributes,ne=Y.getAttributes(),J=L.defaultAttributeValues;for(let ue in ne){let K=ne[ue];if(K.location>=0){let _e=$[ue];if(_e===void 0&&(ue==="instanceMatrix"&&w.instanceMatrix&&(_e=w.instanceMatrix),ue==="instanceColor"&&w.instanceColor&&(_e=w.instanceColor)),_e!==void 0){let Ce=_e.normalized,Ne=_e.itemSize,it=e.get(_e);if(it===void 0)continue;let wt=it.buffer,oe=it.type,ye=it.bytesPerElement,ve=oe===n.INT||oe===n.UNSIGNED_INT||_e.gpuType===ad;if(_e.isInterleavedBufferAttribute){let he=_e.data,be=he.stride,Ye=_e.offset;if(he.isInstancedInterleavedBuffer){for(let Ze=0;Ze<K.locationSize;Ze++)m(K.location+Ze,he.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ze=0;Ze<K.locationSize;Ze++)p(K.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let Ze=0;Ze<K.locationSize;Ze++)_(K.location+Ze,Ne/K.locationSize,oe,Ce,be*ye,(Ye+Ne/K.locationSize*Ze)*ye,ve)}else{if(_e.isInstancedBufferAttribute){for(let he=0;he<K.locationSize;he++)m(K.location+he,_e.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let he=0;he<K.locationSize;he++)p(K.location+he);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let he=0;he<K.locationSize;he++)_(K.location+he,Ne/K.locationSize,oe,Ce,Ne*ye,Ne/K.locationSize*he*ye,ve)}}else if(J!==void 0){let Ce=J[ue];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(K.location,Ce);break;case 3:n.vertexAttrib3fv(K.location,Ce);break;case 4:n.vertexAttrib4fv(K.location,Ce);break;default:n.vertexAttrib1fv(K.location,Ce)}}}}x()}function E(){I();for(let w in i){let L=i[w];for(let Y in L){let k=L[Y];for(let $ in k)f(k[$].object),delete k[$];delete L[Y]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let L=i[w.id];for(let Y in L){let k=L[Y];for(let $ in k)f(k[$].object),delete k[$];delete L[Y]}delete i[w.id]}function R(w){for(let L in i){let Y=i[L];if(Y[w.id]===void 0)continue;let k=Y[w.id];for(let $ in k)f(k[$].object),delete k[$];delete Y[w.id]}}function I(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Pv(n,e,t){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),t.update(f,i,h))}function a(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let g=0;g<h;g++)d+=f[g];t.update(d,i,1)}function c(l,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],f[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=f[v]*u[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Iv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Hi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Fs&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fs&&!I)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:E,maxSamples:S}}function Lv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ns,a=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?f(null):l();else{let x=r?0:i,_=x*4,y=m.clippingState||null;c.value=y,y=f(g,u,_,d);for(let E=0;E!==_;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=d+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=d;_!==v;++_,y+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Dv(n){let e=new WeakMap;function t(o,a){return a===zu?o.mapping=Oo:a===Fu&&(o.mapping=Bo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zu||a===Fu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xh(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ho=class extends Rl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lo=4,f0=[.125,.215,.35,.446,.526,.582],Br=20,gu=new Ho,u0=new at,xu=null,vu=0,_u=0,yu=!1,zr=(1+Math.sqrt(5))/2,Po=1/zr,h0=[new z(-zr,Po,0),new z(zr,Po,0),new z(-Po,0,zr),new z(Po,0,zr),new z(0,zr,-Po),new z(0,zr,Po),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){xu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xu,vu,_u),this._renderer.xr.enabled=yu,e.scissorTest=!1,sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oo||e.mapping===Bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:kn,format:Hi,colorSpace:$o,depthBuffer:!1},s=d0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=d0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nv(r)),this._blurMaterial=Uv(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,gu)}_sceneToCubeUV(e,t,i,s){let a=new ii(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(u0),f.toneMapping=ur,f.autoClear=!1;let d=new ds({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),g=new ke(new wi,d),v=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,v=!0):(d.color.copy(u0),v=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;sl(s,x*_,m>2?_:0,_,_),f.setRenderTarget(s),v&&f.render(g,a),f.render(e,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Oo||e.mapping===Bo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=p0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,gu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=h0[(s-r-1)%h0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new ke(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Br-1),v=r/g,p=isFinite(r)?1+Math.floor(f*v):Br;p>Br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Br}`);let m=[],x=0;for(let R=0;R<Br;++R){let I=R/v,T=Math.exp(-I*I/2);m.push(T),R===0?x+=T:R<p&&(x+=2*T)}for(let R=0;R<m.length;R++)m[R]=m[R]/x;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-i;let y=this._sizeLods[s],E=3*y*(s>_-Lo?s-_+Lo:0),S=4*(this._cubeSize-y);sl(t,E,S,3*y,2*y),c.setRenderTarget(t),c.render(h,gu)}};function Nv(n){let e=[],t=[],i=[],s=n,r=n-Lo+1+f0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Lo?c=f0[o-n+Lo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*d),_=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let S=0;S<d;S++){let R=S%3*2/3-1,I=S>2?0:-1,T=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];x.set(T,v*g*S),_.set(u,p*g*S);let w=[S,S,S,S,S,S];y.set(w,m*g*S)}let E=new Bt;E.setAttribute("position",new gn(x,v)),E.setAttribute("uv",new gn(_,p)),E.setAttribute("faceIndex",new gn(y,m)),e.push(E),s>Lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function d0(n,e,t){let i=new xn(n,e,t);return i.texture.mapping=Zl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Uv(n,e,t){let i=new Float32Array(Br),s=new z(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pd(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function p0(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pd(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function m0(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function pd(){return`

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
	`}function zv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===zu||c===Fu,f=c===Oo||c===Bo;if(l||f){let h=e.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Wo(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new Wo(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Fv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ca("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ov(n,e,t,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let v=d[g];for(let p=0,m=v.length;p<m;p++)e.update(v[p],n.ARRAY_BUFFER)}}function l(h){let u=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){let E=x[_+0],S=x[_+1],R=x[_+2];u.push(E,S,S,R,R,E)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let E=_+0,S=_+1,R=_+2;u.push(E,S,S,R,R,E)}}else return;let p=new(lm(u)?Cl:Al)(u,1);p.version=v;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function Bv(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function l(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),t.update(d,i,g))}function f(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function h(u,d,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=d[x]*v[x];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function kv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Vv(n,e,t){let i=new WeakMap,s=new Kt;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*E*4*h),R=new Tl(S,y,E,h);R.type=fs,R.needsUpdate=!0;let I=_*4;for(let w=0;w<h;w++){let L=p[w],Y=m[w],k=x[w],$=y*E*4*w;for(let ne=0;ne<L.count;ne++){let J=ne*I;d===!0&&(s.fromBufferAttribute(L,ne),S[$+J+0]=s.x,S[$+J+1]=s.y,S[$+J+2]=s.z,S[$+J+3]=0),g===!0&&(s.fromBufferAttribute(Y,ne),S[$+J+4]=s.x,S[$+J+5]=s.y,S[$+J+6]=s.z,S[$+J+7]=0),v===!0&&(s.fromBufferAttribute(k,ne),S[$+J+8]=s.x,S[$+J+9]=s.y,S[$+J+10]=s.z,S[$+J+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:R,size:new ce(y,E)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Gv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var qo=class extends ci{constructor(e,t,i,s,r,o,a,c,l,f=No){if(f!==No&&f!==Vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===No&&(i=Os),i===void 0&&f===Vo&&(i=ko),super(null,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mi,this.minFilter=c!==void 0?c:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dm=new ci,g0=new qo(1,1),pm=new Tl,mm=new mh,gm=new Pl,x0=[],v0=[],_0=new Float32Array(16),y0=new Float32Array(9),b0=new Float32Array(4);function Ko(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=x0[s];if(r===void 0&&(r=new Float32Array(s),x0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jl(n,e){let t=v0[e];t===void 0&&(t=new Int32Array(e),v0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function Yv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;b0.set(i),n.uniformMatrix2fv(this.addr,!1,b0),Cn(t,i)}}function Zv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;y0.set(i),n.uniformMatrix3fv(this.addr,!1,y0),Cn(t,i)}}function $v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;_0.set(i),n.uniformMatrix4fv(this.addr,!1,_0),Cn(t,i)}}function Jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function e_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function s_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(g0.compareFunction=cm,r=g0):r=dm,t.setTexture2D(e||r,s)}function r_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mm,s)}function o_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||gm,s)}function a_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pm,s)}function c_(n){switch(n){case 5126:return Hv;case 35664:return Wv;case 35665:return qv;case 35666:return Xv;case 35674:return Yv;case 35675:return Zv;case 35676:return $v;case 5124:case 35670:return Jv;case 35667:case 35671:return Kv;case 35668:case 35672:return jv;case 35669:case 35673:return Qv;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(n,e){n.uniform1fv(this.addr,e)}function f_(n,e){let t=Ko(e,this.size,2);n.uniform2fv(this.addr,t)}function u_(n,e){let t=Ko(e,this.size,3);n.uniform3fv(this.addr,t)}function h_(n,e){let t=Ko(e,this.size,4);n.uniform4fv(this.addr,t)}function d_(n,e){let t=Ko(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p_(n,e){let t=Ko(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m_(n,e){let t=Ko(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g_(n,e){n.uniform1iv(this.addr,e)}function x_(n,e){n.uniform2iv(this.addr,e)}function v_(n,e){n.uniform3iv(this.addr,e)}function __(n,e){n.uniform4iv(this.addr,e)}function y_(n,e){n.uniform1uiv(this.addr,e)}function b_(n,e){n.uniform2uiv(this.addr,e)}function M_(n,e){n.uniform3uiv(this.addr,e)}function w_(n,e){n.uniform4uiv(this.addr,e)}function S_(n,e,t){let i=this.cache,s=e.length,r=Jl(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||dm,r[o])}function T_(n,e,t){let i=this.cache,s=e.length,r=Jl(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||mm,r[o])}function E_(n,e,t){let i=this.cache,s=e.length,r=Jl(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||gm,r[o])}function A_(n,e,t){let i=this.cache,s=e.length,r=Jl(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pm,r[o])}function C_(n){switch(n){case 5126:return l_;case 35664:return f_;case 35665:return u_;case 35666:return h_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return x_;case 35668:case 35672:return v_;case 35669:case 35673:return __;case 5125:return y_;case 36294:return b_;case 36295:return M_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return A_}}var vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},_h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C_(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},bu=/(\w+)(\])?(\[|\.)?/g;function M0(n,e){n.seq.push(e),n.map[e.id]=e}function R_(n,e,t){let i=n.name,s=i.length;for(bu.lastIndex=0;;){let r=bu.exec(i),o=bu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){M0(t,l===void 0?new vh(a,n,e):new _h(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new yh(a),M0(t,h)),t=h}}}var zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);R_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function w0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P_=37297,I_=0;function L_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var S0=new At;function D_(n){Ut._getMatrix(S0,Ut.workingColorSpace,n);let e=`mat3( ${S0.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(n)){case $l:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function T0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+L_(n.getShaderSource(e),o)}else return s}function N_(n,e){let t=D_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function U_(n,e){let t;switch(e){case nd:t="Linear";break;case id:t="Reinhard";break;case sd:t="Cineon";break;case Xa:t="ACESFilmic";break;case rd:t="AgX";break;case od:t="Neutral";break;case dg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new z;function z_(){Ut.getLuminanceCoefficients(rl);let n=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function O_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function B_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ra(n){return n!==""}function E0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function A0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(n){return n.replace(k_,G_)}var V_=new Map;function G_(n,e){let t=Rt[e];if(t===void 0){let i=V_.get(e);if(i!==void 0)t=Rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bh(t)}var H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(n){return n.replace(H_,W_)}function W_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function R0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===td?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ds&&(e="SHADOWMAP_TYPE_VSM"),e}function X_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Oo:case Bo:e="ENVMAP_TYPE_CUBE";break;case Zl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Bo&&(e="ENVMAP_MODE_REFRACTION"),e}function Z_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case J0:e="ENVMAP_BLENDING_MULTIPLY";break;case ug:e="ENVMAP_BLENDING_MIX";break;case hg:e="ENVMAP_BLENDING_ADD";break}return e}function $_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function J_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=q_(t),l=X_(t),f=Y_(t),h=Z_(t),u=$_(t),d=F_(t),g=O_(r),v=s.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(p=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?Rt.tonemapping_pars_fragment:"",t.toneMapping!==ur?U_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,N_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=bh(o),o=E0(o,t),o=A0(o,t),a=bh(a),a=E0(a,t),a=A0(a,t),o=C0(o),a=C0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+p+o,y=x+m+a,E=w0(s,s.VERTEX_SHADER,_),S=w0(s,s.FRAGMENT_SHADER,y);s.attachShader(v,E),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(L){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(E).trim(),$=s.getShaderInfoLog(S).trim(),ne=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,S);else{let ue=T0(s,E,"vertex"),K=T0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+ue+`
`+K)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(k===""||$==="")&&(J=!1);J&&(L.diagnostics={runnable:ne,programLog:Y,vertexShader:{log:k,prefix:p},fragmentShader:{log:$,prefix:m}})}s.deleteShader(E),s.deleteShader(S),I=new zo(s,v),T=B_(s,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,P_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}var K_=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wh(e),t.set(e,i)),i}},wh=class{constructor(e){this.id=K_++,this.code=e,this.usedTimes=0}};function j_(n,e,t,i,s,r,o){let a=new El,c=new Mh,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function p(T,w,L,Y,k){let $=Y.fog,ne=k.geometry,J=T.isMeshStandardMaterial?Y.environment:null,ue=(T.isMeshStandardMaterial?t:e).get(T.envMap||J),K=ue&&ue.mapping===Zl?ue.image.height:null,_e=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let Ce=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ne=Ce!==void 0?Ce.length:0,it=0;ne.morphAttributes.position!==void 0&&(it=1),ne.morphAttributes.normal!==void 0&&(it=2),ne.morphAttributes.color!==void 0&&(it=3);let wt,oe,ye,ve;if(_e){let $t=ls[_e];wt=$t.vertexShader,oe=$t.fragmentShader}else wt=T.vertexShader,oe=T.fragmentShader,c.update(T),ye=c.getVertexShaderID(T),ve=c.getFragmentShaderID(T);let he=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ye=k.isInstancedMesh===!0,Ze=k.isBatchedMesh===!0,mt=!!T.map,ae=!!T.matcap,ge=!!ue,D=!!T.aoMap,Xe=!!T.lightMap,me=!!T.bumpMap,Oe=!!T.normalMap,Ee=!!T.displacementMap,st=!!T.emissiveMap,Ue=!!T.metalnessMap,M=!!T.roughnessMap,b=T.anisotropy>0,C=T.clearcoat>0,N=T.dispersion>0,U=T.iridescence>0,O=T.sheen>0,X=T.transmission>0,W=b&&!!T.anisotropyMap,V=C&&!!T.clearcoatMap,te=C&&!!T.clearcoatNormalMap,Z=C&&!!T.clearcoatRoughnessMap,de=U&&!!T.iridescenceMap,Se=U&&!!T.iridescenceThicknessMap,Ve=O&&!!T.sheenColorMap,Re=O&&!!T.sheenRoughnessMap,St=!!T.specularMap,Mt=!!T.specularColorMap,Zt=!!T.specularIntensityMap,B=X&&!!T.transmissionMap,Be=X&&!!T.thicknessMap,ie=!!T.gradientMap,fe=!!T.alphaMap,Ge=T.alphaTest>0,ze=!!T.alphaHash,gt=!!T.extensions,tn=ur;T.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(tn=n.toneMapping);let Dn={shaderID:_e,shaderType:T.type,shaderName:T.name,vertexShader:wt,fragmentShader:oe,defines:T.defines,customVertexShaderID:ye,customFragmentShaderID:ve,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Ze,batchingColor:Ze&&k._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&k.instanceColor!==null,instancingMorph:Ye&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:$o,alphaToCoverage:!!T.alphaToCoverage,map:mt,matcap:ae,envMap:ge,envMapMode:ge&&ue.mapping,envMapCubeUVHeight:K,aoMap:D,lightMap:Xe,bumpMap:me,normalMap:Oe,displacementMap:u&&Ee,emissiveMap:st,normalMapObjectSpace:Oe&&T.normalMapType===xg,normalMapTangentSpace:Oe&&T.normalMapType===am,metalnessMap:Ue,roughnessMap:M,anisotropy:b,anisotropyMap:W,clearcoat:C,clearcoatMap:V,clearcoatNormalMap:te,clearcoatRoughnessMap:Z,dispersion:N,iridescence:U,iridescenceMap:de,iridescenceThicknessMap:Se,sheen:O,sheenColorMap:Ve,sheenRoughnessMap:Re,specularMap:St,specularColorMap:Mt,specularIntensityMap:Zt,transmission:X,transmissionMap:B,thicknessMap:Be,gradientMap:ie,opaque:T.transparent===!1&&T.blending===fr&&T.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ge,alphaHash:ze,combine:T.combine,mapUv:mt&&v(T.map.channel),aoMapUv:D&&v(T.aoMap.channel),lightMapUv:Xe&&v(T.lightMap.channel),bumpMapUv:me&&v(T.bumpMap.channel),normalMapUv:Oe&&v(T.normalMap.channel),displacementMapUv:Ee&&v(T.displacementMap.channel),emissiveMapUv:st&&v(T.emissiveMap.channel),metalnessMapUv:Ue&&v(T.metalnessMap.channel),roughnessMapUv:M&&v(T.roughnessMap.channel),anisotropyMapUv:W&&v(T.anisotropyMap.channel),clearcoatMapUv:V&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(T.sheenRoughnessMap.channel),specularMapUv:St&&v(T.specularMap.channel),specularColorMapUv:Mt&&v(T.specularColorMap.channel),specularIntensityMapUv:Zt&&v(T.specularIntensityMap.channel),transmissionMapUv:B&&v(T.transmissionMap.channel),thicknessMapUv:Be&&v(T.thicknessMap.channel),alphaMapUv:fe&&v(T.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Oe||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!ne.attributes.uv&&(mt||fe),fog:!!$,useFog:T.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:be,skinning:k.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:tn,decodeVideoTexture:mt&&T.map.isVideoTexture===!0&&Ut.getTransfer(T.map.colorSpace)===qt,decodeVideoTextureEmissive:st&&T.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(T.emissiveMap.colorSpace)===qt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===oi,flipSided:T.side===Yn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:gt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&T.extensions.multiDraw===!0||Ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Dn.vertexUv1s=l.has(1),Dn.vertexUv2s=l.has(2),Dn.vertexUv3s=l.has(3),l.clear(),Dn}function m(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)w.push(L),w.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(x(w,T),_(w,T),w.push(n.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function x(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function _(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let w=g[T.type],L;if(w){let Y=ls[w];L=mr.clone(Y.uniforms)}else L=T.uniforms;return L}function E(T,w){let L;for(let Y=0,k=f.length;Y<k;Y++){let $=f[Y];if($.cacheKey===w){L=$,++L.usedTimes;break}}return L===void 0&&(L=new J_(n,w,T,r),f.push(L)),L}function S(T){if(--T.usedTimes===0){let w=f.indexOf(T);f[w]=f[f.length-1],f.pop(),T.destroy()}}function R(T){c.remove(T)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:f,dispose:I}}function Q_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ey(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function P0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function I0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,u,d,g,v,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),e++,m}function a(h,u,d,g,v,p){let m=o(h,u,d,g,v,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(h,u,d,g,v,p){let m=o(h,u,d,g,v,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(h,u){t.length>1&&t.sort(h||ey),i.length>1&&i.sort(u||P0),s.length>1&&s.sort(u||P0)}function f(){for(let h=e,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function ty(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new I0,n.set(i,[o])):s>=r.length?(o=new I0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ny(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new at};break;case"SpotLight":t={position:new z,direction:new z,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function iy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var sy=0;function ry(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function oy(n){let e=new ny,t=iy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new re,o=new re;function a(l){let f=0,h=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,x=0,_=0,y=0,E=0,S=0,R=0;l.sort(ry);for(let T=0,w=l.length;T<w;T++){let L=l[T],Y=L.color,k=L.intensity,$=L.distance,ne=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=Y.r*k,h+=Y.g*k,u+=Y.b*k;else if(L.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(L.sh.coefficients[J],k);R++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ue=L.shadow,K=t.get(L);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=ne,i.directionalShadowMatrix[d]=L.shadow.matrix,x++}i.directional[d]=J,d++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(Y).multiplyScalar(k),J.distance=$,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[v]=J;let ue=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,ue.updateMatrices(L),L.castShadow&&S++),i.spotLightMatrix[v]=ue.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=ne,y++}v++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(Y).multiplyScalar(k),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=J,p++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let ue=L.shadow,K=t.get(L);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,K.shadowCameraNear=ue.camera.near,K.shadowCameraFar=ue.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=J,g++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(k),J.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[m]=J,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==x||I.numPointShadows!==_||I.numSpotShadows!==y||I.numSpotMaps!==E||I.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,I.directionalLength=d,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=x,I.numPointShadows=_,I.numSpotShadows=y,I.numSpotMaps=E,I.numLightProbes=R,i.version=sy++)}function c(l,f){let h=0,u=0,d=0,g=0,v=0,p=f.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let _=l[m];if(_.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),h++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function L0(n){let e=new oy(n),t=[],i=[];function s(f){l.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ay(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new L0(n),e.set(s,[a])):r>=o.length?(a=new L0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sh=class extends Vs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Th=class extends Vs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function fy(n,e,t){let i=new za,s=new ce,r=new ce,o=new Kt,a=new Sh({depthPacking:gg}),c=new Th,l={},f=t.maxTextureSize,h={[hr]:Yn,[Yn]:hr,[oi]:oi},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:cy,fragmentShader:ly}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$0;let m=this.type;this.render=function(S,R,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let T=n.getRenderTarget(),w=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(us),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let k=m!==Ds&&this.type===Ds,$=m===Ds&&this.type!==Ds;for(let ne=0,J=S.length;ne<J;ne++){let ue=S[ne],K=ue.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let _e=K.getFrameExtents();if(s.multiply(_e),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/_e.x),s.x=r.x*_e.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/_e.y),s.y=r.y*_e.y,K.mapSize.y=r.y)),K.map===null||k===!0||$===!0){let Ne=this.type!==Ds?{minFilter:mi,magFilter:mi}:{};K.map!==null&&K.map.dispose(),K.map=new xn(s.x,s.y,Ne),K.map.texture.name=ue.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let Ce=K.getViewportCount();for(let Ne=0;Ne<Ce;Ne++){let it=K.getViewport(Ne);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),Y.viewport(o),K.updateMatrices(ue,Ne),i=K.getFrustum(),y(R,I,K.camera,ue,this.type)}K.isPointLightShadow!==!0&&this.type===Ds&&x(K,I),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,w,L)};function x(S,R){let I=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,I,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,I,d,v,null)}function _(S,R,I,T){let w=null,L=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)w=L;else if(w=I.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let Y=w.uuid,k=R.uuid,$=l[Y];$===void 0&&($={},l[Y]=$);let ne=$[k];ne===void 0&&(ne=w.clone(),$[k]=ne,R.addEventListener("dispose",E)),w=ne}if(w.visible=R.visible,w.wireframe=R.wireframe,T===Ds?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:h[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Y=n.properties.get(w);Y.light=I}return w}function y(S,R,I,T,w){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Ds)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let k=e.update(S),$=S.material;if(Array.isArray($)){let ne=k.groups;for(let J=0,ue=ne.length;J<ue;J++){let K=ne[J],_e=$[K.materialIndex];if(_e&&_e.visible){let Ce=_(S,_e,T,w);S.onBeforeShadow(n,S,R,I,k,Ce,K),n.renderBufferDirect(I,null,k,Ce,S,K),S.onAfterShadow(n,S,R,I,k,Ce,K)}}}else if($.visible){let ne=_(S,$,T,w);S.onBeforeShadow(n,S,R,I,k,ne,null),n.renderBufferDirect(I,null,k,ne,S,null),S.onAfterShadow(n,S,R,I,k,ne,null)}}let Y=S.children;for(let k=0,$=Y.length;k<$;k++)y(Y[k],R,I,T,w)}function E(S){S.target.removeEventListener("dispose",E);for(let I in l){let T=l[I],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var uy={[Ru]:Pu,[Iu]:Nu,[Lu]:Uu,[Fo]:Du,[Pu]:Ru,[Nu]:Iu,[Uu]:Lu,[Du]:Fo};function hy(n,e){function t(){let B=!1,Be=new Kt,ie=null,fe=new Kt(0,0,0,0);return{setMask:function(Ge){ie!==Ge&&!B&&(n.colorMask(Ge,Ge,Ge,Ge),ie=Ge)},setLocked:function(Ge){B=Ge},setClear:function(Ge,ze,gt,tn,Dn){Dn===!0&&(Ge*=tn,ze*=tn,gt*=tn),Be.set(Ge,ze,gt,tn),fe.equals(Be)===!1&&(n.clearColor(Ge,ze,gt,tn),fe.copy(Be))},reset:function(){B=!1,ie=null,fe.set(-1,0,0,0)}}}function i(){let B=!1,Be=!1,ie=null,fe=null,Ge=null;return{setReversed:function(ze){if(Be!==ze){let gt=e.get("EXT_clip_control");Be?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);let tn=Ge;Ge=null,this.setClear(tn)}Be=ze},getReversed:function(){return Be},setTest:function(ze){ze?he(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(ze){ie!==ze&&!B&&(n.depthMask(ze),ie=ze)},setFunc:function(ze){if(Be&&(ze=uy[ze]),fe!==ze){switch(ze){case Ru:n.depthFunc(n.NEVER);break;case Pu:n.depthFunc(n.ALWAYS);break;case Iu:n.depthFunc(n.LESS);break;case Fo:n.depthFunc(n.LEQUAL);break;case Lu:n.depthFunc(n.EQUAL);break;case Du:n.depthFunc(n.GEQUAL);break;case Nu:n.depthFunc(n.GREATER);break;case Uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ze}},setLocked:function(ze){B=ze},setClear:function(ze){Ge!==ze&&(Be&&(ze=1-ze),n.clearDepth(ze),Ge=ze)},reset:function(){B=!1,ie=null,fe=null,Ge=null,Be=!1}}}function s(){let B=!1,Be=null,ie=null,fe=null,Ge=null,ze=null,gt=null,tn=null,Dn=null;return{setTest:function($t){B||($t?he(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function($t){Be!==$t&&!B&&(n.stencilMask($t),Be=$t)},setFunc:function($t,Fi,Es){(ie!==$t||fe!==Fi||Ge!==Es)&&(n.stencilFunc($t,Fi,Es),ie=$t,fe=Fi,Ge=Es)},setOp:function($t,Fi,Es){(ze!==$t||gt!==Fi||tn!==Es)&&(n.stencilOp($t,Fi,Es),ze=$t,gt=Fi,tn=Es)},setLocked:function($t){B=$t},setClear:function($t){Dn!==$t&&(n.clearStencil($t),Dn=$t)},reset:function(){B=!1,Be=null,ie=null,fe=null,Ge=null,ze=null,gt=null,tn=null,Dn=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,d=[],g=null,v=!1,p=null,m=null,x=null,_=null,y=null,E=null,S=null,R=new at(0,0,0),I=0,T=!1,w=null,L=null,Y=null,k=null,$=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ue=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=ue>=1):K.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=ue>=2);let _e=null,Ce={},Ne=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),wt=new Kt().fromArray(Ne),oe=new Kt().fromArray(it);function ye(B,Be,ie,fe){let Ge=new Uint8Array(4),ze=n.createTexture();n.bindTexture(B,ze),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<ie;gt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Be,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(Be+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return ze}let ve={};ve[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(Fo),me(!1),Oe(Up),he(n.CULL_FACE),D(us);function he(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function be(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function Ye(B,Be){return h[B]!==Be?(n.bindFramebuffer(B,Be),h[B]=Be,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Be),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Be),!0):!1}function Ze(B,Be){let ie=d,fe=!1;if(B){ie=u.get(Be),ie===void 0&&(ie=[],u.set(Be,ie));let Ge=B.textures;if(ie.length!==Ge.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let ze=0,gt=Ge.length;ze<gt;ze++)ie[ze]=n.COLOR_ATTACHMENT0+ze;ie.length=Ge.length,fe=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,fe=!0);fe&&n.drawBuffers(ie)}function mt(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let ae={[Fr]:n.FUNC_ADD,[Z1]:n.FUNC_SUBTRACT,[$1]:n.FUNC_REVERSE_SUBTRACT};ae[J1]=n.MIN,ae[K1]=n.MAX;let ge={[j1]:n.ZERO,[Q1]:n.ONE,[eg]:n.SRC_COLOR,[Au]:n.SRC_ALPHA,[og]:n.SRC_ALPHA_SATURATE,[sg]:n.DST_COLOR,[ng]:n.DST_ALPHA,[tg]:n.ONE_MINUS_SRC_COLOR,[Cu]:n.ONE_MINUS_SRC_ALPHA,[rg]:n.ONE_MINUS_DST_COLOR,[ig]:n.ONE_MINUS_DST_ALPHA,[ag]:n.CONSTANT_COLOR,[cg]:n.ONE_MINUS_CONSTANT_COLOR,[lg]:n.CONSTANT_ALPHA,[fg]:n.ONE_MINUS_CONSTANT_ALPHA};function D(B,Be,ie,fe,Ge,ze,gt,tn,Dn,$t){if(B===us){v===!0&&(be(n.BLEND),v=!1);return}if(v===!1&&(he(n.BLEND),v=!0),B!==Y1){if(B!==p||$t!==T){if((m!==Fr||y!==Fr)&&(n.blendEquation(n.FUNC_ADD),m=Fr,y=Fr),$t)switch(B){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yl:n.blendFunc(n.ONE,n.ONE);break;case zp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,_=null,E=null,S=null,R.set(0,0,0),I=0,p=B,T=$t}return}Ge=Ge||Be,ze=ze||ie,gt=gt||fe,(Be!==m||Ge!==y)&&(n.blendEquationSeparate(ae[Be],ae[Ge]),m=Be,y=Ge),(ie!==x||fe!==_||ze!==E||gt!==S)&&(n.blendFuncSeparate(ge[ie],ge[fe],ge[ze],ge[gt]),x=ie,_=fe,E=ze,S=gt),(tn.equals(R)===!1||Dn!==I)&&(n.blendColor(tn.r,tn.g,tn.b,Dn),R.copy(tn),I=Dn),p=B,T=!1}function Xe(B,Be){B.side===oi?be(n.CULL_FACE):he(n.CULL_FACE);let ie=B.side===Yn;Be&&(ie=!ie),me(ie),B.blending===fr&&B.transparent===!1?D(us):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let fe=B.stencilWrite;a.setTest(fe),fe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),st(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function Oe(B){B!==q1?(he(n.CULL_FACE),B!==L&&(B===Up?n.cullFace(n.BACK):B===X1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),L=B}function Ee(B){B!==Y&&(J&&n.lineWidth(B),Y=B)}function st(B,Be,ie){B?(he(n.POLYGON_OFFSET_FILL),(k!==Be||$!==ie)&&(n.polygonOffset(Be,ie),k=Be,$=ie)):be(n.POLYGON_OFFSET_FILL)}function Ue(B){B?he(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function M(B){B===void 0&&(B=n.TEXTURE0+ne-1),_e!==B&&(n.activeTexture(B),_e=B)}function b(B,Be,ie){ie===void 0&&(_e===null?ie=n.TEXTURE0+ne-1:ie=_e);let fe=Ce[ie];fe===void 0&&(fe={type:void 0,texture:void 0},Ce[ie]=fe),(fe.type!==B||fe.texture!==Be)&&(_e!==ie&&(n.activeTexture(ie),_e=ie),n.bindTexture(B,Be||ve[B]),fe.type=B,fe.texture=Be)}function C(){let B=Ce[_e];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function N(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function U(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function O(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ve(B){wt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),wt.copy(B))}function Re(B){oe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),oe.copy(B))}function St(B,Be){let ie=l.get(Be);ie===void 0&&(ie=new WeakMap,l.set(Be,ie));let fe=ie.get(B);fe===void 0&&(fe=n.getUniformBlockIndex(Be,B.name),ie.set(B,fe))}function Mt(B,Be){let fe=l.get(Be).get(B);c.get(Be)!==fe&&(n.uniformBlockBinding(Be,fe,B.__bindingPointIndex),c.set(Be,fe))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},_e=null,Ce={},h={},u=new WeakMap,d=[],g=null,v=!1,p=null,m=null,x=null,_=null,y=null,E=null,S=null,R=new at(0,0,0),I=0,T=!1,w=null,L=null,Y=null,k=null,$=null,wt.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:be,bindFramebuffer:Ye,drawBuffers:Ze,useProgram:mt,setBlending:D,setMaterial:Xe,setFlipSided:me,setCullFace:Oe,setLineWidth:Ee,setPolygonOffset:st,setScissorTest:Ue,activeTexture:M,bindTexture:b,unbindTexture:C,compressedTexImage2D:N,compressedTexImage3D:U,texImage2D:de,texImage3D:Se,updateUBOMapping:St,uniformBlockBinding:Mt,texStorage2D:te,texStorage3D:Z,texSubImage2D:O,texSubImage3D:X,compressedTexSubImage2D:W,compressedTexSubImage3D:V,scissor:Ve,viewport:Re,reset:Zt}}function D0(n,e,t,i){let s=dy(i);switch(t){case tm:return n*e;case im:return n*e;case sm:return n*e*2;case fd:return n*e/s.components*s.byteLength;case ud:return n*e/s.components*s.byteLength;case rm:return n*e*2/s.components*s.byteLength;case hd:return n*e*2/s.components*s.byteLength;case nm:return n*e*3/s.components*s.byteLength;case Hi:return n*e*4/s.components*s.byteLength;case dd:return n*e*4/s.components*s.byteLength;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:case Gu:return Math.max(n,16)*Math.max(e,8)/4;case Bu:case Vu:return Math.max(n,8)*Math.max(e,8)/2;case Hu:case Wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $u:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ju:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case oh:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case om:case ch:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lh:case fh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dy(n){switch(n){case Fs:case j0:return{byteLength:1,components:1};case Na:case Q0:case kn:return{byteLength:2,components:1};case cd:case ld:return{byteLength:2,components:4};case Os:case ad:case fs:return{byteLength:4,components:1};case em:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function py(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,b){return d?new OffscreenCanvas(M,b):wl("canvas")}function v(M,b,C){let N=1,U=Ue(M);if((U.width>C||U.height>C)&&(N=C/Math.max(U.width,U.height)),N<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let O=Math.floor(N*U.width),X=Math.floor(N*U.height);h===void 0&&(h=g(O,X));let W=b?g(O,X):h;return W.width=O,W.height=X,W.getContext("2d").drawImage(M,0,0,O,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+O+"x"+X+")."),W}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),M;return M}function p(M){return M.generateMipmaps}function m(M){n.generateMipmap(M)}function x(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(M,b,C,N,U=!1){if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let O=b;if(b===n.RED&&(C===n.FLOAT&&(O=n.R32F),C===n.HALF_FLOAT&&(O=n.R16F),C===n.UNSIGNED_BYTE&&(O=n.R8)),b===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(O=n.R8UI),C===n.UNSIGNED_SHORT&&(O=n.R16UI),C===n.UNSIGNED_INT&&(O=n.R32UI),C===n.BYTE&&(O=n.R8I),C===n.SHORT&&(O=n.R16I),C===n.INT&&(O=n.R32I)),b===n.RG&&(C===n.FLOAT&&(O=n.RG32F),C===n.HALF_FLOAT&&(O=n.RG16F),C===n.UNSIGNED_BYTE&&(O=n.RG8)),b===n.RG_INTEGER&&(C===n.UNSIGNED_BYTE&&(O=n.RG8UI),C===n.UNSIGNED_SHORT&&(O=n.RG16UI),C===n.UNSIGNED_INT&&(O=n.RG32UI),C===n.BYTE&&(O=n.RG8I),C===n.SHORT&&(O=n.RG16I),C===n.INT&&(O=n.RG32I)),b===n.RGB_INTEGER&&(C===n.UNSIGNED_BYTE&&(O=n.RGB8UI),C===n.UNSIGNED_SHORT&&(O=n.RGB16UI),C===n.UNSIGNED_INT&&(O=n.RGB32UI),C===n.BYTE&&(O=n.RGB8I),C===n.SHORT&&(O=n.RGB16I),C===n.INT&&(O=n.RGB32I)),b===n.RGBA_INTEGER&&(C===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),C===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),C===n.UNSIGNED_INT&&(O=n.RGBA32UI),C===n.BYTE&&(O=n.RGBA8I),C===n.SHORT&&(O=n.RGBA16I),C===n.INT&&(O=n.RGBA32I)),b===n.RGB&&C===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),b===n.RGBA){let X=U?$l:Ut.getTransfer(N);C===n.FLOAT&&(O=n.RGBA32F),C===n.HALF_FLOAT&&(O=n.RGBA16F),C===n.UNSIGNED_BYTE&&(O=X===qt?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function y(M,b){let C;return M?b===null||b===Os||b===ko?C=n.DEPTH24_STENCIL8:b===fs?C=n.DEPTH32F_STENCIL8:b===Na&&(C=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Os||b===ko?C=n.DEPTH_COMPONENT24:b===fs?C=n.DEPTH_COMPONENT32F:b===Na&&(C=n.DEPTH_COMPONENT16),C}function E(M,b){return p(M)===!0||M.isFramebufferTexture&&M.minFilter!==mi&&M.minFilter!==ai?Math.log2(Math.max(b.width,b.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?b.mipmaps.length:1}function S(M){let b=M.target;b.removeEventListener("dispose",S),I(b),b.isVideoTexture&&f.delete(b)}function R(M){let b=M.target;b.removeEventListener("dispose",R),w(b)}function I(M){let b=i.get(M);if(b.__webglInit===void 0)return;let C=M.source,N=u.get(C);if(N){let U=N[b.__cacheKey];U.usedTimes--,U.usedTimes===0&&T(M),Object.keys(N).length===0&&u.delete(C)}i.remove(M)}function T(M){let b=i.get(M);n.deleteTexture(b.__webglTexture);let C=M.source,N=u.get(C);delete N[b.__cacheKey],o.memory.textures--}function w(M){let b=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(b.__webglFramebuffer[N]))for(let U=0;U<b.__webglFramebuffer[N].length;U++)n.deleteFramebuffer(b.__webglFramebuffer[N][U]);else n.deleteFramebuffer(b.__webglFramebuffer[N]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[N])}else{if(Array.isArray(b.__webglFramebuffer))for(let N=0;N<b.__webglFramebuffer.length;N++)n.deleteFramebuffer(b.__webglFramebuffer[N]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let N=0;N<b.__webglColorRenderbuffer.length;N++)b.__webglColorRenderbuffer[N]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[N]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let C=M.textures;for(let N=0,U=C.length;N<U;N++){let O=i.get(C[N]);O.__webglTexture&&(n.deleteTexture(O.__webglTexture),o.memory.textures--),i.remove(C[N])}i.remove(M)}let L=0;function Y(){L=0}function k(){let M=L;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),L+=1,M}function $(M){let b=[];return b.push(M.wrapS),b.push(M.wrapT),b.push(M.wrapR||0),b.push(M.magFilter),b.push(M.minFilter),b.push(M.anisotropy),b.push(M.internalFormat),b.push(M.format),b.push(M.type),b.push(M.generateMipmaps),b.push(M.premultiplyAlpha),b.push(M.flipY),b.push(M.unpackAlignment),b.push(M.colorSpace),b.join()}function ne(M,b){let C=i.get(M);if(M.isVideoTexture&&Ee(M),M.isRenderTargetTexture===!1&&M.version>0&&C.__version!==M.version){let N=M.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(C,M,b);return}}t.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+b)}function J(M,b){let C=i.get(M);if(M.version>0&&C.__version!==M.version){oe(C,M,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+b)}function ue(M,b){let C=i.get(M);if(M.version>0&&C.__version!==M.version){oe(C,M,b);return}t.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+b)}function K(M,b){let C=i.get(M);if(M.version>0&&C.__version!==M.version){ye(C,M,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+b)}let _e={[Vr]:n.REPEAT,[kr]:n.CLAMP_TO_EDGE,[Ou]:n.MIRRORED_REPEAT},Ce={[mi]:n.NEAREST,[pg]:n.NEAREST_MIPMAP_NEAREST,[Bc]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[Xf]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},Ne={[vg]:n.NEVER,[Sg]:n.ALWAYS,[_g]:n.LESS,[cm]:n.LEQUAL,[yg]:n.EQUAL,[wg]:n.GEQUAL,[bg]:n.GREATER,[Mg]:n.NOTEQUAL};function it(M,b){if(b.type===fs&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ai||b.magFilter===Xf||b.magFilter===Bc||b.magFilter===Gi||b.minFilter===ai||b.minFilter===Xf||b.minFilter===Bc||b.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,_e[b.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,_e[b.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,_e[b.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,Ce[b.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,Ce[b.minFilter]),b.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,Ne[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mi||b.minFilter!==Bc&&b.minFilter!==Gi||b.type===fs&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");n.texParameterf(M,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function wt(M,b){let C=!1;M.__webglInit===void 0&&(M.__webglInit=!0,b.addEventListener("dispose",S));let N=b.source,U=u.get(N);U===void 0&&(U={},u.set(N,U));let O=$(b);if(O!==M.__cacheKey){U[O]===void 0&&(U[O]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,C=!0),U[O].usedTimes++;let X=U[M.__cacheKey];X!==void 0&&(U[M.__cacheKey].usedTimes--,X.usedTimes===0&&T(b)),M.__cacheKey=O,M.__webglTexture=U[O].texture}return C}function oe(M,b,C){let N=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(N=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(N=n.TEXTURE_3D);let U=wt(M,b),O=b.source;t.bindTexture(N,M.__webglTexture,n.TEXTURE0+C);let X=i.get(O);if(O.version!==X.__version||U===!0){t.activeTexture(n.TEXTURE0+C);let W=Ut.getPrimaries(Ut.workingColorSpace),V=b.colorSpace===lr?null:Ut.getPrimaries(b.colorSpace),te=b.colorSpace===lr||W===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Z=v(b.image,!1,s.maxTextureSize);Z=st(b,Z);let de=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),Ve=_(b.internalFormat,de,Se,b.colorSpace,b.isVideoTexture);it(N,b);let Re,St=b.mipmaps,Mt=b.isVideoTexture!==!0,Zt=X.__version===void 0||U===!0,B=O.dataReady,Be=E(b,Z);if(b.isDepthTexture)Ve=y(b.format===Vo,b.type),Zt&&(Mt?t.texStorage2D(n.TEXTURE_2D,1,Ve,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,Ve,Z.width,Z.height,0,de,Se,null));else if(b.isDataTexture)if(St.length>0){Mt&&Zt&&t.texStorage2D(n.TEXTURE_2D,Be,Ve,St[0].width,St[0].height);for(let ie=0,fe=St.length;ie<fe;ie++)Re=St[ie],Mt?B&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Re.width,Re.height,de,Se,Re.data):t.texImage2D(n.TEXTURE_2D,ie,Ve,Re.width,Re.height,0,de,Se,Re.data);b.generateMipmaps=!1}else Mt?(Zt&&t.texStorage2D(n.TEXTURE_2D,Be,Ve,Z.width,Z.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Z.width,Z.height,de,Se,Z.data)):t.texImage2D(n.TEXTURE_2D,0,Ve,Z.width,Z.height,0,de,Se,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Mt&&Zt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ve,St[0].width,St[0].height,Z.depth);for(let ie=0,fe=St.length;ie<fe;ie++)if(Re=St[ie],b.format!==Hi)if(de!==null)if(Mt){if(B)if(b.layerUpdates.size>0){let Ge=D0(Re.width,Re.height,b.format,b.type);for(let ze of b.layerUpdates){let gt=Re.data.subarray(ze*Ge/Re.data.BYTES_PER_ELEMENT,(ze+1)*Ge/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,ze,Re.width,Re.height,1,de,gt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Re.width,Re.height,Z.depth,de,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Ve,Re.width,Re.height,Z.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Re.width,Re.height,Z.depth,de,Se,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Ve,Re.width,Re.height,Z.depth,0,de,Se,Re.data)}else{Mt&&Zt&&t.texStorage2D(n.TEXTURE_2D,Be,Ve,St[0].width,St[0].height);for(let ie=0,fe=St.length;ie<fe;ie++)Re=St[ie],b.format!==Hi?de!==null?Mt?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Re.width,Re.height,de,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Ve,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?B&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Re.width,Re.height,de,Se,Re.data):t.texImage2D(n.TEXTURE_2D,ie,Ve,Re.width,Re.height,0,de,Se,Re.data)}else if(b.isDataArrayTexture)if(Mt){if(Zt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ve,Z.width,Z.height,Z.depth),B)if(b.layerUpdates.size>0){let ie=D0(Z.width,Z.height,b.format,b.type);for(let fe of b.layerUpdates){let Ge=Z.data.subarray(fe*ie/Z.data.BYTES_PER_ELEMENT,(fe+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,Z.width,Z.height,1,de,Se,Ge)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,de,Se,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,Z.width,Z.height,Z.depth,0,de,Se,Z.data);else if(b.isData3DTexture)Mt?(Zt&&t.texStorage3D(n.TEXTURE_3D,Be,Ve,Z.width,Z.height,Z.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,de,Se,Z.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,Z.width,Z.height,Z.depth,0,de,Se,Z.data);else if(b.isFramebufferTexture){if(Zt)if(Mt)t.texStorage2D(n.TEXTURE_2D,Be,Ve,Z.width,Z.height);else{let ie=Z.width,fe=Z.height;for(let Ge=0;Ge<Be;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Ve,ie,fe,0,de,Se,null),ie>>=1,fe>>=1}}else if(St.length>0){if(Mt&&Zt){let ie=Ue(St[0]);t.texStorage2D(n.TEXTURE_2D,Be,Ve,ie.width,ie.height)}for(let ie=0,fe=St.length;ie<fe;ie++)Re=St[ie],Mt?B&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,de,Se,Re):t.texImage2D(n.TEXTURE_2D,ie,Ve,de,Se,Re);b.generateMipmaps=!1}else if(Mt){if(Zt){let ie=Ue(Z);t.texStorage2D(n.TEXTURE_2D,Be,Ve,ie.width,ie.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Se,Z)}else t.texImage2D(n.TEXTURE_2D,0,Ve,de,Se,Z);p(b)&&m(N),X.__version=O.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function ye(M,b,C){if(b.image.length!==6)return;let N=wt(M,b),U=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+C);let O=i.get(U);if(U.version!==O.__version||N===!0){t.activeTexture(n.TEXTURE0+C);let X=Ut.getPrimaries(Ut.workingColorSpace),W=b.colorSpace===lr?null:Ut.getPrimaries(b.colorSpace),V=b.colorSpace===lr||X===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let te=b.isCompressedTexture||b.image[0].isCompressedTexture,Z=b.image[0]&&b.image[0].isDataTexture,de=[];for(let fe=0;fe<6;fe++)!te&&!Z?de[fe]=v(b.image[fe],!0,s.maxCubemapSize):de[fe]=Z?b.image[fe].image:b.image[fe],de[fe]=st(b,de[fe]);let Se=de[0],Ve=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),St=_(b.internalFormat,Ve,Re,b.colorSpace),Mt=b.isVideoTexture!==!0,Zt=O.__version===void 0||N===!0,B=U.dataReady,Be=E(b,Se);it(n.TEXTURE_CUBE_MAP,b);let ie;if(te){Mt&&Zt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,St,Se.width,Se.height);for(let fe=0;fe<6;fe++){ie=de[fe].mipmaps;for(let Ge=0;Ge<ie.length;Ge++){let ze=ie[Ge];b.format!==Hi?Ve!==null?Mt?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,ze.width,ze.height,Ve,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,St,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,ze.width,ze.height,Ve,Re,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,St,ze.width,ze.height,0,Ve,Re,ze.data)}}}else{if(ie=b.mipmaps,Mt&&Zt){ie.length>0&&Be++;let fe=Ue(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,St,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Z){Mt?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,de[fe].width,de[fe].height,Ve,Re,de[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,St,de[fe].width,de[fe].height,0,Ve,Re,de[fe].data);for(let Ge=0;Ge<ie.length;Ge++){let gt=ie[Ge].image[fe].image;Mt?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,gt.width,gt.height,Ve,Re,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,St,gt.width,gt.height,0,Ve,Re,gt.data)}}else{Mt?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ve,Re,de[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,St,Ve,Re,de[fe]);for(let Ge=0;Ge<ie.length;Ge++){let ze=ie[Ge];Mt?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,Ve,Re,ze.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,St,Ve,Re,ze.image[fe])}}}p(b)&&m(n.TEXTURE_CUBE_MAP),O.__version=U.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function ve(M,b,C,N,U,O){let X=r.convert(C.format,C.colorSpace),W=r.convert(C.type),V=_(C.internalFormat,X,W,C.colorSpace),te=i.get(b),Z=i.get(C);if(Z.__renderTarget=b,!te.__hasExternalTextures){let de=Math.max(1,b.width>>O),Se=Math.max(1,b.height>>O);U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?t.texImage3D(U,O,V,de,Se,b.depth,0,X,W,null):t.texImage2D(U,O,V,de,Se,0,X,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,U,Z.__webglTexture,0,me(b)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,N,U,Z.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(M,b,C){if(n.bindRenderbuffer(n.RENDERBUFFER,M),b.depthBuffer){let N=b.depthTexture,U=N&&N.isDepthTexture?N.type:null,O=y(b.stencilBuffer,U),X=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=me(b);Oe(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,O,b.width,b.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,O,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,O,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,M)}else{let N=b.textures;for(let U=0;U<N.length;U++){let O=N[U],X=r.convert(O.format,O.colorSpace),W=r.convert(O.type),V=_(O.internalFormat,X,W,O.colorSpace),te=me(b);C&&Oe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,V,b.width,b.height):Oe(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,V,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,V,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(M,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=i.get(b.depthTexture);N.__renderTarget=b,(!N.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ne(b.depthTexture,0);let U=N.__webglTexture,O=me(b);if(b.depthTexture.format===No)Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0);else if(b.depthTexture.format===Vo)Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function Ye(M){let b=i.get(M),C=M.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==M.depthTexture){let N=M.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),N){let U=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,N.removeEventListener("dispose",U)};N.addEventListener("dispose",U),b.__depthDisposeCallback=U}b.__boundDepthTexture=N}if(M.depthTexture&&!b.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");be(b.__webglFramebuffer,M)}else if(C){b.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[N]),b.__webglDepthbuffer[N]===void 0)b.__webglDepthbuffer[N]=n.createRenderbuffer(),he(b.__webglDepthbuffer[N],M,!1);else{let U=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=b.__webglDepthbuffer[N];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,O)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),he(b.__webglDepthbuffer,M,!1);else{let N=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,N,n.RENDERBUFFER,U)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(M,b,C){let N=i.get(M);b!==void 0&&ve(N.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Ye(M)}function mt(M){let b=M.texture,C=i.get(M),N=i.get(b);M.addEventListener("dispose",R);let U=M.textures,O=M.isWebGLCubeRenderTarget===!0,X=U.length>1;if(X||(N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture()),N.__version=b.version,o.memory.textures++),O){C.__webglFramebuffer=[];for(let W=0;W<6;W++)if(b.mipmaps&&b.mipmaps.length>0){C.__webglFramebuffer[W]=[];for(let V=0;V<b.mipmaps.length;V++)C.__webglFramebuffer[W][V]=n.createFramebuffer()}else C.__webglFramebuffer[W]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){C.__webglFramebuffer=[];for(let W=0;W<b.mipmaps.length;W++)C.__webglFramebuffer[W]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(X)for(let W=0,V=U.length;W<V;W++){let te=i.get(U[W]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(M.samples>0&&Oe(M)===!1){C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let W=0;W<U.length;W++){let V=U[W];C.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[W]);let te=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),de=_(V.internalFormat,te,Z,V.colorSpace,M.isXRRenderTarget===!0),Se=me(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,de,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,C.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),he(C.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture),it(n.TEXTURE_CUBE_MAP,b);for(let W=0;W<6;W++)if(b.mipmaps&&b.mipmaps.length>0)for(let V=0;V<b.mipmaps.length;V++)ve(C.__webglFramebuffer[W][V],M,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,V);else ve(C.__webglFramebuffer[W],M,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);p(b)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){for(let W=0,V=U.length;W<V;W++){let te=U[W],Z=i.get(te);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture),it(n.TEXTURE_2D,te),ve(C.__webglFramebuffer,M,te,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,0),p(te)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(W=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,N.__webglTexture),it(W,b),b.mipmaps&&b.mipmaps.length>0)for(let V=0;V<b.mipmaps.length;V++)ve(C.__webglFramebuffer[V],M,b,n.COLOR_ATTACHMENT0,W,V);else ve(C.__webglFramebuffer,M,b,n.COLOR_ATTACHMENT0,W,0);p(b)&&m(W),t.unbindTexture()}M.depthBuffer&&Ye(M)}function ae(M){let b=M.textures;for(let C=0,N=b.length;C<N;C++){let U=b[C];if(p(U)){let O=x(M),X=i.get(U).__webglTexture;t.bindTexture(O,X),m(O),t.unbindTexture()}}}let ge=[],D=[];function Xe(M){if(M.samples>0){if(Oe(M)===!1){let b=M.textures,C=M.width,N=M.height,U=n.COLOR_BUFFER_BIT,O=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=i.get(M),W=b.length>1;if(W)for(let V=0;V<b.length;V++)t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let V=0;V<b.length;V++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,X.__webglColorRenderbuffer[V]);let te=i.get(b[V]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,C,N,0,0,C,N,U,n.NEAREST),c===!0&&(ge.length=0,D.length=0,ge.push(n.COLOR_ATTACHMENT0+V),M.depthBuffer&&M.resolveDepthBuffer===!1&&(ge.push(O),D.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let V=0;V<b.length;V++){t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,X.__webglColorRenderbuffer[V]);let te=i.get(b[V]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){let b=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function me(M){return Math.min(s.maxSamples,M.samples)}function Oe(M){let b=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(M){let b=o.render.frame;f.get(M)!==b&&(f.set(M,b),M.update())}function st(M,b){let C=M.colorSpace,N=M.format,U=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||C!==$o&&C!==lr&&(Ut.getTransfer(C)===qt?(N!==Hi||U!==Fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),b}function Ue(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=Y,this.setTexture2D=ne,this.setTexture2DArray=J,this.setTexture3D=ue,this.setTextureCube=K,this.rebindTextures=Ze,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Oe}function my(n,e){function t(i,s=lr){let r,o=Ut.getTransfer(s);if(i===Fs)return n.UNSIGNED_BYTE;if(i===cd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ld)return n.UNSIGNED_SHORT_5_5_5_1;if(i===em)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===j0)return n.BYTE;if(i===Q0)return n.SHORT;if(i===Na)return n.UNSIGNED_SHORT;if(i===ad)return n.INT;if(i===Os)return n.UNSIGNED_INT;if(i===fs)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===tm)return n.ALPHA;if(i===nm)return n.RGB;if(i===Hi)return n.RGBA;if(i===im)return n.LUMINANCE;if(i===sm)return n.LUMINANCE_ALPHA;if(i===No)return n.DEPTH_COMPONENT;if(i===Vo)return n.DEPTH_STENCIL;if(i===fd)return n.RED;if(i===ud)return n.RED_INTEGER;if(i===rm)return n.RG;if(i===hd)return n.RG_INTEGER;if(i===dd)return n.RGBA_INTEGER;if(i===ml||i===gl||i===xl||i===vl)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bu||i===ku||i===Vu||i===Gu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ku)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hu||i===Wu||i===qu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hu||i===Wu)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qu)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xu||i===Yu||i===Zu||i===$u||i===Ju||i===Ku||i===ju||i===Qu||i===eh||i===th||i===nh||i===ih||i===sh||i===rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xu)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yu)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zu)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$u)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ju)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ku)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ju)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qu)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===oh||i===ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===om||i===ch||i===lh||i===fh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Eh=class extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ln=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},gy={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new ci,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xt({vertexShader:xy,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Gr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends dr{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,g=null,v=new Ah,p=t.getContextAttributes(),m=null,x=null,_=[],y=[],E=new ce,S=null,R=new ii;R.viewport=new Kt;let I=new ii;I.viewport=new Kt;let T=[R,I],w=new Eh,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ye=_[oe];return ye===void 0&&(ye=new Pa,_[oe]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(oe){let ye=_[oe];return ye===void 0&&(ye=new Pa,_[oe]=ye),ye.getGripSpace()},this.getHand=function(oe){let ye=_[oe];return ye===void 0&&(ye=new Pa,_[oe]=ye),ye.getHandSpace()};function k(oe){let ye=y.indexOf(oe.inputSource);if(ye===-1)return;let ve=_[ye];ve!==void 0&&(ve.update(oe.inputSource,oe.frame,l||o),ve.dispatchEvent({type:oe.type,data:oe.inputSource}))}function $(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ne);for(let oe=0;oe<_.length;oe++){let ye=y[oe];ye!==null&&(y[oe]=null,_[oe].disconnect(ye))}L=null,Y=null,v.reset(),e.setRenderTarget(m),d=null,u=null,h=null,s=null,x=null,wt.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ne),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let ye={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new xn(d.framebufferWidth,d.framebufferHeight,{format:Hi,type:Fs,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ye=null,ve=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=p.stencil?Vo:No,ve=p.stencil?ko:Os);let be={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new xn(u.textureWidth,u.textureHeight,{format:Hi,type:Fs,depthTexture:new qo(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ne(oe){for(let ye=0;ye<oe.removed.length;ye++){let ve=oe.removed[ye],he=y.indexOf(ve);he>=0&&(y[he]=null,_[he].disconnect(ve))}for(let ye=0;ye<oe.added.length;ye++){let ve=oe.added[ye],he=y.indexOf(ve);if(he===-1){for(let Ye=0;Ye<_.length;Ye++)if(Ye>=y.length){y.push(ve),he=Ye;break}else if(y[Ye]===null){y[Ye]=ve,he=Ye;break}if(he===-1)break}let be=_[he];be&&be.connect(ve)}}let J=new z,ue=new z;function K(oe,ye,ve){J.setFromMatrixPosition(ye.matrixWorld),ue.setFromMatrixPosition(ve.matrixWorld);let he=J.distanceTo(ue),be=ye.projectionMatrix.elements,Ye=ve.projectionMatrix.elements,Ze=be[14]/(be[10]-1),mt=be[14]/(be[10]+1),ae=(be[9]+1)/be[5],ge=(be[9]-1)/be[5],D=(be[8]-1)/be[0],Xe=(Ye[8]+1)/Ye[0],me=Ze*D,Oe=Ze*Xe,Ee=he/(-D+Xe),st=Ee*-D;if(ye.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(st),oe.translateZ(Ee),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),be[10]===-1)oe.projectionMatrix.copy(ye.projectionMatrix),oe.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{let Ue=Ze+Ee,M=mt+Ee,b=me-st,C=Oe+(he-st),N=ae*mt/M*Ue,U=ge*mt/M*Ue;oe.projectionMatrix.makePerspective(b,C,N,U,Ue,M),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function _e(oe,ye){ye===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ye.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let ye=oe.near,ve=oe.far;v.texture!==null&&(v.depthNear>0&&(ye=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),w.near=I.near=R.near=ye,w.far=I.far=R.far=ve,(L!==w.near||Y!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,Y=w.far),R.layers.mask=oe.layers.mask|2,I.layers.mask=oe.layers.mask|4,w.layers.mask=R.layers.mask|I.layers.mask;let he=oe.parent,be=w.cameras;_e(w,he);for(let Ye=0;Ye<be.length;Ye++)_e(be[Ye],he);be.length===2?K(w,R,I):w.projectionMatrix.copy(R.projectionMatrix),Ce(oe,w,he)};function Ce(oe,ye,ve){ve===null?oe.matrix.copy(ye.matrixWorld):(oe.matrix.copy(ve.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ye.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ye.projectionMatrix),oe.projectionMatrixInverse.copy(ye.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=hh*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(oe){c=oe,u!==null&&(u.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Ne=null;function it(oe,ye){if(f=ye.getViewerPose(l||o),g=ye,f!==null){let ve=f.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let he=!1;ve.length!==w.cameras.length&&(w.cameras.length=0,he=!0);for(let Ye=0;Ye<ve.length;Ye++){let Ze=ve[Ye],mt=null;if(d!==null)mt=d.getViewport(Ze);else{let ge=h.getViewSubImage(u,Ze);mt=ge.viewport,Ye===0&&(e.setRenderTargetTextures(x,ge.colorTexture,u.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(x))}let ae=T[Ye];ae===void 0&&(ae=new ii,ae.layers.enable(Ye),ae.viewport=new Kt,T[Ye]=ae),ae.matrix.fromArray(Ze.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ze.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(mt.x,mt.y,mt.width,mt.height),Ye===0&&(w.matrix.copy(ae.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),he===!0&&w.cameras.push(ae)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){let Ye=h.getDepthInformation(ve[0]);Ye&&Ye.isValid&&Ye.texture&&v.init(e,Ye,s.renderState)}}for(let ve=0;ve<_.length;ve++){let he=y[ve],be=_[ve];he!==null&&be!==void 0&&be.update(he,ye,l||o)}Ne&&Ne(oe,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),g=null}let wt=new hm;wt.setAnimationLoop(it),this.setAnimationLoop=function(oe){Ne=oe},this.dispose=function(){}}},Ur=new hs,_y=new re;function yy(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,um(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),f(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),_=x.envMap,y=x.envMapRotation;_&&(p.envMap.value=_,Ur.copy(y),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),p.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Ur)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function by(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let y=_.program;i.uniformBlockBinding(x,y)}function l(x,_){let y=s[x.id];y===void 0&&(g(x),y=f(x),s[x.id]=y,x.addEventListener("dispose",p));let E=_.program;i.updateUBOMapping(x,E);let S=e.render.frame;r[x.id]!==S&&(u(x),r[x.id]=S)}function f(x){let _=h();x.__bindingPointIndex=_;let y=n.createBuffer(),E=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=s[x.id],y=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,R=y.length;S<R;S++){let I=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,w=I.length;T<w;T++){let L=I[T];if(d(L,S,T,E)===!0){let Y=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],$=0;for(let ne=0;ne<k.length;ne++){let J=k[ne],ue=v(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,Y+$,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,$),$+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,_,y,E){let S=x.value,R=_+"_"+y;if(E[R]===void 0)return typeof S=="number"||typeof S=="boolean"?E[R]=S:E[R]=S.clone(),!0;{let I=E[R];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return E[R]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(x){let _=x.uniforms,y=0,E=16;for(let R=0,I=_.length;R<I;R++){let T=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,L=T.length;w<L;w++){let Y=T[w],k=Array.isArray(Y.value)?Y.value:[Y.value];for(let $=0,ne=k.length;$<ne;$++){let J=k[$],ue=v(J),K=y%E,_e=K%ue.boundary,Ce=K+_e;y+=_e,Ce!==0&&E-Ce<ue.storage&&(y+=E-Ce),Y.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=y,y+=ue.storage}}}let S=y%E;return S>0&&(y+=E-S),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Il=class{constructor(e={}){let{canvas:t=Eg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ni,this.toneMapping=ur,this.toneMappingExposure=1;let y=this,E=!1,S=0,R=0,I=null,T=-1,w=null,L=new Kt,Y=new Kt,k=null,$=new at(0),ne=0,J=t.width,ue=t.height,K=1,_e=null,Ce=null,Ne=new Kt(0,0,J,ue),it=new Kt(0,0,J,ue),wt=!1,oe=new za,ye=!1,ve=!1,he=new re,be=new re,Ye=new z,Ze=new Kt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function ge(){return I===null?K:1}let D=i;function Xe(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",ze,!1),D===null){let G="webgl2";if(D=Xe(G,A),D===null)throw Xe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let me,Oe,Ee,st,Ue,M,b,C,N,U,O,X,W,V,te,Z,de,Se,Ve,Re,St,Mt,Zt,B;function Be(){me=new Fv(D),me.init(),Mt=new my(D,me),Oe=new Iv(D,me,e,Mt),Ee=new hy(D,me),Oe.reverseDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),st=new kv(D),Ue=new Q_,M=new py(D,me,Ee,Ue,Oe,Mt,st),b=new Dv(y),C=new zv(y),N=new Yg(D),Zt=new Rv(D,N),U=new Ov(D,N,st,Zt),O=new Gv(D,U,N,st),Ve=new Vv(D,Oe,M),Z=new Lv(Ue),X=new j_(y,b,C,me,Oe,Zt,Z),W=new yy(y,Ue),V=new ty,te=new ay(me),Se=new Cv(y,b,C,Ee,O,d,c),de=new fy(y,O,Oe),B=new by(D,st,Oe,Ee),Re=new Pv(D,me,st),St=new Bv(D,me,st),st.programs=X.programs,y.capabilities=Oe,y.extensions=me,y.properties=Ue,y.renderLists=V,y.shadowMap=de,y.state=Ee,y.info=st}Be();let ie=new Ch(y,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(J,ue,!1))},this.getSize=function(A){return A.set(J,ue)},this.setSize=function(A,G,Q=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,ue=G,t.width=Math.floor(A*K),t.height=Math.floor(G*K),Q===!0&&(t.style.width=A+"px",t.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(J*K,ue*K).floor()},this.setDrawingBufferSize=function(A,G,Q){J=A,ue=G,K=Q,t.width=Math.floor(A*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(Ne)},this.setViewport=function(A,G,Q,ee){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,G,Q,ee),Ee.viewport(L.copy(Ne).multiplyScalar(K).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,G,Q,ee){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,G,Q,ee),Ee.scissor(Y.copy(it).multiplyScalar(K).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(A){Ee.setScissorTest(wt=A)},this.setOpaqueSort=function(A){_e=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(A=!0,G=!0,Q=!0){let ee=0;if(A){let H=!1;if(I!==null){let Ae=I.texture.format;H=Ae===dd||Ae===hd||Ae===ud}if(H){let Ae=I.texture.type,He=Ae===Fs||Ae===Os||Ae===Na||Ae===ko||Ae===cd||Ae===ld,Je=Se.getClearColor(),Ke=Se.getClearAlpha(),_t=Je.r,Et=Je.g,je=Je.b;He?(g[0]=_t,g[1]=Et,g[2]=je,g[3]=Ke,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=_t,v[1]=Et,v[2]=je,v[3]=Ke,D.clearBufferiv(D.COLOR,0,v))}else ee|=D.COLOR_BUFFER_BIT}G&&(ee|=D.DEPTH_BUFFER_BIT),Q&&(ee|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),V.dispose(),te.dispose(),Ue.dispose(),b.dispose(),C.dispose(),O.dispose(),Zt.dispose(),B.dispose(),X.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ap),ie.removeEventListener("sessionend",Cp),Rr.stop()};function fe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=st.autoReset,G=de.enabled,Q=de.autoUpdate,ee=de.needsUpdate,H=de.type;Be(),st.autoReset=A,de.enabled=G,de.autoUpdate=Q,de.needsUpdate=ee,de.type=H}function ze(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gt(A){let G=A.target;G.removeEventListener("dispose",gt),tn(G)}function tn(A){Dn(A),Ue.remove(A)}function Dn(A){let G=Ue.get(A).programs;G!==void 0&&(G.forEach(function(Q){X.releaseProgram(Q)}),A.isShaderMaterial&&X.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Q,ee,H,Ae){G===null&&(G=mt);let He=H.isMesh&&H.matrixWorld.determinant()<0,Je=G1(A,G,Q,ee,H);Ee.setMaterial(ee,He);let Ke=Q.index,_t=1;if(ee.wireframe===!0){if(Ke=U.getWireframeAttribute(Q),Ke===void 0)return;_t=2}let Et=Q.drawRange,je=Q.attributes.position,kt=Et.start*_t,nn=(Et.start+Et.count)*_t;Ae!==null&&(kt=Math.max(kt,Ae.start*_t),nn=Math.min(nn,(Ae.start+Ae.count)*_t)),Ke!==null?(kt=Math.max(kt,0),nn=Math.min(nn,Ke.count)):je!=null&&(kt=Math.max(kt,0),nn=Math.min(nn,je.count));let an=nn-kt;if(an<0||an===1/0)return;Zt.setup(H,ee,Je,Q,Ke);let si,Ht=Re;if(Ke!==null&&(si=N.get(Ke),Ht=St,Ht.setIndex(si)),H.isMesh)ee.wireframe===!0?(Ee.setLineWidth(ee.wireframeLinewidth*ge()),Ht.setMode(D.LINES)):Ht.setMode(D.TRIANGLES);else if(H.isLine){let tt=ee.linewidth;tt===void 0&&(tt=1),Ee.setLineWidth(tt*ge()),H.isLineSegments?Ht.setMode(D.LINES):H.isLineLoop?Ht.setMode(D.LINE_LOOP):Ht.setMode(D.LINE_STRIP)}else H.isPoints?Ht.setMode(D.POINTS):H.isSprite&&Ht.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ht.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))Ht.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let tt=H._multiDrawStarts,As=H._multiDrawCounts,Wt=H._multiDrawCount,Oi=Ke?N.get(Ke).bytesPerElement:1,go=Ue.get(ee).currentProgram.getUniforms();for(let hi=0;hi<Wt;hi++)go.setValue(D,"_gl_DrawID",hi),Ht.render(tt[hi]/Oi,As[hi])}else if(H.isInstancedMesh)Ht.renderInstances(kt,an,H.count);else if(Q.isInstancedBufferGeometry){let tt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,As=Math.min(Q.instanceCount,tt);Ht.renderInstances(kt,an,As)}else Ht.render(kt,an)};function $t(A,G,Q){A.transparent===!0&&A.side===oi&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,Oc(A,G,Q),A.side=hr,A.needsUpdate=!0,Oc(A,G,Q),A.side=oi):Oc(A,G,Q)}this.compile=function(A,G,Q=null){Q===null&&(Q=A),m=te.get(Q),m.init(G),_.push(m),Q.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),A!==Q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let ee=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Ae=H.material;if(Ae)if(Array.isArray(Ae))for(let He=0;He<Ae.length;He++){let Je=Ae[He];$t(Je,Q,H),ee.add(Je)}else $t(Ae,Q,H),ee.add(Ae)}),_.pop(),m=null,ee},this.compileAsync=function(A,G,Q=null){let ee=this.compile(A,G,Q);return new Promise(H=>{function Ae(){if(ee.forEach(function(He){Ue.get(He).currentProgram.isReady()&&ee.delete(He)}),ee.size===0){H(A);return}setTimeout(Ae,10)}me.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Fi=null;function Es(A){Fi&&Fi(A)}function Ap(){Rr.stop()}function Cp(){Rr.start()}let Rr=new hm;Rr.setAnimationLoop(Es),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(A){Fi=A,ie.setAnimationLoop(A),A===null?Rr.stop():Rr.start()},ie.addEventListener("sessionstart",Ap),ie.addEventListener("sessionend",Cp),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(G),G=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,G,I),m=te.get(A,_.length),m.init(G),_.push(m),be.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),oe.setFromProjectionMatrix(be),ve=this.localClippingEnabled,ye=Z.init(this.clippingPlanes,ve),p=V.get(A,x.length),p.init(),x.push(p),ie.enabled===!0&&ie.isPresenting===!0){let Ae=y.xr.getDepthSensingMesh();Ae!==null&&qf(Ae,G,-1/0,y.sortObjects)}qf(A,G,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(_e,Ce),ae=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ae&&Se.addToRenderList(p,A),this.info.render.frame++,ye===!0&&Z.beginShadows();let Q=m.state.shadowsArray;de.render(Q,A,G),ye===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=p.opaque,H=p.transmissive;if(m.setupLights(),G.isArrayCamera){let Ae=G.cameras;if(H.length>0)for(let He=0,Je=Ae.length;He<Je;He++){let Ke=Ae[He];Pp(ee,H,A,Ke)}ae&&Se.render(A);for(let He=0,Je=Ae.length;He<Je;He++){let Ke=Ae[He];Rp(p,A,Ke,Ke.viewport)}}else H.length>0&&Pp(ee,H,A,G),ae&&Se.render(A),Rp(p,A,G);I!==null&&(M.updateMultisampleRenderTarget(I),M.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(y,A,G),Zt.resetDefaultState(),T=-1,w=null,_.pop(),_.length>0?(m=_[_.length-1],ye===!0&&Z.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function qf(A,G,Q,ee){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||oe.intersectsSprite(A)){ee&&Ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let He=O.update(A),Je=A.material;Je.visible&&p.push(A,He,Je,Q,Ze.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||oe.intersectsObject(A))){let He=O.update(A),Je=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ze.copy(A.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ze.copy(He.boundingSphere.center)),Ze.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Je)){let Ke=He.groups;for(let _t=0,Et=Ke.length;_t<Et;_t++){let je=Ke[_t],kt=Je[je.materialIndex];kt&&kt.visible&&p.push(A,He,kt,Q,Ze.z,je)}}else Je.visible&&p.push(A,He,Je,Q,Ze.z,null)}}let Ae=A.children;for(let He=0,Je=Ae.length;He<Je;He++)qf(Ae[He],G,Q,ee)}function Rp(A,G,Q,ee){let H=A.opaque,Ae=A.transmissive,He=A.transparent;m.setupLightsView(Q),ye===!0&&Z.setGlobalState(y.clippingPlanes,Q),ee&&Ee.viewport(L.copy(ee)),H.length>0&&Fc(H,G,Q),Ae.length>0&&Fc(Ae,G,Q),He.length>0&&Fc(He,G,Q),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Pp(A,G,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new xn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?kn:Fs,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let Ae=m.state.transmissionRenderTarget[ee.id],He=ee.viewport||L;Ae.setSize(He.z,He.w);let Je=y.getRenderTarget();y.setRenderTarget(Ae),y.getClearColor($),ne=y.getClearAlpha(),ne<1&&y.setClearColor(16777215,.5),y.clear(),ae&&Se.render(Q);let Ke=y.toneMapping;y.toneMapping=ur;let _t=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),ye===!0&&Z.setGlobalState(y.clippingPlanes,ee),Fc(A,Q,ee),M.updateMultisampleRenderTarget(Ae),M.updateRenderTargetMipmap(Ae),me.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let je=0,kt=G.length;je<kt;je++){let nn=G[je],an=nn.object,si=nn.geometry,Ht=nn.material,tt=nn.group;if(Ht.side===oi&&an.layers.test(ee.layers)){let As=Ht.side;Ht.side=Yn,Ht.needsUpdate=!0,Ip(an,Q,ee,si,Ht,tt),Ht.side=As,Ht.needsUpdate=!0,Et=!0}}Et===!0&&(M.updateMultisampleRenderTarget(Ae),M.updateRenderTargetMipmap(Ae))}y.setRenderTarget(Je),y.setClearColor($,ne),_t!==void 0&&(ee.viewport=_t),y.toneMapping=Ke}function Fc(A,G,Q){let ee=G.isScene===!0?G.overrideMaterial:null;for(let H=0,Ae=A.length;H<Ae;H++){let He=A[H],Je=He.object,Ke=He.geometry,_t=ee===null?He.material:ee,Et=He.group;Je.layers.test(Q.layers)&&Ip(Je,G,Q,Ke,_t,Et)}}function Ip(A,G,Q,ee,H,Ae){A.onBeforeRender(y,G,Q,ee,H,Ae),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(y,G,Q,ee,A,Ae),H.transparent===!0&&H.side===oi&&H.forceSinglePass===!1?(H.side=Yn,H.needsUpdate=!0,y.renderBufferDirect(Q,G,ee,H,A,Ae),H.side=hr,H.needsUpdate=!0,y.renderBufferDirect(Q,G,ee,H,A,Ae),H.side=oi):y.renderBufferDirect(Q,G,ee,H,A,Ae),A.onAfterRender(y,G,Q,ee,H,Ae)}function Oc(A,G,Q){G.isScene!==!0&&(G=mt);let ee=Ue.get(A),H=m.state.lights,Ae=m.state.shadowsArray,He=H.state.version,Je=X.getParameters(A,H.state,Ae,G,Q),Ke=X.getProgramCacheKey(Je),_t=ee.programs;ee.environment=A.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(A.isMeshStandardMaterial?C:b).get(A.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,_t===void 0&&(A.addEventListener("dispose",gt),_t=new Map,ee.programs=_t);let Et=_t.get(Ke);if(Et!==void 0){if(ee.currentProgram===Et&&ee.lightsStateVersion===He)return Dp(A,Je),Et}else Je.uniforms=X.getUniforms(A),A.onBeforeCompile(Je,y),Et=X.acquireProgram(Je,Ke),_t.set(Ke,Et),ee.uniforms=Je.uniforms;let je=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(je.clippingPlanes=Z.uniform),Dp(A,Je),ee.needsLights=W1(A),ee.lightsStateVersion=He,ee.needsLights&&(je.ambientLightColor.value=H.state.ambient,je.lightProbe.value=H.state.probe,je.directionalLights.value=H.state.directional,je.directionalLightShadows.value=H.state.directionalShadow,je.spotLights.value=H.state.spot,je.spotLightShadows.value=H.state.spotShadow,je.rectAreaLights.value=H.state.rectArea,je.ltc_1.value=H.state.rectAreaLTC1,je.ltc_2.value=H.state.rectAreaLTC2,je.pointLights.value=H.state.point,je.pointLightShadows.value=H.state.pointShadow,je.hemisphereLights.value=H.state.hemi,je.directionalShadowMap.value=H.state.directionalShadowMap,je.directionalShadowMatrix.value=H.state.directionalShadowMatrix,je.spotShadowMap.value=H.state.spotShadowMap,je.spotLightMatrix.value=H.state.spotLightMatrix,je.spotLightMap.value=H.state.spotLightMap,je.pointShadowMap.value=H.state.pointShadowMap,je.pointShadowMatrix.value=H.state.pointShadowMatrix),ee.currentProgram=Et,ee.uniformsList=null,Et}function Lp(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=zo.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Dp(A,G){let Q=Ue.get(A);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function G1(A,G,Q,ee,H){G.isScene!==!0&&(G=mt),M.resetTextureUnits();let Ae=G.fog,He=ee.isMeshStandardMaterial?G.environment:null,Je=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:$o,Ke=(ee.isMeshStandardMaterial?C:b).get(ee.envMap||He),_t=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Et=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),je=!!Q.morphAttributes.position,kt=!!Q.morphAttributes.normal,nn=!!Q.morphAttributes.color,an=ur;ee.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(an=y.toneMapping);let si=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ht=si!==void 0?si.length:0,tt=Ue.get(ee),As=m.state.lights;if(ye===!0&&(ve===!0||A!==w)){let bi=A===w&&ee.id===T;Z.setState(ee,A,bi)}let Wt=!1;ee.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==As.state.version||tt.outputColorSpace!==Je||H.isBatchedMesh&&tt.batching===!1||!H.isBatchedMesh&&tt.batching===!0||H.isBatchedMesh&&tt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&tt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&tt.instancing===!1||!H.isInstancedMesh&&tt.instancing===!0||H.isSkinnedMesh&&tt.skinning===!1||!H.isSkinnedMesh&&tt.skinning===!0||H.isInstancedMesh&&tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&tt.instancingMorph===!1&&H.morphTexture!==null||tt.envMap!==Ke||ee.fog===!0&&tt.fog!==Ae||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Z.numPlanes||tt.numIntersection!==Z.numIntersection)||tt.vertexAlphas!==_t||tt.vertexTangents!==Et||tt.morphTargets!==je||tt.morphNormals!==kt||tt.morphColors!==nn||tt.toneMapping!==an||tt.morphTargetsCount!==Ht)&&(Wt=!0):(Wt=!0,tt.__version=ee.version);let Oi=tt.currentProgram;Wt===!0&&(Oi=Oc(ee,G,H));let go=!1,hi=!1,va=!1,cn=Oi.getUniforms(),cs=tt.uniforms;if(Ee.useProgram(Oi.program)&&(go=!0,hi=!0,va=!0),ee.id!==T&&(T=ee.id,hi=!0),go||w!==A){Ee.buffers.depth.getReversed()?(he.copy(A.projectionMatrix),Cg(he),Rg(he),cn.setValue(D,"projectionMatrix",he)):cn.setValue(D,"projectionMatrix",A.projectionMatrix),cn.setValue(D,"viewMatrix",A.matrixWorldInverse);let tr=cn.map.cameraPosition;tr!==void 0&&tr.setValue(D,Ye.setFromMatrixPosition(A.matrixWorld)),Oe.logarithmicDepthBuffer&&cn.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&cn.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,hi=!0,va=!0)}if(H.isSkinnedMesh){cn.setOptional(D,H,"bindMatrix"),cn.setOptional(D,H,"bindMatrixInverse");let bi=H.skeleton;bi&&(bi.boneTexture===null&&bi.computeBoneTexture(),cn.setValue(D,"boneTexture",bi.boneTexture,M))}H.isBatchedMesh&&(cn.setOptional(D,H,"batchingTexture"),cn.setValue(D,"batchingTexture",H._matricesTexture,M),cn.setOptional(D,H,"batchingIdTexture"),cn.setValue(D,"batchingIdTexture",H._indirectTexture,M),cn.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&cn.setValue(D,"batchingColorTexture",H._colorsTexture,M));let _a=Q.morphAttributes;if((_a.position!==void 0||_a.normal!==void 0||_a.color!==void 0)&&Ve.update(H,Q,Oi),(hi||tt.receiveShadow!==H.receiveShadow)&&(tt.receiveShadow=H.receiveShadow,cn.setValue(D,"receiveShadow",H.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(cs.envMap.value=Ke,cs.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(cs.envMapIntensity.value=G.environmentIntensity),hi&&(cn.setValue(D,"toneMappingExposure",y.toneMappingExposure),tt.needsLights&&H1(cs,va),Ae&&ee.fog===!0&&W.refreshFogUniforms(cs,Ae),W.refreshMaterialUniforms(cs,ee,K,ue,m.state.transmissionRenderTarget[A.id]),zo.upload(D,Lp(tt),cs,M)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(zo.upload(D,Lp(tt),cs,M),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&cn.setValue(D,"center",H.center),cn.setValue(D,"modelViewMatrix",H.modelViewMatrix),cn.setValue(D,"normalMatrix",H.normalMatrix),cn.setValue(D,"modelMatrix",H.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let bi=ee.uniformsGroups;for(let tr=0,nr=bi.length;tr<nr;tr++){let Np=bi[tr];B.update(Np,Oi),B.bind(Np,Oi)}}return Oi}function H1(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function W1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,G,Q){Ue.get(A.texture).__webglTexture=G,Ue.get(A.depthTexture).__webglTexture=Q;let ee=Ue.get(A);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){let Q=Ue.get(A);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,Q=0){I=A,S=G,R=Q;let ee=!0,H=null,Ae=!1,He=!1;if(A){let Ke=Ue.get(A);if(Ke.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(D.FRAMEBUFFER,null),ee=!1;else if(Ke.__webglFramebuffer===void 0)M.setupRenderTarget(A);else if(Ke.__hasExternalTextures)M.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(Ke.__boundDepthTexture!==je){if(je!==null&&Ue.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(A)}}let _t=A.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(He=!0);let Et=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Et[G])?H=Et[G][Q]:H=Et[G],Ae=!0):A.samples>0&&M.useMultisampledRTT(A)===!1?H=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Et)?H=Et[Q]:H=Et,L.copy(A.viewport),Y.copy(A.scissor),k=A.scissorTest}else L.copy(Ne).multiplyScalar(K).floor(),Y.copy(it).multiplyScalar(K).floor(),k=wt;if(Ee.bindFramebuffer(D.FRAMEBUFFER,H)&&ee&&Ee.drawBuffers(A,H),Ee.viewport(L),Ee.scissor(Y),Ee.setScissorTest(k),Ae){let Ke=Ue.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ke.__webglTexture,Q)}else if(He){let Ke=Ue.get(A.texture),_t=G||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ke.__webglTexture,Q||0,_t)}T=-1},this.readRenderTargetPixels=function(A,G,Q,ee,H,Ae,He){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Je=Je[He]),Je){Ee.bindFramebuffer(D.FRAMEBUFFER,Je);try{let Ke=A.texture,_t=Ke.format,Et=Ke.type;if(!Oe.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-ee&&Q>=0&&Q<=A.height-H&&D.readPixels(G,Q,ee,H,Mt.convert(_t),Mt.convert(Et),Ae)}finally{let Ke=I!==null?Ue.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,G,Q,ee,H,Ae,He){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Je=Je[He]),Je){let Ke=A.texture,_t=Ke.format,Et=Ke.type;if(!Oe.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-ee&&Q>=0&&Q<=A.height-H){Ee.bindFramebuffer(D.FRAMEBUFFER,Je);let je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.bufferData(D.PIXEL_PACK_BUFFER,Ae.byteLength,D.STREAM_READ),D.readPixels(G,Q,ee,H,Mt.convert(_t),Mt.convert(Et),0);let kt=I!==null?Ue.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,kt);let nn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ag(D,nn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ae),D.deleteBuffer(je),D.deleteSync(nn),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,Q=0){A.isTexture!==!0&&(Ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);let ee=Math.pow(2,-Q),H=Math.floor(A.image.width*ee),Ae=Math.floor(A.image.height*ee),He=G!==null?G.x:0,Je=G!==null?G.y:0;M.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,Q,0,0,He,Je,H,Ae),Ee.unbindTexture()},this.copyTextureToTexture=function(A,G,Q=null,ee=null,H=0){A.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,A=arguments[1],G=arguments[2],H=arguments[3]||0,Q=null);let Ae,He,Je,Ke,_t,Et,je,kt,nn,an=A.isCompressedTexture?A.mipmaps[H]:A.image;Q!==null?(Ae=Q.max.x-Q.min.x,He=Q.max.y-Q.min.y,Je=Q.isBox3?Q.max.z-Q.min.z:1,Ke=Q.min.x,_t=Q.min.y,Et=Q.isBox3?Q.min.z:0):(Ae=an.width,He=an.height,Je=an.depth||1,Ke=0,_t=0,Et=0),ee!==null?(je=ee.x,kt=ee.y,nn=ee.z):(je=0,kt=0,nn=0);let si=Mt.convert(G.format),Ht=Mt.convert(G.type),tt;G.isData3DTexture?(M.setTexture3D(G,0),tt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(M.setTexture2DArray(G,0),tt=D.TEXTURE_2D_ARRAY):(M.setTexture2D(G,0),tt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let As=D.getParameter(D.UNPACK_ROW_LENGTH),Wt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Oi=D.getParameter(D.UNPACK_SKIP_PIXELS),go=D.getParameter(D.UNPACK_SKIP_ROWS),hi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,an.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,an.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,_t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Et);let va=A.isDataArrayTexture||A.isData3DTexture,cn=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let cs=Ue.get(A),_a=Ue.get(G),bi=Ue.get(cs.__renderTarget),tr=Ue.get(_a.__renderTarget);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,bi.__webglFramebuffer),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let nr=0;nr<Je;nr++)va&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,H,Et+nr),A.isDepthTexture?(cn&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(G).__webglTexture,H,nn+nr),D.blitFramebuffer(Ke,_t,Ae,He,je,kt,Ae,He,D.DEPTH_BUFFER_BIT,D.NEAREST)):cn?D.copyTexSubImage3D(tt,H,je,kt,nn+nr,Ke,_t,Ae,He):D.copyTexSubImage2D(tt,H,je,kt,nn+nr,Ke,_t,Ae,He);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else cn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(tt,H,je,kt,nn,Ae,He,Je,si,Ht,an.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(tt,H,je,kt,nn,Ae,He,Je,si,an.data):D.texSubImage3D(tt,H,je,kt,nn,Ae,He,Je,si,Ht,an):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,H,je,kt,Ae,He,si,Ht,an.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,H,je,kt,an.width,an.height,si,an.data):D.texSubImage2D(D.TEXTURE_2D,H,je,kt,Ae,He,si,Ht,an);D.pixelStorei(D.UNPACK_ROW_LENGTH,As),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Wt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Oi),D.pixelStorei(D.UNPACK_SKIP_ROWS,go),D.pixelStorei(D.UNPACK_SKIP_IMAGES,hi),H===0&&G.generateMipmaps&&D.generateMipmap(tt),Ee.unbindTexture()},this.copyTextureToTexture3D=function(A,G,Q=null,ee=null,H=0){return A.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,A=arguments[2],G=arguments[3],H=arguments[4]||0),Ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,Q,ee,H)},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&M.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?M.setTextureCube(A,0):A.isData3DTexture?M.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?M.setTexture2DArray(A,0):M.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){S=0,R=0,I=null,Ee.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var Fa=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hr=class extends ci{constructor(e=null,t=1,i=1,s,r,o,a,c,l=mi,f=mi,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ll=class extends gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Io=new re,N0=new re,ol=[],U0=new Bs,My=new re,Ta=new ke,Ea=new ks,Oa=class extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,My)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Io),U0.copy(e.boundingBox).applyMatrix4(Io),this.boundingBox.union(U0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Io),Ea.copy(e.boundingSphere).applyMatrix4(Io),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),e.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Io),N0.multiplyMatrices(i,Io),Ta.matrixWorld=N0,Ta.raycast(e,ol);for(let o=0,a=ol.length;o<a;o++){let c=ol[o];c.instanceId=r,c.object=this,t.push(c)}ol.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,fd,fs));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rh=class extends Vs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dl=new z,Nl=new z,z0=new re,Aa=new Ua,al=new ks,Mu=new z,F0=new z,Ph=class extends On{constructor(e=new Bt,t=new Rh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Dl.fromBufferAttribute(t,s-1),Nl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Dl.distanceTo(Nl);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;z0.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(z0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=l){let m=f.getX(v),x=f.getX(v+1),_=cl(this,e,Aa,c,m,x);_&&t.push(_)}if(this.isLineLoop){let v=f.getX(g-1),p=f.getX(d),m=cl(this,e,Aa,c,v,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=l){let m=cl(this,e,Aa,c,v,v+1);m&&t.push(m)}if(this.isLineLoop){let v=cl(this,e,Aa,c,g-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cl(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Dl.fromBufferAttribute(o,s),Nl.fromBufferAttribute(o,r),t.distanceSqToSegment(Dl,Nl,Mu,F0)>i)return;Mu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Mu);if(!(c<e.near||c>e.far))return{distance:c,point:F0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var O0=new z,B0=new z,Ul=class extends Ph{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)O0.fromBufferAttribute(t,s),B0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+O0.distanceTo(B0);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ih=class extends Vs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},k0=new re,Lh=new Ua,ll=new ks,fl=new z,Ba=class extends On{constructor(e=new Bt,t=new Ih){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;k0.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(k0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=u,v=d;g<v;g++){let p=l.getX(g);fl.fromBufferAttribute(h,p),V0(fl,p,c,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=u,v=d;g<v;g++)fl.fromBufferAttribute(h,g),V0(fl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function V0(n,e,t,i,s,r,o){let a=Lh.distanceSqToPoint(n);if(a<t){let c=new z;Lh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var zl=class extends ci{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ce:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new z,s=[],r=[],o=[],a=new z,c=new re;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Un(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ka=class extends Si{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dh=class extends ka{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ul=new z,wu=new md,Su=new md,Tu=new md,Nh=class extends Si{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(ul.subVectors(s[0],s[1]).add(s[0]),l=ul);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ul),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),wu.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,g,v,p),Su.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,g,v,p),Tu.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,g,v,p)}else this.curveType==="catmullrom"&&(wu.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),Su.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Tu.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return i.set(wu.calc(c),Su.calc(c),Tu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function G0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function wy(n,e){let t=1-n;return t*t*e}function Sy(n,e){return 2*(1-n)*n*e}function Ty(n,e){return n*n*e}function Ia(n,e,t,i){return wy(n,e)+Sy(n,t)+Ty(n,i)}function Ey(n,e){let t=1-n;return t*t*t*e}function Ay(n,e){let t=1-n;return 3*t*t*n*e}function Cy(n,e){return 3*(1-n)*n*n*e}function Ry(n,e){return n*n*n*e}function La(n,e,t,i,s){return Ey(n,e)+Ay(n,t)+Cy(n,i)+Ry(n,s)}var Fl=class extends Si{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(La(e,s.x,r.x,o.x,a.x),La(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uh=class extends Si{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(La(e,s.x,r.x,o.x,a.x),La(e,s.y,r.y,o.y,a.y),La(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends Si{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zh=class extends Si{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Si{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ia(e,s.x,r.x,o.x),Ia(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fh=class extends Si{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ia(e,s.x,r.x,o.x),Ia(e,s.y,r.y,o.y),Ia(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(G0(a,c.x,l.x,f.x,h.x),G0(a,c.y,l.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Oh=Object.freeze({__proto__:null,ArcCurve:Dh,CatmullRomCurve3:Nh,CubicBezierCurve:Fl,CubicBezierCurve3:Uh,EllipseCurve:ka,LineCurve:Ol,LineCurve3:zh,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:Fh,SplineCurve:Xo}),Bh=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Oh[s.type]().fromJSON(s))}return this}},Va=class extends Bh{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ol(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Bl(this.currentPoint.clone(),new ce(e,t),new ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Fl(this.currentPoint.clone(),new ce(e,t),new ce(i,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new ka(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wi=class n extends Bt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Un(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/t,h=new z,u=new ce,d=new z,g=new z,v=new z,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=t;x++){let _=i+x*f*s,y=Math.sin(_),E=Math.cos(_);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*y,h.y=e[S].y,h.z=e[S].x*E,o.push(h.x,h.y,h.z),u.x=x/t,u.y=S/(e.length-1),a.push(u.x,u.y);let R=c[3*S+0]*y,I=c[3*S+1],T=c[3*S+0]*E;l.push(R,I,T)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,E=y,S=y+e.length,R=y+e.length+1,I=y+1;r.push(E,S,I),r.push(R,I,S)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},qi=class n extends Wi{constructor(e=1,t=1,i=4,s=8){let r=new Va;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Yo=class n extends Bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,f=new ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,c.push(f.x,f.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class n extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],g=0,v=[],p=i/2,m=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2));function x(){let y=new z,E=new z,S=0,R=(t-e)/i;for(let I=0;I<=r;I++){let T=[],w=I/r,L=w*(t-e)+e;for(let Y=0;Y<=s;Y++){let k=Y/s,$=k*c+a,ne=Math.sin($),J=Math.cos($);E.x=L*ne,E.y=-w*i+p,E.z=L*J,h.push(E.x,E.y,E.z),y.set(ne,R,J).normalize(),u.push(y.x,y.y,y.z),d.push(k,1-w),T.push(g++)}v.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){let w=v[T][I],L=v[T+1][I],Y=v[T+1][I+1],k=v[T][I+1];(e>0||T!==0)&&(f.push(w,L,k),S+=3),(t>0||T!==r-1)&&(f.push(L,Y,k),S+=3)}l.addGroup(m,S,0),m+=S}function _(y){let E=g,S=new ce,R=new z,I=0,T=y===!0?e:t,w=y===!0?1:-1;for(let Y=1;Y<=s;Y++)h.push(0,p*w,0),u.push(0,w,0),d.push(.5,.5),g++;let L=g;for(let Y=0;Y<=s;Y++){let $=Y/s*c+a,ne=Math.cos($),J=Math.sin($);R.x=T*J,R.y=p*w,R.z=T*ne,h.push(R.x,R.y,R.z),u.push(0,w,0),S.x=ne*.5+.5,S.y=J*.5*w+.5,d.push(S.x,S.y),g++}for(let Y=0;Y<s;Y++){let k=E+Y,$=L+Y;y===!0?f.push($,$+1,k):f.push($+1,$,k),I+=3}l.addGroup(m,I,y===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zn=class n extends ut{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kh=class n extends Bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new z,y=new z,E=new z;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],y),d(t[S+2],E),c(_,y,E,x)}function c(x,_,y,E){let S=E+1,R=[];for(let I=0;I<=S;I++){R[I]=[];let T=x.clone().lerp(y,I/S),w=_.clone().lerp(y,I/S),L=S-I;for(let Y=0;Y<=L;Y++)Y===0&&I===S?R[I][Y]=T:R[I][Y]=T.clone().lerp(w,Y/L)}for(let I=0;I<S;I++)for(let T=0;T<2*(S-I)-1;T++){let w=Math.floor(T/2);T%2===0?(u(R[I][w+1]),u(R[I+1][w]),u(R[I][w])):(u(R[I][w+1]),u(R[I+1][w+1]),u(R[I+1][w]))}}function l(x){let _=new z;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function f(){let x=new z;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=p(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;o.push(y,1-E)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],E=o[x+4],S=Math.max(_,y,E),R=Math.min(_,y,E);S>.9&&R<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let x=new z,_=new z,y=new z,E=new z,S=new ce,R=new ce,I=new ce;for(let T=0,w=0;T<r.length;T+=9,w+=6){x.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),S.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),E.copy(x).add(_).add(y).divideScalar(3);let L=p(E);v(S,w+0,x,L),v(R,w+2,_,L),v(I,w+4,y,L)}}function v(x,_,y,E){E<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ga=class extends Va{constructor(e){super(e),this.uuid=Jo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Va().fromJSON(s))}return this}},Py={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=xm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,h,u,d;if(i&&(r=Uy(n,e,r,t)),n.length>80*t){a=l=n[0],c=f=n[1];for(let g=t;g<s;g+=t)h=n[g],u=n[g+1],h<a&&(a=h),u<c&&(c=u),h>l&&(l=h),u>f&&(f=u);d=Math.max(l-a,f-c),d=d!==0?32767/d:0}return Ha(r,o,t,a,c,d,0),o}};function xm(n,e,t,i,s){let r,o;if(s===Xy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=H0(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=H0(r,n[r],n[r+1],o);return o&&Kl(o,o.next)&&(qa(o),o=o.next),o}function Wr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Kl(t,t.next)||dn(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ha(n,e,t,i,s,r,o){if(!n)return;!o&&r&&ky(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Ly(n,i,s,r):Iy(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),qa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Dy(Wr(n),e,t),Ha(n,e,t,i,s,r,2)):o===2&&Ny(n,e,t,i,s,r):Ha(Wr(n),e,t,i,s,r,1);break}}}function Iy(n){let e=n.prev,t=n,i=n.next;if(dn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=h&&g.y<=d&&Do(s,a,r,c,o,l,g.x,g.y)&&dn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ly(n,e,t,i){let s=n.prev,r=n,o=n.next;if(dn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=f<h?f<u?f:u:h<u?h:u,v=a>c?a>l?a:l:c>l?c:l,p=f>h?f>u?f:u:h>u?h:u,m=Vh(d,g,e,t,i),x=Vh(v,p,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Do(a,f,c,h,l,u,_.x,_.y)&&dn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Do(a,f,c,h,l,u,y.x,y.y)&&dn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Do(a,f,c,h,l,u,_.x,_.y)&&dn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Do(a,f,c,h,l,u,y.x,y.y)&&dn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Dy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Kl(s,r)&&vm(s,i,i.next,r)&&Wa(s,r)&&Wa(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),qa(i),qa(i.next),i=n=r),i=i.next}while(i!==n);return Wr(i)}function Ny(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hy(o,a)){let c=_m(o,a);o=Wr(o,o.next),c=Wr(c,c.next),Ha(o,e,t,i,s,r,0),Ha(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Uy(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=xm(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Gy(l));for(s.sort(zy),r=0;r<s.length;r++)t=Fy(s[r],t);return t}function zy(n,e){return n.x-e.x}function Fy(n,e){let t=Oy(n,e);if(!t)return e;let i=_m(t,n);return Wr(i,i.next),Wr(t,t.next)}function Oy(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Do(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Wa(t,n)&&(h<f||h===f&&(t.x>s.x||t.x===s.x&&By(s,t)))&&(s=t,f=h)),t=t.next;while(t!==a);return s}function By(n,e){return dn(n.prev,n,e.prev)<0&&dn(e.next,n,n.next)<0}function ky(n,e,t,i){let s=n;do s.z===0&&(s.z=Vh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Vy(s)}function Vy(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function Vh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Gy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Do(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Hy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Wy(n,e)&&(Wa(n,e)&&Wa(e,n)&&qy(n,e)&&(dn(n.prev,n,e.prev)||dn(n,e.prev,e))||Kl(n,e)&&dn(n.prev,n,n.next)>0&&dn(e.prev,e,e.next)>0)}function dn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Kl(n,e){return n.x===e.x&&n.y===e.y}function vm(n,e,t,i){let s=dl(dn(n,e,t)),r=dl(dn(n,e,i)),o=dl(dn(t,i,n)),a=dl(dn(t,i,e));return!!(s!==r&&o!==a||s===0&&hl(n,t,e)||r===0&&hl(n,i,e)||o===0&&hl(t,n,i)||a===0&&hl(t,e,i))}function hl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function dl(n){return n>0?1:n<0?-1:0}function Wy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&vm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wa(n,e){return dn(n.prev,n,n.next)<0?dn(n,e,n.next)>=0&&dn(n,n.prev,e)>=0:dn(n,e,n.prev)<0||dn(n,n.next,e)<0}function qy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _m(n,e){let t=new Gh(n.i,n.x,n.y),i=new Gh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function H0(n,e,t,i){let s=new Gh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Da=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];W0(e),q0(i,e);let o=e.length;t.forEach(W0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,q0(i,t[c]);let a=Py.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function W0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function q0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var kl=class n extends Bt{constructor(e=new Ga([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Yy,_,y=!1,E,S,R,I;m&&(_=m.getSpacedPoints(f),y=!0,u=!1,E=m.computeFrenetFrames(f,!1),S=new z,R=new z,I=new z),u||(p=0,d=0,g=0,v=0);let T=a.extractPoints(l),w=T.shape,L=T.holes;if(!Da.isClockWise(w)){w=w.reverse();for(let ae=0,ge=L.length;ae<ge;ae++){let D=L[ae];Da.isClockWise(D)&&(L[ae]=D.reverse())}}let k=Da.triangulateShape(w,L),$=w;for(let ae=0,ge=L.length;ae<ge;ae++){let D=L[ae];w=w.concat(D)}function ne(ae,ge,D){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ge,D)}let J=w.length,ue=k.length;function K(ae,ge,D){let Xe,me,Oe,Ee=ae.x-ge.x,st=ae.y-ge.y,Ue=D.x-ae.x,M=D.y-ae.y,b=Ee*Ee+st*st,C=Ee*M-st*Ue;if(Math.abs(C)>Number.EPSILON){let N=Math.sqrt(b),U=Math.sqrt(Ue*Ue+M*M),O=ge.x-st/N,X=ge.y+Ee/N,W=D.x-M/U,V=D.y+Ue/U,te=((W-O)*M-(V-X)*Ue)/(Ee*M-st*Ue);Xe=O+Ee*te-ae.x,me=X+st*te-ae.y;let Z=Xe*Xe+me*me;if(Z<=2)return new ce(Xe,me);Oe=Math.sqrt(Z/2)}else{let N=!1;Ee>Number.EPSILON?Ue>Number.EPSILON&&(N=!0):Ee<-Number.EPSILON?Ue<-Number.EPSILON&&(N=!0):Math.sign(st)===Math.sign(M)&&(N=!0),N?(Xe=-st,me=Ee,Oe=Math.sqrt(b)):(Xe=Ee,me=st,Oe=Math.sqrt(b/2))}return new ce(Xe/Oe,me/Oe)}let _e=[];for(let ae=0,ge=$.length,D=ge-1,Xe=ae+1;ae<ge;ae++,D++,Xe++)D===ge&&(D=0),Xe===ge&&(Xe=0),_e[ae]=K($[ae],$[D],$[Xe]);let Ce=[],Ne,it=_e.concat();for(let ae=0,ge=L.length;ae<ge;ae++){let D=L[ae];Ne=[];for(let Xe=0,me=D.length,Oe=me-1,Ee=Xe+1;Xe<me;Xe++,Oe++,Ee++)Oe===me&&(Oe=0),Ee===me&&(Ee=0),Ne[Xe]=K(D[Xe],D[Oe],D[Ee]);Ce.push(Ne),it=it.concat(Ne)}for(let ae=0;ae<p;ae++){let ge=ae/p,D=d*Math.cos(ge*Math.PI/2),Xe=g*Math.sin(ge*Math.PI/2)+v;for(let me=0,Oe=$.length;me<Oe;me++){let Ee=ne($[me],_e[me],Xe);he(Ee.x,Ee.y,-D)}for(let me=0,Oe=L.length;me<Oe;me++){let Ee=L[me];Ne=Ce[me];for(let st=0,Ue=Ee.length;st<Ue;st++){let M=ne(Ee[st],Ne[st],Xe);he(M.x,M.y,-D)}}}let wt=g+v;for(let ae=0;ae<J;ae++){let ge=u?ne(w[ae],it[ae],wt):w[ae];y?(R.copy(E.normals[0]).multiplyScalar(ge.x),S.copy(E.binormals[0]).multiplyScalar(ge.y),I.copy(_[0]).add(R).add(S),he(I.x,I.y,I.z)):he(ge.x,ge.y,0)}for(let ae=1;ae<=f;ae++)for(let ge=0;ge<J;ge++){let D=u?ne(w[ge],it[ge],wt):w[ge];y?(R.copy(E.normals[ae]).multiplyScalar(D.x),S.copy(E.binormals[ae]).multiplyScalar(D.y),I.copy(_[ae]).add(R).add(S),he(I.x,I.y,I.z)):he(D.x,D.y,h/f*ae)}for(let ae=p-1;ae>=0;ae--){let ge=ae/p,D=d*Math.cos(ge*Math.PI/2),Xe=g*Math.sin(ge*Math.PI/2)+v;for(let me=0,Oe=$.length;me<Oe;me++){let Ee=ne($[me],_e[me],Xe);he(Ee.x,Ee.y,h+D)}for(let me=0,Oe=L.length;me<Oe;me++){let Ee=L[me];Ne=Ce[me];for(let st=0,Ue=Ee.length;st<Ue;st++){let M=ne(Ee[st],Ne[st],Xe);y?he(M.x,M.y+_[f-1].y,_[f-1].x+D):he(M.x,M.y,h+D)}}}oe(),ye();function oe(){let ae=s.length/3;if(u){let ge=0,D=J*ge;for(let Xe=0;Xe<ue;Xe++){let me=k[Xe];be(me[2]+D,me[1]+D,me[0]+D)}ge=f+p*2,D=J*ge;for(let Xe=0;Xe<ue;Xe++){let me=k[Xe];be(me[0]+D,me[1]+D,me[2]+D)}}else{for(let ge=0;ge<ue;ge++){let D=k[ge];be(D[2],D[1],D[0])}for(let ge=0;ge<ue;ge++){let D=k[ge];be(D[0]+J*f,D[1]+J*f,D[2]+J*f)}}i.addGroup(ae,s.length/3-ae,0)}function ye(){let ae=s.length/3,ge=0;ve($,ge),ge+=$.length;for(let D=0,Xe=L.length;D<Xe;D++){let me=L[D];ve(me,ge),ge+=me.length}i.addGroup(ae,s.length/3-ae,1)}function ve(ae,ge){let D=ae.length;for(;--D>=0;){let Xe=D,me=D-1;me<0&&(me=ae.length-1);for(let Oe=0,Ee=f+p*2;Oe<Ee;Oe++){let st=J*Oe,Ue=J*(Oe+1),M=ge+Xe+st,b=ge+me+st,C=ge+me+Ue,N=ge+Xe+Ue;Ye(M,b,C,N)}}}function he(ae,ge,D){c.push(ae),c.push(ge),c.push(D)}function be(ae,ge,D){Ze(ae),Ze(ge),Ze(D);let Xe=s.length/3,me=x.generateTopUV(i,s,Xe-3,Xe-2,Xe-1);mt(me[0]),mt(me[1]),mt(me[2])}function Ye(ae,ge,D,Xe){Ze(ae),Ze(ge),Ze(Xe),Ze(ge),Ze(D),Ze(Xe);let me=s.length/3,Oe=x.generateSideWallUV(i,s,me-6,me-3,me-2,me-1);mt(Oe[0]),mt(Oe[1]),mt(Oe[3]),mt(Oe[1]),mt(Oe[2]),mt(Oe[3])}function Ze(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function mt(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Zy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Oh[s.type]().fromJSON(s)),new n(i,e.options)}},Yy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],f=e[s*3+1];return[new ce(r,o),new ce(a,c),new ce(l,f)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-h),new ce(u,1-g),new ce(v,1-m)]:[new ce(a,1-c),new ce(f,1-h),new ce(d,1-g),new ce(p,1-m)]}};function Zy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xi=class n extends kh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Bn=class n extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new z,u=new z,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let x=[],_=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let S=E/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(S+y,1-_),x.push(l++)}f.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let _=f[m][x+1],y=f[m][x],E=f[m+1][x],S=f[m+1][x+1];(m!==0||o>0)&&d.push(_,y,S),(m!==i-1||c<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jt=class n extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new z,h=new z,u=new z;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let v=g/s*r,p=d/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(v,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vl=class extends Xt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ti=class extends Vs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=am,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gl=class extends Ti{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function pl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $y(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hh=class extends Zo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Op,endingEnd:Op}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bp:r=e,a=2*t-i;break;case kp:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bp:o=e,c=2*i-t;break;case kp:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,x=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,_=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let E=0;E!==a;++E)r[E]=m*o[f+E]+x*o[l+E]+_*o[c+E]+y*o[h+E];return r}},Wh=class extends Zo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(i-t)/(s-t),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},qh=class extends Zo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pl(t,this.TimeBufferType),this.values=pl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pl(e.times,Array),values:pl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bl:t=this.InterpolantFactoryMethodDiscrete;break;case uh:t=this.InterpolantFactoryMethodLinear;break;case Yf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return Yf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&$y(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yf,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,u=h-i,d=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[u+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=uh;var qr=class extends Yi{constructor(e,t,i){super(e,t,i)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=bl;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends Yi{};Xh.prototype.ValueTypeName="color";var Yh=class extends Yi{};Yh.prototype.ValueTypeName="number";var Zh=class extends Zo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let f=l+a;l!==f;l+=4)pr.slerpFlat(r,0,o,l-a,o,l,c);return r}},Hl=class extends Yi{InterpolantFactoryMethodLinear(e){return new Zh(this.times,this.values,this.getValueSize(),e)}};Hl.prototype.ValueTypeName="quaternion";Hl.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends Yi{constructor(e,t,i){super(e,t,i)}};Xr.prototype.ValueTypeName="string";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=bl;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var $h=class extends Yi{};$h.prototype.ValueTypeName="vector";var Jh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null}}},Jy=new Jh,Kh=class{constructor(e){this.manager=e!==void 0?e:Jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Kh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wl=class extends On{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ql=class extends Wl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eu=new re,X0=new z,Y0=new z,jh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;X0.setFromMatrixPosition(e.matrixWorld),t.position.copy(X0),Y0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Y0),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qh=class extends jh{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xl=class extends Wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Z0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Z0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Z0(){return performance.now()}var gd="\\[\\]\\.:\\/",Ky=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",jy="[^"+gd.replace("\\.","")+"]",Qy=/((?:WC+[\/:])*)/.source.replace("WC",xd),eb=/(WCOD+)?/.source.replace("WCOD",jy),tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),ib=new RegExp("^"+Qy+eb+tb+nb+"$"),sb=["material","materials","bones","map"],ed=class{constructor(e,t,i){let s=i||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},un=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ky,"")}static parseTrackName(e){let t=ib.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=ed;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p5=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var jl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ob=new Ho(-1,1,1,-1,0,1),vd=class extends Bt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},ab=new vd,Ei=class{constructor(e){this._mesh=new ke(ab,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ob)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ql=class extends gi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mr.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ei(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ya=class extends gi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ef=class extends gi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var tf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ql(jl),this.copyPass.material.blending=us,this.clock=new Yl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ya!==void 0&&(o instanceof Ya?i=!0:o instanceof ef&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ym={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var jo=class n extends gi{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new at(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new xn(r,o,{type:kn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new xn(r,o,{type:kn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=ym;this.highPassUniforms=mr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=jl;this.copyUniforms=mr.clone(f.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:yl,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new at,this.oldClearAlpha=1,this.basic=new ds,this.fsQuad=new Ei(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};jo.BlurDirectionX=new ce(1,0);jo.BlurDirectionY=new ce(0,1);var bm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nf=class extends gi{constructor(){super();let e=bm;this.uniforms=mr.clone(e.uniforms),this.material=new Vl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ei(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===id?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===od&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ie=n=>document.getElementById(n),{sin:F,cos:xe,PI:q,abs:le,min:bt,max:Me,floor:Le,sqrt:ui,exp:Kn,atan:In,pow:pn}=Math,Ms=Math.random,Vd=null,qe=()=>Ms(),sp=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},e1=n=>{let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0},Gd=window.NEWT_NAME||"Newt",$e=(n,e=0,t=1)=>bt(t,Me(e,n)),Te=(n,e,t)=>n+(e-n)*t,we=(n,e,t)=>(t=$e((t-n)/(e-n)),t*t*(3-2*t)),Pe=n=>n[Le(qe()*n.length)],se=(n,e)=>n+qe()*(e-n),bn=(n,e,t)=>new z(n,e,t),rp=window.__TEST,Ct=rp?!!window.__STB:!/[?&]ultra/.test(location.search)||!!window.NEWT_STB,yc=Ct&&(rp?!!window.__HQ:!(window.NEWT_STB||matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent))),Qn={paris:{n:"Paris",base:.105,amp:.05,L:120,ca:15,cl:64,cb:5.5,cm:35,tz:"Europe/Paris",noon:12.85,dst:1,day:1.95,road:"cob",mus:"valse",key:0,treat:"Turbo croissant !",fl:["#ffc9d6","#ffe0b0","#ff9db4"]},tokyo:{n:"Tokyo",base:.1,amp:.045,L:110,ca:14,cl:58,cb:6,cm:34,tz:"Asia/Tokyo",noon:11.7,dst:0,day:1.25,road:"asp",mus:"funk",key:2,sc:[0,2,5,7,9,12],treat:"Turbo onigiri !",fl:["#ffc2d8","#ffd9e6","#ff9fc0"]},ny:{n:"New York",base:.09,amp:.04,L:130,ca:15,cl:72,cb:5,cm:38,tz:"America/New_York",noon:11.95,dst:1,day:1.45,road:"asp",mus:"funk",key:-3,treat:"Turbo hot-dog !",fl:["#ffcf7a","#f0a24a","#ffe6b0"]},sf:{n:"San Francisco",base:.15,amp:.085,L:92,ca:13,cl:60,cb:6.5,cm:33,tz:"America/Los_Angeles",noon:12.2,dst:1,day:1.3,road:"rail",mus:"funk",key:0,treat:"Turbo donut !",fl:["#fff1c2","#ff9ecf","#ffd36b"]},lisboa:{n:"Lisbonne",base:.14,amp:.07,L:100,ca:17,cl:62,cb:7,cm:34,tz:"Europe/Lisbon",noon:12.6,dst:1,day:1.4,road:"cobr",mus:"valse",key:-2,treat:"Turbo pastel de nata !",fl:["#c9a4f0","#e2c8ff","#ffe0a0"]},bretagne:{n:"Bretagne",base:.125,amp:.06,L:108,ca:17,cl:66,cb:6.5,cm:35,tz:"Europe/Paris",noon:13.25,dst:1,day:1.95,road:"cob",mus:"breizh",key:0,treat:"Turbo kouign-amann !",fl:["#9fb6ff","#ffb3da","#ffe9a0"]},roma:{n:"Rome",lock:1200,base:.11,amp:.055,L:112,ca:16,cl:64,cb:6,cm:35,tz:"Europe/Rome",noon:12.15,dst:1,day:1.5,road:"cob",mus:"taran",key:0,treat:"Turbo gelato !",fl:["#ffd98a","#ffb3a0","#fff0c4"]}},vt="bretagne",pt=Qn.bretagne,t1=["bretagne",...Object.keys(Qn).filter(n=>n!="bretagne")],yt=n=>-pt.base*n+pt.amp*pt.L/(2*q)*F(2*q*n/pt.L),yi=n=>-pt.base+pt.amp*xe(2*q*n/pt.L),dt=n=>pt.ca*F(n/pt.cl)+pt.cb*F(n/pt.cm),is=n=>pt.ca/pt.cl*xe(n/pt.cl)+pt.cb/pt.cm*xe(n/pt.cm),io=n=>-pt.ca/pt.cl/pt.cl*F(n/pt.cl)-pt.cb/pt.cm/pt.cm*F(n/pt.cm),gs=24,Ef=6.95,n1=2.4,Gs=6.4,bc=9.6,Wn=new Il({canvas:Ie("c"),antialias:!1,powerPreference:"high-performance"});Wn.shadowMap.enabled=!0;Wn.shadowMap.type=td;Wn.toneMapping=Xa;var Pt=new Fa,Tt=new ii(66,1,.4,2600),pa=new tf(Wn,new xn(4,4,{type:kn})),Mm=()=>new xn(4,4,{type:kn,samples:4,depthTexture:new qo(4,4,Os)}),_f=[Mm(),Mm()],_d=0,ac=(n,e,t)=>new Ei(new Xt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:t||"varying vec2 u;uniform sampler2D c,d;uniform vec2 px;uniform vec3 sp,sc;uniform float asp;void main(){"+n+"}"})),Yr=()=>new xn(4,4,{type:kn,depthBuffer:!1}),Hd=class extends gi{constructor(){super(),this.needsSwap=!1;let e=i=>({value:i}),t=()=>new ce;this.q=ac("vec3 k=texture2D(c,u).rgb,bb=(texture2D(c,u+vec2(px.x,0.)).rgb+texture2D(c,u-vec2(px.x,0.)).rgb+texture2D(c,u+vec2(0.,px.y)).rgb+texture2D(c,u-vec2(0.,px.y)).rgb)*.25;k=max(k+clamp((k-bb)*.12,-.06,.06),0.)+texture2D(d,u).rgb;float lu=dot(k,vec3(.3,.6,.1));k=max(mix(vec3(lu),k,1.12),0.);gl_FragColor=vec4(k,1.);",{c:e(null),d:e(null),px:e(t())}),this.dn=ac("vec3 k=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++)k+=min(texture2D(c,u+(vec2(float(x),float(y))-1.5)*px).rgb,vec3(1.4));gl_FragColor=vec4(k/16.,1.);",{c:e(null),px:e(t())}),this.bl=ac("vec3 k=texture2D(c,u).rgb*.227;k+=(texture2D(c,u+px*1.385).rgb+texture2D(c,u-px*1.385).rgb)*.316;k+=(texture2D(c,u+px*3.23).rgb+texture2D(c,u-px*3.23).rgb)*.0703;gl_FragColor=vec4(k,1.);",{c:e(null),px:e(t())}),this.ry=ac("vec2 dl=sp.xy-u;float a=0.,w=0.;for(int i=0;i<28;i++){float t=(float(i)+.5)/28.;vec2 q=u+dl*t*.95;float f=1.-t*.45;w+=f;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)a+=smoothstep(.9985,.99995,texture2D(d,q).r)*f;}float l=length(dl*vec2(asp,1.));gl_FragColor=vec4(sc*pow(a/w,1.6)*exp(-l*2.6)*sp.z,1.);",{d:e(null),sp:e(new z),sc:e(new at),asp:e(1)}),this.L=[Yr(),Yr(),Yr(),Yr()],this.H=[Yr(),Yr()],this.mbT=Yr(),this.hf=0,this.fresh=2,this.n=0,this.vp=new re,this.pvp=new re,this.inv=new re,this.inv0=new re,this.dp=new z,this.mb=new Ei(new Xt({depthTest:!1,depthWrite:!1,uniforms:{c:e(null),d:e(null),inv:e(this.inv0),vp:e(this.vp),pvp:e(this.pvp),dg:e(new z),tr:e(0),sh:e(.5)},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D c,d;uniform mat4 inv,vp,pvp;uniform vec3 dg;uniform float tr,sh;
float own(vec2 q){float z=texture2D(d,q).r;vec4 P=inv*vec4(q*2.-1.,z*2.-1.,1.);P/=P.w;vec3 r=P.xyz-dg;return dot(r-vec3(0.,.7,0.),r-vec3(0.,.7,0.))<1.7&&r.y>.05-r.z*tr?0.:1.;}
void main(){vec3 k=texture2D(c,u).rgb;float z=texture2D(d,u).r;if(own(u)<.5){gl_FragColor=vec4(k,1.);return;}vec4 P=inv*vec4(u*2.-1.,z*2.-1.,1.);P/=P.w;vec4 a=vp*P,b=pvp*P;vec2 v=(a.xy/a.w-b.xy/b.w)*.5*sh;float l=length(v);if(l<.0006||b.w<.1){gl_FragColor=vec4(k,1.);return;}v*=min(1.,.055/l);float w=1.;for(int i=1;i<6;i++){float f=float(i)/5.5;for(int j=0;j<2;j++){vec2 q=u+v*(j==0?f:-f);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)continue;float o=own(q);k+=texture2D(c,q).rgb*o;w+=o;}}gl_FragColor=vec4(k/w,1.);}`})),this.ta=new Ei(new Xt({depthTest:!1,depthWrite:!1,uniforms:{c:e(null),d:e(null),h:e(null),px:e(t()),inv:e(this.inv),vp:e(this.vp),pvp:e(this.pvp),dg:e(new z),dv:e(new z),tr:e(new Kt),al:e(.1)},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D c,d,h;uniform vec2 px;uniform mat4 inv,vp,pvp;uniform vec3 dg,dv;uniform vec4 tr;uniform float al;
vec3 tm(vec3 k){return k/(1.+max(k.r,max(k.g,k.b)));}vec3 im(vec3 k){return k/max(1.-max(k.r,max(k.g,k.b)),.02);}
void main(){vec3 k=tm(texture2D(c,u).rgb),a=vec3(0.),b=vec3(0.);float z=1.;vec2 zo=vec2(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(float(x),float(y))*px;vec3 q=tm(texture2D(c,u+o).rgb);a+=q;b+=q*q;float w=texture2D(d,u+o).r;if(w<z){z=w;zo=o;}}
a/=9.;vec3 sg=sqrt(max(b/9.-a*a,0.));vec4 P=inv*vec4((u+zo)*2.-1.,z*2.-1.,1.);P/=P.w;vec3 Q=P.xyz;vec3 rl=P.xyz-dg;if(dot(rl-vec3(0.,.7,0.),rl-vec3(0.,.7,0.))<1.7&&rl.y>.05-rl.z*tr.x)Q-=dv;
vec4 n=vp*vec4(P.xyz,1.),o=pvp*vec4(Q,1.);vec2 hu=u-(n.xy/n.w-o.xy/o.w)*.5;float f=al;if(hu.x<0.||hu.x>1.||hu.y<0.||hu.y>1.||o.w<.1)f=1.;vec3 H=tm(texture2D(h,hu).rgb);vec3 e=sg*1.35+.004;vec3 dl=H-a;vec3 r3=abs(dl)/e;float m=max(r3.x,max(r3.y,r3.z));if(m>1.)H=a+dl/m;gl_FragColor=vec4(im(mix(H,k,f)),1.);}`}))}setSize(e,t){this.w=e,this.h=t;for(let i of _f)i.setSize(e,t);for(let i of this.H)i.setSize(e,t);this.mbT.setSize(e,t),this.fresh=2;for(let i of this.L)i.setSize(Me(1,e>>2),Me(1,t>>2))}go(e,t,i,s){for(let r in s)t.material.uniforms[r].value=s[r];e.setRenderTarget(i),t.render(e)}blur(e,t,i){let s=this.w>>2,r=this.h>>2;this.go(e,this.bl,i,{c:t.texture,px:new ce(1/s,0)}),this.go(e,this.bl,t,{c:i.texture,px:new ce(0,1/r)})}render(e,t,i){let s=_f[_d];_d^=1;let[r,o,a,c]=this.L;ft.uPC.value=r.texture,ft.uPD.value=_f[_d].depthTexture,Tt.updateMatrixWorld();let l=Tt.projectionMatrix.elements,f=(E,S)=>{let R=1,I=0;for(;E>0;)R/=S,I+=R*(E%S),E=Le(E/S);return I-.5},h=this.n++%8+1,u=f(h,2),d=f(h,3);this.pvp.copy(this.vp),this.vp.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),l[8]+=u*1.1/this.w,l[9]+=d*1.1/this.h,Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),e.setRenderTarget(s),e.clear(),e.render(Pt,Tt),ft.uPV.value.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),this.inv.copy(ft.uPV.value).invert(),Tt.updateProjectionMatrix();let g=this.H[this.hf],v=this.H[this.hf^=1],p=En.position.clone().sub(this.dp);this.dp.copy(En.position),this.go(e,this.ta,g,{c:s.texture,d:s.depthTexture,h:v.texture,px:new ce(1/this.w,1/this.h),dg:En.position,dv:p,tr:new Kt(-yi(j),0,0,0),al:this.fresh>0?1:.06}),this.fresh--,ft.uNight.value>.03&&ft.uSSR.value&&(this.go(e,this.dn,r,{c:s.texture,px:new ce(1/this.w,1/this.h)}),this.blur(e,r,o));let m=ft.uSunD.value.clone().multiplyScalar(1e3).add(Tt.position).project(Tt),x=Tt.getWorldDirection(new z).dot(ft.uSunD.value),_=es<2?we(.35,.8,x)*.5*(1-ft.uNight.value):0;_>.004?(this.go(e,this.ry,a,{d:s.depthTexture,sp:new z(m.x*.5+.5,m.y*.5+.5,_),sc:ft.uSunC.value,asp:Tt.aspect}),this.blur(e,a,c)):(e.setRenderTarget(a),e.clear());let y=g;es<3&&ot!="menu"&&!this.nomb&&(this.go(e,this.mb,this.mbT,{c:g.texture,d:s.depthTexture,dg:En.position,tr:-yi(j),sh:$e(.0125/Me(k1,.004),.35,1.1)}),y=this.mbT),this.go(e,this.q,i,{c:y.texture,d:a.texture,px:new ce(1/this.w,1/this.h)})}},cb=new Hd;pa.addPass(cb);var Mc=new jo(new ce(256,256),.4,.6,1);pa.addPass(Mc);pa.addPass(new nf);var es=0,_i=yc?bt(2*(devicePixelRatio||1),ui(6e6/(innerWidth*innerHeight||1))):Ct?bt(devicePixelRatio||1,2.4,ui((window.NEWT_PX||21e5)/(innerWidth*innerHeight||1))):bt(devicePixelRatio||1,1.6,ui(15e5/(innerWidth*innerHeight||1))),na=new xn(4,4,{type:kn}),Wd=new xn(4,4,{depthBuffer:!1}),Xs=[0,1].map(()=>new xn(4,4,{type:kn,depthBuffer:!1})),Ys={c:{value:null},px:{value:new ce},b:{value:null},ex:{value:1},st:{value:.2}},zf=n=>ac("",Ys,"varying vec2 u;uniform sampler2D c,b;uniform vec2 px;uniform float ex,st;"+n),lb=zf("void main(){vec3 k=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec3 q=min(texture2D(c,u+(vec2(float(x),float(y))-1.5)*px).rgb,vec3(1.8));k+=q*smoothstep(.75,1.3,max(q.r,max(q.g,q.b)));}gl_FragColor=vec4(k/16.,1.);}"),wm=zf("void main(){vec3 k=texture2D(c,u).rgb*.227;k+=(texture2D(c,u+px*1.385).rgb+texture2D(c,u-px*1.385).rgb)*.316;k+=(texture2D(c,u+px*3.23).rgb+texture2D(c,u-px*3.23).rgb)*.0703;gl_FragColor=vec4(k,1.);}"),fb=zf(`vec3 aces(vec3 k){k*=ex/.6;k=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*k;vec3 a=k*(k+.0245786)-.000090537,b=k*(.983729*k+.432951)+.238081;k=a/b;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*k,0.,1.);}
void main(){vec3 k=texture2D(c,u).rgb+texture2D(b,u).rgb*st;float lu=dot(k,vec3(.3,.6,.1));k=aces(max(mix(vec3(lu),k,1.12),0.));k=mix(k*12.92,1.055*pow(max(k,vec3(.0001)),vec3(.41666))-.055,step(.0031308,k));gl_FragColor=vec4(k,1.);}`),ub=zf("float L(vec3 k){return dot(k,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(c,u).rgb;float a=L(texture2D(c,u+vec2(-1.,-1.)*px).rgb),b=L(texture2D(c,u+vec2(1.,-1.)*px).rgb),d=L(texture2D(c,u+vec2(-1.,1.)*px).rgb),e=L(texture2D(c,u+vec2(1.,1.)*px).rgb),o=L(m),lo=min(o,min(min(a,b),min(d,e))),hi=max(o,max(max(a,b),max(d,e)));vec2 v=vec2(-((a+b)-(d+e)),(a+d)-(b+e));float q=max((a+b+d+e)*.03125,.0078),n=1./(min(abs(v.x),abs(v.y))+q);v=clamp(v*n,-8.,8.)*px;vec3 A=.5*(texture2D(c,u+v*(1./3.-.5)).rgb+texture2D(c,u+v*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(c,u-v*.5).rgb+texture2D(c,u+v*.5).rgb);float l=L(B);gl_FragColor=vec4(l<lo||l>hi?A:B,1.);}");function Za(n,e,t){Ys.c.value=e,Wn.setRenderTarget(t),n.render(Wn)}function la(){if(!Ct)return pa.render();ft.uPC.value=ft.uPD.value=null,Wn.setRenderTarget(na),Wn.clear(),Wn.render(Pt,Tt);let n=na.width,e=na.height,t=Xs[0].width,i=Xs[0].height;Ys.px.value.set(1/n,1/e),Za(lb,na.texture,Xs[0]);for(let s=1;s<3;s++)Ys.px.value.set(s/t,0),Za(wm,Xs[0].texture,Xs[1]),Ys.px.value.set(0,s/i),Za(wm,Xs[1].texture,Xs[0]);Ys.b.value=Xs[0].texture,Ys.ex.value=Wn.toneMappingExposure,Ys.st.value=Te(.25,.8,ft.uNight.value),Za(fb,na.texture,Wd),Ys.px.value.set(1/n,1/e),Za(ub,Wd.texture,null)}function wc(){let n=innerWidth,e=innerHeight;if(Wn.setPixelRatio(_i),Wn.setSize(n,e,!1),Ct){let t=Le(n*_i),i=Le(e*_i);na.setSize(t,i),Wd.setSize(t,i);for(let s of Xs)s.setSize(t>>2,i>>2);Tt.aspect=n/e,Tt.updateProjectionMatrix();return}pa.setPixelRatio(_i),pa.setSize(n,e),Mc.setSize(n*_i/2,e*_i/2),Tt.aspect=n/e,Tt.updateProjectionMatrix()}addEventListener("resize",wc);var Pn=n=>new at(n),ft={uTop:{value:Pn(0)},uHor:{value:Pn(0)},uSunC:{value:Pn(0)},uSunD:{value:bn(0,1,0)},uNight:{value:0},uT:{value:0},uFog:{value:.0042},uTrk:{value:new Kt},uCrv:{value:new Kt},uLampC:{value:Pn("#ffb060")},uDisc:{value:1},uPC:{value:null},uPD:{value:null},uPV:{value:new re},uNF:{value:new ce(.4,2600)},uSSR:{value:1},uMv:{value:0},uNeon:{value:0},uSnow:{value:0},uWet:{value:0}},op=`uniform vec3 uTop,uHor,uSunC,uSunD,uLampC;uniform float uNight,uT,uFog,uNeon,uSnow,uWet;uniform vec4 uTrk,uCrv;
vec3 hazeCol(vec3 d){float m=max(dot(d,uSunD),0.);return uHor+uSunC*(pow(m,5.)*.22+pow(m,40.)*.35)*(1.-uNight*.8);}
vec3 skyCol(vec3 d){float y=max(d.y,0.);return mix(hazeCol(d),uTop+uSunC*pow(max(dot(d,uSunD),0.),8.)*.12,1.-exp(-y*4.2));}
float trkH(float s){return -uTrk.x*s+uTrk.y*uTrk.z/6.28318*sin(6.28318*s/uTrk.z);}
float trkX(float s){return uCrv.x*sin(s/uCrv.y)+uCrv.z*sin(s/uCrv.w);}
float hsh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float hs2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs2(i),hs2(i+vec2(1,0)),f.x),mix(hs2(i+vec2(0,1)),hs2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns2(p);p=p*2.03+7.;a*=.5;}return s;}
`;function hb(n,e={}){return n.fog=!1,n.onBeforeCompile=t=>{Object.assign(t.uniforms,ft,e.u||{}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vLY;${e.mat?"attribute vec2 mt;varying vec2 vMt;"+(Ct?"attribute vec4 av;varying vec4 vAv;varying float vFr;":""):""}uniform float uT;${e.vh||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLY=position.y;${e.mat?"vMt=mt;"+(Ct?"vAv=av;vFr="+(e.mon?"0.":"smoothstep(14.,85.,distance((modelMatrix*vec4(position,1.)).xyz,cameraPosition))")+";":""):""}${e.v||""}`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWP=(modelMatrix*w).xyz;}`);let i=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vLY;${e.mat?"varying vec2 vMt;"+(Ct?"varying vec4 vAv;varying float vFr;":""):""}${op}${e.fh||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${e.f||""}${Ct&&e.mat&&e.haze==null?"if(vMt.x<=1.)diffuseColor.rgb=mix(diffuseColor.rgb,vAv.rgb,vFr*.8);":""}${e.fade?`diffuseColor.a=1.-smoothstep(${e.fade[0]}.,${e.fade[1]}.,distance(vWP,cameraPosition));`:""}`).replace("#include <lights_physical_fragment>",`${e.fur||e.gnd?"":`if(uSnow>0.${e.mat?"&&vMt.x<=1.":""}){vec3 wn_=inverseTransformDirection(normal,viewMatrix);float sn_=smoothstep(.42,.80,wn_.y+(ns2(vWP.xz*1.7+vWP.y)-.5)*.22)*uSnow;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.93),sn_*.95);}`}
#include <lights_physical_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${e.nolamp?"":`if(uNight>.02){vec3 wn=inverseTransformDirection(normal,viewMatrix),vd=normalize(cameraPosition-vWP);float s=-vWP.z,b=floor(s/${gs}.);vec3 ld=vec3(0.),ls=vec3(0.);
float sh2=max(2./(roughnessFactor*roughnessFactor+.002)-2.,1.);
for(int k=0;k<2;k++){float ps=(b+float(k))*${gs}.;float cx=trkX(ps),cy=trkH(ps)+4.5;for(int j=0;j<2;j++){vec3 L=vec3(cx+(j==0?-${Ef-.7}:${Ef-.7}),cy,-ps)-vWP;float d2=dot(L,L),fz_=1.-smoothstep(13.,23.,abs(L.z));L/=sqrt(d2);float at=fz_/(1.+d2*.045);at*=min(at,.62)*2.2+.25;ld+=max(dot(wn,L)*.8+.2,0.)*at;vec3 hv=normalize(L+vd);ls+=pow(max(dot(wn,hv),0.),min(sh2,130.))*(min(sh2,130.)+2.)*.014*at*(1.-roughnessFactor)*step(0.,dot(wn,L));}}
reflectedLight.directDiffuse+=diffuseColor.rgb*${e.fur?"mix(uLampC,vec3(.72,.66,.6),.6)":"uLampC"}*ld*uNight*${(e.lamp||1.5).toFixed(2)};reflectedLight.directSpecular+=uLampC*min(ls,vec3(.9))*uNight;}`}${e.le||""}`).replace("#include <fog_fragment>",`{vec3 d=vWP-cameraPosition;float l=length(d);d/=l;float k=${e.haze!=null?e.haze.toFixed(2):"1.-exp(-l*l*uFog*uFog)"};gl_FragColor.rgb=mix(min(gl_FragColor.rgb,vec3(${Ct?"1.5":"2.4"})),hazeCol(d),k*(${e.fur?"1.":"gl_FragColor.a"}));}`);e.leaf&&(i=i.replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")),e.mat&&(i=i.replace("#include <roughnessmap_fragment>",Ct?"float roughnessFactor=max(mix(vMt.y,.8,vFr),.22);":"float roughnessFactor=vMt.y;").replace("#include <emissivemap_fragment>",`float g=vMt.x;if(g>2.)totalEmissiveRadiance+=diffuseColor.rgb*(g-2.);else if(g>1.)totalEmissiveRadiance+=${e.mon?"(g<1.12?diffuseColor.rgb*vec3(1.35,.98,.60)*mix(1.5,.42,smoothstep(0.,22.,vLY)):vColor.rgb)":"vColor.rgb"}*(g-1.)*4.5*uNight;else if(g>0.)totalEmissiveRadiance+=vec3(1.,.56,.22)*g*.95*uNight${Ct&&e.haze==null?"*(1.-vFr*.8);if(g<=1.)totalEmissiveRadiance+=vec3(1.,.56,.22)*vAv.a*.8*uNight*vFr*.8":""};`)),(e.post||(()=>0))(t),t.fragmentShader=i},n.customProgramCacheKey=()=>JSON.stringify([e.vh,e.mat,e.leaf,e.haze,e.v,e.f,e.nolamp,e.lamp,e.fh,e.fade,e.mon,e.le?1:0,e.gnd]),n}var as=(n,e)=>hb(new Ti(n),e),cc=(n,e)=>{let t=e(n),i=new Hr(t,n,n);return i.wrapS=i.wrapT=Vr,i.magFilter=ai,i.minFilter=Gi,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i},lc=(n,e)=>{let t=new Uint8Array(n*n*4);for(let i=0;i<n;i++)for(let s=0;s<n;s++){let r=e(s,i),o=(i*n+s)*4;t[o]=t[o+1]=t[o+2]=$e(r)*255,t[o+3]=255}return t},$i=(n,e)=>{let t=F(n*127.1+e*311.7)*43758.5453;return t-Le(t)},db=cc(256,n=>{let e=new Float32Array(n*n).fill(.18);for(let t=0;t<950;t++){let i=qe()*n,s=qe()*n,r=qe()*6.28,o=se(9,16),a=o*.42,c=.35+.65*t/950*se(.75,1.1),l=xe(r),f=F(r),h=Math.ceil(o);for(let u=-h;u<=h;u++)for(let d=-h;d<=h;d++){let g=(d*l+u*f)/o,v=(-d*f+u*l)/a,p=g*g+v*v*(1+.7*g);if(p<1){let m=(Le(s+u)%n+n)%n*n+(Le(i+d)%n+n)%n;e[m]=c*(.72+.28*(1-p))*(le(v)<.1?.82:1)*(v>0?1:.86)}}}return lc(n,(t,i)=>e[i*n+t])}),Af={stone:cc(256,n=>lc(n,(e,t)=>{let s=n/4,r=Le(t/s),o=n/2,a=(e+(r&1)*o/2)%n,c=t%s,l=a%o,f=bt(bt(c,s-c),bt(l,o-l));return(.8+.13*$i(Le(a/o),r)+.1*($i(e,t)-.5)+.012*F(e*.049)*F(t*.0736))*(f<1.4?.72:1)})),brick:cc(256,n=>lc(n,(e,t)=>{let s=n/16,r=Le(t/s),o=n/8,a=(e+(r&1)*o/2)%n,c=t%s,l=a%o;return bt(bt(c,s-c),bt(l,o-l))<1.3?1:.55+.34*$i(Le(a/o)+3,r)+.12*($i(e,t)-.5)})),gran:cc(256,n=>{let i=n/6,s=n/9;return lc(n,(r,o)=>{let a=9e9,c=9e9,l=0,f=Le(r/i),h=Le(o/s);for(let d=-1;d<2;d++)for(let g=-1;g<2;g++){let v=((f+d)%6+6)%6,p=((h+g)%9+9)%9,m=(f+d+.5+.62*($i(v,p)-.5)+(h+g&1)*.35)*i,x=(h+g+.5+.45*($i(v+9,p+4)-.5))*s,_=Math.hypot((r-m)*.72,(o-x)*1.25);_<a?(c=a,a=_,l=v*13+p):_<c&&(c=_)}let u=c-a;return u<3?1:(.5+.34*$i(l,7)+.13*($i(r,o)-.5))*(u<5?.94:1)})}),plaster:cc(256,n=>lc(n,(e,t)=>{let i=(s,r)=>{let o=e*s/n,a=t*s/n,c=Le(o),l=Le(a),f=o-c,h=a-l,u=(v,p)=>$i((v%s+s)%s+r,(p%s+s)%s),d=f*f*(3-2*f),g=h*h*(3-2*h);return Te(Te(u(c,l),u(c+1,l),d),Te(u(c,l+1),u(c+1,l+1),d),g)};return .72+.2*i(6,1)+.13*i(22,5)+.09*($i(e,t)-.5)}))},pb={paris:["stone",.42,.8],tokyo:["plaster",.3,.9],ny:["brick",.62,1],sf:["plaster",.35,.6],lisboa:["plaster",.33,1],bretagne:["gran",.36,1],roma:["plaster",.24,1.15]},i1={value:Af.stone},s1={value:new ce(.42,.8)},mb={value:db},Sc=as({vertexColors:!0},{mat:1,u:{uWT:i1,uWP:s1},fh:"uniform sampler2D uWT;uniform vec2 uWP;",f:"{vec3 gn=normalize(cross(dFdx(vWP),dFdy(vWP)));if(vMt.y>.3&&vMt.x<=0.&&abs(gn.y)<.6){float ds=distance(vWP,cameraPosition),u_=abs(gn.x)>abs(gn.z)?vWP.z:vWP.x;float w=texture2D(uWT,vec2(u_,vLY)*uWP.x).r;float red=smoothstep(1.35,1.9,diffuseColor.r/max(diffuseColor.b,.01));diffuseColor.rgb*=mix(1.,.30+.88*w,uWP.y*mix(1.,red,step(.6,uWP.x))*(1.-smoothstep(24.,60.,ds)));}float n=ns2(vec2(vWP.x+vWP.z,vWP.y)*vec2(.9,.5))*.6+ns2(vec2(vWP.x+vWP.z,vWP.y)*7.)*.4;n=mix(n,.5,smoothstep(12.,45.,distance(vWP,cameraPosition)));diffuseColor.rgb*=(.86+.24*n)*mix(.62,1.,smoothstep(-.1,1.6,vLY));if(vMt.x<-.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.43,.33),smoothstep(14.,60.,distance(vWP,cameraPosition))*.9);}"}),Qt=as({vertexColors:!0},{mat:1}),r1=as({vertexColors:!0},{mat:1,mon:1,u:{uST:{value:Af.stone},uPL:{value:Af.plaster}},fh:"uniform sampler2D uST,uPL;",f:`{float mx=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)),pal=(vMt.x<=0.||(vMt.x>1.&&vMt.x<1.12))&&vMt.y>.3?(1.-smoothstep(.45,.66,(mx-mn)/max(mx,.01)))*smoothstep(.16,.36,mx):0.;
vec3 gn=normalize(cross(dFdx(vWP),dFdy(vWP)));float up=smoothstep(.5,.7,abs(gn.y)),ds=distance(vWP,cameraPosition),u_=abs(gn.x)>abs(gn.z)?vWP.z:vWP.x;vec2 q=vec2(u_,vWP.y);
float bl=mix(texture2D(uST,q*.21).r,.86,max(up,smoothstep(45.,130.,ds))),pt=texture2D(uPL,q*vec2(.055,.022)).r;
vec3 st=diffuseColor.rgb/max(mx,.01);st=mix(st,vec3(1.,.81,.57),.58);float v=min(mx*.78,.49);
st*=v*(-.22+1.42*bl)*(.36+.80*pt)*mix(.74,1.04,smoothstep(0.,9.,vLY));
diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.26,1.17,1.04),st*1.12,pal);}`}),o1=Ct?as({vertexColors:!0,depthWrite:!1,transparent:!0},{mat:1,fade:[45,80]}):as({vertexColors:!0,depthWrite:!1},{mat:1}),a1=Ct?as({vertexColors:!0,transparent:!0},{mat:1,fade:[17,27]}):Sc,$s=as({vertexColors:!0,side:oi,roughness:.8},{leaf:1,mat:1,u:{uLT:mb},fh:"uniform sampler2D uLT;",f:"if(vMt.x<=1.){vec3 an=pow(abs(normalize(cross(dFdx(vWP),dFdy(vWP)))),vec3(3.));an/=an.x+an.y+an.z;vec3 q=vWP*.40;float t=texture2D(uLT,q.zy).r*an.x+texture2D(uLT,q.xz+.3).r*an.y+texture2D(uLT,q.xy+.6).r*an.z;float gr=smoothstep(.9,1.25,max(diffuseColor.g,diffuseColor.b*.98)/max(diffuseColor.r*.92,.01))*.35+.65;diffuseColor.rgb*=mix(1.,.34+1.22*t,gr);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.08,.72),smoothstep(.6,.95,t)*.5*gr);}",v:"{vec3 q=(modelMatrix*vec4(position,1.)).xyz;transformed+=vec3(sin(uT*1.7+q.z*.4+q.y),sin(uT*2.3+q.x),cos(uT*1.3+q.z))*.035*max(position.y-2.,0.)*.4;}"}),Qs=as({vertexColors:!0},{mat:1,haze:.42,nolamp:1}),zt=new at,Sm=new re,De=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[]}tri(e,t,i,s,r,o,a){let c=t[0]-e[0],l=t[1]-e[1],f=t[2]-e[2],h=i[0]-e[0],u=i[1]-e[1],d=i[2]-e[2],g=l*d-f*u,v=f*h-c*d,p=c*u-l*h,m=Math.hypot(g,v,p)||1;a&&([g,v,p]=a,m=1);for(let x of[e,t,i])this.p.push(...x),this.n.push(g/m,v/m,p/m),this.c.push(s.r,s.g,s.b),this.m.push(r,o)}quad(e,t,i,s,r,o=0,a=.85,c){let l=zt.set(r);return this.tri(e,t,i,l,o,a,c),this.tri(e,i,s,l,o,a,c),this}box(e,t,i,s,r,o,a,c=0,l=.85){let f=e-s/2,h=e+s/2,u=t+r,d=i-o/2,g=i+o/2;return this.quad([f,t,g],[h,t,g],[h,u,g],[f,u,g],a,c,l),this.quad([h,t,d],[f,t,d],[f,u,d],[h,u,d],a,c,l),this.quad([h,t,g],[h,t,d],[h,u,d],[h,u,g],a,c,l),this.quad([f,t,d],[f,t,g],[f,u,g],[f,u,d],a,c,l),this.quad([f,u,g],[h,u,g],[h,u,d],[f,u,d],a,c,l),this.quad([f,t,d],[h,t,d],[h,t,g],[f,t,g],a,c,l),this}face(e,t,i,s,r,o,a=0,c=.85){return this.quad([e-s/2,t,i],[e+s/2,t,i],[e+s/2,t+r,i],[e-s/2,t+r,i],o,a,c)}geo(e,t,i=0,s=.6,r){let o=e.index?e.toNonIndexed():e.clone();r&&o.applyMatrix4(r);let a=o.attributes.position,c=o.attributes.normal,l=zt.set(t);for(let f=0;f<a.count;f++)this.p.push(a.getX(f),a.getY(f),a.getZ(f)),this.n.push(c.getX(f),c.getY(f),c.getZ(f)),this.c.push(l.r,l.g,l.b),this.m.push(i,s);return this}cyl(e,t,i,s,r,o,a,c=0,l=.6,f=10){return this.geo(new ut(r,s,o,f),a,c,l,new re().makeTranslation(e,t+o/2,i))}sph(e,t,i,s,r,o=0,a=.6,c=1,l=1,f=1,h=12){return this.geo(new Bn(s,h,Me(6,h*.7|0)),r,o,a,new re().makeScale(c,l,f).setPosition(e,t,i))}beam(e,t,i,s,r=0,o=.6){let a=bn(...e),c=bn(...t),l=a.distanceTo(c);return Sm.lookAt(a,c,le(c.y-a.y)>l*.98?bn(1,0,0):bn(0,1,0)).setPosition(a.clone().add(c).multiplyScalar(.5)),this.geo(new wi(i,i,l),s,r,o,Sm)}done(){let e=new Bt,t=(i,s,r)=>e.setAttribute(i,new Qe(s,r));if(t("position",this.p,3),t("normal",this.n,3),t("color",this.c,3),t("mt",this.m,2),Ct){let i=this.p,s=[0,0,0,0],r=0;for(let a=0;a<i.length;a+=9){let c=[i[a+3]-i[a],i[a+4]-i[a+1],i[a+5]-i[a+2]],l=[i[a+6]-i[a],i[a+7]-i[a+1],i[a+8]-i[a+2]],f=Math.hypot(c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0])*(this.n[a+2]>.5?1:.15);r+=f;for(let u=0;u<3;u++)s[u]+=this.c[a+u]*f;let h=this.m[a/3*2];s[3]+=(h>0&&h<=1?h:0)*f}for(let a=0;a<4;a++)s[a]/=r||1;let o=new Float32Array(i.length/3*4);for(let a=0;a<o.length;a++)o[a]=s[a&3];e.setAttribute("av",new gn(o,4))}return e.computeBoundingSphere(),e}},jn=()=>qe()<.55?se(.45,1):qe()<.3?.12:.02,on="#33465a";function lo(n,e,t,i,s,r){for(let o of[-1,1])for(let a=0;a<s;a++)for(let c of[-2.4,-6.2]){let l=o*(e/2+.03),f=l+o*.03,h=t+a*i,u=(d,g,v,p)=>{let m=[[d,h+p,c+g],[d,h+p,c-g],[d,h+p+v,c-g],[d,h+p+v,c+g]];return o>0?m:[m[1],m[0],m[3],m[2]]};n.quad(...u(l,.72,2,.45),r),n.quad(...u(f,.52,1.65,.62),on,jn(),.1)}}function Cf(n,e,t,i,s,r="#23262c"){n.box(e,t+.95,i,s,.06,.06,r,-1,.5),n.box(e,t+.1,i,s,.04,.04,r,-1,.5);let a=Le(s/.24);for(let c=0;c<=a;c++){let l=e-s/2+s*c/a;n.face(l,t+.1,i+.01,.034,.87,r,-1,.5)}}function gb(){let n=new De,e=new De,t=13,i=9,s=Pe(["#e6d6b8","#ddcaa6","#eadfc8","#d9c7ab","#e8d3b2"]),r="#f3e8d2",o=Pe([3,4,4]),a=Pe(["#7c2634","#1f4a3d","#22406b","#b8862d","#3b2a45","#8c3f1f"]);n.box(0,-5,-i/2,t,9.1,i,s),n.box(0,0,.06,t,.55,.16,"#8d8271"),n.box(0,3.35,.12,t-.5,.62,.24,a,0,.35),n.face(0,3.42,.25,t*.5,.42,"#ffe7b0",1.35,.4);for(let g=0;g<4;g++){let v=-4.65+g*3.1;if(n.box(v,.05,.1,2.75,3.3,.16,a,0,.35),g==1)n.face(v,.2,.19,1.5,2.75,"#241a18",.75,.1),n.box(v,.2,.2,.07,2.75,.05,a,0,.4),n.sph(v+.12,1.3,.25,.05,"#e8c468",0,.2);else{n.face(v,.75,.19,2.35,2.35,on,se(.8,1),.06),n.box(v,.75,.2,.06,2.35,.05,a,0,.4),n.box(v,2.5,.2,2.35,.06,.05,a,0,.4);for(let p=0;p<5;p++)e.sph(v-.9+p*.45,.9,.22,.12,Pe(["#f0b04c","#d9613f","#f3dcae","#8fae4f"]),0,.7,1,.8,.4,6)}}let c=Pe([["#c23a35","#fbf1df"],["#2f6b52","#fbf1df"],["#264e86","#fbf1df"],["#e0922f","#fff4df"]]);for(let g=0;g<20;g++){let v=-5.9+g*.59,p=c[g%2];n.quad([v,2.75,1.75],[v+.59,2.75,1.75],[v+.59,3.4,.2],[v,3.4,.2],p,0,.9),n.quad([v,2.5,1.76],[v+.59,2.5,1.76],[v+.59,2.75,1.75],[v,2.75,1.75],p,0,.9),n.quad([v+.59,2.74,1.75],[v,2.74,1.75],[v,3.39,.2],[v+.59,3.39,.2],p,0,.9)}if(qe()<.6)for(let g=0;g<3;g++){let v=e,p=-4+g*3.6;v.cyl(p,.16,1.3,.05,.05,.7,"#2b2b2e"),v.cyl(p,.84,1.3,.36,.36,.05,"#e9e2d2",0,.2,14);for(let m of[-.62,.62])v.box(p+m,.55,1.3,.36,.05,.36,"#b5563a"),v.box(p+m*1.28,.55,1.3,.05,.5,.36,"#c9824a"),v.box(p+m,.16,1.3,.3,.4,.03,"#6b4a30")}n.box(0,4.02,.14,t+.05,.3,.34,r);let l=4.35;for(let g=0;g<o;g++){n.box(0,l-.03,-i/2,t,3.1+.06,i,s);let p=g==0||g==o-1;for(let m=0;m<5;m++){let x=-5+m*2.5;n.box(x,l+.12,.05,1.5,2.55,.12,r),n.face(x,l+.18,.115,1.08,2.25,on,jn(),.05),e.box(x,l+.18,.13,.08,2.25,.04,"#f7f4ec",0,.4);for(let _ of[-.52,.52])e.box(x+_,l+.18,.13,.07,2.25,.04,"#f7f4ec",0,.4);e.box(x,l+1.65,.13,1.08,.06,.04,"#f7f4ec",0,.4),n.box(x,l+2.55,.16,1.75,.16,.32,r),g==1&&e.sph(x,l+2.78,.1,.2,r,0,.8,1.6,.7,.5,8);for(let _ of[-.98,.98])n.box(x+_*.98,l+.16,.09,.42,2.3,.07,"#c9cdc9",0,.7);if(!p&&(n.box(x,l,.2,1.6,.1,.4,r),Cf(e,x,l+.05,.36,1.5),qe()<.45))for(let _=0;_<7;_++)e.sph(x-.6+_*.2,l+.35+qe()*.12,.42,.12,Pe(["#d8344a","#e8587a","#4e8a3c","#5b9a44","#f2f0e6"]),0,.8,1,1,1,4)}if(p){n.box(0,l-.08,.36,t-.1,.17,.72,r),Cf(e,0,l+.05,.66,t-.3);for(let m=0;m<8;m++)e.box(-5.8+m*1.65,l-.38,.22,.2,.32,.4,r)}l+=3.1}n.box(0,l,.2,t+.1,.32,.6,r),n.box(0,l+.3,.1,t,.14,.4,"#cdbf9f"),l+=.4;let f="#5b6c7c",h="#74879a",u=2.7,d=1.1;n.quad([-t/2,l,0],[t/2,l,0],[t/2,l+u,-d],[-t/2,l+u,-d],f,0,.45),n.quad([-t/2,l+u,-d],[t/2,l+u,-d],[t/2,l+u+1,-i/2],[-t/2,l+u+1,-i/2],h,0,.4);for(let g of[-1,1]){let v=g*t/2,p=[[v,l,0],[v,l+u,-d],[v,l+u+1,-i/2],[v,l,-i/2]];g>0?n.quad(p[3],p[2],p[1],p[0],"#cbb893"):n.quad(...p,"#cbb893"),g>0&&n.quad(p[0],p[1],p[2],p[3],"#cbb893")}for(let g=0;g<22;g++)e.quad([-6.4+g*.6,l,.02],[-6.37+g*.6,l,.02],[-6.37+g*.6,l+u,-d+.02],[-6.4+g*.6,l+u,-d+.02],"#8b9cad",0,.4);for(let g=0;g<4;g++){let v=-4.5+g*3;n.box(v,l+.3,-.5,1.3,1.75,1.1,"#e9dfc9"),n.face(v,l+.42,.06,.92,1.4,on,jn(),.05),e.box(v,l+.42,.07,.06,1.4,.03,"#fff",0,.4),n.sph(v,l+2.03,-.45,.78,f,0,.4,1,.45,.85,8)}for(let g of[-1,1]){n.box(g*(t/2-.5),l+u-.6,-3,.9,3.1,2.6,"#c39a78");for(let v=0;v<5;v++)e.cyl(g*(t/2-.5),l+u+2.5,-4+v*.5,.13,.1,.6,"#c4582f",0,.8,7)}return lo(n,t,4.35,3.1,o,r),{g:n.done(),e:e.done(),w:t}}function xb(){let n=new De,e=new De,t=8,i=9,s=Pe([["#e98a7c","#fff3e4","#8c2f3f"],["#7fb6c4","#fdf8ec","#1f4d63"],["#f1c869","#fffaf0","#a8572a"],["#a7c08c","#fbf6e6","#3f5a3a"],["#c7a4cf","#fff7ff","#5a3570"],["#f0a77c","#fff6e8","#7a3b2c"],["#8fa3d1","#fffdf5","#2f3b70"],["#f4dcc2","#ffffff","#b0483c"],["#5f9c94","#fdf3dd","#d2653b"]]),[r,o,a]=s,c=Pe([2,2,3]);n.box(0,-6,-i/2,t,8.6,i,r),n.box(0,-6,.02,t,6.6,.1,"#b7a894"),n.box(1.9,0,.1,3.2,2.35,.16,o),n.box(1.9,.05,.17,2.75,2.1,.08,a,0,.5);for(let f=0;f<4;f++)e.box(1.9,.3+f*.48,.22,2.6,.36,.04,r,0,.6);for(let f=0;f<4;f++)n.face(.95+f*.63,1.8,.25,.48,.3,on,.5,.1);for(let f=0;f<8;f++)n.box(-2.1,-1.5,.2+(8-f)*.21,1.7,1.7+f*.3,.24,f%2?"#d9cdbb":"#cbbfab");for(let f of[-.95,.95]){n.beam([-2.1+f,.95,1.9],[-2.1+f,3.35,.2],.09,o);for(let h=0;h<7;h++)e.box(-2.1+f,.2+h*.33,1.85-h*.24,.05,.85,.05,o)}let l=2.6;n.box(0,l-.1,.12,t+.1,.24,.34,o);for(let f=0;f<c;f++){n.box(0,l,-i/2,t,3.15+.02,i,r);for(let _=0;_<7;_++)e.box(0,l+.3+_*.42,0,t-.05,.03,.05,zt.set(r).multiplyScalar(.86).getStyle());let u=1.7,d=1.25,g=2.05,v=1.05,p=l+.05,m=3.15-.12,x=[[u-g,0,u-d,v],[u-d,v,u+d,v],[u+d,v,u+g,0]];for(let[_,y,E,S]of x){let R=bn(y-S,0,E-_).normalize(),I=-(S-y),T=E-_,w=Math.hypot(I,T),L=I/w,Y=T/w,k=(J,ue,K)=>[Te(_,E,J)+L*K,ue,Te(y,S,J)+Y*K],$=(J,ue,K,_e,Ce,Ne,it=0,wt=.8)=>n.quad(k(J,K,Ce),k(ue,K,Ce),k(ue,_e,Ce),k(J,_e,Ce),Ne,it,wt);$(0,1,p,p+m,0,r);let ne=E-_>2?2:1;for(let J=0;J<ne;J++){let ue=J/ne+.12/ne,K=(J+1)/ne-.12/ne;$(ue,K,p+.62,p+2.62,.03,o),$(Te(ue,K,.12),Te(ue,K,.88),p+.75,p+2.5,.05,on,jn(),.05),$(ue,K,p+.14,p+.5,.03,a)}$(0,1,p+m-.3,p+m,.06,o),$(0,1,p-.02,p+.1,.06,o)}if(n.quad([u-g,p+m,0],[u-d,p+m,v],[u+d,p+m,v],[u+g,p+m,0],o),n.quad([u+g,p,0],[u+d,p,v],[u-d,p,v],[u-g,p,0],o),f==0){n.box(-2.1,l,.12,1.9,2.85,.22,o),n.box(-2.1,l+.05,.2,1.2,2.2,.1,a,0,.35),n.face(-2.1,l+1,.26,.75,1.05,"#ffd98a",.9,.2),n.face(-2.1,l+2.33,.24,1.2,.35,on,.9,.1);for(let _ of[-1,1])e.cyl(-2.1+_*.95,l,.75,.09,.08,2.7,o,0,.6,8);n.box(-2.1,l+2.7,.5,2.5,.25,1.1,o),n.box(-2.1,l+2.95,.45,2.1,.14,.9,a)}else n.box(-2.1,l+.6,.05,1.5,2.15,.14,o),n.face(-2.1,l+.75,.13,1.1,1.8,on,jn(),.05),e.box(-2.1,l+1.6,.14,1.1,.07,.04,o),e.sph(-2.1,l+2.75,.1,.42,a,0,.6,1.5,.55,.4,10);l+=3.15,n.box(0,l-.14,.14,t+.15,.22,.36,o)}if(qe()<.65){n.quad([-t/2,l,.25],[t/2,l,.25],[0,l+2.7,.25],[0,l+2.7,.25],r);for(let u=0;u<6;u++)for(let d=0;d<=5-u;d++)e.geo(new ut(.24,.24,.04,8),u%2?a:o,0,.7,new re().makeRotationX(q/2).setPosition((d-(5-u)/2)*.95,l+.35+u*.36,.26));n.box(0,l+.5,.3,1.2,1.15,.1,o),n.face(0,l+.6,.36,.9,.95,on,jn(),.05);for(let u of[-1,1]){let d=[u*(t/2+.3),l-.1,.45],g=[0,l+2.7+.15,.45],v=[u*(t/2+.3),l-.1,-i],p=[0,l+2.7+.15,-i];u>0?n.quad(d,v,p,g,"#6a5a5c"):n.quad(v,d,g,p,"#6a5a5c"),n.beam([d[0],d[1],.45+.02],[0,g[1],.45+.02],.24,o)}n.sph(0,l+2.7+.45,.45,.16,a)}else{n.box(0,l,.2,t+.2,.75,.75,o),n.box(0,l+.75,.25,t+.5,.2,1,a);for(let f=0;f<9;f++)e.box(-3.6+f*.9,l+.15,.65,.2,.55,.3,a)}return lo(n,t,2.6,3.15,c,o),{g:n.done(),e:e.done(),w:t+.05}}var fa=(n,e,t,i,s,r,o=0)=>{n.box(e,t,o+.05,i+.24,s+.2,.12,r),n.face(e,t+.1,o+.115,i,s,on,jn(),.05)};function vb(n,e,t,i,s,r,o){for(let a=0;a<5;a++){let c=qe()<.5,l=se(-.3,.3)*s,f=se(-.32,.32)*s;n.box(e+o*.125,t+l+s*.5-(c?s*.28:s*.05),i+f,.02,c?s*.56:s*.1,c?s*.1:s*.62,r,1.8,.4)}}function _b(n){let e=new De,t=new De,i=Pe([7,8,9.5]),s=9,r=4+n%4,o=Pe(["#d9d6cf","#c9c2b6","#e8e2d6","#a9b0b5","#cbb9a8","#8d8f96","#e6cfc4"]),a=["#ff3f5e","#25b8ff","#ffb01f","#2fe08a","#c65bff","#ff6a2a"],c=a[n%6],l=a[(n+2)%6],f=3.6;e.box(0,-5,-s/2,i,5+f+r*3.05,s,o),e.box(0,0,.05,i,.4,.12,"#5a5a60"),e.face(0,.45,.12,i-1,2.35,"#eef3ee",.95,.15);for(let v=1;v<4;v++)e.box(-i/2+.5+v*(i-1)/4,.4,.14,.08,2.4,.06,"#33363c");e.box(0,2.95,.25,i-.3,.72,.5,c,1.32,.5);for(let v=0;v<4;v++)t.box(-i*.28+v*i*.187,3.05,.52,.5,.5,.03,"#fffdf2",1.6,.4);for(let v=0;v<5;v++)t.box(-1+v*.5,2.1,.75,.46,.8,.02,v%2?"#27408b":"#2f4fa8",0,.9);e.box(i/2-.75,0,.55,.8,1.85,.7,n%2?"#e23a32":"#f4f2ec",0,.4),e.face(i/2-.75,.8,.91,.66,.9,"#eaf6ff",1.35,.2);let h=n%3;for(let v=0;v<r;v++){let p=f+v*3.05;if(h==0){e.box(0,p-.06,.5,i-.3,.14,1,"#e9e6df"),e.box(0,p+.08,.97,i-.3,.95,.08,v%2?o:"#f2eee6");for(let m=0;m<3;m++)fa(e,(m-1)*i*.3,p+.1,i*.22,2.15,"#6b6f76");t.box(i*.36,p+.1,.5,.8,.6,.35,"#f4f4f0"),t.box(-i*.2,p+1.05,.9,1.1,.55,.05,Pe(["#fff","#ffd0da","#bfe0f0"]),0,.9)}else if(h==1){fa(e,0,p+.6,i-1.2,1.65,"#3f444c");for(let m=1;m<5;m++)e.box(-i/2+.6+m*(i-1.2)/5,p+.6,.13,.07,1.75,.05,"#3f444c")}else for(let m=0;m<3;m++)fa(e,(m-1)*i*.3,p+.7,i*.2,1.5,"#f2f0ea"),t.box((m-1)*i*.3,p+.15,.25,.75,.45,.35,"#e9e9e4");t.box(0,p-.04,.02,i,.06,.06,"#0003".slice(0,4))}let u=f+r*3.05,d=(n%2?-1:1)*(i/2-.35),g=bt(r,5)*1.35;e.box(d,f+.5,.85,.22,g,1.15,l,1.35,.5);for(let v of[-1,1])for(let p=0;p<g/1.3-.3;p++)vb(t,d,f+.72+p*1.3,.85,1,"#ffffff",v);if(n%3==1&&e.box(-d*.55,f+2,.7,.2,2.6,.9,c,1.4,.5),e.box(0,u,-.1,i+.1,.5,.4,"#d8d4cc"),e.cyl(-i*.2,u+.4,-4,.9,.9,1.6,"#b9c4c6",0,.5,12),e.box(i*.2,u,-5,2.6,1.9,2.4,"#b5aea3"),n%4==0){e.box(0,u+.9,-.9,i-1.6,2.7,.25,"#2b2f38"),e.box(0,u+1.05,-.75,i-1.9,2.4,.05,c,1.34,.4);for(let v=0;v<4;v++)t.box(-i*.27+v*i*.18,u+1.5,-.7,.85,1.4,.04,"#fff",1.7)}return lo(e,i,f,3.05,r,"#f2f0ea"),{g:e.done(),e:t.done(),w:i}}function yb(n){let e=new De,t=new De,i=n%5==4,s=i?12:8.2,r=9,o=i?11:3+n%3,a=Pe(["#8a4634","#a2573f","#6f3a2e","#b07a5c","#94503a","#c09a78"]),c=Pe(["#d9c3a2","#e6d8bf","#c9a988"]),l=3.2,f=1.25,h=Pe(["#2d3b34","#4a2a22","#d9c3a2","#23303f"]);if(i){let d=Pe(["#c9b79c","#9aa0a6","#b98f72"]);e.box(0,-5,-r/2,s,5+o*3.1+4,r,d),e.box(0,0,.08,s,4,.2,c);for(let v=0;v<4;v++)e.face(-4.4+v*2.95,.4,.19,2.3,2.9,"#f2e8cf",.95,.1);e.box(0,3.3,.6,s-1,.5,1.1,h,1.12);for(let v=0;v<o;v++)for(let p=0;p<5;p++)e.face(-4.6+p*2.3,4.6+v*3.1,.02,1.25,1.95,on,jn(),.05);for(let v=0;v<6;v++)e.box(-5.75+v*2.3,4,.08,.45,o*3.1,.2,d);e.box(0,4+o*3.1,.1,s+.2,.6,.6,c),lo(e,s,4.4,3.1,o,d);let g=4+o*3.1;return Tm(e,-2.5,g,-4),{g:e.done(),e:t.done(),w:s}}let u=f+o*l+.3;e.box(0,-5,-r/2,s,5+u,r,a),e.box(0,0,.04,s,f,.1,c),e.box(0,f-.1,.1,s,.18,.26,c);for(let d=0;d<6;d++)e.box(-2.55,-.8,.25+(6-d)*.27,1.75,.8+(d+1)*.205,.3,d%2?c:"#cdb491");for(let d of[-1,1]){e.box(-2.55+d*.98,-.6,1.1,.2,1.45,2,c),t.beam([-2.55+d*.98,.95,2.05],[-2.55+d*.98,2.2,.2],.07,"#1c1e22");for(let g=0;g<6;g++)t.box(-2.55+d*.98,.2+g*.25,1.9-g*.32,.04,.8,.04,"#1c1e22")}e.box(-2.55,f,.12,1.7,2.8,.24,c),e.box(-2.55,f+.05,.2,1.05,2.2,.1,Pe(["#23402f","#7a1f24","#1f2f4a","#2a1c18"]),0,.35),e.face(-2.55,f+2.27,.26,1.05,.35,on,1,.1),e.box(-2.55,f+2.8,.35,2.1,.22,.7,c);for(let d=0;d<o;d++)for(let g=d?0:1;g<3;g++){let v=-2.55+g*2.5,p=f+d*l+.55;if(fa(e,v,p,1.15,1.95,"#efe6d6"),e.box(v,p+2.1,.12,1.75,.3,.26,c),e.box(v,p-.16,.14,1.6,.16,.3,c),t.box(v,p+1.05,.14,1.15,.07,.05,"#efe6d6"),qe()<.3)for(let m=0;m<5;m++)t.sph(v-.4+m*.2,p+.1,.3,.12,Pe(["#d8344a","#4e8a3c","#f2c23c"]),0,.8,1,1,1,4)}for(let d=0;d<3;d++)e.face(-.05+d*2.5-0,.2,.1,d?1.1:0,.7,on,.6,.1);if(n%2==0)for(let d=1;d<o;d++){let g=f+d*l+.2,v="#1b1d22";t.box(1.2,g,.65,4.3,.06,1.05,v),Cf(t,1.2,g,1.15,4.3,v);let p=d%2?1:-1;if(d<o-1)for(let m of[.45,.85])t.beam([1.2-p*1.6,g,m],[1.2+p*1.4,g+l,m],.06,v)}e.box(0,u,.25,s+.1,.85,.8,h),e.box(0,u+.85,.3,s+.35,.2,1.1,h);for(let d=0;d<8;d++)t.box(-3.6+d*1.03,u-.35,.35,.22,.5,.5,h);return n%3!=1?Tm(e,Pe([-2,2]),u,-4.5):e.box(2,u,-5,2.4,2,2.4,"#7a4a3a"),lo(e,s,f+.2,l,o,c),{g:e.done(),e:t.done(),w:s+.03}}function Tm(n,e,t,i){for(let s of[-.8,.8])for(let r of[-.8,.8])n.box(e+s,t,i+r,.12,2.4,.12,"#3a3230");n.cyl(e,t+2.4,i,1.15,1.1,2.2,"#8a6243",0,.9,12),n.geo(new Zn(1.3,1,12),"#5a4436",0,.9,new re().makeTranslation(e,t+5.1,i))}function bb(n){let e=new De,t=new De,i=7.6,s=9,r=2+n%3,o=[["#5b93c4","#f4f8fb"],["#f2d06a","#fffaf0"],["#8fbfae","#f7fbf4"],["#e79a86","#fff4ec"],["#f5f0e4","#4a86bd"],["#7aa3d6","#fff"],["#e8b9a0","#fff8ee"],["#c9dbe4","#2f6ea5"]][n%8],[a,c]=o,l="#efe6d4",f=Pe(["#1f5a46","#1f4a7a","#8c2a2a","#c9742a"]),h=3.6,u=3.2,d=h+r*u;e.box(0,-6,-s/2,i,6+d,s,a),e.box(0,0,.05,i,.8,.12,"#d9cdb8");for(let p of[-1,1])e.box(p*(i/2-.17),0,.06,.34,d,.14,l);for(let p=0;p<Math.floor(d/.52);p++)for(let m=0;m<13;m++){let x=-3.12+m*.52,_=1+p*.52;if(_>d-.4)continue;let y=.2;t.quad([x,_-y,.02],[x+y,_,.02],[x,_+y,.02],[x-y,_,.02],c,0,.25)}for(let p=0;p<3;p++){let m=-2.35+p*2.35;p==1||n%2?(e.box(m,0,.12,1.6,2.9,.2,l),e.box(m,.05,.2,1.15,2.45,.08,f,0,.4),e.face(m,1.5,.25,.8,.75,on,.8,.1),e.geo(new ut(.8,.8,.2,14,1,!1,q/2,q),l,0,.8,new re().makeRotationX(q/2).setPosition(m,2.85,.12))):(fa(e,m,.95,1.2,1.7,l),t.box(m,1.8,.14,1.2,.06,.04,"#fff"))}for(let p=0;p<r;p++){let m=h+p*u;e.box(0,m-.1,.08,i,.16,.2,l);for(let x=0;x<3;x++){let _=-2.35+x*2.35;fa(e,_,m+.08,1.1,2.25,l),e.box(_,m+2.4,.12,1.55,.16,.26,l),t.box(_,m+.1,.14,.06,2.25,.04,"#fff");for(let y of[-1,1])t.box(_+y*.8,m+.12,.1,.42,2.2,.06,f,0,.6);if(e.box(_,m-.02,.32,1.6,.1,.6,l),Cf(t,_,m+.05,.58,1.55,"#1f2a30"),qe()<.4)for(let y=0;y<6;y++)t.sph(_-.55+y*.22,m+.4,.6,.13,Pe(["#e8395a","#f08a3a","#5b9a44","#d94fa0"]),0,.8,1,1,1,4)}if((n+p)%2){t.beam([-3.3,m+1.55,1],[3.3,m+1.55,1],.02,"#ddd");for(let x=0;x<7;x++){let _=-2.9+x*.95,y=se(.6,1),E=Pe(["#fff","#ff8a7a","#ffd36b","#7fc4e8","#fff","#a8e0b0"]);t.quad([_-.33,m+1.55-y,1.02],[_+.33,m+1.55-y,1.02],[_+.33,m+1.55,1],[_-.33,m+1.55,1],E,0,.9).quad([_+.33,m+1.55-y,1.01],[_-.33,m+1.55-y,1.01],[_-.33,m+1.55,.99],[_+.33,m+1.55,.99],E,0,.9)}}}e.box(0,d,.2,i+.1,.28,.55,l);let g=d+.28,v=.55;e.quad([-i/2-.05,g,v],[i/2+.05,g,v],[i/2+.05,g+2.1,-s/2],[-i/2-.05,g+2.1,-s/2],"#cf6a3f",0,.85),e.quad([i/2,g,-s],[-i/2,g,-s],[-i/2,g+2.1,-s/2],[i/2,g+2.1,-s/2],"#b8562f");for(let p of[-1,1]){let m=[p*i/2,g,v],x=[p*i/2,g+2.1,-s/2],_=[p*i/2,g,-s];e.quad(...p>0?[m,_,x,x]:[_,m,x,x],a)}for(let p=0;p<15;p++)t.beam([-3.7+p*.53,g+.03,v],[-3.7+p*.53,g+2.13,-s/2],.12,p%2?"#dd7a4c":"#c25f36",0,.85);return e.box(Pe([-2,2]),g+.7,-3,.9,1.9,.9,"#f3ead8"),lo(e,i,h,u,r,l),{g:e.done(),e:t.done(),w:i+.03}}function Mb(n){let e=new De,t=new De,i=9,s=[8.6,7.4,10][n%3],r=["#d98a4a","#e2a860","#c96f48","#e8c088","#b8583c","#dda07a","#e6b45a","#cf8458","#efd2a0","#c4694a"][n%10],o="#efe2c8",a=["#3f5a3a","#5a3a26","#4a6b5a","#6b3a2a"][n%4],c=2+n%3,l=3.7,f=3.15,h=l+c*f,u=s>9?4:3,d=s/u;e.box(0,-6,-i/2,s,6+h,i,r),e.box(0,0,.05,s,.7,.14,"#b9aa92");for(let _ of[-1,1])for(let y=0;y<h/.62-1;y++)e.box(_*(s/2-(y%2?.2:.3)),.7+y*.62,0,y%2?.4:.6,.56,.13,o,0,.28);let g=n%2==0;for(let _=0;_<u;_++){let y=-s/2+d*(_+.5);if(g&&_!=1)e.box(y,0,.1,1.75,2.95,.18,o),e.geo(new ut(.87,.87,.18,14,1,!1,q/2,q),o,0,.85,new re().makeRotationX(q/2).setPosition(y,2.92,.1)),e.face(y,.2,.2,1.4,2.65,on,se(.8,1),.06),e.box(y,.2,.21,.06,2.65,.04,a,0,.3),e.geo(new ut(.7,.7,.03,14,1,!1,q/2,q),"#ffd98a",.8,.2,new re().makeRotationX(q/2).setPosition(y,2.85,.19));else{let E=Pe(["#2f4a3a","#5a2a20","#2a3a52"]);e.box(y,0,.1,1.8,2.7,.2,o),e.geo(new ut(.9,.9,.2,14,1,!1,q/2,q),o,0,.85,new re().makeRotationX(q/2).setPosition(y,2.68,.1)),e.box(y,.05,.18,1.3,2.6,.1,E,0,.3);for(let S of[-.31,.31])for(let R of[.35,1.5])t.box(y+S,R,.24,.42,.85,.05,zt.set(E).multiplyScalar(1.35).getStyle(),0,.35);for(let S of[-.1,.1])e.sph(y+S,1.35,.27,.05,"#e8c468",0,.2)}}if(g)for(let _ of[-1,1]){let y=_*s*.27;e.cyl(y,.1,1.15,.05,.05,2.35,"#efe6d2",0,.5,7),e.geo(new Zn(1.15,.55,8),n%4?"#c8352a":"#f3e6c4",0,.9,new re().makeTranslation(y,2.6,1.15)),t.cyl(y,.82,1.15,.44,.44,.05,"#c8352a",0,.7,12);for(let E of[-.68,.68])t.box(y+E,.52,1.15,.34,.05,.34,"#7a4a2a"),t.box(y+E*1.23,.52,1.15,.05,.5,.34,"#7a4a2a"),t.box(y+E,.12,1.15,.28,.4,.03,"#4a2a1a")}for(let _=0;_<c;_++){let y=l+_*f;e.box(0,y-.12,.08,s+.05,.17,.22,o,0,.28);for(let E=0;E<u;E++){let S=-s/2+d*(E+.5),R=1,I=_==c-1&&c>2?1.35:1.75;e.box(S,y+.55,.05,R+.36,I+.24,.13,o,0,.28),e.box(S,y+.62+I+.16,.13,R+.62,.14,.3,o,0,.28),_==0&&E%2==0&&e.tri([S-.8,y+.92+I,.24],[S+.8,y+.92+I,.24],[S,y+1.28+I,.24],zt.set(o),0,.28),e.face(S,y+.62,.12,R,I,on,jn(),.05),t.box(S,y+.62,.13,.06,I,.03,"#f3ead8",0,.3),e.box(S,y+.46,.14,R+.5,.13,.32,o,0,.28);let T=(E+_+n)%3;for(let w of[-1,1]){let L=S+w*(R/2+.3);e.box(L,y+.6,.12,.52,I+.05,.07,a,0,.3);for(let Y=0;Y<6;Y++)t.box(L,y+.7+Y*I/6.3,.165,.42,.05,.03,zt.set(a).multiplyScalar(.7).getStyle(),0,.4)}if(T==0)for(let w=0;w<5;w++)t.sph(S-.42+w*.21,y+.7,.34,.13,Pe(["#e2425a","#ff7a5a","#4e8a3c","#e8587a"]),0,.8,1,1,1,5)}}if(n%3==1)for(let _=0;_<16;_++){let y=.5+_*(h-1)/16;e.geo(new Xi(.42-.012*_,0),["#3f7a35","#55923f","#6aa84a"][_%3],0,.9,new re().makeTranslation(-s/2+.45+.45*F(_*1.1)+_*.05,y,.16))}e.box(0,h,.22,s+.2,.3,.66,o,0,.28);for(let _=0;_<s/.62;_++)t.box(-s/2+.3+_*.62,h-.22,.24,.2,.24,.36,o);let v=h+.3,p=.62,m=1.7;e.quad([-s/2-.1,v,p],[s/2+.1,v,p],[s/2+.1,v+m,-i/2],[-s/2-.1,v+m,-i/2],"#c2683c",0,.85),e.quad([s/2,v,-i],[-s/2,v,-i],[-s/2,v+m,-i/2],[s/2,v+m,-i/2],"#a8552f");for(let _ of[-1,1]){let y=[_*s/2,v,p],E=[_*s/2,v+m,-i/2],S=[_*s/2,v,-i];_>0?e.tri(y,S,E,zt.set(r),0,.85):e.tri(S,y,E,zt.set(r),0,.85)}let x=Le(s/.5);for(let _=0;_<x;_++)t.beam([-s/2+.25+_*.5,v+.03,p],[-s/2+.25+_*.5,v+m+.03,-i/2],.12,_%2?"#d67c4a":"#b5592f",0,.85);if(n%2){e.box(s*.2,v+.3,-3.6,2.8,2.5,2.6,r),e.quad([s*.2-1.6,v+2.8,-2.1],[s*.2+1.6,v+2.8,-2.1],[s*.2+1.6,v+3.5,-3.7],[s*.2-1.6,v+3.5,-3.7],"#c2683c");for(let _ of[-.7,.7])e.face(s*.2+_,v+1.2,-2.28,.7,1.2,on,jn(),.05)}else for(let _ of[-.8,.8])e.box(_*2,v+.3,-3,.7,1.8,.7,"#d9b890"),e.box(_*2,v+2.1,-3,.9,.16,.9,"#a8552f");return lo(e,s,l,f,c,o),{g:e.done(),e:t.done(),w:s+.03}}function c1(n){let e=Ms,t=Le(Math.random()*1e9),i=s=>{Ms=sp(t),Tc=s;let r=n(s);return Tc=3,Ms=e,r};return{n:i(3),f:i(2),z:i(1)}}function sf(){return c1(n=>{let e=new De,t=5.2+qe()*.8;e.beam([0,-.3,0],[.15,t*.55,.05],.26,"#7a4f34",0,.9),e.beam([.15,t*.52,.05],[0,t,0],.22,"#7a4f34",0,.9);for(let i=0;i<5;i++){let s=i*1.257;e.beam([.05,t*.82,0],[xe(s)*1.25,t+.35,F(s)*1.25],.1,"#7a4f34",0,.9)}for(let i=0;i<7;i++){let s=i*1.047,r=i<6?1.15:0;ap(e,xe(s)*r,t+.62+(i<6?0:.25),F(s)*r,1.12,["#3f6e2c","#5f8f3c"],.42,4)}return e.done()})}function Em(){return c1(n=>{let e=new De;e.cyl(0,-.3,0,.12,.1,.9,"#5b4230",0,.9,6);for(let t=0;t<4;t++)ap(e,0,1.2+t*1.25,0,[.62,.68,.55,.36][t],["#24502c","#37683a"],[1.5,1.5,1.5,1.9][t],4);return e.done()})}function wb(){let n=new De,e="#e6d6b8";n.box(0,0,0,1.25,.22,1.25,"#cdb990"),n.cyl(0,.22,0,.55,.5,.2,e,0,.7,18),n.cyl(0,.42,0,.42,.37,1.95,e,0,.7,18);for(let t=0;t<14;t++){let i=t/14*q*2;n.beam([xe(i)*.42,.45,F(i)*.42],[xe(i)*.375,2.3,F(i)*.375],.055,"#cdb990")}return n.geo(new ut(.36,.37,.35,18),e,0,.8,new re().makeRotationZ(.32).setPosition(.03,2.38,0)),n.geo(new Xi(.24,0),"#d8c6a2",0,.9,new re().makeTranslation(.72,.2,.35)),n.geo(new Xi(.16,0),e,0,.9,new re().makeTranslation(-.66,.12,.5)),n.done()}var l1=["#6f8fe0","#8aa6f0","#e07ab4","#b48ae0","#f2a6cc"];function rf(n,e,t,i){let s=Me(2,Le(i/.72));for(let r=0;r<s;r++){let o=e-i/2+i*(r+.5)/s;n.geo(new Xi(.46,0),"#3f6e36",0,.9,new re().makeTranslation(o,.32,t));let a=Pe(l1);for(let c=0;c<3;c++)n.sph(o+(c-1)*.25,.5+c%2*.2+se(-.05,.05),t+.24+se(-.05,.1),.19,a,0,.85,1.1,.85,1,6)}}function Am(n,e,t,i,s,r,o){let c="#46525f",l="#3d4955",f=[0,s+r,-i/2];n.quad([-t/2-.12,s-.12,.38],[t/2+.12,s-.12,.38],[t/2+.12,f[1],f[2]],[-t/2-.12,f[1],f[2]],c,0,.28),n.quad([t/2+.12,s-.12,-i-.38],[-t/2-.12,s-.12,-i-.38],[-t/2-.12,f[1],f[2]],[t/2+.12,f[1],f[2]],l,0,.28);for(let u of[-1,1]){let d=[u*t/2,s-.1,0],g=[u*t/2,s-.1,-i],v=[u*t/2,f[1]-.1,f[2]];u>0?n.tri(d,g,v,zt.set(o),0,.85):n.tri(g,d,v,zt.set(o),0,.85)}let h=11;for(let u=1;u<h;u++){let d=u/h,g=Te(s-.12,f[1],d)+.012,v=Te(.38,f[2],d)+.012;e.quad([-t/2-.1,g,v],[t/2+.1,g,v],[t/2+.1,g+.05,v-.045],[-t/2-.1,g+.05,v-.045],"#2f3943",0,.4)}n.box(0,f[1]-.07,f[2],t+.3,.16,.34,"#a8553c",0,.7),n.box(0,s-.26,.2,t+.1,.17,.36,"#cfc8b8",0,.3)}function Cm(n,e,t,i,s){n.box(e,t-.3,-1.1,1.55,1.55+.3,2.4,i),n.box(e,t,.12,1.05,1.3,.08,"#f4f1e8",0,.3),n.face(e,t+.08,.12+.05,.85,1.14,on,jn(),.05),n.box(e,t+.08,.12+.05,.06,1.14,.03,"#f4f1e8",0,.3),n.tri([e-1.55/2-.05,t+1.55,.12],[e+1.55/2+.05,t+1.55,.12],[e,t+1.55+1,.12],zt.set(i),0,.85);for(let l of[-1,1]){let f=[e+l*.995,t+1.55-.18,.33999999999999997],h=[e,t+1.55+1+.08,.12+.22],u=[f[0],f[1],-3.6],d=[e,h[1],-3.6];l>0?n.quad(f,u,d,h,"#46525f",0,.28):n.quad(u,f,h,d,"#46525f",0,.28),n.beam(f,h,.11,"#cfc8b8",0,.3)}for(let l of[-1,1])n.box(e+l*.66,t+.04,.12+.05,.2,1.2,.05,s,0,.3)}function yd(n,e,t,i,s){n.box(e,t-1.6,i,.95,2.8,1.5,s),n.box(e,t+1.2,i,1.12,.18,1.68,"#8d8578");for(let r of[-.36,.36])n.cyl(e,t+1.38,i+r,.15,.12,.42,"#b35a3a",0,.8,7)}function Sb(n,e,t,i,s){e.beam([t,i+.62,.1],[t,i+.62,1.15],.05,"#17191d"),n.box(t,i-.2,.75,.06,.72,.72,s,0,.3);for(let r of[-1,1])n.geo(new ut(.24,.24,.02,14),"#f0c270",1.1,.4,new re().makeRotationZ(q/2).setPosition(t+r*.045,i+.16,.75))}function Tb(n){let e=new De,t=new De,i=9,s=[0,1,2,0,1,2,0,1,2,1][n%10],r=["#2f6db0","#3f8f8a","#c23a35","#2f6db0","#5a8fc4","#2c5a48","#7a9fd0","#d8a13a","#8c2f4a","#2a5f9a"][n%10],o=["#a89f90","#b0a695","#9d978c","#b8a48e"][n%4],a="#cfc6b4",c,l=(h,u,d=0)=>{e.box(h,0,d+.06,1.75,2.75,.2,a),e.geo(new ut(.87,.87,.2,14,1,!1,q/2,q),a,0,.85,new re().makeRotationX(q/2).setPosition(h,2.72,d+.06)),e.box(h,.05,d+.14,1.2,2.35,.1,u,0,.3),e.geo(new ut(.6,.6,.1,14,1,!1,q/2,q),u,0,.3,new re().makeRotationX(q/2).setPosition(h,2.38,d+.14)),e.face(h,1.45,d+.2,.55,.7,"#ffd98a",.85,.2),t.box(h,.05,d+.2,.05,1.35,.03,"#1d2329"),e.sph(h+.42,1.15,d+.22,.05,"#e8c468",0,.2),e.box(h,-.15,d+.4,1.9,.2,.7,"#b5ab9a")},f=(h,u,d,g,v=0,p=1)=>{e.box(h,u-.12,v+.05,d+.42,g+.38,.14,a),e.face(h,u,v+.13,d,g,on,jn(),.05),e.box(h,u,v+.13,.07,g,.04,"#f7f5ee",0,.3);for(let m=1;m<3;m++)t.box(h,u+g*m/3,v+.13,d,.05,.04,"#f7f5ee",0,.3);for(let m of[-1,1])t.box(h+m*(d/2-.03),u,v+.13,.07,g,.04,"#f7f5ee",0,.3);if(e.box(h,u-.24,v+.14,d+.55,.14,.3,a),p)for(let m of[-1,1]){let x=h+m*(d/2+.21+d*.25);e.box(x,u-.04,v+.13,d*.5,g+.1,.07,r,0,.3);for(let _ of[.2,.75])t.box(x,u+g*_,v+.18,d*.44,.08,.03,zt.set(r).multiplyScalar(.72).getStyle(),0,.3)}};if(s==0){c=11;let h=3.5;e.box(0,-6,-i/2,c,6+h,i,o),l(-1.2,r),f(-3.9,1,1.15,1.45),f(1.5,1,1.15,1.45),f(4.1,1,1.05,1.45,0,0),Am(e,t,c,i,h,4.7,o);for(let u of[-3.4,0,3.4])Cm(e,u,h+.15,a,r);for(let u of[-1,1])yd(e,u*(c/2-.5),h+4.7,-i/2,o);rf(e,-3.9,.45,2),rf(e,2.6,.45,3.6),e.box(.45,0,.5,.7,.45,.5,"#8d8578")}else if(s==1){c=8.4;let h=3.05,u=2+(n%4==1),d=.4+u*h,g="#f6f3ea";e.box(0,-6,-i/2,c,6+d,i,g,0,.29),e.box(0,-1,.05,c,1.75,.12,o);for(let v of[-1,1])for(let p=0;p<d/.42-1;p++)e.box(v*(c/2-(p%2?.22:.32)),.75+p*.42,0,p%2?.44:.64,.38,.12,a);l(0,r);for(let v of[-1,1])f(v*2.6,1.05,1,1.5);for(let v=1;v<u;v++)for(let p=-1;p<2;p++)f(p*2.6,.4+v*h+.75,1,1.55);e.box(0,.4+h-.08,.05,c,.14,.12,a),Am(e,t,c,i,d,4.5,g);for(let v of u>2?[0]:[-2,2])Cm(e,v,d+.12,g,r);if(yd(e,(n%2?-1:1)*(c/2-.5),d+4.5,-i/2,o),rf(e,-2.7,.45,2.2),n%2)rf(e,2.7,.45,2.2);else{e.box(2.7,.35,.55,1.7,.09,.45,r,0,.3);for(let v of[-.7,.7])e.box(2.7+v,0,.55,.09,.36,.4,r,0,.3);e.box(2.7,.8,.36,1.7,.4,.07,r,0,.3)}}else{c=7.6;let h=2.9,u=3.3,d=["#6b2f2a","#3a2a22","#2f4a5a"][n%3],g=["#f0dcae","#f3e6cf","#e9b99a"][n%3];e.box(0,-6,-i/2,c,6+u,i,o),e.box(0,2.65,.12,c-.2,.6,.24,r,0,.3),e.face(0,2.72,.25,c*.55,.44,"#ffe7b0",1.35,.4),l(-2.4,r,.02),e.box(1.2,.55,.08,4.1,2.05,.16,r,0,.3);for(let _=0;_<3;_++)e.face(-.1+_*1.3,.75,.17,1.12,1.65,on,se(.8,1),.06);for(let _=0;_<6;_++)t.sph(-.4+_*.62,.86,.2,.13,Pe(["#e2a457","#c97b28","#f0c270"]),0,.6,1.3,.35,.6,7);let v=["#17191d","#f7f6f0"];for(let _=0;_<14;_++){let y=-1.05+_*.33,E=v[_%2];e.quad([y,2.25,1.45],[y+.33,2.25,1.45],[y+.33,2.72,.2],[y,2.72,.2],E,0,.28),e.quad([y,2.02,1.46],[y+.33,2.02,1.46],[y+.33,2.25,1.45],[y,2.25,1.45],E,0,.28),e.quad([y+.33,2.24,1.45],[y,2.24,1.45],[y,2.71,.2],[y+.33,2.71,.2],E,0,.28)}Sb(e,t,-3.45,2.9,d);for(let _=0;_<2;_++){let y=.35*(_+1),E=u+_*h;e.box(0,E,-i/2+y/2,c,h,i+y,g,0,.29),e.box(0,E-.05,y,c+.06,.26,.16,d),e.box(0,E+h-.2,y,c+.04,.2,.14,d);for(let S=0;S<9;S++)e.box(-c/2+.3+S*.875,E-.22,y-.12,.16,.2,.5,d);for(let S=0;S<=6;S++)e.box(-c/2+.12+S*(c-.24)/6,E,y+.03,.17,h,.1,d);e.box(0,E+.92,y+.03,c,.15,.09,d);for(let S of[0,2,3,5]){let R=-c/2+.12+S*(c-.24)/6,I=R+(c-.24)/6;e.beam([S%2?R:I,E+.12,y+.045],[S%2?I:R,E+.94,y+.045],.12,d),(S==0||S==5)&&e.beam([S%2?I:R,E+1.05,y+.045],[S%2?R:I,E+h-.2,y+.045],.12,d)}for(let S of[1.5,4.5]){let R=-c/2+.12+S*(c-.24)/6+(S<2,0);e.box(R,E+1.06,y+.06,1.12,1.5,.1,"#f4f1e8",0,.3),e.face(R,E+1.13,y+.12,.95,1.36,on,jn(),.05),e.box(R,E+1.13,y+.12,.06,1.36,.03,"#f4f1e8",0,.3);for(let I=0;I<5;I++)t.sph(R-.44+I*.22,E+1.06,y+.26,.13,Pe(l1),0,.8,1,1,1,5)}}let p=u+2*h,m=.75,x=4.3;e.tri([-c/2,p,m],[c/2,p,m],[0,p+x,m],zt.set(g),0,.29),e.box(0,p,m+.03,c,.2,.12,d),e.box(0,p+1.85,m+.03,c*.55,.15,.1,d);for(let _ of[-1.7,0,1.7])e.box(_,p,m+.03,.16,_?2.3:x-.2,.09,d);f(0,p+.55,.85,1.15,m,0);for(let _ of[-1,1]){let y=[_*(c/2+.3),p-.35,m+.35],E=[0,p+x+.12,m+.35],S=[y[0],y[1],-i],R=[0,E[1],-i];_>0?e.quad(y,S,R,E,"#46525f",0,.28):e.quad(S,y,E,R,"#46525f",0,.28),e.beam([y[0],y[1],m+.34],[0,E[1],m+.34],.2,d)}yd(e,1.6,p+x-.6,-5.5,o)}return{g:e.done(),e:t.done(),w:c+.05}}function Rm(){let n=new De;for(let[e,t]of[[-.48,0],[.48,0],[0,.36]]){n.box(e,t,0,.86,.05,.56,"#8a6a45",0,.9);for(let i=0;i<4;i++)n.geo(new Jt(.26,.024,5,10,q),i%3?"#2f7fc0":"#c98a4a",0,.7,new re().makeRotationY(q/2).setPosition(e-.38+i*.253,t+.05,0));for(let i=0;i<5;i++){let s=.35+i*.61;n.beam([e-.4,t+.05+F(s)*.26,xe(s)*.26],[e+.4,t+.05+F(s)*.26,xe(s)*.26],.022,"#3f94d4",0,.7)}}return n.sph(.55,.42,.3,.15,"#ff6a2a",1.05,.35,1,1.15,1,12),n.sph(-.62,.4,.28,.13,"#ffd23c",1.05,.35,1,1.15,1,12),n.done()}function Eb(n="#2f6db0"){let e=new De,t=1.25,i=2.05,s=1.1;for(let r=0;r<7;r++){let o=t/7,a=-t/2+o*(r+.5),c=r%2?"#fbf8ef":n;e.box(a,.1,0,o,i,s,c,0,.5)}e.box(0,0,0,t+.1,.12,s+.1,"#a8875a"),e.box(0,.16,s/2+.02,.62,1.7,.05,"#fbf8ef",0,.4),e.geo(new Jt(.17,.05,7,18),"#e2392f",1.05,.35,new re().makeTranslation(0,1.35,s/2+.06));for(let r of[-s/2,s/2]){let o=[[-t/2,i+.1,r],[t/2,i+.1,r],[0,i+.65,r]];r>0?e.tri(...o,zt.set(n),0,.5):e.tri(o[1],o[0],o[2],zt.set(n),0,.5)}for(let r of[-1,1]){let o=[r*(t/2+.12),i+.02,s/2+.12],a=[0,i+.74,s/2+.12],c=[o[0],o[1],-s/2-.12],l=[0,a[1],-s/2-.12];r>0?e.quad(o,c,l,a,"#e9e2d0",0,.5):e.quad(c,o,a,l,"#e9e2d0",0,.5)}return e.beam([0,i+.7,0],[0,i+1.25,0],.04,"#ddd"),e.quad([0,i+.98,0],[.42,i+.98,0],[.42,i+1.24,0],[0,i+1.24,0],"#17191d",0,.9).quad([.42,i+.98,-.01],[0,i+.98,-.01],[0,i+1.24,-.01],[.42,i+1.24,-.01],"#17191d",0,.9),e.done()}var Tc=3;function ap(n,e,t,i,s,r,o,a=4){let c=new Xi(1,a>2?Tc:a),l=c.attributes.position,f=c.attributes.normal,h=Ct?e1(r.join()+e.toFixed(2)+i.toFixed(2)+s.toFixed(2))%900/100:qe()*9,u=zt.set(r[0]).clone(),d=zt.set(r[r.length>1?1:0]).clone(),g=(m,x,_)=>1+.1*F(m*4.1+h)*F(x*4.7+h*2)+.09*F(_*5.3+h)*F(m*5.9-h)+.055*F(x*11+_*9+h)*F(m*12-h)+(Ct||a>2?.035*F(m*23+x*19)*F(_*21-x*17+h):0),v=m=>{let x=l.getX(m),_=l.getY(m),y=l.getZ(m),E=g(x,_,y)*s;return[e+x*E,t+_*E*o,i+y*E]},p=m=>{let x=l.getX(m),_=l.getY(m),y=l.getZ(m),E=.06,S=(g(x+E,_,y)-g(x-E,_,y))/(2*E),R=(g(x,_+E,y)-g(x,_-E,y))/(2*E),I=(g(x,_,y+E)-g(x,_,y-E))/(2*E),T=S*x+R*_+I*y,w=x-(S-T*x)*.9,L=_-(R-T*_)*.9+.15,Y=y-(I-T*y)*.9,k=Math.hypot(w,L,Y);return[w/k,L/k,Y/k]};for(let m=0;m<l.count;m++){let x=l.getX(m),_=l.getY(m),y=l.getZ(m),E=$e(.5+.5*F(x*3+h)*F(y*3.4+_*2)),S=.5+.42*(_*.5+.5)+.9*(g(x,_,y)-1);n.p.push(...v(m)),n.n.push(...p(m)),n.c.push(Te(u.r,d.r,E)*S,Te(u.g,d.g,E)*S,Te(u.b,d.b,E)*S),n.m.push(0,.85)}}function yr(n,e,t,i,s,r,o,a=.8,c=.3){if(Ct)return ap(n,e,t,i,s*.98,[o[0],o[1%o.length]],a,4);for(let l=0;l<r;l++){let f=qe()*2-1,h=qe()*2*q,u=ui(1-f*f),d=s*pn(qe(),.3),g=[u*xe(h),f,u*F(h)],v=[e+g[0]*d,t+g[1]*d*a,i+g[2]*d],p=bn(se(-1,1),se(-1,1),se(-1,1)).normalize(),m=bn(se(-1,1),se(-1,1),se(-1,1)).cross(p).normalize(),x=c*se(.7,1.4),_=x*.55,y=(S,R)=>[v[0]+p.x*S+m.x*R,v[1]+p.y*S+m.y*R,v[2]+p.z*S+m.z*R],E=zt.set(Pe(o)).multiplyScalar(.45+.75*$e((d/s-.5)*1.2+g[1]*.35+.3));n.quad(y(-x,0),y(0,-_),y(x,0),y(0,_),E.clone(),0,.75,[g[0]*.8,g[1]*.8+.35,g[2]*.8])}}function $a(n){let e=new De,t=se(2.6,3.2),i=new De,s=e,r=Ct?new De:null;if(r&&r.cyl(0,-.3,0,.2,.13,t+.6,"#6d5a48",0,.9,5),i.cyl(0,-.3,0,.2,.13,t+.6,"#6d5a48",0,.9,5),!Ct){yr(i,0,t+1.5,0,1.6,110,n,.8,.46);for(let o=0;o<4;o++){let a=o*1.57+.5;yr(i,xe(a)*.95,t+1.55,F(a)*.95,1.05,42,n,.8,.44)}}e.cyl(0,-.3,0,.2,.13,t+.6,"#6d5a48",0,.9,8);for(let o=0;o<4;o++){let a=o*1.6+qe();e.beam([0,t-.2,0],[xe(a)*1.1,t+1.3,F(a)*1.1],.1,"#6d5a48"),Ct&&i.beam([0,t-.2,0],[xe(a)*1.1,t+1.3,F(a)*1.1],.1,"#6d5a48")}for(let o=-1;o<4;o++){let a=o*1.57+se(0,1),c=o<0?[0,t+1.5,0,1.5,380]:[xe(a)*.95,t+1.2+se(-.2,.9),F(a)*.95,1.05,150];yr(e,...c,n,.8,.23),Ct&&(yr(i,...c,n,.8,.23),Tc=1,yr(r,...c,n,.8,.23),Tc=3)}return e.box(0,.02,0,1.3,.16,1.3,"#4b4038"),{n:s.done(),f:i.done(),z:r==null?void 0:r.done()}}function bd(){let n=Le(Math.random()*1e9),e=(t,i)=>{let s=Ms;Ms=sp(n);let r=new De;r.cyl(0,-.2,0,.16,.13,1.1,"#5b4230",0,.9,7),r.box(0,-.05,0,1.05,.5,1.05,"#a3262c");for(let o=0;o<6;o++){let a=.75+o*.72,c=1.45*(1-o*.145),l=1.25*(1-o*.05),f=zt.set("#1f5a38").lerp(new at("#2f7a48"),qe()*.7).clone();for(let h=0;h<t;h++){let u=h/t*q*2+o*.4,d=(h+1)/t*q*2+o*.4,g=(u+d)/2,v=(E,S,R)=>[xe(E)*S,R,F(E)*S],p=v(g,c*.1,a+l),m=v(u,c*.8,a+.16),x=v(g,c*1.04,a-.1),_=v(d,c*.8,a+.16),y=[xe(g)*.78,.62,F(g)*.78];r.tri(p,_,x,f,0,.85,y),r.tri(p,x,m,f.clone().multiplyScalar(.86),0,.85,y),r.tri(m,x,_,f.clone().multiplyScalar(.35),0,.9,[0,-1,0]);{let E=qe();h%2==o%2&&r.sph(xe(g)*c*1.02,a-.02,F(g)*c*1.02,.085,["#ff4a3a","#ffd45a","#5fc0ff","#ff8ad0","#7fe07a"][Le(E*5)],1.9,.3,1,1,1,i?6:4)}}}r.sph(0,5.75,0,.2,"#ffe27a",2.4,.3,1,1,1,8);for(let o=0;o<5;o++){let a=o/5*q*2+q/2;r.beam([0,5.75,0],[xe(a)*.36,5.75+F(a)*.36,0],.09,"#ffe27a",2.4)}return Ms=s,r.done()};return{n:e(14,1),f:e(14,0)}}function Ab(n){let e=new De;e.box(0,-6,-5,n,6.1,10,"#a89880"),e.box(0,.05,-5,n-.4,.12,9.6,"#5d8a3a",0,.95),e.box(0,0,0,n,.6,.3,"#cfc2a8");for(let s=0;s<n/.22;s++)e.box(-n/2+.11+s*.22,.6,0,.04,1.1,.04,"#1f3a30");e.box(0,1.55,0,n,.06,.06,"#1f3a30"),e.box(0,0,-9.5,n,8,.6,"#c9b594");let t=new De,i=["#4e7a2e","#6c9a3c","#87b04a","#3d6628"];for(let s=0;s<3;s++){let r=(s-1)*n*.3,o=se(-7.5,-4);e.cyl(r,0,o,.24,.15,4,"#6d5a48",0,.9,8),yr(t,r,5.2,o,2.2,260,i,.8,.34)}for(let s=0;s<6;s++)yr(t,-n/2+1+s*(n-2)/5,.7,-1.2,.75,70,s%2?["#d94f7c","#f08aa8","#5c8f3c"]:["#6c9a3c","#8dbb52","#f6e27a"],.7,.17);return yr(t,0,4,-9,3,170,["#c23b8a","#e463ab","#4e7a2e"],1,.3),{g:e.done(),l:t.done(),w:n}}function Cb(n){n=n=="paris"||n=="lisboa"||n=="ny"||n=="bretagne"||n=="roma";let e=new De;if(n){let t="#1d3a33";e.cyl(0,0,0,.2,.15,.5,t,0,.4),e.cyl(0,.5,0,.09,.055,3.3,t,0,.4),e.sph(0,.6,0,.15,t),e.sph(0,2.9,0,.09,t),e.box(0,3.6,0,.75,.05,.05,t),e.cyl(0,3.8,0,.07,.16,.12,t),e.cyl(0,3.92,0,.13,.21,.55,"#ffd79a",1.85,.2,6),e.cyl(0,4.47,0,.27,.05,.25,t,0,.4,6),e.sph(0,4.78,0,.06,t)}else{let t="#2b4452";e.cyl(0,0,0,.18,.12,.6,t,0,.4),e.cyl(0,.6,0,.075,.055,3.5,t,0,.4),e.box(0,4.05,0,1.1,.06,.06,t);for(let i of[-.5,.5])e.cyl(i,4.1,0,.05,.09,.1,t),e.sph(i,4.42,0,.23,"#ffe0ae",1.8,.2);e.sph(0,4.75,0,.23,"#ffe0ae",1.8,.2),e.cyl(0,4.1,0,.05,.05,.45,t)}return e.done()}function Rb(n){let e=n=="paris"||n=="ny";if(n=="tokyo"){let c=new De,l=bc-.3,f;for(let h=0;h<=16;h++){let u=h/8-1,d=8.2-1.5*(1-u*u),g=[u*l,d,0];f&&c.beam(f,g,.03,"#222"),f=g,h&&h<16&&(c.sph(g[0],d-.42,0,.25,h%2?"#ff4a3a":"#fff0d8",1.4,.6,1,1.25,1,10),c.cyl(g[0],d-.14,0,.1,.1,.06,"#2a1a18",0,.6,8),c.cyl(g[0],d-.76,0,.1,.1,.06,"#2a1a18",0,.6,8))}return c.done()}let t=n=="bretagne"?["#17191d","#f7f6f0"]:null,i=new De,s=bc-.3,r=34,o=e?["#ffd38a","#ffe7bd","#ffc56a"]:["#ff7a5c","#ffd36b","#7fe0d0","#ff9ec4","#fff0c4"],a;for(let c=0;c<=r;c++){let l=c/r*2-1,f=8.4-1.7*(1-l*l),h=[l*s,f,0];a&&i.beam(a,h,Ct?.05:.03,"#222"),a=h,i.sph(h[0],f-.13,0,.1,o[c%o.length],1.95,.3,1,1.2,1,4),!e&&c%2&&c<r&&i.quad([h[0]-.24,f-.05,.02],[h[0],f-.65,.02],[h[0]+.24,f-.05,.02],[h[0],f-.05,.02],t?t[(c>>1)%2]:o[(c>>1)%5],0,.9).quad([h[0]+.24,f-.05,0],[h[0],f-.65,0],[h[0]-.24,f-.05,0],[h[0],f-.05,0],t?t[(c>>1)%2]:o[(c>>1)%5],0,.9)}return i.done()}function f1(n,e,t=.07){let i=new Ga;n.forEach((r,o)=>o?r.length>2?i.quadraticCurveTo(...r):i.lineTo(...r):i.moveTo(...r));let s=new kl(i,{depth:e-t*2,bevelEnabled:!0,bevelSize:t,bevelThickness:t,bevelSegments:3,curveSegments:8});return s.translate(0,0,-(e-t*2)/2),s.rotateY(-q/2),s}function cp(n,e,t,i=.33,s=0){for(let r of e)for(let o of[-1,1]){let a=()=>new re().makeRotationY(q/2).setPosition(o*t,i,r);n.geo(new Jt(i*.8,i*.215,s?5:6,s?14:22),"#141416",0,.85,a()),n.geo(new ut(i*.66,i*.66,.15,s?8:14).rotateX(q/2),"#3a3d43",0,.4,a());let c=o*(t+.085);n.geo(new Jt(i*.6,i*.05,s?3:4,s?12:16),"#e6e9ee",0,.12,new re().makeRotationY(q/2).setPosition(c,i,r));for(let l=0;l<5;l++){let f=l/5*q*2+.3;n.beam([c,i,r],[c,i+F(f)*i*.58,r+xe(f)*i*.58],i*.15,"#d7dbe1",0,.15)}n.geo(new ut(i*.15,i*.15,.05,10).rotateZ(q/2),"#aab0b8",0,.2,new re().makeTranslation(c,i,r))}}function Md(n,e,t,i,s=0,r=1){let o=e[0].length,a=[],c=[];for(let f of e)for(let h of f)a.push(...h);for(let f=0;f<e.length-1;f++)for(let h=0;h<o-1;h++){let u=f*o+h,d=u+o;c.push(u,d,u+1,u+1,d,d+1)}let l=new Bt;l.setAttribute("position",new Qe(a,3)),l.setIndex(c),l.computeVertexNormals(),n.geo(l,t,s,i)}var gr=(n,e)=>{let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],s=n[t+1],r=$e((e-i[0])/(s[0]-i[0])),o=r*r*(3-2*r);return Te(i[1],s[1],Te(r,o,.6))},Pb=[{belt:[[-2,.7],[-1.9,.92],[-1.5,.97],[.9,.93],[1.3,.88],[1.8,.78],[2,.58]],roof:[[-1.62,.96],[-1.25,1.4],[-.7,1.5],[.05,1.5],[.42,1.36],[1.02,.93]],z0:-1.62,z1:1.02},{belt:[[-2,.66],[-1.9,.84],[-1.3,.92],[.85,.91],[1.3,.85],[1.8,.75],[2,.56]],roof:[[-1.28,.92],[-.8,1.33],[-.35,1.42],[.1,1.41],[.4,1.3],[1,.9]],z0:-1.28,z1:1},{belt:[[-2,.78],[-1.92,1.02],[-1.5,1.06],[.85,1.04],[1.35,1],[1.82,.9],[2,.68]],roof:[[-1.86,1.05],[-1.62,1.55],[-1,1.66],[.15,1.65],[.5,1.5],[1.05,1.04]],z0:-1.86,z1:1.05}],Ec=new WeakMap;function Rf(n,e,t=0,i=0){let s=new De,r=Pb[t%3],o=.86,a=x=>pn(Me(0,1-pn(le(x)/2.03,9)),.5),c=x=>{let _=a(x),y=o*(.8+.2*_)*(1-.05*we(1.1,2,le(x))),E=gr(r.belt,x),S=Te(.44,.24,_),R=E-S,I=[];for(let[T,w]of[[-.9,0],[-.985,.1],[-1,.34],[-1,.58],[-.975,.78],[-.93,.9],[-.84,.97],[-.62,1.005],[-.3,1.025],[0,1.03]])I.push([T*y,S+R*w,x]);for(let T=8;T>=0;T--)I.push([-I[T][0],I[T][1],x]);return I},l=i>1?[-2.02,-1.95,-1.6,-.8,.2,1.1,1.75,1.95,2.02]:i?[-2.02,-2,-1.95,-1.86,-1.6,-1.25,-.7,.2,.8,1.1,1.4,1.75,1.87,1.95,2,2.02]:[-2.02,-2,-1.95,-1.86,-1.7,-1.5,-1.25,-1,-.7,-.4,-.1,.2,.5,.8,1,1.2,1.4,1.6,1.75,1.87,1.95,2,2.02];Md(s,l.map(c),n,.13);for(let x of[-2.02,2.02]){let _=c(x),y=_.map(E=>E);for(let E=1;E<y.length-1;E++)x>0?s.tri(y[0],y[E+1],y[E],zt.set(n),0,.2):s.tri(y[0],y[E],y[E+1],zt.set(n),0,.2)}let f=(x,_,y)=>{let E=gr(r.belt,x)-.03,S=Me(E+.001,gr(r.roof,x)),R=S-E,I=$e(R/.5),T=[],w=.755+_,L=Te(.745,.585,I)+_,Y=y!=null?Me(E,S-y*I):E;for(let k of[0,.35,.7,.88,.97])T.push([-Te(Te(w,L,(Y-E)/Me(R,.001)),L,k)*(k>.9?.955:1),Te(Y,S,k)+(k>.95?-.004:0)+_*.6,x]);T.push([-L*.72,S+.012*I+_,x],[-L*.36,S+.022*I+_,x],[0,S+.025*I+_,x]);for(let k=6;k>=0;k--)T.push([-T[k][0],T[k][1],x]);return T},h=[],u=i>1?7:14;for(let x=0;x<=u;x++)h.push(Te(r.z0,r.z1,x/u));Md(s,h.map(x=>f(x,0)),"#141c25",.04,.1);let d=r.roof[1][0]-.05,g=r.roof[4][0]-.03,v=[],p=i>1?3:7;for(let x=0;x<=p;x++)v.push(Te(d,g,x/p));Md(s,v.map(x=>f(x,.024,.1)),n,.13);for(let x of[-1,1]){let _=(T,w,L,Y=T,k=.065)=>{let $=(ne,J)=>{let ue=gr(r.belt,ne)-.03,K=gr(r.roof,ne),_e=$e((J-ue)/Me(K-ue,.01));return[x*(Te(.755,Te(.745,.585,$e((K-ue)/.5)),_e)+.008),J,ne]};s.beam($(T,w),$(Y,L),k,n,0,.15)},y=T=>gr(r.roof,T)-.03,E=T=>gr(r.belt,T);_(-.32,E(-.32),y(-.32),-.34,.07),_(r.z1-.1,E(r.z1-.1),y(g),g,.055),_(r.z0+.16,E(r.z0+.16),y(d+.06),d+.06,.09);let S=o+.004;if(i<2){for(let T of[-1.02,-.32,.62])s.beam([x*S*.985,.36,T],[x*S*.965,.88,T],.011,"#0d0f12",0,.8);s.beam([x*S*.992,.47,-1],[x*S*.992,.47,.62],.016,"#0d0f12",0,.8);for(let T of[-.92,-.22])s.box(x*(S+.004),.735,T+.1,.03,.028,.16,"#dfe3e8",0,.12);s.sph(x*.9,r.belt[3][1]+.07,.7,.085,n,0,.15,.75,.75,1.15,i?6:10),s.beam([x*.8,r.belt[3][1]+.02,.72],[x*.88,r.belt[3][1]+.05,.7],.035,"#17181b"),s.box(x*.86,.3,0,.05,.1,2,"#16171a",0,.7)}for(let T of[-1.25,1.25])s.geo(new Yo(.405,i>1?10:20).rotateY(x*q/2),"#08080a",0,1,new re().makeTranslation(x*.868,.36,T)),i<2&&s.geo(new Jt(.415,.028,i?4:5,i?10:14,q),n,0,.16,new re().makeRotationY(q/2).setPosition(x*.862,.36,T));let R=r.belt[5][1]-.13;s.sph(x*.6,R,1.915,.15,"#e9eef4",0,.06,1.25,.72,.55,i>1?5:i?8:12),s.sph(x*.6,R,1.95,.105,"#fff6de",1.95,.06,1.15,.75,.6,i?6:10),s.box(x*.6,R-.155,1.955,.24,.035,.05,"#ffb53a",1.35,.2);let I=r.belt[1][1]-.17;s.box(x*.655,I-.02,-1.985,.27,.15,.06,"#b3120d",1.5,.1),s.box(x*.655,I-.065,-1.988,.27,.035,.06,"#fbe9d8",1.1,.1)}{let x=r.belt[5][1]-.23;s.box(0,x,1.985,.72,.15,.05,"#0c0d10",0,.5);for(let _=0;_<4;_++)s.box(0,x+.02+_*.036,2.012,.7,.01,.02,"#cfd4da",0,.15);s.box(0,.265,1.99,1.46,.15,.13,"#1a1b1f",0,.6),s.box(0,.265,-1.99,1.46,.17,.13,"#1a1b1f",0,.6),s.box(0,.42,2.02,.44,.1,.02,"#f4f4ee",1.03,.5),s.box(0,.45,-2.03,.44,.1,.02,"#f4f4ee",1.03,.5);for(let _ of[-.34,.14])s.beam([_,r.belt[3][1]+.02,.98],[_+.4,r.belt[3][1]+.17,.8],.014,"#0b0b0d")}if(e){let x=gr(r.roof,-.35)+.02;s.box(0,x,-.35,.62,.17,.22,"#fff3c4",1.7,.4);for(let _ of[-1,1])for(let y=0;y<14;y++)s.box(_*.868,.6+y%2*.075,-.95+y*.115,.012,.075,.115,"#16161a",0,.4)}if(i>1)for(let x of[-1.25,1.25])for(let _ of[-1,1])s.geo(new ut(.33,.33,.2,10),"#17171a",0,.9,new re().makeRotationZ(q/2).setPosition(_*.8,.33,x)),s.geo(new ut(.21,.21,.215,8),"#b4b8be",0,.3,new re().makeRotationZ(q/2).setPosition(_*.8,.33,x));else cp(s,[-1.25,1.25],.8,.33,i);let m=s.done();if(!i){let x=Rf(n,e,t,1);Ec.set(m,{n:m,f:x,z:Rf(n,e,t,2),d:30})}return m}function Pm(n="#8f2424",e="#f0dcae"){let t=new De,i=6.4;t.box(0,.35,0,2.1,.85,i,n,0,.35),t.box(0,1.15,0,2.14,.08,i+.05,e),t.box(0,.3,0,2.3,.12,i+.7,"#3a2a20"),t.box(0,1.2,-1,1.9,1.35,i-2.4,"#5b3018",0,.4);for(let s of[-1,1])for(let r=0;r<5;r++)t.box(s*.96,1.45,-2.6+r*.82,.03,.95,.62,on,.95,.08);for(let s of[-.95,.95])for(let r of[-3.05,1.4,2.2,3.05])t.box(s,1.2,r,.09,1.4,.09,e);t.box(0,2.55,0,2.35,.16,i+.4,e,0,.6),t.box(0,2.7,0,1.3,.35,i-.8,n,0,.4),t.box(0,3.03,0,1.5,.08,i-.5,e);for(let s=0;s<6;s++)for(let r of[-1,1])t.box(r*.66,2.75,-2.3+s*.9,.02,.2,.6,"#ffd98a",.9,.2);t.box(0,.45,3.24,1.6,.65,.06,e,0,.4),t.sph(0,1.02,3.3,.2,"#fff1cc",1.95,.1,1,1,.5),t.box(0,1.2,3.1,1.8,.5,.1,n,0,.35),t.face(0,1.75,3.16,1.6,.72,on,.6,.06),t.box(0,2.62,3.45,1.3,.32,.06,"#f6e8bf",1.5,.5);for(let s of[-.8,.8])t.sph(s,.75,3.28,.09,"#ffb14a",1.8);return cp(t,[-1.8,1.8],.75,.3),t.done()}function Ja(n="#2e8b72",e="#f4efe2"){let t=new De,i=6.6;t.geo(f1([[-i/2,.35],[-i/2,2.6],[-i/2,2.85,-i/2+.3,2.88],[i/2-.35,2.88],[i/2,2.85,i/2,2.5],[i/2+.05,.35]],2.15,.1),e,0,.3),t.box(0,.32,0,2.2,.72,i+.16,n,0,.35);for(let s of[-1,1])for(let r=0;r<5;r++)t.box(s*1.09,1.25,-2.6+r*1.28,.03,1.1,1.1,on,.95,.06);t.face(0,1.15,i/2+.16,1.85,1.2,"#22303c",.5,.05),t.face(0,2.45,i/2+.16,1.3,.28,"#ffb52e",1.7,.3);for(let s of[-.8,.8])t.sph(s,.7,i/2+.12,.16,"#fff3d0",1.95,.1,1,1,.4);t.box(0,2.9,-.5,1.2,.18,3,"#ddd6c4");for(let s of[-1,1]){t.beam([s*1.12,2.35,i/2],[s*1.32,2.2,i/2+.3],.04,"#17181b"),t.box(s*1.33,1.72,i/2+.3,.1,.46,.2,"#17181b",0,.3),t.box(s*1.1,1.22,-.02,.02,1.16,.06,"#17181b");for(let r=0;r<6;r++)t.box(s*1.102,1.22,-3.22+r*1.28,.02,1.16,.1,"#22262c",0,.4);t.box(s*1.112,1.06,0,.02,.05,i,"#e9eef0",0,.2),t.sph(s*.8,.7,i/2+.13,.2,"#dfe3e8",0,.1,1,1,.3,12)}return t.box(0,1.12,i/2+.17,1.95,.05,.03,"#17181b"),t.beam([-.5,1.2,i/2+.19],[.1,1.75,i/2+.19],.02,"#0c0d10"),t.beam([.2,1.2,i/2+.19],[.75,1.75,i/2+.19],.02,"#0c0d10"),t.box(0,.42,i/2+.18,.5,.13,.03,"#f4f4ee",1.03),t.box(0,.3,i/2+.14,2.1,.1,.08,"#17181b"),cp(t,[-2,2],.98,.42),t.done()}function Im(n="#1f4a3a"){let e=new De;e.cyl(0,0,0,.72,.68,.45,n,0,.4,20),e.cyl(0,.45,0,.58,.58,1.9,"#efe3c8",1.12,.7,24);let t=["#d9483b","#e9a93a","#2f6fa3","#7a3f7e"];for(let i=0;i<4;i++){let s=i*q/2+.3;e.geo(new ut(.6,.6,1.45,10,1,!0,s,1.2),t[i],1.18,.7,new re().makeTranslation(0,1.4,0)),e.geo(new ut(.61,.61,.5,8,1,!0,s+.3,.6),"#fff3d6",1.15,.7,new re().makeTranslation(0,1.55,0))}return e.cyl(0,2.35,0,.74,.74,.2,n,0,.4,20),e.sph(0,2.55,0,.66,n,0,.4,1,.75,1,18),e.cyl(0,3,0,.08,.02,.5,n),e.done()}function Ib(n){let e=new De;for(let t of[-.52,.52]){for(let i=0;i<3;i++)e.box(t,.02+i*.17,0,.96,.13,.75,i%2?"#c58f52":"#b57f44",0,.9);if(n)for(let i=0;i<5;i++)e.geo(new qi(.055,.62,3,8),Pe(["#d99a4a","#c98236","#e3ae62"]),0,.7,new re().makeRotationZ(q/2+se(-.25,.25)).setPosition(t,.56+qe()*.09,-.25+i*.12));else for(let i=0;i<9;i++)e.sph(t-.3+i%3*.3,.56,-.24+Le(i/3)*.24,.14,Pe(["#f08a2a","#f4a93c","#e4572e","#9cbf3f"]),0,.5,1,1,1,8)}return e.done()}function wd(){let n=new De;for(let e of[-.9,.9])n.beam([e,0,.3],[e,.8,0],.07,"#d8d2c4"),n.beam([e,0,-.3],[e,.8,0],.07,"#d8d2c4"),n.sph(e,.86,0,.09,"#ffb020",1.95);for(let e=0;e<2;e++)for(let t=0;t<8;t++)n.box(-.875+t*.25,.3+e*.3,0,.25,.19,.07,(t+e)%2?"#f7f3ea":"#e2432e",0,.5);return n.done()}function Lb(){let n=new De;for(let e of[-.65,.65]){let t="#e23b2c";n.cyl(e,0,0,.2,.18,.08,t,0,.35,14),n.cyl(e,.08,0,.14,.13,.48,t,0,.35,14),n.sph(e,.56,0,.155,t,0,.35,1,.85,1,14),n.cyl(e,.66,0,.04,.04,.07,"#f3e6cc");for(let i of[-1,1])n.geo(new ut(.065,.065,.12,10),"#f3e6cc",0,.4,new re().makeRotationZ(q/2).setPosition(e+i*.17,.4,0))}return n.box(0,.42,0,1.3,.05,.03,"#ffd23c"),n.done()}function Db(n,e=n?"#1f4a3a":"#f2ede0",t=n?["#2d4f9e","#fbf4e6","#d63b37"]:["#ff8a3c","#fff4dc"]){let i=new De;for(let r of[-1.08,1.08])i.cyl(r,0,0,.09,.06,2.5,e,0,.4),i.box(r,0,0,.4,.1,.5,"#444"),i.sph(r,2.56,0,.12,"#ffcf5c",1.9);i.box(0,2.3,0,2.16,.08,.08,e);let s=n?3:8;for(let r=0;r<s;r++)i.box(-1.05+2.1/s*(r+.5),1.12,0,2.1/s,.95,.05,t[r%t.length],1.06,.8);return i.box(0,1.06,0,2.12,.08,.1,"#ffd23c",1.3,.4),e=="#e0402a"&&(i.box(0,2.55,0,3.1,.16,.26,e),i.box(0,2.71,0,3.4,.1,.34,"#2a2426")),i.done()}function Nb(){let n=new De,e=3,t=1.05,i=2;n.quad([-i/2,0,e/2],[i/2,0,e/2],[i/2,t,-e/2],[-i/2,t,-e/2],"#d79a55",0,.6);for(let s of[-1,1])s>0?n.quad([1,0,e/2],[1,0,-e/2],[1,t,-e/2],[1,t,-e/2],"#8a5a30"):n.quad([-1,0,-e/2],[-1,0,e/2],[-1,t,-e/2],[-1,t,-e/2],"#8a5a30");n.quad([i/2,0,-e/2],[-i/2,0,-e/2],[-i/2,t,-e/2],[i/2,t,-e/2],"#8a5a30");for(let s=0;s<3;s++){let r=.9-s*.8,o=a=>(e/2-a)/e*t+.015;for(let a of[-1,1])n.quad(...a>0?[[0,o(r-.35),r-.35],[0,o(r-.6),r-.6],[.7,o(r-.1),r-.1],[.7,o(r+.15),r+.15]].reverse():[[0,o(r-.35),r-.35],[0,o(r-.6),r-.6],[-.7,o(r-.1),r-.1],[-.7,o(r+.15),r+.15]],"#ff5a3c",2.35,.5)}return n.done()}function Ub(n){let e=new De,t=n?"#2f7d63":"#ffc53a",i=14;for(let s of[-.16,.16])e.beam([s,.6,-i/2],[s,.6,i/2-2.6],.09,t,1.12,.25),e.beam([s,.6,i/2-2.6],[s,.04,i/2],.09,t,1.12,.25);for(let s=0;s<6;s++)e.box(0,0,-i/2+.3+s*2.1,.36,.58,.07,"#4a4f57",0,.4);e.quad([-.75,0,i/2],[.75,0,i/2],[.75,.56,i/2-2.6],[-.75,.56,i/2-2.6],"#d79a55",0,.6),e.quad([.75,0,i/2],[.75,0,i/2-2.6],[.75,.56,i/2-2.6],[.75,.56,i/2-2.6],"#8a5a30"),e.quad([-.75,0,i/2-2.6],[-.75,0,i/2],[-.75,.56,i/2-2.6],[-.75,.56,i/2-2.6],"#8a5a30");for(let s=0;s<2;s++)for(let r of[-1,1]){let o=i/2-.8-s*.85,a=(i/2-o)/2.6*.56+.02;e.quad(...r>0?[[0,a+.09,o-.4],[0,a+.02,o-.1],[.5,a-.04,o+.25],[.5,a+.03,o-.05]]:[[0,a+.02,o-.1],[0,a+.09,o-.4],[-.5,a+.03,o-.05],[-.5,a-.04,o+.25]],"#fff4dc",2.2,.5)}return e.done()}function zb(n=.62){let e=new De;return e.box(0,-n/2,0,n,n,n,"#c99a63",0,.9),e.box(0,-n/2-.002,0,n*.18,n+.006,n+.006,"#ecd9b4",0,.6),e.done()}var qd=[[-.68,0],[0,0],[.68,0],[-.34,1],[.34,1],[0,2]];function u1(n,e,t=.61){let i=new De;i.box(0,-t/2,0,.62,t,.62,n,1.03,.35),i.box(0,-t/2-.003,0,.12,t+.006,.628,e,1.06,.3),i.box(0,-t/2-.003,0,.628,t+.006,.12,e,1.06,.3);for(let s of[-1,1])i.geo(new Jt(.085,.028,6,12),e,1.06,.3,new re().makeRotationZ(s*.5).setPosition(s*.085,t/2+.06,0));return i.done()}var h1=[["#c8202c","#ffe08a"],["#1f7a4a","#f7f3ea"],["#f3ead8","#c8202c"],["#2f5fb0","#ffe08a"],["#8a3aa0","#ffd0e6"],["#e0a52c","#c8202c"]];function Fb(){let n=new De;if(os)return qd.forEach(([e,t],i)=>{let s=u1(...h1[i]),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.color,c=s.attributes.mt;for(let l=0;l<r.count;l++)n.p.push(r.getX(l)+e,r.getY(l)+t*.63+.32,r.getZ(l)),n.n.push(o.getX(l),o.getY(l),o.getZ(l)),n.c.push(a.getX(l),a.getY(l),a.getZ(l)),n.m.push(c.getX(l),c.getY(l))}),n.done();for(let[e,t]of qd)n.box(e,t*.63+.01,0,.62,.61,.62,t%2?"#d3a66e":"#c4935b",0,.9),n.box(e,t*.63+.005,0,.11,.622,.63,"#ecd9b4",0,.6);return n.done()}function Lm(n,e){let t=new De,i=e?"#f6f6f2":"#b3bbca";if(t.sph(0,.19,0,.13,i,0,.8,.85,.85,1.45,9),t.sph(0,.35,-.15,.072,e?"#fbfbf8":"#5a6d7c",0,.5,1,1,1,8),t.sph(0,.28,-.12,.065,e?"#fbfbf8":"#5d8a80",0,.3,1,1.2,1,8),t.beam([0,.34,-.2],[0,.33,-.27],.025,e?"#ffc21a":"#e8a04a"),t.box(0,.17,.24,.12,.03,.2,"#4b5262"),n)for(let s of[-1,1]){let r=[s*.05,.24,-.12],o=[s*.62,.24,-.02],a=[s*.5,.24,.14],c=[s*.05,.24,.14];s>0?t.quad(c,a,o,r,"#c3c9d4").quad(r,o,a,c,"#aab1c0"):t.quad(r,o,a,c,"#c3c9d4").quad(c,a,o,r,"#aab1c0")}else for(let s of[-1,1])t.sph(s*.1,.21,.04,.1,"#b9c0cc",0,.8,.4,.75,1.5,8),t.box(s*.05,0,0,.02,.1,.02,"#e0705a");return t.done()}function Ob(){let n=new De;return n.sph(0,0,0,.3,"#5cc8ff",2.15,.1,1,1,.35,20),n.geo(new Jt(.31,.045,8,28),"#e9f8ff",2.3,.2),n.geo(new Jt(.17,.03,6,22),"#ffffff",2.35,.2,new re().makeTranslation(0,0,.09)),n.geo(new Jt(.17,.03,6,22),"#ffffff",2.35,.2,new re().makeTranslation(0,0,-.09)),n.done()}function Bb(){let n=new De,e="#7be05a";for(let t=0;t<5;t++)n.geo(new Jt(.17,.032,7,20).rotateX(q/2-.18),e,2.25,.2,new re().makeTranslation(0,-.2+t*.085,0));return n.cyl(0,.2,0,.24,.24,.06,"#fff6e2",2.2,.3,18),n.cyl(0,-.32,0,.24,.24,.06,"#fff6e2",2.2,.3,18),n.done()}function kb(){let n=new De;n.geo(new Wi([[.001,-.2],[.3,-.2],[.34,-.16],[.26,.06],[.29,.09],[.23,.09],[.2,-.02],[.001,-.02]].map(e=>new ce(...e)),26),"#e2392f",2.1,.2);for(let e=0;e<17;e++){let t=e*2.4,i=.19*ui(e/17);n.sph(xe(t)*i,.08+.1*(1-i/.19)+.015*(e%3),F(t)*i,.055,e%3?"#ffc83a":"#ffe68a",2.4,.25,1.2,.75,1,7)}return n.done()}function Vb(){let n=new De;return n.sph(0,0,0,.3,"#d8f04a",2.35,.7,1,1,1,20),n.geo(new Jt(.27,.022,6,30),"#ffffff",2.3,.6,new re().makeRotationY(.8).setPosition(.1,0,0)),n.done()}function Dm(n){let e=new De,t="#6d7480",i="#eef0f2",s="#4b515c",r=0;e.sph(0,.36,.02,.135,t,r,.7,.85,.9,n?2.05:1.6,12),e.sph(0,.35,-.2,.115,t,r,.7,.95,1,1.05,12),e.sph(0,.31,-.24,.08,i,r,.7,.8,1,.8,10),e.sph(0,.5,-.36,.105,t,r,.6,1.05,.92,1,14),e.sph(0,.47,-.44,.05,i,r,.6,1.1,.75,.9,10),e.sph(0,.485,-.482,.014,"#e58a8a",1.02,.4,1.2,.8,1,8);for(let a of[-1,1]){e.geo(new Zn(.042,.1,5),t,r,.7,new re().makeRotationZ(-a*.22).setPosition(a*.062,.615,-.35)),e.sph(a*.042,.515,-.447,.018,"#c9e86a",1.12,.2,1,1.1,.6,8),e.sph(a*.042,.515,-.458,.008,"#0c0c0c",0,.2,.6,1.3,.6,6);let c=n?-.42:-.1,l=n?.46:.06;e.beam([a*.07,.32,-.18],[a*.07,.07,c],.052,t),e.sph(a*.07,.05,c-.02,.036,i,0,.7,1,.7,1.3,8),e.beam([a*.075,.33,.2],[a*.075,.07,l],.058,t),e.sph(a*.075,.05,l-.02,.036,i,0,.7,1,.7,1.3,8)}for(let a=0;a<4;a++)e.box(0,.475,-.1+a*.1,.16-le(a-1.5)*.03,.012,.035,s);let o=[0,.42,.26];for(let a=1;a<=6;a++){let c=a/6,l=[(n?-1:1)*.06*F(c*4),.42+.42*c*(n?.55:1),.26+.22*F(c*1.7)];e.beam(o,l,.048-.012*c,a%2?t:s),o=l}return e.done().scale(1.25,1.25,1.25)}function Gb(){let e=[0,0,0],t=[0,1,0],i=[];for(let r=0;r<22;r++){let o=r/22*q*2,a=1+.16*F(o*3+1)+.1*F(o*5);e.push(xe(o)*.85*a,0,F(o)*1.45*a),t.push(0,1,0),i.push(0,1+(r+1)%22,1+r)}let s=new Bt;return s.setAttribute("position",new Qe(e,3)),s.setAttribute("normal",new Qe(t,3)),s.setIndex(i),s}function Hb(){let n=new De;for(let e=0;e<9;e++)n.sph(se(-.6,.6),.02,se(-.45,.45),se(.24,.42),"#eef3fa",0,.8,1.2,.75,1.1,9);return n.done()}var d1=new Ti({color:"#2c3a48",roughness:.04,metalness:.15,transparent:!0,opacity:.78,polygonOffset:!0,polygonOffsetFactor:-3,fog:!1}),p1=as({vertexColors:!0},{mat:1,v:"transformed.y+=abs(position.x)*1.1*sin(uT*26.+modelMatrix[3][0]*9.)*step(.13,abs(position.x));"});function Wb(){let n=new De,e="#ffe6a8",t=2.3;n.geo(new qi(.075,.34,2,7),e,t,.3,new re().makeRotationZ(q/2-.5));for(let i of[-1,1])for(let s of[-1,1]){let r=i*.2,o=s*.085,a=xe(-.5),c=F(-.5);n.sph(r*a-o*c,r*c+o*a,0,.105,e,t,.3,1,1,1,7)}return n.done().scale(.82,.82,.82)}function qb(){let n=new De;for(let[e,t]of[[-.52,"#e23a32"],[.52,"#f4f2ec"]]){n.box(e,0,0,.98,1.95,.8,t,0,.35),n.box(e,.85,.41,.8,.95,.03,"#eaf6ff",1.4,.2);for(let i=0;i<3;i++)for(let s=0;s<5;s++)n.cyl(e-.3+s*.15,.9+i*.3,.44,.045,.045,.19,Pe(["#e8443a","#2f8fd0","#f2b52c","#4aa85a","#7a4aa8"]),1.12,.3,7);n.box(e,.25,.41,.6,.22,.03,"#22262c"),n.box(e+.3,.6,.42,.12,.16,.02,"#9fe8b0",1.6)}return n.done()}function Xb(){let n=new De;n.box(0,.42,0,1.5,.62,.85,"#d9dde2",0,.22),n.box(0,.6,.44,1.4,.3,.02,"#e2392f",0,.4);for(let e=0;e<4;e++){let t=-.48+e*.32;n.geo(new qi(.055,.17,3,8),"#e8b060",1.05,.6,new re().makeRotationZ(q/2).setPosition(t,.76,.46)),n.geo(new qi(.032,.22,3,8),"#b23a22",1.05,.4,new re().makeRotationZ(q/2).setPosition(t,.79,.48))}for(let e of[-.72,.72])n.geo(new ut(.27,.27,.07,16),"#1c1c20",0,.8,new re().makeRotationZ(q/2).setPosition(e,.27,0));n.cyl(.1,1,0,.03,.03,1.2,"#c8ccd2",0,.3,8);for(let e=0;e<10;e++){let t=e/10*q*2,i=(e+1)/10*q*2,s=e%2?"#2f6fc2":"#ffd23c";n.quad([.1+xe(i)*1.15,2,F(i)*1.15],[.1+xe(t)*1.15,2,F(t)*1.15],[.1,2.5,0],[.1,2.5,0],s,0,.8),n.quad([.1+xe(t)*1.15,1.99,F(t)*1.15],[.1+xe(i)*1.15,1.99,F(i)*1.15],[.1,2.48,0],[.1,2.48,0],s,0,.8)}return n.cyl(-.5,1.04,0,.06,.06,.26,"#e2392f"),n.cyl(-.36,1.04,0,.06,.06,.26,"#ffd23c"),n.done()}function Yb(n){let e=n=="paris",t=new De;if(n=="roma"){t.geo(new Zn(.17,.48,18,1).rotateX(q),"#d99a4a",2.15,.6,new re().makeTranslation(0,-.2,0));for(let i=0;i<5;i++)t.geo(new Jt(.15-.028*i,.012,5,18).rotateX(q/2),"#a8662a",2.1,.6,new re().makeTranslation(0,-.01-i*.085,0));return t.sph(-.1,.13,0,.155,"#ff8fb0",2.3,.4,1,1,1,16),t.sph(.11,.13,.02,.155,"#a8e08a",2.3,.4,1,1,1,16),t.sph(0,.32,.02,.155,"#fff3d8",2.3,.4,1,1,1,16),t.sph(0,.49,.02,.05,"#e2203a",2.3,.2,1,1,1,10),t.done()}if(n=="bretagne"){let i=(s,r,o)=>new re().makeRotationX(q/2-.35).setPosition(s,r,o);t.geo(new ut(.33,.36,.17,22),"#b96a22",2.2,.35,i(0,0,0)),t.geo(new ut(.31,.33,.05,22),"#e8a63e",2.32,.15,i(0,.03,.09));for(let s=0;s<22;s++){let r=s*.62,o=.03+s*.0115;t.sph(xe(r)*o,.045+F(r)*o*.94,.128-F(r)*o*.34,.032,s%2?"#8f4a14":"#ffcf6a",2.3,.15,1.2,1.2,.6,6)}return t.done()}if(n=="tokyo"){let i=f1([[0,.38],[-.36,-.2],[-.38,-.27,-.3,-.28],[.3,-.28],[.38,-.27,.36,-.2]],.3,.08);return i.rotateY(q/2),t.geo(i,"#fffdf5",2.28,.6),t.box(0,-.31,0,.3,.26,.35,"#1d2b22",2.05,.6),t.sph(0,.14,.16,.05,"#e8443a",2.3),t.done()}if(n=="ny"){for(let i of[-1,1])t.geo(new qi(.12,.42,5,12),"#e2a457",2.3,.6,new re().makeRotationZ(q/2).setPosition(0,-.04,i*.09));t.geo(new qi(.075,.62,5,12),"#c2452a",2.3,.3,new re().makeRotationZ(q/2).setPosition(0,.07,0));for(let i=0;i<9;i++)t.sph(-.28+i*.07,.15,F(i*1.6)*.045,.026,"#ffd21f",2.4,.4,1,1,1,6);return t.done()}if(n=="lisboa"){let i=(s,r,o)=>new re().makeRotationX(q/2-.35).setPosition(s,r,o);t.geo(new ut(.34,.25,.2,18),"#d98f3e",2.3,.6,i(0,0,0)),t.geo(new ut(.3,.3,.03,18),"#ffcf4a",2.35,.3,i(0,.035,.1));for(let s=0;s<6;s++)t.sph(xe(s*2.4)*.13,.04+F(s*2.4)*.13,.12-.04*F(s*2.4),.05,"#8a4a1c",2.1,.4,1,1,.4,7);return t.done()}if(e)for(let i=0;i<9;i++){let s=i/8*2-1,r=s*1.9;t.sph(F(r)*.34,.12-xe(r)*.34,0,.17*(1-le(s)*.62),i%2?"#e09a3e":"#c97b28",2.35,.4,1,1,1,12)}else{t.geo(new Jt(.28,.13,12,26),"#d99a52",2.2,.5),t.geo(new Jt(.28,.135,10,26),"#ff7fb0",2.35,.25,new re().makeTranslation(0,0,.025));for(let i=0;i<22;i++){let s=i*.9;t.sph(xe(s)*se(.2,.36),F(s)*se(.2,.36),.155,.022,Pe(["#fff","#ffd23c","#4fd0e0","#7be07b"]),2.4,.4,1,2,1,5)}}return t.done()}function Ff(n,e,t,i=1){let s=new Float32Array(n*n),r=new Uint8Array(n*n*4),o=new Uint8Array(n*n*4);for(let a=0;a<n;a++)for(let c=0;c<n;c++)s[a*n+c]=e(c/n,a/n);for(let a=0;a<n;a++)for(let c=0;c<n;c++){let l=a*n+c,f=l*4,h=t(c/n,a/n,s[l]);r[f]=h[0],r[f+1]=h[1],r[f+2]=h[2],r[f+3]=255;let u=(s[a*n+(c+1)%n]-s[a*n+(c+n-1)%n])*3,d=(s[(a+1)%n*n+c]-s[(a+n-1)%n*n+c])*3,g=1/Math.hypot(u,d,1);o[f]=(-u*g*.5+.5)*255,o[f+1]=(-d*g*.5+.5)*255,o[f+2]=(g*.5+.5)*255,o[f+3]=255}return[r,o].map((a,c)=>{let l=new Hr(a,n,n);return l.wrapS=l.wrapT=Vr,l.magFilter=ai,l.minFilter=Gi,l.generateMipmaps=!0,l.anisotropy=16,c||(l.colorSpace=ni),l.needsUpdate=!0,l})}var fo=n=>n-Le(n),uo=(n,e)=>fo(F(n*127.1+e*311.7)*43758.5453);function Pf(n,e){let s=e*16+.32*F(n*q*4)*F(n*q*4),r=Le(s),o=n*16+(r&1)*.5,a=Le(o),c=fo(o)-.5,l=fo(s)-.5,f=Me(le(c),le(l))*.6+Math.hypot(c,l)*.4;return[1-we(.34,.5,f),uo((a%16+16)%16,(r%16+16)%16)]}var Zb=Ff(512,(n,e)=>{let[t,i]=Pf(n,e);return t*(.8+i*.25)+uo(Le(n*512),Le(e*512))*.05},(n,e,t)=>{let[i,s]=Pf(n,e),r=Te(48,92+s*62,i);return[r*1.03,r*.99,r*(.95+.1*fo(s*7))]}),$b=(n,e)=>Ff(1024,(t,i)=>{let s=uo(Le(t*1024),Le(i*1024))*.14;if(!n)return s;let r=le(t-.5)*12.8;return r<.05&&(s-=.8),le(r-.62)<.06&&(s+=.35),s},(t,i)=>{let s=(t-.5)*12.8,r=le(s),a=54+uo(Le(t*1024),Le(i*1024))*24+3*F(t*19+F(i*6.283)*2)*F(i*12.566);if(n){if(r<.05)return[22,22,24];if(le(r-.62)<.05)return[178,176,172];r<.9&&(a+=16)}return le(r-1.2)<.05&&fo(i*4)<.55?[236,226,200]:le(r-3.7)<.05?[232,228,215]:[a,a*.99,a*1.02]}),Nm=(n,e)=>{let t=le(n-.5)*12.8;return t<.05?-1:le(t-.62)<.055?1:0},Jb=()=>Ff(1024,(n,e)=>{let t=Nm(n,e);if(t)return t>0?1.2:0;let[i,s]=Pf(n*4%1,e*4%1);return i*(.8+s*.25)},(n,e)=>{let t=Nm(n,e);if(t)return t>0?[190,184,172]:[34,30,28];let[i,s]=Pf(n*4%1,e*4%1),r=Te(104,140+s*36,i);return[r*1.04,r*.98,r*.9]}),Kb=Ff(256,(n,e)=>{let t=le(fo(n*2)-.5),i=le(fo(e*2+(Le(n*2)&1)*.5)-.5);return 1-we(.47,.5,Me(t,i))+uo(Le(n*256),Le(e*256))*.08},(n,e,t)=>{let i=uo(Le(n*2),Le(e*2+(Le(n*2)&1)*.5)%2),s=Te(105,168+i*22,$e(t));return[s,s*.96,s*.9]}),jb=n=>`{float w=ns2(vWP.xz*vec2(.55,.22))*.7+ns2(vWP.xz*2.1)*.3;diffuseColor.rgb*=mix(1.,.62,uWet);pud=smoothstep(.42,.62,w)*uWet;diffuseColor.rgb*=1.-.35*pud;
if(uSnow>0.){float la=abs(vWP.x-trkX(-vWP.z)),n=ns2(vWP.xz*vec2(.9,.35))*.6+ns2(vWP.xz*3.1)*.4;float tr=${n?"1.":"max(smoothstep(3.7,5.2,la),max(1.-smoothstep(.0,.35,abs(la-1.2)),0.)*.75)"};snw=clamp(${n?".92":"tr*.9+.16"}+(n-.5)*.7,0.,1.)*uSnow;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.84,.93),snw);pud*=1.-snw;}}`,yf=(n,e,t,i)=>{let s=as({map:n[0],normalMap:n[1],roughness:e,normalScale:new ce(t,t)},{gnd:1,f:jb(i==2.4),fh:`float pud=0.,snw=0.;uniform float uMv;
#define SC ${i.toFixed(1)}
uniform sampler2D uPC,uPD;uniform mat4 uPV;uniform vec2 uNF;uniform float uSSR;${Ct?"":`
vec4 ssr(vec3 P,vec3 r,float j){float t=.35+0.;for(int i=0;i<24;i++){vec3 q=P+r*t;vec4 c=uPV*vec4(q,1.);if(c.w<.1)break;vec2 u=c.xy/c.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;float d=texture2D(uPD,u).r,z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));float df=c.w-z;if(df>.0&&df<.6+t*.4){float a=t/1.27,b=t;for(int k=0;k<5;k++){float m=(a+b)*.5;c=uPV*vec4(P+r*m,1.);u=c.xy/c.w*.5+.5;d=texture2D(uPD,u).r;z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));if(c.w>z)b=m;else a=m;}vec2 e=smoothstep(vec2(0.),vec2(.09),u)*smoothstep(vec2(0.),vec2(.09),1.-u);float sm=.004+.0011*t;vec3 k=texture2D(uPC,u).rgb*.4+(texture2D(uPC,u+vec2(0.,sm*2.)).rgb+texture2D(uPC,u-vec2(0.,sm*2.)).rgb)*.18+(texture2D(uPC,u+vec2(0.,sm*5.)).rgb+texture2D(uPC,u-vec2(0.,sm*5.)).rgb)*.12;return vec4(k,e.x*e.y);}t*=1.24;t+=.12;}vec4 c=uPV*vec4(P+r*160.,1.);if(c.w<.1)return vec4(0.);vec2 u=c.xy/c.w*.5+.5;vec2 e=smoothstep(vec2(0.),vec2(.09),u)*smoothstep(vec2(0.),vec2(.09),1.-u);return vec4(texture2D(uPC,clamp(u,.02,.98)).rgb,e.x*e.y);}`}`,lamp:1.9}),r=s.onBeforeCompile;return s.onBeforeCompile=o=>{r(o),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",Ct?"vec2 gx=vec2(0.),gy=gx;float mv=uMv/SC*1.7,ds_=length(vWP-cameraPosition);vec4 tk=vec4(0.);for(int i=0;i<9;i++)tk+=texture2D(map,vMapUv+vec2(0.,(float(i)-4.)/8.*mv),.7);tk/=9.;tk=mix(tk,texture2D(map,vMapUv,6.),smoothstep(6.,40.,ds_)*.75);diffuseColor*=tk;":"vec2 gx=dFdx(vMapUv),gy=dFdy(vMapUv);float mv=uMv/SC;if(abs(gy.y)<mv)gy.y=gy.y<0.?-mv:mv;diffuseColor*=textureGrad(map,vMapUv,gx,gy);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,"+(Ct?"mix(.55,.4,pud)":"mix(.34,.13,pud)")+",uWet);roughnessFactor=mix(roughnessFactor,.82,snw);").replace("#include <normal_fragment_maps>",`vec3 gN=normal;
#include <NFM>
float dst=length(vWP-cameraPosition);normal=normalize(mix(normal,gN,max(smoothstep(7.,38.,dst),max(uWet*mix(.5,.97,pud),snw*.85))));vec3 dn=fwidth(normal);roughnessFactor=min(1.,sqrt(roughnessFactor*roughnessFactor+min(.35,dot(dn,dn)*1.5)));`).replace("#include <opaque_fragment>",Ct?`if(uNight>.03){vec3 vd=normalize(vWP-cameraPosition),wn=normalize(inverseTransformDirection(gN,viewMatrix)+vec3(ns2(vWP.xz*1.3)-.5,0.,ns2(vWP.zx*1.1+9.)-.5)*.05),q=reflect(vd,wn);float cx=vWP.x-trkX(-vWP.z),sd=q.x>0.?1.:-1.,t=min((sd*9.6-cx)/(abs(q.x)<.02?sd*.02:q.x),70.);vec3 h=vWP+q*t;float y=h.y-trkH(-h.z),n=mix(ns2(vec2(h.z*.075,sd*7.)),.5,smoothstep(18.,60.,t)),n2=mix(ns2(vec2(h.z*.045+40.,sd*3.)),.45,smoothstep(20.,65.,t));float sh_=smoothstep(5.2,2.6,y)*smoothstep(-1.,.4,y),wi=smoothstep(3.5,6.,y)*smoothstep(24.,12.,y)*.22;
vec3 ne=.5+.5*cos(6.28318*(n2*.9+.25+vec3(0.,.33,.67))),kc=mix(vec3(1.,.62,.28),ne*1.25,uNeon);float fz=.10+.90*pow(1.-max(dot(-vd,wn),0.),3.);outgoingLight+=kc*(sh_*(.25+1.5*n*n)+wi)*fz*mix(.45,1.15,pud)*exp(-t*.012)*uNight;outgoingLight+=skyCol(vec3(q.x,abs(q.y),q.z))*fz*.35*smoothstep(12.,26.,y)*uNight;}
#include <opaque_fragment>`:`if(uNight>.05&&uSSR>.5){vec3 wn=inverseTransformDirection(normalize(mix(normal,gN,.88)),viewMatrix),vd=normalize(vWP-cameraPosition),rr=reflect(vd,wn);float fz=.06+.94*pow(1.-max(dot(-vd,wn),0.),3.5);vec4 h=ssr(vWP+wn*.04,rr,hs2(gl_FragCoord.xy));outgoingLight=mix(outgoingLight,outgoingLight*.6+h.rgb*1.35,h.a*clamp(fz*1.5+.12*pud,0.,.85)*mix(.55,1.,pud)*uNight);}
#include <opaque_fragment>`).replace("#include <NFM>",Ct?"vec3 mapN=texture2D(normalMap,vNormalMapUv,1.).xyz*2.-1.;mapN.xy*=normalScale*(1.-smoothstep(.03,.22,uMv))*(1.-smoothstep(6.,24.,length(vWP-cameraPosition)));normal=normalize(tbn*mapN);":"vec3 mapN=textureGrad(normalMap,vNormalMapUv,gx,gy).xyz*2.-1.;mapN.xy*=normalScale;normal=normalize(tbn*mapN);")},s},Sd={},Qb=n=>{var e;return(e=Sd[n])!=null?e:Sd[n]=n=="cob"?yf(Zb,.72,.9,3.2):n=="cobr"?yf(Jb(),.78,.55,12.8):yf($b(n=="rail"),.88,.5,12.8)},Xd=yf(Kb,.85,.6,2.4),ua=20,of=10,Yd=class{constructor(){this.r=new ke(this.mk([-Gs,-3.2,0,3.2,Gs]),Xd),this.w=new ke(this.mk([-13,-Gs-.18,-Gs,-Gs,Gs,Gs,Gs+.18,13]),Xd);for(let e of[this.r,this.w])e.receiveShadow=!0,e.frustumCulled=!1,Pt.add(e)}mk(e){let t=e.length,i=new Bt,s=[];for(let r=0;r<of;r++)for(let o=0;o<t-1;o++){if(t==8&&o==3)continue;let a=r*t+o;s.push(a,a+1,a+t+1,a,a+t+1,a+t)}for(let[r,o]of[["position",3],["normal",3],["uv",2]])i.setAttribute(r,new gn(new Float32Array(t*(of+1)*o),o));return i.setIndex(s),i.userData=e,i}set(e){this.k=e,this.r.material=Qb(pt.road);for(let t of[this.r,this.w]){let i=t.geometry,s=i.userData,r=i.attributes.position,o=i.attributes.normal,a=i.attributes.uv,c=s.length==8,l=0;for(let f=0;f<=of;f++){let h=e*ua+f*ua/of,u=yt(h),d=dt(h),g=yi(h),v=Math.hypot(1,g);for(let p=0;p<s.length;p++,l++){let m=c&&p!=3&&p!=4,x=c&&p>=2&&p<=5;r.setXYZ(l,d+s[p],u+(m?.17:-.02),-h);let _=x?p<4?.7:-.7:0;o.setXYZ(l,_,(1-le(_)*.4)/v,g/v);let y=c?2.4:pt.road=="cob"?3.2:12.8;a.setXY(l,(s[p]+(c?0:Gs))/y,h/y)}}r.needsUpdate=o.needsUpdate=a.needsUpdate=!0}}},m1=new Xt({side:Yn,depthWrite:!1,uniforms:ft,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uDisc;${op}void main(){vec3 v=normalize(d),c=skyCol(v);
if(v.y>.0){vec2 q=v.xz/(v.y+.16);float f=fbm(q*1.1+uT*.006),k=smoothstep(.46,.86,f)*smoothstep(.0,.16,v.y);float e=smoothstep(.46,.86,fbm(q*1.1+uT*.006+uSunD.xz*.16));vec3 lc=mix(uHor*1.05+uSunC*.42,uTop*.75+uHor*.3,e*.8);c=mix(c,mix(lc,uHor*.6+uTop*.7,uNight),k*.8);
float st=0.;vec3 g=v*150.;vec3 id=floor(g);float h=hsh(id);if(h>.984){vec3 o=fract(g)-.5;st=smoothstep(.32,.0,length(o))*(.8+.2*sin(uT*.8+h*900.));}c+=vec3(.9,.95,1.)*st*uNight*.8*(1.-k)*smoothstep(.03,.25,v.y);}
float m=dot(v,uSunD);if(uNight<.5)c+=uSunC*smoothstep(.9994,.9998,m)*14.*uDisc;else{float a=smoothstep(.99935,.9996,m);c=mix(c,vec3(1.5,1.4,1.15)*(.8+.35*fbm(v.xy*70.)),a);c+=vec3(.5,.55,.7)*pow(max(m,0.),260.)*.4;}
gl_FragColor=vec4(c,1.);}`}),Of=new ke(new Bn(2200,40,24),m1);Of.frustumCulled=!1;Of.renderOrder=-5;Pt.add(Of);var e3=new Wo(Wn),Ac=new Fa,t3=new ke(new Bn(50,32,16),m1);Ac.add(t3);{let n=new ke(new Yo(49,24),new ds({color:"#6b5f55"}));n.rotation.x=-q/2,n.position.y=-3,Ac.add(n),Ac.userData=n}var af;function n3(){Ac.userData.material.color.copy(ft.uHor.value).multiplyScalar(.45),ft.uDisc.value=0;let n=e3.fromScene(Ac,.03,.1,100);ft.uDisc.value=1,Pt.environment=n.texture,af==null||af.dispose(),af=n}var br={},Ar={};function i3(n){return br[n]||(br[n]=new ln,Pt.add(br[n]),Ar[n](br[n])),br[n]}Ar.paris=n=>{let e=new De,t="#8d6b4c",i=1.42,s=c=>{let l=c/300;return 6+56*pn(1-l,2.6)*(1-.1*l)},r=[0,18,38,57,75,95,115,135,155,175,195,215,235,255,276];for(let c=0;c<r.length-1;c++){let l=r[c],f=r[c+1],h=s(l),u=s(f),d=l<115?Me(6,22-l*.13):h*0,g=f<115?Me(6,22-f*.13):0;for(let v of[-1,1])for(let p of[-1,1]){let m=(_,y,E)=>[v*(_-y),0,p*(_-E)],x=(_,y,E,S)=>[v*(y-E),_,p*(y-S)];e.beam(x(l,h,0,0),x(f,u,0,0),3,t,i),l<115&&(e.beam(x(l,h,d,0),x(f,u,g,0),2.4,t,i),e.beam(x(l,h,0,d),x(f,u,0,g),2.4,t,i),e.beam(x(l,h,0,0),x(f,u,g,0),1.4,t,i),e.beam(x(l,h,d,0),x(f,u,0,0),1.4,t,i),e.beam(x(l,h,0,0),x(f,u,0,g),1.4,t,i),e.beam(x(l,h,0,d),x(f,u,0,0),1.4,t,i))}if(l>=115)for(let v of[-1,1])e.beam([-h,l,v*h],[u,f,v*u],1.5,t,i),e.beam([h,l,v*h],[-u,f,v*u],1.5,t,i),e.beam([v*h,l,-h],[v*u,f,u],1.5,t,i),e.beam([v*h,l,h],[v*u,f,-u],1.5,t,i)}for(let[c,l,f]of[[57,6,4],[115,5,3],[274,8,3]]){let h=s(c)*2+f*2;e.box(0,c,0,h,l,h,t,1.6)}for(let c of[-1,1])for(let l=0;l<12;l++){let f=l/12*q,h=(l+1)/12*q,u=36,d=g=>[xe(g)*u,16+F(g)*36,c*s(16+F(g)*36)];e.beam(d(f),d(h),2.4,t,i)}e.box(0,282,0,9,9,9,t,1.7),e.beam([0,290,0],[0,326,0],1.6,t,1.8),e.sph(0,326,0,2.4,"#fff2c8",1.99);let o=new ke(e.done(),Qs);o.scale.setScalar(.82),o.position.set(-52,-62,-640),o.rotation.y=.5,n.add(o);let a=new De;for(let c=0;c<380;c++){let l=-se(250,1250),f=se(-1,1)*(80-l*.55),h=se(9,20),u=se(9,18),d=se(9,20)*(l<-600?1.2:1),g=-58;a.box(f,g,l,h,d,u,Pe(["#e3d3b3","#d8c49e","#ead9bd"]));for(let x=0;x<3;x++)a.face(f+se(-.4,.4)*h,g+se(.5,.92)*d,l+u/2+.1,1.6,1.8,"#665",qe()<.6?1:.2,.4);let v=g+d,p=3.4,m=2;a.quad([f-h/2,v,l+u/2],[f+h/2,v,l+u/2],[f+h/2-m,v+p,l],[f-h/2+m,v+p,l],Pe(["#66788a","#7b8c9c","#59697a"]),0,.5),a.quad([f+h/2,v,l-u/2],[f-h/2,v,l-u/2],[f-h/2+m,v+p,l],[f+h/2-m,v+p,l],"#66788a",0,.5),a.box(f+h*.3,v,l,1.4,p+1.6,2.6,"#b98d6c")}a.box(170,-58,-700,60,32,40,"#e6d7b8"),a.cyl(170,-26,-700,17,17,22,"#e9dcc2",0,.8,24),a.sph(170,-4,-700,18,"#d8a53a",1.3,.3,1,1.15,1,24),a.cyl(170,15,-700,3,1,16,"#d8a53a",1.3,.3),a.quad([-1500,-58,-200],[1500,-58,-200],[1500,-58,-1700],[-1500,-58,-1700],"#8a8672"),n.add(new ke(a.done(),Qs))};Ar.sf=n=>{let e=new De,t="#d2452a",i=1.25,s=-900,r=-68;for(let a of[-250,130]){for(let c of[-9,9])for(let l=0;l<4;l++)e.box(a,r+l*44,s+c,11-l*1.6,45,8-l,t,i);for(let c=0;c<5;c++)e.box(a,r+30+c*32,s,9-c,7,18,t,i);e.sph(a,r+180,s,1.8,"#ff4030",1.99)}e.box(-60,r+38,s,1500,4.5,16,t,i);let o=a=>{let f=le(a- -60)<=190?(a- -60)/190:0;return le(a- -60)<=190?r+48+120*f*f:r+168-bt(1,(le(a- -60)-190)/300)*125};for(let a of[-8,8]){let c;for(let l=-560;l<=440;l+=20){let f=[l,o(l),s+a];c&&e.beam(c,f,2,t,i),c=f,e.beam(f,[l,r+42,s+a],.6,t,1.1),a>0&&e.sph(l,r+45,s+a,1.2,"#ffd9a0",1.95,.3,1,1,1,5)}}for(let a=0;a<46;a++){let c=-1100+a*48,l=se(50,110)*(1+.5*F(a*.5));e.geo(new Zn(l*1.7,l*1.5,9),Pe(["#7a8a56","#8f9460","#6c7f55"]),0,.95,new re().makeTranslation(c,r+l*.2-12,-1250-se(0,200)))}for(let a=0;a<34;a++){let c=se(210,460),l=se(20,90)*(1-le(c-330)/260)+15,f=se(12,22);e.box(c,r,-660+se(-60,60),f,l,f,Pe(["#c9d0d6","#a9b7c4","#dccfbd","#8fa4b5"]),0,.3);for(let h=0;h<12;h++)e.face(c+se(-.4,.4)*f,r+se(.1,.95)*l,-595,2.2,1.8,"#667",qe()<.8?1:.2,.2)}e.geo(new Zn(17,135,4),"#e8e6e0",0,.4,new re().makeTranslation(300,r+67,-630));for(let a=0;a<16;a++){let c=se(-260,200),l=-se(330,780);e.box(c,r+.4,l,8,1.6,3,"#fff"),e.quad([c-3,r+3,l],[c+4,r+3,l],[c,r+17,l],[c,r+17,l],"#fffaf0",0,.8)}n.add(new ke(e.done(),Qs)),n.add(lp())};function lp(){let n=new ke(new Gr(4e3,2600).rotateX(-q/2),new Xt({uniforms:ft,vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;${op}void main(){vec3 v=normalize(p-cameraPosition);float l=length(p-cameraPosition);vec2 q=p.xz*.06;float a=fbm(q+uT*.12),b=fbm(q.yx*1.3-uT*.1);vec3 n=normalize(vec3((a-.5)*.55,1.,(b-.5)*.55));vec3 r=reflect(v,n);r.y=abs(r.y);vec3 c=mix(vec3(.015,.10,.14)*(1.-uNight*.7)*(uHor*.8+uTop*.8+.1),skyCol(r),.18+.72*pow(1.-max(dot(-v,n),0.),4.));c+=uSunC*pow(max(dot(r,uSunD),0.),180.)*3.*(1.-.8*uNight);gl_FragColor=vec4(mix(c,hazeCol(v),smoothstep(300.,2000.,l)*.75),1.);}`}));return n.position.set(0,-68,-1450),n}function Dc(n,e,t,i,s,r,o){for(let a=0;a<e;a++){let c=-se(t,i),l=se(-1,1)*(90-c*.55),f=se(9,20),h=se(9,18),u=s(l,c),d=-58;n.box(l,d,c,f,u,h,Pe(r),0,.6);let g=bt(9,3+u/12);for(let v=0;v<g;v++)n.face(l+se(-.42,.42)*f,d+se(.35,.97)*u,c+h/2+.1,1.8,1.8,"#667",qe()<.7?1:.2,.4);if(o){let v=d+u;n.quad([l-f/2,v,c+h/2],[l+f/2,v,c+h/2],[l+f/2,v+4,c],[l-f/2,v+4,c],Pe(o),0,.8),n.quad([l+f/2,v,c-h/2],[l-f/2,v,c-h/2],[l-f/2,v+4,c],[l+f/2,v+4,c],o[0],0,.8)}}}var fp=(n,e)=>n.quad([-1500,-58,-200],[1500,-58,-200],[1500,-58,-1700],[-1500,-58,-1700],e);Ar.tokyo=n=>{let e=new De;Dc(e,330,250,1200,(l,f)=>se(10,26)+(le(l)>120?se(0,70)*(f<-450):0),["#c9ccd2","#aeb6c0","#d8d2c8","#8f9aa8"]),fp(e,"#6d7378");let t=new De,i=l=>4+42*pn(1-l/250,2.1),s=[0,22,42,62,82,102,124,146,168,190,212,232];for(let l=0;l<s.length-1;l++){let f=s[l],h=s[l+1],u=i(f),d=i(h),g=l%2?"#f6efe4":"#e8432a",v=l%2?1.35:1.5;for(let p of[-1,1])for(let m of[-1,1])t.beam([p*u,f,m*u],[p*d,h,m*d],3.4,g,v);for(let p of[-1,1])t.beam([-u,f,p*u],[d,h,p*d],1.6,g,v),t.beam([u,f,p*u],[-d,h,p*d],1.6,g,v),t.beam([p*u,f,-u],[p*d,h,d],1.6,g,v),t.beam([p*u,f,u],[p*d,h,-d],1.6,g,v),t.beam([-u,f,p*u],[u,f,p*u],1.8,g,v),t.beam([p*u,f,-u],[p*u,f,u],1.8,g,v)}t.box(0,96,0,40,13,40,"#f6efe4",1.7),t.box(0,176,0,15,9,15,"#f6efe4",1.7),t.beam([0,232,0],[0,292,0],2.4,"#e8432a",1.6);let r=new ke(t.done(),Qs);r.position.set(58,-60,-620),r.rotation.y=.4,r.scale.setScalar(.86),n.add(r);let o=new Wi([[620,0],[430,70],[290,150],[180,240],[105,320],[62,372],[46,384],[0,378]].map(l=>new ce(...l)),40);e.geo(o,"#6f86ad",0,.9,new re().makeTranslation(-190,-90,-1500));let a=new Wi([[176,246],[150,262],[106,322],[63,374],[46,387],[0,381]].map(l=>new ce(...l)),40),c=a.attributes.position;for(let l=0;l<c.count;l++)if(c.getY(l)<250){let f=Math.atan2(c.getZ(l),c.getX(l));c.setY(l,c.getY(l)-22*le(F(f*7))),c.setX(l,c.getX(l)*(1+.1*le(F(f*7)))),c.setZ(l,c.getZ(l)*(1+.1*le(F(f*7))))}e.geo(a,"#ffffff",0,.8,new re().makeTranslation(-190,-90,-1500)),n.add(new ke(e.done(),Qs))};Ar.ny=n=>{let e=new De;Dc(e,300,260,1100,(i,s)=>se(14,34)+pn(qe(),2)*150*(s<-420),["#c4b49c","#9fa8b4","#b5876a","#d3cbbd","#7f8da0"]),fp(e,"#74777c");let t=(i,s,r,o,a)=>{let c=-58;for(let[l,f]of[[.45,1],[.25,.78],[.15,.56],[.08,.36]]){e.box(i,c,s,r*f,o*l,r*f,a,1.07,.4);for(let h=0;h<26;h++)e.face(i+se(-.45,.45)*r*f,c+qe()*o*l,s+r*f/2+.2,1.7,2.4,"#667",.9,.3);c+=o*l}e.geo(new Zn(r*.17,o*.16,8),"#dfe6ea",1.35,.2,new re().makeTranslation(i,c+o*.08,s)),e.beam([i,c+o*.15,s],[i,c+o*.32,s],1.4,"#dfe6ea",1.7)};t(-34,-600,54,250,"#c9bca6"),t(96,-700,44,235,"#aeb4bb"),t(-150,-760,48,210,"#b99c82");for(let i=0;i<9;i++){let s=se(-320,320),r=se(130,230),o=se(24,38);e.box(s,-58,-se(740,950),o,r,o,Pe(["#7f97b0","#93a9bd","#5f7690"]),0,.15)}n.add(new ke(e.done(),Qs)),n.position.y=10};Ar.lisboa=n=>{let e=new De;Dc(e,230,240,520,()=>se(8,15),["#f7efe0","#f3dcc0","#fff","#f0cfae"],["#cf6a3f","#d97a4a"]),e.box(0,-70,-380,900,9,300,"#b9a588");let t=-120,i=-600;e.geo(new Bn(120,20,10),"#7c9455",0,.95,new re().makeScale(1.2,.62,.8).setPosition(t,-68,i));for(let[s,r,o]of[[-60,16,26],[-28,14,20],[6,18,32],[40,14,22],[66,16,27]]){e.box(t+s,-4-le(s)*.12,i+70,r,o,r,"#dcc59a");for(let a=0;a<4;a++)e.box(t+s-r/2+2+a*(r-4)/3,-4-le(s)*.12+o,i+70+r/2-1,2.4,3,2,"#dcc59a")}e.box(t,-10,i+68,130,17,6,"#d3ba8c");for(let s=0;s<22;s++)e.box(t-62+s*6,7,i+70,3,3,3,"#d3ba8c");e.beam([t+6,28,i+70],[t+6,46,i+70],1,"#eee"),e.quad([t+6,38,i+70],[t+19,38,i+70],[t+19,46,i+70],[t+6,46,i+70],"#3f9a55");for(let s=0;s<46;s++){let r=-1100+s*48,o=se(35,70);e.geo(new Zn(o*2.2,o*1.2,9),Pe(["#7f9468","#94a070","#6c855f"]),0,.95,new re().makeTranslation(r,-78+o*.3,-1300))}for(let s=0;s<18;s++){let r=se(-200,260),o=-se(640,1e3);e.box(r,-67.5,o,9,1.6,3,"#fff"),e.quad([r-3,-65,o],[r+4,-65,o],[r,-49,o],[r,-49,o],s%3?"#fffaf0":"#ff9a5a",0,.8)}n.add(new ke(e.done(),Qs)),n.add(lp())};Ar.roma=n=>{let e=new De;Dc(e,300,240,1050,()=>se(9,17),["#d98a4a","#e2a860","#c96f48","#e8c088","#dda07a","#efd2a0"],["#b5592f","#c2683c"]),fp(e,"#a8926a");let t=(i,s,r,o,a=-58)=>{e.box(i,a,s,r*3.2,r*1.5,r*2.6,"#ead9b6",1.05),e.cyl(i,a+r*1.5,s,r*1.05,r*1.05,r*.75,"#efe2c8",1.08,.8,24);for(let c=0;c<14;c++){let l=c/14*q*2;e.beam([i+xe(l)*r*1.08,a+r*1.5,s+F(l)*r*1.08],[i+xe(l)*r*1.08,a+r*2.25,s+F(l)*r*1.08],r*.1,"#fff6e2",1.1)}e.sph(i,a+r*2.25,s,r,o,1.07,.5,1,1.15,1,28);for(let c=0;c<12;c++){let l=c/12*q*2,f;for(let h=0;h<=5;h++){let u=h/5*q/2,d=[i+xe(l)*xe(u)*r*1.01,a+r*2.25+F(u)*r*1.16,s+F(l)*xe(u)*r*1.01];f&&e.beam(f,d,r*.05,"#e9dcc2",1.08),f=d}}e.cyl(i,a+r*3.35,s,r*.22,r*.2,r*.4,"#fff6e2",1.3,.5,12),e.cyl(i,a+r*3.75,s,r*.22,.1,r*.3,o,1.1,.5,12),e.beam([i,a+r*4,s],[i,a+r*4.3,s],r*.05,"#ffd36b",1.6)};t(-46,-640,46,"#8fa0ac"),t(118,-560,17,"#9aa6ae"),t(-150,-520,14,"#b08a6a"),t(60,-820,20,"#9aa6ae");{for(let r=0;r<3;r++)for(let o=0;o<30;o++){let a=o/30*q*2;e.box(150+xe(a)*44,-58+r*13,-760+F(a)*30,3.2,13,3.2,"#e0c490",1.08)}for(let r=1;r<=3;r++)e.geo(new Jt(44,1.5,5,40).rotateX(q/2).scale(1,1,.68),"#d3b27a",1.07,.8,new re().makeTranslation(150,-58+r*13,-760))}for(let i=0;i<60;i++){let s=se(-420,420),r=-se(330,980),o=se(13,20);e.beam([s,-58,r],[s,-58+o,r],1,"#6b4a34"),e.sph(s,-56+o,r,se(6,9),Pe(["#3f6e2c","#557f38","#4a7a34"]),0,.9,1.2,.42,1.2,9)}for(let i=0;i<40;i++){let s=-1100+i*56,r=se(50,90);e.geo(new Zn(r*2.4,r,9),Pe(["#8a9a6a","#9aa276","#7f8f62"]),0,.95,new re().makeTranslation(s,-70+r*.3,-1300))}n.add(new ke(e.done(),Qs))};Ar.bretagne=n=>{let e=new De;Dc(e,150,230,470,()=>se(7,12),["#f6f3ea","#efe9dc","#cfc4b2","#f6f3ea"],["#46525f","#525f6c"]),e.box(0,-70,-340,900,9,300,"#7f9460");let t=(r,o,a,c="#a98a78")=>{for(let l=0;l<9;l++){let f=l*2.4,h=a*.62*ui(l/9);e.sph(r+xe(f)*h,-68+se(0,a*.1),o+F(f)*h*.7,a*se(.28,.46),c,0,.9,1.2,se(.5,.85),1,7)}},i=72,s=-560;t(i,s,34),e.cyl(i,-60,s,11,8.5,8,"#8d8578",1.05,.8,18),e.cyl(i,-52,s,7.2,5,66,"#f4f0e6",1.12,.6,20);for(let r of[-34,-8])e.cyl(i,r,s,6.7-(r+52)*.033,6.3-(r+52)*.033,9,"#c8352a",1.12,.5,20);e.cyl(i,14,s,7,7,1.6,"#2a2f36",0,.5,20),e.cyl(i,15.6,s,3.7,3.7,7,"#fff0b8",1.99,.2,14),e.cyl(i,22.6,s,4.6,.6,5,"#c8352a",1.1,.4,14),t(-120,-660,60,"#8f8674"),e.sph(-120,-66,-660,46,"#6f8a4c",0,.95,1.5,.28,.9,18),e.box(-120,-54,-655,46,15,24,"#b3a58e",1.04);for(let r=0;r<9;r++)e.box(-140+r*5,-39,-643.5,2.6,2.6,1.6,"#b3a58e",1.04);e.cyl(-140,-54,-645,6,5.6,24,"#a8997f",1.05,.8,14),e.cyl(-140,-30,-645,6.8,.3,9,"#46525f",0,.4,14),e.cyl(-104,-54,-660,7.5,7,32,"#b3a58e",1.05,.8,14);{e.box(-22,-67,-470,34,4,7,"#1d2a3a",0,.4),e.box(-22,-63.4,-470,35,.9,7.4,"#e8dcc0",0,.5),e.beam([-5,-63,-470],[7,-58,-470],.7,"#8a5a30");for(let[a,c]of[[-9,30],[3,34]]){e.beam([-22+a,-64,-470],[-22+a,-64+c,-470],.7,"#8a5a30");let l=[-22+a-.4,-61,-470],f=[-22+a-11,-61,-470],h=[-22+a-9,-66+c,-470],u=[-22+a-.4,-70+c,-470];e.quad(f,l,u,h,"#b5462f",0,.8).quad(l,f,h,u,"#b5462f",0,.8)}for(let a of[16,23]){let c=[-18,-62,-470],l=[-22+a+4,-60,-470],f=[-22+3.6,-34,-470];e.tri(c,l,f,zt.set("#c9563a"),0,.8),e.tri(l,c,f,zt.set("#c9563a"),0,.8)}}for(let r=0;r<20;r++){let o=se(-240,260),a=-se(500,980),c=Pe(["#fffaf0","#fffaf0","#ff9a5a","#7fb4e8","#ffd36b"]);e.box(o,-67.5,a,8,1.6,3,Pe(["#fff","#2f5f9a","#c8352a"]));let l=[o-3,-65,a],f=[o+4,-65,a],h=[o,-49,a];e.tri(l,f,h,zt.set(c),0,.8),e.tri(f,l,h,zt.set(c),0,.8)}for(let r=0;r<8;r++)t(se(-260,280),-se(520,900),se(9,20));for(let r=0;r<40;r++){let o=-1100+r*56,a=se(26,46)*(le(o)<260?.35:1);e.geo(new ut(a*1.6,a*1.9,a,9),Pe(["#9a8a72","#a8957a","#8f8470"]),0,.95,new re().makeTranslation(o,-72+a*.35,-1250)),e.geo(new ut(a*1.3,a*1.62,a*.22,9),Pe(["#6f8a4c","#8a7a9a","#7f9456"]),0,.95,new re().makeTranslation(o,-72+a*.94,-1250))}n.add(new ke(e.done(),Qs)),n.add(lp())};var yn=new Xl("#fff",3);yn.castShadow=!0;yn.shadow.mapSize.set(2048,2048);yn.shadow.bias=-4e-4;yn.shadow.normalBias=.035;Object.assign(yn.shadow.camera,{left:-24,right:24,top:26,bottom:-22,near:1,far:150});Pt.add(yn,yn.target);var bf=new ql("#fff","#666",1);Pt.add(bf);var cf=[[0,"#0b1640","#2b3568","#9fb4ff",.55,.5,1,1.25],[.2,"#101c4c","#473a70","#a8b4ff",.5,.5,1,1.25],[.245,"#33508f","#f08a78","#ff8a5c",1.5,.8,.45,1.05],[.3,"#4a83c4","#ffc79a","#ffb072",3.2,.9,0,1],[.38,"#3f8bd8","#cfe4f2","#ffe6bd",4,1,0,.92],[.5,"#2f7ed6","#bfdcf0","#fff3da",4.3,1.05,0,.9],[.63,"#3d80cc","#f0dcc0","#ffdc9c",4.1,1,0,.93],[.7,"#4a72b8","#ffb877","#ffa04e",4,.9,.04,1],[.75,"#40488c","#ff8a5e","#ff8a55",2.6,.75,.35,1.05],[.79,"#1c2358","#a34f78","#b08cff",.7,.6,.85,1.2],[.84,"#0d1744","#333a70","#9fb4ff",.55,.5,1,1.25],[1,"#0b1640","#2b3568","#9fb4ff",.55,.5,1,1.25]].map(n=>[n[0],...n.slice(1,4).map(Pn),...n.slice(4)]),Td=new Date,os=Td.getMonth()==11||Td.getMonth()==0&&Td.getDate()<7,ei=os?"neige":"beau",ss=null;function Um(n){try{let e=new Intl.DateTimeFormat("en-GB",{timeZone:Qn[n].tz,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date),t=i=>+e.find(s=>s.type==i).value;return t("hour")+t("minute")/60}catch{let t=new Date;return t.getHours()+t.getMinutes()/60}}function s3(n,e=!0){let t=new Date,i=(t-new Date(t.getFullYear(),0,0))/864e5,s=xe(2*q*(i-172)/365),r=pt.noon+(s>-.25&&pt.dst?1:0),o=6.15+s*pt.day,a=n-r;a>12&&(a-=24),a<-12&&(a+=24);let c=le(a)<o?.5+a/o*.25:a>0?.75+(a-o)/(12-o)*.25:.25-(-a-o)/(12-o)*.25,l=0;for(;l<cf.length-2&&c>cf[l+1][0];)l++;let f=cf[l],h=cf[l+1],u=$e((c-f[0])/(h[0]-f[0]));ft.uTop.value.copy(f[1]).lerp(h[1],u),ft.uHor.value.copy(f[2]).lerp(h[2],u),ft.uSunC.value.copy(f[3]).lerp(h[3],u);let d=ft.uNight.value=Te(f[6],h[6],u),g=ei=="pluie"?1:0,v=ei=="neige"?1:0;ft.uSnow.value=v,ft.uWet.value=Me(d*(1-.45*v),g);{let x=E=>E.r*.3+E.g*.6+E.b*.1,_=(E,S,R)=>{let I=x(E);E.lerp(zt.setRGB(I*.92,I*.98,I*1.06),S).multiplyScalar(R)},y=g*.75+v*.45;y&&(_(ft.uTop.value,y,Te(1,.8,g)),_(ft.uHor.value,y,Te(1,.78,g)),_(ft.uSunC.value,y,Te(1,.62,g)))}yn.color.copy(ft.uSunC.value),yn.intensity=Te(f[4],h[4],u)*(1-.68*g-.28*v),bf.intensity=Te(f[5],h[5],u)*1.15*(1+.1*v+.15*g),bf.color.copy(ft.uTop.value).lerp(ft.uHor.value,.55).lerp(Pn("#fff"),.25),bf.groundColor.copy(ft.uHor.value).multiplyScalar(.55),Wn.toneMappingExposure=Te(f[7],h[7],u);let p,m;if(c>.222&&c<.778){let x=(c-.25)/.5;p=Me(.07,F($e(x)*q)*.98),m=(.5-x)*1.7,m=m>0?.16+m*(1-le(x-.5))*.9:-.16+m*(1-le(x-.5))*.9}else p=.42,m=.3;ft.uSunD.value.set(F(m)*xe(p),F(p),-xe(m)*xe(p)).normalize(),yn.userData=bn(F(m)*xe(Me(p,.24)),F(Me(p,.24)),-xe(m)*xe(Me(p,.24))),Pt.environmentIntensity=Te(.85,.75,d),Mc.strength=Te(.2,.34,d),Mc.threshold=Te(1.05,.95,d),ft.uFog.value=Te(.0038,.0056,d)*(1+.5*g+.35*v),e&&n3()}var hn=(n,e,t)=>{let i=Me(t-le(n-e),0)/t;return bt(n,e)-i*i*t*.25},_n=(n,e,t,i,s)=>{let r=(n-i[0])/s[0],o=(e-i[1])/s[1],a=(t-i[2])/s[2],c=ui(r*r+o*o+a*a),l=ui((r/s[0])**2+(o/s[1])**2+(a/s[2])**2);return l<1e-6?-bt(...s):c*(c-1)/l},ps=(n,e,t,i,s,r,o)=>{let a=n-i[0],c=e-i[1],l=t-i[2],f=s[0]-i[0],h=s[1]-i[1],u=s[2]-i[2],d=$e((a*f+c*h+l*u)/(f*f+h*h+u*u));return Math.hypot(a-f*d,c-h*d,l-u*d)-Te(r,o,d)};function Hs(n,e,t,i){let s=[0,1,2].map(p=>Math.ceil((t[p]-e[p])/i)+1),[r,o,a]=s,c=new Float32Array(r*o*a),l=(p,m,x)=>p+r*(m+o*x);for(let p=0;p<a;p++)for(let m=0;m<o;m++)for(let x=0;x<r;x++)c[l(x,m,p)]=n(e[0]+x*i,e[1]+m*i,e[2]+p*i);let f=new Int32Array(r*o*a).fill(-1),h=[],u=[];for(let p=0;p<a-1;p++)for(let m=0;m<o-1;m++)for(let x=0;x<r-1;x++){let _=0,y=0,E=0,S=0,R=I=>c[l(x+(I&1),m+(I>>1&1),p+(I>>2&1))];for(let I=0;I<8;I++)for(let T of[1,2,4])if(!(I&T)){let w=R(I),L=R(I|T);if(w<0!=L<0){let Y=w/(w-L);_+=(I&1)+(T==1?Y:0),y+=(I>>1&1)+(T==2?Y:0),E+=(I>>2&1)+(T==4?Y:0),S++}}S&&(f[l(x,m,p)]=h.length/3,h.push(e[0]+(x+_/S)*i,e[1]+(m+y/S)*i,e[2]+(p+E/S)*i))}for(let p=1;p<a-1;p++)for(let m=1;m<o-1;m++)for(let x=1;x<r-1;x++){let _=c[l(x,m,p)]<0,y=(E,S,R,I,T)=>{if(_==E<0)return;let w=[f[S],f[R],f[I],f[T]];_?u.push(w[0],w[1],w[2],w[0],w[2],w[3]):u.push(w[0],w[2],w[1],w[0],w[3],w[2])};y(c[l(x+1,m,p)],l(x,m-1,p-1),l(x,m,p-1),l(x,m,p),l(x,m-1,p)),y(c[l(x,m+1,p)],l(x-1,m,p-1),l(x-1,m,p),l(x,m,p),l(x,m,p-1)),y(c[l(x,m,p+1)],l(x-1,m-1,p),l(x,m-1,p),l(x,m,p),l(x-1,m,p))}let d=[],g=.004;for(let p=0;p<h.length;p+=3){let m=h[p],x=h[p+1],_=h[p+2],y=n(m+g,x,_)-n(m-g,x,_),E=n(m,x+g,_)-n(m,x-g,_),S=n(m,x,_+g)-n(m,x,_-g),R=Math.hypot(y,E,S)||1;d.push(y/R,E/R,S/R)}let v=new Bt;return v.setAttribute("position",new Qe(h,3)),v.setAttribute("normal",new Qe(d,3)),v.setIndex(u),v}var Tr={uSh:{value:12},uWind:{value:0},uB:{value:new Kt},uE:{value:new ce}},r3=`{float hh=0.;
#ifdef USE_INSTANCING
hh=(float(gl_InstanceID)+1.)/uSh;
#endif
vH=hh;vBP=position;if(EAR>.5&&EAR<1.5&&position.y>.10){float k=smoothstep(.0,.12,position.y-.10),a=(position.x>0.?uE.y:uE.x)*k,dy=position.y-.10,dz=position.z-.02;transformed.y=.10+dy*cos(a)-dz*sin(a);transformed.z=.02+dz*cos(a)+dy*sin(a);transformed.x+=(position.x>0.?-1.:1.)*max(a,0.)*dy*.25;}
if(EAR>2.5){float z=max(position.z,0.);transformed.x+=uJ.x*z*z*3.2;transformed.y+=uJ.y*z*z*2.;}else if(EAR>1.5){float k=smoothstep(-.045,-.125,position.y),a=uJ.x*k,dy=position.y+.085,dz=position.z,c=cos(a),q=sin(a);float ny=dy*c-dz*q,nz=dy*q+dz*c;float f=smoothstep(-.15,-.185,position.y),b=uJ.y*f;vec2 A=vec2(-.085*cos(uJ.x),-.085*sin(uJ.x));vec2 e=vec2(ny,nz)-A;float cb=cos(b),sb=sin(b);transformed.y=-.085+mix(ny,A.x+e.x*cb-e.y*sb,f);transformed.z=mix(nz,A.y+e.x*sb+e.y*cb,f);}
if(EAR<.5){float z=position.z,a=uB.w*z,dy=position.y-.44,x=position.x;transformed.x=x*cos(a)-dy*sin(a)+uB.x*z*z*2.+uB.y*max(z,0.);transformed.y=.44+x*sin(a)+dy*cos(a)+uB.z*(.09-z*z)*1.3;}
transformed+=objectNormal*fl*hh+(EAR>2.5?vec3(0.,.25,1.15):EAR>1.5?vec3(0.,-1.05,.15):vec3(0.,-.50,1.05+uWind*.3))*fl*hh*hh*.95;}`;var o3=(()=>{let e=new Float32Array(262144),t=new Float32Array(512*512).fill(.5),i=new Float32Array(512*512);for(let o=0;o<10500;o++){let a=qe()*512,c=qe()*512,l=se(26,64),f=se(.9,2.1),h=pn(qe(),.6)*.62+.38,u=qe(),d=se(-.16,.16),g=se(-.004,.004);for(let v=0;v<l;v++){let p=v/l,m=f*(1-p*.8),x=h*(.35+.65*p)*(1-we(.9,1,p)*.5);a+=d+g*v,c+=1;let _=Math.ceil(m);for(let y=-_;y<=_;y++){let E=1-le(y+Le(a)-a)/(m+.35);if(E<=0)continue;let S=(Le(c)%512+512)%512*512+((Le(a)+y)%512+512)%512,R=x*ui(E);R>e[S]&&(e[S]=R,t[S]=u)}}}let s=new Uint8Array(512*512*4);for(let o=0;o<512*512;o++)s[o*4]=bt(1,e[o])*255,s[o*4+1]=t[o]*255,s[o*4+2]=0,s[o*4+3]=255;let r=new Hr(s,512,512);return r.wrapS=r.wrapT=Vr,r.magFilter=ai,r.minFilter=Gi,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r})();Tr.uFT={value:o3};var a3=`{vec3 V=normalize(vViewPosition),L=directionalLights[0].direction,Hv=normalize(L+V);vec3 sc_=directionalLights[0].color;vec3 T_=normalize(normalize(vTv)+normal*(fTone-.5)*.5);
float ao=mix(.32,1.,vAo),lum=dot(reflectedLight.directDiffuse,vec3(.3333))/max(dot(diffuseColor.rgb,vec3(.3333)),.03)/(dot(sc_,vec3(.3333))*.3183+.02);lum=clamp(lum,0.,1.2);
float th=dot(T_,Hv),sn=sqrt(max(0.,1.-th*th)),fr=pow(1.-clamp(dot(normal,V),0.,1.),2.6);
reflectedLight.directDiffuse*=mix(1.,ao,.55);reflectedLight.indirectDiffuse*=ao;
reflectedLight.directSpecular=reflectedLight.directSpecular*.12+sc_*lum*ao*(pow(sn,70.)*.055+pow(sn,14.)*.10*diffuseColor.rgb);
reflectedLight.indirectSpecular*=.35*ao;
reflectedLight.indirectDiffuse*=1.+fr*.9;reflectedLight.directDiffuse+=diffuseColor.rgb*sc_*fr*pow(max(-dot(L,V)*.5+.5,0.),3.)*.20*ao;}`;function xi(n,e={value:new ce}){return t=>{let i=as({vertexColors:!0,roughness:.82},{fur:1,u:{...Tr,uJ:e},vh:`attribute float fl,ao;varying float vH,vAo;varying vec3 vBP,vNo,vTv;uniform float uWind,uSh;uniform vec4 uB;uniform vec2 uE,uJ;
#define EAR ${n}.
`,fh:"varying float vH,vAo;varying vec3 vBP,vNo,vTv;uniform sampler2D uFT;float fTone=.5;",v:r3+"{vAo=ao;vNo=objectNormal;vec3 fd=EAR>2.5?vec3(0.,.6,1.):EAR>1.5?vec3(0.,-1.,.12):mix(vec3(0.,-.30,1.),vec3(0.,1.,.25),EAR>.5?smoothstep(.10,.16,position.y):0.);vTv=normalMatrix*normalize(fd-objectNormal*dot(fd,objectNormal)+1e-4);}",f:`{vec3 an=pow(abs(normalize(vNo)),vec3(4.));an/=an.x+an.y+an.z;vec3 q=vBP*${n==1?"3.6":"2.9"};vec2 sw=vec2(ns2(vBP.zy*9.),ns2(vBP.xz*9.+5.))*.10;
float mb=smoothstep(3.8,5.5,distance(vWP,cameraPosition))*.9;vec4 t=texture2D(uFT,${n==2?"vec2(q.z,-q.y)":"vec2(q.y+q.z*.30,q.z)"}+sw,mb)*an.x+texture2D(uFT,${n==2?"vec2(q.x,-q.y)":"vec2(q.x,q.z)"}+sw+.37,mb)*an.y+texture2D(uFT,vec2(q.x+.21,-q.y)+sw,mb)*an.z;
float R_=t.r;fTone=t.g;float cl=ns2(vBP.zy*vec2(16.,30.)+vBP.x*20.)*.6+ns2(vBP.xz*vec2(36.,15.))*.4;
${t?"float th_=vH*.80+.06;diffuseColor.a=smoothstep(th_-.05,th_+.24,R_)*(1.-vH*.35);if(diffuseColor.a<.02)discard;":""}
float dk=mix(.60+.40*R_,.80+.30*vH,${t?".6":".0"});vec3 c0=diffuseColor.rgb;float wt=smoothstep(.25,.6,c0.b/max(c0.r,.01));
diffuseColor.rgb=c0*dk*mix(.74+.52*fTone,.90+.17*fTone,wt)*(.86+.28*cl);
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.56,.44,.36),(1.-wt)*smoothstep(.70,.95,fTone)*.55);}`,le:a3,lamp:1.45});return t&&(i.transparent=!0,i.depthWrite=!1),i}}var If=Ct&&!yc?10:14;Tr.uSh.value=If;var c3=[xi(0)(),xi(1)(),xi(2)()],l3=[xi(0)(1),xi(1)(1)],f3=(n,e,t,i,s,r,o)=>{let a=0,c=0;for(let[l,f]of[[.022,1],[.05,.8],[.095,.6]])a+=f*$e(n(e+s*l,t+r*l,i+o*l)/l),c+=f;return $e(a/c)};function Qo(n,e,t,i,s=c3[t],r=l3[t]){let o=n.attributes.position,a=n.attributes.normal,c=[],l=[],f=[],h=new at;for(let p=0;p<o.count;p++){let m=[o.getX(p),o.getY(p),o.getZ(p),a.getX(p),a.getY(p),a.getZ(p)],x=e(...m,h);c.push(h.r,h.g,h.b),l.push(x),f.push(f3(i,...m)*(t==0?Te(.45,1,we(.27,.42,m[1])):t==2?Te(1,.6,we(-.02,.07,m[1])):Te(.55,1,we(-.08,-.01,m[1]))))}n.setAttribute("color",new Qe(c,3)),n.setAttribute("fl",new Qe(l,1)),n.setAttribute("ao",new Qe(f,1));let u=new ln,d=new ke(n,s),g=new Oa(n,r,If),v=new re;d.castShadow=d.receiveShadow=!0;for(let p=0;p<If;p++)g.setMatrixAt(p,v);return g.frustumCulled=!1,g.receiveShadow=!0,g.renderOrder=3,u.add(d,g),u}var up=window.NEWT_COAT?["#2c2624","#141110","#b0713f"]:["#bb743a","#81441c","#e4b684"],Ka=Pn(up[0]),ja=Pn(up[1]),Qa=Pn(up[2]),ec=Pn("#f3ece1"),u3=Pn("#b98084"),lf=(n,e,t)=>.5*F(n*31+t*17)*F(e*37-n*11)+.3*F(t*53+e*29)+.2*F(n*83-e*61+t*47),En=new ln,Hn=new ln,Ft=new ln,jt=new ln,g1=[];{let n=(M,b,C)=>{let N=le(M),U=_n(M,b,C,[0,.435,-.225],[.15,.182,.2]);return U=hn(U,_n(M,b,C,[0,.462,.04],[.146,.134,.3]),.09),U=hn(U,_n(M,b,C,[0,.465,.235],[.152,.142,.165]),.08),U=hn(U,_n(N,b,C,[.092,.385,.265],[.078,.142,.112]),.05),U=hn(U,_n(N,b,C,[.062,.43,.335],[.082,.105,.088]),.035),U=hn(U,ps(M,b,C,[0,.478,-.265],[0,.63,-.395],.153,.124),.085),U=hn(U,_n(M,b,C,[0,.41,-.365],[.108,.152,.085]),.065),U=hn(U,_n(M,b,C,[0,.553,.355],[.04,.036,.045]),.04),U=hn(U,_n(N,b,C,[.105,.37,-.255],[.058,.135,.092]),.045),U},e=Hs(n,[-.24,.18,-.54],[.24,.8,.5],Ct&&!yc?.0155:.0135);Ft.add(Qo(e,(M,b,C,N,U,O,X)=>{let W=le(M),V=.015*lf(M,b,C),te=we(.355,.305,b+V);te=Me(te,we(-.25,-.33,C+V+(b-.45)*.45)*we(.128,.078,W*.9+V));let Z=Te(.013,.062,we(.515,.595,b)),de=-.262+(.6-b)*.42;te=Me(te,we(Z+.012,Z-.006,le(C-de+V*.8)));let Se=we(.46,.59,b+V*.7);return X.copy(Ka).lerp(ja,Se*.7*we(-.24,-.12,C)+.3*we(-.3,-.24,C)*0),X.lerp(Qa,.55*we(.42,.35,b+V)+.55*we(.3,.4,C)*we(.5,.42,b+V)*we(.1,.04,W)+.35*we(-.28,-.36,C)*we(.6,.48,b)),X.lerp(ec,te),.023+.012*we(.22,.35,C)*we(.57,.44,b)+.024*we(-.22,-.34,C)*we(.68,.54,b)-(b<.33?.002:0)},0,n));{let M=[[0,0,-.03],[0,.055,.075],[0,.12,.15],[0,.165,.235],[0,.178,.3]],b=[.033,.036,.043,.041,.022],C=(X,W,V)=>{let te=9;for(let Z=0;Z<4;Z++)te=hn(te,ps(X,W,V,M[Z],M[Z+1],b[Z],b[Z+1]),.02);return te},N={value:new ce},U=Qo(Hs(C,[-.07,-.06,-.08],[.07,.24,.35],.0115),(X,W,V,te,Z,de,Se)=>{let Ve=.02*lf(X,W,V);return Se.copy(Ka).lerp(ja,.55*we(-.2,.6,Z)),Se.lerp(Qa,.5*we(0,-.7,Z)),Se.lerp(ec,we(.235,.275,V+Ve)+.35*we(-.3,-.9,Z)*we(.08,.16,V)),.024+.03*we(.02,.14,V)},3,C,xi(3,N)(),xi(3,N)(1)),O=new ln;O.add(U),O.position.set(0,.553,.365),Ft.add(O),Ft.userData.tail=O,O.uJ=N.value}let t=.172,i=(M,b,C)=>{let N=le(M)-.084,U=b-.08,O=xe(.6),X=F(.6);return[N*O-U*X,N*X+U*O,C-.022]},s=M=>.061*pn(Me(0,1-pn(M,2.7)),.56)*(1-.06*M),r=(M,b,C)=>{let N=le(M),U=_n(M,b,C,[0,.04,.012],[.12,.089,.106]);return U=hn(U,_n(N,b,C,[.066,.002,.004],[.056,.062,.078]),.045),U=hn(U,ps(N,b,C,[.04,-.004,-.055],[.015,-.012,-.185],.047,.033),.045),U=hn(U,ps(M,b,C,[0,.016,-.075],[0,.004,-.212],.044,.032),.03),U=hn(U,_n(N,b,C,[.0195,-.021,-.2],[.0255,.0245,.04]),.014),U=hn(U,ps(M,b,C,[0,-.052,-.02],[0,-.0935,-.15],.04,.0185),.01),U=hn(U,_n(M,b,C,[0,-.092,-.148],[.0235,.0155,.026]),.012),U=hn(U,_n(M,b,C,[0,-.04,.03],[.078,.052,.08]),.04),hn(U,_n(N,b,C,[.042,.082,-.066],[.026,.014,.022]),.03)},o=.0465,a=.047,c=-.3;for(;c<0&&r(o,a,c)>0;)c+=8e-4;let l=.71,f=c+.0255*l*.9,h=(M,b,C)=>{let N=le(M),U=Me(r(M,b,C),-_n(N,b,C,[o+8e-4,a-8e-4,f-.012],[.0176,.0126,.022])),[O,X,W]=i(M,b,C),V=$e(X/t),te=s(V),Z=W+.9*O*O*5-.01,de=le(O)-te,Se=le(Z)-Te(.021,.0055,pn(V,.7)),Ve=Me(bt(Me(de,Se),0)+Math.hypot(Me(de,0),Me(Se,0))-.0065,-X-.03,X-t+.0015);return hn(U,Ve,.03)},u=Hs(h,[-.25,-.115,-.285],[.25,.3,.17],Ct&&!yc?.0084:.0072),d=M=>Te(-.044,-.066,$e((-.055-M)/.11));jt.add(Qo(u,(M,b,C,N,U,O,X)=>{let W=le(M),V=.005*lf(M*2.2,b*2.2,C*2.2),[te,Z,de]=i(M,b,C),Se=Z/t,Ve=Z>.03&&b>.095,Re=we(.0155,.005,W+V*.6-.03*we(.045,.01,b)*we(-.08,-.13,C))*we(.02,-.03,C)*we(-.02,0,b);Re=Me(Re,we(-.15,-.185,C+V*1.4)),Re=Me(Re,.9*we(-.045,-.075,b+V)*we(.03,-.03,C)),X.copy(Ka).lerp(ja,.3*we(.07,.13,b+V)+.2*we(.06,.1,W)*we(.02,.07,b)),X.lerp(Qa,.75*we(-.085,-.135,C+V)*we(.055,.03,b)+.55*we(.022,-.03,b+V)*we(-.02,-.09,C)+.45*we(.024,0,le(b-.078)+le(W-.044)*.8)*we(-.04,-.07,C)+.35*we(-.01,-.05,b)*we(.05,.1,W)),X.lerp(ec,Re);let St=W-o,Mt=b-a,Zt=Math.hypot(St,Mt*1.25),B=Math.hypot(St,Mt,C-f);if(C<-.03&&(X.lerp(ja,.3*we(.04,.026,Zt)*(1-Re*.7)),X.lerp(Pn("#1a0d07"),we(.0236,.0198,B))),Ve&&(X.copy(Ka).lerp(ja,.55+.4*we(.5,1,Se)),O<-.2)){let gt=le(te)/(s($e(Se))+.004),tn=we(.028,.064,Z),Dn=we(.92,.62,gt)*we(.97,.8,Se)*tn;X.lerp(Qa,.45*Dn),X.lerp(u3,.62*we(.65,.25,gt)*we(.85,.5,Se)*tn),X.multiplyScalar(Te(1,.5,we(.55,.1,gt)*we(.62,.1,Se)*tn))}let Be=Math.hypot(M,b-.012,C+.246),ie=d(C),fe=we(.12,.45,b>ie?-U:U)*we(-.058,-.084,C)*we(.034,.022,le(b-ie)),Ge=we(-.05,-.08,C)*we(.0062,.003,le(le(b-ie)-.0125))*0,ze=Ve?O<-.2&&le(te)<s($e(Se))*.6?.012:.0085:.0105+.016*we(.06,.1,W)*we(.04,-.03,b);return C<-.09&&(ze=Te(.0105,.0048,we(-.09,-.13,C))),C<-.03&&(ze*=we(.021,.042,Zt)),ze*=we(.026,.042,Be),fe>0&&(X.lerp(Pn("#1c0e0e"),fe*.96),ze*=1-.95*fe),Me(ze,4e-4)},1,h));let g=(M,b,C)=>new Ti({color:M,roughness:b,...C}),v=(M,b,C,N,U,O=1,X=1,W=1,V=jt)=>{let te=new ke(new Bn(M,28,20),b);return te.position.set(C,N,U),te.scale.set(O,X,W),V.add(te),te},p=new Bn(.0255,64,48);{let M=p.attributes.position,b=[],C=Pn("#43200d"),N=Pn("#160803"),U=Pn("#74401b"),O=new at;for(let X=0;X<M.count;X++){let W=M.getX(X),V=M.getY(X),te=M.getZ(X),Z=Math.acos($e(-te/.0255,-1,1)),de=Math.atan2(V,W),Se=.5+.5*F(de*23+F(de*7)*2);if(Z<.5)O.set("#030202");else if(Z<.98){let Ve=(Z-.5)/.48;O.copy(C).lerp(U,Se*.55*(1-Ve)+.25*we(.2,-.8,V/.0255)).lerp(N,we(.45,1,Ve)*.9+we(.12,0,Ve)*.6)}else Z<1.1?O.set("#080403"):O.set("#3a2a22").lerp(Pn("#a8988a"),we(1.12,1.35,Z)*.7);b.push(O.r,O.g,O.b)}p.setAttribute("color",new Qe(b,3))}let m=new Gl({vertexColors:!0,roughness:.25,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.3}),x=g("#1d110c",.45),_=g("#b9793f",.9),y=new ds({color:"#fff",transparent:!0,opacity:.9});jt.userData.lid=[];for(let M of[-1,1]){let b=new ln;b.position.set(M*o,a,f),b.rotation.set(-.02,-M*.34,0),b.scale.setScalar(l),jt.add(b);let C=new ke(p,m);b.add(C),v(.0034,y,-.0065,.0085,-.0236,1,1,.4,b);let N=(O,X,W,V,te)=>{let Z=new ke(new Bn(O,36,12,0,q*2,0,W),X);return Z.rotation.set(V,0,te),b.add(Z),Z};N(.027,x,1.2,-.05,-M*.2),N(.0268,x,.98,q+.1,-M*.14);let U=N(.0278,_,1.95,-.35,0);U.visible=!1,jt.userData.lid.push(U)}{let M=new Bn(.0013,6,5),b=g("#6b4a3a",.8),C=[];for(let U=0;U<13;U++){let O=-.006-U%4*.0075-.002*F(U*7),X=-.166-Le(U/4)*.0125-.003*F(U*5);for(let W of[-1,1]){let V=.07;for(;V>0&&r(V,O,X)>-6e-4;)V-=6e-4;V>.004&&C.push([W*(V+.0016),O,X])}}let N=new Oa(M,b,C.length);C.forEach((U,O)=>N.setMatrixAt(O,new re().makeTranslation(...U))),N.userData.fix=1,jt.add(N)}let S=Hs((M,b,C)=>{let N=le(M),U=_n(M,b,C,[0,.004,0],[.0285,.0195,.019]);return U=hn(U,_n(M,b,C,[0,-.011,-.002],[.015,.012,.014]),.01),U=Me(U,-_n(N,b,C,[.0125,-5e-4,-.0185],[.0068,.0058,.0085])),U=Me(U,-ps(N,b,C,[.017,-.003,-.0155],[.026,-.007,-.005],.0032,.0022)),Me(U,-ps(M,b,C,[0,-.002,-.0205],[0,-.024,-.0145],.0017,.0015))},[-.034,-.028,-.025],[.034,.028,.024],.0017),R=g("#171212",.34);{let M=S.attributes.position,b=S.attributes.normal;for(let C=0;C<M.count;C++){let N=M.getX(C)*900,U=M.getY(C)*900,O=M.getZ(C)*900,X=.1;b.setXYZ(C,b.getX(C)+X*F(N+F(U)),b.getY(C)+X*F(U+F(O)),b.getZ(C)+X*F(O+F(N)))}b.needsUpdate=!0}let I=new ke(S,R);I.position.set(0,.011,-.2475),I.scale.setScalar(1.12),jt.add(I),v(.03,g("#2a0a0e",.6),0,-.055,-.085,.75,.42,1.5);let T=(M,b,C)=>{let N=$e(-C/.09),U=-N*N*.055,O=.0225*(1.02-.12*N)*ui(Me(.02,1-pn(Me(0,(N-.55)/.47),2.4))),X=le(M)-O+.005,W=le(b-U+.1*le(M)*0-.0012*0)-.0022,V=Me(C-.004,-C-.092),te=bt(Me(X,W),0)+Math.hypot(Me(X,0),Me(W,0))-.005;return Me(te,V)-8e-4*we(.002,.008,le(M))},w=new ke(Hs(T,[-.032,-.075,-.1],[.032,.014,.012],.0026),g("#e07084",.32));w.position.set(0,-.066,-.098),w.scale.set(.94,.62,1.02),jt.add(w),jt.userData.t=w;let L=new ln,Y=g("#c4202e",.95),k=[[0,.052],[.05,.05],[.095,.036],[.118,.014],[.112,-.004],[.085,-.012],[.08,-.02]].reverse().map(M=>new ce(...M));L.add(new ke(new Wi(new Xo(k).getPoints(24),40),Y));let $=new ke(new qi(.006,.018,4,8),Y);$.position.y=.06,L.add($),Y.side=oi,L.position.set(0,.128,-.012),L.rotation.set(-.2,0,-.13),L.scale.setScalar(.86),jt.add(L);let ne=new ln,J=g("#0c1016",.05,{metalness:.4}),ue=g("#ffcf3a",.3);for(let M of[-1,1]){let b=new ke(new ut(.038,.038,.01,28),J);b.rotation.x=q/2,b.position.x=M*.046;let C=new ke(new Jt(.039,.006,10,32),ue);C.position.x=M*.046,ne.add(b,C)}let K=new ke(new qi(.005,.012,4,8),ue);K.rotation.z=q/2,ne.add(K),ne.position.set(0,.108,-.082),ne.rotation.x=.75,jt.add(ne);let _e=new ln;{let M=new ke(new Jt(.128,.013,10,40),g("#fffaf2",.9));M.scale.set(1,1,2.2),M.rotation.x=q/2-.12,_e.add(M);let b=new ke(new ut(.02,.02,.006,24),g("#e2202c",.7));b.rotation.x=q/2,b.position.set(0,.016,-.1375),_e.add(b);for(let C of[-1,1]){let N=new ke(new wi(.026,.09,.006),g("#fffaf2",.9));N.position.set(C*.022,-.035,.138),N.rotation.z=C*.45,_e.add(N)}}_e.position.set(0,.09,.016),_e.scale.set(.925,.72,.9),jt.add(_e);let Ce=new ln;{let M=g("#1f3f8f",.85),b=new ke(new Bn(.1,28,14,0,q*2,0,q/2),M);b.scale.set(.94,.78,1);let C=new ke(new ut(.088,.088,.009,28,1,!1,q/2,q),g("#d8332f",.7));C.scale.set(1,1,1.25),C.position.set(0,.006,-.055),C.rotation.x=.12;let N=new ke(new Bn(.011,10,8),g("#d8332f",.7));N.position.y=.079;let U=new ke(new Yo(.024,24),g("#fff",.8));U.position.set(0,.036,-.0965),U.rotation.set(-.35,q,0),Ce.add(b,C,N,U)}Ce.position.set(0,.103,-.004),Ce.rotation.x=-.08,jt.add(Ce);let Ne=new ln;{let M=g("#efcf85",.95),b=new ke(new ut(.066,.076,.06,28),M);b.position.y=.032;let C=new ke(new ut(.128,.132,.009,36),M),N=new ke(new ut(.0745,.0775,.02,28),g("#2f6ea5",.7));N.position.y=.016,Ne.add(b,C,N)}Ne.position.set(0,.127,-.008),Ne.rotation.set(-.1,0,.1),Ne.scale.setScalar(.84),jt.add(Ne);let it=new ln;{let M=(W,V,te)=>{let Z=9,de=[[0,0,0,.098],[.004,.045,.012,.08],[.022,.09,.034,.054],[.056,.112,.062,.032],[.094,.098,.084,.018]];for(let Se=0;Se<4;Se++){let Ve=de[Se],Re=de[Se+1];Z=hn(Z,ps(W,V,te,Ve,Re,Ve[3],Re[3]),.02)}return Me(Z,-V+0)},b=new ke(Hs(M,[-.12,-.02,-.12],[.13,.17,.14],.0088),g("#c3161f",.92)),C=(W,V,te)=>Math.hypot(Math.hypot(W,te)-.095,V*1.05)-.019,N=(W,V,te)=>Math.hypot(W,V,te)-.026,U=(W,V,te,Z,de,Se,Ve)=>(Ve.copy(ec),.016),O=Qo(Hs(C,[-.13,-.03,-.13],[.13,.03,.13],.0098),U,3,(W,V,te)=>C(W,V,te),xi(3)(),xi(3)(1)),X=Qo(Hs(N,[-.04,-.04,-.04],[.04,.04,.04],.009),U,3,N,xi(3)(),xi(3)(1));X.position.set(.104,.088,.088),it.add(b,O,X)}it.position.set(0,.108,-.004),it.rotation.set(-.14,0,-.06),it.scale.set(.98,1,.98),jt.add(it);let wt=(M,b,C,N,U=0,O=0,X=1)=>{let W=new De;M(W);let V=new ln;return V.add(new ke(W.done(),Qt)),V.position.set(b,C,N),V.rotation.set(U,0,O),V.scale.setScalar(X),jt.add(V),V},oe=wt(M=>{let b=["#ff7fa8","#ffd24a","#ffffff","#b58cff","#ff8a5a"];for(let C=0;C<11;C++){let N=C/11*q*2+q/2,U=xe(N)*.105,O=F(N)*.122,X=bn(xe(N)*.62,.7,F(N)*.62).normalize(),W=bn(-F(N),0,xe(N)),V=W.clone().cross(X);M.sph(U*.97,-.006,O*.97,.016,"#4f8a3d",0,.8,1.5,.6,1.5,6);for(let te=0;te<5;te++){let Z=te/5*q*2+C,de=W.clone().multiplyScalar(xe(Z)*.0165).addScaledVector(V,F(Z)*.0165).addScaledVector(X,.012);M.sph(U+de.x,de.y,O+de.z,.0125,b[C%5],0,.7,1,.8,1,6)}M.sph(U+X.x*.018,X.y*.018,O+X.z*.018,.0088,b[C%5]=="#ffd24a"?"#a8522a":"#ffc22e",0,.6,1,1,1,6)}},0,.1,.012,-.1),ye=wt(M=>{((U,O)=>{let X=new Wi(U.map(V=>new ce(...V)),44),W=X.attributes.position;for(let V=0;V<W.count;V++){let te=W.getX(V),Z=W.getY(V),de=W.getZ(V),Se=$e((Math.hypot(te,de)-.09)/.1),Ve=Z+Se*Se*.085*pn(le(te)/Me(.001,Math.hypot(te,de)),2)-Se*Se*.02*pn(le(de)/Me(.001,Math.hypot(te,de)),2),Re=te;if(Z>.05){let St=we(.05,.11,Z);Re=te*(1-.24*St*we(.02,-.09,de)),Ve-=.03*St*Kn(-te*te/9e-4)}W.setXYZ(V,Re,Ve,de*1.08)}X.computeVertexNormals(),M.geo(X,O,0,.85)})([[.076,.004],[.1,-.002],[.14,0],[.182,.004],[.186,.01],[.18,.013],[.14,.01],[.1,.009],[.082,.012],[.079,.05],[.073,.09],[.06,.112],[.036,.121],[.001,.123]],"#8a5228");let N=new ut(.0805,.0845,.02,40,1,!0);N.scale(1,1,1.08),M.geo(N,"#3a1d10",0,.5,new re().makeTranslation(0,.022,0)),M.sph(0,.022,-.09,.011,"#ffd24a",0,.15,1,1,.4,10)},0,.119,-.004,-.1,.05,.92),ve=wt(M=>{let b=[[.079,0],[.15,-.004],[.168,0],[.15,.008],[.084,.012],[.066,.07],[.046,.14],[.024,.21],[.001,.262]].map(X=>new ce(...X)),C=new Wi(b,40),N=C.attributes.position,U=(X,W,V)=>{let te=we(.07,.26,W);return[X+te*te*.045,W-te*te*.018,V+te*.04]};for(let X=0;X<N.count;X++)N.setXYZ(X,...U(N.getX(X),N.getY(X),N.getZ(X)));C.computeVertexNormals(),M.geo(C,"#3b2a8c",0,.75);for(let X=0;X<17;X++){let W=.03+.19*(X*.618%1),V=X*2.4,te=Te(.0815,.02,(W-.012)/.2),Z=U(xe(V)*te,W,F(V)*te);M.sph(...Z,.0055+.004*(X*.37%1),"#ffd75a",1.5,.4,1,1,1,6)}let O=new ut(.08,.0855,.017,36,1,!0);M.geo(O,"#ffc64a",0,.3,new re().makeTranslation(0,.021,0))},0,.118,-.002,-.1,-.06,.92),he=wt(M=>{let b=new Bn(.112,36,16,0,q*2,0,q*.52);b.scale(.9,.86,1.08),M.geo(b,"#18a79b",0,.14);for(let N of[-1,0,1])for(let U of[-.052,0,.052]){let O=N*.04,X=.112*.86*ui(Me(0,1-pn(O/.1008,2)-pn(U/.121,2)));M.sph(O,X-.0015,U,.0125,"#0e2b2c",0,.8,.62,.32,1.5,8)}let C=new Jt(.1005,.0062,8,40).rotateX(q/2);C.scale(1,1,1.2),M.geo(C,"#fff3dc",0,.4,new re().makeTranslation(0,-.004,0)),M.box(0,.032,-.1165,.034,.018,.006,"#ffc64a",0,.3)},0,.098,-.002,-.06,0,.96),be=wt(M=>{let C=[],N=[];for(let W=0;W<=70;W++){let V=W/70*q*2,te=le(W/70*7%1-.5)*2,Z=.034+.046*pn(te,1.15);for(let[de,Se]of[[.08,0],[.08+.006,Z],[.08-.001,Z],[.08-.007,0]])C.push(xe(V)*de,Se,F(V)*de)}for(let W=0;W<70;W++)for(let V=0;V<3;V++){let te=W*4+V,Z=te+4;N.push(te,te+1,Z,te+1,Z+1,Z)}let O=new Bt;O.setAttribute("position",new Qe(C,3)),O.setIndex(N),O.computeVertexNormals(),M.geo(O,"#ffbe2e",0,.1);let X=new Jt(.08+.001,.0062,8,44).rotateX(q/2);M.geo(X,"#ffd564",0,.1);for(let W=0;W<7;W++){let V=W/7*q*2;M.sph(xe(V)*(.08+.006),.083,F(V)*(.08+.006),.0075,"#fff3c4",0,.1,1,1,1,8);let te=V+q/7;M.sph(xe(te)*(.08+.003),.019,F(te)*(.08+.003),.0085,["#e5213b","#2f7bff","#1fae5b"][W%3],0,.05,1,1,1,8)}},0,.121,-.004,-.1,.07,.95),Ye=wt(M=>{let b=new Wi([[.076,0],[.12,-.003],[.15,.002],[.156,.01],[.15,.015],[.12,.01],[.08,.012],[.078,.045],[.071,.066],[.052,.076],[.001,.079]].map(C=>new ce(...C)),44);b.computeVertexNormals(),M.geo(b,"#1c1c22",0,.75),M.geo(new ut(.0795,.0825,.026,40,1,!0),"#2b2b3a",0,.25,new re().makeTranslation(0,.026,0)),M.box(0,.022,-.0835,.03,.024,.008,"#d9dde2",0,.12);for(let C of[-1,1]){let N=C*.02;M.quad([N-.016,.03,.0835],[N+.016,.03,.0835],[N+.018+C*.012,-.085,.15],[N-.014+C*.012,-.085,.15],"#30303f",0,.3).quad([N+.016,.03,.0825],[N-.016,.03,.0825],[N-.014+C*.012,-.085,.149],[N+.018+C*.012,-.085,.149],"#30303f",0,.3)}},0,.118,-.004,-.1,.06,.96),Ze=wt(M=>{for(let b of[-1,1])for(let C=0;C<13;C++){let N=-q/2+b*(.16+C*.205),U=xe(N)*.104,O=F(N)*.122;for(let X of[-1,1]){let W=new Bn(.024,7,5);W.scale(.36,.2,1),W.rotateX(X*.55),M.geo(W,C%2?"#d9a92e":"#ffcf52",0,.16,new re().makeRotationY(-N+(b>0?q:0)+b*.15).setPosition(U*1.03,X*.012,O*1.03))}}for(let b of[-1,1])M.sph(xe(q/2+b*.1)*.1,-.004,.124,.01,"#c8352a",0,.3,1,1,1,8)},0,.112,.01,.06,0,.98);jt.userData.acc={roma:Ze,bretagne:Ye,paris:L,sf:ne,tokyo:_e,ny:Ce,lisboa:Ne,noel:it,fleurs:oe,cow:ye,mage:ve,casq:he,cour:be},jt.traverse(M=>{M.isMesh&&!M.isInstancedMesh&&(M.castShadow=!0)}),jt.scale.setScalar(1.3),jt.position.set(0,.72,-.47),Ft.add(jt);let mt=new ke(new Jt(.1505,.0095,10,48).scale(1,1,1.9),g("#e8333a",.45));mt.visible=!1,mt.position.set(0,.555,-.355),mt.rotation.x=.86,Ft.add(mt),Ft.userData.cm=mt;let ae=new ke(new ut(.024,.024,.007,22),g("#ffc93c",.25,{metalness:.2}));ae.rotation.x=q/2-.35,ae.position.set(0,.445,-.478),ae.visible=!1,Ft.add(ae),Ft.userData.tag=ae;for(let M=0;M<4;M++){let b=M>1,C={value:new ce},N=(X,W,V)=>{let te=ps(X,W,V,[0,.03,0],[0,-.085,b?.004:0],b?.076:.06,b?.046:.044);te=hn(te,ps(X,W,V,[0,-.085,b?.004:0],[0,-.17,b?.016:.002],.04,.034),.03),b&&(te=hn(te,_n(X,W,V,[0,-.1,.034],[.02,.034,.018]),.025)),te=hn(te,_n(X,W,V,[0,-.188,-.014],[.043,.029,.05]),.022);for(let Z of[-.028,-.0095,.0095,.028])te=hn(te,_n(X,W,V,[Z,-.194,-.058+le(Z)*.42],[.0118,.021,.026]),.005);return te},U=Qo(Hs(N,[-.1,-.235,-.11],[.1,.125,.11],Ct?.0088:.0076),(X,W,V,te,Z,de,Se)=>{let Ve=.012*lf(X,W+M,V);Se.copy(Ka).lerp(Qa,.5*we(.02,-.06,W)),Se.lerp(ec,b?we(-.03,-.085,W+Ve):we(.045,-.03,W+Ve));let Re=bt(...[0,.019].map(St=>le(le(X)-St)));return W<-.165&&V<-.045&&Se.multiplyScalar(Te(.5,1,we(5e-4,.006,Re))),V<-.0775&&W<-.2&&Se.lerp(Pn("#2a2220"),.85),W<-.209&&Se.lerp(Pn("#3a2e2a"),.7),W<-.15?.0055:.013+(b&&V>.03?.008:0)},2,N,xi(2,C)(),xi(2,C)(1)),O=new ln;O.add(U),O.position.set((M%2?1:-1)*(b?.105:.098),.305,b?.275:-.25),O.userData=O.position.clone(),O.uJ=C.value,g1.push(O),Ft.add(O)}let ge=(M,b,C)=>{let N=new ke(M,b);return N.position.y=C,N.castShadow=N.receiveShadow=!0,Hn.add(N),N},D=(M,b,C)=>{let N=[],U=[];for(let V=0;V<=48;V++){let te=-.62+1.24*V/48,Z=Me(0,le(te)-.44)/.18,de=(.168-b)*ui(Me(0,1-Z*Z))+5e-4,Se=Me(0,le(te)-.4);for(let Ve=0;Ve<=8;Ve++){let Re=Ve/8*2-1;N.push(Re*de,M+Se*Se*1.7+Re*Re*.012,te*(1-b*.8))}}for(let V=0;V<48;V++)for(let te=0;te<8;te++){let Z=V*9+te,de=Z+8+1;C?U.push(Z,de,Z+1,Z+1,de,de+1):U.push(Z,Z+1,de,Z+1,de+1,de)}let W=new Bt;{let V=[];for(let te=0;te<=48;te++)for(let Z=0;Z<=8;Z++){let de=(te*9+Z)*3;V.push(N[de]/.336+.5,N[de+2]/1.24+.5)}W.setAttribute("uv",new Qe(V,2))}return W.setAttribute("position",new Qe(N,3)),W.setIndex(U),W.computeVertexNormals(),W},Xe=new Ti({color:"#ff5a3c",roughness:.3}),me=new Ti({color:"#e8b878",roughness:.5});ge(D(.105,0,!1),Xe,0),ge(D(.13,0,!0),me,0);let Oe=new Ti({color:"#2b2a33",roughness:.92});ge(D(.138,.008,!0),Oe,0);{let M=D(.105,0,!0).attributes.position,b=D(.13,0,!0).attributes.position,C=[],N=(X,W)=>{let V=(te,Z)=>C.push(te.getX(Z),te.getY(Z),te.getZ(Z));V(M,X),V(M,W),V(b,W),V(M,X),V(b,W),V(b,X)};for(let X=0;X<48;X++)N((X+1)*9,X*9),N(X*9+8,(X+1)*9+8);let U=new Bt;U.setAttribute("position",new Qe(C,3)),U.computeVertexNormals();let O=me.clone();O.side=oi,ge(U,O,0)}let Ee=new Ti({color:"#cfd4da",metalness:.9,roughness:.25}),st=new Ti({color:"#fff2cf",roughness:.35}),Ue=[];for(let M of[-.36,.36]){let b=ge(new ut(.017,.017,.3,8).rotateZ(q/2),Ee,.055);b.position.z=M;let C=ge(new wi(.08,.05,.1),Ee,.085);C.position.z=M;for(let N of[-1,1]){let U=ge(new ut(.052,.052,.05,18).rotateZ(q/2),st,.052);U.position.set(N*.15,.052,M);let O=new ke(new wi(.053,.03,.03),Ee);U.add(O),Ue.push(U)}}Hn.userData=Ue,Hn.uM={dm:Xe,gm:Oe,wh:st,wd:me},Ft.position.y=.05,En.add(Hn,Ft),En.scale.setScalar(1.5),Pt.add(En)}var so=260,Cc=new Bt,Zd=Array.from({length:so},()=>({l:0,v:bn(0,0,0)})),Jr=new Float32Array(so*3).fill(-9e3),Lf=new Float32Array(so*4);Cc.setAttribute("position",new gn(Jr,3));Cc.setAttribute("kc",new gn(Lf,4));var hp=new Ba(Cc,new Xt({transparent:!0,depthWrite:!1,blending:fr,uniforms:{s:{value:1}},vertexShader:"attribute vec4 kc;varying vec4 k;uniform float s;void main(){k=kc;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=s*(kc.a>1.?.13:.1)/-p.z;}",fragmentShader:"varying vec4 k;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(k.rgb,min(k.a,1.)*smoothstep(.5,.15,d));}"}));hp.frustumCulled=!1;Pt.add(hp);var h3=0;function sn(n,e,t,i,s,r,o=.7,a=6,c=2){let l=zt.set(i).clone();for(let f=0;f<s;f++){let h=h3++%(so-60),u=Zd[h];u.l=u.m=o*se(.6,1.2),u.g=a,u.v.set(se(-1,1)*r,se(.1,1)*r*.7+c*qe(),se(-1,1)*r),Jr.set([n,e,t],h*3),Lf.set([l.r,l.g,l.b,2],h*4)}}var mc={cp:{value:bn(0,0,0)},t:{value:0},s:{value:1},n:ft.uNight};var x1="uniform vec3 cp;uniform float t,s;attribute float r;varying float a;vec3 wp(vec3 p,vec3 v){vec3 b=vec3(26.,15.,34.);vec3 c=cp+vec3(0.,2.5,-13.);return c+mod(p*b+v*t-c,b)-b*.5;}",d3=(()=>{let n=Ct?900:1500,e=[],t=[];for(let r=0;r<n;r++)e.push(Math.random(),Math.random(),Math.random()),t.push(Math.random());let i=new Bt;i.setAttribute("position",new Qe(e,3)),i.setAttribute("r",new Qe(t,1));let s=new Ba(i,new Xt({transparent:!0,depthWrite:!1,uniforms:mc,vertexShader:x1+"void main(){vec3 q=wp(position,vec3(.7+.5*sin(r*40.),-1.5-r*.9,.3));q.x+=sin(t*1.3+r*50.)*.35;q.z+=cos(t*1.1+r*70.)*.3;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;float z=-m.z;gl_PointSize=max(s*(.035+.04*r)/z,1.5);a=smoothstep(.8,2.2,z)*(1.-smoothstep(22.,30.,z))*.9;}",fragmentShader:"varying float a;uniform float n;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.),vec3(.62,.68,.85),n),a*smoothstep(.5,.12,d));}"}));return s.frustumCulled=!1,s.renderOrder=6,s.visible=!1,Pt.add(s),s})(),p3=(()=>{let n=Ct?700:1200,e=[],t=[],i=[];for(let o=0;o<n;o++){let a=[Math.random(),Math.random(),Math.random()],c=Math.random();e.push(...a,...a),t.push(c,c),i.push(0,1)}let s=new Bt;s.setAttribute("position",new Qe(e,3)),s.setAttribute("r",new Qe(t,1)),s.setAttribute("e",new Qe(i,1));let r=new Ul(s,new Xt({transparent:!0,depthWrite:!1,uniforms:mc,vertexShader:"attribute float e;"+x1+"void main(){vec3 q=wp(position,vec3(.8,-15.-r*4.,1.5));q-=vec3(.04,-.55,.06)*e;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;a=smoothstep(.8,2.5,-m.z)*(1.-smoothstep(18.,30.,-m.z))*(.42-.36*e);}",fragmentShader:"varying float a;uniform float n;void main(){gl_FragColor=vec4(mix(vec3(.80,.86,.95),vec3(.55,.62,.8),n),a);}"}));return r.frustumCulled=!1,r.renderOrder=6,r.visible=!1,Pt.add(r),r})();function zm(n){for(let t=0;t<so-60;t++){let i=Zd[t];i.l<=0||(i.l-=n,i.v.y-=i.g*n,Jr[t*3]+=i.v.x*n,Jr[t*3+1]+=i.v.y*n,Jr[t*3+2]+=i.v.z*n,Lf[t*4+3]=Me(0,i.l/i.m)*2,i.l<=0&&(Jr[t*3+1]=-9e3))}let e=1-ft.uNight.value;for(let t=so-60;t<so;t++){let i=Zd[t],s=t*3;(i.s==null||i.s<j-6||i.s>j+60)&&(i.s=j+se(Er?-30:8,60),i.x=se(-9,9),i.y=se(1,9),i.k=Pe(pt.fl)),ei!="beau"&&(i.y=-50),i.y-=n*.55,i.x+=F(ft.uT.value*1.5+t)*n*.8,i.y<.1&&ei=="beau"&&(i.y=9),Jr.set([dt(i.s)+i.x,yt(i.s)+i.y,-i.s],s);let r=zt.set(i.k),o=.35+.9*e;Lf.set([r.r*o,r.g*o,r.b*o,.85],t*4)}Cc.attributes.position.needsUpdate=Cc.attributes.kc.needsUpdate=!0}var xr="#ead9b6",Ji="#d3bf97",ia="#2a2f3a",P=1.055,vr=(n,e,t,i,s,r,o,a=0,c=16)=>n.cyl(e,t,i,s,.02,r,o,a,.6,c),Zr=(n,e,t,i,s=Ji)=>{n.box(0,-8,i,e+3,9,t+3,s),n.box(0,1,i,e+1.6,.5,t+1.6,s)},Jn=(n,e,t,i,s,r,o=0,a=20,c=.12)=>n.geo(new ut(s,s,c,a),r,o,.5,new re().makeRotationX(q/2).setPosition(e,t,i)),en=(n,e,t,i,s,r,o=ia,a=0)=>{n.box(e,t,i,s,r-s/2,.1,o,a,.4),Jn(n,e,t+r-s/2,i,s/2,o,a,18,.1)};function $n(n,e,t,i,s,r,o,a=P,c=0,l=0){let h=u=>{let d=q*u/14;return[l-xe(d)*e,t+F(d)*e*(1+c*F(d))]};for(let u=0;u<14;u++){let[d,g]=h(u),[v,p]=h(u+1);n.quad([d,g,r],[v,p,r],[v,i,r],[d,i,r],o,a),n.quad([v,p,s],[d,g,s],[d,i,s],[v,i,s],o,a),n.quad([d,g,s],[v,p,s],[v,p,r],[d,g,r],o,a)}n.quad([l-e,i,r],[l+e,i,r],[l+e,i,s],[l-e,i,s],o,a)}function m3(n,e,t,i,s,r,o=8){for(let a of[-i/2,i/2])n.beam([e[0],e[1],e[2]+a],[t[0],t[1],t[2]+a],.22,s,r);for(let a=0;a<o;a++){let c=h=>[Te(e[0],t[0],h),Te(e[1],t[1],h)],l=c(a/o),f=c((a+1)/o);n.beam([l[0],l[1],e[2]-i/2],[f[0],f[1],e[2]+i/2],.12,s,r)}}function tc(n,e,t,i,s,r,o,a="#3d5a5c",c="#f3ead8"){for(let f=0;f<3;f++){let h=1-f*.27,u=1-(f+1)*.27,d=t+o*(f/3)**1.35,g=t+o*((f+1)/3)**1.35,v=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let p=0;p<4;p++){let[m,x]=v[p],[_,y]=v[(p+1)%4];n.quad([e+m*s/2*h*1.12,d,i+x*r/2*h*1.12],[e+_*s/2*h*1.12,d,i+y*r/2*h*1.12],[e+_*s/2*u*1.12,g,i+y*r/2*u*1.12],[e+m*s/2*u*1.12,g,i+x*r/2*u*1.12],a,P,.5)}}n.box(e,t-.3,i,s*1.1,.32,r*1.1,c,P);for(let f of[-1,1])for(let h of[-1,1])n.beam([e+f*s*.5,t+.1,i+h*r*.5],[e+f*s*.62,t+.75,i+h*r*.62],.28,a,P)}var v1={paris:[{n:"Arc de Triomphe",span:1,w:30,f(n){for(let e of[-1,1]){n.box(e*11,-6,0,7.4,26,10,xr,P),n.box(e*11,0,0,7.9,1.4,10.5,Ji,P);for(let t of[-5.1,5.1])n.box(e*11,3.2,t,4.4,6.4,.5,"#dcc79c",P),n.sph(e*11,6.4,t*1.04,1.25,"#e6d3a8",P,.8,1,1.9,.5,10),n.box(e*11,12.6,t,4.6,2.4,.35,"#dcc79c",P)}$n(n,7.35,8.2,20,-5,5,xr),n.box(0,18.4,0,29.6,1,10.9,Ji,P),n.box(0,19.4,0,28.6,4.2,10,xr,P),n.box(0,23.6,0,30,.9,11.2,Ji,P);for(let e=0;e<15;e++)for(let t of[-5.1,5.1])Jn(n,-12.6+e*1.8,21.4,t,.55,"#d6c193",P,12);n.box(0,24.5,0,27,1.4,9,xr,P)}},{n:"Notre-Dame",w:32,f(n){Zr(n,24,26,-22),n.box(0,1,-26,14,15,24,Ji,P),n.quad([-7.4,16,-14],[7.4,16,-14],[0,23,-14],[0,23,-14],xr,P);for(let t of[-1,1])n.quad(...t>0?[[7.6,16,-14],[7.6,16,-38],[0,23,-38],[0,23,-14]]:[[-7.6,16,-38],[-7.6,16,-14],[0,23,-14],[0,23,-38]],"#66788a",1.03);vr(n,0,22,-25,1.3,17,"#66788a",1.05,8),n.box(0,1,-13,22,18,4,xr,P);for(let t of[-1,1]){n.box(t*7.6,19,-13,6.8,12,4.6,xr,P),n.box(t*7.6,31,-13,7.4,.8,5.2,Ji,P);for(let i of[-1.4,1.4])en(n,t*7.6+i,20.4,-16+5.35,1.7,8.6);for(let i of[-3.2,3.2])n.box(t*7.6+i,19,-16+5.2,.6,12,.6,Ji,P)}for(let t=0;t<3;t++){let i=(t-1)*7.2;en(n,i,1.5,-16+5.05,4.4,6.4,"#cbb58a",P),en(n,i,1.5,-16+5.12,3.2,5.2,"#5a3524")}n.box(0,8.6,-16+5.1,22.4,1.6,.7,Ji,P);for(let t=0;t<20;t++)n.box(-10.4+t*1.095,8.8,-16+5.5,.45,1.2,.2,"#f4e7c8",P);Jn(n,0,14,-16+5.1,3.1,"#cbb58a",P,28),Jn(n,0,14,-16+5.18,2.7,"#4f6fb8",1.3,28);for(let t=0;t<12;t++){let i=t*q/6;n.beam([0,14,-16+5.3],[xe(i)*2.7,14+F(i)*2.7,-16+5.3],.14,xr,P)}Jn(n,0,14,-16+5.3,.8,"#d8506a",1.35),n.box(0,18.4,-16+5.1,22.4,1,.8,Ji,P)}},{n:"Moulin de Montmartre",w:24,f(n){n.box(0,-7,-11,20,12.5,9,"#a32a2c",1.05),n.box(0,5.4,-11,20.6,.5,9.6,"#f0d9a8",1.2);for(let i=0;i<5;i++)en(n,-7.6+i*3.8,.6,-11+4.6,2.4,3.6,"#ffd58a",1.3);n.cyl(0,5.8,-11,4,2.7,10,"#c22f30",1.07,.6,16);for(let i=0;i<3;i++)en(n,0,6.8+i*3,-11+3.75-i*.4,1.3,2,"#ffdf9a",1.35);n.cyl(0,15.8,-11,3,2.9,.6,"#f0d9a8",1.1,.6,16),vr(n,0,16.4,-11,3.1,3.2,"#7e1f24",1.05);let t=[0,15.6,-11+4.2];n.beam([0,15.6,-11],t,.7,"#5a3a26");for(let i=0;i<4;i++){let s=i*q/2+.5,r=[xe(s),F(s)],o=[-r[1],r[0]],a=(c,l)=>[r[0]*c+o[0]*l,15.6+r[1]*c+o[1]*l,-11+4.3];n.beam(t,a(9.6,0),.3,"#f6e8c8",1.15),n.beam(a(2,1.7),a(9.6,1.7),.18,"#f6e8c8",1.15);for(let c=0;c<8;c++)n.beam(a(2+c*1.08,0),a(2+c*1.08,1.7),.13,"#f6e8c8",1.1);for(let c=0;c<7;c++)n.sph(...a(2.6+c*1.15,0),.2,"#ffdf90",1.9,.4,1,1,1,6)}}},{n:"Sacr\xE9-C\u0153ur",w:32,f(n){let t="#f6f1e6",i="#e2dbcb";n.box(0,-8,-15,25,10,20,i,P);for(let s=0;s<8;s++)n.box(0,-4+s*.75,-1-s*.9,14,.8,1,i,P);n.box(0,2,-18,19,11,14,t,P),n.box(0,2,-10,12,9,4,t,P);for(let s=0;s<3;s++)en(n,-3.7+s*3.7,2.4,-18+10.05,2.4,6);for(let s of[-1,1])n.box(s*4.6,11,-18+8.6,1.4,2,2.6,"#6f9a86",P),en(n,s*7.6,4,-18+7.06,1.6,5);n.cyl(0,13,-18,5.2,5,6,t,P,.6,24);for(let s=0;s<16;s++){let r=s*q/8;n.cyl(xe(r)*5.1,13.4,-18+F(r)*5.1,.28,.28,5,i,P,.6,6)}n.cyl(0,19,-18,5.5,5.5,.6,i,P,.6,24),n.sph(0,19.6,-18,4.9,t,P,.5,1,1.75,1,24),n.cyl(0,27.6,-18,1.1,1,2.4,t,P,.6,12),n.sph(0,30,-18,1.1,t,P,.5,1,1.5,1,12);for(let s of[-1,1])for(let r of[-1,1])n.cyl(s*7,13,-18+r*4.6,2.1,2,3.4,t,P,.6,16),n.sph(s*7,16.4,-18+r*4.6,2.05,t,P,.5,1,1.8,1,16),n.cyl(s*7,19.8,-18+r*4.6,.35,.3,1.3,i,P,.6,8)}},{n:"Ob\xE9lisque de la Concorde",w:22,f(n){n.box(0,-7,-9,9,8,9,Ji,P),n.box(0,1,-9,4.6,2.6,4.6,"#c9a58a",P),n.box(0,3.6,-9,3.4,1.6,3.4,"#b98f74",P),n.geo(new ut(1.05,1.75,19,4),"#cf9d78",1.07,.6,new re().makeRotationY(q/4).setPosition(0,14.7,-9)),n.geo(new Zn(1.06,2.2,4),"#ffcf52",1.35,.2,new re().makeRotationY(q/4).setPosition(0,25.3,-9));for(let t=0;t<9;t++)for(let i of[-.35,.35])n.box(i,6+t*1.9,-9+1.32-t*.062,.28,1.1,.08,"#8d5f45");for(let t of[-1,1])n.cyl(t*8.4,-4,-8,2.9,2.9,5,Ji,P,.6,20),n.cyl(t*8.4,.95,-8,2.6,2.6,.1,"#7fc4dc",1.25,.1,20),n.cyl(t*8.4,1,-8,.35,.3,2.4,"#2f5a4a",P),n.cyl(t*8.4,3.2,-8,.5,1.7,.5,"#2f5a4a",P,.4,16),vr(n,t*8.4,3.6,-8,.35,2.6,"#dff2fa",1.3)}},{n:"M\xE9tro a\xE9rien",span:1,w:16,f(n){let e="#5f7f6d";for(let t of[-1,1])for(let i of[8.2,20])n.cyl(t*i,-6,0,.9,.7,13.2,"#cfc2a4",P,.6,12),n.box(t*i,6.6,0,2,.8,6,"#cfc2a4",P);n.box(0,7.4,0,64,.6,7,"#48584f",P);for(let t of[-3.5,3.5]){n.box(0,7.2,t,64,.35,.4,e,P),n.box(0,9.2,t,64,.3,.3,e,P);for(let i=0;i<26;i++)n.beam([-32+i*2.46,7.5,t],[-30.77+i*2.46,9.2,t],.16,e,P),n.beam([-30.77+i*2.46,9.2,t],[-29.54+i*2.46,7.5,t],.16,e,P)}for(let t=-1;t<2;t++){n.box(t*13.6,8.2,0,13,3.2,3,"#e9efe9",P,.3),n.box(t*13.6,8.2,0,13.05,.9,3.05,"#2f9a83",1.08,.3);for(let i=0;i<6;i++)for(let s of[-1.53,1.53])n.box(t*13.6-5.2+i*2.08,9.5,s,1.5,1.2,.04,"#ffe9b0",1.35,.1)}}}],tokyo:[{n:"Grand torii",span:1,w:16,f(n){let e="#e0402a";for(let i of[-1,1])n.cyl(i*8,-6,0,1.25,1,20,e,1.12,.4,18),n.cyl(i*8,0,0,1.5,1.45,1.4,"#26262c",0,.5,18);n.box(0,10.2,0,20.5,1.1,1,e,1.12),n.box(0,11.2,0,1.6,2.6,.8,"#2b2320",1.02),n.box(0,11.4,.45,1.1,2.2,.1,"#ffcf5a",1.35);let t=10;for(let i=0;i<t;i++){let s=a=>{let c=a/t*2-1;return[c*12.6,13.8+c*c*1.5]},r=s(i),o=s(i+1);n.beam([r[0],r[1],0],[o[0],o[1],0],1.35,e,1.12),n.beam([r[0],r[1]+1,0],[o[0],o[1]+1,0],1.1,"#26262c",1.02)}}},{n:"Pagode \xE0 cinq \xE9tages",w:24,f(n){let t="#c23a2a";Zr(n,13,13,-12,"#b9b2a4");let i=1.5,s=9.4;for(let r=0;r<5;r++){n.box(0,i,-12,s*.78,3.4,s*.78,t,1.08);for(let o=0;o<3;o++)n.box((o-1)*s*.24,i+.6,-12+s*.39+.05,s*.16,2.1,.08,"#ffe0a0",1.35);n.box(0,i,-12,s*.95,.25,s*.95,"#f0e6d2",P);for(let o=0;o<9;o++)n.box(-s*.46+o*s*.115,i+.25,-12+s*.46,.1,.7,.1,t,1.05);tc(n,0,i+3.5,-12,s*1.28,s*1.28,1.9),i+=5,s*=.9}n.cyl(0,i-.3,-12,.22,.12,7,"#d9a83a",1.3);for(let r=0;r<7;r++)n.cyl(0,i+1+r*.7,-12,.75-r*.06,.75-r*.06,.16,"#d9a83a",1.3,.3,12)}},{n:"Porte de la grande lanterne",span:1,w:18,f(n){let e="#c8352a";for(let t of[-1,1]){for(let i of[-3,3])for(let s of[7.6,11.6])n.cyl(t*s,-6,i,.6,.55,15,e,1.1,.4,12);n.box(t*9.6,0,0,3.6,6,5,"#7a2a20",1.05),n.box(t*9.6,.8,2.6,2.6,4,.1,"#ffdc9a",1.25),n.box(t*9.6,.8,-2.6,2.6,4,.1,"#ffdc9a",1.25)}n.box(0,8.6,0,25,1.1,7.2,e,1.1),n.box(0,9.7,0,24,2.6,6,"#efe2c6",1.12);for(let t=0;t<11;t++)for(let i of[-3.05,3.05])n.box(-11+t*2.2,9.7,i,.35,2.6,.12,e,1.1);tc(n,0,12.6,0,25,9.5,4.6,"#4a545c"),n.sph(0,6.75,0,1.75,"#e2331f",1.42,.6,1,1.12,1,20);for(let t=0;t<6;t++){let i=-1.5+t*.6;n.cyl(0,6.75+i,0,ui(Me(.05,1.9*1.9-i*i))*.94,ui(Me(.05,1.9*1.9-i*i))*.94,.07,"#3a1512",0,.6,20)}n.cyl(0,8.5,0,1,1,.35,"#2b2320",0,.5,16),n.cyl(0,4.7,0,.85,.85,.3,"#d9a83a",1.3,.5,16),n.box(0,6.1,1.86,.7,1.5,.1,"#1d1412")}},{n:"Ch\xE2teau d\u2019Edo",w:30,f(n){let t="#f7f3ea";n.geo(new ut(11.5,15.5,13,4),"#9a9488",1.03,.9,new re().makeRotationY(q/4).setPosition(0,-.5,-15));let i=6,s=15,r=12;for(let o=0;o<4;o++){n.box(0,i,-15,s,3.6,r,t,1.07);for(let a=0;a<5;a++)n.box(-s*.36+a*s*.18,i+1.1,-15+r/2+.03,s*.08,1.4,.08,ia);if(tc(n,0,i+3.7,-15,s*1.12,r*1.14,2.2,"#4d6a78"),o<3){n.quad([-s*.2,i+4,-15+r*.62],[s*.2,i+4,-15+r*.62],[0,i+6.6,-15+r*.5],[0,i+6.6,-15+r*.5],t,1.07);for(let a of[-1,1])n.beam([a*s*.24,i+3.9,-15+r*.64],[0,i+6.9,-15+r*.52],.35,"#4d6a78",P)}i+=4.9,s*=.78,r*=.78}for(let o of[-1,1])n.beam([o*1.8,i-.6,-15],[o*2.4,i+1.2,-15],.5,"#ffcf52",1.4)}},{n:"Le grand fr\xE8re de Newt",w:26,sc:1.75,f(n){let t="#a9743c";n.box(0,-7,-7,7,10.5,7,"#8d8f94",P),n.box(0,3.5,-7,7.6,.5,7.6,"#b9bbc0",P);let s=4;n.sph(0,s+2.6,-8,1.9,t,1.09,.35,1,1.35,1.15,20),n.sph(0,s+3.6,-7+.4,1.45,t,1.09,.35,1,1.5,.9,18);for(let r of[-1,1])n.cyl(r*.75,s,-6,.5,.45,3,t,1.09,.35,12),n.sph(r*.75,s+.25,-7+1.35,.55,t,1.09,.35,1,.6,1.3,12),n.sph(r*1.35,s+.9,-8,1.05,t,1.09,.35,1,1,1.4,14),vr(n,r*.8,s+7.2,-7+.4,.55,1.5,t,1.09,10),n.sph(r*.55,s+6.6,-7+1.62,.17,"#1c120a");n.sph(0,s+6.3,-7+.5,1.45,t,1.09,.35,1.05,.95,1,20),n.sph(0,s+5.95,-7+1.8,.72,t,1.09,.35,1,.85,1.25,14),n.sph(0,s+6.25,-7+2.6,.24,"#1c120a"),n.geo(new Jt(1.35,.2,8,24),"#d9382c",1.15,.5,new re().makeRotationX(q/2).setPosition(0,s+5,-7+.4)),n.box(0,1.2,-7+3.55,4,1.2,.1,"#ffcf6a",1.25)}},{n:"Grande roue d\u2019Odaiba",w:32,f(n){for(let r of[-1,1])for(let o of[-7,7])n.beam([o,-6,-13+r*2.4],[0,18,-13+r*1],.7,"#f2f4f6",1.12);n.cyl(0,0,-13,.1,.1,.1,"#fff");for(let r of[-1,1])n.geo(new Jt(14,.28,6,48),"#ff5fa8",1.75,.4,new re().makeTranslation(0,18,-13+r)),n.geo(new Jt(14*.7,.16,6,40),"#4fd0ff",1.7,.4,new re().makeTranslation(0,18,-13+r));let s=["#ff5a4a","#ffc83a","#5fd08a","#4fb0ff","#c67aff"];for(let r=0;r<20;r++){let o=r*q/10,a=xe(o)*14,c=18+F(o)*14;n.beam([0,18,-13],[a,c,-13],.14,"#eaf4ff",1.3),n.box(a,c-1.9,-13,1.7,1.7,2.4,s[r%5],1.25,.3),n.box(a,c-1.3,-13+1.22,1.3,.8,.05,"#fff4c8",1.45)}Jn(n,0,18,-13+1.3,1.5,"#ffe27a",1.8,24,.4)}}],ny:[{n:"Pont de Brooklyn",span:1,w:18,f(n){let e="#b99b78",t="#cbb08c";for(let i of[-1,1]){n.box(i*10.4,-7,0,6.2,33,7,e,P),n.box(i*10.4,0,0,7,2.4,7.8,t,P);for(let s of[-3.6,3.6])for(let r of[7.9,12.9])n.box(i*r,2.4,s,1,23,.7,t,P)}$n(n,7.35,11,26,-3.5,3.5,e,P,.35),n.box(0,25.6,0,28.4,1.2,8.6,t,P),n.box(0,26.8,0,27,1.6,7.4,e,P);for(let i of[-1,1])for(let s of[-9,9]){let r=null;for(let o=0;o<=9;o++){let a=o/9,c=[s,27-a*(2-a)*17,i*(3+a*30)];r&&n.beam(r,c,.3,"#4a4038",P),r=c,o>0&&n.beam(c,[s,7.8,c[2]],.09,"#6a5a4c")}}}},{n:"Statue de la Libert\xE9",w:26,f(n){let t="#7fbfa8";n.geo(new ut(9,10.5,9,8),"#c7b08c",P,.8,new re().makeTranslation(0,-3.5,-12)),n.box(0,1,-12,8,2,8,"#d8c3a0",P),n.box(0,3,-12,6,7,6,"#cdb690",P);for(let r of[-2,0,2])n.box(r,4,-12+3.05,1,4,.1,ia);n.box(0,10,-12,6.8,.8,6.8,"#d8c3a0",P);let s=10.8;n.cyl(0,s,-12,2.5,1.45,9,t,1.1,.6,14);for(let r=0;r<14;r++){let o=r*q/7;n.beam([xe(o)*2.5,s,-12+F(o)*2.5],[xe(o+.25)*1.5,s+8.6,-12+F(o+.25)*1.5],.34,"#6fae98",1.1)}n.sph(0,s+9.3,-12,1.6,t,1.1,.6,1.05,1,.85,14),n.beam([-1.3,s+7.6,-12+1.2],[1.6,s+1.4,-12+2.3],.8,"#93cdb8",1.1),n.cyl(0,s+10.4,-12,.55,.5,1,t,1.1,.6,10),n.sph(0,s+12.1,-12,1,t,1.1,.6,.9,1.12,.95,16),n.cyl(0,s+12.6,-12,1.12,1.12,.4,"#93cdb8",1.1,.6,16);for(let r=0;r<7;r++){let o=q*(r+.5)/7;n.beam([xe(o)*1,s+12.9+F(o)*.3,-12+.1],[xe(o)*2.6,s+13+F(o)*2.2,-12+.1],.17,"#93cdb8",1.1)}n.beam([-1.4,s+9.4,-12],[-3,s+13.6,-12+.3],.9,t,1.1),n.beam([-3,s+13.6,-12+.3],[-3.1,s+17,-12+.3],.6,t,1.1),n.cyl(-3.1,s+17,-12+.3,.4,.8,.9,"#d8b04a",1.3),n.sph(-3.1,s+18.6,-12+.3,.72,"#ffc23a",2.3,.3,1,1.5,1,12),n.beam([1.4,s+9.2,-12],[2.3,s+6,-11],.85,t,1.1),n.box(2.5,s+4.8,-12+1.4,1.2,2.9,.5,"#93cdb8",1.1)}},{n:"Flatiron",w:22,f(n){let e="#d3bd98",t=[[0,-1.2],[9,-20],[-9,-20]],i=33,s=11;n.box(0,-7,-11,18,7.2,20,"#b9a88a");let r=(a,c,l,f,h,u=0,d=0,g=.8)=>{let v=c[0]-a[0],p=c[1]-a[1],m=Math.hypot(v,p),x=-p/m*u,_=v/m*u;n.quad([a[0]+x,l,a[1]+_],[c[0]+x,l,c[1]+_],[c[0]+x,f,c[1]+_],[a[0]+x,f,a[1]+_],h,d,g)},o=[[t[2],t[0]],[t[0],t[1]],[t[1],t[2]]];for(let[a,c]of o){r(a,c,0,i,e,0,P);for(let f of[3.6,7,25,i-1.6])r(a,c,f,f+.6,"#efe0c0",.25,P);let l=9;for(let f=0;f<s;f++)for(let h=0;h<l;h++){let u=d=>[Te(a[0],c[0],d),Te(a[1],c[1],d)];r(u((h+.25)/l),u((h+.75)/l),1+f*2.9,2.9+f*2.9,on,.05,jn(),.1)}}n.tri([t[2][0],i,t[2][1]],[t[0][0],i,t[0][1]],[t[1][0],i,t[1][1]],zt.set("#8d8270"),0,.8),n.cyl(0,0,-1.9,1.1,1.1,i,e,P,.7,12),n.cyl(0,i-1,-1.9,1.6,1.6,1.4,"#efe0c0",P,.7,12)}},{n:"Arche de Washington Square",span:1,w:20,f(n){let e="#f1ece0",t="#d9d2c0";for(let i of[-1,1]){n.box(i*9.7,-6,0,4.8,20,5.4,e,P),n.box(i*9.7,0,0,5.3,1.6,5.9,t,P);for(let s of[-2.8,2.8])n.box(i*9.7,2.4,s,2.4,4.6,.3,t,P),Jn(n,i*9.7,9.6,s,1.1,t,P)}$n(n,7.32,7,16.6,-2.7,2.7,e),n.box(0,14.4,0,25,1,6.6,t,P),n.box(0,15.4,0,24,3,5.4,e,P),n.box(0,18.4,0,25,.8,6.4,t,P);for(let i=0;i<11;i++)for(let s of[-2.8,2.8])Jn(n,-10.5+i*2.1,16.9,s,.5,t,P,10)}},{n:"Lumi\xE8res de Broadway",w:26,f(n){let e=["#ff3f7e","#24b6ff","#ffc12a","#38d98a","#a65bff","#ff6a2a"];for(let t=0;t<3;t++){let i=(t-1)*8.2,s=-7-le(t-1)*1.5,r=[24,33,27][t];n.box(i,-7,s-3,7.6,r+7,8,"#39424f",1.02,.4);let o=2.6;for(let a=0;o<r-4;a++){let c=[5.5,3.6,6.8,4.4][(t+a)%4],l=e[(t*2+a)%6],f=e[(t*2+a+3)%6];n.box(i,o,s+1.2,7.2,c,.3,l,1.34,.3),n.box(i-1.4,o+c*.2,s+1.4,2.4,c*.6,.1,"#fff",1.4,.3),Jn(n,i+2,o+c*.5,s+1.4,bt(1.1,c*.3),f,1.5,18,.1),n.box(i+3.9,o,s,.25,c,2.2,f,1.4,.3),o+=c+.5}n.box(i,0,s+1.2,7.2,2.4,.3,"#ffe6b0",1.4)}for(let t=0;t<9;t++)n.box(0,-3+t*.55,-.4-t*.5,9-t*.2,.6,.6,"#e2392f",1.4)}},{n:"Grande biblioth\xE8que",w:30,f(n){let t="#e8e0ce";Zr(n,26,14,-12,"#cfc6b2");for(let i=0;i<6;i++)n.box(0,-2.5+i*.7,0-i*.8,18,.75,1,"#d9d0bd",P);n.box(0,1,-12,25,11,12,t,P),n.box(0,12,-12,26,1.1,13,"#d6ccb6",P),n.box(0,13.1,-12,17,2.6,10,t,P);for(let i=0;i<6;i++)n.cyl(-7.5+i*3,1.5,-12+6.9,.55,.48,9.4,"#f4eede",P,.6,14),i<5&&en(n,-6+i*3,1.6,-12+6.06,1.9,7.4,"#ffdf9a",1.12);for(let i of[-1,1]){n.box(i*10.8,-3,0,3.4,6,5,"#d6ccb6",P);let s=3,r=0;n.sph(i*10.8,s+.9,r-.2,1,"#efe6d2",P,.6,.85,.9,2,14),n.sph(i*10.8,s+1.9,r+1.6,.95,"#e6dbc3",P,.7,1,1,1,14),n.sph(i*10.8,s+1.8,r+2.3,.55,"#efe6d2",P,.6,1,.9,1,12);for(let o of[-.45,.45])n.box(i*10.8+o,s,r+2,.45,.5,2,"#efe6d2",P)}}}],sf:[{n:"Golden Gate",span:1,w:16,f(n){let e="#d8482c";for(let i of[-1,1]){n.box(i*8.6,-7,0,3.2,22,4.6,e,1.14),n.box(i*8.6,15,0,2.7,14,3.9,e,1.14),n.box(i*8.6,29,0,2.2,12,3.2,e,1.14);for(let s of[-1,0,1])for(let r of[-2.4,2.4])n.box(i*8.6+s*.95,0,r,.35,15,.2,"#b83a22",1.14)}for(let[i,s]of[[11.5,3.4],[23,2.8],[33,2.4],[39,2]]){n.box(0,i,0,15,s,2.6,e,1.14);for(let r=0;r<7;r++)for(let o of[-1.36,1.36])n.box(-6+r*2,i+.5,o,.8,s-1,.1,"#b83a22",1.14)}for(let i of[-1,1])n.sph(i*8.6,41.6,0,.5,"#ff4030",2.4);for(let i of[-9.4,9.4])for(let s of[-1,1]){let r=null;for(let o=0;o<=10;o++){let a=o/10,c=[i,40.5-a*(2-a)*31,s*(1.5+a*44)];r&&n.beam(r,c,.42,e,1.14),r=c}}}},{n:"Porte de Chinatown",span:1,w:16,f(n){let e="#2f8a6b";for(let t of[-1,1])n.box(t*8,-6,0,1.9,14,2.6,"#d8cdb6",P),n.box(t*8,0,0,2.4,1.4,3.2,"#b9ad95",P),n.box(t*12,-6,0,1.6,12,2.2,"#d8cdb6",P),tc(n,t*10.6,7,0,6.6,4,2.2,e,"#c8352a"),n.sph(t*8,2.2,2.3,.8,"#efe6d2",P,.6,1,1.1,1,12),n.sph(t*8,3.3,2.7,.62,"#efe6d2",P,.6,1,1,1,12),n.sph(t*6,6.6,0,.5,"#ff4a30",1.7,.5,1,1.25,1,12);n.box(0,8,0,16.6,1,1.8,"#c8352a",1.12),n.box(0,9,0,14.5,2.2,1.3,"#1f5f86",1.08),n.box(0,9.3,.72,7,1.6,.1,"#ffcf52",1.4),n.box(0,9.3,-.72,7,1.6,.1,"#ffcf52",1.4),tc(n,0,11.4,0,16.5,5.6,3.4,e,"#c8352a");for(let t of[-1,1])n.beam([t*.6,14.7,0],[t*4,15.9,0],.4,"#ffcf52",1.4)}},{n:"Coit Tower",w:22,f(n){let t="#f1ead9";n.geo(new Bn(12,20,10),"#6f9a4a",0,.95,new re().makeScale(1,.42,.85).setPosition(0,-1.6,-12)),n.box(0,1,-12,10,3.6,8,t,P),n.cyl(0,4,-12,3.3,2.95,22,t,P,.6,24);for(let i=0;i<16;i++){let s=i*q/8;n.beam([xe(s)*3.32,4,-12+F(s)*3.32],[xe(s)*2.97,26,-12+F(s)*2.97],.3,"#fffaf0",P)}for(let i=0;i<10;i++){let s=i*q/5+.3;n.beam([xe(s)*3,26,-12+F(s)*3],[xe(s)*3,30,-12+F(s)*3],.75,t,P)}n.cyl(0,26,-12,2.3,2.3,4,"#ffd89a",1.35,.6,18),n.cyl(0,30,-12,3.35,3.35,1.2,t,P,.6,24),n.cyl(0,31.2,-12,2.7,2.7,1.8,t,P,.6,24)}},{n:"Palais des Beaux-Arts",w:32,f(n){let t="#e0b98a",i="#c98f5f";n.cyl(0,-8,-16,13,13,9,"#cdb48c",P,.8,24),n.box(0,.6,-16+12.5,30,.3,8,"#6fb3c4",1.12,.08);for(let s=0;s<8;s++){let r=s*q/4+q/8,o=xe(r)*8,a=F(r)*8;n.geo(new wi(2.4,13,2.6),t,P,.7,new re().makeRotationY(-r).setPosition(o,7.5,-16+a));for(let c of[-.13,.13])n.cyl(xe(r+c)*9.7,1,-16+F(r+c)*9.7,.55,.5,11.4,i,1.07,.6,12)}n.cyl(0,13.6,-16,10.4,10.4,1.4,t,P,.7,8),n.cyl(0,15,-16,9.2,9,3.4,"#d6a676",P,.7,8),n.cyl(0,18.4,-16,9.6,9.6,.6,t,P,.7,24),n.sph(0,18.6,-16,8.4,"#c9743f",1.08,.6,1,.86,1,28);for(let s of[-1,1])for(let r=0;r<4;r++){let o=s*(11.6+r*1.4);n.cyl(o,-3,-14+r*2.6,.5,.45,11,i,1.07,.6,10),n.cyl(o,-3,-14+r*2.6,.8,.8,.6,t,P,.6,10),r&&n.beam([s*(11.6+r*1.4),8.4,-14+r*2.6],[s*(10.2+r*1.4),8.4,-16-.6+r*2.6],1,t,P)}}},{n:"Tour du Ferry Building",w:30,f(n){let t="#e9e2d2";Zr(n,27,9,-11,"#cfc6b4"),n.box(0,1,-11,27,8,8,t,P),n.box(0,9,-11,27.6,.7,8.6,"#cfc4ab",P);for(let i=0;i<11;i++)i!=5&&en(n,-12.2+i*2.44,1.4,-11+4.05,1.6,5.6,"#ffdf9a",1.12);en(n,0,1.4,-11+4.2,3.4,6.6,"#ffdf9a",1.25),n.box(0,9,-11,5.6,17,5.6,t,P),Jn(n,0,22,-11+2.85,2,"#fffdf2",1.4,28),n.beam([0,22,-8],[0,23.5,-8],.2,"#1c1c20"),n.beam([0,22,-8],[1,21.5,-8],.2,"#1c1c20"),n.box(0,26,-11,6.2,.7,6.2,"#cfc4ab",P),n.box(0,26.7,-11,4.2,4,4.2,t,P),en(n,0,27,-11+2.15,1.7,3.2,"#ffd890",1.3),n.box(0,30.7,-11,4.6,.5,4.6,"#cfc4ab",P),n.cyl(0,31.2,-11,1.6,1.4,3,t,P,.6,10),vr(n,0,34.2,-11,1.7,2.6,"#8a9a8c",P),n.beam([0,36.6,-11],[0,40,-11],.16,"#eee"),n.quad([0,38.4,-11],[2.6,38.4,-11],[2.6,39.9,-11],[0,39.9,-11],"#e2392f",1.1).quad([2.6,38.4,-11-.02],[0,38.4,-11-.02],[0,39.9,-11-.02],[2.6,39.9,-11-.02],"#e2392f",1.1)}}],lisboa:[{n:"Arc de la rue Augusta",span:1,w:22,f(n){let e="#f2ead8",t="#d9cdb2";for(let i of[-1,1]){n.box(i*10,-7,0,5.4,24,6.4,e,P),n.box(i*10,0,0,6,1.8,7,t,P);for(let s of[-3.6,3.6])for(let r of[8.2,11.8])n.cyl(i*r,1.8,s,.6,.52,12,"#fffaf0",P,.5,14)}$n(n,7.3,7.4,17,-3.2,3.2,e),n.box(0,14.6,0,26.4,1.1,8.6,t,P),n.box(0,15.7,0,22,3.4,6,e,P),n.box(0,19.1,0,16,2.4,5,e,P),n.box(0,21.5,0,17,.6,5.8,t,P),Jn(n,0,17.8,3.1,1.6,"#d9b45a",1.25,24);for(let[i,s]of[[0,4.6],[-3,2.8],[3,2.8]])if(n.cyl(i,22,0,.95,.5,s,"#fffaf0",P,.6,10),n.sph(i,22.4+s,0,.62,"#fffaf0",P,.6,1,1.1,1,12),!i)for(let r of[-1,1])n.beam([0,25.4,0],[r*2.6,25,.6],.5,"#fffaf0",P)}},{n:"Tour de Bel\xE9m",w:28,f(n){let t="#f0e6cf",i="#d6c7a4";n.box(0,-2,-10,30,.2,22,"#5fb0c8",1.1,.08),n.geo(new ut(9,10,9,6),i,P,.8,new re().makeTranslation(0,-1.5,-10)),n.cyl(0,3,-10,9.4,9.4,.6,t,P,.7,6);for(let s=0;s<18;s++){let r=s*q/9;n.box(xe(r)*8.9,3.6,-10+F(r)*8.6,1,1.1,.8,t,P)}n.box(0,3,-15,9,18,8.4,t,P);for(let s of[8.4,13.4])n.box(0,s,-15,9.5,.5,8.9,i,P);n.box(0,9,-13+2.9,6.4,3.8,1.4,t,P);for(let s=0;s<5;s++)en(n,-2.4+s*1.2,9.6,-13+3.65,.85,2.7,ia);n.box(0,8.6,-13+2.9,6.8,.5,1.8,i,P);for(let s of[-2,2])en(n,s,14.6,-13+2.25,1.3,3.4);n.box(0,21,-15,10.2,.7,9.6,i,P);for(let s=0;s<6;s++)for(let r of[-1,1])n.box(-4.4+s*1.76,21.7,-15+r*4.4,1,1.2,.6,t,P);n.box(0,21.7,-13-2.4,6,5.4,5.6,t,P);for(let s=0;s<4;s++)n.box(-2.4+s*1.6,27.1,-13+.2,.8,1,.5,t,P);for(let s of[-1,1])for(let[r,o]of[[2.3,19],[-6.2,19]])n.cyl(s*4.8,o,-13+r,.9,.9,4.6,t,P,.6,10),n.sph(s*4.8,o+4.6,-13+r,1,i,P,.6,1,1.2,1,12);for(let s=0;s<4;s++){let r=q/2+(s-1.5)*.85;n.cyl(xe(r)*9,2.4,-10+F(r)*9,.9,.9,3.4,t,P,.6,10),n.sph(xe(r)*9,5.8,-10+F(r)*9,1,i,P,.6,1,1.15,1,12)}}},{n:"Ascenseur de Santa Justa",span:1,w:16,f(n){let e="#8fa09a";for(let s of[-2,2])for(let r of[-2,2])n.box(-12.4+s,-7,r,.5,33,.5,e,1.08);for(let s=0;s<7;s++){let r=s*3.7;for(let o of[-2.05,2.05])en(n,-12.4,r+.4,o,2.6,3,"#ffdf9a",1.22),n.beam([-12.4-2,r,o],[-12.4+2,r+3.7,o],.14,e,1.08),n.beam([-12.4+2,r,o],[-12.4-2,r+3.7,o],.14,e,1.08);n.box(-12.4,r,0,4.8,.4,4.8,"#75867f",1.08)}n.box(-12.4,25.6,0,7.4,.5,7.4,"#75867f",1.08);for(let s=0;s<9;s++)for(let r of[-3.6,3.6])n.box(-12.4-3.6+s*.9,26.1,r,.12,1.1,.12,e,1.08);n.box(-12.4,26.1,0,3.6,3.4,3.6,e,1.08),n.box(-12.4,29.5,0,5,.4,5,"#75867f",1.08),vr(n,-12.4,29.9,0,2.2,2.6,e,1.08,8),m3(n,[-10,17.4,0],[13,17.4,0],3,e,1.08,12),n.box(1.5,17.2,0,23,.3,3,"#75867f",1.08);for(let s of[-1.5,1.5]){n.box(1.5,19.4,s,23,.2,.2,e,1.08);for(let r=0;r<24;r++)n.box(-9.6+r*.98,17.5,s,.09,1.9,.09,e,1.08)}for(let s of[-1.5,1.5])n.box(13.2,-7,s,.8,24.4,.8,e,1.08);n.beam([13.2,2,-1.5],[13.2,16,1.5],.2,e,1.08)}},{n:"Cath\xE9drale S\xE9",w:28,f(n){let t="#e3d2ae",i="#c9b48a";Zr(n,20,20,-17),n.box(0,1,-19,14,13,18,i,P),n.box(0,1,-10,20,13,5,t,P);for(let s of[-1,1]){n.box(s*7.2,1,-9,6,21,6,t,P);for(let r=0;r<4;r++)for(let o of[-1,1])n.box(s*7.2-2.4+r*1.6,22,-9+o*2.7,.9,1.2,.6,t,P);for(let r of[-1.1,1.1])en(n,s*7.2+r,15.4,-13+7.05,1.3,4.2);n.box(s*7.2,13.6,-9,6.3,.5,6.3,i,P);for(let r of[-2.7,2.7])n.box(s*7.2+r,1,-6,.6,20,.5,i,P)}en(n,0,1.2,-13+5.6,5.4,8.6,i,P),en(n,0,1.2,-13+5.7,3.8,7,"#4a3524"),Jn(n,0,12,-13+5.62,2.2,i,P,26),Jn(n,0,12,-13+5.7,1.8,"#d8863a",1.3,26);for(let s=0;s<8;s++){let r=s*q/4;n.beam([0,12,-13+5.8],[xe(r)*1.8,12+F(r)*1.8,-13+5.8],.14,t,P)}for(let s=0;s<6;s++)n.box(-2.5+s,14,-13+5.2,.6,1.1,.6,t,P)}},{n:"Aqueduc des Eaux libres",span:1,w:16,f(n){let e="#dcc8a0",t="#c4ad82";$n(n,7.4,12.5,27,-2,2,e,P,.5);for(let i of[-1,1]){for(let s of[8.7,22.5,36])n.box(i*s,-10,0,2.7,37,4.4,e,P);for(let s of[15.6,29.3])$n(n,5.5,14,27,-2,2,e,P,.45,i*s);for(let s of[8.7,22.5,36])n.box(i*s,10,0,3.2,.7,5,t,P)}n.box(0,27,0,76,.8,5,t,P),n.box(0,27.8,0,76,1.8,2.6,e,P);for(let i=0;i<6;i++)n.box(-32+i*12.8,27.8,0,2,3.4,2.8,t,P),vr(n,-32+i*12.8,31.2,0,1.5,1.3,e,P,4)}}],bretagne:[{n:"Porte de Saint-Malo",span:1,w:26,f(n){let e="#c9bda6",t="#a89c86";$n(n,7.4,6.6,17,-3.4,3.4,e,P,.08);for(let i of[-1,1]){n.box(i*8.6,-7,0,2.6,24,6.8,e,P),n.cyl(i*13,-8,0,5,4.6,28,e,P,.8,22),n.cyl(i*13,19,0,5.5,5.5,1.2,t,P,.8,22);for(let s=0;s<11;s++){let r=s/11*q*2;n.geo(new wi(1.7,1.9,.8),e,P,.8,new re().makeRotationY(-r+q/2).setPosition(i*13+xe(r)*5,21,F(r)*5))}n.cyl(i*13,20.2,0,4.2,.2,6.4,"#46525f",1.03,.4,18);for(let s of[5,11,15.5])for(let r of[-1,1])n.box(i*12.2,s,r*4.65,.5,1.7,.5,ia);n.box(i*27,-8,0,20,23,5,e,P),n.box(i*27,15,0,20.4,.8,5.8,t,P);for(let s=0;s<8;s++)for(let r of[-2.6,2.6])n.box(i*27-8.7+s*2.5,15.8,r,1.5,1.5,.6,e,P)}n.box(0,16.6,0,15.6,.9,7.6,t,P);for(let i=0;i<6;i++)for(let s of[-3.4,3.4])n.box(-6.2+i*2.5,17.5,s,1.5,1.6,.7,e,P);for(let i of[3.55,-3.55]){let c=i>0?.06:-.06;n.box(0,14.72,i,3.7,2.3,.08,"#fbfaf5",1.08);for(let l=0;l<9;l+=2)n.box(l<4?0:3.7*.2,14.72+l*2.3/9,i+c,l<4?3.7:3.7*.6,2.3/9,.06,"#17191d");for(let l=0;l<3;l++)for(let f=0;f<3;f++){let h=(i>0?1:-1)*(-1.59+l*.46),u=14.72+2.3*.5+.1+f*.37;n.box(h,u,i+c*1.6,.07,.22,.04,"#17191d"),n.box(h,u,i+c*1.6,.19,.06,.04,"#17191d")}}}},{n:"Phare de Ploumanac\u2019h",w:28,f(n){let t="#d99f86",i="#c4866e",s=(r,o,a,c,l=1,f=.8)=>n.geo(new Xi(c,2),i,P,.85,new re().makeScale(l,f,1).setPosition(r,o,a));n.box(0,-1.4,-11,28,.2,24,"#4f9fb8",1.1,.08),s(0,-1.5,-13,7.4,1.25,.62),s(-7,-.6,-9,3.8,1.2,.8),s(7.4,-.4,-11,4.2,1.1,.85),s(4,.2,-13+6.4,2.4,1.2,.8),s(-3.4,0,-6,2,1.3,.7),s(-10.5,0,-15,3.2,1,1),s(9.6,2.8,-13+1.4,2,1.1,.9),s(-8.2,2.6,-13+3.6,1.6,1.25,.8),n.box(0,2.2,-13,8.4,6.4,6.2,t,P),n.box(0,8.6,-13,9,.6,6.8,i,P),en(n,-2.6,3.6,-13+3.15,1.3,2.8),en(n,2.6,3.6,-13+3.15,1.3,2.8),en(n,0,2.4,-13+3.15,1.7,4,"#2f5f9a"),n.box(0,9,-13,5.2,9.6,5.2,t,P);for(let r of[11,14.6])en(n,0,r,-13+2.65,1,2.1);n.box(0,18.6,-13,6.6,.7,6.6,i,P);for(let r=0;r<12;r++){let o=r/12*q*2;n.box(xe(o)*2.9,19.3,-13+F(o)*2.9,.12,1.1,.12,"#e9e2d2",P)}n.geo(new Jt(2.9,.08,5,24).rotateX(q/2),"#e9e2d2",P,.5,new re().makeTranslation(0,20.4,-13)),n.cyl(0,19.3,-13,1.7,1.7,3.2,"#fff0b8",2.4,.1,12),n.cyl(0,22.5,-13,2.1,.25,2,"#c8352a",1.12,.4,14),n.sph(0,24.6,-13,.3,"#c8352a",1.1)}},{n:"Alignements de Carnac",w:34,f(n){n.box(0,-8,-14,36,8.4,26,"#7f9a4e",0,.95);for(let t=0;t<5;t++)for(let i=0;i<8;i++){let s=-15+i*4.3+F(t*7+i*3)*.7,r=-14+10.5-t*4.7+F(i*5+t)*.6,o=1.7+t*.62+1.5*$i(i+2,t+5)+(i==5&&t==2?3.4:0),a=new Xi(1,2),c=a.attributes.position;for(let l=0;l<c.count;l++){let f=c.getX(l),h=c.getY(l),u=c.getZ(l),d=1+.16*F(f*4+i*2+t)*F(h*3+i)+.08*F(u*7+t*3),g=Te(1.12,.66,(h+1)/2);c.setXYZ(l,f*d*g*.95,(h*.5+.42)*o*1.25,u*d*g*.62)}a.computeVertexNormals(),n.geo(a,["#a8a294","#b3aa98","#979286"][(i+t)%3],P,.9,new re().makeRotationY(i*1.3+t).setPosition(s,.2,r))}for(let t=0;t<16;t++){let i=-16+t*2.15,s=-14+12.4-t%4*5.4;n.sph(i,.6,s,.62,"#4f6f34",0,.9,1.3,.8,1,7);for(let r=0;r<5;r++)n.sph(i+F(r*2.4)*.5,.85+.1*(r%2),s+xe(r*2.4)*.35,.22,t%3?"#ffd21f":"#a06ab8",0,.8,1,.8,1,5)}}},{n:"Viaduc de Morlaix",span:1,w:16,f(n){let e="#c4b7a2",t="#a5988a";$n(n,7.4,8.6,17,-3,3,e,P,.1),$n(n,7.4,22,31,-2.4,2.4,e,P);for(let i of[-1,1]){for(let s of[9,24.6,40.2])n.box(i*s,-10,0,3.2,41,6,e,P);for(let s of[16.8,32.4])$n(n,6.2,9.6,17,-3,3,e,P,.1,i*s),$n(n,6.2,23,31,-2.4,2.4,e,P,0,i*s)}n.box(0,17,0,84,.9,6.8,t,P),n.box(0,31,0,84,1,6.4,t,P);for(let i of[-2.9,2.9])n.box(0,32,i,84,1.1,.35,e,P);for(let i=0;i<4;i++){let s=-24+i*14.2;n.box(s,32.4,0,13.6,3.1,2.9,i==3?"#1f4f8a":"#dfe4ea",1.05,.2),n.box(s,33.7,0,12.6,1,2.96,"#1b232d",1.1,.1),n.box(s,32.5,0,13.65,.5,2.95,"#2f73c8",1.08,.2)}}},{n:"Chapelle et calvaire",w:30,f(n){let t="#bfb49f",i="#a2967f";Zr(n,24,20,-15,i),n.box(-2,1,-16,15,7,8,t,P);for(let o of[-1,1]){let a=[-9.8,8,-16+o*4.5],c=[5.8,8,-16+o*4.5],l=[5.8,14,-16],f=[-9.8,14,-16];o>0?n.quad(a,c,l,f,"#46525f",1.02,.4):n.quad(c,a,f,l,"#46525f",1.02,.4)}for(let o of[-9.5,5.5]){let a=[[o,8,-12],[o,8,-20],[o,14,-16]];o>0?n.tri(...a,zt.set(t),P,.8):n.tri(a[1],a[0],a[2],zt.set(t),P,.8)}for(let o of[-6.8,-2.8,1.2])en(n,o,2.6,-15+3.05,1.7,4.2,i,P),en(n,o,2.9,-15+3.12,1.2,3.6,"#5f8fd0",1.25);n.box(7.4,1,-16,5,15,5,t,P),n.box(7.4,16,-16,5.8,.7,5.8,i,P);for(let o of[-1,1])for(let a of[-1,1])n.box(7.4+o*1.9,16.7,-16+a*1.9,.9,5,.9,t,P),vr(n,7.4+o*2.3,21.7,-16+a*2.3,.5,3,t,P,6);n.box(7.4,16.7,-16,1.4,3.4,1.4,"#c9a04a",1.3),n.box(7.4,21.7,-16,5.2,.6,5.2,i,P),n.cyl(7.4,22.3,-16,2.2,.12,13,t,P,.7,8),en(n,7.4,1.2,-15+1.55,2.2,4.6,"#5a3524");for(let o of[8,12])en(n,7.4,o,-15+1.55,1.1,2.6);Jn(n,7.4,36,-16,.1,t);let s=-6,r=-15+10.5;for(let o=0;o<3;o++)n.box(s,o*.55-.1,r,5-o*1.2,.6,5-o*1.2,i,P);n.box(s,1.5,r,1,1.4,1,t,P),n.cyl(s,2.9,r,.28,.22,5.4,t,P,.8,8),n.box(s,6.9,r,2.7,.42,.42,t,P),n.box(s,5,r,2,.3,.6,t,P);for(let o of[-.8,.8])n.cyl(s+o,5.3,r,.26,.16,1.1,t,P,.8,8),n.sph(s+o,6.5,r,.2,t,P,.8);n.sph(s,7.1,r,.42,t,P,.8,1,1,.5,12)}},{n:"Port de Concarneau",w:30,f(n){n.box(0,-1.2,-12,30,.2,22,"#3f94b0",1.1,.08),n.box(0,-8,-24,32,9.4,4,"#b8ab96",P);let t=(i,s,r,o,a,c,l=0)=>{let f=[];for(let u=0;u<=11;u++){let d=u/11,g=(d-.5)*o,v=1.9*pn(F(q*bt(1,.28+d*.8)),.75)*(d>.97?.12:1)*o/11,p=1.9*o/11+pn(d,3)*1.5+pn(1-d,3)*.4;f.push([[g,-.9,-v*.22],[g,-.2,-v*.78],[g,p*.55,-v*.96],[g,p,-v],[g,p,v],[g,p*.55,v*.96],[g,-.2,v*.78],[g,-.9,v*.22]].map(m=>{let x=xe(l),_=F(l);return[i+m[0]*x-m[2]*_,s+m[1],r+m[0]*_+m[2]*x]}))}for(let u=0;u<11;u++)for(let d=0;d<7;d++){let g=f[u][d],v=f[u+1][d],p=f[u+1][d+1],m=f[u][d+1],x=d==0||d==6?"#a8322a":d==3?"#c9a877":d==1||d==5?a:c;n.quad(g,v,p,m,x,1.03,.35),n.quad(v,g,m,p,x,1.03,.35)}};t(-3,0,-9,14,"#1f5fa8","#2f7fd0"),n.box(-6,2.5,-9,3.6,3.2,3,"#fbf8ef",P,.4),n.box(-6,4,-9,3.66,.95,3.06,"#1b232d",1.1,.1),n.box(-6,5.7,-9,4.2,.3,3.5,"#e2392f",1.08,.4),n.beam([-4.2,3,-9],[-4.2,12,-9],.26,"#f2c230",1.1),n.beam([-4.2,4.4,-9],[2.6,9.8,-9],.2,"#f2c230",1.1),n.beam([-4.2,11.6,-9],[3.4,4,-9],.05,"#ddd",P),n.beam([-4.2,11.6,-9],[-9.4,3.4,-9],.05,"#ddd",P);for(let i=0;i<6;i++){let s=["#e2392f","#fbf8ef","#ffd23c","#2f73c8"][i%4],r=(i+.7)/6.6,o=Te(-4.2,3.4,r),a=Te(11.6,4,r);n.quad([o,a-1,-9],[o+.8,a-1.3,-9],[o+.8,a-.75,-9],[o,a,-9],s,1.1).quad([o+.8,a-1.3,-12+2.98],[o,a-1,-12+2.98],[o,a,-12+2.98],[o+.8,a-.75,-12+2.98],s,1.1)}n.sph(1.4,2.6,-9,.9,"#2f9a8a",P,.9,1.3,.6,1,9),t(9,0,-7,8,"#c8352a","#e2553d",.35),n.box(7.8,1.6,-12+4.6,2,2,1.7,"#fbf8ef",P,.4),n.box(7.8,2.5,-12+4.6,2.06,.6,1.76,"#1b232d",1.1,.1),t(9.5,0,-16,7,"#2c7a52","#3f9a6a",-.15),t(-11.5,0,-15,7,"#e0a52c","#ffc94a",.1);for(let i=0;i<5;i++){let s=-12+i*6,r=5+i*7%3;n.box(s,1.4,-12-12.5,5.4,r,4,i%2?"#f6f3ea":"#cbbfaa",P),n.quad([s-2.9,1.4+r,-12-10.2],[s+2.9,1.4+r,-12-10.2],[s+2.9,5+r,-12-12.5],[s-2.9,5+r,-12-12.5],"#46525f",1.02,.4);for(let o of[-1.4,1.4]){n.box(s+o,3,-12-10.45,1,1.5,.1,on,jn(),.1);for(let a of[-.75,.75])n.box(s+o+a,2.9,-12-10.45,.42,1.7,.12,["#2f6db0","#c23a35","#2c5a48"][i%3],P)}}}}],roma:[{n:"Colis\xE9e",w:36,f(n){let t="#e2c692",i="#c9a96e",a=[6.2,6,6,5],c=(l,f,h)=>[xe(l)*(16.5+f),h,-21+F(l)*(13.5+f)];for(let l=0;l<4;l++){let f=.4+[0,6.2,12.2,18.2][l],h=a[l];for(let u=0;u<26;u++){let d=u/26*q*2,g=(u+1)/26*q*2,v=(d+g)/2;if(l>1&&v>q*.15&&v<q*.62)continue;let p=(g-d)*(l<3?.23:.36);if(n.quad(c(d+p,0,f),c(d-p,0,f),c(d-p,0,f+h),c(d+p,0,f+h),t,P),l<3){let x=d+p,_=g-p,y=(x+_)/2,E=(_-x)/2,S=f+h*.48;for(let R=0;R<5;R++){let I=q*R/5,T=q*(R+1)/5,w=y-xe(I)*E,L=y-xe(T)*E,Y=S+F(I)*h*.26,k=S+F(T)*h*.26;n.quad(c(L,0,k),c(w,0,Y),c(w,0,f+h),c(L,0,f+h),t,P)}n.quad(c(_,-1.2,f),c(x,-1.2,f),c(x,-1.2,f+h),c(_,-1.2,f+h),"#4a3626",l==0?1.25:1.12),n.quad(c(x,0,f),c(x,-1.2,f),c(x,-1.2,S),c(x,0,S),i,P),n.quad(c(_,-1.2,f),c(_,0,f),c(_,0,S),c(_,-1.2,S),i,P)}else n.quad(c(g-p,0,f),c(d+p,0,f),c(d+p,0,f+1.6),c(g-p,0,f+1.6),t,P),n.quad(c(g-p,0,f+3.2),c(d+p,0,f+3.2),c(d+p,0,f+h),c(g-p,0,f+h),t,P);n.beam(c(d,.18,f),c(d,.18,f+h),.5,"#efd9a8",P),n.beam(c(d,.25,f+h),c(g,.25,f+h),.62,i,P)}}for(let l=0;l<26;l++){let f=l/26*q*2,h=(l+1)/26*q*2;n.quad(c(f,-3.4,.4),c(h,-3.4,.4),c(h,-3.4,11),c(f,-3.4,11),i,P),n.quad(c(h,-1.2,12.4),c(f,-1.2,12.4),c(f,-3.4,11),c(h,-3.4,11),i,P)}n.cyl(0,-8,-21,1,1,.1,t),n.geo(new ut(1,1,8.4,32),i,P,.8,new re().makeScale(16.5+1.4,1,13.5+1.4).setPosition(0,-3.8,-21))}},{n:"Arc de Constantin",span:1,w:20,f(n){let e="#ead9b8",t="#cdb688";$n(n,7.35,7,16,-3.2,3.2,e,P,.06);for(let i of[-1,1]){n.box(i*8.4,-7,0,2.1,24,6.4,e,P),$n(n,2,5,9.6,-3.2,3.2,e,P,.15,i*11.45),n.box(i*11.45,9.6,0,4,7.4,6.4,e,P),n.box(i*14.6,-7,0,2.3,24,6.4,e,P);for(let s of[8.4,14.6])for(let r of[-3.9,3.9])n.box(i*s,0,r,1.5,2,1.3,t,P),n.cyl(i*s,2,r,.58,.5,10,"#e0a878",P,.5,14),n.box(i*s,12,r,1.4,.9,1.3,t,P),n.cyl(i*s,14.4,r,.5,.34,3,"#efe2c8",P,.7,10),n.sph(i*s,17.8,r,.42,"#efe2c8",P,.7,1,1.1,1,10);for(let s of[-3.25,3.25])Jn(n,i*11.45,12.6,s,1.35,t,P,22),Jn(n,i*11.45,12.6,s*1.02,1,"#b89a68",P,22)}n.box(0,14.2,0,31.6,.9,8,t,P),n.box(0,16,0,31.4,1,7.2,t,P),n.box(0,17,0,30.6,4.6,6.2,e,P),n.box(0,21.6,0,31.6,.8,7.2,t,P);for(let i of[-3.15,3.15]){n.box(0,17.6,i,12,3.4,.16,"#dcc79c",P);for(let s=0;s<4;s++)for(let r=0;r<11-s%2;r++)n.box(-5+r*1+s%2*.4,18+s*.72,i*1.035,.62,.34,.08,"#8f7a52",1.03)}}},{n:"Fontaine de Trevi",w:32,f(n){let t="#efe4cc",i="#d6c5a0";n.box(0,-7,-19,30,23,6,t,P),n.box(0,16,-19,31,.9,7,i,P),n.box(0,16.9,-15-3.6,13,3.4,5.6,t,P),n.box(0,20.3,-15-3.6,14,.7,6.4,i,P);for(let s=0;s<8;s++){let r=(s<4?-1:1)*(4.6+s%4*3.1);n.cyl(r,3,-15-.6,.62,.55,11,"#fff6e2",P,.6,14),n.box(r,14,-15-.6,1.5,.9,1.2,i,P),n.box(r,1.6,-15-.6,1.5,1.4,1.4,i,P)}for(let s of[-1,1])for(let r of[6.2,9.3,12.4])for(let o of[4.4,9.8])n.box(s*r,o,-15-.95,1.9,3.4,.2,i,P),n.box(s*r,o+.25,-15-.82,1.3,2.7,.1,ia,jn()*.9,.1);en(n,0,3,-15-.9,6.6,11.6,i,P),en(n,0,3.4,-15-.8,5.2,10.2,"#c4ad82",P),n.cyl(0,3,-15+.2,1,.9,1.2,i,P,.7,10),n.beam([-.35,4.2,-15+.3],[-.25,6.4,-15+.3],.62,"#fff6e2",P),n.beam([.4,4.2,-15+.5],[.25,6.4,-15+.3],.62,"#fff6e2",P),n.sph(0,7.4,-15+.3,.95,"#fff6e2",P,.6,1,1.35,.7,12),n.sph(0,9.2,-15+.35,.5,"#fff6e2",P,.6,1,1.15,1,12),n.beam([.7,8,-15+.3],[2,8.8,-14],.36,"#fff6e2",P),n.beam([-.7,8,-15+.3],[-1.3,6.6,-15+.9],.36,"#fff6e2",P);for(let s=0;s<22;s++){let r=-11+s*1.05,o=1.2+1.2*F(s*1.9)+(le(r)<4?.8:0);n.geo(new Xi(1.5,1),i,P,.9,new re().makeScale(1,.8+.3*o,.9).setPosition(r,.7+.2*o,-15+1.4+.8*F(s*2.7)))}for(let s of[-1,1]){let r=s*4.6,o=-15+3.2;n.sph(r,2.6,o,.8,"#fff6e2",P,.6,1.7,.95,.9,12),n.beam([r+s*.9,2.9,o],[r+s*1.6,4.5,o+.4],.62,"#fff6e2",P),n.sph(r+s*1.9,4.7,o+.5,.42,"#fff6e2",P,.6,1.5,.85,.8,10);for(let c of[.5,1.1])n.beam([r+s*c,2.4,o+.3],[r+s*(c+.7),1.5,o+.9],.24,"#fff6e2",P);let a=new Zn(.9,1.7,6);n.geo(a,"#fff6e2",P,.6,new re().makeRotationZ(s*.9).setPosition(r-s*.8,3.9,o-.2))}for(let s=0;s<5;s++){let r=6-s*.2,o=2.4-s*.55,a=-15+2.4+s*.9;n.box(0,o-.3,a,r,.3,1.1,i,P),n.quad([-r/2,o-.55,a+.56],[r/2,o-.55,a+.56],[r/2,o+.03,a+.56],[-r/2,o+.03,a+.56],"#c8f0ff",1.25,.05)}n.box(0,-8,-15+7.4,27,8.6,9,i,P),n.box(0,.6,-15+7.4,25.6,.12,7.8,"#3fb6d0",1.3,.05);for(let s of[-15+3.2,-15+11.6])n.box(0,.6,s,27.4,.6,.7,t,P);for(let s of[-1,1])n.box(s*13.4,.6,-15+7.4,.7,.6,9,t,P)}},{n:"Panth\xE9on",w:28,f(n){let t="#dcc8a4",i="#bfa678";n.cyl(0,-8,-22,13,13,24,"#c98f62",P,.8,32),n.cyl(0,16,-22,13.3,13.3,.8,i,P,.8,32),n.cyl(0,16.8,-22,12.2,11.4,1.2,"#a8988a",P,.6,32),n.cyl(0,18,-22,11,10,1,"#a8988a",P,.6,32),n.sph(0,17.4,-22,10.2,"#a8988a",P,.5,1,.58,1,32),n.cyl(0,22.9,-22,1.8,1.8,.5,"#7d7068",P,.6,18),Zr(n,21,9,-7,i);for(let o=0;o<2;o++)for(let a=0;a<8;a++)if(!o||a==0||a==2||a==5||a==7){let c=-9.1+a*2.6;n.cyl(c,1.4,-4-o*4,.85,.74,10.6,o?"#b8a690":"#cbb9a4",P,.5,16),n.box(c,1,-4-o*4,1.9,.5,1.9,i,P),n.box(c,12,-4-o*4,1.9,.9,1.9,"#fff6e2",P)}n.box(0,12.9,-7,20.8,1.7,9.6,t,P);for(let o=0;o<20;o++)n.box(-8.1+o*.85,13.4,-19+16.85,.5,.62,.08,"#8f7a52",1.03);let s=14.6,r=5.2;n.tri([-10.8,s,-19+16.9],[10.8,s,-19+16.9],[0,s+r,-19+16.9],zt.set(t),P,.8);for(let o of[-1,1]){let a=[o*11.2,s,-1.6999999999999993],c=[0,s+r+.3,-19+17.3],l=[o*11.2,s,-15],f=[0,s+r+.3,-15];o>0?n.quad(a,l,f,c,"#a8988a",1.03,.5):n.quad(l,a,c,f,"#a8988a",1.03,.5),n.beam(a,c,.6,"#fff6e2",P)}n.box(0,1.4,-19+9.9,5,9,.5,i,P),n.box(0,1.4,-19+10.2,3.8,8,.3,"#5a4a2a",1.03)}},{n:"Aqueduc romain",span:1,w:16,f(n){let e="#c98f62",t="#a8703f";$n(n,7.4,9,20,-2.2,2.2,e,P);for(let i of[-1,1]){for(let s of[8.8,22.6,36.4])n.box(i*s,-10,0,2.9,30,4.6,e,P);for(let s of[15.7,29.5])$n(n,5.5,10.8,20,-2.2,2.2,e,P,0,i*s);n.box(i*35,20,0,14,7.4,3.4,e,P)}n.box(0,20,0,77,.8,5.4,t,P);for(let i=0;i<11;i++){let s=-27.6+i*5.1;i==2||i==3||($n(n,1.7,22.6,27.2,-1.5,1.5,e,P,0,s),n.box(s+2.5,20.8,0,1.75,6.4,3,e,P))}n.box(8,27.2,0,38,1.4,3.4,t,P);for(let i=0;i<9;i++)n.sph(-30+i*7.4+F(i*3),20.9,1.6,.9,["#4e7a3a","#6a9448"][i%2],0,.9,1.3,.8,.9,7)}}]};function _1(n){if(!n.g){let e=new De;n.f(e),n.g=e.done(),n.sc&&n.g.scale(n.sc,n.sc,n.sc)}return n.g}function g3(n){let e=new De;e.box(0,-2,0,7,2.45,5.4,"#b8ab93"),e.box(0,.45,0,6.5,.12,4.9,"#6b9a45");for(let t of[-1,1])e.box(t*3.1,.45,0,.4,.55,4.9,"#47722f"),e.box(0,.45,t*2.3,6.5,.55,.4,"#47722f");for(let t=0;t<7;t++)e.sph(-2.3+t*.77,.62,(t%2-.5)*1.7,.5,n[t%n.length],0,.8,1,.6,1,8);return e.done()}function x3(){let n=new De;for(let e of[-.9,.9])n.box(e,0,0,.09,1.2,.09,"#6a6f76");n.box(0,.75,0,2.3,.95,.07,"#fff6e2",1.1,.5);for(let e=0;e<3;e++){let t=-.72+e*.66;for(let i of[.045,-.045]){let s=[[t,.84,i],[t+.22,.84,i],[t+.5,1.22,i],[t+.28,1.22,i]],r=[[t+.28,1.22,i],[t+.5,1.22,i],[t+.22,1.6,i],[t,1.6,i]];for(let o of[s,r])n.quad(...i>0?o:[...o].reverse(),"#e8412c",1.22,.5)}}return n.done()}var Ed={},v3={paris:{b:gb,n:6,t:[["#6f8f3a","#8aa84a","#a9b854"],["#c98a2e","#dba63e","#b5702a","#94983c"]],car:["#e9e2d0","#5e8fb0","#b23a34","#3f6b57","#d8a63a"],big:()=>Ja(),col:()=>Im(),arch:[1]},sf:{b:xb,n:10,t:[["#4f7f35","#6b9a42","#86b356"],["#e07aa8","#f0a3c4","#d95f92","#7a9a4a"]],car:["#f2f0ea","#e4572e","#3c8fa8","#f0b93c","#7a4f8f"],big:()=>Pm(),col:()=>Rf("#ffc21a",1,1),colH:2,arch:[0]},tokyo:{b:_b,n:10,t:[["#f7b3cb","#ffd0de","#f29ab8","#ffe3ec"],["#f7b3cb","#ffd0de","#f29ab8","#ffe3ec"]],car:["#f6f4ee","#2f3440","#8fc7c0","#f2c230","#d9d4c8"],big:()=>Ja("#e2553d","#f7f0e0"),col:qb,arch:[1,"#e0402a",["#27408b","#fbf4e6","#27408b"]]},ny:{b:yb,n:10,t:[["#d98a2b","#e8a93c","#c4602a"],["#7d9a3c","#a3ad48","#d9a53a"]],car:["#ffc21a","#ffc21a","#2b3140","#c9ccd2","#8c2f2f"],taxi:2,big:()=>Ja("#2456a6","#eef0f2"),col:Xb,arch:[0,"#3a4048",["#ff7a2e","#fff4dc"]]},lisboa:{b:bb,n:10,t:[["#a684d8","#c3a5ec","#8d6cc4","#d8c2f5"],["#5f8f45","#7aa850","#97bd62"]],car:["#f4efe2","#3f7fae","#c9483a","#7fb08a","#e8b84a"],big:()=>Pm("#f2b31f","#fbf3df"),col:()=>Im("#a83246"),arch:[1,"#2b5f86",["#2f73a8","#fbf6e8","#f2b31f"]]},bretagne:{b:Tb,n:10,t:[["#4e7a3a","#6a9448","#86a850"],["#55843f","#79a052","#93b062"]],car:["#f4f2ea","#2f5f9a","#c9402f","#e8c95a","#8fb3a8"],big:()=>Ja("#1f4f8a","#f4f2ea"),col:()=>Eb(),arch:[1,"#23262c",["#17191d","#f7f6f0","#17191d"]]},roma:{b:Mb,n:10,t:[["#4f7f35","#6b9a42","#86b356"],["#4f7f35","#6b9a42","#86b356"]],car:["#e8d9b0","#c9402f","#7fa8b8","#f4f2ea","#5f8a5a"],big:()=>Ja("#d9772e","#f4ede0"),col:wb,arch:[1,"#5a2a20",["#2f8a4a","#fbf6e8","#c8352a"]]}};function y1(n){if(Ed[n])return Ed[n];let e=n=="paris"||n=="lisboa"||n=="bretagne"||n=="roma",t=v3[n],i=Ed[n]={};return i.b=Array.from({length:t.n},(s,r)=>t.b(r)),i.g=Ab(e?13:12),i.t=n=="roma"?os?[sf(),bd(),sf(),Em()]:[sf(),sf(),Em()]:os?[$a(t.t[0]),bd(),$a(t.t[1]),bd()]:[$a(t.t[0]),$a(t.t[0]),$a(t.t[1])],i.lamp=Cb(n),i.gar=Rb(n),i.car=t.car.map((s,r)=>Rf(s,t.taxi>r,t.taxi>r?1:r)),i.big=t.big(),i.col=t.col(),i.colH=t.colH,i.low=n=="bretagne"?[Rm(),wd(),Rm()]:[Ib(e),wd(),e||n=="tokyo"?wd():Lb()],i.high=Db(...t.arch),i.ramp=Nb(),i.bone=Wb(),i.treat=Yb(n),i.rail=Ub(e),i.box=Fb(),i.carton=zb(),i.gift=os?h1.map(s=>u1(...s)):null,i.pig=Lm(0,n=="bretagne"),i.cat=[Dm(0),Dm(1)],i.flq=Gb(),i.tas=Hb(),i.pigF=Lm(1,n=="bretagne"),i.ball=Vb(),i.pu={sh:Ob(),ju:Bb(),go:kb()},i.chev=x3(),i.par=g3({paris:["#e2425a","#f7e9d4","#f0b43c"],tokyo:["#f7a8c4","#fff0f4","#e0709a"],ny:["#f2a12c","#ffd75a","#d9532f"],sf:["#ff7a4a","#f7c948","#d95f92"],lisboa:["#a77de0","#ffd36b","#f2664a"],bretagne:["#6f8fe0","#e58ac0","#b79aea"],roma:["#e2425a","#ff9a5a","#f7e9d4"]}[n]),i.mon=v1[n],i}var We,Ss=[],rn=[],Li=[],pe={},xs=[],b1=Array.from({length:21},()=>new Yd);function mn(n,e,t,i,s=0,r=0,o={}){let a=new ke(n,e);a.position.set(dt(t)+i,yt(t)+s,-t),a.rotation.order="YXZ",a.rotation.y=r-In(is(t)),o.pitch&&(a.rotation.x=In(yi(t))*o.pitch),a.castShadow=o.cast!==!1,a.receiveShadow=!0,a.userData.s=t;let c=Ec.get(n);return c&&(a.userData.lod=c),Pt.add(a),Ss.push(a),a}var _3=new Gr(1,1).rotateX(-q/2),y3=new Xt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){vec2 q=abs(u);float d=length(max(q-.55,0.))/.45;gl_FragColor=vec4(.01,.01,.02,.72*smoothstep(1.,.1,d));}"});function ma(n,e,t){let i=new ke(_3,y3);return i.scale.set(e,1,t),i.position.y=.03,n.add(i),n}var M1=230,nt={w:0,own:["h:auto","h:none","d:feu","t:none"],h:"auto",d:"feu",t:"none",day:"",str:0};try{let n=JSON.parse(localStorage.getItem("newt-profil")||"null");if(n&&typeof n=="object"){for(let e in nt)typeof n[e]==typeof nt[e]&&(nt[e]=n[e]);Array.isArray(nt.own)||(nt.own=["h:auto","h:none","d:feu","t:none"]),nt.w=Me(0,Le(+nt.w||0))}}catch{}var ro=!!window.NEWT_P2,Rc=n=>!!Qn[n].lock&&!nt.own.includes("c:"+n);function w1(){let n=Rc(vt),e=Qn[vt].lock;Ie("go").textContent=n?nt.w>=e?"D\xE9bloquer \xB7 "+e.toLocaleString("fr-FR")+" os":"Encore "+(e-nt.w).toLocaleString("fr-FR")+" os \xE0 ramasser":"D\xE9valer",Ie("go").classList.toggle("lk",n)}function b3(){var e,t;let n=Qn[vt].lock;if(nt.w<n){rt("land"),(t=(e=Ie("go")).animate)==null||t.call(e,[{transform:"translateX(-7px)"},{transform:"translateX(7px)"},{transform:"none"}],{duration:130,iterations:2});return}nt.w-=n,nt.own.push("c:"+vt),mo(),w1(),zi(!1),rt("up"),rt("bark"),rs=1.5;for(let i=0;i<6;i++)sn(dt(j)+se(-1,1),yt(j)+1.7,-j,Bf[i],12,3.5,1.2,5,2.6)}function mo(){if(!ro)try{localStorage.setItem("newt-profil",JSON.stringify(nt))}catch{}for(let n of document.querySelectorAll(".w"))n.textContent=nt.w.toLocaleString("fr-FR")}var vi={h:["Chapeaux",{auto:["Selon la ville",0],none:["T\xEAte nue",0],tokyo:["Bandeau",80],paris:["B\xE9ret",80],sf:["Lunettes",80],ny:["Casquette",80],lisboa:["Canotier",80],bretagne:["Chapeau rond",80],roma:["Laurier",80],noel:["Bonnet rouge",120],fleurs:["Fleurs",150],cow:["Cow-boy",300],mage:["Magicien",450],casq:["Casque",600],cour:["Couronne",1e3]}],d:["Planches",{feu:["Braise",0,"linear-gradient(90deg,#2b2a33 70%,#ff5a3c 0)"],mer:["Grand large",120,"linear-gradient(90deg,#0f6fb8,#35c4d6,#eafcff)"],dam:["Damier",200,"repeating-conic-gradient(#fff6e6 0 25%,#1d1a22 0 50%) 0 0/26px 26px"],past:["Past\xE8que",300,"linear-gradient(90deg,#2f9a4a 12%,#eaf7d8 12% 20%,#f2465a 20%)"],croq:["Croquettes",400,"linear-gradient(90deg,#ffc64a,#ff9d2e)"],nuit:["Voie lact\xE9e",550,"linear-gradient(90deg,#120c38,#5a2a9a,#e0609a)"],or:["Plaqu\xE9 or",1200,"linear-gradient(100deg,#b9801c,#ffe08a 45%,#d79a28 60%,#fff0b8)"]}],t:["Tra\xEEn\xE9es",{none:["Aucune",0,"rgba(128,110,120,.35)"],etin:["\xC9tincelles",150,"linear-gradient(90deg,#ff5a3c,#ffd36b)"],bul:["Bulles",250,"linear-gradient(90deg,#aee8ff,#fff)"],conf:["Confettis",350,"linear-gradient(90deg,#ff5a7a 20%,#ffc64a 20% 40%,#4fd08a 40% 60%,#4aa8ff 60% 80%,#b58cff 80%)"],arc:["Arc-en-ciel",800,"linear-gradient(#ff4a4a 17%,#ff9d2e 17% 33%,#ffe04a 33% 50%,#4fd06a 50% 67%,#4aa0ff 67% 83%,#a06cff 83%)"]}]};for(let n in vi)(!vi[n][1][nt[n]]||!nt.own.includes(n+":"+nt[n]))&&(nt[n]=n=="h"?"auto":n=="d"?"feu":"none");ro&&(nt.h="ny",nt.d="mer",nt.t="none");var Ni=null,Yt="h",ws="",dp=n=>{var e;return Ni&&Ni[0]==n?Ni[1]:((e=window.NEWT_LOOK)==null?void 0:e[n])||nt[n]};function er(){let n=dp("h"),e=n=="auto"?os&&ei=="neige"?"noel":vt:n;for(let t in jt.userData.acc)jt.userData.acc[t].visible=t==e}var M3={feu:["#ff5a3c","#fff2cf",null],mer:["#0f6fb8","#ffffff",(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#0b4f96"),i.addColorStop(.6,"#1fa3c9"),i.addColorStop(1,"#8fe6e4"),n.fillStyle=i,n.fillRect(0,0,e,t),n.lineWidth=13;for(let s=0;s<9;s++){n.strokeStyle=s%2?"#eafcff":"#5fd0e2",n.beginPath();for(let r=-10;r<=e+10;r+=6)n.lineTo(r,60+s*112+22*F(r*.05+s*1.7));n.stroke()}}],dam:["#1d1a22","#ff5a3c",(n,e,t)=>{for(let i=0;i<16;i++)for(let s=0;s<4;s++)n.fillStyle=(s+i)%2?"#fff3dc":"#1d1a22",n.fillRect(s*64,i*64,64,64)}],past:["#2f9a4a","#c9f08a",(n,e,t)=>{n.fillStyle="#2f9a4a",n.fillRect(0,0,e,t),n.fillStyle="#e9f7d5",n.fillRect(20,34,e-40,t-68),n.fillStyle="#f0435a",n.fillRect(36,58,e-72,t-116),n.fillStyle="#2a1016";for(let i=0;i<30;i++)n.beginPath(),n.ellipse(66+i*83%(e-130),95+i*28.5,8,14,.3-.6*(i%2),0,7),n.fill()}],croq:["#ff9d2e","#7a3d1c",(n,e,t)=>{n.fillStyle="#ffc64a",n.fillRect(0,0,e,t),n.fillStyle="#8a4a22";for(let i=0;i<14;i++){n.save(),n.translate(64+i%2*128,50+i*72),n.rotate(i*1.1),n.fillRect(-24,-9,48,18);for(let s of[-24,24])for(let r of[-10,10])n.beginPath(),n.arc(s,r,13,0,7),n.fill();n.restore()}}],nuit:["#5a2a9a","#ffd36b",(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#0c0a2e"),i.addColorStop(.5,"#4a2390"),i.addColorStop(.75,"#c04a90"),i.addColorStop(1,"#120c38"),n.fillStyle=i,n.fillRect(0,0,e,t);for(let s=0;s<110;s++)n.fillStyle=s%5?"#ffffff":"#ffe08a",n.beginPath(),n.arc(s*97.3%e,s*211.7%t,2+4*(s*.618%1),0,7),n.fill()}],or:["#ffb92e","#fff0b8",(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);for(let s=0;s<=8;s++)i.addColorStop(s/8,s%2?"#ffe9a0":"#d99a22");n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#9a6410",n.lineWidth=8,n.strokeRect(28,60,e-56,t-120)}]},Ad={};function Cr(){let n=dp("d"),e=M3[n],t=Hn.uM;if(t.dm.color.set(e[0]),t.wh.color.set(e[1]),e[2]&&!Ad[n]){let i=document.createElement("canvas");i.width=256,i.height=1024,e[2](i.getContext("2d"),256,1024);let s=Ad[n]=new zl(i);s.colorSpace=ni,s.anisotropy=8}t.gm.map=Ad[n]||null,t.gm.color.set(e[2]?"#ffffff":"#2b2a33"),t.gm.roughness=n=="or"?.25:e[2]?.6:.92,t.gm.metalness=t.dm.metalness=n=="or"?.55:0,t.gm.needsUpdate=!0}var Cd=0,Bf=["#ff4a4a","#ff9d2e","#ffe04a","#4fd06a","#4aa0ff","#a06cff"],w3=(()=>{let e=new Bt,t=new Float32Array(312*3),i=new Float32Array(312*4),s=[];for(let a=0;a<26;a++)for(let c=0;c<6;c++)for(let l=0;l<2;l++){let f=zt.set(Bf[c]),h=(a*12+c*2+l)*4;if(i.set([f.r,f.g,f.b,.92*pn(1-a/25,1.3)],h),a<25&&!l){let u=a*12+c*2;s.push(u,u+1,u+12,u+1,u+13,u+12)}}e.setAttribute("position",new gn(t,3)),e.setAttribute("color",new gn(i,4)),e.setIndex(s);let r=new ke(e,new ds({vertexColors:!0,transparent:!0,depthWrite:!1,side:oi,toneMapped:!1}));r.frustumCulled=!1,r.visible=!1,r.renderOrder=4,Pt.add(r);let o=[];return r.userData.up=a=>{if(r.visible=a,!a){o=[];return}let c=j-.85;o[0]&&(o[0][0]>c+.5||c-o[0][0]>8)&&(o=[]),(!o[0]||c-o[0][0]>.25)&&o.unshift([c,ht,ct]),o.length>60&&(o.length=60);let l=0;for(let f=0;f<26;f++){let h=c-f*.27;for(;l<o.length-1&&o[l][0]>h;)l++;let u=o[Me(0,l-1)],d=o[l],g=u==d?0:$e((u[0]-h)/Me(.001,u[0]-d[0])),v=f?Te(u[1],d[1],g):ht,p=f?Te(u[2],d[2],g):ct,m=h<o[o.length-1][0]?o[o.length-1][0]:h,x=.05*f/26*F(h*2.2);for(let _=0;_<6;_++)for(let y=0;y<2;y++)t.set([dt(m)+v+(_+y-3)*.085,yt(m)+p+.14+x,-m],(f*12+_*2+y)*3)}e.attributes.position.needsUpdate=!0},r})();function S3(n){let e=dp("t");if(w3.userData.up(e=="arc"&&(ot=="play"||ot=="menu")),e=="arc"||e=="none"||It<4||vn>0||ot!="play"&&ot!="menu")return;Cd+=n;let t=e=="bul"?.085:.045;if(Cd<t)return;Cd=0;let i=yt(j)+ct,s=dt(j)+ht,r=-j+.95;e=="etin"?sn(s+se(-.2,.2),i+.12,r,Pe(["#ffd36b","#ff9a3c","#fff0c0"]),2,1.1,.4,4,1.3):e=="bul"?sn(s+se(-.25,.25),i+.2,r,Pe(["#c8f0ff","#ffffff","#a8e0ff"]),1,.35,1.1,-1.3,.5):sn(s+se(-.2,.2),i+.3,r,Pe(["#ff5a7a","#ffc64a","#4fd08a","#4aa8ff","#b58cff"]),1,1.2,.8,3,2)}var ho=(n=0)=>{let e=new Date(Date.now()-n*864e5);return e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},Fm=[["bone","Ramasse % os","% os",90,130],["dist","Parcours % m","% m",1500,2300],["trick","R\xE9ussis % figures en l\u2019air","% figures",5,8],["near","Fr\xF4le % obstacles","% fr\xF4lements",8,14],["pts","Marque % points","% points",12e3,2e4],["grind","Glisse % secondes sur les rails","% s de rail",5,8],["pig","Disperse % groupes de pigeons","% envols",4,6]];function pp(n=ho()){let e=2166136261;for(let l of n+"newt")e=Math.imul(e^l.charCodeAt(0),16777619);let t=()=>(e=Math.imul(e^e>>>15,2246822507),e=Math.imul(e^e>>>13,3266489909),((e^=e>>>16)>>>0)/4294967296);t();let i=Object.keys(Qn).filter(l=>!Qn[l].lock),s=i[Le(t()*i.length)],r=Fm[Le(t()*Fm.length)],o=r[3]>1e3?100:r[3]>50?10:1,a=Math.round(Te(r[3],r[4],t())/o)*o,c=t();return{c:s,h:T3([8.5,12,16.5,18.3,21],t()),wx:c<.45?"beau":c<.72?["11","12","01","02"].includes(n.slice(5,7))?"neige":"beau":"pluie",k:r[0],n:a,t:r[1],s:r[2].replace("%",a.toLocaleString("fr-FR"))}}var T3=(n,e)=>n[Le(e*n.length)],Ui=!1,S1=null,T1=null,Pc=!1,$d=()=>nt.day==ho(),E1=()=>nt.day==ho()||nt.day==ho(1)?nt.str:0,E3=()=>200+25*bt(6,E1());function A1(){let n=pp();Ie("djt").innerHTML="",Ie("djt").className=$d()?"ok":"",Ie("djt").textContent=$d()?"R\xE9ussi !"+(nt.str>1?" "+nt.str+" jours de suite":""):Qn[n.c].n+" \xB7 "+n.s}function kf(){let n=pp();Ui?Ui=!1:(S1=ei,T1=ss),Uc(n.c),ss=n.h,zc(n.wx),zi(),Ui=!0,Pc=$d(),Gf(),Pc||(Nt={dj:1,k:n.k,n:n.n,v:0,t:n.t},wp())}function A3(){Pc=!0;let n=E3();nt.str=E1()+1,nt.day=ho(),nt.w+=n,mo(),A1(),Nf(),Ot("D\xE9fi r\xE9ussi ! +"+n+" os"),rt("up"),rt("bark");for(let e=0;e<5;e++)sn(dt(j)+ht,yt(j)+ct+1.2,-j-It*.2,Bf[e],14,5,1.1,6,3)}var mp=()=>Ui?kf():Gf();function ga(n){ot=="menu"&&(vs=n,Ni=null,Fn("shop",n),Fn("menu",!n),n&&(ws=nt[Yt],Vf(1)),er(),Cr())}var vs=!1;function gp(n){Yt=n,Ni=null,ws=nt[n],er(),Cr(),Vf(1)}function xp(n){ws=n,nt.own.includes(Yt+":"+n)?(nt[Yt]=n,Ni=null,mo()):Ni=[Yt,n],er(),Cr(),rt("bone"),Vf()}function vp(){let n=vi[Yt][1][ws][1],e=Yt+":"+ws;if(nt.own.includes(e)||nt.w<n)return!1;nt.w-=n,nt.own.push(e),nt[Yt]=ws,Ni=null,mo(),er(),Cr(),rt("up"),rt("bark");for(let t=0;t<4;t++)sn(dt(j),yt(j)+1.6,-j,Bf[t],10,3,.9,5,2.5);return Vf(),!0}function Vf(n){var o;Ie("tabs").innerHTML=Object.keys(vi).map(a=>`<button data-t="${a}" aria-pressed="${a==Yt}">${vi[a][0]}</button>`).join("");let e=vi[Yt][1],t=Ie("its").scrollLeft;Ie("its").innerHTML=Object.keys(e).map(a=>{let c=nt.own.includes(Yt+":"+a);return`<button data-k="${a}" aria-pressed="${a==ws}">${e[a][2]?`<i style="background:${e[a][2]}"></i>`:""}${e[a][0]}<small>${nt[Yt]==a?"Port\xE9":c?"\xC0 toi":e[a][1]+" os"}</small></button>`}).join(""),n?(o=Ie("its").querySelector("[aria-pressed=true]"))==null||o.scrollIntoView({inline:"center",block:"nearest"}):Ie("its").scrollLeft=t;let i=e[ws][1],s=nt.own.includes(Yt+":"+ws),r=Ie("buy");r.disabled=s||nt.w<i,r.textContent=s?Yt=="h"?"C\u2019est sur sa t\xEAte":Yt=="d"?"C\u2019est sous ses pattes":"C\u2019est dans son sillage":nt.w<i?"Encore "+(i-nt.w).toLocaleString("fr-FR")+" os \xE0 ramasser":"Acheter \xB7 "+i.toLocaleString("fr-FR")+" os"}function C1(n){var t;Z3();let e=ot!="play"?null:window.NEWT_SEED!=null?window.NEWT_SEED:Ui?ho():null;Vd=e==null?null:sp(e1(e)),Rn&&(Pt.remove(Rn.q),Rn=null),Qd=4;for(let i of Ss)Pt.remove(i),i.userData.tmp&&i.geometry.dispose();Ss=[],rn=[],Li=[],xs=[],pe={mo:n-60,mi:(t=pe.mi)!=null?t:Le(qe()*6),b:[n-150,n-150],l:Math.ceil((n-150)/gs)*gs,t:n-146,p:[n-140,n-136],g:n-120,row:n+70,n:0,last:[0,0]},b1.forEach((i,s)=>i.set(Le((n-140)/ua)+s)),We=y1(vt);{let i=pb[vt];i1.value=Af[i[0]],s1.value.set(i[1],i[2])}i3(vt);for(let i in br)br[i].visible=i==vt;ft.uNeon.value=vt=="tokyo"?.85:vt=="ny"?.25:.1,ft.uTrk.value.set(pt.base,pt.amp,pt.L,0),ft.uCrv.value.set(pt.ca,pt.cl,pt.cb,pt.cm),er(),_p(n,!0)}function C3(n,e,t){let i=Me(2,Math.ceil((e-n)/4)),s=[bc-.1,20,34,62],r=[],o=[],a=[],c=[];for(let h=0;h<=i;h++){let u=n+(e-n)*h/i,d=yi(u),g=Math.hypot(1,d);s.forEach((v,p)=>{r.push(dt(u)+t*v,yt(u)+.16-(p?.02:0),-u),o.push(0,1/g,d/g),a.push(t*v/2.4,u/2.4)})}for(let h=0;h<i;h++)for(let u=0;u<3;u++){let d=h*4+u;t>0?c.push(d,d+1,d+5,d,d+5,d+4):c.push(d+1,d,d+5,d+5,d,d+4)}let l=new Bt;l.setAttribute("position",new Qe(r,3)),l.setAttribute("normal",new Qe(o,3)),l.setAttribute("uv",new Qe(a,2)),l.setIndex(c);let f=new ke(l,Xd);f.receiveShadow=!0,f.userData={s:e,tmp:1},Pt.add(f),Ss.push(f);for(let h=n-4;h<e+4;){let u=Pe(We.b),d=mn(u.g,Sc,h+u.w/2,t*46,0,t>0?-q/2:q/2,{cast:!1});d.userData.s=e,h+=u.w}for(let h=n+5;h<e-26&&e-n>40;h+=8.5)mn(We.par,$s,h,t*14.5,.1,-t*q/2,{cast:!1}).userData.s=e;for(let h of[n+4,n+13,e-2])for(let u of e-n>40?[27,34]:[]){let d=Pe(We.t),g=mn(d.n,$s,h,t*u,.1,qe()*6);g.userData.lod=d}}function R3(n){for(;pe.mo<n+80;){let e=pe.mo,t=0,i=We.mon[pe.mi++%We.mon.length];if(i.span)e=Math.round((e-gs/2)/gs)*gs+gs/2;else{let c=e;for(let l=e;l<e+70;l+=4)le(io(l-14))>t&&(t=le(io(l-14)),c=l);e=c}let s=i.span?0:io(e-14)>0?-1:1,r={a:e-i.w/2-(s?38:0),b:e+i.w/2,s:e,sd:s,m:i,say:0};xs.push(r);let o=_1(i);o.boundingBox||o.computeBoundingBox();let a=mn(o,r1,e,s*(bc+o.boundingBox.max.z+1.2),0,s?s>0?-q/2:q/2:0);a.userData.s=r.b+30,pe.mo=e+i.w/2+((pe.mk=(pe.mk||0)+1)%3?se(46,60):165)}}var nc=(n,e,t=0)=>xs.some(i=>(!i.sd||i.sd==e)&&n>i.a-t&&n<i.b+t);function _p(n,e){let t=n+M1;for(R3(t);xs.length&&xs[0].b<n-150;)xs.shift();for(let i of[0,1])for(;pe.b[i]<t;){let s=qe()<.09&&pe.last[i]!=-1,r;do r=Le(qe()*We.b.length);while(r==pe.last[i]);pe.last[i]=s?-1:r;let o=s?We.g:We.b[r],a=i?1:-1,c=xs.find(d=>(!d.sd||d.sd==a)&&d.b>pe.b[i]&&d.a<pe.b[i]+o.w);if(c){C3(pe.b[i],c.b,a),pe.b[i]=c.b;continue}let l=pe.b[i]+o.w/2,f=(i?1:-1)*(bc+se(0,.09)),h=i?-q/2:q/2,u=mn(o.g,Sc,l,f,.1,h);if(u.scale.x=1.012+Me(0,-f*io(l))*1.1,o.e){let d=new ke(o.e,a1);d.receiveShadow=!0,u.add(d),u.userData.det=d}if(s){let d=mn(o.l,$s,l,f,.1,h)}pe.b[i]+=o.w+(pt.ca?-0:0)}for(;pe.l<t;){{let i=pe.l+gs/2,s=io(i);if(le(s)>.0062&&!nc(i,s>0?-1:1,2)){let r=mn(We.chev,Qt,i,(s>0?-1:1)*7.1,.15,s>0?0:q);r.userData.pk=1,s<0&&(r.rotation.y=-In(is(i))+q,r.rotation.z=0)}}for(let i of[-Ef,Ef])mn(We.lamp,Qt,pe.l,i,.15).userData.pk=1;pe.l+=gs}for(;pe.t<t;){for(let i of[-1,1])if(qe()<.72&&!nc(pe.t+(i>0?3:0),i,1)){let s=Pe(We.t),r=mn(s.n,$s,pe.t+(i>0?3:0),i*7.7,.12,qe()*6);r.userData.lod=s,r.userData.pk=1}pe.t+=12}for(;pe.g<t;){if(!nc(pe.g,9,5)&&!nc(pe.g,1,-4)&&!nc(pe.g,-1,-4)){let i=mn(We.gar,o1,pe.g,0,.6,0,{cast:!1});i.renderOrder=5,i.userData.pk=2}pe.g+=qe()<.5?16:34}for(let i of[0,1])for(;pe.p[i]<t;){if(qe()<.62){let s=mn(Pe(We.car),Qt,pe.p[i],(i?1:-1)*5.35,0,i?q:0,{pitch:i?-1:1});s.userData.pk=1,ma(s,2.5,4.9)}pe.p[i]+=se(6,11)}if(!Er)for(;pe.row<t-40;)H3()}var Lt=n=>(n-1)*n1;function ji(n,e,t){let i=mn(We.bone,Qt,n,e,t,0,{cast:!1});i.userData.y=t,i.userData.b=1,Li.push(i)}function Qr(n,e,t){let i=n=="big",s=Lt(e),r,o=.6,a=.85,c=0,l=.62;n=="low"?(r=Pe(We.low),o=.35):n=="high"?(r=We.high,o=.2,c=1.12,l=2.4,a=1):i?(r=We.big,o=3.2,l=4,a=.95):n=="car"?(r=Pe(We.car),o=2,l=3,a=.8):(r=We.col,o=We.colH||.6,l=3,a=.65);let f=mn(r,Qt,t,s,0,0,{pitch:1});f.userData.s=t,ma(f,a*2+.7,o*2+.9);let h={q:f,s:t,x:s,h:o,w:a,y0:c,y1:l,t:n,mv:(n=="car"||i)&&qe()<.55?i?3:4.5:0};return rn.push(h),h}var ra=()=>{var n,e;if(pe.f=$e(((n=pe.f)!=null?n:1)+Pe([-1,-1,0,1,1]),0,2),((e=pe.path)!=null?e:pe.path=[]).push([pe.row,pe.f]),pe.path.length>14&&pe.path.shift(),pe.n>2&&qe()<(ei=="beau"?.22:.42)){let t=pe.row-se(7,10),i=Le(qe()*3),s=ei=="neige",r=mn(s?We.tas:We.flq,s?Qt:d1,t,Lt(i),s?0:.035,qe()*.4,{pitch:1,cast:s});r.renderOrder=1,rn.push({q:r,s:t,x:Lt(i),h:.9,w:.85,t:"flq",y0:0,y1:0,sn:s})}return pe.f};function ff(n,e,t,i=0,s=!0){let r=n.attributes.position,o=n.attributes.normal,a=r.count,c=new Float32Array(a*3),l=new Float32Array(a*3),f=dt(t),h=yt(t);for(let g=0;g<a;g++){let v=t-r.getZ(g),p=-In(is(v)),m=In(yi(v)),x=xe(p),_=F(p),y=xe(m),E=F(m),S=o.getX(g),R=o.getY(g),I=o.getZ(g),T=R*y-I*E,w=R*E+I*y;c[g*3]=dt(v)-f+i+r.getX(g),c[g*3+1]=yt(v)-h+r.getY(g),c[g*3+2]=r.getZ(g),l[g*3]=S*x+w*_,l[g*3+1]=T,l[g*3+2]=-S*_+w*x}let u=new Bt;u.setAttribute("position",new gn(c,3)),u.setAttribute("normal",new gn(l,3));for(let g of["color","mt","av"])n.attributes[g]&&u.setAttribute(g,n.attributes[g]);n.boundingBox||n.computeBoundingBox();let d=new ke(u,e);return d.position.set(f,h,-t),d.castShadow=s,d.receiveShadow=!0,d.userData={s:t-n.boundingBox.min.z,tmp:1},Pt.add(d),Ss.push(d),d}var Gt={up:5,top:35,dn:44.5,h:2.5},yp=n=>n<0||n>Gt.dn?0:n<Gt.up?Gt.h*n/Gt.up:n<Gt.top?Gt.h:Gt.h*(1-Le((n-Gt.top)/(Gt.dn-Gt.top)*10)/10),bp={paris:["#d9c7a4","#8f7d5e","#22406b"],tokyo:["#d8d4cc","#7a3028","#e0402a"],ny:["#9a4f3c","#4a2a22","#ffc21a"],sf:["#efe6d6","#b9a88e","#d2452a"],lisboa:["#f3ead8","#5b93c4","#f2b31f"],bretagne:["#b3a997","#8a8172","#2f6db0"],roma:["#d9a066","#a8693c","#8c2f2a"]},Rd={};function P3(n){let e=new De,[t,i,s]=bp[n],r=2.16,o=Gt.h,a=Gt.up;e.quad([-r/2,0,0],[r/2,0,0],[r/2,o,-a],[-r/2,o,-a],"#d79a55",0,.6);for(let f of[-1,1]){let h=f*r/2;f>0?e.tri([h,0,0],[h,0,-a],[h,o,-a],zt.set(i),0,.85):e.tri([h,0,-a],[h,0,0],[h,o,-a],zt.set(i),0,.85)}for(let f=0;f<4;f++){let h=d=>o*d/a+.02,u=.7+f*1.05;for(let d of[-1,1]){let g=[[0,h(u+.42),-u-.42],[0,h(u+.75),-u-.75],[d*.8,h(u+.28),-u-.28],[d*.8,h(u-.05),-u+.05]];e.quad(...d>0?g.reverse():g,s,2.2,.5)}}for(let f=a;f<Gt.top-.01;f+=3){e.box(0,0,-f-1.5,r-.14,o-.16,3,t),e.box(0,o-.16,-f-1.5,r,.16,3.01,i,0,.7),e.face(0,.2,-f+.02,.1,.1,t);for(let h of[-1,1]){let u=h*(r/2-.06),d=[[u,.35,-f-.7],[u,.35,-f-2.3],[u,1.75,-f-2.3],[u,1.75,-f-.7]];e.quad(...h>0?d:[d[1],d[0],d[3],d[2]],"#33465a",se(.4,1),.1),e.box(h*(r/2-.03),1.75,-f-1.5,.1,.12,1.9,i),e.box(h*(r/2-.05),o,-f-.02,.07,.34,.07,"#2a2f36"),e.box(h*(r/2-.05),o+.32,-f-1.5,.05,.05,3,s,1.15,.4)}}let c=10,l=Gt.dn-Gt.top;for(let f=0;f<c;f++)e.box(0,0,-Gt.top-l*(f+.5)/c,r,o*(1-f/c)+.001,l/c,f%2?t:i,0,.8);return e.done()}var Ri={L:9,h:2.6};function I3(n){let e=new De,t=bp[n][2],i=7.8,{L:s,h:r}=Ri,o=a=>r*pn(a/s,1.7);for(let a=0;a<9;a++){let c=a*s/9,l=(a+1)*s/9;for(let f=0;f<6;f++){let h=-i/2+f*i/6;e.quad([h,o(c)+.01,-c],[h+i/6,o(c)+.01,-c],[h+i/6,o(l)+.01,-l],[h,o(l)+.01,-l],(a+(f<3?f:5-f))%3==0?t:"#fff3dc",a>5?1.3:0,.4)}for(let f of[-1,1]){let h=[[f*i/2,0,-c],[f*i/2,0,-l],[f*i/2,o(l),-l],[f*i/2,o(c),-c]];e.quad(...f>0?h:[h[1],h[0],h[3],h[2]],"#8a5a30")}}e.quad([i/2,0,-s],[-i/2,0,-s],[-i/2,r,-s],[i/2,r,-s],"#6b4528");for(let a of[-1,1])e.box(a*(i/2+.25),0,-.4,.28,5.9,.28,"#2a2f36"),e.box(a*(i/2+.25),5.7,-.4,.5,.5,.5,"#ffd36b",2.3);for(let a=0;a<12;a++)e.box(-i/2+.33+a*i/12,5.5,-.4,i/12-.02,.8,.12,a%2?"#17191d":"#fff6e2",1.05,.5);return e.done()}function L3(n){let e=n=="paris",t=new De,[i,s,r]=bp[n],o=e?"#f4f1e6":i,a=60,c=6.5,l=3,f=9,h=u=>{let d=q*u/f;return[-xe(d)*c,l+F(d)*3.1]};for(let u=0;u<a;u+=3){let d=-u,g=-u-3;for(let v of[-1,1]){let p=[[v*c,0,d],[v*c,0,g],[v*c,l,g],[v*c,l,d]];t.quad(...v<0?p:[p[1],p[0],p[3],p[2]],o,0,e?.25:.85),t.quad(...(v>0?p:[p[1],p[0],p[3],p[2]]).map(x=>[x[0]+v*.5,x[1],x[2]]),s);let m=[[v*(c-.03),.9,d],[v*(c-.03),.9,g],[v*(c-.03),1.15,g],[v*(c-.03),1.15,d]];t.quad(...v<0?m:[m[1],m[0],m[3],m[2]],r,1.2,.3)}for(let v=0;v<f;v++){let[p,m]=h(v),[x,_]=h(v+1);t.quad([p,m,g],[p,m,d],[x,_,d],[x,_,g],o,0,e?.25:.85),t.quad([p*1.08,m+.5,d],[p*1.08,m+.5,g],[x*1.08,_+.5,g],[x*1.08,_+.5,d],s)}for(let v of[-2.6,2.6])t.box(v,5.55,d-1.5,.22,.08,1.9,"#fff2cf",2.6,.3);if(u%12==6){t.box(0,4.6,d-1,3.4,.75,.12,e?"#1f3f8f":r,1.4,.4);for(let v=0;v<6;v++)t.box(-1.15+v*.46,4.8,d-.92,.3,.34,.04,"#ffffff",2.3);if(e)for(let v of[-1,1]){let p=v*(c-.05),m=[[p,1.5,d],[p,1.5,d-3],[p,2.7,d-3],[p,2.7,d]];t.quad(...v<0?m:[m[1],m[0],m[3],m[2]],"#1f3f8f",1.3,.3);for(let x=0;x<7;x++)t.box(v*(c-.08),1.9,d-.45-x*.35,.04,.42,.2,"#ffffff",2.1)}}}for(let u of[0,-a]){for(let d=0;d<f;d++){let[g,v]=h(d),[p,m]=h(d+1),x=[[g,v,u],[p,m,u],[p*1.16,m+1.1,u],[g*1.16,v+1.1,u]];t.quad(...u?x.reverse():x,r,0,.5)}for(let d of[-1,1])t.box(d*(c+.5),0,u,1,l+.5,.5,r,0,.5)}t.box(0,6.4,.3,5.2,1.2,.25,e?"#1f3f8f":"#17191d",1.25,.4);for(let u=0;u<(e?5:7);u++)t.box((e?-1.7:-1.95)+u*(e?.85:.65),6.72,.45,e?.5:.4,.55,.06,e?"#ffffff":"#ffd36b",2.4);return t.done()}function D3(){let n=new De;for(let e=0;e<3;e++){let t=-e*10.2;n.box(0,.35,t,1.9,2.5,9.8,"#f4f6f2",0,.25),n.box(0,.35,t,1.94,.75,9.82,"#2f8f7a",0,.25),n.box(0,2.82,t,1.7,.2,9.4,"#c9d0cc",0,.4);for(let i=0;i<6;i++)for(let s of[-1,1])n.box(s*.965,1.35,t-3.9+i*1.55,.03,.95,1.15,"#ffe9b0",2.1,.1);n.box(0,.05,t,1.5,.35,8.6,"#1c1e22")}n.box(0,1.35,4.92,1.5,1,.04,"#16202a",0,.05);for(let e of[-.6,.6])n.sph(e,.75,4.93,.15,"#fff6de",2.6,.1,1,1,.4,10);return n.box(0,2.5,4.92,1.1,.26,.05,"#ffd36b",2.2),n.done()}function N3(n,e){let t=new De,i=["#c8354a","#2f5fa8","#e8b23a","#3f8f6a","#7a4fa0","#e8e4da"][n%6],s=["#2a2f3a","#4a3a30","#33465a"][n%3];for(let r of[-1,1])t.beam([r*.1,.02,r*(e?.16:-.16)],[r*.08,.78,0],.14,s,0,.8);t.sph(0,1.12,0,.24,i,0,.8,1,1.6,.75,10);for(let r of[-1,1])t.beam([r*.24,1.36,0],[r*.3,.92,r*(e?-.14:.14)],.1,i,0,.8);if(t.sph(0,1.66,0,.145,"#e9b98f",0,.6,.9,1.1,.95,10),t.sph(0,1.73,.03,.155,["#2a1c14","#17151a","#6b3f22"][n%3],0,.7,.95,.85,1,10),n%2){t.beam([.26,1.05,0],[.2,2.15,0],.035,"#ddd");let r=new Zn(.72,.3,8,1,!0);t.geo(r,["#eaf4ff","#ff8aa8","#ffd36b","#1f2430"][(n>>1)%4],0,.4,new re().makeTranslation(.2,2.14,0)),t.geo(new Zn(.72,.3,8,1,!0).scale(-1,1,1),"#9aa6b4",0,.5,new re().makeTranslation(.2,2.13,0))}return t.done()}function U3(n){let e=new De,t="#f4efe2",i="#2a2522";e.sph(0,.62,0,.36,t,0,.95,.95,.85,1.35,10);for(let s=0;s<11;s++){let r=s*2.4;e.sph(xe(r)*.24,.66+.16*F(r*1.3),-.38+s*.076,.2,t,0,.95,1,1,1,6)}e.sph(0,.82,-.56,.15,i,0,.7,.85,1.05,1.35,9),e.sph(0,.95,-.46,.15,t,0,.95,1,.8,1,7);for(let s of[-1,1]){e.sph(s*.17,.86,-.5,.07,i,0,.7,1.4,.5,.7,6),e.sph(s*.075,.87,-.7,.022,"#fff",1.1,.3,1,1,1,5);for(let r of[-.26,.26])e.beam([s*.17,.02,r+(n?s:-s)*.08],[s*.17,.45,r],.085,i,0,.8)}return e.done()}function z3(n){let e=new De,t=2.3;e.box(0,-.2,0,t,.5,1.5,"#b5533c",0,.8),e.box(0,.25,0,t-.1,.95,1.25,"#3f7a35",0,.9);for(let i=0;i<16;i++)e.sph(-t/2+.18+i%8*.275,.62+(i>7?.48:0)+.08*F(i*2.1),.62*(i>7?.55:1),.2,[["#e07ab4","#f2a6cc"],["#6f8fe0","#b48ae0"],["#fff0f4","#ffd36b"]][n%3][i%2],0,.8,1,.9,.8,6);return e.box(-t/2+.05,1.2,.66,.06,.06,.06,"#fff"),e.done()}function F3(){let n=new De;for(let e of[-.42,.42]){let t="#f4f0e8";n.sph(e,1.15,3-.2,.3,t,0,.5,.95,1,2.1,12),n.beam([e,1.3,3+.35],[e,1.95,3+.78],.24,t,0,.5),n.sph(e,2.02,3+.98,.14,t,0,.5,.8,.9,1.9,10),n.beam([e,1.55,3+.32],[e,2.1,3+.66],.13,"#c99a4a",0,.8),n.sph(e,2.28,3+.8,.08,"#c8352a",0,.7,.7,2,.7,7);for(let s of[-1,1])for(let r of[-.55,.35])n.beam([e+s*.14,1,3-.15+r],[e+s*.14,.05,3-.15+r+s*(r>0?.35:-.3)],.11,t,0,.5)}n.beam([0,.95,.6],[0,1.05,2.8],.09,"#6b4528");for(let e of[-1,1]){n.geo(new Jt(.52,.07,7,20).rotateY(q/2),"#8a5a30",0,.7,new re().makeTranslation(e*.78,.55,-.3));for(let t=0;t<4;t++){let i=t*q/4;n.beam([e*.78,.55-F(i)*.5,-.3-xe(i)*.5],[e*.78,.55+F(i)*.5,-.3+xe(i)*.5],.05,"#c99a4a")}}return n.geo(new ut(.66,.56,1,16,1,!1,-q/2,q),"#b0342a",0,.3,new re().makeTranslation(0,1,-.1)),n.box(0,.5,-.35,1.2,.1,1,"#6b4528"),n.geo(new Jt(.66,.05,6,18,q).rotateX(q/2),"#ffc64a",0,.15,new re().makeRotationY(q).setPosition(0,1.5,-.1)),n.sph(0,1.5,-.4,.26,"#c99a4a",0,.25,1,1.35,.8,10),n.sph(0,2.02,-.38,.17,"#e0a878",0,.6,1,1.1,1,10),n.sph(0,2.1,-.4,.185,"#d8a53a",0,.15,1,.95,1.05,12),n.sph(0,2.32,-.42,.09,"#c8352a",0,.7,.6,1.2,2.6,8),n.quad([-.35,1.9,-.62],[.35,1.9,-.62],[.5,.8,-1.35],[-.5,.8,-1.35],"#b0342a",0,.9).quad([.35,1.9,-.61],[-.35,1.9,-.61],[-.5,.8,-1.34],[.5,.8,-1.34],"#b0342a",0,.9),n.done()}var O3=()=>{let n=new De;for(let e of[-1,1]){let t=[[0,.04,-1.1],[0,.04,-.55],[e*1,.04,.45],[e*1,.04,-.1]];n.quad(...e>0?t:t.reverse(),"#ff3a2a",2.25,.6)}return n.done()},B3=()=>{let n=new De;for(let e=0;e<2;e++)for(let t=0;t<12;t++)n.quad([-5.8+t*1,.025,-e*7],[-5.3+t*1,.025,-e*7],[-5.3+t*1,.025,-e*7-4.5],[-5.8+t*1,.025,-e*7-4.5],"#f4f2ea",0,.8);return n.done()},Zs=(n,e)=>{var t;return(t=Rd[n])!=null?t:Rd[n]=e()},k3={paris:"metro",tokyo:"foule",ny:"ruee",sf:"lacets",lisboa:"poursuite",bretagne:"foule",roma:"poursuite"},oa=["deck","mega","mom","tun","deck","mega","deck"],Jd=(n,e)=>!xs.some(t=>t.b>n-6&&t.a<e+6),Om=(n,e,t)=>{for(let i of Ss){let s=i.userData;s.pk&&s.pk<=2&&s.s>n&&s.s<e&&(t!=2||s.pk==2)&&(i.visible=!1)}};function V3(){var s,r,o,a;let n=oa[pe.se%oa.length];n=="mom"?(n=k3[vt],n=="metro"&&(n="tun")):n=="tun"&&vt=="paris"&&(n="deck");let e=pe.row,t=(c,l)=>{let f={t:c,s:e,x:0,h:0,w:9,y0:0,y1:0,nb:1,...l};return rn.push(f),f},i=bt(27,13+(e-200)*.0055);if(n=="deck"){let c=ra();if(pe.path)for(let h of[14,28,42])pe.path.push([e+h,c]);let l=ff(Zs("dk"+vt,()=>P3(vt)),Qt,e,Lt(c));t("deck",{q:l,x:Lt(c),l:c,s:e,e:e+Gt.dn});let f=c==1?Pe([0,2]):1;for(let[h,u]of[[9,.9],[22,.9],[35,.9]])for(let d=0;d<3;d++)d!=c&&d!=f&&qe()<u&&Qr(Pe(["big","car","col"]),d,e+h);Qr(Pe(["low","high"]),f,e+17);for(let h=0;h<15;h++)ji(e+7+h*1.9,Lt(c)+(h%2?.42:-.42),Gt.h+.5);for(let h=0;h<6;h++)ji(e+36+h*1.5,Lt(c),yp(36+h*1.5-.4)+.55);if(qe()<.6){let h=Pe(["sh","ju","go"]),u=mn(We.pu[h],Qt,e+33,Lt(c),Gt.h+.85,0,{cast:!1});u.userData.y=Gt.h+.85,u.userData.pu=h,Li.push(u)}return pe.row+=Gt.dn+i*1.1,1}if(n=="mega"){let c=e+Ri.L+i*2;if(!Jd(e,c+20))return 0;let l=ff(Zs("mg"+vt,()=>I3(vt)),Qt,e);t("mega",{q:l,e:e+Ri.L}),Om(e-2,c+22,2),pe.f=$e((s=pe.f)!=null?s:1,0,2);let f=pe.f;for(let h=0;h<20;h++){let u=.12+h*.078;h%5==4&&(f=$e(f+(f==0?1:f==2?-1:Pe([-1,1])),0,2)),ji(e+Ri.L+i*u,Lt(f),Ri.h+.5+14.5*u-9*u*u)}return pe.f=f,(r=pe.path)==null||r.push([e,f]),pe.row+=Ri.L+i*2.15+10,1}if(n=="tun"){if(!Jd(e,e+62))return 0;if(ff(Zs("tn"+vt,()=>L3(vt)),Qt,e),Om(e-3,e+64),t("tun",{e:e+60}),vt=="paris"){let c=new ke(Zs("rame",D3),Qt);t("train",{q:c,s:e+74,x:-5.1,v:13,w:0,h:0}),c.visible=!1,Pt.add(c)}return 0}if(n=="foule"){let c=[],l=vt=="bretagne";l||ff(Zs("zeb",B3),Qt,e-1,0,!1);for(let f=0;f<(l?15:16);f++){let h=[0,1].map(g=>Zs((l?"mt":"ps"+f%8)+g,()=>l?U3(g):N3(f%8,g))),u=new ke(h[0],Qt),d=qe()<.5?-1:1;u.castShadow=!0,Pt.add(u),c.push({q:u,f:h,d,x:se(-6,6),s:e+se(0,11.5),v:se(.9,1.6)*(l?.6:1),ph:qe()*6,y:0,vy:0,out:0})}t("foule",{a:c,s:e+5.5,mo:l});for(let f=0;f<8;f++)ji(e-1+f*1.7,Lt(G3()),.5);return pe.row+=i*1.1+14,1}if(n=="ruee"){t("titre",{m:"Heure de pointe !",f:"klax"});for(let c=0;c<6;c++){let l=ra();for(let f=0;f<3;f++)if(f!=l&&(c%2||qe()<.7)){let h=Qr("car",f,pe.row);h.q.geometry=We.car[0],h.q.userData.lod=Ec.get(We.car[0]),h.mv=8.5}for(let f=0;f<3;f++)ji(pe.row+f*1.6,Lt(l),.5);pe.row+=i*1+4}return 1}if(n=="lacets"){t("titre",{m:"Les lacets de Lombard !"});for(let c=0;c<7;c++){let l=(o=pe.f)!=null?o:1;pe.f=l==0||l==2?1:Pe([0,2]),((a=pe.path)!=null?a:pe.path=[]).push([pe.row,pe.f]);for(let f=0;f<3;f++)if(f!=pe.f){let h=mn(Zs("ha"+(c+f)%3,()=>z3((c+f)%3)),Qt,pe.row,Lt(f),0,0,{pitch:1});ma(h,2.5,1.9),rn.push({q:h,s:pe.row,x:Lt(f),h:.75,w:.95,y0:0,y1:2.2,t:"car",mv:0})}for(let f=0;f<4;f++)ji(pe.row-1+f*1.4,Lt(pe.f),.5);pe.row+=i*.86+3}return 1}if(n=="poursuite"){let c=[Le(qe()*3)];for(;c.length<3;){let l=Le(qe()*3);l!=c[c.length-1]&&c.push(l)}t("chasse",{l:c,ro:vt=="roma"});for(let l=0;l<6;l++)for(let f=0;f<4;f++)ji(e+i*(.8+l*1)+f*1.5,Lt((c[l>>1]+1+(l&1))%3),.5);return pe.row+=i*7.2,1}return 0}var G3=()=>{var n;return(n=pe.f)!=null?n:1};function H3(){if(!Vd)return Bm();let n=Ms;Ms=Vd;try{Bm()}finally{Ms=n}}function Bm(){if(pe.sp==null&&(pe.sp=j+150,pe.se=0,pe.tr=0),pe.row>pe.sp&&pe.n>4){let n=pe.row,e=V3(),t=e||oa[pe.se%oa.length]=="tun"||oa[pe.se%oa.length]=="mom"&&vt=="paris";if(e||t&&Jd(n,n+62)||++pe.tr>12?(pe.se++,pe.tr=0,pe.sp=pe.row+(e?85+qe()*45:110)):pe.sp=pe.row+1,e)return}$3()}var Vn=null,gc=0,ea=0;function W3(n){let e=j-n.s;return le(ht-n.x)<1.18&&e>-.2&&e<Gt.dn?yp(e):null}function km(n){return rn.some(e=>e.t=="deck"&&e.l==n&&j>e.s+.8&&j<e.e-1&&yp(j-e.s)-ct>.75)}function q3(n){gc=Me(0,gc-n);for(let e of rn){let t=j-e.s;if(e.t=="deck"){if(!e.said&&t>-38&&(e.said=1,Ot(e.l==1?"Raccourci au milieu !":e.l?"Raccourci \xE0 droite !":"Raccourci \xE0 gauche !")),!e.up&&t>Gt.up&&t<Gt.top&&ct>1.8&&le(ht-e.x)<1.1&&(e.up=1,zn(60,4),Ot("Sur les toits !")),e.up&&!e.dn&&t>Gt.top&&ct<Gt.h&&le(ht-e.x)<1.1&&(e.dn=1,zn(80,5),Ot("Les escaliers !")),e.dn&&t<Gt.dn&&!Dt&&le(ht-e.x)<1.1){let i=Le((t-Gt.top)*1.05);i!=e.k&&(e.k=i,rt("marche"),ns+=1.1,fi=Me(fi,.07))}}else if(e.t=="mega")!e.said&&t>-30&&(e.said=1,Ot("Tremplin g\xE9ant !")),!e.x9&&t>Ri.L-.6&&(e.x9=1,ct<4&&(Ln=14.5,ct=Me(ct,Ri.h),Dt=!0,Di=!0,gc=2.2,rt("jump"),rt("up"),rt("bark"),zn(100,5),Ki("trick",0),Ot("M\xE9ga saut !")));else if(e.t=="tun")!e.x9&&t>-2&&(e.x9=1,vt!="paris"&&Ot("Passage secret !"));else if(e.t=="titre")!e.x9&&t>-26&&(e.x9=1,Ot(e.m),e.f&&rt(e.f));else if(e.t=="train"){if(t>-190){e.g||(e.g=1),t>-62&&!e.said&&(e.said=1,Ot("Le m\xE9tro !"),rt("metro")),t>-70&&(e.s-=e.v*n);let i=e.q,s=e.s;i.visible=t>-75&&t<14,i.position.set(dt(s)+e.x,yt(s),-s),i.rotation.order="YXZ",i.rotation.y=-In(is(s)),i.rotation.x=In(yi(s)),t>16&&!e.x9&&(e.x9=1,Pt.remove(i))}}else if(e.t=="foule"){if(t>-70)for(let i of e.a){if(i.out)i.out+=n,i.vy-=17*n,i.y=Me(0,i.y+i.vy*n),i.out<.55&&(i.x+=i.d*n*6.5);else{i.x+=i.d*i.v*n,le(i.x)>6.6&&(i.d*=-1);let r=i.s-j;r<6.5&&r>-1&&le(i.x-ht)<1.5&&ct<2.4&&(i.out=.01,i.d=i.x>=ht?1:-1,i.vy=5.5,e.x9?zn(20,1):(e.x9=1,zn(150,8),rt(e.mo?"bee":"foule"),rt("bark"),Ot(e.mo?"B\xEA\xEA\xEA\xEA !":"Pardon, pardon !")))}let s=i.q;s.geometry=i.f[Le(ft.uT.value*(e.mo?3.2:4)+i.ph)&1],s.position.set(dt(i.s)+i.x,yt(i.s)+i.y+(i.x*i.x>41?.17:0),-i.s),s.rotation.y=(i.out&&e.mo?i.d*-1.9:i.d*(e.mo?-q/2:q/2))-In(is(i.s)),X3(i.s)&&(s.visible=!1)}if(t>20&&!e.gone){e.gone=1;for(let i of e.a)Pt.remove(i.q)}}else if(e.t=="chasse"&&!e.x9&&t>-6){e.x9=1,Vn={l:e.l,i:0,t:0,ro:e.ro,q:new ke(Zs("ch"+vt,()=>e.ro?F3():We.big),Qt)},Vn.q.castShadow=!0,Vn.q.visible=!1,Pt.add(Vn.q),Vn.m=new ln;for(let i=0;i<10;i++)Vn.m.add(new ke(Zs("al",O3),Qt));Vn.m.visible=!1,Pt.add(Vn.m),Ot(e.ro?"Un char fou derri\xE8re toi !":"Le tram a perdu ses freins !"),rt(e.ro?"galop":"cloche")}}if(Vn){let e=Vn;e.t+=n;let t=e.l[e.i],i=1.7,s=j-26+(e.t-i)*17;if(e.t<i+.4){e.w||(e.w=1,rt(e.ro?"galop":"cloche"),e.i&&Ot(t==1?"Attention au milieu !":t?"Attention \xE0 droite !":"Attention \xE0 gauche !"));let o=e.m;o.visible=!0,o.children.forEach((a,c)=>{let l=j+3+c*2.6+e.t*14%2.6;a.position.set(dt(l)+Lt(t),yt(l),-l),a.rotation.order="YXZ",a.rotation.y=-In(is(l)),a.rotation.x=In(yi(l)),a.visible=(Le(e.t*9)+c)%3!=0})}else e.m.visible=!1;let r=e.q;r.visible=e.t>i&&s>j-11,r.position.set(dt(s)+Lt(t),yt(s),-s),r.rotation.order="YXZ",r.rotation.y=(e.ro,q-In(is(s))),r.rotation.x=-In(yi(s)),!e.hit&&le(s-j)<3&&le(ht-Lt(t))<1.35&&ct<3&&Qi<=0&&(e.hit=1,Y3({q:null})),!e.ok&&s-j>4&&(e.ok=1,e.hit||(zn(120,6),Ot("Esquiv\xE9 !"),rt("up"))),s>j+75&&(e.i++,e.t=0,e.w=e.hit=e.ok=0,e.i>=e.l.length&&(Pt.remove(e.q,e.m),Vn=null))}}var X3=n=>n<j-8;function Y3(n){var e;if(vn>0||Sn.sh>0){vn<=0&&(Sn.sh=0,Qi=1.4,Ot("Bouclier !")),rt("box"),fi=.25;return}if(--Ts>0){Qi=2,Pi=0,Mr=0,It*=.7,ns+=2.5,fi=.3,xa(),rt("crash"),Ot(Ts==1?"Derni\xE8re vie !":"A\xEFe !");try{(e=navigator.vibrate)==null||e.call(navigator,40)}catch{}}else xa(),Tp()}function Z3(){for(let n of rn){if(n.t=="foule")for(let e of n.a)Pt.remove(e.q);n.t=="train"&&Pt.remove(n.q)}Vn&&(Pt.remove(Vn.q,Vn.m),Vn=null),gc=0}function $3(){let n=pe.row,e=pe.n++,t=bt(27,13+(n-200)*.0055),i=$e((n-200)/1500),s=e<4?["pig","ramp","box","rail"][e]:Pe(["","","","","ramp","rail","box","pig"]);if(s=="rail"){let a=ra(),c=mn(We.rail,Qt,n+7,Lt(a),0,0,{pitch:1});ma(c,1,13.5),rn.push({q:c,s:n+7,x:Lt(a),h:7,w:.7,t:"rail",y0:0,y1:0});for(let l of[0,1,2])l!=a&&qe()<.75&&Qr(Pe(["big","car","col","low"]),l,n+se(3,9));for(let l=0;l<8;l++)ji(n+3+l*1.45,Lt(a),1.25);pe.row+=t*Te(1.4,1.1,i)+20;return}if(s=="box"||s=="pig"){let a=ra();if(s=="box"){let c=mn(We.box,Qt,n,Lt(a),0,0,{pitch:1});ma(c,2.5,1.2),rn.push({q:c,s:n,x:Lt(a),h:.5,w:.95,t:"box",y0:0,y1:1.7})}else{let c=[];for(let l=0;l<9;l++)c.push(mn(We.pig,Qt,n+se(-2,2),Lt(a)+se(-1,1),0,se(0,6),{pitch:0}));rn.push({q:c[0],a:c,s:n,x:Lt(a),h:2,w:1.2,t:"pig",y0:0,y1:0})}for(let c of[0,1,2])c!=a&&qe()<.55+.35*i&&Qr(Pe(["big","car","low","high"]),c,n+se(-2,2));for(let c=0;c<4;c++)ji(n+4+c*1.6,Lt(a),.5);pe.row+=t*Te(1.35,1.05,i)+7;return}if(s=="ramp"){let a=ra(),c=mn(We.ramp,Qt,n,Lt(a),0,0,{pitch:1});rn.push({q:c,s:n,x:Lt(a),h:1.5,w:1,t:"ramp",y0:0,y1:0});for(let l of[0,1,2])l!=a&&Qr(qe()<.5?"big":"car",l,n+5);for(let l=0;l<11;l++){let f=.1+l*.098;ji(n+1.5+t*f,Lt(a),1.6+10*f-9*f*f)}pe.row+=t*1.15+24;return}let r=ra(),o=[0,1,2].map(a=>a==r?qe()<.38+.3*i?Pe(["low","high"]):"":qe()<.62+.3*i?Pe(["big","car","col","low","high","car"]):"");if(o.forEach((a,c)=>a&&Qr(a,c,n)),e%13==9){let a=mn(We.ball,Qt,n-9,Lt(r),.8,0,{cast:!1});a.userData.y=.8,a.userData.mag=1,Li.push(a)}else if(e%13==1&&e>3||e%13==11){let a=Pe(["sh","ju","go"]),c=mn(We.pu[a],Qt,n-9,Lt(r),.85,0,{cast:!1});c.userData.y=.85,c.userData.pu=a,Li.push(c)}else if(e%13==5){let a=mn(We.treat,Qt,n-9,Lt(r),.75,0,{cast:!1});a.userData.y=.75,a.userData.tr=1,Li.push(a)}else{let a=o[r];for(let c=0;c<5;c++){let l=(c-2)*2.3;ji(n+l,Lt(r),a=="low"?1.95-l*l*.05:.5)}}pe.row+=t*Te(1.5,1.12,i)+7}var et,js,wr,Js=!1,lt=0,Tn=0,fn=n=>440*pn(2,(n-69)/12);function Kd(){if(et)return et.resume();try{et=new(window.AudioContext||window.webkitAudioContext),js=et.createGain(),js.gain.value=Js?0:.55;let n=et.createDynamicsCompressor();js.connect(n).connect(et.destination);let e=et.createBuffer(1,et.sampleRate*2,et.sampleRate),t=e.getChannelData(0);for(let o=0;o<t.length;o++)t[o]=qe()*2-1;et.nb=e;let i=et.createBufferSource();i.buffer=e,i.loop=!0;let s=et.createBiquadFilter();s.type="bandpass",s.frequency.value=300,s.Q.value=.7;let r=et.createGain();r.gain.value=0,i.connect(s).connect(r).connect(js),i.start(),wr={f:s,g:r},lt=et.currentTime+.1,J3()}catch{et=null}}function xt(n,e,t,i="triangle",s=.2,r,o){let a=et.createOscillator(),c=et.createGain();a.type=i,a.frequency.setValueAtTime(e,n),r&&a.frequency.exponentialRampToValueAtTime(r,n+t),c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(s,n+.012),c.gain.exponentialRampToValueAtTime(8e-4,n+t);let l=a;if(o){let f=et.createBiquadFilter();f.type="lowpass",f.frequency.value=o,a.connect(f),l=f}l.connect(c).connect(js),a.start(n),a.stop(n+t+.05)}function Vt(n,e,t,i,s="highpass"){let r=et.createBufferSource(),o=et.createBiquadFilter(),a=et.createGain();r.buffer=et.nb,o.type=s,o.frequency.value=t,a.gain.setValueAtTime(i,n),a.gain.exponentialRampToValueAtTime(8e-4,n+e),r.connect(o).connect(a).connect(js),r.start(n,qe()),r.stop(n+e)}var Df=null;async function J3(){if(!(!window.NEWT_BARK||Df))try{let n=await fetch(window.NEWT_BARK);n.ok&&(Df=await et.decodeAudioData(await n.arrayBuffer()))}catch{}}var uf=0,Vm=0,K3={marche(){let n=et.currentTime;Vt(n,.06,900,.35,"bandpass"),xt(n,150,.06,"square",.05,90)},klax(){let n=et.currentTime;for(let e of[0,.22,.5])for(let t of[392,494])xt(n+e,t,e==.5?.4:.15,"sawtooth",.06,0,1800)},cloche(){let n=et.currentTime;for(let e=0;e<5;e++)jd(n+e*.17,1050,.15)},galop(){let n=et.currentTime;for(let e=0;e<14;e++)Vt(n+e*.11+(e%3==2?.03:0),.05,420,.5,"bandpass");xt(n+.1,520,.5,"sawtooth",.06,880,2200)},metro(){let n=et.currentTime;Vt(n,2.2,240,.8,"lowpass"),Vt(n+.4,1.6,1800,.1,"bandpass");for(let e=0;e<8;e++)Vt(n+.3+e*.2,.05,600,.3,"bandpass")},foule(){let n=et.currentTime;for(let e=0;e<6;e++)xt(n+e*.05,se(320,620),.18,"sawtooth",.035,se(420,760),1500)},bee(){let n=et.currentTime;for(let[e,t]of[[0,330],[.28,392],[.62,300]])for(let i=0;i<6;i++)xt(n+e+i*.045,t*(i%2?1.06:1),.06,"sawtooth",.09,0,1700)},plouf(){let n=et.currentTime;Vt(n,.32,ei=="neige"?700:1500,.5,"bandpass"),Vt(n+.04,.2,ei=="neige"?300:3200,.25,"lowpass")},miaou(){let n=et.currentTime;xt(n,620,.16,"sawtooth",.1,900,1900),xt(n+.14,900,.34,"sawtooth",.11,480,1700)},pig(){let n=et.currentTime;for(let e=0;e<9;e++)Vt(n+e*.055,.05,900+e*90,.32*(1-e/11),"bandpass");for(let e of[0,.16])xt(n+e,420,.16,"sine",.1,330)},box(){let n=et.currentTime;Vt(n,.22,420,1,"lowpass"),Vt(n+.05,.18,1300,.35,"bandpass"),xt(n,140,.16,"square",.1,60)},grind(){let n=et.currentTime;Vt(n,.24,3600,.16,"bandpass"),xt(n,fn(62+Pi%5*2),.2,"sawtooth",.03,0,2400)},bone(){let n=et.currentTime;uf=n-Vm<.6?bt(uf+1,12):0,Vm=n,xt(n,fn(76+[0,2,4,7,9,12,14,16,19,21,24,26,28][uf]),.22,"sine",.22),xt(n,fn(88+uf),.1,"triangle",.06)},jump(){let n=et.currentTime;Vt(n,.09,1800,.4),xt(n,160,.1,"square",.06,90),xt(n+.02,300,.22,"sine",.12,620)},land(){let n=et.currentTime;Vt(n,.12,500,.5,"lowpass"),Vt(n,.06,2500,.2)},bark(){let n=et.currentTime;if(Df){let e=et.createBufferSource(),t=et.createGain();e.buffer=Df,t.gain.value=1,e.connect(t).connect(js),e.start();return}for(let e of[0,.17])xt(n+e,520,.12,"sawtooth",.3,260,1700),Vt(n+e,.08,900,.2,"bandpass")},crash(){let n=et.currentTime;Vt(n,.4,700,.9,"lowpass"),xt(n,220,.35,"square",.12,60),xt(n+.35,700,.4,"sine",.2,380)},up(){let n=et.currentTime;[0,4,7,12,16].forEach((e,t)=>xt(n+t*.06,fn(72+e),.25,"triangle",.2))}},rt=n=>{if((n=="bark"||n=="pig")&&(_r=.42),n=="crash"&&(jr=1),et&&!Js)try{K3[n]()}catch{}},j3=[[45,57,60,64],[45,57,60,64],[50,57,62,65],[45,57,60,64],[40,56,59,62],[40,56,59,62],[45,57,60,64],[52,56,59,64]],Q3=[76,,74,72,71,72,69,,,64,69,72,74,,77,76,74,72,76,,,72,,69,71,,68,71,74,77,76,,74,71,68,64,69,,72,76,,72,71,,68,64,,],e5=[[41,60,63,68],[41,60,63,68],[46,62,65,68],[48,58,64,67]],Gm=[0,,,0,,12,,10,0,,,7,,10,12],hf=[76,2,76,2,76,4,76,2,76,2,76,4,76,2,79,2,72,3,74,1,76,8,77,2,77,2,77,3,77,1,77,2,76,2,76,2,76,1,76,1,76,2,74,2,74,2,76,2,74,4,79,4,76,2,76,2,76,4,76,2,76,2,76,4,76,2,79,2,72,3,74,1,76,8,77,2,77,2,77,3,77,1,77,2,76,2,76,2,76,1,76,1,79,2,79,2,77,2,74,2,72,8],R1=[];for(let n=0,e=0;n<hf.length;n+=2)R1[e]=[hf[n],hf[n+1]],e+=hf[n+1];var t5=[[48,60,64,67],[48,60,64,67],[48,60,64,67],[48,60,64,67],[53,60,65,69],[48,60,64,67],[50,62,66,69],[43,59,62,67],[48,60,64,67],[48,60,64,67],[48,60,64,67],[48,60,64,67],[53,60,65,69],[48,60,64,67],[43,59,62,65],[48,60,64,67]],jd=(n,e,t)=>{xt(n,e*2,.5,"sine",t),xt(n,e*5.4,.18,"sine",t*.35)};function n5(n,e){let t=Tn%128,i=t>>3,s=t&7,r=t5[i],o=R1[t],a=Tn>>7&1;if(s%4==0&&xt(lt,fn(s?r[0]+7-(i==7||i==14?12:0):r[0]),n*3,"triangle",.24),s%2==1)for(let c of r.slice(1))xt(lt,fn(c),n*.8,"triangle",.05);Vt(lt,.05,7200,s%2?.05:.1),s%2==0&&Vt(lt+.03,.04,9e3,.05),o&&(jd(lt,fn(o[0]+(a&&e>1?12:0)),.13),e>2&&xt(lt,fn(o[0]-(i==4||i==12?4:3)),n*o[1]*.9,"triangle",.07)),e>1&&(s%4==0&&xt(lt,120,.14,"sine",.4,48),s%4==2&&Vt(lt,.1,1900,.16,"bandpass")),e>3&&s%2==1&&jd(lt,fn(r[1+Tn%3]+24),.05)}var i5=[69,72,76,81,80,81,83,81,80,77,76,,74,77,81,77,74,72,71,74,72,71,69,,69,72,76,81,83,84,86,84,83,81,80,,77,76,74,76,74,72,71,68,71,69,,],Hm=[45,45,50,45,45,45,50,45];function s5(n,e,t){let i=Tn%48,s=Le(i/6),r=i%6,o=i5[i],a=Le(Tn/48)&1?12:0,c=[[57,60,64],[56,59,64],[57,62,65],[57,60,64],[57,60,64],[56,59,64],[57,62,65],[57,60,64]][s];if(r%3==0&&xt(lt,fn((r?Hm[s]+7:Hm[s])+e-(s==1||s==5?1:0)),n*2.2,"triangle",.26),r%3)for(let l of c)xt(lt,fn(l+e),n*.7,"triangle",.05);if(o)for(let l=0;l<3;l++)for(let f of[1,2.003])xt(lt+l*n/3,fn(o+e+(t>2?a:0))*f,n*.42,"triangle",(l?.07:.11)*(f>1?.45:1));Vt(lt,.04,7600,r%3==0?.13:.06),r%3==0&&Vt(lt,.09,2300,.13,"bandpass"),t>1&&r==0&&xt(lt,120,.13,"sine",.4,48),t>3&&r==5&&Vt(lt+n*.5,.04,8200,.1),Tn++,lt+=n}var Wm=[74,,77,76,74,,72,74,69,,72,74,76,,74,,74,,77,76,74,,72,74,69,72,71,69,67,,69,,81,,79,77,76,,77,79,76,74,72,74,76,,72,,74,,77,76,74,72,71,72,69,72,71,67,69,,62],r5=[38,38,45,38,41,36,45,38];function o5(n,e,t){let i=Tn%64,s=i>>3,r=i&7,o=Tn>>6&1,a=lt+(r%2?.018:0),c=(f,h,u)=>{for(let d of[1,1.006])xt(a,f*d,h,"sawtooth",u,0,3400);xt(a,f*2,h,"square",u*.35,0,4200)};if(i%16==0)for(let f of[50,57])for(let h of[1,1.004])xt(lt,fn(f+e)*h,n*16,"sawtooth",.018,0,900);r%4==0&&xt(lt,fn(r5[s]+e),n*2.6,"triangle",.24);let l=Wm[i];if(l){let f=Wm[(i+1)%64]?n*.95:n*1.9;if((s%4<2||t>1)&&c(fn(l+e),f,.04),s%4>1||t>2)for(let h of[1,1.008])xt(a,fn(l+12+e)*h,f*.9,"square",.018,0,5200)}if((r==0||r==3||r==4)&&xt(lt,120,.13,"sine",r==3?.2:.38,48),(r==2||r==6)&&Vt(lt,.09,1700,.15,"bandpass"),Vt(lt,.035,7e3,r%2?.04:.08),t>3&&r%2&&Vt(lt,.03,3200,.08),r%4==2)for(let f of[57,62,o?65:64])xt(lt,fn(f+e),n*.8,"triangle",.045);Tn++,lt+=n}function a5(){if(!et||Js||ro||po||ot=="menu")return;let n=et.currentTime;for(lt<n-.3&&(lt=n+.05);lt<n+.18;){let e=pt.key,t=ot=="play"?bs():1,i=1-.04*(t-1)-(vn>0?.06:0);if(os&&ei=="neige"){let s=.138*i;n5(s,t),Tn++,lt+=s;continue}if(pt.mus=="breizh"){o5(.172*i,e,t);continue}if(pt.mus=="taran"){s5(.142*i,e,t);continue}if(pt.mus=="valse"){let s=.155*i,r=Le(Tn/6)%8,o=Tn%6,a=j3[r];if(o==0&&xt(lt,fn(a[0]+e),.42,"triangle",.26),o==2||o==4)for(let l of a.slice(1))xt(lt,fn(l+e),.13,"sawtooth",.035,0,1500),xt(lt,fn(l+e)*1.006,.13,"sawtooth",.03,0,1500);let c=Q3[Tn%48];if(c){for(let l of[1,1.007,.994])xt(lt,fn(c+e)*l,.27,"sawtooth",.035,0,2600);t>2&&xt(lt,fn(c+e+(r==4||r==5?3:4)),.24,"triangle",.05)}t>1&&o%2==0&&Vt(lt,.04,o?6500:3e3,o?.07:.14),t>3&&o%3==0&&xt(lt,120,.12,"sine",.35,48),Tn++,lt+=s}else{let s=.145*i,r=Le(Tn/16)%4,o=Tn%16,a=e5[r];if((o%8==0||o==10)&&xt(lt,130,.16,"sine",.5,45),o%8==4&&(Vt(lt,.14,1500,.22,"bandpass"),Vt(lt,.09,4e3,.1)),Vt(lt,.035,8e3,o%4==2?.1:.045),Gm[o]!=null&&xt(lt,fn(a[0]+e+Gm[o]),.2,"sawtooth",.2,0,520),[3,6,11,14].includes(o))for(let c of a.slice(1))xt(lt,fn(c+e),.09,"square",.035,0,2200);t>3&&o%2==1&&Vt(lt,.03,9500,.06),t>2&&o==14&&Vt(lt,.1,1800,.18,"bandpass"),(pt.sc||t>2||Le(Tn/64)&1)&&[0,3,6,8,12].includes(o)&&xt(lt,fn(72+e+(pt.sc||[0,3,5,7,10,12])[Le(uo(Tn%128,3)*6)]),.2,"triangle",.1),Tn++,lt+=s*(o%2?.86:1.14)}}}var Rn=null,Qd=4,ic=-10,_s=0,Pi=0,Mr=0,Ts=3,Qi=0,Ai=0,sa="",aa=0,Ii=!1,Mf=0,Di=!1,Ic=[],Pd=0,Nt=null,xc=0,j=200,ot="menu",Er=!0,po=!1,Ci=1,ht=0,ct=0,Ln=0,Dt=!1,eo=0,ms=0,It=5,Gn=0,Sr=0,vn=0,oo=0;var to=0,ts=0,ys=0,fi=0,wf=0,df=0,P1=200,ha={},I1=0;try{ha=JSON.parse(localStorage.getItem("corgi-best")||"{}")||{}}catch{}var ao={},Mp="";try{ao=JSON.parse(localStorage.getItem("newt-records")||"{}")||{},Mp=localStorage.getItem("newt-nom")||""}catch{}var L1=n=>typeof ao[n]=="string"&&ao[n]?" par "+ao[n]:"",ep=()=>"";function D1(n){if(n=String(n||"").replace(/\s+/g," ").trim().slice(0,12),!(!n||ro)){Mp=n,ao[N1]=n;try{localStorage.setItem("newt-records",JSON.stringify(ao)),localStorage.setItem("newt-nom",n)}catch{}Ie("rf").classList.add("off"),Ie("ob").textContent=ep(),rt("up"),rt("bark")}}var N1="";function c5(){let n=ha[vt];Ie("rl").textContent=n?"Record "+n.toLocaleString("fr-FR")+L1(vt):"avec Newt"}var Fn=(n,e)=>Ie(n).classList.toggle("off",!e);function Ot(n){let e=Ie("msg");e.textContent=n,e.classList.remove("on"),e.offsetWidth,e.classList.add("on")}var Id=[["pig","Disperse % groupes de pigeons",2,1],["trick","R\xE9ussis % figures en l\u2019air",3,2],["bone","Ramasse % os",40,25],["box",os?"Ouvre % piles de cadeaux":"Explose % piles de cartons",2,1],["grind","Glisse % secondes sur les rails",3,2],["near","Fr\xF4le % obstacles",4,3],["cat","Attrape % chat",1,1]];function Nf(){let n=Id[xc%Id.length];Nt={k:n[0],n:n[2]+n[3]*Le(xc/Id.length),v:0,t:n[1]},xc++,wp()}function wp(){let n=e=>e.toLocaleString("fr-FR");Ie("mi").classList.toggle("dj",!!(Nt!=null&&Nt.dj)),Ie("mi").textContent=Nt?(Nt.dj?"D\xE9fi : ":"")+Nt.t.replace("%",n(Nt.n)).replace("pigeons",vt=="bretagne"?"mouettes":"pigeons").replace(/chat$/,Nt.n>1?"chats":"chat")+" \xB7 "+n(bt(Nt.n,Le(Nt.v)))+(Nt.dj&&Nt.n>999?"":"/"+n(Nt.n)):""}function Ki(n,e=1){if(!Nt||Nt.k!=n||ot!="play")return;let t=Le(Nt.v);if(Nt.v+=e,Nt.v>=Nt.n){if(Nt.dj)return A3();let i=Ts<3;i&&Ts++,_s+=300*bs(),Nf(),Ot(i?"Mission r\xE9ussie ! +1 vie":"Mission r\xE9ussie ! +300"),rt("up"),sn(dt(j)+ht,yt(j)+ct+1.2,-j,"#ffd36b",26,4,1,6,3),xa()}else Le(Nt.v)!=t&&wp()}var bs=()=>bt(5,1+Le(Pi/10)),U1=()=>Sn.go>0?2:1;function zn(n,e){_s+=n*bs()*U1();let t=bs();Pi=bt(59,Pi+e),Mr=3.2,bs()>t&&(Ot("Combo \xD7"+bs()+" !"),rt("up"))}function xa(){Ie("lv").innerHTML=[0,1,2].map(n=>`<svg width="24" height="22" viewBox="0 0 24 22" fill="${n<Ts?"#ff6a55":"#2a142088"}"><path d="M12 21C5 15.500 1.500 12 1.500 7.200A5.300 5.300 0 0 1 12 5a5.300 5.300 0 0 1 10.500 2.200C22.500 12 19 15.500 12 21z"/></svg>`).join("")}var Sn={sh:0,ju:0,go:0},fc={mag:["Aimant",9,"#d8f04a"],sh:["Bouclier",25,"#5cc8ff"],ju:["Super-saut",10,"#7be05a"],go:["Croquettes folles",10,"#ffc83a"]};function z1(n){if(Sn[n]=fc[n][1],rt("up"),rt("bark"),Ot({sh:"Bouclier !",ju:"Super-saut !",go:"Croquettes folles !"}[n]),n=="go"){rs=1.2;for(let e of["#ffc83a","#ffe68a","#ff9a3c"])sn(dt(j)+ht,yt(j)+ct+1,-j,e,12,4,1,5,3)}F1()}function F1(){Ie("pw").innerHTML=Object.keys(fc).map(n=>{let e=n=="mag"?aa:Sn[n];return e>0?`<span style="--k:${fc[n][2]}">${fc[n][0]}<i style="width:${100*bt(1,e/fc[n][1])}%"></i></span>`:""}).join("")}var uc=(()=>{let n=new ke(new Bn(1.02,28,18),new Xt({transparent:!0,depthWrite:!1,uniforms:{a:{value:0},t:ft.uT},vertexShader:"varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform float a,t;void main(){float f=pow(1.-abs(dot(n,v)),2.2),h=smoothstep(.93,.99,dot(n,normalize(vec3(-.4,.7,.6))));vec3 c=mix(vec3(.25,.75,1.),vec3(.8,.6,1.),.5+.5*sin(n.y*5.+t*2.));gl_FragColor=vec4(c+h,a*(.06+.62*f+h*.7));}"}));return n.renderOrder=7,n.visible=!1,Pt.add(n),n})(),rs=0,Sf=0,Lc=!1,no=0;function Sp(){if(!(ot!="menu"||vs)){no=1.6,rs=1.1,rt("bark");for(let n=0;n<9;n++)sn(dt(j)+se(-.5,.5),yt(j)+1.2+se(0,.5),-j-.4,Pe(["#ff6a8a","#ff9ab8","#ffd0dc"]),1,.6,1.2,-1.4,.9)}}function l5(n){Ai>0||(Ai=.001,sa=n,rt("jump"))}function f5(n){rt("box");let e=0;for(let[t,i]of qd){let s=new ke(We.gift?We.gift[e++]:We.carton,Qt);s.position.set(dt(n.s)+n.x+t,yt(n.s)+i*.63+.32,-n.s),s.castShadow=!0,Pt.add(s),Ic.push({q:s,v:bn(t*4+se(-2,2),se(4,8),-It-se(1,6)),w:bn(se(-6,6),se(-6,6),se(-6,6)),l:1.6})}sn(dt(n.s)+n.x,yt(n.s)+.8,-n.s,"#e6c896",16,4,.7,6)}function Tf(n){n.x9=1,n.fly=1,n.fv=bn((n.x>=ht?1:-1)*se(4,8),9,-It-9)}function Gf(){if(Rc(vt))return Kd(),b3();Kd();for(let n in Sn)Sn[n]=0;rs=Sf=no=0,Lc=!1,_s=Pi=Mr=Qi=Ai=aa=Mf=0,Ts=3,Ii=Di=!1;for(let n of Ic)Pt.remove(n.q);Ic=[],xc=Le(qe()*3),Nf(),xa(),j=P1=200,Ci=1,ht=ct=Ln=Ks=Kr=pc=_c=da=ns=Gn=0,Dt=!1,eo=ms=0,It=9,Sr=oo=I1=vn=ys=to=ts=0,ot="play",(window.NEWT_SEED!=null||Ui)&&(xc=0,Nf()),Er=!1,po=!1,wf=0,C1(j),En.rotation.set(0,0,0),Ft.rotation.set(0,0,0),Ft.position.set(0,.05,0),Hn.position.set(0,0,0),Hn.rotation.set(0,0,0),Fn("menu",0),Fn("shop",0),vs=!1,Ni&&(Ni=null,er(),Cr()),Fn("over",0),Fn("hud",1),Fn("mi",1),rt("bark"),Tn=0,B1("newt-start",{city:vt,dj:Ui}),Ot("Allez "+Gd+" !"),d5()}function Hf(){rs=no=0,uc.visible=!1,Ui&&(Ui=!1,zc(S1),ss=T1,zi()),vs=!1,Ni&&(Ni=null,Cr()),er(),Fn("shop",0),A1(),w1(),c5(),(nt.w||ha[vt])&&Ie("menu").classList.add("vu"),Ii=Di=!1,Ai=co=Qi=li=0,ot="menu",Er=!0,j=200,It=5,ht=ct=0,Ci=1,ys=0,vn=0,Dt=!1,En.rotation.set(0,0,0),Ft.rotation.set(0,0,0),Ft.position.set(0,.05,0),Hn.position.set(0,0,0),Hn.rotation.set(0,0,0),C1(j),Fn("menu",1),Fn("over",0),Fn("hud",0),Fn("mi",0),Ie("lm").classList.remove("on"),Fn("bar",0),wr&&(wr.g.gain.value=0)}function Tp(n){var e;n&&Tf(n);for(let t of Li)le(t.userData.s-j)<6&&(t.visible=!1);ot="crash",ys=0,Ln=5,fi=.5,rt("crash"),sn(dt(j)+ht,yt(j)+ct+.7,-j,"#ffe27a",26,4.5,1,7,3),sn(dt(j)+ht,yt(j)+ct+.4,-j,"#ffffff",18,3,.6,3);try{(e=navigator.vibrate)==null||e.call(navigator,60)}catch{}}function O1(){let n=Le(oo),e=Le(_s),t=ha[vt]||0,i=e>t;if(Lc=i&&t>0,Lc){rs=9,rt("bark");for(let s of["#ff5a7a","#ffc64a","#4fd08a","#4aa8ff","#b58cff"])sn(dt(j)+ht,yt(j)+1.6,-j+1,s,14,5,1.6,5,4)}if(i&&(delete ao[vt],N1=vt,ha[vt]=e,!ro))try{localStorage.setItem("corgi-best",JSON.stringify(ha))}catch{}nt.w+=Sr,mo(),ot="over",Ie("ot").textContent=Ui&&!Pc&&(Nt!=null&&Nt.dj)?"D\xE9fi manqu\xE9 : "+Le(Nt.v).toLocaleString("fr-FR")+" sur "+Nt.n.toLocaleString("fr-FR"):Ui&&Pc&&nt.day==ho()?"D\xE9fi du jour r\xE9ussi !":i&&t?"Nouveau record pour "+Gd+" !":Pe(["% a pris une gamelle !","M\xEAme pas mal, dit %.","% veut sa revanche !"]).replace("%",Gd),Ie("os").textContent=e.toLocaleString("fr-FR");{let s=vt,r=Sr,o=nt.w;ep=()=>`${n.toLocaleString("fr-FR")} m \xB7 record ${Me(t,e).toLocaleString("fr-FR")}${L1(s)}`+(ro?"":`
+${r} os \xB7 ${o.toLocaleString("fr-FR")} en poche`),Ie("ob").textContent=ep()}{let s=i&&!ro&&!window.NEWT_DUO&&!window.NET;Ie("rf").classList.toggle("off",!s),s&&(Ie("rn").value=Mp)}Fn("hud",0),Fn("mi",0),Ie("lm").classList.remove("on"),Fn("bar",0),Fn("over",1),B1("newt-over",{city:vt,sco:e,dist:n,nb:Sr,dj:Ui,rec:i})}var B1=(n,e)=>dispatchEvent(new CustomEvent(n,{detail:e})),u5={l(){Ci>0&&(km(Ci-1)?(Ks-=5,rt("land"),ns+=.8):Ci--),Dt&&Di&&!ts&&(ts=-1,to=0)},r(){Ci<2&&(km(Ci+1)?(Ks+=5,rt("land"),ns+=.8):Ci++),Dt&&Di&&!ts&&(ts=1,to=0)},u(){if(Dt)l5(Di?"back":"kick");else{let n=Sn.ju>0;Ln=n?11.8:7.5,n&&(Di=!0,sn(dt(j)+ht,yt(j)+ct+.1,-j,"#7be05a",10,2.4,.5,3,.6)),Dt=!0,eo=0,rt("jump"),ts=0}},d(){Dt&&(Ln=bt(Ln,-9)),eo=.85}},Nc=n=>{ot=="play"&&!po&&u5[n]()},hc=null,Ep=Ie("c");addEventListener("touchstart",n=>{let e=n.changedTouches[0];hc=[e.clientX,e.clientY]},{passive:!0});addEventListener("touchmove",n=>{var s,r;if((ot!="menu"||n.target.id!="hr"&&!((r=(s=n.target).closest)!=null&&r.call(s,"#its")))&&n.preventDefault(),!hc)return;let e=n.changedTouches[0],t=e.clientX-hc[0],i=e.clientY-hc[1];Me(le(t),le(i))>26&&(Nc(le(t)>le(i)?t>0?"r":"l":i>0?"d":"u"),hc=null)},{passive:!1});var dc=null;Ep.addEventListener("mousedown",n=>dc=[n.clientX,n.clientY]);addEventListener("mouseup",n=>{if(!dc)return;let e=n.clientX-dc[0],t=n.clientY-dc[1];Me(le(e),le(t))>20&&Nc(le(e)>le(t)?e>0?"r":"l":t>0?"d":"u"),dc=null});addEventListener("keydown",n=>{let e={ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d"," ":"u",q:"l",a:"l",d:"r",z:"u",w:"u",s:"d"}[n.key];if(ot=="play"&&e?(n.preventDefault(),n.repeat||Nc(e)):ot=="over"&&n.key=="Enter"&&n.target.tagName!="BUTTON"&&mp(),n.key=="Escape"&&vs)return ga(!1);(n.key=="Escape"||n.key=="p")&&Wf()});function Wf(n=!po){if(ot!="play")return;po=n,wr&&(wr.g.gain.value=0),Ie("pau").innerHTML=n?'<svg width="22" height="22" fill="currentColor"><path d="M5 3l14 8-14 8z"/></svg>':'<svg width="22" height="22" fill="currentColor"><rect x="4" y="3" width="5" height="16" rx="2"/><rect x="13" y="3" width="5" height="16" rx="2"/></svg>',Ie("pau").setAttribute("aria-label",n?"Reprendre":"Pause");let e=Ie("msg");e.classList.remove("on"),e.textContent="Pause",e.style.opacity=n?1:""}document.addEventListener("visibilitychange",()=>{document.hidden?(Wf(!0),et==null||et.suspend()):et==null||et.resume()});Ep.addEventListener("click",Sp);Ep.addEventListener("touchend",n=>{ot=="menu"&&Sp()},{passive:!0});Ie("pau").onclick=()=>Wf();Ie("snd").onclick=()=>{Js=!Js,js&&(js.gain.value=Js?0:.55),Ie("wav").style.display=Js?"none":"",Ie("snd").setAttribute("aria-label",Js?"Remettre le son":"Couper le son")};Ie("go").onclick=()=>{Gf()};Ie("re").onclick=mp;Ie("rf").onsubmit=n=>{n.preventDefault(),Ie("rn").blur(),D1(Ie("rn").value)};Ie("rn").addEventListener("keydown",n=>n.stopPropagation());Ie("dj").onclick=kf;Ie("bt").onclick=()=>ga(!0);Ie("shx").onclick=()=>ga(!1);Ie("buy").onclick=vp;Ie("tabs").onclick=n=>{let e=n.target.closest("button");e&&gp(e.dataset.t)};Ie("its").onclick=n=>{let e=n.target.closest("button");e&&xp(e.dataset.k)};mo();Cr();Ie("hm").onclick=Hf;Ie("cities").innerHTML=t1.map(n=>`<button id="${n}">${Qn[n].n}<small></small></button>`).join("");var qm=n=>`${Le(n)}h${String(Le(n%1*60+.01)).padStart(2,"0")}`;function zi(n=!0){let e=ss!=null?ss:Um(vt);Ie("hh").value=qm(e),ss==null&&(Ie("hr").value=e);for(let t in Qn)Ie(t).querySelector("small").textContent=Rc(t)?Qn[t].lock.toLocaleString("fr-FR")+" os":"il est "+qm(Um(t));s3(e,n)}function Uc(n){vt=n,pt=Qn[n];for(let e in Qn)Ie(e).setAttribute("aria-pressed",e==n);zi(),Hf()}for(let n in Qn)Ie(n).onclick=()=>Uc(n);Ie("hr").oninput=n=>{ss=+n.target.value,zi(!1)};Ie("hr").onchange=()=>zi();var vc={beau:["Beau temps",'<circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.200 4.200l2.100 2.100M17.700 17.700l2.100 2.100M4.200 19.800l2.100-2.100M17.700 6.300l2.100-2.100"/>'],neige:["Neige",'<path d="M12 2v20M3.300 7l17.400 10M3.300 17L20.700 7M9 3.500l3 2.500 3-2.500M9 20.500l3-2.500 3 2.500"/>'],pluie:["Pluie",'<path d="M12 3c4 5 6 7.500 6 11a6 6 0 0 1-12 0c0-3.500 2-6 6-11z" fill="currentColor"/>']};function zc(n,e){if(ei=n,Ie("wx").innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round">'+vc[n][1]+"</svg>",Ie("wx").setAttribute("aria-label","M\xE9t\xE9o : "+vc[n][0]),Ie("wx").title=vc[n][0],d3.visible=n=="neige",p3.visible=n=="pluie",er(),e)try{localStorage.setItem("corgi-wx",n+(os?"-n":""))}catch{}}Ie("wx").onclick=()=>{let n=Object.keys(vc);zc(n[(n.indexOf(ei)+1)%3],1),zi()};try{let n=localStorage.getItem("corgi-wx")||"";vc[n.replace("-n","")]&&(!os||n.endsWith("-n"))&&(ei=n.replace("-n",""))}catch{}zc(ei);Ie("now").onclick=()=>{ss=null,zi()};setInterval(()=>{ss==null&&!document.hidden&&ot!="play"&&zi()},6e4);var pf=bn(0,0,0),Ws=bn(0,0,0),Ld=bn(0,0,0),mf=bn(0,0,0),Xm=0,Ks=0,Kr=0,pc=0,_c=0,da=0,ns=0,q5=1/60;function tp(n){var o,a,c,l,f,h;n>0&&(k1=n),S3(n),ft.uT.value+=n;let e=ft.uT.value;if(ot=="play"){let u=bt(27,13+(j-P1)*.0055);It=Te(It,vn>0?u+8:u,1-Kn(-n*1.1)),j+=It*n,oo+=It*n,_s+=It*n*bs()*U1(),Qi=Me(0,Qi-n),aa=Me(0,aa-n);for(let x in Sn)Sn[x]=Me(0,Sn[x]-n);Mr-=n,Mr<0&&Pi>0&&(Pi=0),Ai>0&&(Ai+=n/(sa=="back"?.85:.52),Ai>=1&&(Ai=0,zn(sa=="back"?150:80,6),Ki("trick"),Ot(sa=="back"?"Backflip !":"Kickflip !"),rt("bark")));let d=9.2+It*.12,g=Kn(-d*n),v=ht-Lt(Ci),p=(Ks+d*v)*n;Ks=(Ks-d*p)*g,ht=Lt(Ci)+(v+p)*g,Gn=Te(Gn,$e(Ks*.026,-.24,.24)+$e(io(j+3)*It*It*.028,-.13,.13),1-Kn(-n*7));let m=0;for(let x of rn)x.t=="ramp"&&le(ht-x.x)<1.15&&le(j-x.s)<1.55&&(m=$e((j-x.s+1.5)/3)*1.05,!Dt&&j-x.s>1.1&&(Ln=10,Dt=!0,rt("jump"),Di=!0,Ot("Glisse pour une figure !"),zn(30,3),ct=m+.02,m=0));ea=0;for(let x of rn)if(x.t=="deck"){let _=W3(x);if(_!=null&&(ct>_-.95||j-x.s<9)){m=Me(m,_);let y=j-x.s;ea=y<Gt.up?.42:y>Gt.top?-.22:1e-4,y>Gt.top&&!Dt&&ct<=_+.45&&(ct=Me(_,ct-n*4.5))}}else if(x.t=="mega"){let _=j-x.s;_>0&&_<Ri.L&&!x.x9&&(m=Me(m,Ri.h*pn(_/Ri.L,1.7)),ea=.5*_/Ri.L)}if(q3(n),ot!="play")return zm(n),Zm(n);Ii=!1;for(let x of rn)if(x.t=="rail"&&le(ht-x.x)<.95&&le(j-x.s)<7){let _=$e((j-x.s+7)/2.6)*.6;(ct>_-.35||j-x.s<-4)&&(m=Me(m,_),!Dt&&_>.5&&(Ii=!0,x.said||(x.said=1,Ot("Grind !"),zn(40,3))))}if(Ii&&(Mf+=n,_s+=60*n*bs(),Mr=3.2,Ki("grind",n),Mf>.25&&(Mf=0,Pi=bt(59,Pi+1),rt("grind")),sn(dt(j)+ht+se(-.2,.2),yt(j)+ct+.08,-j+.4,Pe(["#fff0b0","#ffb84a"]),1,2.2,.35,9,1.5)),!Dt&&m<ct-(ea<0?.6:.2)&&(Dt=!0,Ln=2.2),Dt){if(Ln-=18*n,ct+=Ln*n,ts&&(to=bt(to+n/1.1,1)),ct<=m){ct=m,Dt=!1,Ln=0,ts&&(zn(120,6),Ki("trick"),Ot("Vrille !")),Di=!1,ts=0,to=0,ns+=1.7,fi=Me(fi,.05),rt("land");for(let x of[-.2,.2])sn(dt(j)+ht+x,yt(j)+.1,-j,"#d4ccbe",6,1.6,.45,2,.4)}}else ct=ct<m?bt(m,ct+n*16):m;eo=Me(0,eo-n),vn=Me(0,vn-n),Fn("bar",vn>0),vn>0&&(Ie("bar").firstElementChild.style.width=vn/6*100+"%");for(let x of rn){let _=x.s-j;if(x.mv&&_<55&&_>-10){x.s-=x.mv*n;let E=x.s;x.q.position.set(dt(E)+x.x,yt(E),-E),x.q.rotation.y=-In(is(E)),x.q.rotation.x=In(yi(E)),x.q.userData.s=E}if(!x.fly&&["big","car","col","high"].includes(x.t)&&(x.q.visible=!(_<x.h-.9&&_+x.h>-6.5&&le(x.x-Kr*.74)<x.w+.75)),x.nb||x.t=="ramp"||x.t=="rail"||x.x9)continue;if(x.t=="flq"){if(le(_)<1.1&&le(ht-x.x)<1.05&&!Dt){x.x9=1;let E=x.sn?["#ffffff","#e4ecf8"]:["#bfe0f2","#e8f6ff"];for(let S of[-.45,.45])sn(dt(j)+ht+S,yt(j)+.15,-j-.3,Pe(E),x.sn?13:15,x.sn?3:3.6,.75,8,2.2);x.sn&&(x.q.visible=!1),zn(15,2),rt("plouf"),Sf=.45,qe()<.5&&Ot(x.sn?Pe(["Pouf !","Poudreuse !"]):Pe(["Plouf !","Splash !"]))}continue}if(x.t=="pig"){if(_<5.5&&le(ht-x.x)<1.5){x.x9=1,x.fl=0;for(let E of x.a)E.geometry=We.pigF,E.material=p1,E.userData.v=bn(se(-3,3)+(E.position.x-dt(j)-ht)*1.5,se(3,5.5),-It*se(.6,.95));zn(60,5),Ki("pig"),rt("pig"),Ot(Pe(["Pigeons !","Ouaf ! Ouaf !","Du balai !"]))}continue}if(x.t=="box"){le(_)<1&&le(ht-x.x)<1.25&&ct<1.7&&(x.x9=1,x.q.visible=!1,f5(x),zn(80,5),Ki("box"),Ot(Pe(os?["Joyeux No\xEBl !","Badaboum !","Des cadeaux !"]:["Badaboum !","Livraison !","Crac !"])));continue}let y=eo>0&&!Dt?.85:1.3;if(le(_)<x.h+.3&&le(ht-x.x)<x.w+.14&&ct+.1<x.y1&&ct+y>x.y0)if(Sn.sh>0&&vn<=0&&Qi<=0){Sn.sh=0,Qi=1.4,Tf(x),zn(25,2),Ot("Bouclier !"),rt("box"),fi=.2;for(let E of["#5cc8ff","#e9f8ff"])sn(dt(j)+ht,yt(j)+ct+.8,-j,E,16,5,.7,3,1)}else if(vn>0||Qi>0)Tf(x),zn(25,2),sn(dt(j)+ht,yt(j)+.8,-j,"#ffd36b",18,5,.7),fi=.22,I1+=25,rt("land");else if(--Ts>0){Tf(x),Qi=2,Pi=0,Mr=0,It*=.6,ns+=2.5,fi=.25,xa(),rt("crash"),Ot(Ts==1?"Derni\xE8re vie !":"A\xEFe !"),sn(dt(j)+ht,yt(j)+.8,-j,"#ffe27a",18,4,.8,6,2);try{(o=navigator.vibrate)==null||o.call(navigator,40)}catch{}}else{xa(),Tp(x);break}else if(!x.nm&&_<-x.h&&_>-x.h-2){x.nm=1;let E=le(ht-x.x);E<n1*1.12&&(x.t=="big"||x.t=="car"||x.t=="col"?E>1&&le(Ks)>1.2:E<1.1)&&(zn(25,3),Ki("near"),Ot(x.t=="high"?"Dessous !":x.t=="low"?"Hop !":"Fr\xF4l\xE9 !"))}}for(let x of rn)x.fly&&(x.fv.y-=20*n,x.q.position.addScaledVector(x.fv,n),x.q.rotation.x+=n*5,x.q.rotation.z+=n*4);if(!Rn&&ot=="play"&&!Vn&&oo>140&&!rn.some(x=>["deck","mega","chasse","foule"].includes(x.t)&&x.s-j<45&&(x.e||x.s)>j-5)&&(Qd-=n)<0&&vn<=0&&!Di&&(Rn={s:j+24,x:Lt((l=(c=(a=pe.path)==null?void 0:a.find(x=>x[0]>j+20))==null?void 0:c[1])!=null?l:Ci),t:0,y:0,vy:0},Rn.q=new ke(We.cat[0],Qt),Rn.q.rotation.order="YXZ",Rn.q.castShadow=!0,ma(Rn.q,.7,1.3),Pt.add(Rn.q),rt("miaou"),rt("bark"),Ot("Un chat ! Attrape-le !")),Rn){let x=Rn;if(x.t+=n,x.out)x.out+=n,x.x+=x.d*n*9,x.vy-=16*n,x.y+=x.vy*n,x.s+=It*.8*n,x.out>1.1&&(Pt.remove(x.q),Rn=null,Qd=se(16,26));else{let _=(f=pe.path)==null?void 0:f.find(R=>R[0]>x.s-1.5),y=_?Lt(_[1]):x.x;x.x+=$e(y-x.x,-1,1)*bt(1,n*7);let E=le(ht-x.x)<1.1;x.s+=(It-(E?3.4:1.1))*n;let S=rn.find(R=>!R.x9&&["low","rail"].includes(R.t)&&le(R.x-x.x)<1&&R.s-R.h-x.s<2.6&&R.s+R.h>x.s);S&&x.y<=0&&S.t=="low"&&(x.vy=6.2),x.vy-=18*n,x.y=Me((S==null?void 0:S.t)=="rail"?.62:0,x.y+x.vy*n),x.y<=0&&(x.vy=0),x.s-j<1.5&&E&&ct<1.4?(x.out=.01,x.d=x.x>=0?1:-1,x.vy=6,zn(300,10),Ki("cat"),rt("miaou"),rt("up"),Ot("Chat attrap\xE9 ! +300"),sn(dt(x.s)+x.x,yt(x.s)+.6,-x.s,"#ffd36b",22,3.5,.8,6,2)):(x.t>13||x.s-j<-2)&&(x.out=.01,x.d=x.x>=0?1:-1,x.vy=6,Ot("Il s\u2019est sauv\xE9 !"),rt("miaou"))}Rn&&(x.q.geometry=We.cat[Le(x.t*6.5)%2],x.q.position.set(dt(x.s)+x.x,yt(x.s)+x.y+le(F(x.t*20.4))*.05,-x.s),x.q.rotation.y=-In(is(x.s))-(x.out?x.d*1.2:$e((x.x-((h=x.px)!=null?h:x.x))/Me(n,.001)*.1,-.5,.5)),x.q.rotation.x=In(yi(x.s)),x.px=x.x)}for(let x of rn)if(x.t=="pig"&&x.x9)for(let _ of x.a){let y=_.userData.v;_.position.addScaledVector(y,n),y.y+=1.5*n,_.rotation.set(0,Math.atan2(-y.x,-y.z),0)}for(let x of Li){let _=x.userData;if(_.got)continue;if(aa>0&&!_.tr&&!_.mag&&!_.pu){let S=_.s-j;if(S<11&&S>-2){let R=1-Kn(-n*9);_.s=Te(_.s,j+.4,R),_.y=Te(_.y,ct+.6,R),x.position.z=-_.s,x.position.x=Te(x.position.x,dt(_.s)+ht,R)}}let y=x.position.x-dt(_.s)-ht,E=_.s-j;le(E)<1&&le(y)<.95&&le(_.y-ct-.55)<1.05&&(_.got=1,x.visible=!1,_.tr?(vn=6,rt("up"),rt("bark"),Ot(pt.treat)):_.mag?(aa=9,rt("up"),Ot("Balle aimant !")):_.pu?z1(_.pu):(Sr+=Sn.go>0?2:1,zn(10,1),Ki("bone"),rt("bone")),sn(x.position.x,x.position.y,x.position.z,"#ffe08a",_.tr||_.mag||_.pu?20:4,2.2,.4,3))}ic-=n,ic<0&&ic>-9&&(ic=-10,Ie("lm").classList.remove("on"));for(let x of xs)!x.say&&x.s-j<(x.sd?100:64)&&x.s-j>0&&(x.say=1,Ie("lm").textContent=x.m.n,Ie("lm").classList.add("on"),ic=3);if(Pd-=n,Pd<0){Pd=.12,Nt!=null&&Nt.dj&&(Nt.k=="dist"||Nt.k=="pts")&&Ki(Nt.k,(Nt.k=="dist"?oo:_s)-Nt.v),Ie("sc").textContent=Le(_s).toLocaleString("fr-FR"),Ie("nb").textContent=Sr,F1();let x=bs();Ie("cb").textContent=x>1?"\xD7"+x:"",Ie("cb").style.opacity=.35+.65*$e(Mr/2)}vn>0&&qe()<.8&&sn(dt(j)+ht+se(-.2,.2),yt(j)+ct+.15,-j+.8,Pe(["#ff9a3c","#ffd36b","#ff5a3c"]),1,.8,.5,-1,.6)}else if(ot=="menu")j+=It*n,ht=0,Gn=F(e*.9)*.12;else if(ot=="crash"||ot=="over"){ys+=n,ct=Me(0,ct-n*9);for(let u of rn)u.fly&&(u.fv.y-=20*n,u.q.position.addScaledVector(u.fv,n),u.q.rotation.x+=n*5,ys>1.1&&(u.q.visible=!1));It=Me(0,It-n*It*4.5),ot=="crash"&&ys>1.25&&O1()}Ic=Ic.filter(u=>{u.v.y-=16*n,u.q.position.addScaledVector(u.v,n),u.q.rotation.x+=u.w.x*n,u.q.rotation.y+=u.w.y*n,u.l-=n;let d=yt(-u.q.position.z)+.3;return u.q.position.y<d&&(u.q.position.y=d,u.v.y*=-.4,u.v.x*=.7),u.l<=0&&Pt.remove(u.q),u.l>0});let t=Er?145:16;if(ot!="over"){for(let u of b1)for(;u.k*ua+ua<j-t&&(u.k+21)*ua<j+M1+40;)u.set(u.k+21);Ss=Ss.filter(u=>{let d=u.userData,g=le(d.s-j);return d.det&&(d.det.visible=g<(Ct||Er?34:46)),d.lod&&(u.geometry=g<(d.lod.d||26)?d.lod.n:d.lod.z&&g>78?d.lod.z:d.lod.f),d.s!=null&&d.cs==null&&(d.cs=u.castShadow),u.castShadow=d.cs&&g<48,d.s<j-t?(Pt.remove(u),d.tmp&&u.geometry.dispose(),!1):!0}),rn=rn.filter(u=>(u.e||u.s)>j-t-(u.t=="foule"?20:0)-(u.t=="train"?30:0)),Li=Li.filter(u=>u.userData.s>j-t),_p(j)}for(let u of Li){let d=u.userData;u.rotation.y=e*2.6+d.s*.3,d.b&&u.scale.setScalar(Sn.go>0&&ot=="play"?1.28+.1*F(e*9+d.s):1),u.position.y=yt(d.s)+d.y+.06*F(e*4+d.s)}let i=dt(j)+ht,s=yt(j);En.position.set(i,s+ct,-j),En.rotation.order="YXZ";let r=bt(1,It/14);if(Xm+=n*(4+It*.6),ms=Te(ms,eo>0&&!Dt?1:0,1-Kn(-n*11)),ns+=(-90*da-14*ns)*n,da=$e(da+ns*n,-.12,.2),_c=Te(_c,Dt?yi(j)*.5+$e(Ln*.03,-.22,.26):In(yi(j))+(ea||(ct>.02?.3:0)),1-Kn(-n*9)),ot=="crash"||ot=="over"){let u=bt(ys,1.05);Ft.position.set(0,.05+Me(0,3.6*u-3.6*u*u),-u*1.35),Ft.rotation.x=-u/1.05*q*2,Hn.position.set(u*.75,le(F(u*7))*.25*(1-u/1.1),-.25*u),Hn.rotation.set(u*2,u*5.2,u/1.05*q*2),ot=="over"&&(ca=Uf=0,Od(n),Ft.position.z=-1.42)}else{if(En.rotation.y=-In(is(j))-Gn*.95+(ts?we(0,1,to)*q*2*ts:0),En.rotation.z=-Gn*.55,En.rotation.x=_c,Ai>0&&sa=="back"){let g=we(0,1,Ai)*q*2;En.rotation.x+=g,En.position.y+=.75*(1-xe(g)),En.position.z-=.75*F(g)}co=Te(co,Ii?1.25:0,1-Kn(-n*10));let u=Dt?0:F(Xm*1.1)*.002*r;Hn.position.y=u;let d=Ai>0&&sa=="kick"?we(0,1,Ai):0;Hn.rotation.z=-Gn*.35+d*q*2,Hn.rotation.x=0,Hn.rotation.y=co,Hn.position.y+=d?.07:0,ca=d?F(d*q)*.3:0,Uf=u,Od(n)}ot=="crash"&&Od(n),Tr.uWind.value=Te(Tr.uWind.value,$e(It/26,.1,1.2),n*3);for(let u of Hn.userData)u.rotation.x-=It*n/.075*.35;{let u=ot=="play"&&Sn.sh>0;uc.visible=u,u&&(uc.position.set(i,En.position.y+.78,-j),uc.scale.setScalar(1+.02*F(e*5)),uc.material.uniforms.a.value=Sn.sh<3?.55+.45*F(e*14):1)}if(ot=="play"){if(Sf>0&&(Sf-=n)<=0){jr=1;for(let u=0;u<3;u++)sn(i,s+ct+.8,-j,ei=="neige"?"#ffffff":"#cfeaf8",9,4.5,.6,7,1.6)}Sn.go>0&&qe()<.7&&sn(i+se(-.4,.4),s+ct+se(.2,1.1),-j+.3,Pe(["#ffc83a","#ffe68a","#fff4c8"]),1,.5,.6,1,.6),Sn.ju>0&&!Dt&&qe()<.35&&sn(i+se(-.2,.2),s+ct+.15,-j+.3,"#7be05a",1,.5,.4,-1,.5)}zm(n),Zm(n),wr&&et&&!Js&&(wr.g.gain.setTargetAtTime(ot=="play"&&!Dt?.1+It*.004:0,et.currentTime,.04),wr.f.frequency.setTargetAtTime(180+It*22,et.currentTime,.1)),a5()}var k1=1/60,Dd=.42,sc=1,Ym=0;var co=0;function Zm(n){let e=ft.uT.value,t=dt(j),i=yt(j),s=Tt.aspect<1;if(Ym=0,ot=="menu"){let o=Te(.42,vs&&Yt!="h"?.95:.42,1)+F(e*.22)*.26,a=(s?6.9:4.2)*(sc=Te(sc,vs?Yt=="h"?.47:Yt=="d"?.73:.96:1,1-Kn(-n*4)));Ym=1;let c=j+xe(o)*a;pf.set(dt(c)+F(o)*a*.9,Me(yt(c)+.95,i+.75),-c),Ws.set(t+(s?0:.62*sc),i+(s?Te(Yt=="h"?.98:.45,vs?.06:-.14,$e((sc-(Yt=="h"?.47:.73))/(Yt=="h"?.27:.16))):.7),-j-.15-(s?$e((1-sc)/.53)*(Yt=="h"?.62:0)-(vs&&Yt=="t"?.9:0):0)),Tt.position.copy(pf),Tt.lookAt(Ws),df=s?50:42}else{wf=bt(1,wf+n/2);let o=we(0,1,wf),a=ot!="play",c=(s?5:4.9)-(a?bt(ys,1)*.9:0),l=j-c,f=(s?2.45:2.15)+pc*(Dd=Te(Dd,gc>0?.86:.42,1-Kn(-n*3)));Kr=Te(Kr,ht,1-Kn(-n*5.5)),pc=Te(pc,ct,1-Kn(-n*5)),Ld.set(dt(l)+Kr*.74,yt(l)+f-(a?bt(ys,1)*.5:0),-l);let h=j+(a?1:8);if(mf.set(dt(h)+Kr*.6,yt(h)+(a?.6:s?1.25:1.05)+pc*(Dd*.83),-h),o<1){let u=Te(.62,q,o),d=j+xe(u)*Te(3.4,c,o);pf.set(Te(dt(d),dt(l),o)+Kr*.74*o+F(u)*Te(3,2,o),yt(d)+Te(.95,f,o),-d),Tt.position.copy(pf),Ws.set(t,i+.7,-j).lerp(mf,o*o)}else Tt.position.copy(Ld),Ws.copy(mf);fi=Me(0,fi-n*2.2),Tt.position.x+=F(e*24)*.08*fi,Tt.position.y+=F(e*29)*.08*fi,Tt.lookAt(Ws),Tt.rotateZ(-Gn*.05-(ot=="play"?$e(io(j+2)*It*It*.012,-.06,.06):0)),df=(s?70:56)+$e((It-12)*.4,0,9)}le(Tt.fov-df)>.05&&(Tt.fov=Te(Tt.fov,df,n?1-Kn(-n*2):1),Tt.updateProjectionMatrix()),mc.cp.value.copy(Tt.position),mc.t.value=ft.uT.value%600,mc.s.value=innerHeight*_i/(2*Math.tan(Tt.fov*q/360)),ft.uMv.value=Er?0:It*.0125,Of.position.copy(Tt.position);let r=br[vt];r.rotation.y=-In(is(j))*.55,r.position.set(t,i+(vt=="ny"?12:0),-j);{let o=yn.userData,a=Ld.set(0,1,0).cross(o).normalize(),c=mf.copy(o).cross(a),l=48/yn.shadow.mapSize.x*2,f=j+(Er?-.8:8);Ws.set(dt(f),yt(f),-f);let h=Ws.dot(a),u=Ws.dot(c),d=Ws.dot(o);yn.target.position.set(0,0,0).addScaledVector(a,Math.round(h/l)*l).addScaledVector(c,Math.round(u/l)*l).addScaledVector(o,d),yn.position.copy(yn.target.position).addScaledVector(o,75)}hp.material.uniforms.s.value=innerHeight*_i/(2*Math.tan(Tt.fov*q/360))}var qs=(n,e)=>({x:0,v:0,k:n,c:e,to(t,i){i=bt(i,.034);for(let s=0;s<2;s++)this.v+=((t-this.x)*this.k-this.v*this.c)*i/2,this.x+=this.v*i/2;return this.x}}),wn={t2:new z,eL:qs(150,8),eR:qs(130,7.4),hy:qs(70,13),hp:qs(110,13),hr:qs(70,11),bx:qs(60,10),ar:qs(90,11),tw:qs(80,11),hu:qs(80,14)},ca=0,Uf=0,li=0,Zi=0;var jr=0,_r=0,Nd=0,Ud=4,$r=.4,$m=0,zd=0,Fd=0,Jm=0;function h5(n){n!=Jm&&(Jm=n,Tr.uSh.value=n,En.traverse(e=>{e.isInstancedMesh&&!e.userData.fix&&(e.count=n)}))}function Od(n){var oe,ye;h5(ot=="menu"?If:es>2?4:Ct&&!yc?6:9);let e=ft.uT.value,t=Tr.uB.value,i=ot=="play",s=ot=="menu",r=ot=="over",o=ot=="crash",a=e%15,c=$e(It/16),l=jt.userData.lid;$r=Te($r,s?.7:r?.9:$e(.35+Pi/45+(vn>0?.5:0)),n*2),jr=Me(0,jr-n*1.1),_r=Me(0,_r-n),Zi+=n*(s||r?5.5:7.5+It*.12);let f=F(Zi),h=F(Zi*2),u=!Dt&&!o;rs=Me(0,rs-n),no=Me(0,no-n);let d=rs>0&&!o?bt(1,rs):0,g=r&&!Lc;$r=Me($r,d),li=Te(li,r&&!d||s&&a>8.5&&a<13&&!no?1:0,1-Kn(-n*4));let v=0,p=0,m=0;if(i){let ve=15,he=null;if(Rn&&!Rn.out)ve=Me(2,Rn.s-j),he=Rn.x-ht;else for(let be of rn)be.a&&!be.x9&&be.s-j>1&&be.s-j<ve+6&&(ve=be.s-j,he=be.x-ht);if(he==null)for(let be of Li){let Ye=be.userData,Ze=Ye.s-j;be.visible&&Ze>2&&Ze<ve&&(ve=Ze,he=be.position.x-dt(Ye.s)-ht)}he!=null&&(v=$e(-Math.atan2(he,Me(ve,2))*1.1,-.7,.7)),Ud-=n,Ud<0&&(Ud=se(5,9),u&&!Ii&&!rn.some(be=>be.s-j>0&&be.s-j<16&&be.t!="pig")&&(Fd=1.15,Nd=qe()<.5?-1:1)),Fd>0&&(Fd-=n,v=Nd*1.25,m=-Nd*.28,p=.1),v-=Gn*1.1,m+=Gn*.8,p+=Dt?$e(-Ln*.045,-.3,.35):-.1*c}else if(s){let ve=-(.42+F(e*.22)*.26);v=a<10.5?ve*.95:-.1+.5*F(e*1.3),m=a<2.5?.34:a<5?-.32:a>9&&a<12?.36:.06*F(e*1.5),p=.04+(a>13?-.25:0)}else if(r&&!g)v=.5*F(e*2.2),m=.3*F(e*3.1),p=.22;else if(r){let ve=(ys-1.2)%7,he=ve>3.6&&ve<5.4;v=he?2.1:.55,m=he?-.22:.16,p=he?.16:-.52}no>0&&(p=.16,m=.42*F(e*5),v*=.6),_r>0&&(p+=.42*le(F(_r*15)));let x=F(e*34)*jr*jr;wn.hy.to(v,n),wn.hp.to(p,n),wn.hr.to(m,n);let _=F(e*(s||r?10:8.5))*(.1+.22*$r)*(o?0:1);t.x=wn.bx.to(i?-Gn*2.3+(Ii?.25*F(e*3.1):0):.12*F(e*1.1),n),t.y=_*(1-.4*li),t.z=wn.ar.to(Dt?$e(Ln*.045,-.3,.34):ms>.4?-.12:.1*f*(u?.6:0)+da*1.5,n),t.w=wn.tw.to(-Gn*1.4+(ca?.5:0),n)+_*.9+x*1.3;let y=(ve,he,be)=>{let Ye=t.w*be,Ze=he-.44,mt=xe(Ye),ae=F(Ye);return[ve*mt-Ze*ae+t.x*be*be*2+t.y*Me(be,0),.44+ve*ae+Ze*mt+t.z*(.09-be*be)*1.3]},E=(d&&u?.15*d*le(F(e*(r?7.5:9))):0)+(u?.016*(1+f)*(.5+.5*$r)*(1-li):0),S=wn.hu.to((i?.05*c:0)+(Ii?.075:0)+(vn>0?.03:0)+(Dt&&!ca?.045+.03*$e(Ln*.1,-1,1):0)+.012,n);o||(Ft.position.x=Ii?.03*F(e*3.1):0,Ft.position.y=.05+Uf-ms*.13-da*.5+ca+E-S-li*.035+(_r>0?.05*le(F(_r*15)):0),Ft.position.z=-.03*c*(1-li)+.012*h*c,Ft.rotation.x=.3*li+(Dt?0:-.035*c+.022*F(Zi+.8)),Ft.rotation.z=-Gn*.35+.035*F(Zi*.5)*(1-li)+(Ii?.13*F(e*3.1+.6):0)+x*.12,Ft.rotation.y=.04*F(Zi*.5)-_*.12+co*.92,r&&(Ft.position.y-=.128));let[R,I]=y(0,.735,-.455);jt.position.set(R-t.x*.08,I-ms*.17-.012*f*(u?1:0)-.02*c,-.455-ms*.05-.035*c*(1-li)),jt.rotation.set((o?.3:0)-_c*.4-Ft.rotation.x*.75+wn.hp.x+.035*F(Zi+1.9)-ms*.05,wn.hy.x+t.x*.5-Ft.rotation.y*.72,wn.hr.x+x*.5-Ft.rotation.z*.6);let T=Ft.userData.cm,w=Ft.userData.tag;[R,I]=y(0,.555,-.355),T.position.set(R,I,-.355),T.rotation.y=-t.x*.6,[R,I]=y(0,.43,-.42),w.position.set(R+.012*F(Zi*1.5),I+.012,-.48),w.rotation.z=.25*F(Zi*1.5),zd=Te(zd,i&&u?$e(le(Ks)*.006,0,.035):0,1-Kn(-n*9)),$m=Te($m,Dt||o?1:0,1-Kn(-n*8));let L=s&&li>.5&&a>9.5&&a<12.3?we(9.5,10,a)*we(12.3,11.8,a):0;Ft.updateMatrix();let Y=(oe=wn.bi)!=null?oe:wn.bi=new re,k=(ye=wn.tv)!=null?ye:wn.tv=new z;Y.copy(Ft.matrix).invert();let $=.085,ne=.125,J=xe(co),ue=F(co),K=$e(ca*5);g1.forEach((ve,he)=>{let be=ve.userData,Ye=he>1,Ze=he%2?1:-1,[mt,ae]=y(be.x,be.y,be.z);if(ve.position.set(mt,ae,be.z),o){ve.rotation.set((Ye?.5:-.5)+F(e*13+he*1.7)*.5,0,Ze*.15),ve.uJ.set(.5+.4*F(e*11+he),-.3),ve.scale.y=1;return}let ge=Me(0,F(e*12+(he==0||he==3?0:q)))*zd,D=be.x*1.02+(Ye?0:Ze*.004),Xe=be.z+(Ye?.012:-.008)-(li>.01&&Ye?.05*li:0);k.set(D*J+Xe*ue,(r?.006:.137)+ge+Uf,Xe*J-D*ue),k.applyMatrix4(Y),K&&k.lerp(wn.t2.set(be.x*1.1,ae-.135,be.z+(Ye?.05:-.06)),K),he==1&&L&&k.lerp(wn.t2.set(be.x+.035,ae+.035+.03*F(e*8),be.z-.165-.012*F(e*8+1)),L);let me=k.x-mt,Oe=k.y-ae,Ee=k.z-be.z,st=Math.hypot(me,Oe,Ee),Ue=$e(st,.078,$+ne-.0015),M=Math.atan2(-Ee,Math.hypot(me,Oe)*(Oe<0?1:-1)),b=Math.acos($e(($*$+Ue*Ue-ne*ne)/(2*$*Ue),-1,1)),C=q-Math.acos($e(($*$+ne*ne-Ue*Ue)/(2*$*ne),-1,1)),N=Ye?1:-1,U=M+N*b,O=-N*C;ve.rotation.set(U,0,Oe<0?Math.atan2(me,-Oe)*.95:0),ve.scale.y=$e(st/Ue,.96,1.1),ve.uJ.set(O,he==1&&L?L*.5:-(U+O+Ft.rotation.x)*.9)});{let ve=Ft.userData.tail,[he,be]=y(0,.553,.365),Ye=$r*(o?.2:g?.12:1);ve.position.set(he,be,.365);let Ze=F(e*(s||r?10:8.5)-.7)*(.18+.42*Ye);ve.rotation.set((i?.3*c:0)+(Dt?$e(-Ln*.05,-.4,.4):0)+(ms>.4?.4:0)-.1*li*0,Ze*.75+x*.8-Gn*.6,0),ve.uJ.set(F(e*(s||r?10:8.5)-1.7)*(.3+.8*Ye),Dt?-Ln*.1:.12*F(e*3))}let _e=i?.1+.34*c+(vn>0?.3:0):r?g?.75:-.05:.02,Ce=_e+ms*.7+(Dt?$e(Ln*.09,-.55,.55):0)+(_r>0?-.2:0)-ns*.12;Tr.uE.value.set(wn.eL.to(Ce+Gn*.8+.05*f+x*1.2+(s&&a>6&&a<6.25?.5:0),n),wn.eR.to(Ce-Gn*.8+.05*f-x*1.2+(s&&a>3&&a<3.25?.5:0),n));let Ne=jt.userData.t,it=F(e*(s?9:11));Ne.rotation.x=.1+it*.07+.1*F(Zi)-.25*$e(Ln*.06,-1,1)*(Dt?1:0),Ne.rotation.z=-Gn*1.4+.22*F(Zi*.5)*c+x*.8,Ne.scale.z=1+.09*it+.18*c+(i?.42*$e((It-15)/11)+(vn>0?.35:0):0)+(d?.25:0)-(g?.45:0),i&&(Ne.rotation.x+=.22*$e((It-15)/11)*F(e*17));let wt=e%3.7<.13||jr>.3||r&&e%2<.16;for(let ve of l)ve.visible=wt}var np=0,gf=0,xf=0;function ip(){var n,e;if(es++,Ct)return _i*=.85,es==2&&(yn.shadow.mapSize.set(1024,1024),(n=yn.shadow.map)==null||n.dispose(),yn.shadow.map=null),wc();if(es==1){_i*=.85;for(let t of _f)t.samples=2,t.dispose()}else es==2?(ft.uSSR.value=0,yn.shadow.mapSize.set(1024,1024),(e=yn.shadow.map)==null||e.dispose(),yn.shadow.map=null,_i*=.9):es==3&&(Mc.enabled=!1,_i*=.9);wc()}var Km={};function d5(){if(Km[vt])return;Km[vt]=1;let n=new ln,e=(t,i)=>{let s=new ke(t,i);s.frustumCulled=!1,s.scale.setScalar(1e-4),s.position.copy(Tt.position),n.add(s)};for(let t of We.b)e(t.g,Sc),e(t.e,a1);for(let t of We.mon)e(_1(t),r1);e(We.chev,Qt),e(We.par,$s);for(let t of We.t)e(t.n,$s),e(t.f,$s),t.z&&e(t.z,$s);e(We.g.l,$s),e(We.g.g,Sc);for(let t of[...We.car,...We.car.flatMap(i=>[Ec.get(i).f,Ec.get(i).z]),We.big,We.col,...We.low,We.high,We.ramp,We.bone,We.treat,We.lamp,We.rail,We.box,We.carton,We.ball,...Object.values(We.pu),We.pig,We.pigF,...We.cat,We.tas,...We.gift||[]])e(t,Qt);e(We.flq,d1),e(We.pigF,p1),e(We.gar,o1),Pt.add(n),la(),Pt.remove(n)}var ta=[],Bd=0,rc=0,jm=0,Qm=0;function V1(n){requestAnimationFrame(V1);let e=(n-np)/1e3;np=n,e>0&&e<.1&&(ta.push(e),ta.length>40&&ta.shift());let t=ta.length>12?[...ta].sort((o,a)=>o-a)[ta.length>>1]:1/60;if(Ct&&t<.0125&&(jm^=1,jm))return;let i=(n-Qm)/1e3;if(Qm=n,po)return;let s=Ct&&t<.0125?t*2:t;vf+=bt(i,.1)-s;let r=$e(vf,-s*.08,s*.08);if(vf=$e(vf-r,-.03,.03),tp(bt(s+r,.05)),la(),Ct&&i<.3&&!document.hidden){if(ot=="play")kd+=i,oc++;else if(ot=="over"&&oc){let o=kd/oc,a=oc;kd=oc=0,a>240&&o>.0205&&es<3&&(ip(),la(),gf=xf=0,rc=2)}}if(i<.3&&!document.hidden&&(!Ct||ot!="play")&&(gf+=i,++xf==(Ct?30:45))){let o=gf/xf;rc>0?rc--:o>.0205&&es<3&&(Bd&&o>Bd*.93&&es>=2?rc=1e9:(Bd=o,ip(),la(),rc=1)),gf=xf=0}}var vf=0,kd=0,oc=0;window.NEWT={sign:D1,start:mp,daily:kf,shop:(n,e)=>{n=="open"?ga(!0):n=="close"?ga(!1):n=="tab"&&vi[e]?gp(e):n=="pick"&&vi[Yt][1][e]?xp(e):n=="buy"&&vp()},menu:Hf,choose:Uc,pause:Wf,look(n){window.NEWT_LOOK=n,er(),Cr()},stop(){(ot=="play"||ot=="crash")&&O1()},act:Nc,audio:Kd,get sound(){return!!et&&et.state=="running"},cities:()=>t1.filter(n=>!(window.NEWT_DUO&&Rc(n))).map(n=>[n,Qn[n].n]),get(){return{st:ot,city:vt,sco:Le(_s),nb:Sr,dist:Le(oo),lives:Ts,m:bs(),mi:Ie("mi").textContent,p:po,big:Di&&Dt,ot:Ie("ot").textContent,w:nt.w,go:Rc(vt)?Ie("go").textContent:"",dj:Ie("djt").textContent,shop:vs?{tab:Yt,sel:ws,tabs:Object.keys(vi).map(n=>[n,vi[n][0]]),l:Object.keys(vi[Yt][1]).map(n=>[n,vi[Yt][1][n][0],vi[Yt][1][n][1],nt[Yt]==n?2:nt.own.includes(Yt+":"+n)?1:0])}:0}}};setTimeout(()=>{},0);wc();Uc("bretagne");window.READY=1;rp?window.G={get chz(){return Vn},get cur(){return pe},lx:Lt,pf:nt,pwr:Sn,power:z1,pet:Sp,set recd(n){Lc=n,rs=n?9:0},shop:ga,tabS:gp,pickS:xp,buyS:vp,daily:kf,dayG:pp,savP:mo,did:Ki,wx(n){zc(n),zi()},get cat(){return Rn},get head(){return jt},jump(n){j=n,_p(j);for(let e=0;e<40;e++)tp(.02)},pr(n){_i=n,wc()},near(n){Tt.near=n,Tt.updateProjectionMatrix()},step:tp,render:()=>la(),start:Gf,menu:Hf,choose:Uc,clock:zi,degrade:ip,doA:Nc,set h(n){ss=n,zi()},get mons(){return xs},get items(){return Ss},monL:n=>v1[n],X:dt,H:yt,get s(){return{st:ot,S:j,lane:Ci,px:ht,py:ct,spd:It,nb:Sr,dist:oo,boost:vn,air:Dt,big:Di,grind:Ii,lives:Ts,pts:Le(_s),items:Ss.length,info:Wn.info.render,prog:Wn.info.programs.length}},get obs(){return rn},R:Wn,cam:Tt,scene:Pt,lib:y1,crash:()=>Tp(),cam2(n,e){Tt.position.set(...n),Tt.lookAt(...e)},dog:En}:(la(),requestAnimationFrame(n=>{np=n,V1(n)}));Ie("load").style.opacity=0;setTimeout(()=>Ie("load").remove(),700);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
