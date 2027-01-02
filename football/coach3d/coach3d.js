(()=>{var id=0,Wc=1,sd=2;var su=1,fc=2,ci=3,Ci=0,sn=1,nn=2,Ai=0,As=1,Xc=2,qc=3,Yc=4,rd=5,Ji=100,od=101,ad=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,Wa=204,Xa=205,pd=206,md=207,gd=208,_d=209,xd=210,yd=211,vd=212,Md=213,bd=214,qa=0,Ya=1,Za=2,Ps=3,Ja=4,$a=5,Ka=6,Qa=7,ru=0,wd=1,Sd=2,Ri=0,Ed=1,Td=2,Ad=3,pc=4,Rd=5,Cd=6,Id=7,Zc="attached",Pd="detached",ou=300,Ls=301,Ds=302,ja=303,tl=304,Wo=306,Us=1e3,Qi=1001,el=1002,pn=1003,Ld=1004;var Ur=1005;var qn=1006,aa=1007;var ji=1008;var fi=1009,au=1010,lu=1011,cr=1012,mc=1013,ts=1014,Yn=1015,xr=1016,gc=1017,_c=1018,Ns=1020,cu=35902,hu=1021,uu=1022,wn=1023,du=1024,fu=1025,Rs=1026,Fs=1027,pu=1028,xc=1029,mu=1030,yc=1031;var vc=1033,oo=33776,ao=33777,lo=33778,co=33779,nl=35840,il=35841,sl=35842,rl=35843,ol=36196,al=37492,ll=37496,cl=37808,hl=37809,ul=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,_l=37816,xl=37817,yl=37818,vl=37819,Ml=37820,bl=37821,ho=36492,wl=36494,Sl=36495,gu=36283,El=36284,Tl=36285,Al=36286;var uo=2300,Rl=2301,la=2302,Jc=2400,$c=2401,Kc=2402;var Dd=3200,Ud=3201;var _u=0,Nd=1,Ti="",Ue="srgb",Vs="srgb-linear",Xo="linear",fe="srgb";var ds=7680;var Qc=519,Fd=512,Od=513,kd=514,xu=515,Bd=516,zd=517,Hd=518,Vd=519,jc=35044;var th="300 es",ui=2e3,fo=2001,Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ca=Math.PI/180,Cl=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function Be(n,t,e){return Math.max(t,Math.min(e,n))}function Gd(n,t){return(n%t+t)%t}function ha(n,t,e){return(1-e)*n+e*t}function Qs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var vt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],x=s[1],y=s[4],v=s[7],C=s[2],E=s[5],R=s[8];return r[0]=o*_+a*x+l*C,r[3]=o*m+a*y+l*E,r[6]=o*f+a*v+l*R,r[1]=c*_+h*x+u*C,r[4]=c*m+h*y+u*E,r[7]=c*f+h*v+u*R,r[2]=d*_+p*x+g*C,r[5]=d*m+p*y+g*E,r[8]=d*f+p*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ua=new Ht;function yu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wd(){let n=po("canvas");return n.style.display="block",n}var eh={};function sr(n){n in eh||(eh[n]=!0,console.warn(n))}function Xd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function qd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(n.r=di(n.r),n.g=di(n.g),n.b=di(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(n.r=Cs(n.r),n.g=Cs(n.g),n.b=Cs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?Xo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Vs]:{primaries:nh,whitePoint:sh,transfer:Xo,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:nh,whitePoint:sh,transfer:fe,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});var fs,Il=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=po("canvas")),fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(di(e[i]/255)*255):e[i]=di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zd=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function da(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,rn=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=qn,o=ji,a=wn,l=fi,c=n.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Gs(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ou;rn.DEFAULT_ANISOTROPY=1;var ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,C=(f+1)/2,E=(h+d)/4,R=(u+_)/4,A=(g+m)/4;return y>v&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=R/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=A/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=A/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Ii{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},go=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ae=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*_,x=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let C=Math.sqrt(y),E=Math.atan2(C,f*x);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let v=a*x;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fa=new I,ah=new ae,Pi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nr.copy(i.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Fr.subVectors(this.max,js),ps.subVectors(t.a,js),ms.subVectors(t.b,js),gs.subVectors(t.c,js),vi.subVectors(ms,ps),Mi.subVectors(gs,ms),Vi.subVectors(ps,gs);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Vi.z,Vi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Vi.z,0,-Vi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Vi.y,Vi.x,0];return!pa(e,ps,ms,gs,Fr)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,ps,ms,gs,Fr))?!1:(Or.crossVectors(vi,Mi),e=[Or.x,Or.y,Or.z],pa(e,ps,ms,gs,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new I,new I,new I,new I,new I,new I,new I,new I],Dn=new I,Nr=new Pi,ps=new I,ms=new I,gs=new I,vi=new I,Mi=new I,Vi=new I,js=new I,Fr=new I,Or=new I,Gi=new I;function pa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gi.fromArray(n,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=i.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $d=new Pi,tr=new I,ma=new I,Li=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$d.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(ma)),this.expandByPoint(tr.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new I,ga=new I,kr=new I,bi=new I,_a=new I,Br=new I,xa=new I,hr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ga.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(ga);let r=t.distanceTo(e)*.5,o=-this.direction.dot(kr),a=bi.dot(this.direction),l=-bi.dot(kr),c=bi.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ga).addScaledVector(kr,d),p}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,s,r){_a.subVectors(e,t),Br.subVectors(i,t),xa.crossVectors(_a,Br);let o=this.direction.dot(xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(Br.crossVectors(bi,Br));if(l<0)return null;let c=a*this.direction.dot(_a.cross(bi));if(c<0||l+c>o)return null;let h=-a*bi.dot(xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,p,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,p,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,Qd)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),wi.crossVectors(i,dn),wi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),wi.crossVectors(i,dn)),wi.normalize(),zr.crossVectors(dn,wi),s[0]=wi.x,s[4]=zr.x,s[8]=dn.x,s[1]=wi.y,s[5]=zr.y,s[9]=dn.y,s[2]=wi.z,s[6]=zr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],x=i[3],y=i[7],v=i[11],C=i[15],E=s[0],R=s[4],A=s[8],M=s[12],b=s[1],P=s[5],B=s[9],k=s[13],W=s[2],Q=s[6],Z=s[10],nt=s[14],q=s[3],ot=s[7],dt=s[11],Mt=s[15];return r[0]=o*E+a*b+l*W+c*q,r[4]=o*R+a*P+l*Q+c*ot,r[8]=o*A+a*B+l*Z+c*dt,r[12]=o*M+a*k+l*nt+c*Mt,r[1]=h*E+u*b+d*W+p*q,r[5]=h*R+u*P+d*Q+p*ot,r[9]=h*A+u*B+d*Z+p*dt,r[13]=h*M+u*k+d*nt+p*Mt,r[2]=g*E+_*b+m*W+f*q,r[6]=g*R+_*P+m*Q+f*ot,r[10]=g*A+_*B+m*Z+f*dt,r[14]=g*M+_*k+m*nt+f*Mt,r[3]=x*E+y*b+v*W+C*q,r[7]=x*R+y*P+v*Q+C*ot,r[11]=x*A+y*B+v*Z+C*dt,r[15]=x*M+y*k+v*nt+C*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+_*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],x=u*m*c-_*d*c+_*l*p-a*m*p-u*l*f+a*d*f,y=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,v=h*_*c-g*u*c+g*a*p-o*_*p-h*a*f+o*u*f,C=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,E=e*x+i*y+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=x*R,t[1]=(_*d*r-u*m*r-_*s*p+i*m*p+u*s*f-i*d*f)*R,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*f+i*l*f)*R,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*R,t[4]=y*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*f-e*u*f)*R,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*f+e*a*f)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*R,t[12]=C*R,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,x=l*c,y=l*h,v=l*u,C=i.x,E=i.y,R=i.z;return s[0]=(1-(_+f))*C,s[1]=(p+v)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+f))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+y)*R,s[9]=(m-x)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let c=1/r,h=1/o,u=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ui){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,g;if(a===ui)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ui){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,p=(i+s)*h,g,_;if(a===ui)g=(o+r)*u,_=-2*u;else if(a===fo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_s=new I,Un=new Xt,Kd=new I(0,0,0),Qd=new I(1,1,1),wi=new I,zr=new I,dn=new I,lh=new Xt,ch=new ae,Sn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jd=0,hh=new I,xs=new ae,oi=new Xt,Hr=new I,er=new I,tf=new I,ef=new ae,uh=new I(1,0,0),dh=new I(0,1,0),fh=new I(0,0,1),ph={type:"added"},nf={type:"removed"},ys={type:"childadded",child:null},ya={type:"childremoved",child:null},ze=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new Sn,i=new ae,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Ht}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hr.copy(t):Hr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(er,Hr,this.up):oi.lookAt(Hr,er,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(oi),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nf),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ze.DEFAULT_UP=new I(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new I,ai=new I,va=new I,li=new I,vs=new I,Ms=new I,mh=new I,Ma=new I,ba=new I,wa=new I,Sa=new ye,Ea=new ye,Ta=new ye,$i=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),ai.subVectors(i,e),va.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ai),l=Nn.dot(va),c=ai.dot(ai),h=ai.dot(va),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Sa.setScalar(0),Ea.setScalar(0),Ta.setScalar(0),Sa.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,i),Ta.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sa,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(Ta,r.z),o}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),ai.subVectors(t,e),Nn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Nn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,i),Ms.subVectors(r,i),Ma.subVectors(t,i);let l=vs.dot(Ma),c=Ms.dot(Ma);if(l<=0&&c<=0)return e.copy(i);ba.subVectors(t,s);let h=vs.dot(ba),u=Ms.dot(ba);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(vs,o);wa.subVectors(t,r);let p=vs.dot(wa),g=Ms.dot(wa);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ms,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return mh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(mh,a);let f=1/(m+_+d);return o=_*f,a=d*f,e.copy(i).addScaledVector(vs,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Aa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Gd(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Aa(o,r,t+1/3),this.g=Aa(o,r,t),this.b=Aa(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let i=vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return se.fromWorkingColorSpace(qe.copy(this),t),Math.round(Be(qe.r*255,0,255))*65536+Math.round(Be(qe.g*255,0,255))*256+Math.round(Be(qe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Ue){se.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Vr);let i=ha(Si.h,Vr.h,e),s=ha(Si.s,Vr.s,e),r=ha(Si.l,Vr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Wt;Wt.NAMES=vu;var sf=0,Di=class extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Gs(),this.name="",this.blending=As,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Xa&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Os=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new I,Gr=new vt,Ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jc&&(t.usage=this.usage),t}};var xo=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yo=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},rf=0,bn=new Xt,Ra=new ze,bs=new I,fn=new Pi,nr=new Pi,De=new I,Ee=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yu(t)?yo:xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,i){return bn.makeTranslation(t,e,i),this.applyMatrix4(bn),this}scale(t,e,i){return bn.makeScale(t,e,i),this.applyMatrix4(bn),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];nr.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(fn.min,nr.min),fn.expandByPoint(De),De.addVectors(fn.max,nr.max),fn.expandByPoint(De)):(fn.expandByPoint(nr.min),fn.expandByPoint(nr.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),De.add(bs)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new I,l[A]=new I;let c=new I,h=new I,u=new I,d=new vt,p=new vt,g=new vt,_=new I,m=new I;function f(A,M,b){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(_),a[M].add(_),a[b].add(_),l[A].add(m),l[M].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,M=x.length;A<M;++A){let b=x[A],P=b.start,B=b.count;for(let k=P,W=P+B;k<W;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new I,v=new I,C=new I,E=new I;function R(A){C.fromBufferAttribute(s,A),E.copy(C);let M=a[A];y.copy(M),y.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(E,M);let P=v.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,M=x.length;A<M;++A){let b=x[A],P=b.start,B=b.count;for(let k=P,W=P+B;k<W;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gh=new Xt,Wi=new hr,Wr=new Li,_h=new I,Xr=new I,qr=new I,Yr=new I,Ca=new I,Zr=new I,xh=new I,Jr=new I,Se=class extends ze{constructor(t=new Ee,e=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ca.fromBufferAttribute(u,t),o?Zr.addScaledVector(Ca,h):Zr.addScaledVector(Ca.sub(e),h))}e.add(Zr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Wr,_h)===null||Wi.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(gh),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,C=y;v<C;v+=3){let E=a.getX(v),R=a.getX(v+1),A=a.getX(v+2);s=$r(this,f,t,i,c,h,u,E,R,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let x=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=$r(this,o,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,C=y;v<C;v+=3){let E=v,R=v+1,A=v+2;s=$r(this,f,t,i,c,h,u,E,R,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let x=m,y=m+1,v=m+2;s=$r(this,o,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function of(n,t,e,i,s,r,o,a){let l;if(t.side===sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ci,a),l===null)return null;Jr.copy(a),Jr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jr);return c<e.near||c>e.far?null:{distance:c,point:Jr.clone(),object:n}}function $r(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Xr),n.getVertexPosition(l,qr),n.getVertexPosition(c,Yr);let h=of(n,t,e,i,Xr,qr,Yr,xh);if(h){let u=new I;$i.getBarycoord(xh,Xr,qr,Yr,u),s&&(h.uv=$i.getInterpolatedAttribute(s,a,l,c,u,new vt)),r&&(h.uv1=$i.getInterpolatedAttribute(r,a,l,c,u,new vt)),o&&(h.normal=$i.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};$i.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=u}return h}var mi=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(_,m,f,x,y,v,C,E,R,A,M){let b=v/R,P=C/A,B=v/2,k=C/2,W=E/2,Q=R+1,Z=A+1,nt=0,q=0,ot=new I;for(let dt=0;dt<Z;dt++){let Mt=dt*P-k;for(let Yt=0;Yt<Q;Yt++){let he=Yt*b-B;ot[_]=he*x,ot[m]=Mt*y,ot[f]=W,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[f]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Yt/R),u.push(1-dt/A),nt+=1}}for(let dt=0;dt<A;dt++)for(let Mt=0;Mt<R;Mt++){let Yt=d+Mt+Q*dt,he=d+Mt+Q*(dt+1),$=d+(Mt+1)+Q*(dt+1),rt=d+(Mt+1)+Q*dt;l.push(Yt,he,rt),l.push(he,$,rt),q+=6}a.addGroup(p,q,M),p+=q,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Je(n){let t={};for(let e=0;e<n.length;e++){let i=ks(n[e]);for(let s in i)t[s]=i[s]}return t}function af(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Mu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var lf={clone:ks,merge:Je},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=af(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vo=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new I,yh=new vt,vh=new vt,$e=class extends vo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,yh,vh),e.subVectors(vh,yh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ws=-90,Ss=1,Dl=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(ws,Ss,t,e);s.layers=this.layers,this.add(s);let r=new $e(ws,Ss,t,e);r.layers=this.layers,this.add(r);let o=new $e(ws,Ss,t,e);o.layers=this.layers,this.add(o);let a=new $e(ws,Ss,t,e);a.layers=this.layers,this.add(a);let l=new $e(ws,Ss,t,e);l.layers=this.layers,this.add(l);let c=new $e(ws,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Mo=class extends rn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ul=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Ai});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=qn),new Dl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ia=new I,uf=new I,df=new Ht,hi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ia.subVectors(i,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ia),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||df.getNormalMatrix(t),s=this.coplanarPoint(Ia).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Li,Kr=new I,ur=class{constructor(t=new hi,e=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],x=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-p,v-f).normalize(),i[1].setComponents(l+r,d+c,m+p,v+f).normalize(),i[2].setComponents(l+o,d+h,m+g,v+x).normalize(),i[3].setComponents(l-o,d-h,m-g,v-x).normalize(),i[4].setComponents(l-a,d-u,m-_,v-y).normalize(),e===ui)i[5].setComponents(l+a,d+u,m+_,v+y).normalize();else if(e===fo)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Kr.x=s.normal.x>0?t.max.x:t.min.x,Kr.y=s.normal.y>0?t.max.y:t.min.y,Kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ff(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bs=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let x=f*d-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(y/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let y=x+c*f,v=x+c*(f+1),C=x+1+c*(f+1),E=x+1+c*f;p.push(y,v,E),p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mf=`#ifdef USE_ALPHAHASH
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
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bf=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ef=`vec3 objectNormal = vec3( normal );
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
#endif`,Rf=`#ifdef USE_BUMPMAP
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Of=`#define PI 3.141592653589793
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,dp=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Rp=`#ifdef USE_MORPHNORMALS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:pf,alphahash_pars_fragment:mf,alphamap_fragment:gf,alphamap_pars_fragment:_f,alphatest_fragment:xf,alphatest_pars_fragment:yf,aomap_fragment:vf,aomap_pars_fragment:Mf,batching_pars_vertex:bf,batching_vertex:wf,begin_vertex:Sf,beginnormal_vertex:Ef,bsdfs:Tf,iridescence_fragment:Af,bumpmap_pars_fragment:Rf,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:Lf,color_fragment:Df,color_pars_fragment:Uf,color_pars_vertex:Nf,color_vertex:Ff,common:Of,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Bf,displacementmap_pars_vertex:zf,displacementmap_vertex:Hf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Gf,colorspace_fragment:Wf,colorspace_pars_fragment:Xf,envmap_fragment:qf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:Zf,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:op,envmap_vertex:$f,fog_vertex:Kf,fog_pars_vertex:Qf,fog_fragment:jf,fog_pars_fragment:tp,gradientmap_pars_fragment:ep,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:ap,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:hp,lights_physical_fragment:up,lights_physical_pars_fragment:dp,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:yp,map_fragment:vp,map_pars_fragment:Mp,map_particle_fragment:bp,map_particle_pars_fragment:wp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Rp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Ip,normal_fragment_begin:Pp,normal_fragment_maps:Lp,normal_pars_fragment:Dp,normal_pars_vertex:Up,normal_vertex:Np,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:zp,opaque_fragment:Hp,packing:Vp,premultiplied_alpha_fragment:Gp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:$p,shadowmap_vertex:Kp,shadowmask_pars_fragment:Qp,skinbase_vertex:jp,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:_0,cube_frag:x0,depth_vert:y0,depth_frag:v0,distanceRGBA_vert:M0,distanceRGBA_frag:b0,equirect_vert:w0,equirect_frag:S0,linedashed_vert:E0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:k0,meshtoon_vert:B0,meshtoon_frag:z0,points_vert:H0,points_frag:V0,shadow_vert:G0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},lt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Xn={basic:{uniforms:Je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Je([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Je([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Je([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Je([lt.points,lt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Je([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Je([lt.common,lt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Je([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Je([lt.sprite,lt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Je([lt.common,lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Je([lt.lights,lt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Xn.physical={uniforms:Je([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Qr={r:0,b:0,g:0},qi=new Sn,Y0=new Xt;function Z0(n,t,e,i,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1,v=g(x);v===null?f(a,l):v&&v.isColor&&(f(v,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===Wo)?(h===void 0&&(h=new Se(new mi(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:ks(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(y.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(qi)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==fe,(u!==v||d!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Se(new Bs(2,2),new Zn({name:"BackgroundMaterial",uniforms:ks(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=se.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,y){x.getRGB(Qr,Mu(n)),i.buffers.color.setClear(Qr.r,Qr.g,Qr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(a,l)},render:_,addToRenderList:m}}function J0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,P,B,k,W){let Q=!1,Z=u(k,B,P);r!==Z&&(r=Z,c(r.object)),Q=p(b,k,B,W),Q&&g(b,k,B,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(b,P,B,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,B){let k=B.wireframe===!0,W=i[b.id];W===void 0&&(W={},i[b.id]=W);let Q=W[P.id];Q===void 0&&(Q={},W[P.id]=Q);let Z=Q[k];return Z===void 0&&(Z=d(l()),Q[k]=Z),Z}function d(b){let P=[],B=[],k=[];for(let W=0;W<e;W++)P[W]=0,B[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:k,object:b,attributes:{},index:null}}function p(b,P,B,k){let W=r.attributes,Q=P.attributes,Z=0,nt=B.getAttributes();for(let q in nt)if(nt[q].location>=0){let dt=W[q],Mt=Q[q];if(Mt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),dt===void 0||dt.attribute!==Mt||Mt&&dt.data!==Mt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function g(b,P,B,k){let W={},Q=P.attributes,Z=0,nt=B.getAttributes();for(let q in nt)if(nt[q].location>=0){let dt=Q[q];dt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor));let Mt={};Mt.attribute=dt,dt&&dt.data&&(Mt.data=dt.data),W[q]=Mt,Z++}r.attributes=W,r.attributesNum=Z,r.index=k}function _(){let b=r.newAttributes;for(let P=0,B=b.length;P<B;P++)b[P]=0}function m(b){f(b,0)}function f(b,P){let B=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;B[b]=1,k[b]===0&&(n.enableVertexAttribArray(b),k[b]=1),W[b]!==P&&(n.vertexAttribDivisor(b,P),W[b]=P)}function x(){let b=r.newAttributes,P=r.enabledAttributes;for(let B=0,k=P.length;B<k;B++)P[B]!==b[B]&&(n.disableVertexAttribArray(B),P[B]=0)}function y(b,P,B,k,W,Q,Z){Z===!0?n.vertexAttribIPointer(b,P,B,W,Q):n.vertexAttribPointer(b,P,B,k,W,Q)}function v(b,P,B,k){_();let W=k.attributes,Q=B.getAttributes(),Z=P.defaultAttributeValues;for(let nt in Q){let q=Q[nt];if(q.location>=0){let ot=W[nt];if(ot===void 0&&(nt==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),nt==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){let dt=ot.normalized,Mt=ot.itemSize,Yt=t.get(ot);if(Yt===void 0)continue;let he=Yt.buffer,$=Yt.type,rt=Yt.bytesPerElement,Et=$===n.INT||$===n.UNSIGNED_INT||ot.gpuType===mc;if(ot.isInterleavedBufferAttribute){let ht=ot.data,Lt=ht.stride,Ot=ot.offset;if(ht.isInstancedInterleavedBuffer){for(let Zt=0;Zt<q.locationSize;Zt++)f(q.location+Zt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Zt=0;Zt<q.locationSize;Zt++)m(q.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,he);for(let Zt=0;Zt<q.locationSize;Zt++)y(q.location+Zt,Mt/q.locationSize,$,dt,Lt*rt,(Ot+Mt/q.locationSize*Zt)*rt,Et)}else{if(ot.isInstancedBufferAttribute){for(let ht=0;ht<q.locationSize;ht++)f(q.location+ht,ot.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ht=0;ht<q.locationSize;ht++)m(q.location+ht);n.bindBuffer(n.ARRAY_BUFFER,he);for(let ht=0;ht<q.locationSize;ht++)y(q.location+ht,Mt/q.locationSize,$,dt,Mt*rt,Mt/q.locationSize*ht*rt,Et)}}else if(Z!==void 0){let dt=Z[nt];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(q.location,dt);break;case 3:n.vertexAttrib3fv(q.location,dt);break;case 4:n.vertexAttrib4fv(q.location,dt);break;default:n.vertexAttrib1fv(q.location,dt)}}}}x()}function C(){A();for(let b in i){let P=i[b];for(let B in P){let k=P[B];for(let W in k)h(k[W].object),delete k[W];delete P[B]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let B in P){let k=P[B];for(let W in k)h(k[W].object),delete k[W];delete P[B]}delete i[b.id]}function R(b){for(let P in i){let B=i[P];if(B[b.id]===void 0)continue;let k=B[b.id];for(let W in k)h(k[W].object),delete k[W];delete B[b.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function $0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function K0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==wn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let A=R===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==fi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Yn&&!A)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function Q0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new hi,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,y=x*4,v=f.clippingState||null;l.value=v,v=h(g,d,y,p);for(let C=0;C!==y;++C)v[C]=e[C];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,v=p;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function j0(n){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=Ls:a===tl&&(o.mapping=Ds),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===tl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ul(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var bo=class extends vo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,Mh=[.125,.215,.35,.446,.526,.582],Ki=20,Pa=new bo,bh=new Wt,La=null,Da=0,Ua=0,Na=!1,Zi=(1+Math.sqrt(5))/2,Es=1/Zi,wh=[new I(-Zi,Es,0),new I(Zi,Es,0),new I(-Es,0,Zi),new I(Es,0,Zi),new I(0,Zi,-Es),new I(0,Zi,Es),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],wo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){La=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Da,Ua),this._renderer.xr.enabled=Na,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:xr,format:wn,colorSpace:Vs,depthBuffer:!1},s=Sh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tm(r)),this._blurMaterial=em(r,t,e)}return s}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,i,s){let a=new $e(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bh),h.toneMapping=Ri,h.autoClear=!1;let p=new Os({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new Se(new mi,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(bh),_=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):x===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let y=this._cubeSize;jr(s,x*y,f>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ls||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;jr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Pa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wh[(s-r-1)%wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Se(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let f=[],x=0;for(let R=0;R<Ki;++R){let A=R/_,M=Math.exp(-A*A/2);f.push(M),R===0?x+=M:R<m&&(x+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[s],C=3*v*(s>y-Ts?s-y+Ts:0),E=4*(this._cubeSize-v);jr(e,C,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Pa)}};function tm(n){let t=[],e=[],i=[],s=n,r=n-Ts+1+Mh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ts?l=Mh[o-n+Ts-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,x=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,A=E>2?0:-1,M=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];x.set(M,_*g*E),y.set(d,m*g*E);let b=[E,E,E,E,E,E];v.set(b,f*g*E)}let C=new Ee;C.setAttribute("position",new Ie(x,_)),C.setAttribute("uv",new Ie(y,m)),C.setAttribute("faceIndex",new Ie(v,f)),t.push(C),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Sh(n,t,e){let i=new pi(n,t,e);return i.texture.mapping=Wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function em(n,t,e){let i=new Float32Array(Ki),s=new I(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Eh(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Th(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function nm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ja||l===tl,h=l===Ls||l===Ds;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new wo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function im(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sm(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let x=p.array;_=p.version;for(let y=0,v=x.length;y<v;y+=3){let C=x[y+0],E=x[y+1],R=x[y+2];d.push(C,E,E,R,R,C)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let C=y+0,E=y+1,R=y+2;d.push(C,E,E,R,R,C)}}else return;let m=new(yu(d)?yo:xo)(d,1);m.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function rm(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(d,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*_[x];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function om(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function am(n,t,e){let i=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*C*4*u),R=new go(E,v,C,u);R.type=Yn,R.needsUpdate=!0;let A=y*4;for(let b=0;b<u;b++){let P=m[b],B=f[b],k=x[b],W=v*C*4*b;for(let Q=0;Q<P.count;Q++){let Z=Q*A;p===!0&&(s.fromBufferAttribute(P,Q),E[W+Z+0]=s.x,E[W+Z+1]=s.y,E[W+Z+2]=s.z,E[W+Z+3]=0),g===!0&&(s.fromBufferAttribute(B,Q),E[W+Z+4]=s.x,E[W+Z+5]=s.y,E[W+Z+6]=s.z,E[W+Z+7]=0),_===!0&&(s.fromBufferAttribute(k,Q),E[W+Z+8]=s.x,E[W+Z+9]=s.y,E[W+Z+10]=s.z,E[W+Z+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new vt(v,C)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function lm(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var So=class extends rn{constructor(t,e,i,s,r,o,a,l,c,h=Rs){if(h!==Rs&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Rs&&(i=ts),i===void 0&&h===Fs&&(i=Ns),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wu=new rn,Ah=new So(1,1),Su=new go,Eu=new Ll,Tu=new Mo,Rh=[],Ch=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function Ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function qo(n,t){let e=Ch[t];e===void 0&&(e=new Int32Array(t),Ch[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function fm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Lh.set(i),n.uniformMatrix2fv(this.addr,!1,Lh),Le(e,i)}}function pm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Ph.set(i),n.uniformMatrix3fv(this.addr,!1,Ph),Le(e,i)}}function mm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Ih.set(i),n.uniformMatrix4fv(this.addr,!1,Ih),Le(e,i)}}function gm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function vm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function Sm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ah.compareFunction=xu,r=Ah):r=wu,e.setTexture2D(t||r,s)}function Em(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Eu,s)}function Tm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Tu,s)}function Am(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Su,s)}function Rm(n){switch(n){case 5126:return cm;case 35664:return hm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return _m;case 35668:case 35672:return xm;case 35669:case 35673:return ym;case 5125:return vm;case 36294:return Mm;case 36295:return bm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Am}}function Cm(n,t){n.uniform1fv(this.addr,t)}function Im(n,t){let e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function Pm(n,t){let e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function Lm(n,t){let e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function Dm(n,t){let e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Um(n,t){let e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Nm(n,t){let e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fm(n,t){n.uniform1iv(this.addr,t)}function Om(n,t){n.uniform2iv(this.addr,t)}function km(n,t){n.uniform3iv(this.addr,t)}function Bm(n,t){n.uniform4iv(this.addr,t)}function zm(n,t){n.uniform1uiv(this.addr,t)}function Hm(n,t){n.uniform2uiv(this.addr,t)}function Vm(n,t){n.uniform3uiv(this.addr,t)}function Gm(n,t){n.uniform4uiv(this.addr,t)}function Wm(n,t,e){let i=this.cache,s=t.length,r=qo(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wu,r[o])}function Xm(n,t,e){let i=this.cache,s=t.length,r=qo(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eu,r[o])}function qm(n,t,e){let i=this.cache,s=t.length,r=qo(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Tu,r[o])}function Ym(n,t,e){let i=this.cache,s=t.length,r=qo(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Su,r[o])}function Zm(n){switch(n){case 5126:return Cm;case 35664:return Im;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return km;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return Hm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}var Nl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}},Fl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zm(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Fa=/(\w+)(\])?(\[|\.)?/g;function Dh(n,t){n.seq.push(t),n.map[t.id]=t}function Jm(n,t,e){let i=n.name,s=i.length;for(Fa.lastIndex=0;;){let r=Fa.exec(i),o=Fa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dh(e,c===void 0?new Nl(a,n,t):new Fl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ol(a),Dh(e,u)),e=u}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Jm(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Uh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var $m=37297,Km=0;function Qm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Nh=new Ht;function jm(n){se._getMatrix(Nh,se.workingColorSpace,n);let t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Xo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qm(n.getShaderSource(t),o)}else return s}function t1(n,t){let e=jm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e1(n,t){let e;switch(t){case Ed:e="Linear";break;case Td:e="Reinhard";break;case Ad:e="Cineon";break;case pc:e="ACESFilmic";break;case Cd:e="AgX";break;case Id:e="Neutral";break;case Rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var to=new I;function n1(){se.getLuminanceCoefficients(to);let n=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function s1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function r1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function rr(n){return n!==""}function Oh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(n){return n.replace(o1,l1)}var a1=new Map;function l1(n,t){let e=Gt[t];if(e===void 0){let i=a1.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kl(e)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(n){return n.replace(c1,h1)}function h1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function u1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===su?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function d1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ds&&(t="ENVMAP_MODE_REFRACTION"),t}function p1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ru:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case Sd:t="ENVMAP_BLENDING_ADD";break}return t}function m1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function g1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=u1(e),c=d1(e),h=f1(e),u=p1(e),d=m1(e),p=i1(e),g=s1(r),_=s.createProgram(),m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),f.length>0&&(f+=`
`)):(m=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),f=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?e1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),n1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),o=kl(o),o=Oh(o,e),o=kh(o,e),a=kl(a),a=Oh(a,e),a=kh(a,e),o=Bh(o),a=Bh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=x+m+o,v=x+f+a,C=Uh(s,s.VERTEX_SHADER,y),E=Uh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(C).trim(),W=s.getShaderInfoLog(E).trim(),Q=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,E);else{let nt=Fh(s,C,"vertex"),q=Fh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+nt+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||W==="")&&(Z=!1);Z&&(P.diagnostics={runnable:Q,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(C),s.deleteShader(E),A=new Is(s,_),M=r1(s,_)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,$m)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=E,this}var _1=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zl(t),e.set(t,i)),i}},zl=class{constructor(t){this.id=_1++,this.code=t,this.usedTimes=0}};function x1(n,t,e,i,s,r,o){let a=new _o,l=new Bl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,P,B,k){let W=B.fog,Q=k.geometry,Z=M.isMeshStandardMaterial?B.environment:null,nt=(M.isMeshStandardMaterial?e:t).get(M.envMap||Z),q=nt&&nt.mapping===Wo?nt.image.height:null,ot=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Mt=dt!==void 0?dt.length:0,Yt=0;Q.morphAttributes.position!==void 0&&(Yt=1),Q.morphAttributes.normal!==void 0&&(Yt=2),Q.morphAttributes.color!==void 0&&(Yt=3);let he,$,rt,Et;if(ot){let ue=Xn[ot];he=ue.vertexShader,$=ue.fragmentShader}else he=M.vertexShader,$=M.fragmentShader,l.update(M),rt=l.getVertexShaderID(M),Et=l.getFragmentShaderID(M);let ht=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),Ot=k.isInstancedMesh===!0,Zt=k.isBatchedMesh===!0,be=!!M.map,ne=!!M.matcap,Ae=!!nt,F=!!M.aoMap,vn=!!M.lightMap,jt=!!M.bumpMap,te=!!M.normalMap,It=!!M.displacementMap,ge=!!M.emissiveMap,Rt=!!M.metalnessMap,T=!!M.roughnessMap,w=M.anisotropy>0,H=M.clearcoat>0,j=M.dispersion>0,et=M.iridescence>0,J=M.sheen>0,Tt=M.transmission>0,ut=w&&!!M.anisotropyMap,gt=H&&!!M.clearcoatMap,ie=H&&!!M.clearcoatNormalMap,it=H&&!!M.clearcoatRoughnessMap,_t=et&&!!M.iridescenceMap,Pt=et&&!!M.iridescenceThicknessMap,Dt=J&&!!M.sheenColorMap,xt=J&&!!M.sheenRoughnessMap,ee=!!M.specularMap,Vt=!!M.specularColorMap,pe=!!M.specularIntensityMap,D=Tt&&!!M.transmissionMap,ct=Tt&&!!M.thicknessMap,Y=!!M.gradientMap,tt=!!M.alphaMap,mt=M.alphaTest>0,ft=!!M.alphaHash,Bt=!!M.extensions,we=Ri;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(we=n.toneMapping);let We={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:he,fragmentShader:$,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Zt,batchingColor:Zt&&k._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&k.instanceColor!==null,instancingMorph:Ot&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Vs,alphaToCoverage:!!M.alphaToCoverage,map:be,matcap:ne,envMap:Ae,envMapMode:Ae&&nt.mapping,envMapCubeUVHeight:q,aoMap:F,lightMap:vn,bumpMap:jt,normalMap:te,displacementMap:d&&It,emissiveMap:ge,normalMapObjectSpace:te&&M.normalMapType===Nd,normalMapTangentSpace:te&&M.normalMapType===_u,metalnessMap:Rt,roughnessMap:T,anisotropy:w,anisotropyMap:ut,clearcoat:H,clearcoatMap:gt,clearcoatNormalMap:ie,clearcoatRoughnessMap:it,dispersion:j,iridescence:et,iridescenceMap:_t,iridescenceThicknessMap:Pt,sheen:J,sheenColorMap:Dt,sheenRoughnessMap:xt,specularMap:ee,specularColorMap:Vt,specularIntensityMap:pe,transmission:Tt,transmissionMap:D,thicknessMap:ct,gradientMap:Y,opaque:M.transparent===!1&&M.blending===As&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:mt,alphaHash:ft,combine:M.combine,mapUv:be&&_(M.map.channel),aoMapUv:F&&_(M.aoMap.channel),lightMapUv:vn&&_(M.lightMap.channel),bumpMapUv:jt&&_(M.bumpMap.channel),normalMapUv:te&&_(M.normalMap.channel),displacementMapUv:It&&_(M.displacementMap.channel),emissiveMapUv:ge&&_(M.emissiveMap.channel),metalnessMapUv:Rt&&_(M.metalnessMap.channel),roughnessMapUv:T&&_(M.roughnessMap.channel),anisotropyMapUv:ut&&_(M.anisotropyMap.channel),clearcoatMapUv:gt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(M.sheenRoughnessMap.channel),specularMapUv:ee&&_(M.specularMap.channel),specularColorMapUv:Vt&&_(M.specularColorMap.channel),specularIntensityMapUv:pe&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:ct&&_(M.thicknessMap.channel),alphaMapUv:tt&&_(M.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(te||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Q.attributes.uv&&(be||tt),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:k.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:be&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===fe,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||Zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function f(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(x(b,M),y(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=g[M.type],P;if(b){let B=Xn[b];P=lf.clone(B.uniforms)}else P=M.uniforms;return P}function C(M,b){let P;for(let B=0,k=h.length;B<k;B++){let W=h[B];if(W.cacheKey===b){P=W,++P.usedTimes;break}}return P===void 0&&(P=new g1(n,b,M,r),h.push(P)),P}function E(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:A}}function y1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function v1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,p,g,_,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||v1),i.length>1&&i.sort(d||Hh),s.length>1&&s.sort(d||Hh)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function M1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vh,n.set(i,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function b1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Wt};break;case"SpotLight":e={position:new I,direction:new I,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function w1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var S1=0;function E1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function T1(n){let t=new b1,e=w1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new Xt,o=new Xt;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,x=0,y=0,v=0,C=0,E=0,R=0;c.sort(E1);for(let M=0,b=c.length;M<b;M++){let P=c[M],B=P.color,k=P.intensity,W=P.distance,Q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],k);R++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,q=e.get(P);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=P.shadow.matrix,x++}i.directional[p]=Z,p++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(B).multiplyScalar(k),Z.distance=W,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[_]=Z;let nt=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,nt.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[_]=nt.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=Q,v++}_++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(B).multiplyScalar(k),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Z,m++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let nt=P.shadow,q=e.get(P);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,q.shadowCameraNear=nt.camera.near,q.shadowCameraFar=nt.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=Z,g++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(k),Z.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[f]=Z,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==C||A.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=C,A.numLightProbes=R,i.version=S1++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let y=c[f];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Gh(n){let t=new T1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function A1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gh(n),t.set(s,[a])):r>=o.length?(a=new Gh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hl=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`;function I1(n,t,e){let i=new ur,s=new vt,r=new vt,o=new ye,a=new Hl({depthPacking:Ud}),l=new Vl,c={},h=e.maxTextureSize,u={[Ci]:sn,[sn]:Ci,[nn]:nn},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:R1,fragmentShader:C1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let f=this.type;this.render=function(E,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ai),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=f!==ci&&this.type===ci,W=f===ci&&this.type!==ci;for(let Q=0,Z=E.length;Q<Z;Q++){let nt=E[Q],q=nt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ot=q.getFrameExtents();if(s.multiply(ot),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,q.mapSize.y=r.y)),q.map===null||k===!0||W===!0){let Mt=this.type!==ci?{minFilter:pn,magFilter:pn}:{};q.map!==null&&q.map.dispose(),q.map=new pi(s.x,s.y,Mt),q.map.texture.name=nt.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let dt=q.getViewportCount();for(let Mt=0;Mt<dt;Mt++){let Yt=q.getViewport(Mt);o.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),B.viewport(o),q.updateMatrices(nt,Mt),i=q.getFrustum(),v(R,A,q.camera,nt,this.type)}q.isPointLightShadow!==!0&&this.type===ci&&x(q,A),q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,P)};function x(E,R){let A=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,A,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,A,p,_,null)}function y(E,R,A,M){let b=null,P=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=A.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=b.uuid,k=R.uuid,W=c[B];W===void 0&&(W={},c[B]=W);let Q=W[k];Q===void 0&&(Q=b.clone(),W[k]=Q,R.addEventListener("dispose",C)),b=Q}if(b.visible=R.visible,b.wireframe=R.wireframe,M===ci?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=n.properties.get(b);B.light=A}return b}function v(E,R,A,M,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ci)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let k=t.update(E),W=E.material;if(Array.isArray(W)){let Q=k.groups;for(let Z=0,nt=Q.length;Z<nt;Z++){let q=Q[Z],ot=W[q.materialIndex];if(ot&&ot.visible){let dt=y(E,ot,M,b);E.onBeforeShadow(n,E,R,A,k,dt,q),n.renderBufferDirect(A,null,k,dt,E,q),E.onAfterShadow(n,E,R,A,k,dt,q)}}}else if(W.visible){let Q=y(E,W,M,b);E.onBeforeShadow(n,E,R,A,k,Q,null),n.renderBufferDirect(A,null,k,Q,E,null),E.onAfterShadow(n,E,R,A,k,Q,null)}}let B=E.children;for(let k=0,W=B.length;k<W;k++)v(B[k],R,A,M,b)}function C(E){E.target.removeEventListener("dispose",C);for(let A in c){let M=c[A],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var P1={[qa]:Ya,[Za]:Ka,[Ja]:Qa,[Ps]:$a,[Ya]:qa,[Ka]:Za,[Qa]:Ja,[$a]:Ps};function L1(n,t){function e(){let D=!1,ct=new ye,Y=null,tt=new ye(0,0,0,0);return{setMask:function(mt){Y!==mt&&!D&&(n.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){D=mt},setClear:function(mt,ft,Bt,we,We){We===!0&&(mt*=we,ft*=we,Bt*=we),ct.set(mt,ft,Bt,we),tt.equals(ct)===!1&&(n.clearColor(mt,ft,Bt,we),tt.copy(ct))},reset:function(){D=!1,Y=null,tt.set(-1,0,0,0)}}}function i(){let D=!1,ct=!1,Y=null,tt=null,mt=null;return{setReversed:function(ft){if(ct!==ft){let Bt=t.get("EXT_clip_control");ct?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let we=mt;mt=null,this.setClear(we)}ct=ft},getReversed:function(){return ct},setTest:function(ft){ft?ht(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!D&&(n.depthMask(ft),Y=ft)},setFunc:function(ft){if(ct&&(ft=P1[ft]),tt!==ft){switch(ft){case qa:n.depthFunc(n.NEVER);break;case Ya:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=ft}},setLocked:function(ft){D=ft},setClear:function(ft){mt!==ft&&(ct&&(ft=1-ft),n.clearDepth(ft),mt=ft)},reset:function(){D=!1,Y=null,tt=null,mt=null,ct=!1}}}function s(){let D=!1,ct=null,Y=null,tt=null,mt=null,ft=null,Bt=null,we=null,We=null;return{setTest:function(ue){D||(ue?ht(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(ue){ct!==ue&&!D&&(n.stencilMask(ue),ct=ue)},setFunc:function(ue,Pn,ni){(Y!==ue||tt!==Pn||mt!==ni)&&(n.stencilFunc(ue,Pn,ni),Y=ue,tt=Pn,mt=ni)},setOp:function(ue,Pn,ni){(ft!==ue||Bt!==Pn||we!==ni)&&(n.stencilOp(ue,Pn,ni),ft=ue,Bt=Pn,we=ni)},setLocked:function(ue){D=ue},setClear:function(ue){We!==ue&&(n.clearStencil(ue),We=ue)},reset:function(){D=!1,ct=null,Y=null,tt=null,mt=null,ft=null,Bt=null,we=null,We=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,y=null,v=null,C=null,E=null,R=new Wt(0,0,0),A=0,M=!1,b=null,P=null,B=null,k=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,nt=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=nt>=1):q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=nt>=2);let ot=null,dt={},Mt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),he=new ye().fromArray(Mt),$=new ye().fromArray(Yt);function rt(D,ct,Y,tt){let mt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(D,ft),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Y;Bt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(ct+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return ft}let Et={};Et[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(Ps),jt(!1),te(Wc),ht(n.CULL_FACE),F(Ai);function ht(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Lt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ot(D,ct){return u[D]!==ct?(n.bindFramebuffer(D,ct),u[D]=ct,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Zt(D,ct){let Y=p,tt=!1;if(D){Y=d.get(ct),Y===void 0&&(Y=[],d.set(ct,Y));let mt=D.textures;if(Y.length!==mt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Bt=mt.length;ft<Bt;ft++)Y[ft]=n.COLOR_ATTACHMENT0+ft;Y.length=mt.length,tt=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Y)}function be(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let ne={[Ji]:n.FUNC_ADD,[od]:n.FUNC_SUBTRACT,[ad]:n.FUNC_REVERSE_SUBTRACT};ne[ld]=n.MIN,ne[cd]=n.MAX;let Ae={[hd]:n.ZERO,[ud]:n.ONE,[dd]:n.SRC_COLOR,[Wa]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[gd]:n.DST_COLOR,[pd]:n.DST_ALPHA,[fd]:n.ONE_MINUS_SRC_COLOR,[Xa]:n.ONE_MINUS_SRC_ALPHA,[_d]:n.ONE_MINUS_DST_COLOR,[md]:n.ONE_MINUS_DST_ALPHA,[yd]:n.CONSTANT_COLOR,[vd]:n.ONE_MINUS_CONSTANT_COLOR,[Md]:n.CONSTANT_ALPHA,[bd]:n.ONE_MINUS_CONSTANT_ALPHA};function F(D,ct,Y,tt,mt,ft,Bt,we,We,ue){if(D===Ai){_===!0&&(Lt(n.BLEND),_=!1);return}if(_===!1&&(ht(n.BLEND),_=!0),D!==rd){if(D!==m||ue!==M){if((f!==Ji||v!==Ji)&&(n.blendEquation(n.FUNC_ADD),f=Ji,v=Ji),ue)switch(D){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xc:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,y=null,C=null,E=null,R.set(0,0,0),A=0,m=D,M=ue}return}mt=mt||ct,ft=ft||Y,Bt=Bt||tt,(ct!==f||mt!==v)&&(n.blendEquationSeparate(ne[ct],ne[mt]),f=ct,v=mt),(Y!==x||tt!==y||ft!==C||Bt!==E)&&(n.blendFuncSeparate(Ae[Y],Ae[tt],Ae[ft],Ae[Bt]),x=Y,y=tt,C=ft,E=Bt),(we.equals(R)===!1||We!==A)&&(n.blendColor(we.r,we.g,we.b,We),R.copy(we),A=We),m=D,M=!1}function vn(D,ct){D.side===nn?Lt(n.CULL_FACE):ht(n.CULL_FACE);let Y=D.side===sn;ct&&(Y=!Y),jt(Y),D.blending===As&&D.transparent===!1?F(Ai):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let tt=D.stencilWrite;a.setTest(tt),tt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ge(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(D){b!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),b=D)}function te(D){D!==id?(ht(n.CULL_FACE),D!==P&&(D===Wc?n.cullFace(n.BACK):D===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),P=D}function It(D){D!==B&&(Z&&n.lineWidth(D),B=D)}function ge(D,ct,Y){D?(ht(n.POLYGON_OFFSET_FILL),(k!==ct||W!==Y)&&(n.polygonOffset(ct,Y),k=ct,W=Y)):Lt(n.POLYGON_OFFSET_FILL)}function Rt(D){D?ht(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function T(D){D===void 0&&(D=n.TEXTURE0+Q-1),ot!==D&&(n.activeTexture(D),ot=D)}function w(D,ct,Y){Y===void 0&&(ot===null?Y=n.TEXTURE0+Q-1:Y=ot);let tt=dt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},dt[Y]=tt),(tt.type!==D||tt.texture!==ct)&&(ot!==Y&&(n.activeTexture(Y),ot=Y),n.bindTexture(D,ct||Et[D]),tt.type=D,tt.texture=ct)}function H(){let D=dt[ot];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(D){he.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),he.copy(D))}function xt(D){$.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function ee(D,ct){let Y=c.get(ct);Y===void 0&&(Y=new WeakMap,c.set(ct,Y));let tt=Y.get(D);tt===void 0&&(tt=n.getUniformBlockIndex(ct,D.name),Y.set(D,tt))}function Vt(D,ct){let tt=c.get(ct).get(D);l.get(ct)!==tt&&(n.uniformBlockBinding(ct,tt,D.__bindingPointIndex),l.set(ct,tt))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,dt={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,y=null,v=null,C=null,E=null,R=new Wt(0,0,0),A=0,M=!1,b=null,P=null,B=null,k=null,W=null,he.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Lt,bindFramebuffer:Ot,drawBuffers:Zt,useProgram:be,setBlending:F,setMaterial:vn,setFlipSided:jt,setCullFace:te,setLineWidth:It,setPolygonOffset:ge,setScissorTest:Rt,activeTexture:T,bindTexture:w,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:_t,texImage3D:Pt,updateUBOMapping:ee,uniformBlockBinding:Vt,texStorage2D:ie,texStorage3D:it,texSubImage2D:J,texSubImage3D:Tt,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Dt,viewport:xt,reset:pe}}function Wh(n,t,e,i){let s=D1(i);switch(e){case hu:return n*t;case du:return n*t;case fu:return n*t*2;case pu:return n*t/s.components*s.byteLength;case xc:return n*t/s.components*s.byteLength;case mu:return n*t*2/s.components*s.byteLength;case yc:return n*t*2/s.components*s.byteLength;case uu:return n*t*3/s.components*s.byteLength;case wn:return n*t*4/s.components*s.byteLength;case vc:return n*t*4/s.components*s.byteLength;case oo:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(n,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(n,8)*Math.max(t,8)/2;case ol:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ho:case wl:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gu:case El:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tl:case Al:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D1(n){switch(n){case fi:case au:return{byteLength:1,components:1};case cr:case lu:case xr:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case ts:case mc:case Yn:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function U1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,w){return p?new OffscreenCanvas(T,w):po("canvas")}function _(T,w,H){let j=1,et=Rt(T);if((et.width>H||et.height>H)&&(j=H/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(j*et.width),Tt=Math.floor(j*et.height);u===void 0&&(u=g(J,Tt));let ut=w?g(J,Tt):u;return ut.width=J,ut.height=Tt,ut.getContext("2d").drawImage(T,0,0,J,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Tt+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(T,w,H,j,et=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=w;if(w===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),w===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),w===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),w===n.RGBA){let Tt=et?Xo:se.getTransfer(j);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=Tt===fe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(T,w){let H;return T?w===null||w===ts||w===Ns?H=n.DEPTH24_STENCIL8:w===Yn?H=n.DEPTH32F_STENCIL8:w===cr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ts||w===Ns?H=n.DEPTH_COMPONENT24:w===Yn?H=n.DEPTH_COMPONENT32F:w===cr&&(H=n.DEPTH_COMPONENT16),H}function C(T,w){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function E(T){let w=T.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&h.delete(w)}function R(T){let w=T.target;w.removeEventListener("dispose",R),b(w)}function A(T){let w=i.get(T);if(w.__webglInit===void 0)return;let H=T.source,j=d.get(H);if(j){let et=j[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(T),Object.keys(j).length===0&&d.delete(H)}i.remove(T)}function M(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let H=T.source,j=d.get(H);delete j[w.__cacheKey],o.memory.textures--}function b(T){let w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let et=0;et<w.__webglFramebuffer[j].length;et++)n.deleteFramebuffer(w.__webglFramebuffer[j][et]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=T.textures;for(let j=0,et=H.length;j<et;j++){let J=i.get(H[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(H[j])}i.remove(T)}let P=0;function B(){P=0}function k(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function W(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function Q(T,w){let H=i.get(T);if(T.isVideoTexture&&It(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,T,w);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function Z(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){$(H,T,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function nt(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){$(H,T,w);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function q(T,w){let H=i.get(T);if(T.version>0&&H.__version!==T.version){rt(H,T,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let ot={[Us]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},dt={[pn]:n.NEAREST,[Ld]:n.NEAREST_MIPMAP_NEAREST,[Ur]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[aa]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},Mt={[Fd]:n.NEVER,[Vd]:n.ALWAYS,[Od]:n.LESS,[xu]:n.LEQUAL,[kd]:n.EQUAL,[Hd]:n.GEQUAL,[Bd]:n.GREATER,[zd]:n.NOTEQUAL};function Yt(T,w){if(w.type===Yn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===qn||w.magFilter===aa||w.magFilter===Ur||w.magFilter===ji||w.minFilter===qn||w.minFilter===aa||w.minFilter===Ur||w.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ot[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ot[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ot[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,dt[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,dt[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==Ur&&w.minFilter!==ji||w.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function he(T,w){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",E));let j=w.source,et=d.get(j);et===void 0&&(et={},d.set(j,et));let J=W(w);if(J!==T.__cacheKey){et[J]===void 0&&(et[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[J].usedTimes++;let Tt=et[T.__cacheKey];Tt!==void 0&&(et[T.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(w)),T.__cacheKey=J,T.__webglTexture=et[J].texture}return H}function $(T,w,H){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);let et=he(T,w),J=w.source;e.bindTexture(j,T.__webglTexture,n.TEXTURE0+H);let Tt=i.get(J);if(J.version!==Tt.__version||et===!0){e.activeTexture(n.TEXTURE0+H);let ut=se.getPrimaries(se.workingColorSpace),gt=w.colorSpace===Ti?null:se.getPrimaries(w.colorSpace),ie=w.colorSpace===Ti||ut===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let it=_(w.image,!1,s.maxTextureSize);it=ge(w,it);let _t=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),Dt=y(w.internalFormat,_t,Pt,w.colorSpace,w.isVideoTexture);Yt(j,w);let xt,ee=w.mipmaps,Vt=w.isVideoTexture!==!0,pe=Tt.__version===void 0||et===!0,D=J.dataReady,ct=C(w,it);if(w.isDepthTexture)Dt=v(w.format===Fs,w.type),pe&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,Dt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Dt,it.width,it.height,0,_t,Pt,null));else if(w.isDataTexture)if(ee.length>0){Vt&&pe&&e.texStorage2D(n.TEXTURE_2D,ct,Dt,ee[0].width,ee[0].height);for(let Y=0,tt=ee.length;Y<tt;Y++)xt=ee[Y],Vt?D&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,Pt,xt.data):e.texImage2D(n.TEXTURE_2D,Y,Dt,xt.width,xt.height,0,_t,Pt,xt.data);w.generateMipmaps=!1}else Vt?(pe&&e.texStorage2D(n.TEXTURE_2D,ct,Dt,it.width,it.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,_t,Pt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,it.width,it.height,0,_t,Pt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Vt&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Dt,ee[0].width,ee[0].height,it.depth);for(let Y=0,tt=ee.length;Y<tt;Y++)if(xt=ee[Y],w.format!==wn)if(_t!==null)if(Vt){if(D)if(w.layerUpdates.size>0){let mt=Wh(xt.width,xt.height,w.format,w.type);for(let ft of w.layerUpdates){let Bt=xt.data.subarray(ft*mt/xt.data.BYTES_PER_ELEMENT,(ft+1)*mt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ft,xt.width,xt.height,1,_t,Bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,it.depth,_t,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Dt,xt.width,xt.height,it.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,it.depth,_t,Pt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Dt,xt.width,xt.height,it.depth,0,_t,Pt,xt.data)}else{Vt&&pe&&e.texStorage2D(n.TEXTURE_2D,ct,Dt,ee[0].width,ee[0].height);for(let Y=0,tt=ee.length;Y<tt;Y++)xt=ee[Y],w.format!==wn?_t!==null?Vt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Dt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?D&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,xt.width,xt.height,_t,Pt,xt.data):e.texImage2D(n.TEXTURE_2D,Y,Dt,xt.width,xt.height,0,_t,Pt,xt.data)}else if(w.isDataArrayTexture)if(Vt){if(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Dt,it.width,it.height,it.depth),D)if(w.layerUpdates.size>0){let Y=Wh(it.width,it.height,w.format,w.type);for(let tt of w.layerUpdates){let mt=it.data.subarray(tt*Y/it.data.BYTES_PER_ELEMENT,(tt+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,_t,Pt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Pt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,it.width,it.height,it.depth,0,_t,Pt,it.data);else if(w.isData3DTexture)Vt?(pe&&e.texStorage3D(n.TEXTURE_3D,ct,Dt,it.width,it.height,it.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Pt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,it.width,it.height,it.depth,0,_t,Pt,it.data);else if(w.isFramebufferTexture){if(pe)if(Vt)e.texStorage2D(n.TEXTURE_2D,ct,Dt,it.width,it.height);else{let Y=it.width,tt=it.height;for(let mt=0;mt<ct;mt++)e.texImage2D(n.TEXTURE_2D,mt,Dt,Y,tt,0,_t,Pt,null),Y>>=1,tt>>=1}}else if(ee.length>0){if(Vt&&pe){let Y=Rt(ee[0]);e.texStorage2D(n.TEXTURE_2D,ct,Dt,Y.width,Y.height)}for(let Y=0,tt=ee.length;Y<tt;Y++)xt=ee[Y],Vt?D&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,_t,Pt,xt):e.texImage2D(n.TEXTURE_2D,Y,Dt,_t,Pt,xt);w.generateMipmaps=!1}else if(Vt){if(pe){let Y=Rt(it);e.texStorage2D(n.TEXTURE_2D,ct,Dt,Y.width,Y.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Pt,it)}else e.texImage2D(n.TEXTURE_2D,0,Dt,_t,Pt,it);m(w)&&f(j),Tt.__version=J.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function rt(T,w,H){if(w.image.length!==6)return;let j=he(T,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);let J=i.get(et);if(et.version!==J.__version||j===!0){e.activeTexture(n.TEXTURE0+H);let Tt=se.getPrimaries(se.workingColorSpace),ut=w.colorSpace===Ti?null:se.getPrimaries(w.colorSpace),gt=w.colorSpace===Ti||Tt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let ie=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,_t=[];for(let tt=0;tt<6;tt++)!ie&&!it?_t[tt]=_(w.image[tt],!0,s.maxCubemapSize):_t[tt]=it?w.image[tt].image:w.image[tt],_t[tt]=ge(w,_t[tt]);let Pt=_t[0],Dt=r.convert(w.format,w.colorSpace),xt=r.convert(w.type),ee=y(w.internalFormat,Dt,xt,w.colorSpace),Vt=w.isVideoTexture!==!0,pe=J.__version===void 0||j===!0,D=et.dataReady,ct=C(w,Pt);Yt(n.TEXTURE_CUBE_MAP,w);let Y;if(ie){Vt&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,ee,Pt.width,Pt.height);for(let tt=0;tt<6;tt++){Y=_t[tt].mipmaps;for(let mt=0;mt<Y.length;mt++){let ft=Y[mt];w.format!==wn?Dt!==null?Vt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,ft.width,ft.height,Dt,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,ee,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,ft.width,ft.height,Dt,xt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,ee,ft.width,ft.height,0,Dt,xt,ft.data)}}}else{if(Y=w.mipmaps,Vt&&pe){Y.length>0&&ct++;let tt=Rt(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,ee,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){Vt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,_t[tt].width,_t[tt].height,Dt,xt,_t[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,_t[tt].width,_t[tt].height,0,Dt,xt,_t[tt].data);for(let mt=0;mt<Y.length;mt++){let Bt=Y[mt].image[tt].image;Vt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,Bt.width,Bt.height,Dt,xt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,ee,Bt.width,Bt.height,0,Dt,xt,Bt.data)}}else{Vt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Dt,xt,_t[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,Dt,xt,_t[tt]);for(let mt=0;mt<Y.length;mt++){let ft=Y[mt];Vt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,Dt,xt,ft.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,ee,Dt,xt,ft.image[tt])}}}m(w)&&f(n.TEXTURE_CUBE_MAP),J.__version=et.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Et(T,w,H,j,et,J){let Tt=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),gt=y(H.internalFormat,Tt,ut,H.colorSpace),ie=i.get(w),it=i.get(H);if(it.__renderTarget=w,!ie.__hasExternalTextures){let _t=Math.max(1,w.width>>J),Pt=Math.max(1,w.height>>J);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,J,gt,_t,Pt,w.depth,0,Tt,ut,null):e.texImage2D(et,J,gt,_t,Pt,0,Tt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),te(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,et,it.__webglTexture,0,jt(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,et,it.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(T,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let j=w.depthTexture,et=j&&j.isDepthTexture?j.type:null,J=v(w.stencilBuffer,et),Tt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=jt(w);te(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,J,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,T)}else{let j=w.textures;for(let et=0;et<j.length;et++){let J=j[et],Tt=r.convert(J.format,J.colorSpace),ut=r.convert(J.type),gt=y(J.internalFormat,Tt,ut,J.colorSpace),ie=jt(w);H&&te(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,gt,w.width,w.height):te(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,gt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,gt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Q(w.depthTexture,0);let et=j.__webglTexture,J=jt(w);if(w.depthTexture.format===Rs)te(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(w.depthTexture.format===Fs)te(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ot(T){let w=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=j}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Lt(w.__webglFramebuffer,T)}else if(H){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),ht(w.__webglDepthbuffer[j],T,!1);else{let et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ht(w.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(T,w,H){let j=i.get(T);w!==void 0&&Et(j.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ot(T)}function be(T){let w=T.texture,H=i.get(T),j=i.get(w);T.addEventListener("dispose",R);let et=T.textures,J=T.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let gt=0;gt<w.mipmaps.length;gt++)H.__webglFramebuffer[ut][gt]=n.createFramebuffer()}else H.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)H.__webglFramebuffer[ut]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ut=0,gt=et.length;ut<gt;ut++){let ie=i.get(et[ut]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&te(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let gt=et[ut];H.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);let ie=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),_t=y(gt.internalFormat,ie,it,gt.colorSpace,T.isXRRenderTarget===!0),Pt=jt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,_t,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)Et(H.__webglFramebuffer[ut][gt],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else Et(H.__webglFramebuffer[ut],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(w)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,gt=et.length;ut<gt;ut++){let ie=et[ut],it=i.get(ie);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Yt(n.TEXTURE_2D,ie),Et(H.__webglFramebuffer,T,ie,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),m(ie)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),Yt(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)Et(H.__webglFramebuffer[gt],T,w,n.COLOR_ATTACHMENT0,ut,gt);else Et(H.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,ut,0);m(w)&&f(ut),e.unbindTexture()}T.depthBuffer&&Ot(T)}function ne(T){let w=T.textures;for(let H=0,j=w.length;H<j;H++){let et=w[H];if(m(et)){let J=x(T),Tt=i.get(et).__webglTexture;e.bindTexture(J,Tt),f(J),e.unbindTexture()}}}let Ae=[],F=[];function vn(T){if(T.samples>0){if(te(T)===!1){let w=T.textures,H=T.width,j=T.height,et=n.COLOR_BUFFER_BIT,J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(T),ut=w.length>1;if(ut)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);let ie=i.get(w[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,et,n.NEAREST),l===!0&&(Ae.length=0,F.length=0,Ae.push(n.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ae.push(J),F.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);let ie=i.get(w[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function jt(T){return Math.min(s.maxSamples,T.samples)}function te(T){let w=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(T){let w=o.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function ge(T,w){let H=T.colorSpace,j=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Vs&&H!==Ti&&(se.getTransfer(H)===fe?(j!==wn||et!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=Q,this.setTexture2DArray=Z,this.setTexture3D=nt,this.setTextureCube=q,this.rebindTextures=Zt,this.setupRenderTarget=be,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=vn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=te}function N1(n,t){function e(i,s=Ti){let r,o=se.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return n.BYTE;if(i===lu)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===mc)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===uu)return n.RGB;if(i===wn)return n.RGBA;if(i===du)return n.LUMINANCE;if(i===fu)return n.LUMINANCE_ALPHA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===pu)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===mu)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===vc)return n.RGBA_INTEGER;if(i===oo||i===ao||i===lo||i===co)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===il||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===al||i===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ol||i===al)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===yl||i===vl||i===Ml||i===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ml)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ho||i===wl||i===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ho)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gu||i===El||i===Tl||i===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gl=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Re=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:O1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends Ii{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=new Wl,m=e.getContextAttributes(),f=null,x=null,y=[],v=[],C=new vt,E=null,R=new $e;R.viewport=new ye;let A=new $e;A.viewport=new ye;let M=[R,A],b=new Gl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=y[$];return rt===void 0&&(rt=new or,y[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=y[$];return rt===void 0&&(rt=new or,y[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=y[$];return rt===void 0&&(rt=new or,y[$]=rt),rt.getHandSpace()};function k($){let rt=v.indexOf($.inputSource);if(rt===-1)return;let Et=y[rt];Et!==void 0&&(Et.update($.inputSource,$.frame,c||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<y.length;$++){let rt=v[$];rt!==null&&(v[$]=null,y[$].disconnect(rt))}P=null,B=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,x=null,he.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new pi(p.framebufferWidth,p.framebufferHeight,{format:wn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,Et=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Fs:Rs,Et=m.stencil?Ns:ts);let Lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new pi(d.textureWidth,d.textureHeight,{format:wn,type:fi,depthTexture:new So(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q($){for(let rt=0;rt<$.removed.length;rt++){let Et=$.removed[rt],ht=v.indexOf(Et);ht>=0&&(v[ht]=null,y[ht].disconnect(Et))}for(let rt=0;rt<$.added.length;rt++){let Et=$.added[rt],ht=v.indexOf(Et);if(ht===-1){for(let Ot=0;Ot<y.length;Ot++)if(Ot>=v.length){v.push(Et),ht=Ot;break}else if(v[Ot]===null){v[Ot]=Et,ht=Ot;break}if(ht===-1)break}let Lt=y[ht];Lt&&Lt.connect(Et)}}let Z=new I,nt=new I;function q($,rt,Et){Z.setFromMatrixPosition(rt.matrixWorld),nt.setFromMatrixPosition(Et.matrixWorld);let ht=Z.distanceTo(nt),Lt=rt.projectionMatrix.elements,Ot=Et.projectionMatrix.elements,Zt=Lt[14]/(Lt[10]-1),be=Lt[14]/(Lt[10]+1),ne=(Lt[9]+1)/Lt[5],Ae=(Lt[9]-1)/Lt[5],F=(Lt[8]-1)/Lt[0],vn=(Ot[8]+1)/Ot[0],jt=Zt*F,te=Zt*vn,It=ht/(-F+vn),ge=It*-F;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ge),$.translateZ(It),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Lt[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Rt=Zt+It,T=be+It,w=jt-ge,H=te+(ht-ge),j=ne*be/T*Rt,et=Ae*be/T*Rt;$.projectionMatrix.makePerspective(w,H,j,et,Rt,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ot($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let rt=$.near,Et=$.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),b.near=A.near=R.near=rt,b.far=A.far=R.far=Et,(P!==b.near||B!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,B=b.far),R.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,b.layers.mask=R.layers.mask|A.layers.mask;let ht=$.parent,Lt=b.cameras;ot(b,ht);for(let Ot=0;Ot<Lt.length;Ot++)ot(Lt[Ot],ht);Lt.length===2?q(b,R,A):b.projectionMatrix.copy(R.projectionMatrix),dt($,b,ht)};function dt($,rt,Et){Et===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Cl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Mt=null;function Yt($,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ht=!1;Et.length!==b.cameras.length&&(b.cameras.length=0,ht=!0);for(let Ot=0;Ot<Et.length;Ot++){let Zt=Et[Ot],be=null;if(p!==null)be=p.getViewport(Zt);else{let Ae=u.getViewSubImage(d,Zt);be=Ae.viewport,Ot===0&&(t.setRenderTargetTextures(x,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(x))}let ne=M[Ot];ne===void 0&&(ne=new $e,ne.layers.enable(Ot),ne.viewport=new ye,M[Ot]=ne),ne.matrix.fromArray(Zt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Zt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(be.x,be.y,be.width,be.height),Ot===0&&(b.matrix.copy(ne.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ht===!0&&b.cameras.push(ne)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let Ot=u.getDepthInformation(Et[0]);Ot&&Ot.isValid&&Ot.texture&&_.init(t,Ot,s.renderState)}}for(let Et=0;Et<y.length;Et++){let ht=v[Et],Lt=y[Et];ht!==null&&Lt!==void 0&&Lt.update(ht,rt,c||o)}Mt&&Mt($,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let he=new bu;he.setAnimationLoop(Yt),this.setAnimationLoop=function($){Mt=$},this.dispose=function(){}}},Yi=new Sn,B1=new Xt;function z1(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Mu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,x,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===sn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===sn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),y=x.envMap,v=x.envMapRotation;y&&(m.envMap.value=y,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(Yi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let v=y.program;i.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let C=y.program;i.updateUBOMapping(x,C);let E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let y=u();x.__bindingPointIndex=y;let v=n.createBuffer(),C=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=s[x.id],v=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,R=v.length;E<R;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=A.length;M<b;M++){let P=A[M];if(p(P,E,M,C)===!0){let B=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],W=0;for(let Q=0;Q<k.length;Q++){let Z=k[Q],nt=_(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,B+W,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,y,v,C){let E=x.value,R=y+"_"+v;if(C[R]===void 0)return typeof E=="number"||typeof E=="boolean"?C[R]=E:C[R]=E.clone(),!0;{let A=C[R];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return C[R]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(x){let y=x.uniforms,v=0,C=16;for(let R=0,A=y.length;R<A;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,P=M.length;b<P;b++){let B=M[b],k=Array.isArray(B.value)?B.value:[B.value];for(let W=0,Q=k.length;W<Q;W++){let Z=k[W],nt=_(Z),q=v%C,ot=q%nt.boundary,dt=q+ot;v+=ot,dt!==0&&C-dt<nt.storage&&(v+=C-dt),B.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=nt.storage}}}let E=v%C;return E>0&&(v+=C-E),x.__size=v,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Eo=class{constructor(t={}){let{canvas:e=Wd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=Ri,this.toneMappingExposure=1;let v=this,C=!1,E=0,R=0,A=null,M=-1,b=null,P=new ye,B=new ye,k=null,W=new Wt(0),Q=0,Z=e.width,nt=e.height,q=1,ot=null,dt=null,Mt=new ye(0,0,Z,nt),Yt=new ye(0,0,Z,nt),he=!1,$=new ur,rt=!1,Et=!1,ht=new Xt,Lt=new Xt,Ot=new I,Zt=new ye,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Ae(){return A===null?q:1}let F=i;function vn(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),F===null){let U="webgl2";if(F=vn(U,S),F===null)throw vn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let jt,te,It,ge,Rt,T,w,H,j,et,J,Tt,ut,gt,ie,it,_t,Pt,Dt,xt,ee,Vt,pe,D;function ct(){jt=new im(F),jt.init(),Vt=new N1(F,jt),te=new K0(F,jt,t,Vt),It=new L1(F,jt),te.reverseDepthBuffer&&d&&It.buffers.depth.setReversed(!0),ge=new om(F),Rt=new y1,T=new U1(F,jt,It,Rt,te,Vt,ge),w=new j0(v),H=new nm(v),j=new ff(F),pe=new J0(F,j),et=new sm(F,j,ge,pe),J=new lm(F,et,j,ge),Dt=new am(F,te,T),it=new Q0(Rt),Tt=new x1(v,w,H,jt,te,pe,it),ut=new z1(v,Rt),gt=new M1,ie=new A1(jt),Pt=new Z0(v,w,H,It,J,p,l),_t=new I1(v,J,te),D=new H1(F,ge,te,It),xt=new $0(F,jt,ge),ee=new rm(F,jt,ge),ge.programs=Tt.programs,v.capabilities=te,v.extensions=jt,v.properties=Rt,v.renderLists=gt,v.shadowMap=_t,v.state=It,v.info=ge}ct();let Y=new Xl(v,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=jt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=jt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(Z,nt,!1))},this.getSize=function(S){return S.set(Z,nt)},this.setSize=function(S,U,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,nt=U,e.width=Math.floor(S*q),e.height=Math.floor(U*q),V===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Z*q,nt*q).floor()},this.setDrawingBufferSize=function(S,U,V){Z=S,nt=U,q=V,e.width=Math.floor(S*V),e.height=Math.floor(U*V),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(Mt)},this.setViewport=function(S,U,V,G){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,U,V,G),It.viewport(P.copy(Mt).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Yt)},this.setScissor=function(S,U,V,G){S.isVector4?Yt.set(S.x,S.y,S.z,S.w):Yt.set(S,U,V,G),It.scissor(B.copy(Yt).multiplyScalar(q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(S){It.setScissorTest(he=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(S=!0,U=!0,V=!0){let G=0;if(S){let N=!1;if(A!==null){let st=A.texture.format;N=st===vc||st===yc||st===xc}if(N){let st=A.texture.type,pt=st===fi||st===ts||st===cr||st===Ns||st===gc||st===_c,bt=Pt.getClearColor(),wt=Pt.getClearAlpha(),Nt=bt.r,zt=bt.g,St=bt.b;pt?(g[0]=Nt,g[1]=zt,g[2]=St,g[3]=wt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Nt,_[1]=zt,_[2]=St,_[3]=wt,F.clearBufferiv(F.COLOR,0,_))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),V&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),ie.dispose(),Rt.dispose(),w.dispose(),H.dispose(),J.dispose(),pe.dispose(),D.dispose(),Tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Fc),Y.removeEventListener("sessionend",Oc),Hi.stop()};function tt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=ge.autoReset,U=_t.enabled,V=_t.autoUpdate,G=_t.needsUpdate,N=_t.type;ct(),ge.autoReset=S,_t.enabled=U,_t.autoUpdate=V,_t.needsUpdate=G,_t.type=N}function ft(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Bt(S){let U=S.target;U.removeEventListener("dispose",Bt),we(U)}function we(S){We(S),Rt.remove(S)}function We(S){let U=Rt.get(S).programs;U!==void 0&&(U.forEach(function(V){Tt.releaseProgram(V)}),S.isShaderMaterial&&Tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,V,G,N,st){U===null&&(U=be);let pt=N.isMesh&&N.matrixWorld.determinant()<0,bt=td(S,U,V,G,N);It.setMaterial(G,pt);let wt=V.index,Nt=1;if(G.wireframe===!0){if(wt=et.getWireframeAttribute(V),wt===void 0)return;Nt=2}let zt=V.drawRange,St=V.attributes.position,oe=zt.start*Nt,me=(zt.start+zt.count)*Nt;st!==null&&(oe=Math.max(oe,st.start*Nt),me=Math.min(me,(st.start+st.count)*Nt)),wt!==null?(oe=Math.max(oe,0),me=Math.min(me,wt.count)):St!=null&&(oe=Math.max(oe,0),me=Math.min(me,St.count));let _e=me-oe;if(_e<0||_e===1/0)return;pe.setup(N,G,bt,V,wt);let tn,le=xt;if(wt!==null&&(tn=j.get(wt),le=ee,le.setIndex(tn)),N.isMesh)G.wireframe===!0?(It.setLineWidth(G.wireframeLinewidth*Ae()),le.setMode(F.LINES)):le.setMode(F.TRIANGLES);else if(N.isLine){let At=G.linewidth;At===void 0&&(At=1),It.setLineWidth(At*Ae()),N.isLineSegments?le.setMode(F.LINES):N.isLineLoop?le.setMode(F.LINE_LOOP):le.setMode(F.LINE_STRIP)}else N.isPoints?le.setMode(F.POINTS):N.isSprite&&le.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)le.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))le.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let At=N._multiDrawStarts,ii=N._multiDrawCounts,ce=N._multiDrawCount,Ln=wt?j.get(wt).bytesPerElement:1,us=Rt.get(G).currentProgram.getUniforms();for(let un=0;un<ce;un++)us.setValue(F,"_gl_DrawID",un),le.render(At[un]/Ln,ii[un])}else if(N.isInstancedMesh)le.renderInstances(oe,_e,N.count);else if(V.isInstancedBufferGeometry){let At=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ii=Math.min(V.instanceCount,At);le.renderInstances(oe,_e,ii)}else le.render(oe,_e)};function ue(S,U,V){S.transparent===!0&&S.side===nn&&S.forceSinglePass===!1?(S.side=sn,S.needsUpdate=!0,Dr(S,U,V),S.side=Ci,S.needsUpdate=!0,Dr(S,U,V),S.side=nn):Dr(S,U,V)}this.compile=function(S,U,V=null){V===null&&(V=S),f=ie.get(V),f.init(U),y.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),S!==V&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let G=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let st=N.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){let bt=st[pt];ue(bt,V,N),G.add(bt)}else ue(st,V,N),G.add(st)}),y.pop(),f=null,G},this.compileAsync=function(S,U,V=null){let G=this.compile(S,U,V);return new Promise(N=>{function st(){if(G.forEach(function(pt){Rt.get(pt).currentProgram.isReady()&&G.delete(pt)}),G.size===0){N(S);return}setTimeout(st,10)}jt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Pn=null;function ni(S){Pn&&Pn(S)}function Fc(){Hi.stop()}function Oc(){Hi.start()}let Hi=new bu;Hi.setAnimationLoop(ni),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(S){Pn=S,Y.setAnimationLoop(S),S===null?Hi.stop():Hi.start()},Y.addEventListener("sessionstart",Fc),Y.addEventListener("sessionend",Oc),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,U,A),f=ie.get(S,y.length),f.init(U),y.push(f),Lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Lt),Et=this.localClippingEnabled,rt=it.init(this.clippingPlanes,Et),m=gt.get(S,x.length),m.init(),x.push(m),Y.enabled===!0&&Y.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&oa(st,U,-1/0,v.sortObjects)}oa(S,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ot,dt),ne=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ne&&Pt.addToRenderList(m,S),this.info.render.frame++,rt===!0&&it.beginShadows();let V=f.state.shadowsArray;_t.render(V,S,U),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){let st=U.cameras;if(N.length>0)for(let pt=0,bt=st.length;pt<bt;pt++){let wt=st[pt];Bc(G,N,S,wt)}ne&&Pt.render(S);for(let pt=0,bt=st.length;pt<bt;pt++){let wt=st[pt];kc(m,S,wt,wt.viewport)}}else N.length>0&&Bc(G,N,S,U),ne&&Pt.render(S),kc(m,S,U);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(v,S,U),pe.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(f=y[y.length-1],rt===!0&&it.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function oa(S,U,V,G){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){G&&Zt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Lt);let pt=J.update(S),bt=S.material;bt.visible&&m.push(S,pt,bt,V,Zt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let pt=J.update(S),bt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Zt.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Zt.copy(pt.boundingSphere.center)),Zt.applyMatrix4(S.matrixWorld).applyMatrix4(Lt)),Array.isArray(bt)){let wt=pt.groups;for(let Nt=0,zt=wt.length;Nt<zt;Nt++){let St=wt[Nt],oe=bt[St.materialIndex];oe&&oe.visible&&m.push(S,pt,oe,V,Zt.z,St)}}else bt.visible&&m.push(S,pt,bt,V,Zt.z,null)}}let st=S.children;for(let pt=0,bt=st.length;pt<bt;pt++)oa(st[pt],U,V,G)}function kc(S,U,V,G){let N=S.opaque,st=S.transmissive,pt=S.transparent;f.setupLightsView(V),rt===!0&&it.setGlobalState(v.clippingPlanes,V),G&&It.viewport(P.copy(G)),N.length>0&&Lr(N,U,V),st.length>0&&Lr(st,U,V),pt.length>0&&Lr(pt,U,V),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Bc(S,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new pi(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?xr:fi,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let st=f.state.transmissionRenderTarget[G.id],pt=G.viewport||P;st.setSize(pt.z,pt.w);let bt=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(W),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Pt.render(V);let wt=v.toneMapping;v.toneMapping=Ri;let Nt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),rt===!0&&it.setGlobalState(v.clippingPlanes,G),Lr(S,V,G),T.updateMultisampleRenderTarget(st),T.updateRenderTargetMipmap(st),jt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let St=0,oe=U.length;St<oe;St++){let me=U[St],_e=me.object,tn=me.geometry,le=me.material,At=me.group;if(le.side===nn&&_e.layers.test(G.layers)){let ii=le.side;le.side=sn,le.needsUpdate=!0,zc(_e,V,G,tn,le,At),le.side=ii,le.needsUpdate=!0,zt=!0}}zt===!0&&(T.updateMultisampleRenderTarget(st),T.updateRenderTargetMipmap(st))}v.setRenderTarget(bt),v.setClearColor(W,Q),Nt!==void 0&&(G.viewport=Nt),v.toneMapping=wt}function Lr(S,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,st=S.length;N<st;N++){let pt=S[N],bt=pt.object,wt=pt.geometry,Nt=G===null?pt.material:G,zt=pt.group;bt.layers.test(V.layers)&&zc(bt,U,V,wt,Nt,zt)}}function zc(S,U,V,G,N,st){S.onBeforeRender(v,U,V,G,N,st),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(v,U,V,G,S,st),N.transparent===!0&&N.side===nn&&N.forceSinglePass===!1?(N.side=sn,N.needsUpdate=!0,v.renderBufferDirect(V,U,G,N,S,st),N.side=Ci,N.needsUpdate=!0,v.renderBufferDirect(V,U,G,N,S,st),N.side=nn):v.renderBufferDirect(V,U,G,N,S,st),S.onAfterRender(v,U,V,G,N,st)}function Dr(S,U,V){U.isScene!==!0&&(U=be);let G=Rt.get(S),N=f.state.lights,st=f.state.shadowsArray,pt=N.state.version,bt=Tt.getParameters(S,N.state,st,U,V),wt=Tt.getProgramCacheKey(bt),Nt=G.programs;G.environment=S.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(S.isMeshStandardMaterial?H:w).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",Bt),Nt=new Map,G.programs=Nt);let zt=Nt.get(wt);if(zt!==void 0){if(G.currentProgram===zt&&G.lightsStateVersion===pt)return Vc(S,bt),zt}else bt.uniforms=Tt.getUniforms(S),S.onBeforeCompile(bt,v),zt=Tt.acquireProgram(bt,wt),Nt.set(wt,zt),G.uniforms=bt.uniforms;let St=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(St.clippingPlanes=it.uniform),Vc(S,bt),G.needsLights=nd(S),G.lightsStateVersion=pt,G.needsLights&&(St.ambientLightColor.value=N.state.ambient,St.lightProbe.value=N.state.probe,St.directionalLights.value=N.state.directional,St.directionalLightShadows.value=N.state.directionalShadow,St.spotLights.value=N.state.spot,St.spotLightShadows.value=N.state.spotShadow,St.rectAreaLights.value=N.state.rectArea,St.ltc_1.value=N.state.rectAreaLTC1,St.ltc_2.value=N.state.rectAreaLTC2,St.pointLights.value=N.state.point,St.pointLightShadows.value=N.state.pointShadow,St.hemisphereLights.value=N.state.hemi,St.directionalShadowMap.value=N.state.directionalShadowMap,St.directionalShadowMatrix.value=N.state.directionalShadowMatrix,St.spotShadowMap.value=N.state.spotShadowMap,St.spotLightMatrix.value=N.state.spotLightMatrix,St.spotLightMap.value=N.state.spotLightMap,St.pointShadowMap.value=N.state.pointShadowMap,St.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=zt,G.uniformsList=null,zt}function Hc(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Is.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Vc(S,U){let V=Rt.get(S);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function td(S,U,V,G,N){U.isScene!==!0&&(U=be),T.resetTextureUnits();let st=U.fog,pt=G.isMeshStandardMaterial?U.environment:null,bt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vs,wt=(G.isMeshStandardMaterial?H:w).get(G.envMap||pt),Nt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),St=!!V.morphAttributes.position,oe=!!V.morphAttributes.normal,me=!!V.morphAttributes.color,_e=Ri;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(_e=v.toneMapping);let tn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,le=tn!==void 0?tn.length:0,At=Rt.get(G),ii=f.state.lights;if(rt===!0&&(Et===!0||S!==b)){let Mn=S===b&&G.id===M;it.setState(G,S,Mn)}let ce=!1;G.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ii.state.version||At.outputColorSpace!==bt||N.isBatchedMesh&&At.batching===!1||!N.isBatchedMesh&&At.batching===!0||N.isBatchedMesh&&At.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&At.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&At.instancing===!1||!N.isInstancedMesh&&At.instancing===!0||N.isSkinnedMesh&&At.skinning===!1||!N.isSkinnedMesh&&At.skinning===!0||N.isInstancedMesh&&At.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&At.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&At.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&At.instancingMorph===!1&&N.morphTexture!==null||At.envMap!==wt||G.fog===!0&&At.fog!==st||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==it.numPlanes||At.numIntersection!==it.numIntersection)||At.vertexAlphas!==Nt||At.vertexTangents!==zt||At.morphTargets!==St||At.morphNormals!==oe||At.morphColors!==me||At.toneMapping!==_e||At.morphTargetsCount!==le)&&(ce=!0):(ce=!0,At.__version=G.version);let Ln=At.currentProgram;ce===!0&&(Ln=Dr(G,U,N));let us=!1,un=!1,$s=!1,xe=Ln.getUniforms(),Wn=At.uniforms;if(It.useProgram(Ln.program)&&(us=!0,un=!0,$s=!0),G.id!==M&&(M=G.id,un=!0),us||b!==S){It.buffers.depth.getReversed()?(ht.copy(S.projectionMatrix),qd(ht),Yd(ht),xe.setValue(F,"projectionMatrix",ht)):xe.setValue(F,"projectionMatrix",S.projectionMatrix),xe.setValue(F,"viewMatrix",S.matrixWorldInverse);let xi=xe.map.cameraPosition;xi!==void 0&&xi.setValue(F,Ot.setFromMatrixPosition(S.matrixWorld)),te.logarithmicDepthBuffer&&xe.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,un=!0,$s=!0)}if(N.isSkinnedMesh){xe.setOptional(F,N,"bindMatrix"),xe.setOptional(F,N,"bindMatrixInverse");let Mn=N.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),xe.setValue(F,"boneTexture",Mn.boneTexture,T))}N.isBatchedMesh&&(xe.setOptional(F,N,"batchingTexture"),xe.setValue(F,"batchingTexture",N._matricesTexture,T),xe.setOptional(F,N,"batchingIdTexture"),xe.setValue(F,"batchingIdTexture",N._indirectTexture,T),xe.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&xe.setValue(F,"batchingColorTexture",N._colorsTexture,T));let Ks=V.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&Dt.update(N,V,Ln),(un||At.receiveShadow!==N.receiveShadow)&&(At.receiveShadow=N.receiveShadow,xe.setValue(F,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Wn.envMap.value=wt,Wn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Wn.envMapIntensity.value=U.environmentIntensity),un&&(xe.setValue(F,"toneMappingExposure",v.toneMappingExposure),At.needsLights&&ed(Wn,$s),st&&G.fog===!0&&ut.refreshFogUniforms(Wn,st),ut.refreshMaterialUniforms(Wn,G,q,nt,f.state.transmissionRenderTarget[S.id]),Is.upload(F,Hc(At),Wn,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Is.upload(F,Hc(At),Wn,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(F,"center",N.center),xe.setValue(F,"modelViewMatrix",N.modelViewMatrix),xe.setValue(F,"normalMatrix",N.normalMatrix),xe.setValue(F,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Mn=G.uniformsGroups;for(let xi=0,yi=Mn.length;xi<yi;xi++){let Gc=Mn[xi];D.update(Gc,Ln),D.bind(Gc,Ln)}}return Ln}function ed(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function nd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,U,V){Rt.get(S.texture).__webglTexture=U,Rt.get(S.depthTexture).__webglTexture=V;let G=Rt.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let V=Rt.get(S);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,V=0){A=S,E=U,R=V;let G=!0,N=null,st=!1,pt=!1;if(S){let wt=Rt.get(S);if(wt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(F.FRAMEBUFFER,null),G=!1;else if(wt.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(wt.__hasExternalTextures)T.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let St=S.depthTexture;if(wt.__boundDepthTexture!==St){if(St!==null&&Rt.has(St)&&(S.width!==St.image.width||S.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);let zt=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?N=zt[U][V]:N=zt[U],st=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?N=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?N=zt[V]:N=zt,P.copy(S.viewport),B.copy(S.scissor),k=S.scissorTest}else P.copy(Mt).multiplyScalar(q).floor(),B.copy(Yt).multiplyScalar(q).floor(),k=he;if(It.bindFramebuffer(F.FRAMEBUFFER,N)&&G&&It.drawBuffers(S,N),It.viewport(P),It.scissor(B),It.setScissorTest(k),st){let wt=Rt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,wt.__webglTexture,V)}else if(pt){let wt=Rt.get(S.texture),Nt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.__webglTexture,V||0,Nt)}M=-1},this.readRenderTargetPixels=function(S,U,V,G,N,st,pt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){It.bindFramebuffer(F.FRAMEBUFFER,bt);try{let wt=S.texture,Nt=wt.format,zt=wt.type;if(!te.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-G&&V>=0&&V<=S.height-N&&F.readPixels(U,V,G,N,Vt.convert(Nt),Vt.convert(zt),st)}finally{let wt=A!==null?Rt.get(A).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(S,U,V,G,N,st,pt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){let wt=S.texture,Nt=wt.format,zt=wt.type;if(!te.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-G&&V>=0&&V<=S.height-N){It.bindFramebuffer(F.FRAMEBUFFER,bt);let St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,st.byteLength,F.STREAM_READ),F.readPixels(U,V,G,N,Vt.convert(Nt),Vt.convert(zt),0);let oe=A!==null?Rt.get(A).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,oe);let me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Xd(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,st),F.deleteBuffer(St),F.deleteSync(me),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,V=0){S.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let G=Math.pow(2,-V),N=Math.floor(S.image.width*G),st=Math.floor(S.image.height*G),pt=U!==null?U.x:0,bt=U!==null?U.y:0;T.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,pt,bt,N,st),It.unbindTexture()},this.copyTextureToTexture=function(S,U,V=null,G=null,N=0){S.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let st,pt,bt,wt,Nt,zt,St,oe,me,_e=S.isCompressedTexture?S.mipmaps[N]:S.image;V!==null?(st=V.max.x-V.min.x,pt=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,wt=V.min.x,Nt=V.min.y,zt=V.isBox3?V.min.z:0):(st=_e.width,pt=_e.height,bt=_e.depth||1,wt=0,Nt=0,zt=0),G!==null?(St=G.x,oe=G.y,me=G.z):(St=0,oe=0,me=0);let tn=Vt.convert(U.format),le=Vt.convert(U.type),At;U.isData3DTexture?(T.setTexture3D(U,0),At=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),At=F.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),At=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let ii=F.getParameter(F.UNPACK_ROW_LENGTH),ce=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ln=F.getParameter(F.UNPACK_SKIP_PIXELS),us=F.getParameter(F.UNPACK_SKIP_ROWS),un=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,_e.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Nt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt);let $s=S.isDataArrayTexture||S.isData3DTexture,xe=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Wn=Rt.get(S),Ks=Rt.get(U),Mn=Rt.get(Wn.__renderTarget),xi=Rt.get(Ks.__renderTarget);It.bindFramebuffer(F.READ_FRAMEBUFFER,Mn.__webglFramebuffer),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let yi=0;yi<bt;yi++)$s&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(S).__webglTexture,N,zt+yi),S.isDepthTexture?(xe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,N,me+yi),F.blitFramebuffer(wt,Nt,st,pt,St,oe,st,pt,F.DEPTH_BUFFER_BIT,F.NEAREST)):xe?F.copyTexSubImage3D(At,N,St,oe,me+yi,wt,Nt,st,pt):F.copyTexSubImage2D(At,N,St,oe,me+yi,wt,Nt,st,pt);It.bindFramebuffer(F.READ_FRAMEBUFFER,null),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xe?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(At,N,St,oe,me,st,pt,bt,tn,le,_e.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(At,N,St,oe,me,st,pt,bt,tn,_e.data):F.texSubImage3D(At,N,St,oe,me,st,pt,bt,tn,le,_e):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,St,oe,st,pt,tn,le,_e.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,St,oe,_e.width,_e.height,tn,_e.data):F.texSubImage2D(F.TEXTURE_2D,N,St,oe,st,pt,tn,le,_e);F.pixelStorei(F.UNPACK_ROW_LENGTH,ii),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ln),F.pixelStorei(F.UNPACK_SKIP_ROWS,us),F.pixelStorei(F.UNPACK_SKIP_IMAGES,un),N===0&&U.generateMipmaps&&F.generateMipmap(At),It.unbindTexture()},this.copyTextureToTexture3D=function(S,U,V=null,G=null,N=0){return S.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,V,G,N)},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),It.unbindTexture()},this.resetState=function(){E=0,R=0,A=null,It.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var To=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ao=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xh=new I,qh=new ye,Yh=new ye,V1=new I,Zh=new Xt,eo=new I,Oa=new Li,Jh=new Xt,ka=new hr,dr=class extends Se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zc,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,eo),this.boundingBox.expandByPoint(eo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,eo),this.boundingSphere.expandByPoint(eo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(s),t.ray.intersectsSphere(Oa)!==!1&&(Jh.copy(s).invert(),ka.copy(t.ray).applyMatrix4(Jh),!(this.boundingBox!==null&&ka.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ka)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;qh.fromBufferAttribute(s.attributes.skinIndex,t),Yh.fromBufferAttribute(s.attributes.skinWeight,t),Xh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Yh.getComponent(r);if(o!==0){let a=qh.getComponent(r);Zh.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(V1.copy(Xh).applyMatrix4(Zh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},fr=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},ql=class extends rn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=pn,h=pn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$h=new Xt,G1=new Xt,Ro=class n{constructor(t=[],e=[]){this.uuid=Gs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Xt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:G1;$h.multiplyMatrices(a,e[r]),$h.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ql(e,t,t,wn,Yn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new fr),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}};var zs=class extends Di{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Co=new I,Io=new I,Kh=new Xt,ir=new hr,no=new Li,Ba=new I,Qh=new I,Yl=class extends ze{constructor(t=new Ee,e=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Co.fromBufferAttribute(e,s-1),Io.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Co.distanceTo(Io);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;Kh.copy(s).invert(),ir.copy(t.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let f=h.getX(_),x=h.getX(_+1),y=io(this,t,ir,l,f,x);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=io(this,t,ir,l,_,m);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let f=io(this,t,ir,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){let _=io(this,t,ir,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function io(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Co.fromBufferAttribute(o,s),Io.fromBufferAttribute(o,r),e.distanceSqToSegment(Co,Io,Ba,Qh)>i)return;Ba.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ba);if(!(l<t.near||l>t.far))return{distance:l,point:Qh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var jh=new I,tu=new I,pr=class extends Yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)jh.fromBufferAttribute(e,s),tu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+jh.distanceTo(tu);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ui=class extends rn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new I,s=[],r=[],o=[],a=new I,l=new Xt;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Be(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Be(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mr=class extends En{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zl=class extends mr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var so=new I,za=new bc,Ha=new bc,Va=new bc,gr=class extends En{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),c=so);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=so),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),za.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Ha.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Va.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ha.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Va.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(za.calc(l),Ha.calc(l),Va.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function W1(n,t){let e=1-n;return e*e*t}function X1(n,t){return 2*(1-n)*n*t}function q1(n,t){return n*n*t}function ar(n,t,e,i){return W1(n,t)+X1(n,e)+q1(n,i)}function Y1(n,t){let e=1-n;return e*e*e*t}function Z1(n,t){let e=1-n;return 3*e*e*n*t}function J1(n,t){return 3*(1-n)*n*n*t}function $1(n,t){return n*n*n*t}function lr(n,t,e,i,s){return Y1(n,t)+Z1(n,e)+J1(n,i)+$1(n,s)}var Po=class extends En{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends En{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y),lr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends En{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends En{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends En{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends En{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y),ar(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(eu(a,l.x,c.x,h.x,u.x),eu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:gr,CubicBezierCurve:Po,CubicBezierCurve3:Jl,EllipseCurve:mr,LineCurve:Lo,LineCurve3:$l,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Uo,SplineCurve:No}),Ql=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Kl[s.type]().fromJSON(s))}return this}},jl=class extends Ql{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Lo(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Do(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Po(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new No(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new mr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tc=class n extends Ee{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new vt,p=new I,g=new I,_=new I,m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let x=0;x<=e;x++){let y=i+x*h*s,v=Math.sin(y),C=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*C,o.push(u.x,u.y,u.z),d.x=x/e,d.y=E/(t.length-1),a.push(d.x,d.y);let R=l[3*E+0]*v,A=l[3*E+1],M=l[3*E+0]*C;c.push(R,A,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let v=y+x*t.length,C=v,E=v+t.length,R=v+t.length+1,A=v+1;r.push(C,E,A),r.push(R,A,E)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Fo=class n extends tc{constructor(t=1,e=1,i=4,s=8){let r=new jl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var $t=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],m=i/2,f=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(p,2));function x(){let v=new I,C=new I,E=0,R=(e-t)/i;for(let A=0;A<=r;A++){let M=[],b=A/r,P=b*(e-t)+t;for(let B=0;B<=s;B++){let k=B/s,W=k*l+a,Q=Math.sin(W),Z=Math.cos(W);C.x=P*Q,C.y=-b*i+m,C.z=P*Z,u.push(C.x,C.y,C.z),v.set(Q,R,Z).normalize(),d.push(v.x,v.y,v.z),p.push(k,1-b),M.push(g++)}_.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let b=_[M][A],P=_[M+1][A],B=_[M+1][A+1],k=_[M][A+1];(t>0||M!==0)&&(h.push(b,P,k),E+=3),(e>0||M!==r-1)&&(h.push(P,B,k),E+=3)}c.addGroup(f,E,0),f+=E}function y(v){let C=g,E=new vt,R=new I,A=0,M=v===!0?t:e,b=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let P=g;for(let B=0;B<=s;B++){let W=B/s*l+a,Q=Math.cos(W),Z=Math.sin(W);R.x=M*Z,R.y=m*b,R.z=M*Q,u.push(R.x,R.y,R.z),d.push(0,b,0),E.x=Q*.5+.5,E.y=Z*.5*b+.5,p.push(E.x,E.y),g++}for(let B=0;B<s;B++){let k=C+B,W=P+B;v===!0?h.push(W,W+1,k):h.push(W+1,W,k),A+=3}c.addGroup(f,A,v===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oo=class n extends $t{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ko=class n extends Ee{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new I,g=new vt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let f=r+m/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let f=0;f<i;f++){let x=f+m,y=x,v=x+i+1,C=x+i+2,E=x+1;a.push(y,v,E),a.push(v,C,E)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var gi=class n extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){let x=[],y=f/i,v=0;f===0&&o===0?v=.5/e:f===i&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+v,1-y),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){let y=h[f][x+1],v=h[f][x],C=h[f+1][x],E=h[f+1][x+1];(f!==0||o>0)&&p.push(y,v,E),(f!==i-1||l<Math.PI)&&p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bo=class n extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,x=(s+1)*p+g;o.push(_,m,x),o.push(m,f,x)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var zo=class n extends Ee{constructor(t=new Uo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new vt,h=new I,u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(p,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),x(),f()}function m(y){h=t.getPointAt(y/e,h);let v=o.normals[y],C=o.binormals[y];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,A=Math.sin(R),M=-Math.cos(R);l.x=M*v.x+A*C.x,l.y=M*v.y+A*C.y,l.z=M*v.z+A*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let C=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),R=(s+1)*y+v,A=(s+1)*(y-1)+v;g.push(C,E,A),g.push(E,R,A)}}function x(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Kl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var on=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ro(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function K1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends Hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:r=t,a=2*e-i;break;case Kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:o=t,l=2*i-e;break;case Kc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+x*o[c+C]+y*o[l+C]+v*o[u+C];return r}},nc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ic=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case Rl:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&K1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Rl;var es=class extends Fn{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=uo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Fn{};sc.prototype.ValueTypeName="color";var rc=class extends Fn{};rc.prototype.ValueTypeName="number";var oc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ho=class extends Fn{InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Fn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=uo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Fn{};ac.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Q1=new lc,cc=class{constructor(t){this.manager=t!==void 0?t:Q1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Go=class extends Vo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ga=new Xt,nu=new I,iu=new I,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(nu),iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(iu),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var uc=class extends hc{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wc="\\[\\]\\.:\\/",j1=new RegExp("["+wc+"]","g"),Sc="[^"+wc+"]",tg="[^"+wc.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",Sc),ng=/(WCOD+)?/.source.replace("WCOD",tg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),rg=new RegExp("^"+eg+ng+ig+sg+"$"),og=["material","materials","bones","map"],dc=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j1,"")}static parseTrackName(t){let e=rg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);og.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=dc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ug=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ln=(n,t,e)=>new I(n,t,e),_i={pelvis:[0,.95,0],spine:[0,1.06,-.005],chest:[0,1.22,-.01],neck:[0,1.475,-.015],head:[0,1.56,0],top:[0,1.78,0],Lsho:[.175,1.425,-.01],Lelb:[.455,1.425,-.01],Lwri:[.705,1.425,-.01],Lfin:[.87,1.425,-.01],Lhip:[.092,.915,0],Lkne:[.092,.495,.012],Lank:[.092,.085,-.012],Ltoe:[.096,.026,.115],Ltip:[.097,.026,.185]};for(let n of["sho","elb","wri","fin","hip","kne","ank","toe","tip"]){let t=_i["L"+n];_i["R"+n]=[-t[0],t[1],t[2]]}var is=[["pelvis","pelvis","spine",null],["spine","spine","chest","pelvis"],["chest","chest","neck","spine"],["neck","neck","head","chest"],["head","head","top","neck"]];for(let n of["L","R"])is.push([n+"uarm",n+"sho",n+"elb","chest"],[n+"farm",n+"elb",n+"wri",n+"uarm"],[n+"hand",n+"wri",n+"fin",n+"farm"],[n+"thigh",n+"hip",n+"kne","pelvis"],[n+"shin",n+"kne",n+"ank",n+"thigh"],[n+"foot",n+"ank",n+"toe",n+"shin"],[n+"toe",n+"toe",n+"tip",n+"foot"]);var Ut=Object.fromEntries(is.map((n,t)=>[n[0],t])),An=Object.fromEntries(Object.entries(_i).map(([n,t])=>[n,ln(...t)])),Qe={thigh:An.Lhip.distanceTo(An.Lkne),shin:An.Lkne.distanceTo(An.Lank)};function Sr(n,t){let e=[],i=ln();return is.forEach((s,r)=>{if(s[3]===null){e[r]=n.clone();return}let o=Ut[s[3]],a=An[is[o][1]];e[r]=i.copy(An[s[1]]).sub(a).applyQuaternion(t[o]).add(e[o]).clone()}),e}var Mr=Math.hypot;function He(n,t,e,i,s){let r=e[0]-t[0],o=e[1]-t[1],a=e[2]-t[2],l=n[0]-t[0],c=n[1]-t[1],h=n[2]-t[2],u=Math.max(0,Math.min(1,(l*r+c*o+h*a)/(r*r+o*o+a*a)));return Mr(l-r*u,c-o*u,h-a*u)-(i+(s-i)*u)}function Ne(n,t,e){let i=(n[0]-t[0])/e[0],s=(n[1]-t[1])/e[1],r=(n[2]-t[2])/e[2],o=Mr(i,s,r);return(o-1)*Math.min(e[0],e[1],e[2])*(.5+.5*o/Math.max(o,.001))}function ve(n,t,e){let i=Math.max(e-Math.abs(n-t),0)/e;return Math.min(n,t)-i*i*e*.25}function an(n,t,e,i){let s=[0,1,2].map(m=>Math.ceil((e[m]-t[m])/i)+1),[r,o,a]=s,l=new Float32Array(r*o*a),c=(m,f,x)=>m+r*(f+o*x);for(let m=0;m<a;m++)for(let f=0;f<o;f++)for(let x=0;x<r;x++)l[c(x,f,m)]=n([t[0]+x*i,t[1]+f*i,t[2]+m*i]);let h=[],u=[],d=new Int32Array(r*o*a).fill(-1);for(let m=0;m<a-1;m++)for(let f=0;f<o-1;f++)for(let x=0;x<r-1;x++){let y=0,v=0,C=0,E=0,R=(A,M,b)=>l[c(x+A,f+M,m+b)];for(let[A,M]of Ru){let b=R(...A),P=R(...M);if(b<0!=P<0){let B=b/(b-P);y+=A[0]+(M[0]-A[0])*B,v+=A[1]+(M[1]-A[1])*B,C+=A[2]+(M[2]-A[2])*B,E++}}E&&(d[c(x,f,m)]=h.length/3,h.push(t[0]+(x+y/E)*i,t[1]+(f+v/E)*i,t[2]+(m+C/E)*i))}let p=(m,f,x,y,v)=>v?u.push(m,x,f,m,y,x):u.push(m,f,x,m,x,y);for(let m=1;m<a-1;m++)for(let f=1;f<o-1;f++)for(let x=1;x<r-1;x++){let y=l[c(x,f,m)]<0;y!==l[c(x+1,f,m)]<0&&p(d[c(x,f-1,m-1)],d[c(x,f,m-1)],d[c(x,f,m)],d[c(x,f-1,m)],!y),y!==l[c(x,f+1,m)]<0&&p(d[c(x-1,f,m-1)],d[c(x-1,f,m)],d[c(x,f,m)],d[c(x,f,m-1)],!y),y!==l[c(x,f,m+1)]<0&&p(d[c(x-1,f-1,m)],d[c(x,f-1,m)],d[c(x,f,m)],d[c(x-1,f,m)],!y)}let g=[],_=i*.4;for(let m=0;m<h.length;m+=3){let f=[h[m],h[m+1],h[m+2]],x=R=>{let A=[...f],M=[...f];return A[R]+=_,M[R]-=_,n(A)-n(M)},y=x(0),v=x(1),C=x(2),E=Mr(y,v,C)||1;g.push(y/E,v/E,C/E)}return{pos:h,nor:g,ix:u}}var Ru=[];for(let n=0;n<8;n++)for(let t of[1,2,4])if(!(n&t)){let e=i=>[i&1,i>>1&1,i>>2&1];Ru.push([e(n),e(n|t)])}function ag(n,t,e){return He(n,t,e,0,0)}function Ke(n,t,e,i=5){let s=new Ee,r=n.pos.length/3,o=new Uint16Array(r*4),a=new Float32Array(r*4),l=new Float32Array(r*3),c=new Wt;for(let h=0;h<r;h++){let u=[n.pos[h*3],n.pos[h*3+1],n.pos[h*3+2]],d=t.map(g=>{let _=is[Ut[g]],m=ag(u,_i[_[1]],_i[_[2]])+.012;return/^[LR](thigh|shin|foot|toe)/.test(g)&&(g[0]==="L"?u[0]:-u[0])<0&&(m+=.05),[Ut[g],1/Math.pow(m,i)]}).sort((g,_)=>_[1]-g[1]).slice(0,4),p=d.reduce((g,_)=>g+_[1],0);d.forEach((g,_)=>{o[h*4+_]=g[0],a[h*4+_]=g[1]/p}),c.set(typeof e=="function"?e(u,[n.nor[h*3],n.nor[h*3+1],n.nor[h*3+2]]):e),l.set([c.r,c.g,c.b],h*3)}return s.setAttribute("position",new Jt(n.pos,3)),s.setAttribute("normal",new Jt(n.nor,3)),s.setAttribute("color",new Ie(l,3)),s.setAttribute("skinIndex",new Ie(o,4)),s.setAttribute("skinWeight",new Ie(a,4)),s.setIndex(n.ix),s}var Cu={ikjon:{shirt:"#0097b2",trim:"#f9fbb4",shorts:"#12304b",sock:"#f4f6f7",boot:"#ff7a1a",skin:"#d9a27c",hair:"#241a14"},rival:{shirt:"#c8372d",trim:"#ffffff",shorts:"#f4f4f4",sock:"#c8372d",boot:"#22262b",skin:"#b97f5b",hair:"#15100c"}},yr=(n,t,e)=>i=>Math.max(n(i)-t,e(i)),vr={};function Iu(n){let t=Cu[n];if(vr[n])return vr[n];let e=[],i=[1,-1],s=(u,d)=>[u[0]*d,u[1],u[2]],r=u=>{let d=[Math.abs(u[0]),u[1],u[2]],p=Ne(u,[0,1.672,0],[.076,.098,.094]);return p=ve(p,Ne(u,[0,1.612,.028],[.053,.058,.062]),.05),p=ve(p,He(u,[0,1.66,.088],[0,1.634,.106],.009,.013),.02),p=ve(p,Ne(d,[.079,1.652,-.004],[.012,.03,.02]),.012),p=ve(p,Ne(u,[0,1.603,.083],[.022,.009,.012]),.014),ve(p,He(u,[0,1.44,-.018],[0,1.6,-.008],.056,.05),.035)};e.push(Ke(an(r,[-.11,1.42,-.13],[.11,1.79,.14],.0068),["head","neck","chest"],t.skin,6));let o=u=>{let d=Ne(u,[0,1.69,-.012],[.085,.099,.1]),p=Math.max(-(u[2]*.55+u[1]-1.713),-(u[1]-1.6)),g=Math.abs(u[0]);return Math.max(d,u[2]>-.02?1.713-u[1]-(u[2]<.05&&g>.06?.045:0):1.615-u[1])};e.push(Ke(an(o,[-.11,1.58,-.13],[.11,1.81,.11],.0068),["head"],t.hair));let a=u=>{let d=[Math.abs(u[0]),u[1],u[2]];return Math.min(Ne(d,[.03,1.663,.0855],[.0078,.0098,.006]),He(d,[.018,1.687,.0895],[.044,1.685,.076],.0034,.0028))};e.push(Ke(an(a,[-.06,1.64,.06],[.06,1.7,.105],.003),["head"],t.hair));for(let u of i){let d=u>0?"L":"R",p=m=>{let f=[m[0]*u,m[1],m[2]],x=He(f,[.2,1.425,-.01],[.455,1.425,-.01],.05,.038);x=ve(x,Ne(f,[.31,1.43,.008],[.1,.044,.046]),.03),x=ve(x,He(f,[.455,1.425,-.01],[.7,1.425,-.01],.039,.025),.02),x=ve(x,Ne(f,[.53,1.426,-.008],[.085,.041,.04]),.03),x=ve(x,Ne(f,[.765,1.424,-.006],[.052,.019,.04]),.03);for(let[y,v]of[[-.032,.845],[-.011,.868],[.011,.862],[.03,.84]])x=ve(x,He(f,[.79,1.424,y*.85-.004],[v,1.418,y-.004],.0105,.0085),.012);return ve(x,He(f,[.735,1.42,.022],[.79,1.41,.062],.013,.0095),.018)},g=.24,_=.895;e.push(Ke(an(p,[u>0?g:-_,1.35,-.08],[u>0?_:-g,1.5,.09],.0078),[d+"uarm",d+"farm",d+"hand"],t.skin,5))}for(let u of i){let d=u>0?"L":"R",p=C=>{let E=[C[0]*u,C[1],C[2]],R=He(E,[.095,.8,.004],[.092,.53,.012],.083,.054);return R=ve(R,Ne(E,[.096,.68,.03],[.066,.17,.062]),.04),R=ve(R,Ne(E,[.092,.505,.03],[.046,.052,.042]),.03),R=ve(R,He(E,[.092,.47,.006],[.092,.12,-.01],.046,.033),.03),ve(R,Ne(E,[.093,.365,-.026],[.05,.115,.047]),.03)},g=-.03,_=.2,m=[u>0?g:-_,.38,-.1],f=[u>0?_:-g,.82,.12];e.push(Ke(an(C=>Math.max(p(C)+Math.max(0,C[1]-.62)*.1,.4-C[1],C[1]-.71),m,f,.0095),[d+"thigh",d+"shin"],t.skin,5));let x=C=>Math.max(p(C)-.006,C[1]-.442,.07-C[1]);e.push(Ke(an(x,[m[0],.05,-.1],[f[0],.47,.1],.0085),[d+"shin",d+"foot"],t.sock,6)),e.push(Ke(an(yr(p,.0095,C=>Math.abs(C[1]-.42)-.011),[m[0],.4,-.1],[f[0],.44,.1],.0055),[d+"shin",d+"foot"],t.shirt,6));let y=C=>{let E=[C[0]*u,C[1],C[2]],R=(E[2]+.06)/.25,A=.008*Math.sin(Math.max(0,Math.min(1,R))*Math.PI),M=[E[0]-.094-A,E[1],E[2]],b=He(M,[0,.05,-.045],[0,.042,.07],.04,.042);return b=ve(b,He(M,[0,.04,.06],[.002,.03,.158],.045,.03),.03),b=ve(b,He(M,[0,.075,-.025],[0,.118,-.018],.043,.039),.035),b=ve(b,He(M,[0,.09,-.01],[0,.052,.085],.03,.027),.03),Math.max(b,.008-E[1],E[1]-.128)};e.push(Ke(an(y,[u>0?.02:-.17,-.005,-.1],[u>0?.17:-.02,.14,.205],.0062),[d+"foot",d+"toe"],C=>C[1]<.02||C[1]>.119?"#1b2229":t.boot,6));let v=C=>{let E=C[1]*1.3+(C[2]-.01)*.75;return Math.max(Math.abs(E-.095)-.011,.026-C[1],C[2]-.085,.004-C[2],.014-Math.abs(C[0]*u-.1))};e.push(Ke(an(yr(y,.0016,v),[u>0?.02:-.17,.015,-.01],[u>0?.17:-.02,.12,.095],.0036),[d+"foot",d+"toe"],"#ffffff",6))}let l=u=>{let d=[Math.abs(u[0]),u[1],u[2]],p=Ne(u,[0,.93,-.006],[.158,.13,.118]);return p=ve(p,He(d,[.085,.88,-.004],[.106,.6,.004],.1,.108),.035),p=ve(p,Ne(d,[.065,.9,-.06],[.075,.085,.068]),.04),Math.max(p,.625-u[1]-0,u[1]-1)};e.push(Ke(an(l,[-.25,.6,-.16],[.25,1.02,.15],.0095),["pelvis","Lthigh","Rthigh","spine"],t.shorts,4.2)),e.push(Ke(an(yr(l,.0022,u=>Math.abs(u[1]-.64)-.0085),[-.25,.62,-.16],[.25,.66,.15],.0065),["pelvis","Lthigh","Rthigh","spine"],t.shirt,4.2));let c=u=>{let d=[Math.abs(u[0]),u[1],u[2]],p=Ne(u,[0,1.31,-.004],[.172,.17,.118]);return p=ve(p,Ne(u,[0,1.1,-.006],[.147,.19,.102]),.09),p=ve(p,Ne(u,[0,.965,-.008],[.163,.12,.114]),.07),p=ve(p,He(d,[.03,1.425,-.012],[.16,1.42,-.012],.066,.066),.05),p=ve(p,Ne(d,[.07,1.33,.05],[.075,.06,.055]),.05),p=ve(p,He(d,[.165,1.42,-.01],[.35,1.418,-.008],.068,.074),.045),Math.max(p,d[0]-.335,.905-u[1]+.012*Math.cos(u[0]*12),.062-Mr(u[0],(u[2]+.012)*1.05,Math.max(0,1.47-u[1])*2.2))};e.push(Ke(an(c,[-.36,.87,-.17],[.36,1.53,.16],.0098),["pelvis","spine","chest","Luarm","Ruarm"],t.shirt,4.2));let h=["pelvis","spine","chest","Luarm","Ruarm"];return e.push(Ke(an(yr(c,.0025,u=>Math.abs(Math.abs(u[0])-.326)-.0095),[-.345,1.33,-.1],[.345,1.52,.09],.0068),h,t.trim,4.2)),e.push(Ke(an(yr(c,.0025,u=>Math.max(Mr(u[0],(u[2]+.012)*1.05,Math.max(0,1.47-u[1])*2.2)-.076,1.42-u[1])),[-.1,1.4,-.11],[.1,1.52,.1],.0055),h,t.trim,4.2)),e.number=lg(c,h),vr[n]=e}function lg(n,t){let e=[],i=[],s=[],r=[];for(let l=0;l<=14;l++)for(let c=0;c<=14;c++){let h=.095-.19*c/14,u=1.16+.2*l/14,d=-.2;for(let p=0;p<160&&n([h,u,d])>.0035;p++)d+=.001;e.push(h,u,d),i.push(0,0,-1),s.push(c/14,l/14)}for(let l=0;l<14;l++)for(let c=0;c<14;c++){let h=l*15+c;r.push(h,h+1,h+14+2,h,h+14+2,h+14+1)}let a=Ke({pos:e,nor:i,ix:r},t,"#ffffff",4.2);return a.setAttribute("uv",new Jt(s,2)),a}function cg(n,t){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle=t,i.font="900 210px 'Arial Black',Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,136,236);let s=new Ui(e);return s.colorSpace=Ue,new on({map:s,transparent:!0,roughness:.7,side:nn,polygonOffset:!0,polygonOffsetFactor:-2})}var Pu=n=>Iu(n),Lu=(n,t,e)=>{t.number=e,vr[n]=t},Yo=class{constructor(t="ikjon",e="23"){this.root=new Re,this.bones=is.map(()=>new fr);let i=is.map(a=>new Xt().makeTranslation(..._i[a[1]].map(l=>-l)));this.bones.forEach(a=>this.root.add(a));let s=new Ro(this.bones,i),r=new on({vertexColors:!0,roughness:.72,metalness:0,side:nn});for(let a of Iu(t)){let l=new dr(a,r);l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.bind(s,new Xt),this.root.add(l)}let o=new dr(vr[t].number,cg(e,Cu[t].trim));o.frustumCulled=!1,o.bind(s,new Xt),this.root.add(o)}set(t,e){Sr(t,e).forEach((i,s)=>{this.bones[s].position.copy(i),this.bones[s].quaternion.copy(e[s])})}},Au=ln(1,0,0),Ng=ln(0,1,0),hg=ln(0,0,1),ug=new Xt;function br(n,t){let e=n.clone().negate().normalize(),i=ln().crossVectors(e,t).normalize(),s=ln().crossVectors(i,e);return new ae().setFromRotationMatrix(ug.makeBasis(i,e,s))}var wr={thigh:new ae().setFromUnitVectors(An.Lkne.clone().sub(An.Lhip).normalize(),ln(0,-1,0)),shin:new ae().setFromUnitVectors(An.Lank.clone().sub(An.Lkne).normalize(),ln(0,-1,0))},Tn=(n,t,e)=>new ae().setFromEuler(new Sn((t||0)*Math.PI/180,(n||0)*Math.PI/180,(e||0)*Math.PI/180,"YXZ"));function Zo(n){let t=[],e=ln(...n.p),i=Tn(n.yaw,(n.lean||0)*.35,n.tilt);t[Ut.pelvis]=i;let s=Tn((n.yaw||0)+(n.twist||0)*.5,(n.lean||0)*.7,(n.side||0)*.5),r=Tn((n.yaw||0)+(n.twist||0),n.lean||0,n.side||0);t[Ut.spine]=s,t[Ut.chest]=r;let o=n.look||[0,10];t[Ut.neck]=Tn((n.yaw||0)+(n.twist||0)*.5+o[0]*.5,(n.lean||0)*.4+o[1]*.5,0),t[Ut.head]=Tn((n.yaw||0)+o[0],o[1],0);for(let a of["L","R"]){let l=n[a],c=a==="L"?1:-1,h=An[a+"hip"].clone().sub(An.pelvis).applyQuaternion(i).add(e),u=ln(...l.a),d=u.clone().sub(h),p=Math.min(d.length(),Qe.thigh+Qe.shin-.004);d.normalize();let g=h.clone().addScaledVector(d,p),_=l.yaw||0,m=l.knee??0,f=ln(Math.sin((_*.55+(n.yaw||0)*.45+m*c)*Math.PI/180),0,Math.cos((_*.55+(n.yaw||0)*.45+m*c)*Math.PI/180)),x=(Qe.thigh**2+p*p-Qe.shin**2)/(2*Qe.thigh*p),y=Math.acos(Math.max(-1,Math.min(1,x))),v=f.addScaledVector(d,-f.dot(d)).normalize(),C=h.clone().addScaledVector(d,Math.cos(y)*Qe.thigh).addScaledVector(v,Math.sin(y)*Qe.thigh);t[Ut[a+"thigh"]]=br(C.clone().sub(h),v).multiply(wr.thigh);let E=g.clone().sub(C);t[Ut[a+"shin"]]=br(E,v).multiply(wr.shin),t[Ut[a+"foot"]]=Tn(_,l.pitch||0,l.roll||0),t[Ut[a+"toe"]]=Tn(_,(l.pitch||0)+(l.toe||0),l.roll||0);let R=n[a==="L"?"la":"ra"]||[0,14,25],A=Math.PI/180,M=ln(Math.sin(R[1]*A)*c,-Math.cos(R[1]*A)*Math.cos(R[0]*A),Math.cos(R[1]*A)*Math.sin(R[0]*A)).applyQuaternion(r),b=hg.clone().applyQuaternion(r),P=ln().crossVectors(M,b).normalize(),B=M.clone().applyAxisAngle(P,R[2]*A).addScaledVector(Au.clone().applyQuaternion(r),-c*.25*Math.sin(R[2]*A)).normalize(),k=new ae().setFromUnitVectors(Au.clone().multiplyScalar(c).applyQuaternion(r),M).multiply(r);t[Ut[a+"uarm"]]=k,t[Ut[a+"farm"]]=new ae().setFromUnitVectors(M,B).multiply(k),t[Ut[a+"hand"]]=t[Ut[a+"farm"]].clone()}return{pel:e,q:t}}var Kn=(n=0,t=0,e=0)=>new I(n,t,e),mn=n=>Kn(...n),Ar=Math.PI/180,Rn=n=>Math.sin(n*Ar),Cn=n=>Math.cos(n*Ar),gn=.026,as=(n,t)=>mn(_i[n]).sub(mn(_i[t])),dg={L:as("Ltoe","Lank"),R:as("Rtoe","Rank")},ss=as("Lelb","Lsho").length(),Jo=as("Lwri","Lelb").length(),fg=(n,t)=>{let e=mn(n).normalize(),i=mn(t);return i.addScaledVector(e,-i.dot(e)).normalize(),new ae().setFromRotationMatrix(new Xt().makeBasis(Kn().crossVectors(e,i),e,i))},Tr=(n=[0,0,0])=>Tn(n[0],n[1],n[2]),Er=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e);function jn(n){let t={p:n.p,B:n.b.u?fg(n.b.u,n.b.f):Tr(n.b),c:n.c||[0,0,0],h:[...n.h||[0,0],0,0,0].slice(0,4)};for(let e of["L","R"]){let i=n[e],s=i.rl?t.B.clone().multiply(Tr(i.rl)):Tr(i.r);t[e]={t:!!i.t,pos:mn(i.t||i.a),Q:s,k:mn(i.k||[e==="L"?.12:-.12,0,1]).normalize(),tb:i.tb||0}}t.trunk=Ni(t);for(let e of["L","R"]){let i=n[e==="L"?"la":"ra"]||[4,9,12],s=t.trunk.q[Ut.chest],r=t.trunk.sho.L.clone().add(t.trunk.sho.R).multiplyScalar(.5);t[e+"a"]=Array.isArray(i)?{la:i}:i.c?{w:mn(i.c).applyQuaternion(s).add(r),e:mn(i.e).applyQuaternion(s).normalize(),Q:null}:{w:mn(i.w),e:mn(i.e||[e==="L"?.4:-.4,-.3,-1]).normalize(),Q:i.f?pg(e,i.f,i.u):null}}return t}var pg=(n,t,e=[0,1,0])=>{let i=mn(t).normalize();n==="R"&&i.negate();let s=mn(e);return s.addScaledVector(i,-s.dot(i)).normalize(),new ae().setFromRotationMatrix(new Xt().makeBasis(i,s,Kn().crossVectors(i,s)))};function Ni(n){let t=[];t[Ut.pelvis]=n.B,t[Ut.spine]=n.B.clone().multiply(Tr(Er([0,0,0],n.c,.5))),t[Ut.chest]=n.B.clone().multiply(Tr(n.c));let[e,i,s,r]=n.h;t[Ut.neck]=t[Ut.chest].clone().multiply(Tn(e*.5,i*.5+r,s*.5)),t[Ut.head]=t[Ut.chest].clone().multiply(Tn(e,i,s));let o=mn(n.p),a=(h,u)=>as(h,u),l=o.clone().add(a("spine","pelvis").applyQuaternion(t[0])),c=l.clone().add(a("chest","spine").applyQuaternion(t[Ut.spine]));return{q:t,pel:o,sho:{L:c.clone().add(a("Lsho","chest").applyQuaternion(t[Ut.chest])),R:c.clone().add(a("Rsho","chest").applyQuaternion(t[Ut.chest]))},hip:{L:o.clone().add(a("Lhip","pelvis").applyQuaternion(t[0])),R:o.clone().add(a("Rhip","pelvis").applyQuaternion(t[0]))}}}function Nu(n,t,e){let i=n==="L"?1:-1,s=Kn(Rn(t[1])*i,-Cn(t[1])*Cn(t[0]),Cn(t[1])*Rn(t[0])).applyQuaternion(e),r=Kn(0,0,1).applyQuaternion(e),o=Kn().crossVectors(s,r);return o.lengthSq()<.001&&(o=Kn(1,0,0).applyQuaternion(e).negate()),o.normalize(),[s,s.clone().applyAxisAngle(o,t[2]*Ar)]}var Du=(n,t)=>{if(!t[n+"a"].la)return t[n+"a"];let e=t.trunk,[i,s]=Nu(n,t[n+"a"].la,e.q[Ut.chest]),r=e.sho[n].clone().addScaledVector(i,ss),o=r.clone().addScaledVector(s,Jo),a=o.clone().sub(e.sho[n]).normalize(),l=r.sub(e.sho[n]);return l.addScaledVector(a,-l.dot(a)),{w:o,e:l.length()>.01?l.normalize():Kn(0,0,-1).applyQuaternion(e.q[Ut.chest]),Q:null}},Ec=(n,t)=>t.t?t.pos.clone().sub(dg[n].clone().applyQuaternion(t.Q)):t.pos.clone();function mg(n,t,e,i=0){if(e<=0&&!i)return n;let s={p:Er(n.p,t.p,e),B:n.B.clone().slerp(t.B,e),c:Er(n.c,t.c,e),h:Er(n.h,t.h,e)},r=i*4*e*(1-e);s.p[1]+=r*(n.La.Q&&t.La.Q?.15:.8);for(let o of["L","R"]){let a=n[o],l=t[o],c=a.t&&l.t;s[o]={t:c,pos:(c?a.pos.clone():Ec(o,a)).lerp(c?l.pos:Ec(o,l),e),Q:a.Q.clone().slerp(l.Q,e),k:a.k.clone().lerp(l.k,e).normalize(),tb:a.tb+(l.tb-a.tb)*e},s[o].pos.y+=r;let h=n[o+"a"],u=t[o+"a"];if(h.la&&u.la)s[o+"a"]={la:Er(h.la,u.la,e)};else{let d=Du(o,n),p=Du(o,t);s[o+"a"]={w:d.w.clone().lerp(p.w,e),e:d.e.clone().lerp(p.e,e).normalize(),Q:d.Q&&p.Q?d.Q.clone().slerp(p.Q,e):e<.5?d.Q:p.Q,free:!(d.Q&&p.Q),k:e,g:d,h:p}}}return s.trunk=Ni(s),s}function gg(n){let{q:t,pel:e,sho:i,hip:s}=n.trunk,r={};for(let o of["L","R"]){let a=n[o],l=s[o],c=Ec(o,a),h=c.clone().sub(l),u=h.length(),d=Math.min(u,Qe.thigh+Qe.shin-.003);r[o]=u-d,h.normalize();let p=a.k.clone().applyQuaternion(t[0]),g=(Qe.thigh**2+d*d-Qe.shin**2)/(2*Qe.thigh*d),_=Math.acos(Math.max(-1,Math.min(1,g))),m=p.addScaledVector(h,-p.dot(h)).normalize(),f=l.clone().addScaledVector(h,Math.cos(_)*Qe.thigh).addScaledVector(m,Math.sin(_)*Qe.thigh),x=l.clone().addScaledVector(h,d);t[Ut[o+"thigh"]]=br(f.clone().sub(l),m).multiply(wr.thigh),t[Ut[o+"shin"]]=br(x.sub(f),m).multiply(wr.shin),t[Ut[o+"foot"]]=a.Q.clone(),t[Ut[o+"toe"]]=a.Q.clone().multiply(Tn(0,a.tb,0));let y=t[Ut.chest],v=o==="L"?1:-1,C=n[o+"a"],E,R;if(C.la)[E,R]=Nu(o,C.la,y);else{let P=i[o],B=C.w.clone().sub(P),k=B.length(),W=Math.min(k,ss+Jo-.002);r[o+"a"]=k-W,B.normalize();let Q=Math.acos(Math.max(-1,Math.min(1,(ss*ss+W*W-Jo*Jo)/(2*ss*W)))),Z=C.e.clone().addScaledVector(B,-C.e.dot(B)).normalize(),nt=P.clone().addScaledVector(B,Math.cos(Q)*ss).addScaledVector(Z,Math.sin(Q)*ss);E=nt.clone().sub(P).normalize(),R=P.clone().addScaledVector(B,W).sub(nt).normalize()}let A=new ae().setFromUnitVectors(Kn(v,0,0).applyQuaternion(y),E).multiply(y),M=new ae().setFromUnitVectors(E,R).multiply(A);t[Ut[o+"uarm"]]=A,t[Ut[o+"farm"]]=M;let b=C.Q||M;if(C.free){let P=C.g.Q||M,B=C.h.Q||M;b=P.clone().slerp(B,C.k)}t[Ut[o+"hand"]]=b.clone()}return{pel:e,q:t,miss:r}}var Jn=n=>[-n[0],...n.slice(1)],Tc=n=>{let t={...n};for(let e of["a","t","k"])n[e]&&(t[e]=Jn(n[e]));for(let e of["r","rl"])n[e]&&(t[e]=[-(n[e][0]||0),n[e][1]||0,-(n[e][2]||0)]);return t},Ac=n=>n&&(Array.isArray(n)?n:n.c?{c:Jn(n.c),e:Jn(n.e)}:{...n,w:Jn(n.w),e:n.e&&Jn(n.e),f:n.f&&Jn(n.f),u:n.u&&Jn(n.u)}),Fe=n=>({...n,p:Jn(n.p),b:n.b.u?{u:Jn(n.b.u),f:Jn(n.b.f)}:[-n.b[0],n.b[1],-(n.b[2]||0)],c:n.c&&[-n.c[0],n.c[1],-n.c[2]],h:n.h&&[-n.h[0],n.h[1],-(n.h[2]||0),n.h[3]||0],L:Tc(n.R),R:Tc(n.L),la:Ac(n.ra),ra:Ac(n.la)}),z=(n,t,e)=>({...n,...t?{L:t,R:Tc(t)}:{},...e?{la:e,ra:Ac(e)}:{}}),K=(n,t)=>({...n,...t}),_g=n=>{let t=n.map(e=>[e[0],jn(e[1]),e[2]||{}]);return e=>{for(let i=1;i<t.length;i++)if(e<=t[i][0]){let s=t[i-1],r=t[i],o=(e-s[0])/(r[0]-s[0]);return mg(s[1],r[1],r[2].lin?o:o*o*(3-2*o),r[2].hop||0)}return t[t.length-1][1]}},Te=n=>[...n.map(t=>[t[0]/2,t[1],t[2]]),...n.slice(1).map(t=>[.5+t[0]/2,Fe(t[1]),t[2]])],Ct=z({p:[0,.945,0],b:[0,0,0]},{a:[.1,.085,-.01],r:[6,0,0]},[4,9,12]),Uu=as("Lsho","pelvis").y+as("pelvis","Lank").y;function qs(n,t,e,i=.1){let s=9,r;for(let h=20;h<=115;h+=.5){let u=gn+.059*Cn(h)+.127*Rn(h),d=e+.059*Rn(h)-.127*Cn(h),p=Math.abs(Math.hypot(n-u,t-d)-Uu+.006);p<s&&(s=p,r=[h,u,d])}let[o,a,l]=r,c=Math.acos((n-a)/Uu)/Ar;return{p:[0,n-.475*Cn(c),t-.475*Rn(c)],b:[0,c,0],L:{t:[i,gn,e],r:[0,o,0],tb:-o+4},R:{t:[-i,gn,e],r:[0,o,0],tb:-o+4},f:c}}var Rr=-1.27,ti=(n,t,e=0)=>({w:[n,.05,t],e:[.5,.1,-1],f:[-.1*e,-.12,1]}),Ve=z(qs(.568,0,Rr),null,ti(.19,0));Ve.h=[0,-16];var xg=(n,t)=>{let e=(n-.055)/.93,i=Math.acos(e)/Ar;return{p:[0,.055+.455*e,t+.455*Rn(i)],b:[0,i,0],f:i}},zn=(n,t,e,i)=>{n.b[1]<0&&(e=-e);let s=Ni(jn(n)),r=s.hip[t],o=Kn(0,-Cn(e),-Rn(e)).applyQuaternion(s.q[0]),a=r.clone().addScaledVector(o,.826);return i!=null&&(a.x=i),[a.x,a.y,a.z]},qt=z({p:[0,.115,0],b:[0,-90,0],h:[0,6]},{a:[.1,.088,.862],rl:[6,12,0]},[2,12,6]),Qn=z({p:[0,.115,0],b:[0,90,0],h:[0,-8]},{a:[.1,.085,-.86],rl:[0,62,0]},[0,14,6]),Ze=z({p:[0,.5,-.47],b:[0,82,0],h:[0,-14]},{a:[.1,.07,-.925],rl:[0,68,0]},ti(.18,0)),Fu={u:[0,0,1],f:[-1,0,0]},Ye={p:[0,.205,0],b:Fu,h:[0,4,8],L:{a:[0,.11,-.86],rl:[0,14,0]},R:{a:[0,.295,-.86],rl:[0,14,0]},la:{w:[-.04,.055,.98],e:[-1,0,.2],f:[0,0,1]},ra:{w:[-.3,.05,.24],e:[-.3,1,.2],f:[-.3,-.1,1]}},cn=z({p:[0,.57,0],b:[0,2,0]},{a:[.1,.085,.42],r:[4,0,0]},[28,8,52]),$n=z({p:[0,.885,0],b:[0,0,0]},{a:[.11,.085,.32],r:[5,0,0]},[0,14,8]),$o=z(Ct,{a:[.1,.085,0],r:[4,0,0]},{w:[.2,1.28,.42],e:[.5,-1,-.1],f:[0,1,.02],u:[0,0,-1]}),Bg=z(Ct,null,{w:[.06,1.02,.16],e:[1,-.3,-.3]}),Ft=["mat",0];var Qt={view:"side",look:[0,.3,0],d:3.9,e:.3},yg=(n,t={},e=.012)=>[[0,n],[.5,{...n,p:[n.p[0],n.p[1]+(t.y??e*.3),n.p[2]],c:[(n.c||[0,0,0])[0],(n.c||[0,0,0])[1]-1.6,(n.c||[0,0,0])[2]],...t}],[1,n]],at={};{let n=z($n,{a:[.12,.085,.43],r:[6,0,0]},[26,6,40]);n.p=[0,.535,0],at.wallsit={cyc:8,keys:[[0,K($n,{L:n.L,R:n.R,p:[0,.8,0]})],[.22,n],[.55,{...n,c:[0,-1.5,0]}],[.85,n],[1,K($n,{L:n.L,R:n.R,p:[0,.8,0]})]],props:[["back",-.135]],caps:[[0,0],[.08,1],[.24,2]],view:"side"}}{let n=r=>z({p:[0,.055+.455*Cn(r),.455*Rn(r)],b:[0,r,0]},{a:[.1,.075,-.41],r:[0,158,0]}),t=K(n(3),{la:[40,10,95],ra:[40,10,95]}),e=K(n(56),{la:[72,12,70],ra:[72,12,70]}),i=z(n(74),null,{w:[.2,.05,1],e:[.7,.6,-.6],f:[0,-.1,1]}),s=z(n(62),null,{w:[.2,.05,1],e:[.7,.4,-.6],f:[0,-.1,1]});at.nordic={cyc:7,keys:[[0,t],[.1,t],[.62,e],[.7,i],[.78,s],[.95,t],[1,t]],props:[["bar",-.47],["mat",.3]],caps:[[0,0],[.1,1],[.62,2]],look:[0,.5,.35],d:4.4}}{let t=e=>{let i=xg(e,-.775);return z({...i,h:[0,-12]},{a:[.09,.22,-1.145],rl:[0,60,0]},ti(.24,.03))};at.kneepush={cyc:3,keys:[[0,t(.56)],[.45,t(.19)],[.55,t(.19)],[1,t(.56)]],props:[["mat",-.3]],caps:[[0,0],[.08,1],[.55,2]],look:[0,.3,-.3],d:3.7,view:"side"}}{let n=(t,e)=>{t=(t+1)%1;let i=e*.09,s,r,o;if(t<.44){let a=t/.44;s=.27-.56*a,r=.085+(a>.75?(a-.75)*.2:0),o=a<.2?-10*(1-a/.2):a>.6?(a-.6)*70:0}else{let a=(t-.44)/.56,l=a*a*(3-2*a);s=-.29+.56*l+.3*Math.sin(Math.PI*a)*a,r=.9-Math.sqrt(.676-s*s)+.05*Math.sin(Math.PI*a),o=28-38*l}return{a:[i,r,s],r:[0,o,0]}};at.bounds={cyc:.72,adv:1.27,pose:t=>jn({p:[0,.935+.022*Math.cos(t*4*Math.PI-2.6),0],b:[0,2,0],c:[5*Math.cos(t*2*Math.PI),2,0],L:n(t,1),R:n(t-.5,-1),la:[-34*Math.cos(t*2*Math.PI-.5),10,70],ra:[34*Math.cos(t*2*Math.PI-.5),10,70]}),caps:[[0,1]],view:"side",look:null}}var On=z({p:[0,.37,-.06],b:[0,62,0],c:[0,6,0],h:[0,-20]},{t:[.15,gn,.12],r:[8,26,0],tb:-22,k:[.35,0,1]},ti(.19,.38)),kn=z(qs(.568,.38,Rr+.38),null,ti(.19,.38));kn.h=[0,-14];{let n=z({p:[0,1.16,.06],b:[0,0,0],h:[0,-8]},{a:[.1,.3,.05],r:[4,42,0]},[168,10,6]),t=z({p:[0,.72,-.02],b:[0,28,0],c:[0,6,0]},{a:[.13,.085,.02],r:[7,0,0]},[-35,12,20]),e=K(Ct,{});at.burpee={cyc:4.4,keys:[[0,e],[.16,On],[.2,On],[.32,kn,{hop:.1}],[.42,kn],[.54,On,{hop:.12}],[.58,On],[.68,t],[.77,n],[.87,t],[1,e]],caps:[[0,0],[.2,1],[.44,2]],look:[0,.98,-.05],d:6.2}}at.jumpin={cyc:1.9,keys:[[0,kn],[.08,kn],[.36,On,{hop:.14}],[.52,On],[.84,kn,{hop:.12}],[1,kn]],props:[["mat",-.15]],caps:[[0,0],[.1,1],[.54,2]],look:[0,.36,-.1],d:4};{let n=z({p:[0,.925,0],b:[0,1,0]},{a:[.075,.095,0],r:[5,4,0]},[0,8,8]),t=e=>z({p:[0,.885,0],b:[0,1,0]},{a:[.34,.095,0],r:[14,4,0],k:[.4,0,1]},[0,e,e>100?14:4]);at.jacks={cyc:1,keys:[[0,n],[.5,t(168),{hop:.06}],[1,n,{hop:.06}]],caps:[[0,0],[.14,1],[.6,2]],view:"front",look:[0,1,0],d:5.6},at.jumpt={cyc:1,keys:[[0,n],[.5,t(90),{hop:.06}],[1,n,{hop:.06}]],caps:[[0,0],[.14,1],[.6,2]],view:"front",look:[0,1,0],d:5.6}}{let n={p:[-.05,.91,0],b:[0,8,0],c:[14,26,0],h:[0,6],R:{a:[-.07,.09,0],r:[-4,2,0]},L:{a:[-.01,.68,.3],r:[-20,6,-50],k:[1,0,.7]},ra:{w:[-.03,.82,.33],e:[-.6,-.4,-.6]},la:[-30,44,30]};at.toetap={cyc:1.25,keys:[[0,n],[.12,n],[.5,Fe(n),{hop:.05}],[.62,Fe(n)],[1,n,{hop:.05}]],caps:[[0,1],[.3,0],[.5,1],[.8,2]],view:"front"}}{let n={p:[0,.875,.02],b:[-34,4,0],c:[0,6,0],h:[30,0],L:{a:[.09,.085,.2],r:[-8,0,0]},R:{t:[-.14,gn,-.14],r:[-46,16,0],tb:-14},la:{w:[.08,1.39,.38],e:[.3,-1,0]},ra:{w:[-.06,1.38,.27],e:[-.4,-1,0]}},t=K(n,{b:[-48,6,0],h:[42,0],la:{w:[.02,1.38,.68],e:[.5,-1,0]}}),e=K(n,{b:[14,8,0],c:[10,6,0],h:[-20,0],R:{t:[-.14,gn,-.14],r:[-6,34,0],tb:-32},ra:{w:[0,1.38,.66],e:[-.5,-1,0]},la:{w:[.12,1.37,.24],e:[.4,-1,0]}});at.punch={cyc:1.25,keys:[[0,n],[.1,n],[.24,t],[.44,n],[.56,n],[.72,e],[.94,n],[1,n]],caps:[[0,0],[.14,1],[.3,2],[.58,1],[.78,2]],view:"front"}}var os=n=>{let t=qs(.05+.28*Cn(n),.28*Rn(n),-1.34);return t.h=[0,-14],z(t,null,{w:[.13,.05,.245],e:[.25,-1,-.5],f:[-.1,-.02,1]})};at.saw={cyc:3.4,keys:[[0,os(-10)],[.5,os(13)],[1,os(-10)]],props:[["mat",-.45]],caps:[[0,0],[.06,1],[.5,2]],look:[0,.3,-.45],d:3.7};var rs=z(qs(.566,0,Rr,.2),null,ti(.17,0));rs.h=[0,-16];{let n=K(rs,{p:[.035,rs.p[1],rs.p[2]],ra:{w:[.1,.56,.1],e:[-1,-.5,.2]}});at.taps={cyc:2.6,keys:Te([[0,rs],[.3,n],[.55,n],[.9,rs],[1,rs]]),props:[["mat",-.55]],caps:[[0,0],[.1,1],[.5,1],[.86,2]],look:[0,.34,-.5],d:3.9};let t=K(Ve,{L:{a:zn(Ve,"L",22),rl:[0,40,0]}});at.plankleg={cyc:5,keys:Te([[0,Ve],[.36,t],[.6,t],[.94,Ve],[1,Ve]]),props:[["mat",-.55]],caps:[[0,0],[.06,1],[.34,2],[.56,1],[.84,2]],look:[0,.34,-.5],d:3.9}}{let n={p:[0,.5,0],b:Fu,h:[0,0,-4],la:{w:[-.24,.05,.475],e:[0,-1,0],f:[-1,-.02,0]},ra:[2,10,10],R:{a:[0,.56,-.84],rl:[0,10,0]},L:{a:[0,.3,-.8],rl:[0,10,0]}},t=K(n,{p:[0,.4,.02],b:{u:[0,.1,1],f:[-1,0,0]},L:{a:[0,.1,-.76],rl:[0,10,0]}});at.copen={cyc:8,keys:[[0,t],[.05,t],[.2,n],[.5,{...n,p:[0,.506,0]}],[.8,n],[.95,t],[1,t]],props:[["chairside",-.9],["mat",.2]],caps:[[0,0],[.07,1],[.24,2]],look:[0,.42,-.15],d:3.9}}{let n=K(qt,{c:[0,0,0]}),t=z(K(qt,{c:[0,30,0],h:[0,16]}),{a:[.07,.36,.82],rl:[2,38,0]},[22,10,4]);at.hollow={cyc:8,keys:[[0,n],[.05,n],[.2,t],[.5,{...t,c:[0,28,0]}],[.8,t],[.95,n],[1,n]],props:[Ft],caps:[[0,0],[.07,1],[.24,2]],...Qt};let e={p:[0,.125,.02],b:[0,-34,0],c:[-8,24,0],h:[0,2],L:{a:[.1,.3,.5],r:[2,-8,0]},R:{a:[-.1,.088,.86],rl:[-6,-40,0]},ra:[62,6,88],la:[-46,12,88]};at.sprinter={cyc:5,keys:Te([[0,qt],[.06,qt],[.42,e],[.56,e],[.96,qt],[1,qt]]),props:[Ft],caps:[[0,0],[.05,1],[.3,2],[.55,1],[.8,2]],...Qt};let i=K(qt,{L:{a:[.13,.085,.44],r:[5,0,0]}}),s=K(i,{R:{a:zn(i,"R",44),rl:[-4,6,0]}});at.slr={cyc:4,keys:[[0,i],[.08,i],[.42,s],[.56,s],[1,i]],props:[Ft],caps:[[0,0],[.07,1],[.2,2]],...Qt};let r=K(qt,{R:{a:[-.1,.085,.4],r:[-4,-12,0]}});at.heelslide={cyc:4.4,keys:Te([[0,qt],[.06,qt],[.48,r],[.56,r],[1,qt]]),props:[Ft],caps:[[0,0],[.05,1],[.28,2],[.54,1],[.78,2]],...Qt}}{let n=K(Ye,{R:{a:zn(Ye,"R",0),rl:[0,4,0]}}),t=Ni(jn(Ye)).hip.R,e=c=>[0,t.y+.826*Rn(c),t.z-.826*Cn(c)],i=K(Ye,{R:{a:e(0),rl:[0,4,0]}}),s=K(Ye,{R:{a:e(38),rl:[0,4,0]}});at.sideleg={cyc:3.4,keys:[[0,i],[.06,i],[.45,s],[.56,s],[1,i]],props:[Ft],caps:[[0,0],[.06,1],[.56,2]],...Qt};let r=K(Ye,{R:{a:[-.3,.3,-.5],rl:[0,20,0]}}),o=K(Ye,{R:{a:[-.79,.32,-.2],rl:[0,30,0]}});at.turnkick={cyc:4,keys:[[0,r],[.1,r],[.45,o],[.6,o],[1,r]],props:[Ft],caps:[[0,0],[.1,1],[.56,2]],...Qt,look:[0,.35,0]};let a=K(Ye,{L:{a:[0,.1,-.6],rl:[0,10,0]},R:{a:[0,.24,-.6],rl:[0,10,0]}}),l=K(a,{R:{a:[0,.235,-.6],rl:[-30,10,0],k:[-1,0,.35]}});at.clam={cyc:3.4,keys:[[0,a],[.06,a],[.45,l],[.58,l],[1,a]],props:[Ft],caps:[[0,0],[.06,1],[.58,2]],...Qt}}{let n=K(Ze,{la:{w:[.16,.66,.5],e:[.2,-1,0],f:[0,.05,1]},R:{a:[-.1,.56,-1.325],rl:[0,40,0]},p:[0,.502,-.47]});at.birddog={cyc:7,keys:Te([[0,Ze],[.06,Ze],[.32,n],[.7,n],[.95,Ze],[1,Ze]]),props:[["mat",-.4]],caps:[[0,0],[.05,1],[.17,2],[.5,0],[.55,1],[.67,2]],look:[0,.42,-.4],d:4.2};let t=l=>z(K(Qn,{c:[0,-17,0],h:[0,-6]}),{a:[.1,.11,-.858],rl:[0,62,0]},[-12,l,l>100?4:8]);at.swim={cyc:4.6,keys:[[0,t(166)],[.06,t(166)],[.28,t(90)],[.5,t(14)],[.56,t(14)],[.78,t(90)],[1,t(166)]],props:[["mat",.1]],caps:[[0,0],[.06,1],[.54,2]],look:[0,.25,.1],d:4,e:.42,view:"side"};let e=(l,c)=>z(K(Qn,{c:[0,l,0],h:[0,-4]}),null,[-90,c,6]);at.fly={cyc:3.4,keys:[[0,e(-3,86)],[.08,e(-3,86)],[.42,e(-19,64)],[.58,e(-19,64)],[1,e(-3,86)]],props:[["mat",.1]],caps:[[0,0],[.08,1],[.5,2]],look:[0,.25,.1],d:4,e:.42,view:"side"};let i=z(K(Qn,{c:[0,0,0],h:[0,0]}),null,{w:[.23,.05,.33],e:[.5,1,-.8],f:[0,-.1,1]}),s=z({p:[0,.125,0],b:[0,76,0],c:[0,-58,0],h:[0,-10]},{a:[.1,.085,-.84],rl:[0,74,0]},{w:[.23,.05,.33],e:[.5,.2,-1],f:[0,-.1,1]});at.cobra={cyc:8,keys:[[0,i],[.06,i],[.3,s],[.55,{...s,c:[0,-60,0]}],[.78,s],[1,i]],props:[["mat",-.1]],caps:[[0,0],[.08,1],[.34,2]],look:[0,.32,-.1],d:3.7};let r=(l,c)=>({p:[0,.8,-.62],b:[0,140,0],c:[0,-4,0],h:[0,14],L:{t:[.1,gn,-.99],r:[0,l,0],tb:-l+4},R:{t:[-.1,gn,-.99],r:[0,c,0],tb:-c+4},la:{w:[.19,.05,.02],e:[.8,0,-.6],f:[0,-.12,1]},ra:{w:[-.19,.05,.02],e:[-.8,0,-.6],f:[0,-.12,1]}});at.downdog={cyc:5,keys:[[0,r(16,44)],[.12,r(16,44)],[.5,r(44,16)],[.62,r(44,16)],[1,r(16,44)]],props:[["mat",-.5]],caps:[[0,0],[.28,1],[.6,2]],look:[0,.48,-.5],d:4};let o=(l,c)=>z({p:[0,c,l],b:[0,86,0],h:[0,-10]},{a:[.43,.07,-.74],rl:[40,58,0],k:[1,0,.55]},{w:[.13,.05,.5],e:[.3,-1,-.5],f:[-.1,-.02,1]});at.frog={cyc:5,keys:[[0,o(-.3,.35)],[.1,o(-.3,.35)],[.5,o(-.43,.33)],[.6,o(-.43,.33)],[1,o(-.3,.35)]],props:[["mat",-.2]],caps:[[0,0],[.1,1],[.58,2]],look:[0,.3,-.1],d:3.8,view:"side",e:.45,a:-.95};let a=(l,c)=>K(Ze,{p:[-.02,c,l],b:[0,84,0],L:{a:[.76,.085,-.44],r:[12,0,0]}});at.adrock={cyc:4.4,keys:[[0,a(-.42,.5)],[.08,a(-.42,.5)],[.48,a(-.64,.42)],[.58,a(-.64,.42)],[1,a(-.42,.5)]],props:[["mat",-.35]],caps:[[0,0],[.1,1],[.2,2]],look:[.1,.35,-.3],d:4,view:"side",e:.4,a:.75}}{let n=z({p:[0,.125,0],b:[0,-14,0],c:[0,4,0],h:[0,14]},{a:[.1,.088,.838],r:[6,-76,0]},{w:[.26,.05,-.2],e:[.5,.4,-1],f:[.3,-.1,-1]}),t=K(n,{R:{a:[-.1,.088,.812],r:[-6,-66,0]}}),e=K(n,{R:{a:[-.1,.1,.842],r:[-6,-92,0]}});at.quadset={cyc:5,keys:[[0,t],[.1,t],[.25,e],[.7,e],[.85,t],[1,t]],props:[Ft,["roll",.45,-.1]],caps:[[0,0],[.12,1],[.3,2]],look:[0,.34,.3],d:3.3};let i=(r,o)=>({p:[0,.14,0],b:[o,-10,0],c:[o*.3,4,0],h:[o*.4,4],L:{a:[.27,.08,.42],r:[r[0]*30+8,0,-r[0]*58],k:r},R:{a:[-.27,.08,.42],r:[r[0]*30-8,0,-r[0]*58],k:r},la:{w:[.24,.05,-.17],e:[.4,.3,-1],f:[.3,-.1,-1]},ra:{w:[-.24,.05,-.17],e:[-.4,.3,-1],f:[-.3,-.1,-1]}});at.ninety={cyc:5,keys:[[0,i([1,.12,.1],10)],[.12,i([1,.12,.1],10)],[.31,i([0,1,.3],0)],[.5,i([-1,.12,.1],-10)],[.62,i([-1,.12,.1],-10)],[.81,i([0,1,.3],0)],[1,i([1,.12,.1],10)]],props:[Ft],caps:[[0,0],[.14,1],[.5,2],[.64,1]],look:[0,.36,.1],d:3.3,view:"front",e:.3};let s=r=>z({p:[0,.14,0],b:[0,7,0],c:[0,8,0],h:[0,-4]},{a:[.055,.075,.34],r:[0,6,-84],k:[1,r,.2]},{w:[.07,.17,.36],e:[1,0,-.5],f:[-.3,-.6,.8]});at.butterfly={cyc:6,keys:[[0,s(.5)],[.5,s(.16)],[1,s(.5)]],props:[Ft],caps:[[0,0],[.2,1],[.45,2]],look:[0,.4,.1],d:3,view:"front",e:.2}}var Bn={p:[.04,.935,0],b:[0,0,0],R:{a:[-.05,.085,0],r:[-4,0,0]}};{let n={...Bn,L:{a:[.13,.085,-.01],r:[6,0,0]},la:[4,10,10],ra:[4,10,10]},t={p:[.042,.935,.02],b:[0,86,0],c:[0,-4,0],h:[0,-18],R:{a:[-.05,.085,0],r:[-4,0,0]},L:{a:[.13,.9,-.83],rl:[0,30,0]},la:[170,10,4],ra:[170,10,4]};t.p[2]=.03,at.tstand={cyc:7,keys:[[0,n],[.06,n],[.32,t],[.5,{...t,b:[0,87,0]}],[.72,t],[.95,n],[1,n]],caps:[[0,0],[.1,1],[.34,2]],look:[0,.8,0],d:4.8};let e={...Bn,c:[0,7,0],L:{a:[.11,.52,.37],r:[2,10,0]},la:{w:[.17,1,.31],e:[1,-.2,-.4],f:[-.1,-.4,1]},ra:{w:[.03,1,.3],e:[-1,-.2,-.4],f:[.1,-.4,1]}};at.kneebal={cyc:7,keys:[[0,n],[.05,n],[.25,e],[.5,{...e,c:[0,5,0]}],[.75,e],[.95,n],[1,n]],caps:[[0,0],[.08,1],[.28,2]]};let i=h=>{let u=[Rn(h),-Cn(h),0],d=[Cn(h),Rn(h),0],p=[-.05,.9,0],g=p.map((f,x)=>f+.092*d[x]);g[2]+=.035;let _={p:g,b:{u:[0,.05,1],f:u},h:[0,-10],R:{a:[-.05,.085,0],r:[-4,0,0]},la:[0,88,4],ra:[0,88,4],L:null},m=[g[0]+.092*d[0],g[1]+.092*d[1]-.04,-.826];return _.L={a:m,rl:[0,24,0]},_};at.airplane={cyc:6.5,keys:[[0,i(0)],[.1,i(0)],[.45,i(42)],[.58,i(42)],[1,i(0)]],caps:[[0,0],[.1,1],[.58,2]],look:[0,.8,0],d:4.9,view:"front",a:-.6};let s={p:[.03,.75,-.13],b:[0,26,0],c:[0,2,0],h:[0,-10],R:{a:[-.05,.085,0],r:[-4,0,0]},L:{a:[.12,.3,.55],r:[2,-16,0]},la:[70,8,6],ra:[70,8,6]};at.slsquat={cyc:7,keys:[[0,n],[.05,n],[.25,s],[.5,{...s,c:[0,0,0]}],[.75,s],[.95,n],[1,n]],caps:[[0,0],[.08,1],[.28,2]]};let r={...Bn,L:{a:[.14,.28,-.2],r:[4,30,0]},la:[0,76,6],ra:[0,76,6]};at.slbal={cyc:6,keys:[[0,{...r,b:[0,0,1]}],[.3,{...r,b:[0,1,-1.6],la:[0,82,6]}],[.65,{...r,b:[0,0,1.6],ra:[0,84,6]}],[1,{...r,b:[0,0,1]}]],caps:[[0,0],[.3,1],[.65,2]],view:"front"};let o=z(On,null,null),a={p:[0,.56,0],b:[0,2,0],c:[0,-6,0],h:[0,-8],R:{a:[-.1,.085,.42],r:[-3,0,0]},L:{t:[.1,gn,-.52],r:[0,58,0],tb:-54},la:[168,8,4],ra:[168,8,4]},l={p:[0,.48,.03],b:[0,62,0],c:[0,24,0],h:[0,-8],R:a.R,L:a.L,ra:{w:[-0,.16,.56],e:[.1,-1,-.3],f:[.2,-.3,1]},la:{w:[.2,.05,.46],e:[.5,.2,-1],f:[0,-.1,1]}},c={p:[-.04,.935,.42],b:[0,0,0],R:{a:[-.1,.085,.42],r:[-3,0,0]},L:{a:[.07,.52,.78],r:[2,10,0]},la:[-30,8,80],ra:[40,8,85]};at.lungeflow={cyc:7,keys:[[0,a],[.08,a],[.19,{...a,p:[0,.53,.02],b:[0,26,0],c:[0,8,0],la:[78,16,24],ra:[78,16,24]}],[.32,l],[.42,l],[.66,c],[.84,c],[1,a]],caps:[[0,0],[.12,1],[.46,2]],look:[0,.9,.1],d:5.2}}{let n=(a,l)=>({p:[.04,l,.02],b:[0,2,0],R:{t:[-.05,gn,.1],r:[-4,a,0],tb:-a},L:{a:[.1,.34,-.2],r:[2,40,0]},la:{w:[.2,1.28,.42],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:[2,12,10]});at.slcalf={cyc:2.8,keys:[[0,n(0,.93)],[.4,n(40,1)],[.56,n(40,1)],[1,n(0,.93)]],props:[["front",.47]],caps:[[0,0],[.1,1],[.56,2]],feet:1};let t=(a,l,c)=>z({p:[0,a,0],b:[0,3,0]},{t:[.08,gn+c,.1],r:[5,l,0],tb:-l*.6},[-6,14,62]);at.hops={cyc:.46,keys:[[0,t(.915,9,0)],[.5,t(1.03,34,.07)],[1,t(.915,9,0)]],caps:[[0,2]],feet:1};let e=a=>z({p:[0,.9,.02],b:[0,-7,0],h:[0,6]},{a:[.1,.085,.3],r:[4,a,0]},[4,10,10]);at.tib={cyc:2.4,keys:[[0,e(0)],[.35,e(-30)],[.55,e(-30)],[1,e(0)]],props:[["back",-.14]],caps:[[0,0],[.1,1],[.55,2]],feet:1,view:"side"};let i=(a,l,c)=>z({p:[0,c,l],b:[0,18,0],h:[0,-8]},{t:[.14,gn,.12],r:[10,a,0],tb:-a+2,k:[.4,0,1]},[62,8,14]);at.toeroll={cyc:3.6,keys:[[0,i(24,-.07,.31)],[.08,i(24,-.07,.31)],[.5,i(58,.05,.34)],[.62,i(58,.05,.34)],[1,i(24,-.07,.31)]],caps:[[0,0],[.1,1],[.6,2]],look:[0,.55,0],d:3.6,feet:1};let s=z(Ct,{a:[.1,.085,-.01],r:[6,-20,0]}),r=z(K(Ct,{p:[0,1.02,.05]}),{t:[.1,gn,.115],r:[6,42,0],tb:-40});at.toeraise={cyc:4,keys:[[0,Ct],[.22,s],[.34,s],[.5,Ct],[.72,r],[.84,r],[1,Ct]],caps:[[0,0],[.1,1],[.5,2]],feet:1};let o=a=>K(cn,{h:[0,18],R:{a:[-.1,.087+a*.014,.42],r:[-4,a*12,0],tb:a*26}});at.towel={cyc:2.2,keys:[[0,o(0)],[.35,o(1)],[.55,o(1)],[1,o(0)]],props:[["chair",0],["towel",.53,-.1]],caps:[[0,0],[.1,1],[.55,2]],look:[0,.62,.1],d:3.9,feet:1,view:"side"}}{let n=z($o,null),t=K(n,{L:{a:[.1,.55,-.39],r:[4,82,0]}});at.hamcurl={cyc:5,keys:Te([[0,n],[.05,n],[.42,t],[.55,t],[.96,n],[1,n]]),props:[["front",.47]],caps:[[0,0],[.05,1],[.28,2],[.54,1],[.78,2]]};let e=K(cn,{b:[0,44,0],h:[0,-16],p:[0,.58,.03],L:{a:[.11,.085,.3],r:[5,0,0]},R:{a:[-.11,.085,.3],r:[-5,0,0]},la:[72,6,8],ra:[72,6,8]}),i=K(e,{b:[0,4,0],p:[0,.57,0],h:[0,0],la:[50,6,20],ra:[50,6,20]}),s=K(e,{b:[0,0,0],h:[0,0],p:[0,.945,.29],la:[10,8,10],ra:[10,8,10]});at.sitstand={cyc:5,keys:[[0,i],[.06,i],[.2,e],[.42,s],[.55,s],[.82,e],[.94,i],[1,i]],props:[["chair",0]],caps:[[0,0],[.08,1],[.56,2]]};let r=K($n,{p:[0,.685,0],la:[30,8,10],ra:[30,8,10]});at.wallhalf={cyc:4.4,keys:[[0,$n],[.05,$n],[.45,r],[.58,r],[1,$n]],props:[["back",-.135]],caps:[[0,0],[.06,1],[.58,2]],view:"side"};let o=p=>z(p,null,{w:[.24,1.915,0],e:[1,-.2,-.3]}),a=p=>z(K(p,{c:[0,-4,0]}),null,{w:[.43,1.5,-.02],e:[.5,-1,-.15]});at.wext={cyc:3.4,keys:[[0,o(Ct)],[.08,o(Ct)],[.45,a(Ct)],[.62,a(Ct)],[1,o(Ct)]],caps:[[0,0],[.1,1],[.45,2]],view:"front",look:[0,1,0],d:5.4};let l=z(K($n,{p:[0,.93,0]}),{a:[.11,.085,.16],r:[5,0,0]}),c=z(l,null,{w:[.3,1.87,-.03],e:[1,-.3,-.1]}),h=z(l,null,{w:[.43,1.48,-.03],e:[.5,-1,-.02]});at.angels={cyc:4.4,keys:[[0,h],[.08,h],[.48,c],[.56,c],[1,h]],props:[["back",-.135]],caps:[[0,0],[.1,1],[.56,2]],view:"front",look:[0,1,0],d:5.4};let u=(p,g)=>K(Ct,{h:[0,p,0,g]});at.chin={cyc:5,keys:[[0,u(-4,16)],[.1,u(-4,16)],[.35,u(6,-9)],[.75,u(6,-9)],[1,u(-4,16)]],caps:[[0,0],[.12,1],[.36,2]],look:[0,1.46,0],d:2.1,e:.06,view:"side"};let d=p=>z(K(Ct,{b:[0,p*.16,0],c:[0,p,0],h:[0,p*.5],p:[0,.945,-p*.0016]}),null,{w:[.09,1.05-0*p,-.145],e:[1,-.1,-.8]});at.backext={cyc:5,keys:[[0,d(0)],[.08,d(0)],[.45,d(-30)],[.6,d(-30)],[1,d(0)]],caps:[[0,0],[.1,1],[.62,2]]}}{let n=z({p:[0,.31,-.1],b:[0,20,0],c:[0,2,0],h:[0,-10]},{a:[.2,.085,.05],r:[24,0,0],k:[.62,0,1]},{w:[.035,.72,.22],e:[1,-.9,.25],f:[-.12,1,.15],u:[1,0,0]});at.deepsquat={cyc:7,keys:yg(n),caps:[[0,0],[.25,1],[.6,2]],look:[0,.5,0],d:3.5,view:"front",a:-.5};let t=z({p:[0,.76,-.13],b:[0,34,0],c:[0,2,0],h:[0,-20]},{a:[.13,.085,0],r:[7,0,0]},[38,7,2]),e=z({p:[0,1.13,.02],b:[0,2,0],h:[0,-4]},{a:[.11,.27,-.02],r:[4,44,0]},[6,10,4]),i=K(t,{p:[0,.8,-.1],b:[0,28,0],la:[32,7,2],ra:[32,7,2]});at.trapjump={cyc:2.6,keys:[[0,t],[.22,t],[.42,e],[.6,i],[.72,t],[1,t]],props:[["trap"]],caps:[[0,0],[.22,1],[.6,2]]};let s=(r,o)=>({...Bn,L:{a:r,r:o},la:{w:[.17,1,.03],e:[1,-.1,-.5]},ra:{w:[-.1,1,.03],e:[-1,-.1,-.5]}});at.band={cyc:3.4,keys:[[0,s([.45,.15,.04],[8,0,8])],[.08,s([.45,.15,.04],[8,0,8])],[.45,s([-.16,.14,.17],[4,0,-8])],[.58,s([-.16,.14,.17],[4,0,-8])],[1,s([.45,.15,.04],[8,0,8])]],props:[["band",1.15]],caps:[[0,0],[.08,1],[.58,2]],view:"front"}}var Rc={},Ou=()=>{for(let n in at){let t=at[n],e=t.keys?_g(t.keys):t.pose;Rc["f_"+n]={view:"side",hits:[],...t,keys:void 0,f:i=>e(i),solver:gg}}};var _n=.026,Cc=Math.PI/180,ls=n=>Math.sin(n*Cc),Oi=n=>Math.cos(n*Cc),O=(n,t,e,i={})=>{at[n]={cyc:t,keys:e,caps:[[0,0],[.12,1],[.56,2]],...i}},yt=(n,t,e=.42,i=.56)=>[[0,n],[.06,n],[e,t],[i,t],[.97,n],[1,n]],de=(n,t)=>[[0,n],[.05,n],[.2,t],[.5,{...t,c:[(t.c||[0,0,0])[0],(t.c||[0,0,0])[1]-1.5,(t.c||[0,0,0])[2]]}],[.8,t],[.96,n],[1,n]],Ko=(n,t,e)=>{let i=[...n];return i[t]+=e,i};var ku=(n,t,e)=>n.a?{...n,a:Ko(n.a,t,e)}:{...n,t:Ko(n.t,t,e)},Bu=(n,t,e)=>n&&n.w?{...n,w:Ko(n.w,t,e)}:n,Oe=(n,t,e)=>({...n,p:Ko(n.p,t,e),L:ku(n.L,t,e),R:ku(n.R,t,e),la:Bu(n.la,t,e),ra:Bu(n.ra,t,e)}),hn=(n,t,e,i=.13,s=t+48)=>z({p:[0,n,e],b:[0,t,0],c:[0,3,0],h:[0,-t*.5]},{a:[i,.085,0],r:[10,0,0],k:[.28,0,1]},[s,7,8]);O("minisquat",3.4,yt(z(Ct,null,[20,8,14]),hn(.83,18,-.07)));O("squat",3.6,yt(z(Ct,null,[20,8,14]),hn(.47,40,-.2)),{a:-1.1});{let n=z({p:[0,.93,-.06],b:[0,2,0]},{a:[.11,.085,0],r:[6,0,0]},[40,8,10]),t=z({p:[0,.53,-.41],b:[0,12,0],h:[0,-4]},{a:[.11,.085,0],r:[6,0,0]},[80,8,6]);O("spanish",7,de(n,t),{props:[["anchor",[0,.5,.95]],["line",[9,"0,.5,.95","#e8622a",.016]],["line",[16,"0,.5,.95","#e8622a",.016]]],look:[0,.8,.15],d:5.2});let e={p:[.01,.895,-.02],b:[0,6,0],L:{a:[.11,.085,.1],r:[5,0,0]},R:{a:[-.1,.085,-.08],r:[-4,0,0]},la:[6,14,14],ra:[6,14,14]};O("tke",3.2,yt(e,{...e,p:[0,.94,-.01],b:[0,1,0]},.3,.6),{props:[["anchor",[-.1,.5,.95]],["line",[16,"-.1,.5,.95"]]],look:[0,.85,.25],d:5.2})}{let n=z({p:[0,1.125,.34],b:[0,1,0]},{a:[.1,.265,.34],r:[6,0,0]},[4,9,12]);O("stepup",4.2,[[0,Ct],[.06,Ct],[.2,{p:[-.02,.96,.06],b:[0,13,0],L:{t:[.1,_n,.06],r:[6,24,0],tb:-22},R:{a:[-.1,.265,.34],r:[-5,0,0]},la:[-16,10,30],ra:[24,10,30]}],[.42,n],[.56,n],[.8,{p:[-.03,.93,.1],b:[0,14,0],L:{t:[.1,_n,-.02],r:[6,26,0],tb:-24},R:{a:[-.1,.265,.34],r:[-5,0,0]},la:[10,10,24],ra:[-6,10,24]}],[1,Ct]],{props:[["box",.42,[.6,.18,.44]]],caps:[[0,0],[.1,1],[.58,2]],look:[0,.95,.2],d:5});let i=z({p:[0,1.125,0],b:[0,1,0]},{a:[.1,.265,0],r:[6,0,0]},[4,9,12]);O("stepdown",4,yt(i,{p:[-.03,.89,.02],b:[0,17,0],h:[0,-6],R:{a:[-.08,.265,0],r:[-4,0,0]},L:{a:[.1,.09,.33],r:[4,-10,0]},la:[52,8,10],ra:[52,8,10]}),{props:[["box",.02,[.6,.18,.34]]],look:[0,.95,.1],d:5})}{let n=(i,s,r=3)=>({p:[0,i,s],b:[0,r,0],R:{a:[-.1,.085,.36],r:[-3,0,0]},L:{t:[.1,_n,-.46],r:[2,52,0],tb:-50},la:[4,14,16],ra:[4,14,16]});O("splitsquat",3.4,yt(n(.85,-.06),n(.52,-.04)));let t=(i,s)=>({p:[0,i,-.04],b:[0,s,0],h:[0,-s*.4],R:{a:[-.1,.085,.2],r:[-3,0,0]},L:{a:[.1,.5,-.66],r:[0,128,0]},la:[4,14,16],ra:[4,14,16]});O("bulgarian",3.6,yt(t(.875,6),t(.58,16)),{props:[["box",-.78,[.7,.43,.34]]],look:[0,.8,-.15],d:5}),O("revlunge",3.6,yt(Ct,{p:[0,.54,-.24],b:[0,6,0],R:{a:[-.1,.085,.03],r:[-3,0,0]},L:{t:[.1,_n,-.74],r:[2,56,0],tb:-53},la:[4,12,16],ra:[4,12,16]}),{look:[0,.85,-.15],d:5})}{let n={p:[-.01,.98,0],b:[0,2,0],R:{a:[-.05,.155,-.03],r:[-3,25,0]},L:{a:[.11,.3,-.18],r:[3,30,0]},la:[30,10,12],ra:[30,10,12]};O("decline",4,yt(n,{...n,p:[0,.74,-.06],b:[0,10,0],la:[78,8,6],ra:[78,8,6],L:{a:[.12,.22,-.34],r:[3,40,0]}}),{props:[["slope",0]]});let t=z({p:[0,.84,0],b:[0,4,0]},{a:[.44,.085,0],r:[10,0,0]},[40,8,60]);O("sidelunge",3.6,yt(t,{p:[-.3,.6,-.12],b:[0,26,0],c:[0,4,0],h:[0,-12],R:{a:[-.44,.085,0],r:[-8,0,0],k:[-.15,0,1]},L:{a:[.44,.085,0],r:[6,0,0]},la:[72,8,50],ra:[72,8,50]}),{view:"front"});let i={p:[0,.58,-.34],b:[0,34,0],h:[0,-14],R:{a:[-.06,.085,0],r:[-3,0,0]},L:{a:[.11,.2,.38],r:[2,-14,0]},la:[84,8,6],ra:[84,8,6]},s={...Bn,L:{a:[.11,.16,.16],r:[3,-6,0]},la:[30,8,10],ra:[30,8,10]};O("slchair",4.4,yt(s,i),{props:[["chair",-.38]],look:[0,.85,-.1]})}{let n=z({p:[0,.93,0],b:[0,2,0]},{a:[.33,.085,0],r:[34,0,0],k:[.6,0,1]},[36,8,60]);O("sumo",3.6,yt(K(n,{p:[0,.885,0]}),K(n,{p:[0,.56,-.06],b:[0,12,0]})),{view:"front"})}{let n={...Bn,L:{a:[.13,.085,-.01],r:[6,0,0]},la:[6,8,8],ra:[6,8,8]};O("slrdl",4.2,yt(n,{p:[.042,.915,-.03],b:[0,74,0],c:[0,-2,0],h:[0,-14],R:{a:[-.05,.085,0],r:[-4,0,0]},L:{a:[.13,.72,-.83],rl:[0,24,0]},la:[72,6,2],ra:[72,6,2]}),{look:[0,.8,-.05],d:4.9});let e=(r,o,a)=>({p:[0,o,a],b:[0,r,0],c:[0,0,0],h:[0,0],L:{a:[.12,.085,0],r:[6,0,0]},R:{a:[-.12,.085,0],r:[-6,0,0]},la:{c:[.04,.2,-.17],e:[1,.5,-.2]},ra:{c:[-.05,-.34,-.17],e:[-1,-.2,-.5]}});O("hinge",3.6,yt(e(2,.94,0),e(58,.87,-.2)),{props:[["line",[[2,0,.52,-.145],[0,0,-.1,-.145],"#c98d55",.013]]]});let i=z({p:[0,.935,0],b:[0,0,0]},{a:[.19,.085,0],r:[14,0,0],k:[.3,0,1]},{w:[.06,.9,.1],e:[1,.1,-.4],f:[-.1,-1,0],u:[.9,0,.3]}),s=z({p:[0,.64,-.24],b:[0,60,0],c:[0,-3,0],h:[0,-22]},{a:[.19,.085,0],r:[14,0,0],k:[.3,0,1]},{w:[.06,.385,.04],e:[1,.3,-.2],f:[-.1,-1,0],u:[.9,0,.3]});O("kbdead",3.6,yt(i,s),{props:[["kb","B"]],a:-1.1})}var Ys=({cyc:n,adv:t,st:e=.6,lift:i=.1,y:s=.93,pose:r="heel",ra:o,la:a,lean:l=2,bob:c=.016})=>{let h=t*e,u=(d,p)=>{d=(d+1)%1;let g,_=.085,m=0;if(d<e){let f=d/e;g=h/2-h*f,r==="heel"&&(m=f<.12?-16*(1-f/.12):f>.62?(f-.62)*92:0,m>0&&(_=_n+.059*Oi(m)+.127*ls(m)))}else{let f=(d-e)/(1-e),x=f*f*(3-2*f);g=-h/2+h*x;let y=Math.sin(Math.PI*f);r==="heel"?(m=35-51*x,_=.085+(.157-.085)*(1-x)+i*y):_+=i*y}return r==="heels"&&(m=-24),r==="toes"&&(m=40,_+=_n+.059*Oi(m)+.127*ls(m)-.085),{a:[p*.085,_,g],r:[p*5,m,0],tb:m>5?-m*.8:0}};return{cyc:n,adv:t,pose:d=>{let p=Math.cos(d*2*Math.PI),g=26*p;return jn({p:[.012*Math.sin(d*2*Math.PI),s+c*-Math.cos(d*4*Math.PI),0],b:[-4*p,l,0],c:[8*p,0,0],L:u(d,1),R:u(d-.5,-1),la:a||[-g,8,18],ra:o||[g,8,18]})},view:"side",look:null,caps:[[0,0]]}};at.walk=Ys({cyc:1.02,adv:1.24,st:.56,y:.9});at.heelwalk=Ys({cyc:1.1,adv:.7,pose:"heels",lift:.07,y:.935,bob:.006});at.toewalk=Ys({cyc:1.1,adv:.72,pose:"toes",lift:.07,y:1.01,bob:.006});at.carry={...Ys({cyc:1.1,adv:1.14,st:.57,y:.9,ra:[3,9,3]}),props:[["kb","R"]],caps:[[0,1]]};O("march",1.9,Te([[0,Ct],[.5,{p:[.02,.94,0],b:[0,1,0],L:{a:[.07,.085,0],r:[5,0,0]},R:{a:[-.1,.52,.33],r:[-2,10,0]},la:[38,8,60],ra:[-30,8,50]}],[1,Ct]]),{caps:[[0,1],[.5,2]]});{let n=z({p:[0,1.195,-.42],b:[0,2,0]},{a:[.11,.335,-.42],r:[6,0,0]},[4,10,14]),t=z({p:[0,1.06,-.08],b:[0,8,0]},{a:[.12,.2,-.02],r:[6,24,0]},[50,20,20]),e=hn(.72,30,-.1),i=hn(.74,28,-.1);O("dropland",4,[[0,n],[.2,n],[.34,t],[.44,e],[.72,i],[.9,z(Ct,null,[20,8,14])],[1,z(Ct,null,[20,8,14])]],{props:[["box",-.48,[.6,.25,.4]]],caps:[[0,0],[.28,1],[.48,2]],look:[0,.85,-.15],d:5.2});let s={p:[-.32,.8,-.07],b:[0,22,0],c:[0,4,0],h:[0,-8],R:{a:[-.37,.085,0],r:[-5,0,0]},L:{a:[-.12,.3,-.3],r:[4,44,0]},la:[36,12,60],ra:[-24,12,50]};O("bound",3.4,Te([[0,s],[.7,s],[1,Fe(s),{hop:.13}]]),{view:"front",caps:[[0,1],[.35,0],[.5,1],[.85,2]],d:5.4,look:[0,.85,0]});let r={...Bn,L:{a:[.11,.28,-.22],r:[3,36,0]},la:[6,14,20],ra:[6,14,20]},o={p:[.02,.82,-.05],b:[0,18,0],R:{a:[-.05,.085,0],r:[-3,0,0]},L:{a:[.11,.28,-.3],r:[3,44,0]},la:[-40,14,20],ra:[-40,14,20]},a=Oe({...o,p:[.02,1,.1],b:[0,8,0],R:{a:[-.05,.27,.1],r:[-3,20,0]},la:[50,14,20],ra:[50,14,20]},2,.3),l=Oe(o,2,.72);O("slhop",3.4,[[0,r],[.1,r],[.22,o],[.33,a],[.42,l],[.8,l],[1,Oe(r,2,.72)]],{adv:.72,caps:[[0,0],[.42,1]],look:null});let c=(f,x)=>({p:[f+.03,x,-.03],b:[0,12,0],R:{a:[f-.04,.085,0],r:[-3,0,0]},L:{a:[f+.12,.28,-.26],r:[3,42,0]},la:[14,28,30],ra:[14,28,30]}),h=c(.17,.86),u=c(-.17,.86);O("lathop",2.6,[[0,u],[.32,u],[.5,h,{hop:.1}],[.82,h],[1,u,{hop:.1}]],{view:"front",caps:[[0,0],[.3,1],[.55,2]],props:[["line",["0,.008,-.5","0,.008,.5","#ffffff",.012]]]});let d=hn(.66,42,-.16,.12,-50),p=z({p:[0,1.2,.34],b:[0,10,0]},{a:[.11,.55,.42],r:[6,16,0]},[120,10,20]),g=Oe(Oe(hn(.7,30,-.1),2,.62),1,.35),_=Oe(Oe(Ct,2,.62),1,.35);O("boxjump",4.6,[[0,Ct],[.1,Ct],[.22,d],[.33,p],[.42,g],[.52,g],[.66,_],[.74,_],[.88,{p:[0,.95,.2],b:[0,12,0],R:{a:[-.1,.435,.62],r:[-5,0,0]},L:{t:[.1,_n,.14],r:[6,26,0],tb:-24},la:[10,10,24],ra:[-6,10,24]}],[1,Ct]],{props:[["box",.7,[.7,.35,.5]]],caps:[[0,0],[.12,1],[.7,2]],look:[0,.95,.3],d:5.6})}{let n=(o,a,l)=>z(K($o,{p:[0,a,.02]}),{t:[.1,_n,.115],r:[5,o,0],tb:-o});O("calfraise",3.6,yt(n(0,.94),n(42,1.02),.32,.44),{props:[["front",.47]],feet:1}),O("bentcalf",3.4,yt(n(3,.855),n(36,.94),.36,.5),{props:[["front",.47]],feet:1}),O("isocalf",7,de(n(0,.94),n(24,.99)),{props:[["front",.47]],feet:1,caps:[[0,0],[.22,1],[.82,2]]});let t=.18+_n,e=(o,a,l,c)=>({p:[0,l,.02],b:[0,2,0],R:{t:[-.1,t,.1],r:[-4,a,0],tb:Math.min(0,-a)},L:c?{t:[.1,t+.07,-.02],r:[5,30,0],tb:-10}:{t:[.1,t,.1],r:[5,o,0],tb:-o},la:{w:[.2,1.4,.42],e:[.5,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:{w:[-.2,1.4,.42],e:[-.5,-1,-.1],f:[0,1,.02],u:[0,0,-1]}});O("eccdrop",5,[[0,e(40,40,1.2)],[.1,e(40,40,1.2)],[.18,e(40,40,1.2,1)],[.66,e(0,-18,1.08,1)],[.76,e(-10,-14,1.09)],[1,e(40,40,1.2)]],{props:[["front",.47],["box",.26,[.6,.18,.34]]],feet:1,caps:[[0,0],[.14,1],[.72,2]],look:[0,.95,.1]});let i=(o,a)=>({p:[.04,a,.02],b:[0,2,0],R:{t:[-.05,_n,.1],r:[-4,o,0],tb:-o-22},L:{a:[.1,.34,-.2],r:[2,40,0]},la:{w:[.2,1.28,.42],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:[2,12,10]});O("rathleff",8,[[0,i(0,.93)],[.04,i(0,.93)],[.4,i(40,1)],[.64,i(40,1)],[1,i(0,.93)]],{props:[["front",.47],["roll",.2,-.05]],feet:1,caps:[[0,0],[.06,1]]});let s=(o,a,l)=>({p:[0,o,a],b:[0,l,0],R:{a:[-.1,.085,0],r:[-2,0,0]},L:{t:[.1,_n,-.56],r:[2,34,0],tb:-32},la:{w:[.17,1.25,.22],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:{w:[-.17,1.25,.22],e:[-.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]}});O("kneewall",3.2,yt(s(.82,-.24,10),s(.765,-.1,4)),{props:[["front",.27]],feet:1,look:[0,.8,-.1],d:5});let r=(o,a)=>({p:[0,o,-.06],b:[0,a,0],R:{a:[-.1,.085,-.46],r:[-2,0,0]},L:{a:[.1,.085,.12],r:[3,0,0]},la:{w:[.19,1.32,.42],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:{w:[-.19,1.32,.42],e:[-.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]}});O("calfstretch",9,[[0,r(.83,8)],[.45,r(.828,9)],[.6,r(.76,6)],[.9,r(.755,6)],[1,r(.83,8)]],{props:[["front",.47]],caps:[[0,0],[.14,1],[.56,2]]})}{let n=z({p:[0,.125,0],b:[0,-14,0],c:[0,4,0],h:[0,14]},{a:[.1,.1,.84],r:[6,-76,0]},{w:[.26,.05,-.2],e:[.5,.4,-1],f:[.3,-.1,-1]}),t=r=>z(n,{a:[.1,.1,.84],r:[6,r,0]});O("pumps",2.2,[[0,t(-100)],[.1,t(-100)],[.5,t(-38)],[.6,t(-38)],[1,t(-100)]],{props:[Ft],caps:[[0,1]],look:[0,.3,.35],d:3.2});let e=(r,o,a)=>K(n,{R:{a:[-.1,.1,.84],r:[r,o,a||0]},la:{w:[.1,.45,.3],e:[1,-.3,-.3]},ra:{w:[-.1,.45,.3],e:[-1,-.3,-.3]},b:[0,-4,0]});O("band4",8,[[0,e(-4,-82)],[.06,e(-4,-82)],[.16,e(-4,-40)],[.26,e(-4,-82)],[.4,e(-4,-106)],[.5,e(-4,-82)],[.62,e(26,-78,-14)],[.74,e(-4,-82)],[.86,e(-34,-78,14)],[1,e(-4,-82)]],{props:[Ft,["line",[[18,0,0,.02],7]],["line",[[18,0,0,.02],14]]],caps:[[0,0],[.08,1]],look:[0,.35,.4],d:3.1});let i=r=>K(cn,{R:{a:[-.1,.34,.68],r:[-4+22*Oi(r),-34+22*ls(r),0]},la:{w:[.23,.53,.02],e:[1,.2,-.6]},ra:{w:[-.23,.53,.02],e:[-1,.2,-.6]}});O("abc",3.4,Array.from({length:9},(r,o)=>[o/8,i(o*45),{lin:1}]),{props:[["chair",0]],feet:0,caps:[[0,0],[.3,1],[.7,2]],look:[0,.6,.2],d:3.7});let s=r=>K(cn,{R:{a:[-.1,.165,r],r:[-4,6-(r-.42)*60,0]}});O("footroll",3,[[0,s(.35)],[.5,s(.5)],[1,s(.35)]],{props:[["chair",0],["football"]],feet:1,look:[0,.6,.15],d:3.8,caps:[[0,0],[.5,2]]})}{let n=(e,i,s)=>({p:s||[0,.8,-.1],b:[0,20,0],h:[0,-4],R:{a:[-.05,.085,0],r:[-3,0,0]},L:{a:e,r:i},la:[30,50,20],ra:[30,50,20]}),t={...Bn,L:{a:[.1,.14,.06],r:[4,0,0]},la:[6,40,16],ra:[6,40,16]};O("star",7.5,[[0,t],[.06,t],[.2,n([.02,.11,.44],[0,10,0],[0,.78,-.12])],[.34,t],[.5,n([.42,.12,-.34],[40,20,0],[.03,.77,-.06])],[.66,t],[.82,n([-.27,.13,-.4],[-30,30,0],[-.01,.76,-.06])],[1,t]],{view:"front",a:-.7,caps:[[0,0],[.1,1],[.84,2]]})}var Fi=(n,t={})=>{let e=Math.atan2(n-.115,.475)/Cc;return z({...qt,p:[0,n,-.475+.475*Oi(e)],b:[0,-90-e,0],h:[0,6+e],...t},{a:[.12,.085,.42],r:[4,0,0]},[-e,14,4])},Hu=Fi(.115);O("bridge",3.4,yt(Hu,Fi(.33)),{props:[Ft],...Qt});{let n=g=>{let _=Fi(g);return K(_,{L:{a:zn({...qt,p:_.p},"L",g>.2?24:30),rl:[4,10,0]}})};O("slbridge",3.6,yt(n(.115),n(.32)),{props:[Ft],...Qt});let t=K(Fi(.32),{R:{a:[-.11,.42,.33],r:[-3,-4,0]}});O("bridgemarch",3.6,Te([[0,Fi(.32)],[.4,t],[.56,t],[1,Fi(.32)]]),{props:[Ft],caps:[[0,0],[.1,1],[.7,2]],...Qt});let e=z(Fi(.19),{a:[.11,.085,.78],r:[4,-22,0]},[-9,14,4]),i=z(Fi(.32),{a:[.11,.085,.44],r:[4,-22,0]},[-24,14,4]);O("slider",4,[[0,i],[.06,i],[.5,e],[.58,e],[1,i]],{props:[Ft],caps:[[0,1],[.1,2]],...Qt});let s=K(qt,{R:{a:[-.1,.085,.77],r:[-4,-58,0]}});O("isoham",6,[[0,s],[.1,s],[.25,K(s,{R:{a:[-.1,.08,.765],r:[-4,-72,0]},p:[0,.12,0]})],[.75,K(s,{R:{a:[-.1,.08,.765],r:[-4,-72,0]},p:[0,.12,0]})],[1,s]],{props:[Ft],caps:[[0,0],[.14,1],[.5,2]],...Qt});let r=g=>z(Hu,{a:[.13,.085,.42],r:[2,0,0],k:[g,0,1]},[0,14,4]);O("adsqueeze",5,[[0,r(.34)],[.1,r(.34)],[.25,r(.27)],[.75,r(.27)],[1,r(.34)]],{props:[Ft,["ball",[0,.47,.25],.095]],caps:[[0,0],[.14,1],[.5,2]],...Qt,a:-1});let o=z(qt,{a:[.1,.56,.44],rl:[2,-4,0]},[90,4,2]),a=K(o,{L:{a:[.1,.17,.83],rl:[4,8,0]},ra:[170,8,2]});O("deadbug",5.4,Te([[0,o],[.08,o],[.5,a],[.6,a],[1,o]]),{props:[Ft],caps:[[0,0],[.06,1],[.32,2],[.56,1],[.82,2]],...Qt,look:[0,.34,0]});let l=K(qt,{L:{a:[.12,.085,.42],r:[4,0,0]},la:{w:[.09,.05,-.06],e:[1,.1,0]},ra:{w:[-.09,.05,-.06],e:[-1,.1,0]}}),c=K(l,{c:[0,17,0],h:[0,4]});O("mcgill",8,de(l,c),{props:[Ft],...Qt});let h=K(qt,{c:[0,15,0],h:[0,6],R:{a:[-.1,.4,.1],rl:[-2,10,0]},la:{w:[-.01,.47,-.08],e:[1,.2,.1]},ra:{w:[-.19,.47,-.08],e:[-1,.2,.1]}});O("kneechest",8,de(qt,h),{props:[Ft],...Qt,look:[0,.34,0]});let u=g=>K(qt,{R:{a:zn(qt,"R",g),rl:[0,-6,0]},la:{w:[.1,.5-0*g,-.12],e:[1,-.3,-.2]},ra:{w:[-.14,.5,-.12],e:[-1,-.3,-.2]}});O("hamstretch",8,de(K(u(18),{}),u(74)),{props:[Ft,["line",[[17,0,-.06,.07],7,"#f3efe6",.012]],["line",[[17,0,-.06,.07],14,"#f3efe6",.012]]],...Qt,look:[0,.45,.05],d:4.3});let d=g=>z(qt,null,[g,10,2]);O("stickraise",6,[[0,d(48)],[.06,d(48)],[.45,d(164)],[.65,d(164)],[1,d(48)]],{props:[Ft,["line",[7,14,"#c98d55",.013,.14]]],...Qt,look:[0,.34,-.15],d:4.3,a:-.95});let p=g=>z(qt,{a:zn(qt,"L",g),rl:[2,10,0]});O("legraise",4.4,[[0,p(4)],[.05,p(4)],[.16,p(24),{lin:1}],[.3,p(56),{lin:1}],[.42,p(80),{lin:1}],[.52,p(80)],[.66,p(56),{lin:1}],[.84,p(24),{lin:1}],[1,p(4)]],{props:[Ft],...Qt,look:[0,.4,0],d:4.2}),at.slide1={...at.heelslide,cyc:3.6,keys:yt(qt,K(qt,{R:{a:[-.1,.085,.38],r:[-4,-12,0]}}),.45,.58),caps:[[0,0],[.08,1],[.58,2]]},O("legswall",10,[[0,z(qt,{a:[.09,.935,.07],rl:[0,-4,0]},[0,42,2])],[.5,z(K(qt,{c:[0,1,0]}),{a:[.09,.935,.07],rl:[0,-4,0]},[0,44,2])],[1,z(qt,{a:[.09,.935,.07],rl:[0,-4,0]},[0,42,2])]],{props:[["mat",-.5],["front",.2]],...Qt,look:[0,.5,-.2],d:4.6,caps:[[0,0],[.33,1],[.66,2]]})}{let n=Ni(jn(Ye)).hip.R,t=m=>({a:[.03,n.y+.826*ls(m),n.z-.826*Oi(m)],rl:[0,4,0]}),e=K(Ye,{L:{a:[0,.1,-.58],rl:[0,10,0]}});O("hipabd",3.6,yt(K(e,{R:t(0)}),K(e,{R:t(34)})),{props:[Ft],...Qt});let i=m=>{let f=.5-.475*m,x=[0,m,Math.sqrt(1-m*m)];return{p:[0,f,.475-.475*x[2]],b:{u:x,f:[-1,0,0]},h:[0,0,0],la:{w:[-.24,.05,.475],e:[0,-1,0],f:[-1,-.02,0]},ra:[2,10,10]}},s=i(.235),r=(m,f)=>({a:zn({...m,b:m.b,L:{a:[0,0,0]},R:{a:[0,0,0]}},f,0),rl:[0,6,0]}),o={...s,L:{a:[0,.1,-.77],rl:[0,6,0]},R:{a:[0,.28,-.8],rl:[0,6,0]}},a={...o,p:[0,.215,.03],b:{u:[0,.44,.9],f:[-1,0,0]}};O("sideplank",8,de(a,o),{props:[["mat",-.15]],look:[0,.36,-.15],d:3.8});let l={...Ye,L:{a:[-.02,.1,-.42],rl:[0,0,0]},R:{a:[-.02,.26,-.42],rl:[0,0,0]},h:[0,4,8],la:{w:[-.5,.05,.44],e:[0,-.4,-1],f:[-1,0,0]}},c={...l,ra:{w:[-.5,.16,.46],e:[0,1,-1]}},h={...l,c:[-22,0,0],h:[-14,0,4],ra:{w:[-.1,.88,.47],e:[0,0,-1]}},u={...l,c:[-52,0,0],h:[-30,0,0],ra:{w:[.42,.3,.5],e:[0,.2,-1]}};O("openbook",7,[[0,c],[.06,c],[.24,h],[.44,u],[.6,u],[.8,h],[1,c]],{props:[Ft],...Qt,look:[0,.35,.1],d:3.9,caps:[[0,0],[.08,1],[.62,2]]});let d=(m,f)=>({...Ye,L:{a:[0,.1,-.6],rl:[0,10,0]},R:{a:[0,.24,-.6],rl:[0,10,0]},ra:{w:[m,f,.21],e:[.5,.3,-1]}});O("sider",3.6,yt(d(-.24,.33),d(-.1,.64)),{props:[Ft,["db",["R"]]],...Qt,look:[0,.32,.2],d:3.3});let p=m=>({...Ye,R:{a:[-.42,.1,-.46],rl:[0,20,0]},L:{a:[0,m,-.83],rl:[0,4,0]}});O("sideadd",3,yt(p(.1),p(.32)),{props:[Ft],...Qt});let g={...Ye,R:{a:[0,.3,-.84],rl:[0,20,0]}},_={...Ye,R:{a:[.21,.31,-.06],rl:[0,60,0],k:[0,-1,.12]},ra:{w:[.2,.36,0],e:[1,.5,.2]}};O("quadstretch",8,de(g,_),{props:[Ft],...Qt,a:1.9,e:.35})}{let n=(_,m)=>{let f=z(qs(_,m,Rr),null,ti(.25,.02));return f.h=[0,-14],f};O("pushup",3,[[0,n(.56,0)],[.06,n(.56,0)],[.48,n(.19,.05)],[.56,n(.19,.05)],[1,n(.56,0)]],{props:[["mat",-.5]],look:[0,.32,-.5],d:3.9}),O("plank",8,[[0,os(1)],[.5,K(os(1),{c:[0,-1.5,0]})],[1,os(1)]],{props:[["mat",-.45]],look:[0,.3,-.45],d:3.7,caps:[[0,0],[.3,1],[.66,2]]});let t=K(Ve,{R:{a:[-.11,.25,-.6],r:[-2,62,0]}});O("climber",1.3,Te([[0,Ve],[.5,t],[1,Ve]]),{props:[["mat",-.55]],look:[0,.34,-.5],d:3.9,caps:[[0,1],[.5,2]]});let e=z(Qn,null,[172,12,2]),i=z(K(Qn,{p:[0,.12,0],c:[0,-20,0],h:[0,-4]}),{a:[.1,.27,-.835],rl:[0,62,0]},[176,12,2]);O("superman",5,de(e,i),{props:[["mat",.15]],look:[0,.25,.1],d:4});let s=(_,m,f,x)=>K(Ze,{p:[0,x,-.47],b:[0,_,0],c:[0,m,0],h:[0,f]}),r=s(66,40,20,.5),o=s(98,-26,-26,.49);O("catcamel",5,[[0,s(82,0,-10,.5)],[.28,r],[.36,r],[.7,o],[.78,o],[1,s(82,0,-10,.5)]],{props:[["mat",-.4]],look:[0,.4,-.4],d:3.5,caps:[[0,0],[.1,1],[.8,2]]});let a=K(Ze,{R:{a:[-.1,.57,-1.32],rl:[0,40,0]},p:[.015,.502,-.47]}),l=K(Ze,{R:{a:[-.1,.16,-.72],rl:[0,40,0]}});O("kickback",3,yt(l,a),{props:[["mat",-.45]],look:[0,.42,-.55],d:4.1});let c=K(Ze,{R:{a:[-.52,.47,-.9],rl:[-8,56,0],k:[-1,0,.25]},p:[.03,.5,-.47]});O("hydrant",3,yt(Ze,c),{props:[["mat",-.4]],look:[0,.4,-.45],d:3.9,a:-2.3,e:.25});let h=(_,m)=>z(K(Qn,{c:[0,_,0],h:[0,-6]}),null,[-12,m,3]);O("proney",5,[[0,h(-3,88)],[.08,h(-3,88)],[.26,h(-15,90)],[.34,h(-15,90)],[.58,h(-15,138)],[.68,h(-15,138)],[1,h(-3,88)]],{props:[["mat",.1]],look:[0,.25,.1],d:4,e:.5}),at.pressup={...at.cobra,cyc:4.4,keys:yt(at.cobra.keys[0][1],at.cobra.keys[2][1])};let u=_=>z({p:[0,.265+_,-.45],b:[0,98,0],c:[0,10,0],h:[0,-12]},{a:[.12,.075,-.47],r:[0,158,0],k:[.25,1,.25]},{w:[.17,.05,.38],e:[.7,.3,-.6],f:[0,-.1,1]});O("child",8,[[0,u(0)],[.5,u(.012)],[1,u(0)]],{props:[["mat",-.1]],look:[0,.25,-.1],d:3.2,caps:[[0,0],[.3,1],[.6,2]]});let d=z(Qn,null,[172,20,40]),p=(_,m)=>({..._,p:[0,.565,0],L:{a:[.1,m,-.85],rl:[0,30,0]},R:{a:[-.1,m,-.85],rl:[0,30,0]}});O("pronehang",8,[[0,p(d,.56)],[.6,p(d,.515)],[1,p(d,.56)]],{props:[["box",.32,[.8,.45,1.45,"#dfe9ee"]]],look:[0,.5,-.05],d:4.2,caps:[[0,0],[.3,1],[.65,2]]});let g=(_,m)=>({p:[0,m,_],b:[0,-3,0],R:{a:[-.1,.075,-.42],r:[0,158,0]},L:{a:[.1,.085,.48],r:[4,0,0]},la:{w:[.13,.6,.36],e:[1,.2,-.5]},ra:[4,16,16]});O("hipflexor",8,de(g(0,.51),g(.14,.485)),{props:[["mat",0]],look:[0,.6,.05],d:4.2})}var Hn=K(Ct,{b:[0,1,0]}),zu=(n,t)=>({w:[n,1.14,t],e:[-.3,-1,-.7]});{let n=(m,f)=>z(K(Hn,{c:[0,f,0]}),null,m);O("scap",5,de(n([2,10,88],0),n([-26,22,98],-5)),{a:-1});let t=(m,f)=>z(K($o,{p:[0,.94,.06]}),null,{w:[.22,m,.43],e:[.35,-1,.3],f:[0,1,0],u:[0,0,-1]});O("wallslide",4,yt(t(1.58,0),t(1.79,0)),{props:[["front",.47]],a:-2});let e=(m,f)=>K(Hn,{ra:zu(m,f),la:{w:[.17,1.02,.06],e:[1,-.1,-.5]}});O("erband",3.2,yt(e(-.02,.22),e(-.42,.15)),{props:[["anchor",[.95,1.14,.25]],["line",[[14,-.07,0,0],".95,1.14,.25"]]],view:"front",look:[.1,1,.1],d:4.3}),O("irband",3.2,yt(e(-.42,.15),e(-.02,.22)),{props:[["anchor",[-1.15,1.14,.25]],["line",[[14,-.07,0,0],"-1.15,1.14,.25"]]],view:"front",look:[-.1,1,.1],d:4.3});let i=m=>z(Hn,null,[88,m,3]);O("pullapart",3.2,yt(i(4),i(80)),{props:[["line",[[7,.07,0,0],[14,-.07,0,0]]]],view:"front",look:[0,1.1,.1],d:4.4});let s=m=>{let f=.1+.865*Oi(m),x=.865*ls(m)-.02;return z({p:[0,f,x],b:[0,m,0],h:[0,-4]},{a:[.1,.1+0*m,-.02],r:[4,m*.9,0]},{w:[.24,1.32,.66],e:[.9,-.6,-.4],f:[0,1,.05],u:[0,0,-1]})};O("wallpush",3.4,yt(s(9),s(21)),{props:[["front",.71]],look:[0,.9,.25],d:5});let r=(m,f,x)=>z(Hn,null,{w:[m,f,x],e:[.8,-1,.1],f:[0,.1,1],u:[1,0,0]});O("press",3.4,yt(r(.25,1.47,.08),r(.17,1.91,0)),{props:[["db",["L","R"]]],view:"front",look:[0,1.05,0],d:5.3}),at.bandpress={...at.press,props:[["line",[[7,.07,0,0],[11,0,-.02,.03]]],["line",[[14,-.07,0,0],[18,0,-.02,.03]]]]};let o=m=>z({p:[0,.86,-.14],b:[0,50,0],h:[0,-20]},{a:[.12,.085,0],r:[7,0,0]},m);O("row",3.2,yt(o([50,6,2]),o([-30,16,84])),{props:[["db",["L","R"]]]});let a=m=>z(Hn,{a:[.14,.085,0],r:[8,0,0]},{w:[.035,1.25,m],e:[.7,-1,-.2]});O("pallof",4.6,[[0,a(.17)],[.08,a(.17)],[.3,a(.48)],[.66,a(.48)],[1,a(.17)]],{props:[["anchor",[1.1,1.25,.3]],["line",[[7,.03,0,0],"1.1,1.25,.3"]]],view:"front",look:[.15,1,.1],d:4.8});let l=m=>z(Hn,null,{w:[.68,1.42+.11*ls(m),.02+.11*Oi(m)],e:[0,-.3,-1]});O("armcircles",2.2,Array.from({length:9},(m,f)=>[f/8,l(-f*45),{lin:1}]),{view:"front",look:[0,1,0],d:5,caps:[[0,0],[.3,1]]});let c=m=>K(Hn,{h:[0,0,m],ra:{w:[-.13,1.64,.05],e:[-1,-.6,.2],f:[.25,1,0],u:[-1,.2,0]}});O("neckiso",6,[[0,c(0)],[.2,c(-3)],[.7,c(-3)],[1,c(0)]],{view:"front",look:[0,1.42,0],d:2.5,e:.08,caps:[[0,0],[.2,1],[.6,2]]});let h=(m,f)=>K(Hn,{h:[m,f,0]});O("neckmob",8,[[0,h(0,0)],[.12,h(0,32)],[.24,h(0,0)],[.36,h(0,-28)],[.5,h(0,0)],[.62,h(52,0)],[.75,h(0,0)],[.87,h(-52,0)],[1,h(0,0)]],{view:"front",look:[0,1.45,0],d:2.5,e:.08,caps:[[0,0],[.06,1],[.9,2]]});let u=(m,f)=>({p:[0,.94,m],b:[f,3,0],L:{a:[.1,.085,.2],r:[5,0,0]},R:{a:[-.1,.085,-.06],r:[-8,0,0]},la:[4,10,12],ra:{w:[-.46,1.66,.1],e:[-1,-.8,0],f:[0,1,0],u:[-1,0,0]}});O("cheststretch",8,de(u(0,0),u(.15,14)),{props:[["post",-.57,.08]],view:"front",look:[0,1,0],d:5});let d=m=>({p:[0,.89,-.16],b:[0,58,0],c:[0,4,0],h:[0,-4],L:{a:[.1,.085,.14],r:[5,0,0]},R:{a:[-.1,.085,-.24],r:[-6,0,0]},la:{w:[.22,.79,.42],e:[1,.2,-.3],f:[0,-.05,1]},ra:{w:[-.2+.08*Oi(m),.64,.3+.08*ls(m)],e:[-.2,0,-1]}});O("pendulum",2.6,Array.from({length:9},(m,f)=>[f/8,d(f*45),{lin:1}]),{props:[["table",.68,.73]],look:[0,.8,.1],d:5,caps:[[0,0],[.3,1],[.65,2]]});let p=(m,f,x)=>K(Hn,{ra:zu(m,x),la:{w:[f,1.14,x+.03],e:[.3,-1,-.7]}});O("sticker",6,de(p(-.18,.26,.25),p(-.4,.06,.17)),{props:[["line",[[7,.06,0,0],[14,-.06,0,0],"#c98d55",.013,.08]]],view:"front",look:[0,1.1,.1],d:4});let g=m=>K(Hn,{ra:{w:[-.02,1.06+m,-.17],e:[-1,.1,-.4]},la:{w:[.1,1.5+m*.9,-.15],e:[.5,1,.1]}});O("towelbehind",7,de(g(0),g(.09)),{props:[["line",[7,14,"#f3efe6",.014]]],view:"back",look:[0,1.2,0],d:4});let _=(m,f,x,y)=>({p:[.04,.935,.04],b:[0,1,0],L:{a:[.05,.085,0],r:[4,0,0]},R:{a:[m,f,x],r:[y*40,12,0],k:[y,0,1]},la:{w:[.2,1.25,.42],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:[2,24,12]});O("hipcircles",4,[[0,_(-.1,.3,.12,0)],[.25,_(-.1,.55,.34,0),{lin:1}],[.5,_(-.42,.5,.1,-.9),{lin:1}],[.75,_(-.28,.3,-.14,-.4),{lin:1}],[1,_(-.1,.3,.12,0),{lin:1}]],{props:[["front",.47]],caps:[[0,0],[.2,1],[.7,2]],a:-1.9})}{let n=(e,i,s)=>({p:[e,.85,-.05],b:[0,14,0],L:{a:[i,.085,0],r:[4,0,0]},R:{a:[s,.085,0],r:[-4,0,0]},la:[40,10,60],ra:[40,10,60]});O("monster",4.6,[[0,n(.14,.28,0)],[.2,n(0,.28,-.28),{hop:.02}],[.45,n(-.14,0,-.28),{hop:.02}],[.52,n(-.14,0,-.28)],[.72,n(0,.28,-.28),{hop:.02}],[.95,n(.14,.28,0),{hop:.02}],[1,n(.14,.28,0)]],{props:[["line",[10,17,"#e8622a",.014]]],view:"front",caps:[[0,0],[.1,1],[.6,2]]});let t=z(K(Hn,{p:[0,.935,0]}),{a:[.15,.085,0],r:[6,0,0]},{w:[.17,1.02,.06],e:[1,-.1,-.5]});O("isoabd",6,de(t,K(t,{p:[0,.925,0]})),{props:[["line",[10,17,"#e8622a",.014]]],view:"front"})}{let n=K(cn,{R:{a:[-.1,.5,.8],r:[-3,-12,0]},la:{w:[.23,.53,.02],e:[1,.2,-.6]},ra:{w:[-.23,.53,.02],e:[-1,.2,-.6]}}),t=K(n,{R:cn.R});O("legext",3.6,yt(t,n,.34,.6),{props:[["chair",0]],look:[0,.7,.15],d:4}),O("nerve",4,yt(K(t,{c:[0,22,0],h:[0,24]}),K(n,{c:[0,-2,0],h:[0,-24]}),.45,.55),{props:[["chair",0]],look:[0,.75,.15],d:4.1});let e=(r,o)=>z(K(cn,{c:[0,r,0],h:[0,o]}),null,{c:[.07,.2,-.07],e:[1,.5,.5]});O("thoracic",4.6,yt(e(4,0),e(-24,-14)),{props:[["chair",0]],look:[0,.75,.05],d:4});let i=(r,o)=>z(K(cn,{b:[0,o,0],c:[0,o*.3,0],h:[0,-o*.3]}),null,{w:[.14,.79,r],e:[1,-.2,-.5],f:[0,-.05,1]});O("tableslide",6.5,de(i(.46,4),i(.84,40)),{props:[["chair",0],["table",.74,.73]],look:[0,.7,.3],d:4.4});let s=r=>z({p:[0,r,.16],b:[0,2,0]},{a:[.1,.085,.62],r:[4,0,0]},{w:[.2,.5,0],e:[.2,.2,-1],f:[0,-.3,1]});O("dip",3,yt(s(.53),s(.33)),{props:[["chair",-.2]],look:[0,.65,.15],d:4.2})}{let n=(c,h,u)=>z({p:[0,c,h],b:[0,u,0],c:[0,0,0],h:[0,-10]},{t:[.1,_n,-.99],r:[0,44,0],tb:-40},{w:[.2,.05,.02],e:[.9,0,-.5],f:[0,-.12,1]});O("pike",3.2,yt(n(.8,-.62,140),n(.66,-.5,148)),{props:[["mat",-.5]],look:[0,.45,-.5],d:4});let t=z(Ct,null,[0,8,8]);O("stepjack",1.9,Te([[0,t],[.5,{p:[.05,.92,0],b:[0,0,0],L:{a:[.38,.085,0],r:[12,0,0]},R:{a:[-.05,.085,0],r:[-4,0,0]},la:[0,166,10],ra:[0,166,10]}],[1,t]]),{view:"front",look:[0,1,0],d:5.6,caps:[[0,0],[.2,1],[.6,2]]});let i=K(kn,{L:On.L}),s=z(Ct,null,[170,8,4]);O("slowburpee",7,[[0,Ct],[.14,On],[.24,i,{hop:.05}],[.34,kn,{hop:.05}],[.44,kn],[.54,i,{hop:.05}],[.64,On,{hop:.05}],[.82,s],[.9,s],[1,Ct]],{caps:[[0,0],[.18,1],[.6,2]],look:[0,.9,-.1],d:5.8});let r=z({p:[0,.9,-.1],b:[0,118,0],c:[0,38,0],h:[0,10]},{a:[.1,.085,0],r:[6,0,0]},{w:[.13,.17,.1],e:[.7,.1,-.5],f:[0,-1,.2]});O("fold",8,de(K(Ct,{}),r),{look:[0,.8,0],d:5});let o=z(K($n,{p:[0,.94,0]}),{a:[.1,.085,.06],r:[5,0,0]},[0,10,4]);O("wallstand",8,[[0,o],[.5,K(o,{h:[0,1.5]})],[1,o]],{props:[["back",-.135]],caps:[[0,0],[.33,1],[.66,2]],view:"side"});let a=c=>z({p:[0,1.3,c],b:[0,c*60,0]},{a:[.08,.47,c*1.6-.02],r:[3,38,0]},{w:[.24,2.27,0],e:[1,-.1,-.4],f:[0,1,.1],u:[0,0,-1]});O("hang",5,[[0,a(-.02)],[.5,a(.03)],[1,a(-.02)]],{props:[["highbar",2.34]],look:[0,1.25,0],d:6.8,caps:[[0,0],[.33,1],[.66,2]]});let l=z({p:[0,1.02,.04],b:[0,0,0],h:[0,-6]},{t:[.09,_n,.115],r:[5,40,0],tb:-38},{w:[.1,1.97,.03],e:[1,0,-.2]});O("reach",5,de(Ct,l),{look:[0,1.1,0],d:5.8})}var Ge=.026,ta=Math.PI/180,xn=n=>Math.sin(n*ta),Vn=n=>Math.cos(n*ta),cs=["db",["L","R"]],jo=n=>({c:[n,.035,-.15],e:[.35,-1,-.35]}),ki={c:[.2,.03,.15],e:[.25,-.35,1]},Qo={w:[.17,1.02,.06],e:[1,-.1,-.5]},vg=n=>({w:[.17,n+.08,.05],e:[1,-.1,-.5]});var Mg=(...n)=>({caps:n}),Zs=(n,t,e,i)=>({...hn(n,t,e),...z({},null,i)});O("backsquat",4,yt(Zs(.935,4,0,jo(.34)),Zs(.5,40,-.2,jo(.34))),{props:[["barbell",{}]],a:-1.1});O("frontsquat",4,yt(Zs(.935,2,0,ki),Zs(.5,26,-.15,ki)),{props:[["barbell",{}]],a:-1.1});O("goblet",3.8,yt(Zs(.935,2,0,{c:[.05,-.2,.23],e:[.5,-1,.1]}),Zs(.47,30,-.17,{c:[.05,-.2,.23],e:[.5,-1,.1]})),{props:[["held",{db:1}]],a:-1});{let n=(c,h,u=3)=>({p:[0,c,h],b:[0,u,0],R:{a:[-.1,.085,.36],r:[-3,0,0]},L:{t:[.1,Ge,-.46],r:[2,52,0],tb:-50}}),t=c=>({...n(.54,-.03),...z({},null,c)}),e=c=>({...Oe(Ct,2,-.34),...z({},null,c)}),i=c=>vg(c),r=c=>[[0,Oe(e(c(.945)),2,.34)],[.08,Oe(e(c(.945)),2,.34)],[.42,Oe({...n(.54,-.03),...z({},null,c(.54,0))},2,.34)],[.54,Oe({...n(.54,-.03),...z({},null,c(.54,0))},2,.34)],[1,Oe(e(c(.945)),2,.34)]];O("fwdlunge",3.8,Te(r(c=>({c:[.2,-.38,.02],e:[1,-.1,-.5]}))),{look:[0,.85,.25],d:5,caps:[[0,0],[.06,1],[.28,2],[.55,1],[.78,2]]}),O("bblunge",4.2,Te(r(()=>jo(.34))),{props:[["barbell",{}]],look:[0,.9,.25],d:5.2,a:-1.1,caps:[[0,0],[.06,1],[.28,2]]});let a=n(.56,-.03),l=K(a,{la:[40,10,80],ra:[-40,10,80]});O("jumplunge",1.9,[[0,l],[.14,l],[.5,Fe(l),{hop:.2}],[.64,Fe(l)],[1,l,{hop:.2}]],Mg([0,0],[.14,1],[.5,2])),at.rfess={...at.bulgarian,props:[...at.bulgarian.props,cs]}}{let n=z({p:[0,.84,0],b:[0,4,0]},{a:[.44,.085,0],r:[10,0,0]},jo(.36)),t={p:[-.3,.6,-.12],b:[0,26,0],c:[0,4,0],h:[0,-12],R:{a:[-.44,.085,0],r:[-8,0,0],k:[-.15,0,1]},L:{a:[.44,.085,0],r:[6,0,0]},la:n.la,ra:n.ra};O("bblateral",7,Te(yt(n,t)),{props:[["barbell",{}]],view:"front",d:5.4,caps:[[0,0],[.05,1],[.28,2]]});let e=K(t,{p:[-.3,.43,-.16],b:[0,30,0],la:[80,8,60],ra:[80,8,60]}),i=z({p:[0,.66,-.12],b:[0,26,0],h:[0,-12]},{a:[.44,.085,0],r:[10,0,0],k:[.4,0,1]},[80,8,60]);O("cossack",5,[[0,e],[.12,e],[.3,i],[.5,Fe(e)],[.62,Fe(e)],[.8,i],[1,e]],{view:"front",caps:[[0,1],[.2,2],[.48,1],[.7,2]]})}{let n=(l,c,h,u=.2,d={})=>z({p:[0,c,h],b:[0,l,0],c:[0,-2,0],h:[0,-l*.35]},{a:[.12,.085,0],r:[6,0,0]},{w:[u,...l<20?[.9,.14]:[.58,.16]],e:[1,.2,-.4],f:[0,-1,0],u:[0,0,1],...d});O("dbrdl",4.2,yt(n(2,.935,0),n(66,.88,-.22)),{props:[cs]}),O("bbrdl",4.2,yt(n(2,.935,0,.27),n(66,.88,-.22,.27)),{props:[["barbell",{y:-.06}]],a:-1.1});let t=z({p:[0,.56,-.2],b:[0,50,0],c:[0,-3,0],h:[0,-18]},{a:[.14,.085,0],r:[7,0,0]},{w:[.3,.37,.05],e:[1,.3,-.3],f:[0,-1,0],u:[1,0,0]}),e=z({p:[0,.935,0],b:[0,1,0]},{a:[.14,.085,0],r:[7,0,0]},{w:[.31,.9,.05],e:[1,.2,-.4],f:[0,-1,0],u:[1,0,0]});O("trapdead",4,yt(t,e,.36,.56),{props:[["trap"]],caps:[[0,0],[.06,2],[.56,1]]});let i=at.slrdl;at.kbslrdl={...i,keys:i.keys.map(l=>[l[0],K(l[1],{ra:l[1].b[1]>20?[-10,40,20]:[4,20,10]}),l[2]]),props:[["kb","L"]]};let s=z({p:[0,.8,-.22],b:[0,62,0],c:[0,-4,0],h:[0,-26]},{a:[.2,.085,0],r:[14,0,0],k:[.3,0,1]},{w:[.05,.68,-.16],e:[1,.2,0],f:[0,-.7,-.7],u:[1,0,0]}),r=z({p:[0,.94,.02],b:[0,-2,0]},{a:[.2,.085,0],r:[14,0,0],k:[.3,0,1]},{w:[.05,1.3,.51],e:[1,-.5,0],f:[0,0,1],u:[1,0,0]}),o=z({p:[0,.92,-.03],b:[0,14,0]},{a:[.2,.085,0],r:[14,0,0],k:[.3,0,1]},{w:[.05,.9,.28],e:[1,-.2,-.2],f:[0,-.8,.6],u:[1,0,0]});O("kbswing",1.7,[[0,s],[.22,o,{lin:1}],[.48,r],[.76,o,{lin:1}],[1,s]],{props:[["kb","B","swing"]],caps:[[0,0],[.14,1],[.42,2]]});let a=(l,c)=>({...z({p:[0,l,-.02],b:[0,c,0],h:[0,26]},{a:[.14,.085,.45],r:[6,0,0]},{w:[.27,l+.13,.03],e:[1,.2,-.3],f:[0,0,1]})});O("hipthrust",3.6,yt(a(.24,-62),a(.45,-88),.36,.58),{props:[["box",-.55,[1.1,.42,.42,"#37506a"]],["barbell",{hips:1}]],look:[0,.5,-.05],d:4.4,a:-1.05,e:.25})}{let t=["box",.5,[.6,.42,.42]],e=y=>({p:[-.02,.92,.08],b:[0,16,0],R:{a:[-.1,.42+.085,.44],r:[-4,0,0]},L:{t:[.1,Ge,.02],r:[5,24,0],tb:-22},...y}),i=z({p:[0,.42+.945,.44],b:[0,1,0]},{a:[.1,.42+.085,.44],r:[6,0,0]},[3,8,4]),s={la:[3,8,4],ra:[3,8,4]};O("dbstep",4,[[0,e(s)],[.08,e(s)],[.4,i],[.55,i],[1,e(s)]],{props:[t,cs],look:[0,1,.2],d:5.4,caps:[[0,0],[.1,1],[.56,2]]});let r={p:[-.02,.42+1,.45],b:[0,2,0],R:{t:[-.1,.42+Ge+.02,.52],r:[-4,34,0],tb:-28},L:{a:[.1,.42+.55,.78],r:[3,10,0]},la:[-30,10,80],ra:[70,10,85]};O("powerstep",2.6,[[0,e({la:[40,10,60],ra:[-40,10,60]})],[.14,e({la:[40,10,60],ra:[-40,10,60]})],[.42,r],[.54,r],[1,e({la:[40,10,60],ra:[-40,10,60]})]],{props:[t],look:[0,1,.2],d:5.6,caps:[[0,0],[.14,1],[.56,2]]});let o=hn(.72,34,-.14,.12,-46),a=z({p:[0,1.2,0],b:[0,0,0],h:[0,-8]},{a:[.1,.34,0],r:[5,44,0]},[166,10,8]),l=hn(.7,32,-.12,.12,20);O("jumpsquat",2.2,[[0,o],[.12,o],[.36,a],[.58,l],[.72,l],[1,o]],{caps:[[0,0],[.16,1],[.56,2]],look:[0,1,0],d:5.8});let c=z({p:[0,1.22,0],b:[0,16,0],h:[0,-6]},{a:[.1,.92,.16],r:[5,16,0]},[70,14,40]);O("kneetuck",2,[[0,l],[.14,l],[.4,c],[.62,l],[1,l]],{caps:[[0,0],[.16,1],[.56,2]],look:[0,1,0],d:5.6});let h=(y,v,C)=>{let E=hn(.68,40,-.16,.11,-50),R=Oe(z({p:[0,1+v,0],b:[0,16,0]},{a:[.11,.3+v,.1],r:[5,10,0]},[110,12,20]),2,y/2),A=Oe(hn(.66,34,-.12,.12,60),2,y);return[[0,E],[.16,E],[.3,R],[.43,A],[.66,A],[.82,Oe(Ct,2,y)],[1,Oe(Ct,2,y)]]};O("hurdle",3.2,h(.95,.14),{props:[["box",.48,[.6,.24,.03,"#e8622a"]]],look:[0,.9,.45],d:5.6,caps:[[0,0],[.18,1],[.43,2]]}),O("longjump",3.4,h(1.55,.06),{props:[["line",["-.5,.008,.17",".5,.008,.17","#ffffff",.014]]],look:[0,.85,.75],d:6.2,caps:[[0,0],[.18,1],[.43,2]]});let u=z({p:[0,1.195,-.42],b:[0,2,0]},{a:[.11,.335,-.42],r:[6,0,0]},[4,10,14]),d=z({p:[0,1.06,-.1],b:[0,8,0]},{a:[.12,.2,-.02],r:[6,24,0]},[-20,20,20]),p=hn(.74,28,-.1,.12,-20);O("depth",3.2,[[0,u],[.2,u],[.34,d],[.43,p],[.49,p],[.64,a],[.8,l],[.9,l],[1,l]],{props:[["box",-.48,[.6,.25,.4]]],caps:[[0,0],[.26,1],[.46,2]],look:[0,.95,-.15],d:6});let g={p:[.01,1.04,.02],b:[0,2,0],L:{a:[.08,.23,-.03],r:[5,42,0]},R:{a:[-.1,.66,.36],r:[-2,10,0]},la:[95,8,70],ra:[-36,8,70]},_={p:[0,.9,0],b:[0,5,0],L:{a:[.08,.085,0],r:[5,0,0]},R:{a:[-.1,.2,-.14],r:[-3,26,0]},la:[20,8,60],ra:[10,8,60]};O("highskip",1.5,Te([[0,Fe(K(_,{}))],[.14,_],[.5,g],[.84,_],[1,_]]),{caps:[[0,0],[.3,1],[.6,2]],look:[0,1,0],d:5.4});let m=y=>{let C=.14+.86*Vn(32),E=.86*xn(32)-.02;return{p:[0,C,E],b:[0,32,0],h:[0,-10],L:{t:[.09,Ge,.06],r:[4,36,0],tb:-34},R:y?{a:[-.1,.62,.62],r:[-3,26,0]}:{t:[-.09,Ge,.06],r:[-4,36,0],tb:-34},la:{w:[.2,1.28,1.2],e:[.8,-.8,-.2],f:[0,1,.05],u:[0,0,-1]},ra:{w:[-.2,1.28,1.2],e:[-.8,-.8,-.2],f:[0,1,.05],u:[0,0,-1]}}};O("wallknees",1.1,Te([[0,m(0)],[.5,m(1)],[1,m(0)]]),{props:[["front",1.25]],look:[0,.9,.45],d:5.4,caps:[[0,0],[.25,1],[.6,2]]});let f=(y,v,C)=>z({p:[0,y,0],b:[0,2,0]},{t:[.07,Ge+C,.1],r:[4,v,0],tb:-v*.6},{w:[.36,1.06,.12],e:[.1,-.3,-1],f:[1,-.2,.3]});O("rope",.56,[[0,f(.915,10,0)],[.5,f(1.01,30,.07)],[1,f(.915,10,0)]],{props:[["rope"]],caps:[[0,1]],view:"front",look:[0,1,0],d:5.6,a:-.6});let x=(y,v,C)=>({p:[.035,y,0],b:[0,5,0],R:{t:[-.045,Ge+C,.1],r:[-4,v,0],tb:-v*.6},L:{a:[.11,.36,-.22],r:[3,40,0]},la:[0,20,50],ra:[0,20,50]});O("slhops",.7,[[0,x(.885,8,0)],[.5,x(1,34,.08)],[1,x(.885,8,0)]],{caps:[[0,1]]})}var Vu=(n,t,e,i=.1)=>{let s=Math.acos((n-t)/1.335)/ta,r=e+1.335*xn(s);return{s:z({p:[0,n-.475*Vn(s),r-.475*xn(s)],b:[0,s,0],h:[0,-14]},{a:[i,t,e],r:[0,80,0],tb:-72}),zs:r}};{let n=A=>z(Vu(A,.6,-1.3).s,null,ti(.25,.04));O("declinepush",3.2,yt(n(.565),n(.2)),{props:[["chairside",-1.3],["mat",.1]],look:[0,.42,-.55],d:4.3});let t=A=>z(Vu(A,.155,-1.27).s,null,{w:[.12,.05,.03],e:[.06,.3,-1],f:[0,-.12,1]});O("closepush",3.4,yt(t(.565),t(.2)),{props:[["mat",-.5]],look:[0,.32,-.5],d:3.9});let e=(A,M,b,P,B)=>z({p:[0,A,M],b:[0,b,0],h:[0,-b*.5-4]},{a:[.08,A-.72,M-.3],r:[3,46,0]},{w:[P,2.27,0],e:B?[.15,-1,.5]:[1,-.8,.1],f:[0,1,.1],u:B?[0,0,1]:[0,0,-1]});O("pullup",4,yt(e(1.3,0,0,.34),e(1.66,-.13,-10,.34)),{props:[["highbar",2.34]],look:[0,1.35,0],d:6.8,view:"back",caps:[[0,0],[.08,1],[.56,2]]}),O("chinup",4,yt(e(1.29,0,0,.18,1),e(1.69,-.12,-8,.18,1)),{props:[["highbar",2.34]],look:[0,1.35,0],d:6.8,caps:[[0,0],[.08,1],[.56,2]]});let i=A=>{let M=Math.acos((A-.075)/1.335)/ta,b=1.2-1.335*xn(M);return z({p:[0,A-.475*Vn(M),b+.475*xn(M)],b:[0,-M,0],h:[0,8]},{a:[.1,.075,1.2],r:[4,-M-4,0]},{w:[.27,.98,0],e:[1,-.8,.2],f:[0,1,0],u:[0,0,-1]})};O("invrow",3.4,yt(i(.47),i(.82)),{props:[["highbar",1.04],["mat",.5]],look:[0,.55,.45],d:4.6});let s=K(Ve,{L:{...Ve.L,t:[.2,Ge,-1.25]},R:{...Ve.R,t:[-.2,Ge,-1.25]},la:{w:[.19,.09,0],e:[.5,.1,-1],f:[0,-.3,1],u:[1,0,0]},ra:{w:[-.19,.09,0],e:[-.5,.1,-1],f:[0,-.3,1],u:[-1,0,0]}}),r=K(s,{p:[.03,Ve.p[1],Ve.p[2]],ra:{w:[-.21,.42,-.2],e:[-.3,1,-.6],f:[0,-.3,1],u:[-1,0,0]}});O("renegade",5,Te(yt(s,r)),{props:[["mat",-.55],cs],look:[0,.34,-.5],d:3.9,caps:[[0,0],[.05,1],[.24,2]]});let o=(A,M,b)=>({...z({p:[0,.535,0],b:[0,-90,0],h:[0,4]},{a:[.22,.085,.36],r:[10,0,0],k:[.3,0,1]},{w:[A,M,b],e:[1,-.5,.3],f:[0,1,0],u:[0,0,-1]})}),a=["box",-.3,[.36,.42,1.2,"#37506a"]];O("bench",3.8,yt(o(.3,1.045,-.45),o(.33,.735,-.36)),{props:[a,["barbell",{y:.06}]],look:[0,.65,-.15],d:4.6,a:-1.05,e:.3}),O("dbbench",3.8,yt(o(.17,1.05,-.45),o(.33,.72,-.4)),{props:[a,cs],look:[0,.65,-.15],d:4.4,a:-1.05,e:.3});let l={p:[-.02,.9,-.35],b:[0,82,0],h:[0,-16],L:{a:[.08,.48,-.82],rl:[0,62,0]},R:{a:[-.32,.085,-.34],r:[-8,0,0]},la:{w:[.15,.47,.1],e:[1,.2,-.3],f:[0,-.1,1]},ra:{w:[-.19,.44,.1],e:[-1,0,-.5],f:[0,-1,0],u:[-1,0,0]}};O("onearmrow",3.4,yt(l,K(l,{ra:{w:[-.2,.82,-.22],e:[-.3,1,-.6],f:[0,-1,0],u:[-1,0,0]}})),{props:[["box",-.35,[.34,.42,1.15,"#37506a"]],["db",["R"]]],look:[0,.65,-.25],d:4.4});let c=(A,M,b)=>z(K(cn,{b:[0,b,0],h:[0,-8]}),null,{w:[.36,A,M],e:[.7,-1,-.2],f:[0,1,.1],u:[0,0,-1]});O("lat",3.8,yt(c(1.52,.08,0),c(1.13,.16,-10)),{props:[["box",0,[.4,.455,.4,"#37506a"]],["cable",.1],["barbell",{bare:1,len:1,y:.06}]],look:[0,1,.1],d:5.6,a:-1});let h=(A,M,b)=>z({p:[0,A,0],b:[0,2,0],h:[0,-4]},{a:[.13,.085,0],r:[8,0,0]},M),u={w:[.28,1.91,-.02],e:[1,-.5,.1],f:[0,1,-.1],u:[0,0,-1]};O("pushpress",3.2,[[0,h(.935,ki)],[.12,h(.935,ki)],[.26,h(.84,ki)],[.48,h(.945,u)],[.66,h(.945,u)],[1,h(.935,ki)]],{props:[["barbell",{y:.03}]],look:[0,1.1,0],d:6,a:-1.1,caps:[[0,0],[.14,1],[.28,2]]});let d=z({p:[0,.86,-.14],b:[0,42,0],h:[0,-18]},{a:[.13,.085,0],r:[8,0,0]},{w:[.27,.74,.1],e:[1,.2,-.4],f:[0,-1,0],u:[0,0,1]}),p=z({p:[0,1.03,.02],b:[0,-4,0]},{t:[.13,Ge,.115],r:[8,38,0],tb:-36},{w:[.28,1.16,.12],e:[1,.6,-.2],f:[0,-1,.1],u:[0,0,1]}),g={...hn(.76,18,-.08),...z({},null,ki)};O("clean",3.4,[[0,d],[.18,d],[.36,p],[.5,g],[.62,g],[.76,{...Ct,...z({},null,ki)}],[1,d]],{props:[["barbell",{}]],look:[0,1,0],d:5.6,a:-1.1,caps:[[0,0],[.18,1],[.42,2]]});let _=(A,M,b,P)=>({p:[A*.1,.9,0],b:[P,6,0],c:[P*.5,4,0],h:[-P*.6,0],L:{t:[.2,Ge,.11],r:[8+(P<0?P:0),P<0?28:0,0],tb:P<0?-26:0},R:{t:[-.2,Ge,.11],r:[-8+(P>0?P:0),P>0?28:0,0],tb:P>0?-26:0},la:{w:[A+.05,M,b],e:[.7,-1,-.2]},ra:{w:[A-.05,M,b],e:[-.7,-1,-.2]}}),m=_(-.3,1.06,.34,-30),f=_(0,1.36,.5,0);O("landmine",3.2,[[0,m],[.1,m],[.28,f,{lin:1}],[.5,Fe(m)],[.6,Fe(m)],[.78,f,{lin:1}],[1,m]],{props:[["line",[[7,0,.02,.04],"0,.05,1.75","#aab4bd",.016]]],view:"front",look:[0,.95,.3],d:5.4,a:-.7,caps:[[0,0],[.14,1],[.4,2]]});let x=A=>A;at.farmer={...Ys({cyc:.94,adv:1,st:.57,y:.9,ra:[3,9,3],la:[3,9,3]}),props:[cs],caps:[[0,1]]};let y=A=>z({p:[0,.055+.455*Vn(A),.455*xn(A)],b:[0,A,0]},{a:[.1,.075,-.41],r:[0,158,0]},{c:[-.1,-.16,.14],e:[.8,-.6,.4]});O("ghr",5.6,yt(y(4),y(66),.5,.54),{props:[["bar",-.47],["mat",.3]],look:[0,.5,.35],d:4.4});let v=A=>({...z({...Qn,p:[0,.545,0]},{a:[.1,.55+.405*xn(A),-.455-.405*Vn(A)],rl:[0,20+A,0]},[165,20,70])});O("legcurl",3.8,[[0,v(2)],[.06,v(2)],[.2,v(50),{lin:1}],[.34,v(104),{lin:1}],[.44,v(104)],[.72,v(50),{lin:1}],[1,v(2)]],{props:[["box",.2,[.42,.43,1.3,"#37506a"]],["line",[10,17,"#e8622a",.045,.12]]],look:[0,.55,-.15],d:4.3});let C=z({p:[0,.58,-.18],b:[0,46,0],h:[0,-24]},{a:[.24,.085,0],r:[16,0,0],k:[.4,0,1]},{w:[.13,.36,.08],e:[1,.2,-.2],f:[-.5,-.8,.2],u:[.8,-.4,0]}),E=z({p:[0,1,.02],b:[0,-10,0],h:[0,-20]},{t:[.2,Ge,.115],r:[14,38,0],tb:-36},{w:[.13,1.86,.06],e:[1,-.2,.4],f:[-.3,1,0],u:[.9,.2,0]});O("scoop",3.2,[[0,C],[.2,C],[.4,E],[.56,E],[.8,z(Ct,null,[20,8,14])],[.99,C],[1,C]],{props:[["held",{rel:.41,r:.12,at:[0,1.98,.06],v:[0,4.3,-1.2]}]],look:[0,1.25,-.1],d:7.2,caps:[[0,0],[.2,1],[.5,2]]});let R=(A,M)=>({p:[0,.87,M],b:[0,8,0],h:[0,-4],L:{a:[.11,.085,M>.1?.34:.1],r:[5,0,0]},R:{t:[-.12,Ge,-.1],r:[-5,M>.1?34:14,0],tb:-12},la:{w:[.14,1.28,A],e:[.9,-.6,-.2],f:[-.2,.5,1],u:[.6,0,-.6]},ra:{w:[-.14,1.28,A],e:[-.9,-.6,-.2],f:[.2,.5,1],u:[-.6,0,-.6]}});O("chestpass",2.6,[[0,R(.24,0)],[.16,R(.22,0)],[.32,R(.68,.18)],[.44,R(.66,.16)],[.66,R(.5,.04)],[.8,R(.24,0)],[1,R(.24,0)]],{props:[["front",1.9],["held",{rel:.32,get:.66,r:.12,at:[0,1.33,.8],wall:1.78}]],look:[0,1,.75],d:6.2,caps:[[0,0],[.16,1],[.5,2]]})}{let n=(_,m={})=>{let x=[0,_,Math.sqrt(1-_*_)];return{p:[0,.735-.475*_,-.475*x[2]],b:{u:x,f:[-1,0,0]},h:[0,0,0],la:{w:[.02,.05,.02],e:[0,0,-1],f:[-1,-.1,0]},ra:[2,10,6],L:{a:[0,.1,-1.17],rl:[0,6,0]},R:{a:[0,.27,-1.19],rl:[0,6,0]},...m}},t=n(.47),e=Ni(jn(t)).hip.R,i=n(.47,{ra:[0,178,0],R:{a:[0,e.y+.826*xn(6),e.z-.826*Vn(6)],rl:[0,6,0]}});i.ra={w:[0,1.43,.1],e:[0,0,-1],f:[0,1,0],u:[-1,0,0]},O("starplank",6.5,de(t,i),{props:[["mat",-.55]],look:[0,.6,-.5],d:4.5});let s=n(.47,{ra:{w:[0,1.43,0],e:[0,0,-1],f:[0,1,0],u:[-1,0,0]}});s.la={w:[.19,.05,0],e:[.3,0,-1],f:[0,-.12,1]},s.p=[.12,s.p[1],s.p[2]],s.L={a:[.1,.1,-1.16],rl:[0,6,0]},s.R={a:[.02,.26,-1.18],rl:[0,6,0]},O("plankt",6,Te(yt(Ve,s)),{props:[["mat",-.55]],look:[0,.55,-.5],d:4.5,caps:[[0,0],[.06,1],[.3,2],[.56,1],[.8,2]]});let r=(_,m,f)=>z(K(qt,{p:[0,.12,0],c:[0,_,0],h:[0,8]}),{a:m,rl:[2,20,0]},f);O("tuck",2.8,yt(r(18,[.1,.27,.83],[10,10,4]),r(40,[.1,.5,.2],[42,10,4]),.4,.52),{props:[Ft],...Qt});let o=z({p:[0,.125,.02],b:[0,-46,0],c:[0,16,0],h:[0,4]},{a:[.08,.735,.585],rl:[0,30,0]},[108,6,2]);O("vup",3,[[0,z(K(qt,{}),{a:[.08,.14,.85],rl:[0,30,0]},[172,10,2])],[.08,z(K(qt,{}),{a:[.08,.14,.85],rl:[0,30,0]},[172,10,2])],[.26,z({p:[0,.12,.01],b:[0,-68,0],c:[0,14,0],h:[0,4]},{a:[.08,.46,.765],rl:[0,30,0]},[146,8,2]),{lin:1}],[.44,o],[.52,o],[1,z(K(qt,{}),{a:[.08,.14,.85],rl:[0,30,0]},[172,10,2])]],{props:[Ft],...Qt,look:[0,.42,0],d:4.2});let a={...qt,c:[0,12,0],h:[0,10],L:{a:zn(qt,"L",9),rl:[2,30,0]},R:{a:zn(qt,"R",30),rl:[-2,30,0]}};O("scissor",1.1,[[0,a],[.5,Fe(a)],[1,a]],{props:[Ft],...Qt,caps:[[0,2]]});let l={...qt,p:[0,.12,0],c:[-22,32,0],h:[0,6],L:{a:[.1,.2,.82],rl:[2,24,0]},R:{a:[-.1,.47,.16],rl:[-2,10,0]},la:{c:[.16,.16,0],e:[1,.3,.5]},ra:{c:[-.16,.16,0],e:[-1,.3,.5]}};O("bicycle",3,[[0,l],[.14,l],[.5,Fe(l)],[.64,Fe(l)],[1,l]],{props:[Ft],...Qt,caps:[[0,1],[.3,2],[.5,1],[.8,2]]});let c=(_,m)=>({p:[0,.13,0],b:[0,-34,0],c:[m,18,0],h:[-m*.3,4],L:{a:[.1,.22,.56],r:[2,-10,0]},R:{a:[-.1,.22,.56],r:[-2,-10,0]},la:{w:[_+.1,_?.19:.42,_?.02:.3],e:[.6,.4,-.4]},ra:{w:[_-.1,_?.19:.42,_?.02:.3],e:[-.6,.4,-.4]}}),h=c(-.3,-48),u=c(0,0);O("twists",1.9,[[0,h],[.08,h],[.25,u,{lin:1}],[.5,Fe(h)],[.58,Fe(h)],[.75,u,{lin:1}],[1,h]],{props:[Ft,["held",{r:.11,c:"#f4f6f8"}]],look:[0,.4,.1],d:3.6,view:"front",a:-.8,e:.25,caps:[[0,1],[.3,2],[.5,1],[.8,2]]});let d=(_,m)=>z({p:[0,.13,0],b:[0,m,0],c:[0,6,0],h:[0,6]},{a:_,r:[3,-30,0],k:[.1,1,.5]},{w:[.24,.05,-.2],e:[.5,.3,-1],f:[.3,-.1,-1]});O("kneepull",2.8,yt(d([.09,.24,.82],-32),d([.09,.3,.34],-16),.42,.54),{props:[Ft],...Qt,caps:[[0,0],[.56,1],[.1,2]].sort((_,m)=>_[0]-m[0])});let p={c:[-.1,-.16,.15],e:[.9,-.6,.3]},g=(_,m,f)=>z({p:[0,f,0],b:[0,_,0],c:[0,m,0],h:[0,6]},{a:[.11,.085,.42],r:[4,0,0]},p);O("situp",3.8,[[0,g(-90,0,.115)],[.06,g(-90,0,.115)],[.2,g(-84,34,.118)],[.42,g(-10,10,.13)],[.52,g(-10,10,.13)],[.82,g(-82,34,.118)],[1,g(-90,0,.115)]],{props:[Ft],...Qt,look:[0,.4,0],d:3.9})}{let n={...Bn,la:Qo,ra:{...Qo,w:[-.17,1.02,.06],e:[-1,-.1,-.5]}},t=f=>({...n,p:[.05,.94,0],L:{a:[.04,.085,0],r:[4,0,0]},R:f?{a:[-.62,.34,0],r:[-4,0,-14]}:{a:[-.1,.1,0],r:[-4,0,0]}});O("sidelegstand",6,de(t(0),K(t(1),{b:[0,0,-4]})),{view:"front"});let e={...Ct,la:{w:[-.28,1.35,.25],e:[.3,-.6,1],f:[-1,0,.1]},ra:{w:[-0,1.33,.36],e:[-1,-.7,.3],f:[.4,.5,-.2]}};O("crossbody",8,Te(de(Ct,e)),{view:"front",look:[0,1.15,0],d:4,caps:[[0,0],[.1,1],[.25,2]]});let i=f=>({...Ct,b:[0,0,f*.25],c:[0,0,f],h:[0,0,f*.3],la:[172,6,6],ra:[172,6,6]});O("sidebend",6,[[0,i(0)],[.06,i(0)],[.24,i(26)],[.34,i(26)],[.5,i(0)],[.56,i(0)],[.74,i(-26)],[.84,i(-26)],[1,i(0)]],{view:"front",look:[0,1.1,0],d:5.6,caps:[[0,0],[.08,1],[.36,2],[.58,1],[.86,2]]});let s={p:[0,.43,.03],b:[0,64,0],c:[0,18,0],h:[0,-8],R:{a:[-.14,.085,.42],r:[-3,0,0]},L:{t:[.1,Ge,-.72],r:[0,62,0],tb:-58},la:{w:[.16,.05,.46],e:[.5,.2,-1],f:[0,-.1,1]}},r={...s,ra:{w:[-.03,.14,.56],e:[.1,-1,-.3],f:[.3,-.2,1]}},o={...s,c:[-52,10,0],h:[-30,-4,0],ra:{w:[-.36,1.14,.34],e:[-1,0,-.4],f:[-.1,1,0],u:[0,0,-1]}},a=K(s,{ra:{w:[-.3,.05,.5],e:[-.6,.3,-1],f:[0,-.1,1]}});O("wgs",8,[[0,a],[.08,a],[.28,r],[.42,r],[.64,o],[.84,o],[1,a]],{props:[["mat",0]],look:[0,.5,0],d:4.4,caps:[[0,0],[.14,1],[.5,2]]});let l=(f,x,y)=>K(Ze,{R:{a:f,rl:[0,56,0],k:x},p:[.03,.5,-.47]});O("hipcars",5,[[0,Ze],[.2,l([-.14,.3,-.62],[-.1,.5,1])],[.42,l([-.54,.42,-.78],[-1,.35,.3])],[.66,l([-.4,.52,-1.12],[-1,-.3,.5])],[.84,l([-.14,.45,-1.18],[-.2,-.3,1])],[1,Ze]],{props:[["mat",-.4]],look:[0,.4,-.45],d:3.9,a:-2.2,e:.28});let c=(f,x,y)=>z({p:[0,.125,0],b:[0,f,0],c:[0,x,0],h:[0,x*.3]},{a:[.07,.09,.815],r:[4,-84,0]},y);O("seatedfold",8,de(c(0,0,{w:[.15,.3,.3],e:[1,-.2,-.4]}),c(38,38,{w:[.1,.2,.8],e:[.7,.5,-.3],f:[0,0,1]})),{props:[Ft],look:[0,.34,.35],d:3.6});let h=(f,x)=>({...qt,c:[0,10,0],h:[0,8],L:{a:[.1,x,f],rl:[2,0,0]},R:{a:[.07,x+.1,f-.28],rl:[-40,0,0],k:[-1,.25,.35]},la:{w:[.2,x-.05,f-.34],e:[1,0,-.3]},ra:{w:[0,x-.05,f-.34],e:[-1,0,-.3]}});O("fig4",8,de({...qt,L:{a:[.1,.085,.42],r:[3,0,0]},R:{a:[.06,.5,.2],rl:[-40,0,0],k:[-1,.25,.35]}},h(.26,.46)),{props:[Ft],...Qt,look:[0,.35,0],a:-1.1});let u=z({p:[0,.9,-.1],b:[0,48,0],c:[0,2,0],h:[0,-10]},null,null),d={...u,R:{a:[-.1,.07,.34],r:[-3,-28,0]},L:{a:[.1,.085,-.06],r:[5,0,0]},la:{w:[.12,.72,.2],e:[1,.3,-.5]},ra:{w:[-.1,.66,.26],e:[-1,.3,-.5]},p:[0,.84,-.13]},p={...d,p:[0,.9,-.06],b:[0,6,0],la:Qo,ra:{w:[-.17,1,.02],e:[-1,-.1,-.5]}};O("standham",8,de(p,d));let g={p:[.04,.94,0],L:{a:[.06,.085,0],r:[4,0,0]},R:{a:[-.11,.8,-.25],r:[-2,120,0]},ra:{w:[-.16,.89,-.2],e:[-.3,.2,-1],f:[0,-.6,-.4]},la:[10,50,10],b:[0,3,0]};O("standquad",8,de({...Ct},g));let _=(f,x)=>({p:[0,x,f],b:[0,-3,0],R:{a:[-.1,.075,-.42],r:[0,158,0]},L:{a:[.1,.085,.48],r:[4,0,0]},la:[172,8,4],ra:[172,8,4]});O("hipflexup",8,de({..._(0,.51),la:[10,14,14],ra:[10,14,14]},_(.14,.485)),{props:[["mat",0]],look:[0,.75,.05],d:4.8});let m=f=>({p:[.05,.94,0],b:[0,f*-.06,0],L:{a:[.04,.085,0],r:[4,0,0]},R:{a:[-.1,.9-.8*Vn(f),.8*xn(f)],r:[-3,-f*.9,0]},la:{w:[.56,1.2,.05],e:[.3,-1,0],f:[0,1,0],u:[-1,0,0]},ra:[-f*.5,30,10]});O("legswing",1.8,[[0,m(-28)],[.25,m(8),{lin:1}],[.5,m(50)],[.75,m(8),{lin:1}],[1,m(-28)]],{props:[["post",.64,.05]],caps:[[0,0],[.25,1]]})}{let n=s=>z({p:[0,.255,s],b:[0,84,0],h:[0,-12]},{a:[.1,.17,s-.865],rl:[0,62,0]},{w:[.13,.05,.72],e:[.3,-1,-.5],f:[-.1,-.02,1]});O("rollquad",5,[[0,n(.08)],[.5,n(.26)],[1,n(.08)]],{props:[["mat",.1],["roller",-.12]],look:[0,.3,.1],d:3.8});let t=s=>z({p:[0,.24,s],b:[0,-46,0],c:[0,6,0],h:[0,22]},{a:[.1,.2,s+.85],r:[8,-70,0]},{w:[.24,.05,-.46],e:[.5,.3,-1],f:[.3,-.1,-1]});O("rollham",5,[[0,t(-.14)],[.5,t(.08)],[1,t(-.14)]],{props:[Ft,["roller",.42]],look:[0,.34,.25],d:3.6});let e=s=>({p:[0,.275,s],b:[0,-50,4],c:[0,8,0],h:[0,24],L:{a:[.1,.085,.44],r:[4,0,0]},R:{a:[.08,.48,.3],rl:[-40,0,0],k:[-1,.3,.3]},la:{w:[.24,.05,-.48],e:[.5,.3,-1],f:[.3,-.1,-1]},ra:{w:[-.24,.05,-.48],e:[-.5,.3,-1],f:[-.3,-.1,-1]}});O("rollglute",4.4,[[0,e(-.06)],[.5,e(.06)],[1,e(-.06)]],{props:[Ft,["roller",0]],look:[0,.38,.1],d:3.4});let i=s=>z({p:[0,.3,s],b:[0,-88,0],c:[0,10,0],h:[0,10]},{a:[.12,.085,.44],r:[4,0,0]},{c:[.1,.2,-.06],e:[1,.3,.5]});O("rollback",5,[[0,i(-.1)],[.5,i(.1)],[1,i(-.1)]],{props:[Ft,["roller",-.36]],...Qt,look:[0,.35,-.05]})}{let n=(d,p)=>z({p:[0,p,.03],b:[0,1,0]},{t:[.1,Ge,.115],r:[5,d,0],tb:-d},[3,9,3]);O("dbcalf",3.6,yt(n(0,.94),n(40,1.02)),{props:[cs],feet:1});let t=d=>z(K(cn,{}),{t:[.1,Ge+.07,.5],r:[4,d,0],tb:d>0?-d:0},{w:[.14,.63+Math.max(0,d)*.002,.34],e:[1,.2,-.5],f:[0,-.1,1]});O("seatcalf",3.6,yt(t(-14),t(34)),{props:[["box",0,[.4,.455,.4,"#37506a"]],["box",.56,[.5,.07,.16]],["line",[[9,0,.07,0],[16,0,.07,0],"#37506a",.05,.1]]],look:[0,.6,.15],d:3.9,feet:1});let e=d=>{let p=(g,_)=>({t:[g,.39999999999999997+.17*Vn(_),.17+.17*xn(_)],r:[g>0?2:-2,8-14*Vn(_),0],tb:0});return{p:[0,1,-.06],b:[0,18,0],c:[0,4,0],h:[0,-12],L:p(.1,-d),R:p(-.1,-d+180),la:{w:[.2,1.1,.44],e:[1,-.6,-.2],f:[0,-.1,1]},ra:{w:[-.2,1.1,.44],e:[-1,-.6,-.2],f:[0,-.1,1]}}};at.bike={cyc:1.1,pose:d=>jn(e(-360*d)),props:[["bike"]],caps:[[0,2]],look:[0,.85,.15],d:4.8,view:"side"};let i=(d,p)=>K(cn,{c:[0,10,0],h:[0,20],R:{a:[.1,.62,.28],r:[70,-20+p,-50],k:[-1,.15,.35],tb:-p*.6},la:{w:[.3,.72,.3],e:[1,-.1,-.3],f:[-.5,-.2,.2]},ra:{w:[.02,.72,.22],e:[-1,-.1,-.3],f:[.4,-.6,0]}});O("plantar",7,de(i(0,0),i(0,-26)),{props:[["chair",0]],look:[0,.72,.2],d:3.2,a:-.8});let s=["box",.49,[.9,.735,.26]],r=(d,p)=>K(cn,{b:[0,24,0],h:[0,14],ra:{w:[-.2,.79,.63],e:[-.2,-1,-.2],f:[0,d,1],u:[0,1,-d]},la:p||{w:[.16,.8,.5],e:[.5,-1,-.2],f:[-.6,0,.6]}}),o=d=>({w:[-.04,.84+d*.08,.62],e:[.5,-1,-.1],f:[-.6,-.2,.5]}),a={look:[-.1,.85,.45],d:2.5,e:.3,a:-1.15};O("eccwrist",5.4,[[0,r(-.9)],[.06,r(-.9,o(-.9))],[.24,r(.7,o(.7))],[.34,r(.7)],[.92,r(-.9)],[1,r(-.9)]],{props:[["chair",0],s,["db",["R"]]],...a,caps:[[0,0],[.07,1],[.34,2]]}),O("wristiso",6,de(r(0,o(.3)),r(.14,o(.3))),{props:[["chair",0],s],...a});let l=(d,p)=>({...Ct,ra:{w:[-.17,1.36,.49],e:[-.3,-1,0],f:[0,d,1],u:[0,1,-d]},la:p}),c={w:[-.01,1.27,.44],e:[.6,-1,0],f:[-.9,.2,.5]};O("forearm",7,de(l(0,{w:[.05,1.2,.4],e:[.6,-1,0]}),l(-2.6,c)),{look:[0,1.25,.25],d:2.7,e:.12,a:-1.1});let h=d=>({...Ct,ra:{w:[-.19,1.14,.25],e:[-.1,-1,-.6],f:[0,0,1],u:[-xn(d),Vn(d),0]},la:Qo});O("pronsup",5,[[0,h(0)],[.1,h(0)],[.24,h(-85)],[.4,h(-165)],[.52,h(-165)],[.72,h(-85)],[.9,h(0)],[1,h(0)]],{props:[["hammer"]],look:[-.08,1.15,.2],d:2.3,e:.2,a:-.7,caps:[[0,0],[.1,1],[.6,2]]});let u=d=>z(Ct,null,{w:[.17,1.22,.34],e:[.3,-1,-.5],f:[.5*Vn(d),.5*xn(d),1],u:[0,1,-.5*xn(d)]});O("wristcircles",2.6,Array.from({length:9},(d,p)=>[p/8,u(p*45),{lin:1}]),{look:[0,1.2,.2],d:2.6,e:.12,view:"front",a:-.6,caps:[[0,0],[.4,1]]})}Ou();var bg=(n,t,e)=>typeof n=="number"?n+(t-n)*e:n.map((i,s)=>i+(t[s]-i)*e),Gu=n=>n*n*(3-2*n),L=(n,t)=>{if(n<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(n<=t[e][0]){let i=t[e-1],s=t[e],r=(n-i[0])/(s[0]-i[0]||1);return bg(i[1],s[1],s[2]?r:Gu(r))}return t[t.length-1][1]},kt=.11,Js=Math.PI/180,ke=(n,t=0,e=0)=>{let i=Math.cos(e*Js),s=Math.sin(e*Js),r=-.059*i-.127*s,o=-.059*s+.127*i,a=Math.cos(t*Js),l=Math.sin(t*Js);return{a:[n[0]-o*l,n[1]-r,n[2]-o*a],yaw:t,pitch:e}},Kt=(n,t)=>{let e=L(n,t);return ke(e.slice(0,3),e[3],e[4])},In=(n,t)=>{let e=L(n,t);return{a:e.slice(0,3),yaw:e[3],pitch:e[4],knee:e[5]||0}},wg=(n,t=0)=>{let e=i=>({a:[-i.a[0],i.a[1],i.a[2]+t],yaw:-i.yaw,pitch:i.pitch,knee:i.knee});return{...n,p:[-n.p[0],n.p[1],n.p[2]+t],yaw:-(n.yaw||0),tilt:-(n.tilt||0),twist:-(n.twist||0),side:-(n.side||0),look:n.look&&[-n.look[0],n.look[1]],L:e(n.R),R:e(n.L),la:n.ra,ra:n.la,ball:n.ball&&[-n.ball[0],n.ball[1],n.ball[2]+t]}},Bi=(n,t=0)=>e=>e<.5?n(e*2):wg(n(e*2-1),t),X=.026,re=.246,je={toetaps:{name:"Fast Toe Taps",cyc:1.15,view:"feet",caps:[[0,"Soft touch with the sole, then swap"]],hits:[[0,"R"],[.5,"L"]],f:n=>{let t=(s,r)=>(s=(s+1)%1,Kt(s,[[0,[r*.04,re,.255,0,2]],[.1,[r*.045,re+.03,.245,0,6]],[.26,[r*.09,.17,.14,r*4,16]],[.4,[r*.115,X,.085,r*6,0]],[.62,[r*.115,X,.085,r*6,0]],[.76,[r*.1,.12,.11,r*4,22]],[.9,[r*.05,re+.045,.23,0,6]],[1,[r*.04,re,.255,0,2]]])),e=Math.cos(n*4*Math.PI),i=Math.cos(n*2*Math.PI);return{p:[.028*i,.9+.018*-e,-.01],lean:13,tilt:-1.5*i,look:[0,24],L:t(n-.5,1),R:t(n,-1),la:[8-26*i,24,58],ra:[8+26*i,24,58],ball:[0,kt,.25]}}},inside:{name:"Inside-Inside Touches",cyc:.95,view:"feet",caps:[[0,"Small touches, inside to inside. Knees soft"]],hits:[[0,"R"],[.5,"L"]],f:n=>{let t=Math.cos(n*2*Math.PI),e=(i,s)=>(i=(i+1)%1,Kt(i,[[0,[s*.212,.05,.13,s*16,0]],[.1,[s*.19,.045,.135,s*14,0]],[.3,[s*.205,X,.12,s*8,0]],[.62,[s*.205,X,.12,s*8,0]],[.8,[s*.262,.085,.11,s*18,6]],[1,[s*.212,.05,.13,s*16,0]]]));return{p:[.045*t,.885+.014*Math.abs(Math.sin(n*2*Math.PI)),0],lean:13,tilt:-2*t,look:[0,25],L:e(n-.5,1),R:e(n,-1),la:[-18*t,30,62],ra:[18*t,30,62],ball:[-.056*t,kt,.135]}}},sole:{name:"Sole Rolls",cyc:2.7,view:"feet",caps:[[0,"Roll the ball across with the sole"],[.36,"Stop it with the inside"],[.5,"Roll it back with the other foot"],[.86,"Stop it with the inside"]],hits:[[.05,"R"],[.33,"L"],[.55,"L"],[.83,"R"]],f:Bi(n=>{let t=L(n,[[0,-.17],[.1,-.17],[.64,.17],[1,.17]]),e=L(n,[[.08,-.04],[.62,.03]]),i=n>.07&&n<.6?ke([t+e,re-Math.max(0,Math.abs(e)-.03)*.4,.235],-4,3):Kt(n,n<=.07?[[0,[-.325,X,.15,-12,0]],[.01,[-.325,X,.15,-12,0]],[.07,[-.215,re,.235,-4,3]]]:[[.6,[.2,re,.235,-4,3]],[.72,[.02,.2,.2,-6,10]],[.9,[-.325,X,.15,-12,0]],[1,[-.325,X,.15,-12,0]]]);return{p:[L(n,[[0,-.05],[.12,.11],[.6,.13],[1,.05]]),.89,-.01],lean:13,tilt:L(n,[[0,0],[.3,-3],[.7,-2],[1,0]]),look:[t*50,25],L:ke([.325,X,.15],12),R:i,la:[L(n,[[0,20],[.5,-20],[1,-20]]),32,50],ra:[L(n,[[0,-20],[.5,22],[1,20]]),32,50],ball:[t,kt,.235]}})},vcut:{name:"V-Cuts",cyc:2.5,view:"front",caps:[[0,"Pull the ball back with the sole"],[.2,"Push it out with the inside"],[.5,"Pull back with the other foot"],[.7,"Push it out"]],hits:[[.02,"R"],[.25,"R"],[.52,"L"],[.75,"L"]],f:Bi(n=>{let t=L(n,[[0,[-.17,.43]],[.06,[-.17,.43]],[.36,[-.07,.17]],[.48,[-.06,.155]],[.84,[.17,.43]],[1,[.17,.43]]]),i=(n<.36?ke([t[0]+.005,re,t[1]+L(n,[[0,.02],[.36,-.03]])],-6,L(n,[[0,10],[.36,0]])):null)||Kt(n,[[.36,[-.065,re,.14,-6,0]],[.43,[-.2,.13,.1,-42,8]],[.49,[-.215,.06,.075,-50,0]],[.64,[-.12,.07,.185,-48,0]],[.76,[-.12,.08,.13,-22,4]],[.87,[-.14,X,.07,-8,0]],[1,[-.14,X,.07,-8,0]]]),s=Kt(n,[[0,[.14,X,.07,8,0]],[.84,[.14,X,.07,8,0]],[.92,[.16,.16,.22,7,18]],[1,[.17,re,.45,6,10]]]);return{p:[L(n,[[0,.03],[.3,.07],[.8,0],[1,-.03]]),L(n,[[0,.885],[.45,.865],[1,.885]]),L(n,[[0,0],[.5,-.02],[1,0]])],lean:14,twist:L(n,[[0,-4],[.45,-10],[.66,10],[1,4]]),look:[t[0]*45,22],L:s,R:i,la:[L(n,[[0,24],[.5,-10],[.7,-26],[1,-10]]),32,45],ra:[L(n,[[0,-10],[.5,18],[1,24]]),32,45],ball:[t[0],kt,t[1]]}})},stepover:{name:"Stepovers",cyc:3,view:"front",adv:2.4,caps:[[0,"Circle the ball, drop the shoulder"],[.26,"Push off and go the other way"],[.5,"Circle with the other foot"],[.76,"Push off and go"]],hits:[[.285,"L"],[.785,"R"]],f:Bi(n=>{let t=L(n,[[0,[-.2,.42],1],[.57,[-.19,.8],1],[.72,[0,1.2],1],[1,[.2,1.62],1]]),e=Kt(n,[[0,[-.34,X,-.03,-6,0]],[.05,[-.34,X,-.03,-6,4]],[.17,[-.06,.2,.5,-4,10]],[.27,[-.2,.27,.86,-8,4]],[.36,[-.46,.16,.8,-16,0]],[.44,[-.56,X,.68,-22,0]],[.64,[-.56,X,.68,-22,8]],[.76,[-.28,.13,.9,-10,30]],[.9,[.07,.08,1.26,0,4]],[.97,[.1,X,1.32,4,0]],[1,[.1,X,1.32,4,0]]]),i=Kt(n,[[0,[-.1,X,.12,-4,0]],[.26,[-.1,X,.12,-4,0]],[.43,[-.1,X+.008,.13,-10,42]],[.5,[-.17,.11,.36,-20,30]],[.57,[-.22,.06,.62,-30,14]],[.68,[-.02,.1,.92,-16,8]],[.82,[.34,X,1.17,6,0]],[1,[.34,X,1.17,6,0]]]);return{p:[L(n,[[0,-.2],[.4,-.34],[.52,-.35],[.76,.02],[1,.2]]),L(n,[[0,.885],[.3,.88],[.47,.83],[.72,.88],[1,.885]]),L(n,[[0,0],[.25,.24],[.47,.5],[.75,.9],[1,1.2]])],lean:L(n,[[0,13],[.45,17],[1,13]]),tilt:L(n,[[0,0],[.42,7],[.62,-5],[1,0]]),side:L(n,[[0,0],[.4,15],[.64,-10],[1,0]]),twist:L(n,[[0,0],[.3,-14],[.6,8],[1,0]]),look:[0,16],L:i,R:e,la:[L(n,[[0,10],[.3,34],[.6,-24],[1,-10]]),36,55],ra:[L(n,[[0,-10],[.3,-30],[.6,28],[1,10]]),36,55],ball:[t[0],kt,t[1]]}},1.2)},feint:{name:"Body Feint",cyc:3,view:"front",adv:2.4,caps:[[0,"Step wide, drop the shoulder"],[.26,"Push off and go the other way"],[.5,"Now fake the other side"],[.76,"Push off and go"]],hits:[[.285,"L"],[.785,"R"]],f:Bi(n=>{let t=L(n,[[0,[-.2,.42],1],[.57,[-.19,.8],1],[.72,[0,1.2],1],[1,[.2,1.62],1]]),e=Kt(n,[[0,[-.34,X,-.03,-6,0]],[.05,[-.34,X,-.03,-6,4]],[.17,[-.42,.13,.2,-10,10]],[.28,[-.55,.1,.52,-18,2]],[.36,[-.58,X,.64,-22,0]],[.44,[-.58,X,.64,-22,0]],[.64,[-.56,X,.68,-22,8]],[.76,[-.28,.13,.9,-10,30]],[.9,[.07,.08,1.26,0,4]],[.97,[.1,X,1.32,4,0]],[1,[.1,X,1.32,4,0]]]),i=Kt(n,[[0,[-.1,X,.12,-4,0]],[.26,[-.1,X,.12,-4,0]],[.43,[-.1,X+.008,.13,-10,42]],[.5,[-.17,.11,.36,-20,30]],[.57,[-.22,.06,.62,-30,14]],[.68,[-.02,.1,.92,-16,8]],[.82,[.34,X,1.17,6,0]],[1,[.34,X,1.17,6,0]]]);return{p:[L(n,[[0,-.2],[.4,-.34],[.52,-.35],[.76,.02],[1,.2]]),L(n,[[0,.885],[.3,.88],[.47,.83],[.72,.88],[1,.885]]),L(n,[[0,0],[.25,.24],[.47,.5],[.75,.9],[1,1.2]])],lean:L(n,[[0,13],[.45,17],[1,13]]),tilt:L(n,[[0,0],[.42,7],[.62,-5],[1,0]]),side:L(n,[[0,0],[.4,20],[.64,-10],[1,0]]),twist:L(n,[[0,0],[.3,-14],[.6,8],[1,0]]),look:[0,16],L:i,R:e,la:[L(n,[[0,10],[.3,34],[.6,-24],[1,-10]]),36,55],ra:[L(n,[[0,-10],[.3,-30],[.6,28],[1,10]]),36,55],ball:[t[0],kt,t[1]]}},1.2)},pass:{name:"Wall Pass (inside of the foot)",cyc:2.6,view:"side",wall:3.3,caps:[[0,"Cushion the ball"],[.16,"Standing foot next to the ball"],[.44,"Ankle locked, hit the middle"],[.58,"Follow through to the target"],[.8,"Get ready for the return"]],hits:[[0,"R"],[.5,"R"]],f:n=>{let t=L(n,[[0,.32],[.07,.25],[.3,.4],[.5,.4],[.73,3.19,1],[1,.32,1]]);return{p:[L(n,[[0,.05],[.5,.06],[1,.05]]),L(n,[[0,.89],[.46,.875],[.56,.9],[1,.89]]),L(n,[[0,0],[.22,0],[.42,.19],[.56,.29],[.68,.24],[.86,0],[1,0]])],lean:L(n,[[0,8],[.4,10],[.56,6],[1,8]]),twist:L(n,[[0,0],[.38,-20],[.58,14],[.8,0],[1,0]]),look:[0,L(n,[[0,26],[.5,26],[.66,4],[.9,16],[1,26]])],L:In(n,[[0,[.12,.085,.02,4,0,4]],[.28,[.12,.085,.02,4,0,4]],[.34,[.125,.17,.16,2,14,4]],[.41,[.125,.085,.355,0,0,4]],[.68,[.125,.085,.355,0,0,4]],[.75,[.12,.14,.18,2,10,4]],[.83,[.12,.085,.02,4,0,4]],[1,[.12,.085,.02,4,0,4]]]),R:In(n,[[0,[-.06,.105,.15,-80,0,38]],[.07,[-.06,.105,.08,-80,0,38]],[.2,[-.13,.085,.01,-16,0,6]],[.28,[-.13,.085,.01,-16,6,6]],[.4,[-.13,.33,-.24,-48,34,18]],[.5,[-.055,.105,.235,-84,0,40]],[.6,[-.03,.2,.62,-76,-6,34]],[.72,[-.1,.16,.34,-30,4,14]],[.83,[-.13,.085,0,-14,0,6]],[.9,[-.13,.085,0,-14,0,6]],[1,[-.06,.105,.15,-80,0,38]]]),la:[L(n,[[0,5],[.4,38],[.58,-26],[.85,5],[1,5]]),L(n,[[0,22],[.42,48],[.7,26],[1,22]]),30],ra:[L(n,[[0,5],[.4,-34],[.58,30],[.85,5],[1,5]]),26,34],ball:[-.1,kt,t]}}},onetouch:{name:"One-Touch Passing",cyc:1.7,view:"side",wall:3.3,caps:[[0,"Small steps while the ball comes"],[.36,"One touch: inside of the foot, ankle locked"],[.55,"Back on your toes straight away"]],hits:[[.42,"R"]],f:n=>{let t=n<.42?L(n,[[0,2.02],[.42,.4,1]]):L(n,[[.42,.4],[.73,3.19,1],[1,2.02,1]]);return{p:[.055,L(n,[[0,.885],[.14,.9],[.28,.88],[.42,.885],[.7,.9],[1,.885]]),L(n,[[0,.02],[.3,.17],[.44,.27],[.56,.22],[.8,.02],[1,.02]])],lean:L(n,[[0,11],[.42,8],[1,11]]),twist:L(n,[[0,0],[.28,-16],[.5,12],[.75,0],[1,0]]),look:[0,L(n,[[0,10],[.36,27],[.6,6],[1,10]])],L:In(n,[[0,[.13,.085,.03,4,0,6]],[.14,[.13,.085,.03,4,0,6]],[.22,[.13,.17,.2,2,14,6]],[.31,[.125,.085,.355,0,0,4]],[.58,[.125,.085,.355,0,0,4]],[.68,[.13,.15,.18,2,10,6]],[.8,[.13,.085,.03,4,0,6]],[1,[.13,.085,.03,4,0,6]]]),R:In(n,[[0,[-.14,.085,-.02,-12,0,8]],[.18,[-.14,.085,-.02,-14,8,8]],[.31,[-.13,.26,-.16,-50,26,20]],[.42,[-.055,.105,.235,-84,0,40]],[.52,[-.03,.19,.56,-76,-6,34]],[.66,[-.11,.14,.24,-26,4,12]],[.78,[-.14,.085,-.02,-12,0,8]],[1,[-.14,.085,-.02,-12,0,8]]]),la:[L(n,[[0,0],[.31,34],[.5,-24],[.8,0],[1,0]]),L(n,[[0,28],[.34,46],[.7,28],[1,28]]),42],ra:[L(n,[[0,0],[.31,-30],[.5,26],[.8,0],[1,0]]),30,42],ball:[-.1,kt,t]}}},air:{name:"First Touch Out of the Air",cyc:2.5,view:"side",caps:[[0,"Move early, eyes on the ball"],[.2,"Lift the foot to meet it"],[.34,"Give way with the foot: take the speed off"],[.55,"Ball down and ready to play"]],hits:[[.34,"R"]],f:n=>{let t,e;if(n<.34){let s=n/.34;t=2.7-(2.7-.5)*s*s,e=1.25-.83*s}else if(n<.52){let s=(n-.34)/.18;t=.5-.35*Gu(s),e=.42-.02*s}else n<.57?(t=.15-.04*(n-.52)/.05,e=.4):(t=kt,e=L(n,[[.57,.4],[.75,.46],[1,.46]]));let i=t-.11-.03;return{p:[L(n,[[0,0],[.24,.07],[.56,.07],[.7,0],[1,0]]),L(n,[[0,.9],[.3,.885],[.5,.86],[.7,.89],[1,.9]]),0],lean:L(n,[[0,4],[.33,0],[.52,10],[1,4]]),look:[0,L(n,[[0,-22],[.18,-8],[.34,24],[.7,26],[1,-22]])],L:ke([.11,X,.07],8),R:n<.34?In(n,[[0,[-.11,.085,-.03,-8,0,4]],[.14,[-.11,.085,-.03,-8,4,4]],[.34,[-.1,.395,.3,-4,8,4]]]):n<.52?{a:[-.1,Math.max(.085,i+.035),L(n,[[.34,.3],[.52,.28]])],yaw:-4,pitch:8,knee:4}:In(n,[[.52,[-.1,.085,.27,-4,4,4]],[.6,[-.11,.1,.16,-6,4,4]],[.72,[-.11,.085,-.03,-8,0,4]],[1,[-.11,.085,-.03,-8,0,4]]]),la:[L(n,[[0,8],[.33,-14],[.6,6],[1,8]]),L(n,[[0,28],[.33,54],[.6,32],[1,28]]),30],ra:[L(n,[[0,8],[.33,-18],[.6,6],[1,8]]),L(n,[[0,28],[.33,50],[.6,32],[1,28]]),30],ball:[-.1,Math.max(kt,t),e],fade:n>.94?(1-n)/.06:n<.05?n/.05:1}}},thigh:{name:"Thigh Control",cyc:2.7,view:"side",caps:[[0,"Watch the ball drop"],[.28,"Lift the thigh, then give way"],[.44,"Let it fall in front of you"],[.68,"Sole on the ball: ready to play"]],hits:[[.34,"Rt"],[.72,"R"]],f:n=>{let t=(s,r,o,a)=>s+(r-s)*o+a*4*o*(1-o),e,i;if(n<.34){let s=n/.34;e=2.7-(2.7-1.03)*s*s,i=1.15-.83*s}else if(n<.39)e=1.03-.05*((n-.34)/.05),i=.32+.01*((n-.34)/.05);else if(n<.66){let s=(n-.39)/.27;e=.98+.95*s-1.82*s*s,i=.33+.1*s}else e=kt,i=.43;return{p:[L(n,[[0,0],[.25,.06],[.45,.06],[.62,0],[1,0]]),L(n,[[0,.9],[.3,.89],[.38,.885],[1,.9]]),0],lean:L(n,[[0,4],[.33,-5],[.5,7],[.75,11],[1,4]]),look:[0,L(n,[[0,-22],[.18,-10],[.34,22],[.7,28],[1,-22]])],L:ke([.11,X,.1],8),R:In(n,[[0,[-.11,.085,-.03,-8,0,4]],[.17,[-.11,.085,-.03,-8,4,4]],[.33,[-.1,.58,.27,-4,24,4]],[.4,[-.1,.52,.24,-4,24,4]],[.54,[-.11,.14,.08,-6,8,4]],[.64,[-.1,.34,.12,-4,0,4]],[.73,[-.09,.305,.305,-2,2,4]],[.88,[-.09,.305,.305,-2,2,4]],[1,[-.11,.085,-.03,-8,0,4]]]),la:[L(n,[[0,10],[.33,-16],[.6,6],[1,10]]),L(n,[[0,30],[.33,58],[.6,34],[1,30]]),30],ra:[L(n,[[0,10],[.33,-22],[.6,6],[1,10]]),L(n,[[0,30],[.33,54],[.6,34],[1,30]]),30],ball:[-.1,Math.max(kt,e),i],fade:n>.94?(1-n)/.06:n<.05?n/.05:1}}}};function Ic(n){let t=n==="cruyff"?.1:-.12,e=[.5,t-.1],i=n==="cruyff"?.46:.24,s=n==="drag"?.44:.48,r=o=>n==="lturn"?L(o,[[0,[-.1,.45]],[.16,[-.1,.45]],[.36,[-.13,t+.1]],[s,[-.13,t+.07]],[.58,[.22,t],1],[.74,[.66,t],1],[1,[.95,t]]]):n==="drag"?L(o,[[0,[-.1,.45]],[.16,[-.1,.45]],[.34,[-.13,.06]],[s,[0,t],1],[.58,[.3,t],1],[.74,[.68,t],1],[1,[.95,t]]]):L(o,[[0,[-.1,.45]],[.4,[-.1,.45]],[.5,[-.06,.22],1],[.6,[.2,t+.02],1],[.76,[.66,t],1],[1,[.95,t]]]);return o=>{let a=r(o),l,c=[[.62,[-.13,X,t+.02,48,0]],[.74,[-.13,X,t+.02,58,26]],[.84,[.16,.15,t+.03,74,24]],[.95,[.5,X,e[1]+.13,82,0]],[1,[.5,X,e[1]+.13,82,0]]],h=[[0,[-.13,X,0,-8,0]],[.05,[-.13,X,0,-8,6]],[.11,[-.12,.3,.24,-6,14]],[.16,[-.1,re,.47,-4,8]]];n==="lturn"?l=o<.16?Kt(o,h):o<.36?ke([a[0],re,a[1]+L(o,[[.16,.02],[.36,-.03]])],-4,L(o,[[.16,8],[.36,0]])):Kt(o,[[.36,[-.13,re,t+.07,-4,0]],[.42,[-.3,.14,t+.06,-14,4]],[s,[-.285,.05,t+.07,-8,0]],[.55,[-.12,.06,t+.03,6,0]],...c]):n==="drag"?l=o<.16?Kt(o,h):o<s?ke([a[0]-.01,re,a[1]+L(o,[[.16,.02],[.34,-.01],[s,0]])],L(o,[[.16,-4],[s,14]]),L(o,[[.16,8],[.34,0]])):Kt(o,[[s,[-.01,re,t,14,0]],[.53,[-.08,.22,t-.04,26,0]],...c]):l=Kt(o,[[0,[-.13,X,0,-8,0]],[.1,[-.13,X,0,-8,16]],[.22,[-.17,.34,-.34,-14,44]],[.31,[-.28,.22,.4,0,12]],[.36,[-.24,.17,.62,30,8]],[.4,[-.1,.09,.64,64,4]],[.5,[-.04,.07,.4,74,0]],[.57,[-.06,.08,.2,66,0]],...c]);let u=Kt(o,[[0,[.13,X,0,8,0]],[.03,[.13,X,0,8,8]],[.08,[.14,.1,i*.6,8,12]],[.14,[.15,X,i,8,0]],[.56,[.15,X,i,10,0]],[.63,[.17,X+.01,i,40,22]],[.7,[.33,.13,(i+e[1]-.13)/2+.05,76,18]],[.79,[.5,X,e[1]-.13,98,0]],[1,[.5,X,e[1]-.13,98,0]]]);return{p:[L(o,[[0,0],[.16,.07],[.45,.07],[.6,.04],[.74,.24],[.9,.46],[1,.5]]),L(o,[[0,.885],[.3,.87],[.55,.845],[.8,.865],[1,.885]]),L(o,[[0,0],[.16,i*.55],[.45,i*.5],[.6,(i+t)*.5],[.84,e[1]+.02],[1,e[1]]])],yaw:L(o,[[0,0],[.44,0],[.84,86],[1,90]]),lean:L(o,[[0,10],[.3,12],[.6,15],[1,10]]),twist:L(o,[[0,0],[.22,n==="cruyff"?-20:-4],[.44,8],[.66,16],[1,0]]),look:[L(o,[[0,-6],[.5,8],[.64,20],[1,-6]]),22],L:u,R:l,la:[L(o,[[0,0],[.25,n==="cruyff"?34:14],[.5,-16],[.8,20],[1,0]]),L(o,[[0,30],[.25,46],[.7,34],[1,30]]),45],ra:[L(o,[[0,0],[.25,-24],[.5,20],[.8,-20],[1,0]]),34,45],ball:[a[0],kt,a[1]]}}}var Pc={view:"front",next:{deg:90,to:[.5,0],reps:4}};Object.assign(je,{lturn:{name:"L-Turn",cyc:2.5,...Pc,next:{deg:90,to:[.5,-.22],reps:4},caps:[[0,"Pull the ball back with the sole"],[.36,"Inside pushes it behind the standing leg"],[.6,"Turn and take it with the other foot"]],hits:[[.17,"R"],[.48,"R"]],f:Ic("lturn")},drag:{name:"Drag Behind",cyc:2.4,...Pc,next:{deg:90,to:[.5,-.22],reps:4},caps:[[0,"Sole on the outside half of the ball"],[.2,"Roll it behind the standing leg in one move"],[.56,"Turn and take it with the other foot"]],hits:[[.17,"R"]],f:Ic("drag")},cruyff:{name:"Cruyff Turn",cyc:2.4,...Pc,next:{deg:90,to:[.5,0],reps:4},caps:[[0,"Shape to kick: big backswing"],[.3,"Inside of the foot, round the front of the ball"],[.46,"Drag it behind the standing leg"],[.62,"Turn and go"]],hits:[[.41,"R"]],f:Ic("cruyff")},outside:{name:"Outside-Outside Touches",cyc:1.9,view:"feet",caps:[[0,"Toe down, push with the outside"],[.25,"Hop across to the other side"],[.5,"Push it back with the other outside"],[.75,"Hop across"]],hits:[[.02,"R"],[.52,"L"]],f:Bi(n=>{let t=L(n,[[0,.17],[.1,.075,1],[.25,-.06,1],[.5,-.145,1],[1,-.17]]);return{p:[L(n,[[0,.45],[.18,.36],[.6,-.4],[1,-.45]]),L(n,[[0,.87],[.25,.885],[.42,.91],[.62,.865],[1,.87]]),.02],lean:13,side:L(n,[[0,5],[.5,0],[1,-5]]),tilt:L(n,[[0,3],[.3,-4],[1,-3]]),look:[L(n,[[0,-22],[.5,0],[1,22]]),24],R:Kt(n,[[0,[.33,.06,.27,16,16]],[.1,[.22,.06,.27,16,16]],[.2,[.06,.1,.16,6,8]],[.36,[-.3,.13,.04,-4,6]],[.52,[-.6,X,.03,-10,0]],[1,[-.6,X,.03,-10,0]]]),L:Kt(n,[[0,[.6,X,.03,10,0]],[.2,[.6,X,.03,10,4]],[.3,[.56,X+.02,.03,8,28]],[.46,[.2,.14,-.06,4,14]],[.66,[-.25,.11,0,0,8]],[.78,[-.36,.09,.04,-6,8]],[.9,[-.385,.08,.24,-14,14]],[1,[-.33,.06,.27,-16,16]]]),la:[L(n,[[0,-10],[1,10]]),38,50],ra:[L(n,[[0,10],[1,-10]]),38,50],ball:[t,kt,.27]}})},inout:{name:"Inside-Outside Touches",cyc:1.35,view:"feet",caps:[[0,"Inside pushes the ball across"],[.45,"Outside brings it back"]],hits:[[0,"R"],[.5,"R"]],f:n=>{let t=Math.cos(n*2*Math.PI),e=-.12-.1*t;return{p:[.07,.885+.008*Math.cos(n*4*Math.PI),-.01],lean:13,tilt:1.5*t,look:[-8,25],L:ke([.17,X,-.03],8),R:Kt(n,[[0,[-.375,.05,.29,-10,0]],[.09,[-.33,.05,.3,-8,0]],[.2,[-.33,.13,.16,-8,8]],[.34,[-.05,.17,.1,6,12]],[.44,[.11,.1,.17,14,16]],[.5,[.125,.06,.28,16,16]],[.58,[.115,.06,.29,16,16]],[.7,[.04,.13,.16,8,12]],[.84,[-.26,.17,.1,-6,8]],[.93,[-.38,.09,.18,-10,2]],[1,[-.375,.05,.29,-10,0]]]),la:[14*t,40,55],ra:[-14*t,36,55],ball:[e,kt,.3]}}},pullpush:{name:"Pull & Push",cyc:2.5,view:"side",caps:[[0,"Pull the ball back with the sole"],[.24,"Push it forward with the laces"],[.42,"Swap feet"],[.5,"Pull back with the other foot"],[.74,"Push it forward with the laces"],[.92,"Swap feet"]],hits:[[.02,"R"],[.27,"R"],[.52,"L"],[.77,"L"]],f:Bi(n=>{let t=L(n,[[0,[-.07,.44]],[.06,[-.07,.44]],[.36,[-.06,.22]],[.54,[-.05,.21]],[.84,[.07,.44]],[1,[.07,.44]]]),e=n<.36?ke([t[0],re,t[1]+L(n,[[0,.02],[.36,-.03]])],-4,L(n,[[0,8],[.36,0]])):Kt(n,[[.36,[-.06,re,.19,-4,0]],[.43,[-.1,.27,.07,-4,14]],[.5,[-.07,.1,-.02,-2,34]],[.55,[-.05,.075,.03,0,32]],[.7,[.02,.09,.18,2,26]],[.79,[-.08,.11,.1,-4,10]],[.87,[-.13,X,0,-8,0]],[1,[-.13,X,0,-8,0]]]);return{p:[L(n,[[0,.04],[.3,.07],[.75,.05],[1,-.04]]),L(n,[[0,.885],[.45,.87],[1,.885]]),-.01],lean:12,twist:L(n,[[0,-4],[.45,-8],[.65,6],[1,4]]),look:[0,24],L:Kt(n,[[0,[.13,X,0,8,0]],[.86,[.13,X,0,8,0]],[.93,[.11,.25,.2,6,16]],[1,[.07,re,.46,4,8]]]),R:e,la:[L(n,[[0,20],[.5,-16],[.7,18],[1,-10]]),30,48],ra:[L(n,[[0,-10],[.5,18],[.7,-18],[1,20]]),30,48],ball:[t[0],kt,t[1]]}})},croqueta:{name:"La Croqueta",cyc:2.1,view:"front",adv:1.5,caps:[[0,"Inside of the right foot pushes it across"],[.12,"Left inside takes it away at once"],[.5,"Now the other way: left to right"],[.62,"Right inside takes it away"]],hits:[[0,"R"],[.14,"L"],[.5,"L"],[.64,"R"]],f:Bi(n=>{let t=L(n,[[0,[-.2,.35]],[.28,[.15,.42],1],[.6,[.19,.85],1],[1,[.2,1.1]]]);return{p:[L(n,[[0,-.07],[.24,.1],[.5,.1],[1,.07]]),L(n,[[0,.87],[.26,.85],[.6,.875],[1,.87]]),L(n,[[0,0],[.28,.16],[.6,.48],[1,.75]])],lean:14,side:L(n,[[0,4],[.22,-9],[.6,0],[1,-4]]),tilt:L(n,[[0,0],[.25,4],[1,0]]),look:[0,20],R:Kt(n,[[0,[-.36,.05,.33,-10,0]],[.1,[-.25,.05,.36,-6,0]],[.18,[-.13,X,.36,-4,0]],[.5,[-.13,X,.36,-4,2]],[.6,[-.14,X+.02,.38,-4,30]],[.72,[-.18,.14,.6,-6,14]],[.84,[-.2,X,.85,-8,0]],[1,[-.2,X,.85,-8,0]]]),L:Kt(n,[[0,[.2,X,.1,8,0]],[.06,[.2,X,.1,8,8]],[.16,[.32,.1,.2,10,8]],[.28,[.31,.05,.4,12,0]],[.4,[.33,.06,.56,8,0]],[.5,[.27,X,.68,8,0]],[.76,[.27,X,.68,8,4]],[.83,[.3,.05,.72,8,20]],[.92,[.38,.11,.98,10,6]],[1,[.36,.05,1.08,10,0]]]),la:[L(n,[[0,16],[.28,-14],[.7,18],[1,-10]]),40,55],ra:[L(n,[[0,-10],[.28,18],[.7,-18],[1,16]]),40,55],ball:[t[0],kt,t[1]]}},.75)},rollcut:{name:"Roll & Cut",cyc:2.2,view:"feet",caps:[[0,"Roll the ball across with the sole"],[.4,"Plant beside it"],[.54,"Inside of the other foot cuts it back"]],hits:[[.02,"R"],[.58,"L"]],f:n=>{let t=L(n,[[0,-.17],[.04,-.17],[.4,.15],[.58,.17],[.9,-.17],[1,-.17]]),e=L(n,[[.04,-.04],[.4,.03]]),i=n>=.03&&n<.38?ke([t+e,re-Math.max(0,Math.abs(e)-.03)*.4,.235],-4,3):Kt(n,n<.03?[[0,[-.21,re,.235,-4,3]],[.03,[-.21,re,.235,-4,3]]]:[[.38,[.17,re,.235,-4,3]],[.44,[.06,.24,.16,-6,10]],[.54,[-.24,X,0,-10,0]],[.84,[-.24,X,0,-10,2]],[.92,[-.25,.24,.14,-8,10]],[1,[-.21,re,.235,-4,3]]]);return{p:[L(n,[[0,.1],[.35,.15],[.56,-.03],[.8,-.02],[1,.1]]),L(n,[[0,.885],[.5,.865],[1,.885]]),-.01],lean:13,twist:L(n,[[0,0],[.5,8],[.68,-10],[1,0]]),look:[t*50,25],R:i,L:Kt(n,[[0,[.32,X,.05,12,0]],[.44,[.32,X,.05,12,0]],[.52,[.38,.11,.16,14,6]],[.58,[.335,.05,.24,12,0]],[.68,[.245,.06,.24,8,0]],[.78,[.28,.09,.1,10,6]],[.86,[.32,X,.05,12,0]],[1,[.32,X,.05,12,0]]]),la:[L(n,[[0,16],[.5,24],[.68,-18],[1,16]]),36,50],ra:[L(n,[[0,-16],[.5,-20],[.68,20],[1,-16]]),36,50],ball:[t,kt,.235]}}},thighjug:{name:"Thigh Juggling",cyc:1.08,view:"front",caps:[[0,"Thigh flat, ball just above the waist"],[.5,"Left, right. Soft and even"]],hits:[[0,"R"],[.5,"L"]],f:n=>{let t=n%.5*2,e=n<.5?-1:1,i=.54,s=(r,o)=>(r=(r+1)%1,In(r,[[0,[o*.1,.56,.26,o*4,24,o*4]],[.1,[o*.1,.52,.24,o*4,24,o*4]],[.34,[o*.12,.1,-.02,o*8,4,o*4]],[.4,[o*.12,.085,-.02,o*8,0,o*4]],[.68,[o*.12,.085,-.02,o*8,0,o*4]],[.76,[o*.12,.13,-.02,o*8,14,o*4]],[1,[o*.1,.56,.26,o*4,24,o*4]]]));return{p:[.05*Math.cos(n*2*Math.PI),.9+.008*Math.cos(n*4*Math.PI),0],lean:-2,tilt:-2*Math.cos(n*2*Math.PI),look:[0,14],L:s(n-.5,1),R:s(n,-1),la:[-8,46,40],ra:[-8,46,40],ball:[e*.1*(1-2*t),1.03+4.905*i*i*t*(1-t),.32]}}},knees:{name:"High Knees",cyc:.64,view:"side",caps:[[0,"Knees to hip height, quick feet, tall chest"]],hits:[],f:n=>{let t=(i,s)=>(i=(i+1)%1,In(i,[[0,[s*.1,.5,.26,0,8,0]],[.14,[s*.1,.42,.24,0,8,0]],[.36,[s*.11,.12,.02,s*4,16,0]],[.42,[s*.11,.1,0,s*4,8,0]],[.58,[s*.11,.1,-.02,s*4,10,0]],[.68,[s*.11,.16,-.06,s*4,40,0]],[.84,[s*.1,.36,.04,0,36,0]],[1,[s*.1,.5,.26,0,8,0]]])),e=Math.cos(n*2*Math.PI);return{p:[0,.915+.02*Math.cos(n*4*Math.PI+.4),0],lean:4,twist:5*e,look:[0,2],L:t(n-.5,1),R:t(n,-1),la:[44*e,10,88],ra:[-44*e,10,88],ball:null}}},gate:{name:"Open & Close the Gate",cyc:4.4,view:"front",caps:[[0,"Knee up to hip height"],[.13,"Open: turn the hip out"],[.27,"Close: bring it back across"],[.5,"Other leg: knee up"],[.63,"Open: turn the hip out"],[.77,"Close: bring it back across"]],hits:[],f:Bi(n=>({p:[L(n,[[0,0],[.14,.08],[.84,.08],[1,0]]),.9,0],lean:2,tilt:L(n,[[0,0],[.2,2],[.8,2],[1,0]]),look:[0,4],L:ke([.11,X,.07],8),R:In(n,[[0,[-.11,.085,-.05,-8,0,0]],[.06,[-.11,.1,-.06,-8,14,0]],[.24,[-.1,.52,.33,-4,14,0]],[.3,[-.1,.52,.33,-4,14,0]],[.5,[-.5,.52,.02,-80,14,-38]],[.58,[-.5,.52,.02,-80,14,-38]],[.76,[-.06,.52,.33,4,14,0]],[.95,[-.11,.1,-.04,-8,6,0]],[1,[-.11,.085,-.05,-8,0,0]]]),la:[0,58,20],ra:[0,58,20],ball:null}))},receive:{name:"Receive Across the Body",cyc:2.9,view:"front",caps:[[0,"Look over your shoulder first"],[.2,"Body open, let it run across you"],[.4,"Back foot takes it forward"],[.62,"Head up, ready to play"]],hits:[[.42,"R"]],f:n=>{let t=n<.42?L(n,[[0,[2.6,.42]],[.42,[-.1,.3],1]]):L(n,[[.42,[-.1,.3]],[.72,[-.02,1.05],1],[1,[0,1.5],1]]);return{p:[L(n,[[0,0],[.3,.09],[.5,.08],[.7,0],[1,0]]),L(n,[[0,.89],[.3,.87],[.42,.86],[.7,.885],[1,.89]]),L(n,[[0,0],[.42,.03],[.6,.1],[.84,0],[1,0]])],yaw:L(n,[[0,28],[.36,28],[.56,0],[.86,0],[1,28]]),lean:9,twist:L(n,[[0,0],[.1,-14],[.24,6],[.42,-6],[.55,6],[1,0]]),look:[L(n,[[0,30],[.07,-52],[.14,-52],[.25,34],[.42,-22],[.56,0],[.85,0],[1,30]]),L(n,[[0,10],[.14,2],[.3,18],[.42,26],[.7,10],[1,10]])],L:Kt(n,[[0,[.17,X,.1,40,0]],[.46,[.17,X,.1,40,0]],[.54,[.16,X+.02,.1,16,12]],[.6,[.15,X,.1,6,0]],[.86,[.15,X,.1,6,0]],[.92,[.16,.07,.1,20,6]],[1,[.17,X,.1,40,0]]]),R:Kt(n,[[0,[-.16,X,.04,-6,0]],[.22,[-.16,X,.04,-6,4]],[.34,[-.27,.11,.26,-8,0]],[.42,[-.255,.055,.3,-10,0]],[.52,[-.2,.07,.46,-10,0]],[.62,[-.17,.1,.28,-8,6]],[.72,[-.16,X,.04,-6,0]],[1,[-.16,X,.04,-6,0]]]),la:[L(n,[[0,0],[.42,-10],[.55,16],[1,0]]),40,40],ra:[L(n,[[0,0],[.42,14],[.55,-14],[1,0]]),42,40],ball:[t[0],kt,t[1]],fade:n>.94?(1-n)/.06:n<.05?n/.05:1}}}});je.spin={name:"360\xB0 Turn",cyc:2.3,view:"front",adv:1.4,caps:[[0,"Sole on the ball, drag it back"],[.28,"Spin your body round the ball"],[.5,"Other sole takes it on"],[.72,"Push it forward and go"]],hits:[[.12,"R"],[.5,"L"],[.94,"R"]],f:n=>{let t=L(n,[[0,[-.05,.42]],[.12,[-.05,.46]],[.3,[-.02,.34]],[.48,[.03,.52]],[.68,[.05,.92],1],[1,[-.05,1.82],1]]),e=n>=.12&&n<.3?ke([t[0],re,t[1]+L(n,[[.12,.02],[.3,-.02]])],L(n,[[.12,-4],[.3,50]]),L(n,[[.12,8],[.3,0]])):Kt(n,n<.12?[[0,[-.13,X,-.12,-6,20]],[.06,[-.1,.3,.2,-4,16]],[.12,[-.05,re,.48,-4,8]]]:[[.3,[-.02,re,.32,50,0]],[.37,[.2,.24,.42,110,10]],[.44,[.38,X,.52,158,0]],[.66,[.38,X,.52,215,10]],[.75,[.12,.17,.72,300,16]],[.84,[-.14,X,1.1,352,0]],[.94,[-.13,.05,1.24,354,24]],[1,[-.13,X,1.28,354,20]]]),i=n>=.5&&n<.68?ke([t[0],re,t[1]+L(n,[[.5,0],[.68,0]])],L(n,[[.5,206],[.68,290]]),2):Kt(n,n<.5?[[0,[.13,X,.1,6,0]],[.04,[.13,X+.02,.1,6,14]],[.1,[.24,X,.34,8,0]],[.33,[.26,X,.34,62,12]],[.41,[.2,.24,.42,140,14]],[.5,[.03,re,.55,206,2]]]:[[.68,[.05,re,.92,290,2]],[.76,[.14,.16,1.02,335,8]],[.84,[.15,X,1.06,364,0]],[.9,[.15,X+.02,1.08,364,20]],[.96,[.14,.09,1.35,366,10]],[1,[.13,X,1.5,366,0]]]);return{p:[L(n,[[0,0],[.15,.09],[.46,.25],[.66,.24],[.84,.02],[1,0]]),L(n,[[0,.885],[.25,.86],[.5,.87],[.8,.86],[1,.885]]),L(n,[[0,0],[.15,.18],[.46,.46],[.66,.68],[.84,1.08],[1,1.4]])],yaw:L(n,[[0,0],[.16,4],[.48,180],[.68,270],[.84,356],[1,360]]),lean:11,twist:L(n,[[0,0],[.2,18],[.6,14],[.86,0],[1,0]]),look:[L(n,[[0,0],[.3,24],[.6,24],[.85,0],[1,0]]),16],L:i,R:e,la:[L(n,[[0,10],[.5,-14],[1,10]]),44,55],ra:[L(n,[[0,-10],[.5,-14],[1,-10]]),44,55],ball:[t[0],kt,t[1]]}}};je.shield={name:"Control Under Pressure",cyc:3,view:"front",dummy:[.78,-.1],caps:[[0,"Low and side-on, arm out"],[.3,"Roll the ball away from pressure"],[.62,"Keep it on the far foot"]],hits:[[.06,"R"],[.56,"R"]],f:n=>{let t=L(n,[[0,[-.2,.3]],[.1,[-.2,.3]],[.45,[-.46,.24]],[.6,[-.46,.24]],[.95,[-.2,.3]],[1,[-.2,.3]]]);return{p:[L(n,[[0,0],[.1,0],[.45,-.14],[.6,-.14],[.95,0],[1,0]])+.02,.82+.01*Math.cos(n*4*Math.PI),0],yaw:-24,lean:16,side:L(n,[[0,-7],[.45,-10],[1,-7]]),look:[L(n,[[0,30],[.12,30],[.3,-16],[.5,-16],[.66,36],[.86,36],[1,30]]),14],L:Kt(n,[[0,[.24,X,-.08,-4,0]],[.24,[.24,X,-.08,-4,6]],[.33,[.16,.07,-.08,-6,8]],[.42,[.1,X,-.08,-8,0]],[.72,[.1,X,-.08,-8,4]],[.82,[.18,.07,-.08,-6,6]],[.9,[.24,X,-.08,-4,0]],[1,[.24,X,-.08,-4,0]]]),R:ke([t[0]+.005,re,t[1]],-26,4),la:[L(n,[[0,-4],[.5,8],[1,-4]]),74,24],ra:[-6,48,40],ball:[t[0],kt,t[1]]}}};je.tackle={name:"Block Tackle",cyc:2.6,view:"side",dummy:[-.06,1.5],caps:[[0,"Stay low, wait for the heavy touch"],[.28,"Step in beside the ball"],[.42,"Inside of the foot, ankle locked"],[.54,"Body weight through the ball"],[.7,"Win it and take it away"]],hits:[[.47,"R"]],f:n=>{let t=L(n,[[0,[-.06,1.2]],[.1,[-.06,1.2]],[.34,[-.06,.86],1],[.47,[-.06,.84]],[.56,[-.08,.88]],[.8,[.34,1.02]],[1,[.42,1.04]]]);return{p:[L(n,[[0,0],[.3,.05],[.48,.05],[.62,.04],[1,.1]]),L(n,[[0,.83],[.25,.84],[.48,.79],[.64,.82],[1,.86]]),L(n,[[0,-.05],[.2,.02],[.48,.52],[.6,.62],[.8,.64],[1,.64]])],lean:L(n,[[0,18],[.35,14],[.5,20],[.7,14],[1,10]]),twist:L(n,[[0,0],[.34,-16],[.5,10],[1,0]]),look:[L(n,[[0,0],[.6,0],[.85,24],[1,24]]),22],L:In(n,[[0,[.15,.085,-.02,8,0,4]],[.2,[.15,.085,-.02,8,8,4]],[.28,[.16,.17,.32,6,12,4]],[.36,[.17,.085,.6,4,0,4]],[1,[.17,.085,.6,4,0,4]]]),R:In(n,[[0,[-.15,.085,-.06,-10,0,6]],[.3,[-.15,.085,-.06,-14,10,8]],[.39,[-.14,.17,.3,-54,10,24]],[.47,[-.05,.105,.675,-82,0,40]],[.56,[-.06,.105,.71,-82,0,40]],[.66,[-.12,.13,.68,-40,4,14]],[.76,[-.13,.085,.6,-10,0,6]],[1,[-.13,.085,.6,-10,0,6]]]),la:[L(n,[[0,10],[.36,34],[.5,-20],[1,8]]),L(n,[[0,44],[.5,50],[1,36]]),50],ra:[L(n,[[0,-10],[.36,-30],[.5,24],[1,-8]]),L(n,[[0,44],[.5,46],[1,36]]),50],ball:[t[0],kt,t[1]],fade:n>.95?(1-n)/.05:n<.04?n/.04:1}}};je.rapid={...je.inside,name:"Rapid Cone Touches",cyc:.78,view:"front",gate:.135,caps:[[0,"Fast and light, never touch a cone"]]};je.taprot={...je.toetaps,name:"Toe Tap Rotations",cyc:4.6,view:"front",about:.25,caps:[[0,"Tap, tap and step round the ball"]],hits:[0,1,2,3].flatMap(n=>[[n/4,"R"],[n/4+.125,"L"]]),f:n=>({...je.toetaps.f(n*4%1),rot:360*n})};function Wu(n,t=60){if(n.frames)return n;let e=Math.round(n.cyc*t),i=[];for(let s=0;s<=e;s++){let r=n.f(s/e===1&&!n.adv&&!n.next?0:Math.min(s/e,.99999)),o=(n.solver||Zo)(r),a={pel:o.pel,q:o.q,ball:r.ball?new I(...r.ball):null,fade:r.fade??1};r.rot&&Xu(a,r.rot,[0,n.about],[0,n.about]),i.push(a)}return n.next?Lc(n,t,e,i):Ir({...n,fps:t,n:e,frames:i})}function Xu(n,t,e,i){let s=t*Js,r=new ae().setFromAxisAngle(new I(0,1,0),s),o=a=>{a.x-=e[0],a.z-=e[1],a.applyQuaternion(r),a.x+=i[0],a.z+=i[1]};return o(n.pel),n.ball&&o(n.ball),n.q=n.q.map(a=>r.clone().multiply(a)),n}function Lc(n,t,e,i){let{deg:s,to:r,reps:o}=n.next,a=[],l=new I;for(let h=0;h<o;h++){for(let u=h?1:0;u<=e;u++){let d=i[u];a.push(Xu({pel:d.pel.clone(),q:d.q.map(p=>p.clone()),ball:d.ball&&d.ball.clone(),fade:1},s*h,[0,0],[l.x,l.z]))}l.add(new I(r[0],0,r[1]).applyAxisAngle(new I(0,1,0),s*h*Js))}let c=(h,u)=>Array.from({length:o},(d,p)=>h.map(g=>[(g[0]+p)/o,g[1]])).flat();return Ir({...n,cyc:n.cyc*o,caps:c(n.caps),hits:c(n.hits),fps:t,n:e*o,frames:a})}function Ir(n){let t=new ae,e=new I,i=new I;return n.frames.forEach((s,r)=>{if(r&&s.ball){i.copy(s.ball).sub(n.frames[r-1].ball);let o=Math.hypot(i.x,i.z);o>1e-5&&(t=new ae().setFromAxisAngle(e.set(i.z/o,0,-i.x/o),Math.min(o,.06)/kt).multiply(t))}s.bq=t}),n}var qu={long:["shot_a",{goal:0,gate:0,dir:[.5,3.1,15]}],first:["shot_c",{feed:[3.4,0,-1.2]}],dribble:["jog",{carry:.2}],carry:["sprint",{carry:.55}]};function Sg(n,t){let e=t.length-1,i=[],s=[];t.forEach((c,h)=>{let u=Sr(c.pel,c.q)[Ut.Rtoe];i.push(u.z),s.push(u.x),c.toe=u});let r=0,o=-9;for(let c=0;c<e;c++){let h=i[c]-t[c].pel.z;h>o&&(o=h,r=c)}r=Math.max(0,r-1);let a=i[r]+.15,l=s[r]*.8;t.forEach((c,h)=>{let u=(h-r)/e,d=0;u<0&&(u+=1,d=-1),c.ball=new I(l,kt,a+n.adv*(u+d)+n.carry*4*u*(1-u))}),n.hits=[[r/e,"R"]]}var Cr=n=>[[0,"Run up at an angle"],[n-.14,"Plant the foot beside the ball"],[n-.01,"Laces through the middle"],[n+.1,"Follow through, land balanced"]],Eg={long:[[0,"Run up at an angle"],[.4,"Plant the foot beside the ball"],[.53,"Laces, body over the ball"],[.66,"Low follow through to the target"]],first:Cr(.55),dribble:[[0,"A small touch every stride. Ball close"]],carry:[[0,"Push it ahead with the laces, then run"]],sprint:[[0,"Drive the knees, swing the arms from the shoulder"]],jog:[[0,"Relaxed shoulders, light steps"]],stop:[[0,"Run in"],[.3,"Short steps, hips low"],[.6,"Stop balanced, ready to go again"]],pass_r:[[0,"Step beside the ball"],[.3,"Inside of the foot, ankle locked"],[.45,"Follow through to the target"]],shot_d:Cr(.48),pen_a:Cr(.5),pen_b:Cr(.495),jug_a:[[0,"Ankle locked, toes slightly up"],[.45,"Change feet, same soft touch"]],jug_b:[[0,"Ankle locked, toes slightly up"],[.5,"Change feet"]],jug_c:[[0,"Ankle locked, toes slightly up"],[.5,"Change feet"]],step_r:[[0,"Small push to start"],[.14,"Circle with the right foot"],[.36,"Circle with the left foot"],[.54,"Go! Outside of the right foot"]],throw:[[0,"Both hands behind the ball"],[.3,"Ball goes back behind the head"],[.42,"Throw over the head, both feet down"]],gk_high:[[0,"Set position: hands ready"],[.3,"Push off the near foot"],[.47,"Strong hands, tip it over"]],gk_low:[[0,"Set position: hands ready"],[.25,"Small steps, stay low"],[.53,"Body behind the ball, hold it tight"]],def_a:[[0,"Low, side-on, on your toes"],[.68,"Ball in reach: step in"]],def_b:[[0,"Low, side-on, on your toes"],[.45,"Match every move"]],cel_a:[[0,"Knee slide"]],cel_b:[[0,"Arms to the crowd"]],cel_c:[[0,"Jump and punch the air"]],turn:[[0,"Run in"],[.4,"Lower the hips, push off the outside foot"],[.72,"Drive out of the turn"]]};function Yu(n,t){let e=n.f.length-1,i=n.f.map((s,r)=>{let o=[];for(let l=3;l<s.length;l+=4)o.push(new ae(s[l],s[l+1],s[l+2],s[l+3]).normalize());let a=null;if(n.b)a=new I(...n.b[r]);else if(n.hit!=null){let l=(r-n.hit)/n.fps;a=l<0?n.feed?new I(-n.feed[0]*l*1,kt,-n.feed[2]*l):new I(0,kt,0):new I(n.dir[0]*l,Math.max(kt,kt+n.dir[1]*l-4.9*l*l),n.dir[2]*l)}return{pel:new I(s[0],s[1],s[2]),q:o,ball:a,fade:n.b?Math.min(1,(n.f.length-1-r)/5,(r+1)/4):1}});return n.carry&&Sg(n,i),Ir({...n,f:void 0,b:void 0,n:e,cyc:e/n.fps,frames:i,hits:n.hits||(n.hit!=null?[[n.hit/e,"R"]]:[]),caps:n.hit!=null?Cr(n.hit/e):Eg[t]})}Object.assign(je,Rc);var Gn=(n=0,t=0,e=0)=>new I(n,t,e),Dc=new ae,Uc=Gn(0,1,0),ea=Math.PI/180,Nc=n=>n*n*(3-2*n),yn=30,Tg=n=>{let t=[];for(let e=3;e<n.length;e+=4)t.push(new ae(n[e],n[e+1],n[e+2],n[e+3]).normalize());return{pel:Gn(n[0],n[1],n[2]),q:t}},Zu=(n,t,e)=>({pel:n.pel.clone().lerp(t.pel,e),q:n.q.map((i,s)=>i.clone().slerp(t.q[s],e))}),Ju=(n,t)=>n.q.reduce((e,i,s)=>e+i.angleTo(t[s])*(s<5?.5:1),0),na=class{constructor(t){this.c=Object.fromEntries(Object.entries(t).map(([e,i])=>[e,i.f.map(Tg)])),this.fr=[],this.head=0}get n(){return this.fr.length}get last(){return this.fr[this.n-1]}add(t,e=7){let i=this.head*ea,s=new ae().setFromAxisAngle(Uc,i),r=t[0].pel,o=this.n?this.last.pel.clone():Gn(r.x,0,r.z),a=Gn(o.x,0,o.z).sub(Gn(r.x,0,r.z).applyQuaternion(s)),l=this.n,c=this.last,h=t.map(u=>({pel:u.pel.clone().applyQuaternion(s).add(a),q:u.q.map(d=>s.clone().multiply(d))}));if(c){let u=c.q.map((p,g)=>p.clone().multiply(h[0].q[g].clone().invert())),d=c.pel.y-h[0].pel.y;h.forEach((p,g)=>{let _=1-Nc(Math.min(1,g/e));_&&(p.pel.y+=d*_,p.q=p.q.map((m,f)=>Dc.clone().slerp(u[f],_).multiply(m)))}),h.shift()}return this.fr.push(...h),{from:l,w:(u,d)=>{let p=Gn(u,0,d).applyQuaternion(s).add(a);return[p.x,p.z]},Q:s}}clip(t,e=0,i=1e9,{rate:s=1,blend:r}={}){let o=this.c[t],a=[];i=Math.min(i,o.length-1);for(let l=e;l<=i;){let c=Math.min(o.length-2,Math.floor(l));a.push(Zu(o[c],o[c+1],l-c));let h=(l-e)/(i-e);l+=typeof s=="number"?s:s(h)}return this.add(a,r)}run(t,{k:e="sprint",r0:i=1,r1:s=1,lean:r=0,end:o,blend:a=8}={}){let l=this.c[e],c=l.length-1,h=l[c].pel.z-l[0].pel.z,u=m=>{let f=Math.floor(m/c),x=m-f*c,y=Math.min(c-1,Math.floor(x)),v=Zu(l[y],l[y+1],x-y);return v.pel.z+=f*h,v},d=0;if(this.n){let m=this.last.q.map(x=>new ae().setFromAxisAngle(Uc,-this.head*ea).multiply(x)),f=9e9;for(let x=0;x<c;x++){let y=Ju(l[x],m);y<f&&(f=y,d=x)}}let p=u(d).pel.z,g=[],_=null;if(o){let m=9e9;for(let f=0;f<c;f++){let x=Ju(l[f],o.q);x<m&&(m=x,_=f)}}for(;;){let m=u(d),f=Math.min(1,(m.pel.z-p)/t),x=r*(1-f)*Math.min(1,g.length/6);if(x){let y=new ae().setFromAxisAngle(Gn(1,0,0),x*ea);m.q=m.q.map((v,C)=>[0,1,2,3,5,6,7,12,13,14].includes(C)?y.clone().slerp(Dc,C===0?.6:C===3?.5:0).multiply(v):v)}if(g.push(m),f>=1&&(_===null||Math.abs(((d-_)%c+c)%c)<1.01)||g.length>400)break;d+=i+(s-i)*Nc(Math.min(1,f*1.3))}return this.add(g,a)}made(t,e,i=6){let s=Math.round(e*yn),r=[];for(let o=0;o<=s;o++)r.push(Zo(t(Math.min(o/s,.99999))));return this.add(r,i)}hold(t){for(let e=0;e<t*yn;e++)this.fr.push({pel:this.last.pel.clone(),q:this.last.q.map(i=>i.clone())})}close(t=9){let e=new ae().setFromAxisAngle(Uc,this.head*ea),i=this.fr[0],s=this.last,r=i.q.map((a,l)=>e.clone().multiply(a).multiply(s.q[l].clone().invert())),o=i.pel.y-s.pel.y;for(let a=0;a<t;a++){let l=this.fr[this.n-1-a],c=Nc(1-a/t);l.pel.y+=o*c,l.q=l.q.map((h,u)=>Dc.clone().slerp(r[u],c).multiply(h))}}feet(t){let e=Sr(this.fr[t].pel,this.fr[t].q);return{L:e[Ut.Ltoe],R:e[Ut.Rtoe],La:e[Ut.Lfoot],Ra:e[Ut.Rfoot]}}strides(t,e,i){let s=[],r=[];for(let o=t;o<=e;o++){let a=this.feet(o),l=this.fr[o].pel.z;s.push([i!=="L"?a.R.z-l:-9,i!=="R"?a.L.z-l:-9,a])}for(let o=2;o<s.length-2;o++)for(let a of[0,1])s[o][a]>.28&&s[o][a]>=s[o-1][a]&&s[o][a]>s[o+1][a]&&r.push({i:t+o,S:"RL"[a],p:s[o][2]["RL"[a]]});return r}},zi=n=>t=>{if(t<=n[0][0])return Gn(n[0][1],n[0][3]??kt,n[0][2]);for(let i=1;i<n.length;i++)if(t<=n[i][0]){let s=n[i-1],r=n[i],o=(t-s[0])/(r[0]-s[0]);return r[4]==="s"&&(o=1-(1-o)**1.7),Gn(s[1]+(r[1]-s[1])*o,(s[3]??kt)+((r[3]??kt)-(s[3]??kt))*o,s[2]+(r[2]-s[2])*o)}let e=n[n.length-1];return Gn(e[1],e[3]??kt,e[2])},Pr=(n,t,e=0)=>i=>{let s=kt+t[1]*i-4.9*i*i;return s<kt&&(s=kt+Math.abs(Math.sin((i-t[1]/4.9)*7))*.12*Math.exp(-(i-t[1]/4.9)*3)),Gn(n[0]+t[0]*i+e*i*i,s,n[1]+t[2]*i)},ei=(n,t)=>{let e=n.n-1;return n.fr.forEach((i,s)=>{let r=t.ball?.(s);i.ball=r||null,i.fade=t.fade?t.fade(s,e):1}),{n:e,cyc:e/yn,frames:n.fr,hits:(t.hits||[]).map(i=>[i[0]/e,i[1]]),caps:t.caps.map(i=>[i[0]/e,i[1]])}},hs=(n,t)=>Math.min(1,(t-n)/4,(n+1)/4),Ag=n=>({p:[L(n,[[0,0],[.5,.14],[1,.25]]),L(n,[[0,.86],[.45,.8],[1,.84]]),L(n,[[0,0],[.5,-.03],[1,-.06]])],yaw:L(n,[[0,0],[.15,14],[.85,172],[1,180]]),lean:L(n,[[0,10],[.5,20],[1,20]]),twist:L(n,[[0,0],[.3,16],[1,0]]),look:[L(n,[[0,0],[.25,40],[.7,10],[1,0]]),6],L:Kt(n,[[0,[.12,X,0,10,0]],[.15,[.12,X,0,20,8]],[.6,[.12,X,0,130,12]],[.85,[.12,X,-.02,180,0]],[1,[.12,X,-.02,180,0]]]),R:Kt(n,[[0,[-.14,X,.04,-8,0]],[.14,[-.14,X,.04,0,20]],[.38,[.02,.13,.3,74,14]],[.62,[.36,X,.14,150,0]],[1,[.38,X,.14,176,16]]]),la:[L(n,[[0,0],[.5,-30],[1,20]]),30,70],ra:[L(n,[[0,0],[.5,34],[1,-24]]),26,70]}),$u=n=>({p:[L(n,[[0,0],[.3,.05],[.52,.08],[.8,.15],[1,.15]]),L(n,[[0,.89],[.4,.86],[.52,.85],[1,.88]]),L(n,[[0,0],[.3,-.02],[.55,.02],[1,.1]])],yaw:L(n,[[0,180],[.16,172],[.38,100],[.54,74],[.8,0],[1,0]]),lean:L(n,[[0,8],[.5,12],[1,12]]),twist:L(n,[[0,0],[.1,30],[.22,0],[.6,-10],[1,0]]),look:[L(n,[[0,0],[.08,64],[.14,64],[.26,0],[.5,10],[1,0]]),L(n,[[0,8],[.12,0],[.3,18],[.52,26],[1,16]])],L:Kt(n,[[0,[-.13,X,-.02,188,0]],[.2,[-.13,X,-.02,184,10]],[.28,[-.06,.1,-.1,140,8]],[.36,[0,X,-.16,98,0]],[.62,[0,X,-.16,70,18]],[.74,[.17,.12,-.06,24,12]],[.84,[.28,X,.1,6,0]],[1,[.28,X,.1,6,0]]]),R:Kt(n,[[0,[.13,X,-.02,172,0]],[.26,[.13,X,-.02,150,12]],[.4,[.3,.1,.16,92,0]],[.5,[.33,.05,.11,86,0]],[.6,[.3,.06,.26,60,0]],[.7,[.08,X,.24,8,0]],[1,[.02,X,.24,-4,0]]]),la:[L(n,[[0,0],[.5,20],[1,-10]]),L(n,[[0,34],[.5,50],[1,34]]),45],ra:[L(n,[[0,0],[.5,-20],[1,10]]),L(n,[[0,34],[.5,50],[1,34]]),45]}),Rg=n=>({p:[0,.79,.02],lean:30+2*Math.sin(n*6),look:[0,-10],L:ke([.1,X,.24],2),R:ke([-.1,X+.01,-.24],-4,34),la:[-48,14,70],ra:[52,10,76]}),ia={sss:{name:"Sprint, stop, sprint",need:["stop","sprint"],view:"side",make(n){n.clip("stop",0,50);let t=n.n;return n.run(4.4,{r0:.5,r1:1.05,lean:16,end:n.fr[0],blend:7}),n.close(),{...ei(n,{caps:[[0,"Sprint in"],[12,"Short steps, hips low"],[34,"Stop balanced"],[t,"Go again at once: lean and push"]]}),adv:n.last.pel.z-n.fr[0].pel.z}}},first:{name:"First steps",need:["sprint"],view:"side",make(n){n.made(Rg,1);let t=n.n;return n.run(5.2,{r0:.55,r1:1.1,lean:24,blend:6}),ei(n,{caps:[[0,"Front foot loaded, body low"],[t,"Push hard, stay low"],[t+22,"Short fast steps, punch the arms"]]})}},half:{name:"Half turn",need:["stop","sprint"],view:"side",make(n){n.clip("stop",0,32);let t=n.n;n.made(Ag,.62,9),n.head=180;let e=n.n;n.run(2.6,{r0:.6,r1:1,lean:14,end:n.fr[0],blend:7}),n.close();let i=ei(n,{caps:[[0,"Run in"],[10,"Short steps, hips low"],[t,"Plant and turn tight"],[e,"Push out of the turn"]]}),s=n.fr[0].pel,r=n.last.pel;return Lc({...i,next:{deg:180,to:[r.x+s.x,r.z+s.z],reps:2}},yn,i.n,n.fr.map(o=>({...o,ball:null})))}},stopgo:{name:"Stop and go",need:["jog","sprint"],view:"side",make(n){let t=n.run(4.2,{k:"jog"}),e=n.n,i=y=>({p:[L(y,[[0,.02],[.3,.07],[.7,.05],[1,0]]),L(y,[[0,.9],[.25,.85],[.6,.86],[1,.89]]),L(y,[[0,0],[.25,.3],[.5,.33],[.75,.42],[1,.62]])],lean:L(y,[[0,4],[.25,-4],[.5,8],[1,18]]),look:[0,L(y,[[0,10],[.3,26],[.7,20],[1,6]])],L:Kt(y,[[0,[.12,X,.1,4,0]],[.12,[.12,.05,.25,4,-8]],[.22,[.14,X,.38,6,0]],[.82,[.14,X,.38,6,0]],[1,[.14,X+.02,.38,6,34]]]),R:Kt(y,[[0,[-.1,.12,0,-4,20]],[.18,[-.1,.29,.45,-4,0]],[.27,[-.08,re,.63,-4,2]],[.52,[-.08,re,.63,-4,4]],[.62,[-.1,.3,.36,-2,20]],[.72,[-.08,.09,.42,0,26]],[.8,[-.07,.09,.6,0,22]],[1,[-.1,X,.86,-2,0]]]),la:[L(y,[[0,20],[.3,-20],[.6,20],[.8,-24],[1,30]]),34,60],ra:[L(y,[[0,-20],[.3,-20],[.6,-10],[.8,28],[1,-34]]),34,60]}),s=n.made(i,1.15,7),r=n.n,o=r-e,a=Math.round(e+o*.27),l=Math.round(e+o*.75),c=s.w(-.07,.63);n.run(4.6,{r0:.6,r1:1,lean:12,end:n.fr[0],blend:7}),n.close();let h=n.last.pel.z-n.fr[0].pel.z,u=n.strides(0,e-6),d=n.strides(l+8,n.n-3),p=[],g=u[0];for(let y of u)p.push([y.i,y.p.x*.6,y.p.z+.16]);p.push([a,c[0],c[1],kt,"s"],[l,c[0],c[1]]);for(let y of d)p.push([y.i,y.p.x*.6,y.p.z+.17]);let _=d[d.length-1]||{i:l};p.push([g.i+n.n-1,g.p.x*.6,g.p.z+.16+h]);let m=p[p.length-1],f=p[p.length-2],x=(0-(f[0]-(n.n-1)))/(m[0]-f[0]);return p.unshift([0,f[1]+(m[1]-f[1])*x,f[2]-h+(m[2]-f[2])*x]),{...ei(n,{ball:zi(p),hits:[...u.map(y=>[y.i,y.S]),[a,"R"],[l,"R"],...d.map(y=>[y.i,y.S])],caps:[[0,"Dribble at a steady pace"],[e,"Sole on the ball: stop dead"],[l-3,"Push it out with the laces"],[r,"Sprint after it"]]}),adv:h}}},finesse:{name:"Finesse shot",need:["pass_r"],view:"back",goal:11,side:"R",make(n){let t=n.clip("pass_r",0,82,{rate:s=>s<.42?1.25:1}),e=Math.round(29/1.25),i=Pr(t.w(0,0),[-1.9,5.3,13.5],4.6);return ei(n,{ball:s=>s<=e?zi([[0,...t.w(0,0)]])(s):i((s-e)/yn),fade:hs,hits:[[e,"R"]],caps:[[0,"Open the body, plant beside the ball"],[e-5,"Inside of the foot, outside half of the ball"],[e+4,"Wrap the foot round it: it curls in"]]})}},posts:{name:"Near and far post",need:["shot_a","pass_r"],view:"back",goal:9,goalX:1.9,behind:-2.98,side:"R",make(n){let t=n.clip("shot_a",8,66),e=32,i=Pr(t.w(0,0),[-.4,1.3,17]),s=n.n,r=new na({});r.c=n.c;let o=r.clip("pass_r",0,76,{rate:c=>c<.4?1.2:1}),a=Math.round(29/1.2),l=Pr(o.w(0,0),[5.5,1.6,13]);return n.fr.push(...r.fr),ei(n,{ball:c=>c<s?c<=e?zi([[0,...t.w(0,0)]])(c):i((c-e)/yn):c-s<=a?zi([[0,...o.w(0,0)]])(0):l((c-s-a)/yn),fade:(c,h)=>c<s?hs(c,s-1):hs(c-s,h-s),hits:[[e,"R"],[s+a,"R"]],caps:[[0,"Near post"],[e-6,"Laces: hard and low"],[s,"Far post"],[s+a-6,"Side-foot it across the keeper"]]})}},turnshot:{name:"Turn and shoot",need:["shot_a"],view:"side",goal:9,side:"R",make(n){let t=n.made($u,1.7),e=n.n,i=Math.round(.5*1.7*yn),s=n.clip("shot_a",17,70,{rate:c=>1.15-.15*c,blend:9}),r=n.n-1-29,o=s.w(0,0),a=Pr(o,[.8,3.9,17]),l=zi([[0,...t.w(.55,-3.6)],[i,...t.w(.33,-.05)],[r,...o,kt,"s"]]);return ei(n,{ball:c=>c<=r?l(c):a((c-r)/yn),fade:hs,hits:[[i,"R"],[r,"R"]],caps:[[0,"Look over your shoulder"],[14,"Open up, far foot to the ball"],[i-3,"First touch turns you to goal"],[r-10,"Second touch: shoot"]]})}},turnpass:{name:"Control, turn, pass",need:["pass_r"],view:"side",gate:5.5,side:"R",make(n){let t=n.made($u,1.7),e=Math.round(.5*1.7*yn),i=n.n,s=n.clip("pass_r",4,70,{rate:l=>l<.4?1.15:1,blend:9}),r=i-1+Math.round(25/1.15),o=s.w(0,0),a=zi([[0,...t.w(.55,-3.6)],[e,...t.w(.33,-.05)],[r,...o,kt,"s"],[r+30,o[0],o[1]+10]]);return ei(n,{ball:a,fade:hs,hits:[[e,"R"],[r,"R"]],caps:[[0,"Look over your shoulder"],[14,"Open up, far foot to the ball"],[e-3,"Turn with the first touch"],[r-8,"Pass through the gate"]]})}},scanpass:{name:"Receive, scan, pass",need:["pass_r"],view:"side",gate:5.5,side:"R",make(n){let e=n.made(c=>je.receive.f(c*.67),1.95),i=Math.round(.42/.67*1.95*yn),s=n.n,r=n.clip("pass_r",4,70,{rate:c=>c<.4?1.15:1,blend:9}),o=s-1+Math.round(25/1.15),a=r.w(0,0),l=zi([[0,...e.w(2.6,.42)],[i,...e.w(-.1,.3)],[o,...a,kt,"s"],[o+30,a[0],a[1]+10]]);return ei(n,{ball:l,fade:hs,hits:[[i,"R"],[o,"R"]],caps:[[0,"Scan: look over your shoulder"],[18,"Body open to the field"],[i-4,"Back foot, forward touch"],[o-8,"Play forward into the space"]]})}},runshot:{name:"Sprint, receive, finish",need:["sprint","shot_a"],view:"side",goal:9,side:"R",make(n){n.run(5,{r0:.8,r1:1,lean:8});let t=n.n,e=n.clip("shot_a",22,70,{rate:c=>c<.35?1.5-c:1.1,blend:10}),i=e.w(0,0),s=t,r=9;for(let c=t;c<n.n;c++){let h=n.feet(c),u=Math.abs(h.R.z-i[1]);if(u<r&&c>t+8&&(r=u,s=c,h.R.z>i[1]-.05))break}let o=n.strides(8,t).filter(c=>c.S==="R").pop()||n.strides(4,t).pop(),a=Pr(i,[1,2.2,17]),l=zi([[0,o.p.x-3.4,o.p.z+1.6],[o.i,o.p.x*.7,o.p.z+.17],[s,...i,kt,"s"]]);return ei(n,{ball:c=>c<=s?l(c):a((c-s)/yn),fade:hs,hits:[[o.i,o.S],[s,"R"]],caps:[[0,"Sprint into the channel"],[o.i-5,"Take the ball in your stride"],[s-7,"Finish low across goal"]]})}}};function Ku(n,t){let{make:e,need:i,...s}=ia[n];return Ir({fps:yn,...s,...e(new na(t))})}var Cg={room:{sky:"#eef4f6",ground:["#dbe6ea","#d5e2e7"],hemi:[1.9,"#ffffff","#b9cbd2"],sun:[2,"#fff8ec"],fog:[9,26],line:"#0097b2"},day:{sky:"#bfe3ef",ground:["#5faa6b","#549c60"],hemi:[1.75,"#ffffff","#7fa98a"],sun:[2.3,"#fff4dd"],fog:[14,42],line:"#ffffff"},night:{sky:"#0a1b2c",ground:["#2f7a4c","#296d43"],hemi:[1.5,"#a9cfe8","#16324a"],sun:[3,"#eaf6ff"],fog:[9,30],line:"#dff1ff"},studio:{sky:"#f9fbb4",ground:["#f9fbb4","#f4f6a6"],hemi:[2,"#ffffff","#e8eba0"],sun:[1.9,"#ffffff"],fog:[10,30],line:"#0097b2"}};function Ig(){let e=document.createElement("canvas");e.width=768,e.height=384;let i=e.getContext("2d"),s=i.createImageData(768,384),r=(1+5**.5)/2,o=[],a=Math.hypot(1,r);for(let u of[-1,1])for(let d of[-r,r])o.push([0,u/a,d/a],[u/a,d/a,0],[d/a,0,u/a]);let l=[];for(let u=0;u<12;u++)for(let d=u+1;d<12;d++)for(let p=d+1;p<12;p++){let g=(_,m)=>_[0]*m[0]+_[1]*m[1]+_[2]*m[2];if(g(o[u],o[d])>.4&&g(o[d],o[p])>.4&&g(o[u],o[p])>.4){let _=[0,1,2].map(f=>o[u][f]+o[d][f]+o[p][f]),m=Math.hypot(..._);l.push(_.map(f=>f/m))}}let c=(u,d,p)=>(p=Math.max(0,Math.min(1,(p-u)/(d-u))),p*p*(3-2*p));for(let u=0;u<384;u++)for(let d=0;d<768;d++){let p=(u+.5)/384*Math.PI,g=(d+.5)/768*2*Math.PI,_=[-Math.cos(g)*Math.sin(p),Math.cos(p),Math.sin(g)*Math.sin(p)],m=-1,f=-1;for(let A of o){let M=_[0]*A[0]+_[1]*A[1]+_[2]*A[2];M>m?(f=m,m=M):M>f&&(f=M)}let x=-1,y=-1;for(let A of l){let M=_[0]*A[0]+_[1]*A[1]+_[2]*A[2];M>x?(y=x,x=M):M>y&&(y=M)}let v=c(.235,.25,m-f),C=(1-c(.004,.014,x-y))*.45,E=(u*768+d)*4,R=(1-v)*(1-C);s.data[E]=24+R*228,s.data[E+1]=30+R*223,s.data[E+2]=38+R*216,s.data[E+3]=255}i.putImageData(s,0,0);let h=new Ui(e);return h.colorSpace=Ue,h.anisotropy=4,h}var sa=4.8;function Pg(n,t,e){let i=document.createElement("canvas");i.width=i.height=512;let s=i.getContext("2d");if(s.fillStyle=n,s.fillRect(0,0,512,512),s.fillStyle=t,s.fillRect(0,0,512,128),s.fillRect(0,256,512,128),!e)for(let o=0;o<15e3;o++)s.fillStyle=Math.random()<.5?"rgba(255,255,255,.055)":"rgba(0,30,10,.075)",s.fillRect(Math.random()*512,Math.random()*512,1.4,3+Math.random()*5);let r=new Ui(i);return r.colorSpace=Ue,r.wrapS=r.wrapT=Us,r.repeat.set(96/sa,96/sa),r.anisotropy=8,r}function Lg(n){let t=new Re,e=(a,l=.8,c)=>new on({color:a,roughness:l,...c}),i=(a,l,c,h,u,d=t)=>{let p=new Se(a,l);return p.position.set(c,h,u),p.castShadow=p.receiveShadow=!0,d.add(p),p},s=(a,l,c)=>new mi(a,l,c),r=[],o=a=>{i(s(1.9,2.2,.08),e("#e9e4da",.95),0,1.1,a),i(s(1.9,.1,.1),e("#b9b2a4",.95),0,.05,a)};for(let[a,l,c]of n||[]){if(a==="mat"&&i(s(.74,.012,2.15),e("#0b6f86",.9),0,.004,l),a==="back"&&o(l-.04),a==="front"&&(i(s(1.3,2.2,.08),e("#e9e4da",.95),0,1.1,l+.04),i(s(1.3,.1,.1),e("#b9b2a4",.95),0,.05,l+.04)),a==="bar"){i(new $t(.045,.045,1,18),e("#2b3a48"),0,.19,l).rotation.z=Math.PI/2;for(let h of[-.48,.48])i(s(.06,.22,.34),e("#e8622a"),h,.11,l)}if(a==="chair"||a==="chairside"){let h=e("#c98d55",.75),u=new Re;i(s(.44,.045,.44),h,0,.438,0,u);for(let d of[-.19,.19])for(let p of[-.19,.19])i(s(.04,.42,.04),h,d,.21,p,u);for(let d of[-.19,.19])i(s(.04,.46,.04),h,d,.69,-.2,u);i(s(.42,.2,.03),h,0,.8,-.2,u),a==="chair"?u.position.z=l:(u.position.set(0,0,l-.06),u.rotation.y=0),t.add(u)}if(a==="roll"&&(i(new $t(.05,.05,.3,20),e("#f3efe6",1),c,.055,l).rotation.z=Math.PI/2),a==="towel"&&i(s(.2,.01,.44),e("#f3efe6",1),c,.006,l),a==="box"&&i(s(c[0],c[1],c[2]),e(c[3]||"#c98d55",.8),0,c[1]/2,l),a==="slope"){let h=i(s(.34,.03,.42),e("#c98d55",.8),-.05,.075,l);h.rotation.x=25*Math.PI/180}if(a==="table"){i(s(.9,.04,.6),e("#c98d55",.8),0,c,l);for(let h of[-.4,.4])for(let u of[-.25,.25])i(s(.05,c,.05),e("#a8713f",.8),h,c/2,l+u)}if(a==="post"&&i(s(.1,2.2,.16),e("#e9e4da",.95),l,1.1,c),a==="highbar"){let h=e("#2b3a48",.5);i(new $t(.02,.02,1.3,14),h,0,l,0).rotation.z=Math.PI/2;for(let u of[-.65,.65])i(new $t(.03,.03,l,14),h,u,l/2,0)}if(a==="ball"&&i(new gi(c,28,20),e("#e8622a",.6),...l),a==="football"){let h=i(new gi(.045,24,18),e("#e8622a",.6),0,.045,0);r.push(u=>{let d=u.bones[17].position,p=u.bones[18].position;h.position.set((d.x+p.x)/2,.045,d.z*.5+p.z*.5)})}if(a==="db")for(let h of l){let u=h==="L"?7:14,d=new Re,p=e("#20303d",.6),g=i(new $t(.014,.014,.15,12),e("#aab4bd",.35),0,0,0,d);g.rotation.x=Math.PI/2;for(let _ of[-.08,.08]){let m=i(new $t(.045,.045,.05,24),p,0,0,_,d);m.rotation.x=Math.PI/2}t.add(d),r.push(_=>{let m=_.bones[u];d.position.set((h==="L"?1:-1)*.085,-.03,0).applyQuaternion(m.quaternion).add(m.position),d.quaternion.copy(m.quaternion)})}if(a==="kb"){let h=new Re,u=e("#20303d",.55);i(new gi(.1,26,20),u,0,-.15,0,h);let d=i(new Bo(.055,.014,12,26),u,0,-.05,0,h);d.rotation.y=Math.PI/2,t.add(h),r.push(p=>{let g=p.bones[l==="R"?14:7],_=p.bones[6].position,m=l==="B"?p.bones[14]:g,f=new I(.08,0,0).applyQuaternion(p.bones[7].quaternion),x=new I(-.08,0,0).applyQuaternion(p.bones[14].quaternion);if(l==="R"?h.position.copy(g.position).add(x):l==="L"?h.position.copy(g.position).add(f):h.position.copy(g.position).add(f).add(m.position).add(x).multiplyScalar(.5),c==="swing"){let y=g.position.clone().sub(_);y.x=0,y.normalize(),h.quaternion.setFromUnitVectors(new I(0,-1,0),y)}else h.position.y=Math.max(.25,h.position.y)})}if(a==="line"){let[h,u,d="#e8622a",p=.011,g=0]=l,_=i(new $t(1,1,1,12),e(d,.65),0,0,0),m=new I(0,1,0),f=(x,y)=>typeof y=="number"?x.bones[y].position.clone():Array.isArray(y)?new I(y[1],y[2],y[3]).applyQuaternion(x.bones[y[0]].quaternion).add(x.bones[y[0]].position):new I(...y.split(",").map(Number));r.push(x=>{let y=f(x,h),v=f(x,u),C=v.clone().sub(y),E=C.length()||.001;C.multiplyScalar(1/E),_.position.copy(y).addScaledVector(C,E/2),_.quaternion.setFromUnitVectors(m,C),_.scale.set(p,E+g*2,p)})}if(a==="barbell"){let h=new Re,u=l||{},d=u.len||1.7,p=i(new $t(.014,.014,d,14),e("#aab4bd",.35,{metalness:.6}),0,0,0,h);if(p.rotation.z=Math.PI/2,!u.bare)for(let g of[-1,1])for(let[_,m]of[[0,.2],[.045,.16]]){let f=i(new $t(m,m,.035,32),e(_?"#e8622a":"#20303d",.6),g*(d/2-.16+_),0,0,h);f.rotation.z=Math.PI/2}t.add(h),r.push(g=>{let _=g.bones[7].position,m=g.bones[14].position;h.position.set(0,(_.y+m.y)/2+(u.y||0),(_.z+m.z)/2+(u.z||0)),u.hips&&h.position.set(0,g.bones[0].position.y+.13,g.bones[0].position.z+.03)})}if(a==="held"){let h=l,u=new Re;if(h.db){let p=e("#20303d",.6);i(new $t(.016,.016,.16,12),e("#aab4bd",.35),0,-.02,0,u);for(let g of[-.1,.07])i(new $t(.06,.06,.06,26),p,0,g,0,u)}else i(new gi(h.r||.13,30,22),e(h.c||"#e8622a",.7),0,0,0,u);t.add(u);let d=new I;r.push((p,g,_)=>{let m=p.bones[7],f=p.bones[14],x=new I(.07,0,0).applyQuaternion(m.quaternion).add(m.position).add(new I(-.07,0,0).applyQuaternion(f.quaternion).add(f.position)).multiplyScalar(.5);if(h.rel&&g>h.rel&&g<(h.get||2)){let y=(g-h.rel)*_,v=((h.get||1)-h.rel)*_;if(h.wall){let C=y/v,E=C<.5?C*2:2-C*2;u.position.set(0,h.at[1]+.1*Math.sin(C*Math.PI),h.at[2]+(h.wall-h.at[2])*E)}else u.position.set(0,h.at[1]+h.v[1]*y-4.9*y*y,h.at[2]+h.v[2]*y);!h.wall&&u.position.y<(h.r||.13)&&(u.position.y=h.r||.13)}else u.position.copy(x)})}if(a==="roller"){let h=i(new $t(.075,.075,.62,28),e("#e8622a",.85),0,.075,l);h.rotation.z=Math.PI/2}if(a==="cable"){let h=e("#2b3a48",.5);for(let d of[-.6,.6])i(new $t(.03,.03,2.35,14),h,d,1.17,l);i(new $t(.03,.03,1.2,14),h,0,2.34,l).rotation.z=Math.PI/2;let u=i(new $t(.006,.006,1,8),h,0,1,l);r.push(d=>{let p=(d.bones[7].position.y+d.bones[14].position.y)/2,g=(d.bones[7].position.z+d.bones[14].position.z)/2,_=new I(0,2.34,l),m=new I(0,p,g),f=m.clone().sub(_),x=f.length();u.position.copy(_).addScaledVector(f,.5),u.quaternion.setFromUnitVectors(new I(0,1,0),f.normalize()),u.scale.set(1,x,1)})}if(a==="rope"){let h=[];for(let d=0;d<=24;d++){let p=d/24*Math.PI;h.push(new I(Math.cos(p)*.42,-(Math.max(0,Math.sin(p))**.8)*1.08,0))}let u=i(new zo(new gr(h),60,.008,8),e("#e8622a",.6),0,0,0);r.push((d,p)=>{let g=d.bones[7].position,_=d.bones[14].position;u.position.set((g.x+_.x)/2,(g.y+_.y)/2,(g.z+_.z)/2),u.rotation.x=(p-.5)*2*Math.PI})}if(a==="bike"){let h=e("#2b3a48",.5),u=e("#20303d",.7),d=(g,_,m=.025)=>{let f=new I(...g),x=new I(..._),y=x.clone().sub(f),v=i(new $t(m,m,y.length(),12),h,0,0,0);v.position.copy(f).addScaledVector(y,.5),v.quaternion.setFromUnitVectors(new I(0,1,0),y.normalize())};d([0,.04,-.35],[0,.04,.75]);for(let g of[-.35,.75])d([-.25,.04,g],[.25,.04,g]);d([0,.36,.16],[0,.9,-.06]),d([0,.36,.16],[0,1,.55]),d([0,.04,.1],[0,.36,.16]),d([-.24,1.06,.5],[.24,1.06,.5],.018),d([0,1,.55],[0,1.06,.5]),i(s(.2,.06,.26),u,0,.91,-.08);let p=i(new $t(.24,.24,.05,36),u,0,.34,.58);p.rotation.z=Math.PI/2;for(let[g,_]of[[.1,11],[-.1,18]]){let m=i(s(.1,.02,.09),u,0,0,0),f=i(new $t(.012,.012,.17,10),h,0,0,0);r.push(x=>{let y=x.bones[_].position,v=y.y-.045,C=y.z-.01;m.position.set(g,v,C),f.position.set(g*.6,(v+.36)/2,(C+.16)/2),f.quaternion.setFromUnitVectors(new I(0,1,0),new I(0,v-.36,C-.16).normalize())})}}if(a==="hammer"){let h=new Re,u=i(new $t(.013,.013,.3,12),e("#c98d55",.7),0,0,.09,h);u.rotation.x=Math.PI/2,i(s(.1,.045,.045),e("#2b3a48",.5),0,0,.24,h),t.add(h),r.push(d=>{let p=d.bones[14];h.position.set(-.08,-.025,0).applyQuaternion(p.quaternion).add(p.position),h.quaternion.copy(p.quaternion)})}if(a==="anchor"){let h=e("#2b3a48",.6);i(new $t(.025,.025,l[1]+.15,16),h,l[0],(l[1]+.15)/2,l[2]),i(new $t(.14,.16,.04,24),h,l[0],.02,l[2])}if(a==="trap"){let h=new Re,u=e("#aab4bd",.35,{metalness:.6}),d=e("#20303d",.7),p=(g,_,m,f)=>{i(new $t(.016,.016,m,12),u,g,0,_,h).rotation.set(Math.PI/2,0,f||0)};for(let g of[-.34,.34]){let _=i(new $t(.018,.018,.62,12),u,g,0,0,h);_.rotation.x=Math.PI/2;let m=i(new $t(.02,.02,.16,12),d,g,0,0,h);m.rotation.x=Math.PI/2}for(let g of[-.31,.31]){let _=i(new $t(.018,.018,.68,12),u,0,0,g,h);_.rotation.z=Math.PI/2}for(let g of[-1,1]){let _=i(new $t(.018,.018,.3,12),u,g*.49,0,0,h);_.rotation.z=Math.PI/2;let m=i(new $t(.15,.15,.05,32),d,g*.52,0,0,h);m.rotation.z=Math.PI/2}t.add(h),r.push(g=>{let _=g.bones[7].position,m=g.bones[14].position;h.position.set((_.x+m.x)/2,(_.y+m.y)/2-.06,(_.z+m.z)/2)})}if(a==="band"){i(new $t(.03,.03,.5,16),e("#2b3a48"),l,.25,0),i(new $t(.14,.16,.04,24),e("#2b3a48"),l,.02,0);let h=i(new $t(1,1,1,10),e("#e8622a",.6),0,0,0),u=new I(l,.14,0),d=new I,p=new I(0,1,0);r.push(g=>{let _=g.bones[10].position;d.copy(u).sub(_);let m=d.length();h.position.copy(_).addScaledVector(d,.5),h.quaternion.setFromUnitVectors(p,d.normalize()),h.scale.set(.011,m,.011)})}}return t.tick=(a,l=0,c=1)=>r.forEach(h=>h(a,l,c)),t}var ra=class{constructor(t,{onCaption:e,load:i,dpr:s=2}={}){this.load=i||(c=>fetch("m/"+c+".json").then(h=>h.json())),this.el=t,this.onCaption=e,this.speed=1,this.playing=!0,this.time=0,this.cache={},this.view=null;let r=this.r=new Eo({antialias:!0});r.setPixelRatio(Math.min(s,devicePixelRatio||1)),r.shadowMap.enabled=!0,r.shadowMap.type=fc,r.toneMapping=pc,r.toneMappingExposure=1.12,t.prepend(r.domElement);let o=this.s=new Ao;this.hemi=new Go,this.sun=new _r,this.rim=new _r("#bfe9ff",.9);let a=this.sun;a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.normalBias=.025,a.shadow.radius=4,Object.assign(a.shadow.camera,{left:-2.6,right:2.6,top:2.8,bottom:-2.6,near:.5,far:14}),o.add(this.hemi,a,a.target,this.rim,this.rim.target),this.ground=new Se(new Bs(96,96),new on({roughness:1})),this.ground.rotation.x=-Math.PI/2,this.ground.receiveShadow=!0,o.add(this.ground),this.world=new Re,o.add(this.world),this.pl=new Yo,this.world.add(this.pl.root),this.ball=new Se(new gi(.11,40,26),new on({map:Ig(),roughness:.45})),this.ball.castShadow=!0,this.world.add(this.ball),this.ring=new Se(new ko(.9,1,48),new Os({color:"#ff7a1a",transparent:!0,depthTest:!1,side:nn})),o.add(this.ring),this.trail=new pr(new Ee,new zs({vertexColors:!0,transparent:!0})),this.trail.frustumCulled=!1,o.add(this.trail),this.trailOn=!0,this.goal=this.makeGoal(),this.wall=this.makeWall(),this.cones=this.makeCones(),this.dummy=this.makeDummy(),this.world.add(this.dummy,this.goal,this.wall,this.cones),this.cam=new $e(30,1,.05,90),this.orb={a:0,e:.2,d:5},this.to={...this.orb},this.tgt=new I(0,.85,0),this.look("day"),this.drag(),new ResizeObserver(()=>this.size()).observe(t),this.size(),this.last=0,this.loopN=0;let l=c=>{if(requestAnimationFrame(l),document.hidden||this.off||!this.el.isConnected){this.last=c;return}let h=Math.min(.05,(c-this.last)/1e3);this.last=c;let u=this.link;if(u){this.playing=!!u.running,this.speed=u.speed||1;let d=!!u.mirror!=!!this.flip;d!==!!this.mir&&this.mirror(d)}this.playing&&(this.time+=h*this.speed),this.draw(h)};requestAnimationFrame(l)}size(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.r.setSize(t,e),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}look(t){let e=Cg[t],i=this.s;this.lookName=t,i.background=new Wt(e.sky),i.fog=new To(e.sky,...e.fog),this.hemi.intensity=e.hemi[0],this.hemi.color.set(e.hemi[1]),this.hemi.groundColor.set(e.hemi[2]),this.sun.intensity=e.sun[0],this.sun.color.set(e.sun[1]),this.ground.material.map?.dispose(),this.ground.material.map=Pg(...e.ground,t==="studio"||t==="room"),this.ground.material.needsUpdate=!0}makeGoal(){let t=new Re,e=new on({color:"#fff",roughness:.5}),i=(o,a,l=.05)=>{let c=new I(...o),h=new I(...a),u=new Se(new $t(l,l,c.distanceTo(h),12),e);u.position.copy(c).add(h).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new I(0,1,0),h.clone().sub(c).normalize()),t.add(u)};i([-2.5,0,0],[-2.5,2,0]),i([2.5,0,0],[2.5,2,0]),i([-2.5,2,0],[2.5,2,0]),i([-2.5,0,1.2],[2.5,0,1.2],.03);let s=[];for(let o=0;o<=25;o++){let a=-2.5+o*.2;s.push(a,2,0,a,0,1.2)}for(let o=0;o<=11;o++){let a=o/11;s.push(-2.5,2-2*a,1.2*a,2.5,2-2*a,1.2*a)}for(let o of[-2.5,2.5])for(let a=1;a<=9;a++){let l=a/10;s.push(o,2-2*l,0,o,2-2*l,1.2*l)}let r=new pr(new Ee().setAttribute("position",new Jt(s,3)),new zs({color:"#fff",transparent:!0,opacity:.6}));return t.add(r),t}makeDummy(){let t=new Re,e=new on({color:"#e8622a",roughness:.7}),i=new on({color:"#2b3a48",roughness:.8}),s=(r,o,a,l=1,c=1)=>{let h=new Se(r,o);h.position.y=a,h.scale.set(l,1,c),h.castShadow=!0,t.add(h)};return s(new $t(.2,.23,.05,24),i,.025),s(new $t(.03,.03,.7,12),i,.38),s(new Fo(.19,.5,6,20),e,1.08,1.05,.5),s(new gi(.115,20,16),e,1.62),t}makeCones(){let t=new Re,e=new on({color:"#ff6a13",roughness:.6});for(let i of[-.6,.6]){let s=new Se(new Oo(.1,.26,20),e),r=new Se(new mi(.24,.02,.24),e);s.position.set(i,.14,0),r.position.set(i,.01,0),s.castShadow=!0,t.add(s,r)}return t}makeWall(){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d");e.fillStyle="#e9e2d6",e.fillRect(0,0,256,128);for(let r=0;r<8;r++)for(let o=-1;o<5;o++)e.fillStyle=["#c98a5e","#c28256","#cf9267"][(o*3+r*5+9)%3],e.fillRect(o*64+r%2*32+2,r*16+2,60,12);let i=new Ui(t);i.colorSpace=Ue;let s=new Se(new mi(3,1.1,.18),new on({map:i,roughness:.9}));return s.position.y=.55,s.castShadow=s.receiveShadow=!0,s}async get(t){if(this.cache[t])return this.cache[t];if(je[t])return this.cache[t]=Wu(je[t]);if(ia[t]){let s={};return await Promise.all(ia[t].need.map(async r=>s[r]=await this.load(r))),this.cache[t]=Ku(t,s)}let e=qu[t],i={...await this.load(e?e[0]:t),...e?e[1]:{}};return this.cache[t]=Yu(i,t)}async set(t){this.ask=t;let e=await this.get(t);this.ask===t&&(this.sk=e,this.key=t,this.time=0,this.loopN=0,this.goal.visible=!!(e.goal||e.gk),this.goal.position.z=e.gk?-1.1:e.goal||0,this.goal.position.x=e.goalX||0,this.dummy.visible=!!e.dummy,e.dummy&&this.dummy.position.set(e.dummy[0],0,e.dummy[1]),this.goal.scale.z=e.gk?-1:1,this.cones.visible=!!e.gate,e.gate&&(this.cones.position.z=e.gate),this.wall.visible=!!e.wall,this.props&&(this.world.remove(this.props),this.props.traverse(i=>{i.geometry?.dispose(),i.material?.dispose()})),this.props=Lg(e.props),this.world.add(this.props),this.ring.visible=!1,e.wall&&(this.wall.position.z=e.wall+.09),this.pts=[],this.camTo(e.view,!0),this.cap=null)}camTo(t,e){this.view=t;let i={side:[-1.42,.16,5],front:[-.32,.24,4.7],feet:[-.4,.62,2.15],back:[this.sk?.behind||2.85,.24,4.9],top:[-.02,1.36,5]}[t];[this.to.a,this.to.e,this.to.d]=i;let s=this.sk;s?.d&&(this.to.d*=s.d/5),s&&t===s.view&&(s.e&&(this.to.e=s.e),s.a&&(this.to.a=s.a)),e&&Object.assign(this.orb,this.to)}mirror(t){this.mir=t,this.world.scale.x=t?-1:1;let e=this.pl.root.children.at(-1).material.map;e.wrapS=Us,e.repeat.x=t?-1:1,e.needsUpdate=!0}drag(){let t=this.r.domElement;t.style.touchAction="pan-y";let e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY],t.setPointerCapture(i.pointerId)}),t.addEventListener("pointermove",i=>{e&&(this.to.a-=(i.clientX-e[0])*.009,i.pointerType==="mouse"&&(this.to.e=Math.max(.03,Math.min(1.4,this.to.e+(i.clientY-e[1])*.006))),e=[i.clientX,i.clientY])});for(let i of["pointerup","pointercancel"])t.addEventListener(i,()=>e=null)}draw(t){let e=this.sk;if(!e)return;let i=e.adv||e.f?0:.7,s=e.cyc+i,r=Math.floor(this.time/s),o=Math.min(1,(this.time-r*s)/e.cyc);r!==this.loopN&&(this.loopN=r,e.adv||(this.pts=[]));let a=o*e.n,l=Math.min(e.n-1,Math.floor(a)),c=a-l,h=e.frames[l],u=e.frames[l+1],d=(e.adv||0)*r,p=h.pel.clone().lerp(u.pel,c),g=h.q.map((P,B)=>P.clone().slerp(u.q[B],c));p.z+=d,this.pl.set(p,g),this.props?.tick(this.pl,o,e.cyc),this.ball.visible=!!h.ball;let _=null;if(h.ball){if(_=this.ball.position.copy(h.ball).lerp(u.ball,c),_.z+=d,this.ball.quaternion.copy(h.bq).slerp(u.bq,c),e.goal&&_.z>e.goal+.75){let B=_.z-e.goal-.75;_.z=e.goal+.75-Math.min(.5,B*.06),_.y=Math.max(.11,_.y-B*B*.02)}let P=h.fade+(u.fade-h.fade)*c;this.ball.scale.setScalar(Math.max(.001,P))}let m=this.mir?-1:1,f=e.adv?0:p.x*(e.f?.5:.85),x=this.view==="feet",y=e.goal?.45:e.wall?.6:e.gate>1?.5:0;this.want??=new I,this.want.set((e.adv?0:f)*m,x?.24:.86,p.z*(e.adv||!e.f?1:.5)+(x?.16:.12)+y),e.look&&!x&&this.want.set(e.look[0]*m,e.look[1],e.look[2]),r===0&&this.time<.05||Math.abs(this.want.z-this.tgt.z)>1.5?this.tgt.copy(this.want):this.tgt.lerp(this.want,1-Math.exp(-t*9));for(let P of["a","e","d"])this.orb[P]+=(this.to[P]-this.orb[P])*(1-Math.exp(-t*7));let{a:v,e:C}=this.orb,E=this.orb.d*(this.cam.aspect<1?1/Math.max(.62,this.cam.aspect):1);this.cam.position.set(this.tgt.x+Math.sin(v)*Math.cos(C)*E,Math.max(.08,this.tgt.y+Math.sin(C)*E),this.tgt.z+Math.cos(v)*Math.cos(C)*E),this.cam.lookAt(this.tgt),this.sun.position.set(this.tgt.x+2.4,5.6,this.tgt.z+2.6),this.sun.target.position.set(this.tgt.x,0,this.tgt.z),this.rim.position.set(this.tgt.x-3,3,this.tgt.z-4),this.rim.target.position.copy(this.tgt),this.ground.position.z=Math.round(this.tgt.z/sa)*sa;let R=this.ring;if(R.visible=!1,_)for(let[P,B]of e.hits||[]){let k=(o-P)*e.cyc;if(k<0&&e.f&&!e.adv&&(k+=e.cyc),k>=0&&k<.3){let W=k/.3;if(R.visible=!0,R.position.copy(_),R.position.x*=m,R.scale.setScalar(.13+W*.2),R.material.opacity=(1-W)*.95,R.quaternion.copy(this.cam.quaternion),e.goal&&e.hit!=null)R.position.set(0,.14,0);else if(!e.f){let Q=e.frames[Math.round(P*e.n)].ball;Q&&(R.position.copy(Q),R.position.z+=d,R.position.x*=m)}}}let A=this.trail;if(A.visible=this.trailOn&&!e.solver,A.visible&&this.playing){let P=e.side||(e.goal||e.wall||this.key==="thigh"?"R":null),B=this.pl.bones,k=B[18].position,W=B[11].position,Q=P?P==="L"?W:k:k.y>W.y?k:W;(this.pts??=[]).push([Q.x*m,Q.y,Q.z,Q===k?1:0]),this.pts.length>26&&this.pts.shift();let Z=[],nt=[],q=this.pts.length;for(let ot=1;ot<q;ot++){let dt=this.pts[ot-1],Mt=this.pts[ot];if(dt[3]!==Mt[3]||Math.hypot(dt[0]-Mt[0],dt[1]-Mt[1],dt[2]-Mt[2])>.35)continue;Z.push(...dt.slice(0,3),...Mt.slice(0,3));let Yt=(ot-1)/q,he=ot/q;nt.push(1,.48,.1,Yt*.9,1,.48,.1,he*.9)}A.geometry.dispose(),A.geometry=new Ee,A.geometry.setAttribute("position",new Jt(Z,3)),A.geometry.setAttribute("color",new Jt(nt,4))}let M=(e.caps||[]).filter(P=>o>=P[0]).pop(),b=M?typeof M[1]=="number"?this.steps?.[M[1]]||"":M[1]:"";b!==this.cap&&(this.cap=b,this.onCaption?.(b)),this.r.render(this.s,this.cam)}};var Qu={cel_a:{fps:30,hits:[],view:"front",w:79},cel_b:{fps:30,hits:[],view:"front",w:79},cel_c:{fps:30,hits:[],view:"front",w:79},def_a:{fps:30,hits:[],view:"front",w:79},def_b:{fps:30,hits:[],view:"front",w:79},gk_high:{fps:30,hits:[[.5063,"H"]],view:"front",gk:1,w:82},gk_low:{fps:30,hits:[[.5833,"H"]],view:"front",gk:1,w:82},jog:{fps:30,adv:2.2303,loop:1,view:"side",w:79},jug_a:{fps:30,hits:[[.073,"R"],[.2022,"R"],[.3371,"R"],[.441,"R"],[.5562,"L"],[.6938,"L"],[.8118,"L"],[.9382,"L"]],view:"side",foot:1,w:82},jug_b:{fps:30,hits:[[.1057,"L"],[.2846,"L"],[.4512,"L"],[.5976,"R"],[.748,"R"],[.9106,"R"]],view:"side",foot:1,w:82},jug_c:{fps:30,hits:[[.0867,"L"],[.2433,"L"],[.4,"L"],[.5067,"R"],[.6467,"R"],[.7667,"R"],[.9233,"R"]],view:"side",foot:1,w:82},pass_r:{fps:30,hits:[[.3537,"R"]],side:"R",view:"side",gate:5,w:82},pen_a:{fps:30,hits:[[.5047,"R"]],side:"R",view:"back",goal:11,w:82},pen_b:{fps:30,hits:[[.5,"R"]],side:"R",view:"back",goal:11,w:82},shot_a:{fps:30,hit:40,view:"side",goal:9,dir:[.9,4.2,17],w:79},shot_b:{fps:30,hit:42,view:"side",goal:9,dir:[-1,4.8,18],w:79},shot_c:{fps:30,hit:44,view:"side",goal:9,dir:[.6,2.2,17],w:79},shot_d:{fps:30,hits:[[.4828,"L"]],side:"L",view:"side",goal:9,w:82},sprint:{fps:30,adv:2.5516,loop:1,view:"side",w:79},step_r:{fps:30,hits:[[.1585,"R"],[.5671,"R"],[.872,"R"]],view:"front",w:82},stop:{fps:30,view:"side",w:79},throw:{fps:30,hits:[[.4762,"H"]],view:"side",w:82},turn:{fps:30,view:"front",w:79}};var ju=["position","normal","color","skinIndex","skinWeight","uv"];if(typeof document>"u")onmessage=n=>{let t=Pu(n.data),e=[...t,t.number],i=[],s=e.map(r=>{let o={index:new Uint32Array(r.index.array)};i.push(o.index.buffer);for(let a of ju)if(r.attributes[a]){let l=r.attributes[a];o[a]=[l.array,l.itemSize],i.push(l.array.buffer)}return o});postMessage(s,i)};else{let n=document.currentScript.src,t=n.replace(/[^/]*$/,""),e=()=>new Promise((r,o)=>{let a=new Worker(n),l=setTimeout(()=>o(new Error("slow")),6e4);a.onerror=o,a.onmessage=c=>{clearTimeout(l),a.terminate();let h=c.data.map(u=>{let d=new Ee;for(let p of ju)u[p]&&d.setAttribute(p,new Ie(u[p][0],u[p][1]));return d.setIndex(new Ie(u.index,1)),d});Lu("ikjon",h.slice(0,-1),h.at(-1)),r()},a.postMessage("ikjon")}),i=async r=>{let o=await fetch(t+"m/"+r+".bin");if(!o.ok)throw new Error(r);let a=new Int16Array(await o.arrayBuffer()),l=Qu[r],c=[],h=l.w>79?[]:void 0;for(let u=0;u<a.length;u+=l.w){let d=new Array(79);for(let p=0;p<79;p++)d[p]=a[u+p]/(p<3?1e3:32767);c.push(d),h&&h.push([a[u+79]/1e3,a[u+80]/1e3,a[u+81]/1e3])}return{...l,f:c,b:h}},s;window.IK3D={start:(r,o,a)=>s||=(async()=>{await e();let l=document.createElement("div");l.className="s3c",l.style.cssText="width:320px;height:240px";let c=new ra(l,{onCaption:r,load:i,dpr:1.75});return a&&c.look(a),c.r.domElement.addEventListener("webglcontextlost",()=>o&&o()),c})()}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
