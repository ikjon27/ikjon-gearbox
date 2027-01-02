(()=>{var qu=0,Dc=1,Yu=2;var Zh=1,nc=2,Kn=3,xi=0,Ke=1,$e=2,gi=0,ys=1,Uc=2,Nc=3,Fc=4,Zu=5,zi=100,Ju=101,$u=102,Ku=103,Qu=104,ju=200,td=201,ed=202,nd=203,La=204,Da=205,id=206,sd=207,rd=208,od=209,ad=210,ld=211,cd=212,hd=213,ud=214,Ua=0,Na=1,Fa=2,Ss=3,Oa=4,Ba=5,ka=6,za=7,Jh=0,dd=1,fd=2,_i=0,pd=1,md=2,gd=3,ic=4,_d=5,xd=6,yd=7,Oc="attached",vd="detached",$h=300,ws=301,Es=302,Ha=303,Va=304,Uo=306,Ts=1e3,Gi=1001,Ga=1002,on=1003,Md=1004;var Tr=1005;var Fn=1006,Jo=1007;var Wi=1008;var ei=1009,Kh=1010,Qh=1011,er=1012,sc=1013,Xi=1014,On=1015,cr=1016,rc=1017,oc=1018,As=1020,jh=35902,tu=1021,eu=1022,mn=1023,nu=1024,iu=1025,vs=1026,Rs=1027,su=1028,ac=1029,ru=1030,lc=1031;var cc=1033,Qr=33776,jr=33777,to=33778,eo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,Ja=37492,$a=37496,Ka=37808,Qa=37809,ja=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,no=36492,ul=36494,dl=36495,ou=36283,fl=36284,pl=36285,ml=36286;var io=2300,gl=2301,$o=2302,Bc=2400,kc=2401,zc=2402;var bd=3200,Sd=3201;var au=0,wd=1,mi="",Pe="srgb",Us="srgb-linear",No="linear",he="srgb";var ss=7680;var Hc=519,Ed=512,Td=513,Ad=514,lu=515,Rd=516,Cd=517,Id=518,Pd=519,Vc=35044;var Gc="300 es",jn=2e3,so=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,_l=180/Math.PI;function Ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Ld(n,t){return(n%t+t)%t}function Qo(n,t,e){return(1-e)*n+e*t}function Ws(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],x=s[1],v=s[4],b=s[7],R=s[2],T=s[5],A=s[8];return r[0]=o*_+a*x+l*R,r[3]=o*m+a*v+l*T,r[6]=o*p+a*b+l*A,r[1]=c*_+h*x+u*R,r[4]=c*m+h*v+u*T,r[7]=c*p+h*b+u*A,r[2]=d*_+f*x+g*R,r[5]=d*m+f*v+g*T,r[8]=d*p+f*b+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jo.makeScale(t,e)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new Bt;function cu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dd(){let n=ro("canvas");return n.style.display="block",n}var Wc={};function $s(n){n in Wc||(Wc[n]=!0,console.warn(n))}function Ud(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Nd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(n.r=ti(n.r),n.g=ti(n.g),n.b=ti(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mi?No:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xc=[.64,.33,.3,.6,.15,.06],qc=[.2126,.7152,.0722],Yc=[.3127,.329],Zc=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[Us]:{primaries:Xc,whitePoint:Yc,transfer:No,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:qc,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Xc,whitePoint:Yc,transfer:he,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:qc,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});var rs,xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=ro("canvas")),rs.width=t.width,rs.height=t.height;let i=rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ti(e[i]/255)*255):e[i]=ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ta(s[o].image)):r.push(ta(s[o]))}else r=ta(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bd=0,Qe=class n extends yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=Fn,o=Wi,a=mn,l=ei,c=n.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ns(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=$h;Qe.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(f+1)/2,R=(p+1)/2,T=(h+d)/4,A=(u+_)/4,P=(g+m)/4;return v>b&&v>R?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=A/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=P/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=P/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends yi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends yl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ao=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ie=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),T=Math.atan2(R,p*x);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let b=a*x;if(l=l*m+d*b,c=c*m+f*b,h=h*m+g*b,u=u*m+_*b,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new I,$c=new ie,vi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Rr.subVectors(this.max,Xs),os.subVectors(t.a,Xs),as.subVectors(t.b,Xs),ls.subVectors(t.c,Xs),ci.subVectors(as,os),hi.subVectors(ls,as),Di.subVectors(os,ls);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Di.z,Di.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Di.z,0,-Di.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Di.y,Di.x,0];return!na(e,os,as,ls,Rr)||(e=[1,0,0,0,1,0,0,0,1],!na(e,os,as,ls,Rr))?!1:(Cr.crossVectors(ci,hi),e=[Cr.x,Cr.y,Cr.z],na(e,os,as,ls,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new I,new I,new I,new I,new I,new I,new I,new I],Tn=new I,Ar=new vi,os=new I,as=new I,ls=new I,ci=new I,hi=new I,Di=new I,Xs=new I,Rr=new I,Cr=new I,Ui=new I;function na(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ui.fromArray(n,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),h=i.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kd=new vi,qs=new I,ia=new I,Mi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):kd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(ia)),this.expandByPoint(qs.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new I,sa=new I,Ir=new I,ui=new I,ra=new I,Pr=new I,oa=new I,nr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sa.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=ui.dot(this.direction),l=-ui.dot(Ir),c=ui.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sa).addScaledVector(Ir,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let i=Yn.dot(this.direction),s=Yn.dot(Yn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,i,s,r){ra.subVectors(e,t),Pr.subVectors(i,t),oa.crossVectors(ra,Pr);let o=this.direction.dot(oa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);let l=a*this.direction.dot(Pr.crossVectors(ui,Pr));if(l<0)return null;let c=a*this.direction.dot(ra.cross(ui));if(c<0||l+c>o)return null;let h=-a*ui.dot(oa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,Hd)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),di.crossVectors(i,sn),di.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),di.crossVectors(i,sn)),di.normalize(),Lr.crossVectors(sn,di),s[0]=di.x,s[4]=Lr.x,s[8]=sn.x,s[1]=di.y,s[5]=Lr.y,s[9]=sn.y,s[2]=di.z,s[6]=Lr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],x=i[3],v=i[7],b=i[11],R=i[15],T=s[0],A=s[4],P=s[8],S=s[12],M=s[1],C=s[5],B=s[9],O=s[13],V=s[2],J=s[6],q=s[10],nt=s[14],W=s[3],ot=s[7],ut=s[11],vt=s[15];return r[0]=o*T+a*M+l*V+c*W,r[4]=o*A+a*C+l*J+c*ot,r[8]=o*P+a*B+l*q+c*ut,r[12]=o*S+a*O+l*nt+c*vt,r[1]=h*T+u*M+d*V+f*W,r[5]=h*A+u*C+d*J+f*ot,r[9]=h*P+u*B+d*q+f*ut,r[13]=h*S+u*O+d*nt+f*vt,r[2]=g*T+_*M+m*V+p*W,r[6]=g*A+_*C+m*J+p*ot,r[10]=g*P+_*B+m*q+p*ut,r[14]=g*S+_*O+m*nt+p*vt,r[3]=x*T+v*M+b*V+R*W,r[7]=x*A+v*C+b*J+R*ot,r[11]=x*P+v*B+b*q+R*ut,r[15]=x*S+v*O+b*nt+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,b=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,R=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,T=e*x+i*v+s*b+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=x*A,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*A,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*A,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*A,t[4]=v*A,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=b*A,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*A,t[12]=R*A,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*A,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,x=l*c,v=l*h,b=l*u,R=i.x,T=i.y,A=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+b)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(d+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+v)*A,s[9]=(m-x)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let c=1/r,h=1/o,u=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=jn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===jn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===so)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=jn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,_;if(a===jn)g=(o+r)*u,_=-2*u;else if(a===so)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cs=new I,An=new Vt,zd=new I(0,0,0),Hd=new I(1,1,1),di=new I,Lr=new I,sn=new I,Kc=new Vt,Qc=new ie,gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vd=0,jc=new I,hs=new ie,Zn=new Vt,Dr=new I,Ys=new I,Gd=new I,Wd=new ie,th=new I(1,0,0),eh=new I(0,1,0),nh=new I(0,0,1),ih={type:"added"},Xd={type:"removed"},us={type:"childadded",child:null},aa={type:"childremoved",child:null},Fe=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new gn,i=new ie,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Bt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dr.copy(t):Dr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Ys,Dr,this.up):Zn.lookAt(Dr,Ys,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Zn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new I(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new I,Jn=new I,la=new I,$n=new I,ds=new I,fs=new I,sh=new I,ca=new I,ha=new I,ua=new I,da=new _e,fa=new _e,pa=new _e,Hi=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),Jn.subVectors(i,e),la.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Jn),l=Rn.dot(la),c=Jn.dot(Jn),h=Jn.dot(la),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,i),pa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(da,r.x),o.addScaledVector(fa,r.y),o.addScaledVector(pa,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),Jn.subVectors(t,e),Rn.cross(Jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ds.subVectors(s,i),fs.subVectors(r,i),ca.subVectors(t,i);let l=ds.dot(ca),c=fs.dot(ca);if(l<=0&&c<=0)return e.copy(i);ha.subVectors(t,s);let h=ds.dot(ha),u=fs.dot(ha);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ds,o);ua.subVectors(t,r);let f=ds.dot(ua),g=fs.dot(ua);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(fs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return sh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(sh,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(ds,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function ma(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=te.workingColorSpace){if(t=Ld(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ma(o,r,t+1/3),this.g=ma(o,r,t),this.b=ma(o,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let i=hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return te.fromWorkingColorSpace(He.copy(this),t),Math.round(Ne(He.r*255,0,255))*65536+Math.round(Ne(He.g*255,0,255))*256+Math.round(Ne(He.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(He.copy(this),e);let i=He.r,s=He.g,r=He.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Pe){te.fromWorkingColorSpace(He.copy(this),t);let e=He.r,i=He.g,s=He.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ur);let i=Qo(fi.h,Ur.h,e),s=Qo(fi.s,Ur.s,e),r=Qo(fi.l,Ur.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Ht;Ht.NAMES=hu;var qd=0,bi=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ns(),this.name="",this.blending=ys,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Da&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Cs=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new I,Nr=new yt,Ae=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ws(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}};var co=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ho=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yd=0,pn=new Vt,ga=new Fe,ps=new I,rn=new vi,Zs=new vi,Ie=new I,Ee=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cu(t)?ho:co)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(rn.min,Zs.min),rn.expandByPoint(Ie),Ie.addVectors(rn.max,Zs.max),rn.expandByPoint(Ie)):(rn.expandByPoint(Zs.min),rn.expandByPoint(Zs.max))}rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(t,c),Ie.add(ps)),s=Math.max(s,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new I,l[P]=new I;let c=new I,h=new I,u=new I,d=new yt,f=new yt,g=new yt,_=new I,m=new I;function p(P,S,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[P].add(_),a[S].add(_),a[M].add(_),l[P].add(m),l[S].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,S=x.length;P<S;++P){let M=x[P],C=M.start,B=M.count;for(let O=C,V=C+B;O<V;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new I,b=new I,R=new I,T=new I;function A(P){R.fromBufferAttribute(s,P),T.copy(R);let S=a[P];v.copy(S),v.sub(R.multiplyScalar(R.dot(S))).normalize(),b.crossVectors(T,S);let C=b.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,S=x.length;P<S;++P){let M=x[P],C=M.start,B=M.count;for(let O=C,V=C+B;O<V;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new Vt,Ni=new nr,Fr=new Mi,oh=new I,Or=new I,Br=new I,kr=new I,_a=new I,zr=new I,ah=new I,Hr=new I,Se=class extends Fe{constructor(t=new Ee,e=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(_a.fromBufferAttribute(u,t),o?zr.addScaledVector(_a,h):zr.addScaledVector(_a.sub(e),h))}e.add(zr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Fr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Fr,oh)===null||Ni.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(rh.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(rh),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,R=v;b<R;b+=3){let T=a.getX(b),A=a.getX(b+1),P=a.getX(b+2);s=Vr(this,p,t,i,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);s=Vr(this,o,t,i,c,h,u,x,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,R=v;b<R;b+=3){let T=b,A=b+1,P=b+2;s=Vr(this,p,t,i,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=m,v=m+1,b=m+2;s=Vr(this,o,t,i,c,h,u,x,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zd(n,t,e,i,s,r,o,a){let l;if(t.side===Ke?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;Hr.copy(a),Hr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Hr);return c<e.near||c>e.far?null:{distance:c,point:Hr.clone(),object:n}}function Vr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Or),n.getVertexPosition(l,Br),n.getVertexPosition(c,kr);let h=Zd(n,t,e,i,Or,Br,kr,ah);if(h){let u=new I;Hi.getBarycoord(ah,Or,Br,kr,u),s&&(h.uv=Hi.getInterpolatedAttribute(s,a,l,c,u,new yt)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,a,l,c,u,new yt)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Hi.getNormal(Or,Br,kr,d.normal),h.face=d,h.barycoord=u}return h}var ii=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(_,m,p,x,v,b,R,T,A,P,S){let M=b/A,C=R/P,B=b/2,O=R/2,V=T/2,J=A+1,q=P+1,nt=0,W=0,ot=new I;for(let ut=0;ut<q;ut++){let vt=ut*C-O;for(let Gt=0;Gt<J;Gt++){let ae=Gt*M-B;ot[_]=ae*x,ot[m]=vt*v,ot[p]=V,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[p]=T>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Gt/A),u.push(1-ut/P),nt+=1}}for(let ut=0;ut<P;ut++)for(let vt=0;vt<A;vt++){let Gt=d+vt+J*ut,ae=d+vt+J*(ut+1),Z=d+(vt+1)+J*(ut+1),rt=d+(vt+1)+J*ut;l.push(Gt,ae,rt),l.push(ae,Z,rt),W+=6}a.addGroup(f,W,S),f+=W,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ge(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function Jd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var $d={clone:Is,merge:Ge},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},uo=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new I,lh=new yt,ch=new yt,We=class extends uo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,lh,ch),e.subVectors(ch,lh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ms=-90,gs=1,Ml=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(ms,gs,t,e);s.layers=this.layers,this.add(s);let r=new We(ms,gs,t,e);r.layers=this.layers,this.add(r);let o=new We(ms,gs,t,e);o.layers=this.layers,this.add(o);let a=new We(ms,gs,t,e);a.layers=this.layers,this.add(a);let l=new We(ms,gs,t,e);l.layers=this.layers,this.add(l);let c=new We(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fo=class extends Qe{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bl=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:gi});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Fn),new Ml(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},xa=new I,jd=new I,tf=new Bt,Qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xa.subVectors(i,e).cross(jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(xa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tf.getNormalMatrix(t),s=this.coplanarPoint(xa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Mi,Gr=new I,ir=class{constructor(t=new Qn,e=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],x=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,m-f,b-p).normalize(),i[1].setComponents(l+r,d+c,m+f,b+p).normalize(),i[2].setComponents(l+o,d+h,m+g,b+x).normalize(),i[3].setComponents(l-o,d-h,m-g,b-x).normalize(),i[4].setComponents(l-a,d-u,m-_,b-v).normalize(),e===jn)i[5].setComponents(l+a,d+u,m+_,b+v).normalize();else if(e===so)i[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function du(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ef(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ps=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*d-o;for(let v=0;v<c;v++){let b=v*u-r;g.push(b,-x,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let v=x+c*p,b=x+c*(p+1),R=x+1+c*(p+1),T=x+1+c*p;f.push(v,b,T),f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,I0=`uniform float size;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:df,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:xf,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:Mf,color_fragment:bf,color_pars_fragment:Sf,color_pars_vertex:wf,color_vertex:Ef,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:If,emissivemap_fragment:Pf,emissivemap_pars_fragment:Lf,colorspace_fragment:Df,colorspace_pars_fragment:Uf,envmap_fragment:Nf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Of,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:Jf,envmap_vertex:kf,fog_vertex:zf,fog_pars_vertex:Hf,fog_fragment:Vf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:Yf,lights_pars_begin:Zf,lights_toon_fragment:$f,lights_toon_pars_fragment:Kf,lights_phong_fragment:Qf,lights_phong_pars_fragment:jf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:_p,morphtarget_pars_vertex:xp,morphtarget_vertex:yp,normal_fragment_begin:vp,normal_fragment_maps:Mp,normal_pars_fragment:bp,normal_pars_vertex:Sp,normal_vertex:wp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Ip,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:Up,dithering_pars_fragment:Np,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:kp,shadowmap_vertex:zp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Gp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:qp,specularmap_pars_fragment:Yp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:$p,transmission_pars_fragment:Kp,uv_pars_fragment:Qp,uv_pars_vertex:jp,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:o0,cube_frag:a0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:d0,equirect_frag:f0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:_0,meshlambert_vert:x0,meshlambert_frag:y0,meshmatcap_vert:v0,meshmatcap_frag:M0,meshnormal_vert:b0,meshnormal_frag:S0,meshphong_vert:w0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:I0,points_frag:P0,shadow_vert:L0,shadow_frag:D0,sprite_vert:U0,sprite_frag:N0},at={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Nn={basic:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ht(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ge([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ge([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Ht(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ge([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ge([at.points,at.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ge([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ge([at.common,at.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ge([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ge([at.sprite,at.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ge([at.common,at.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ge([at.lights,at.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Nn.physical={uniforms:Ge([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Wr={r:0,b:0,g:0},Oi=new gn,F0=new Vt;function O0(n,t,e,i,s,r,o){let a=new Ht(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1,b=g(x);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Uo)?(h===void 0&&(h=new Se(new ii(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Is(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(v.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(Oi)),h.material.toneMapped=te.getTransfer(b.colorSpace)!==he,(u!==b||d!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Se(new Ps(2,2),new Bn({name:"BackgroundMaterial",uniforms:Is(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=te.getTransfer(b.colorSpace)!==he,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Wr,uu(n)),i.buffers.color.setClear(Wr.r,Wr.g,Wr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m}}function B0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,C,B,O,V){let J=!1,q=u(O,B,C);r!==q&&(r=q,c(r.object)),J=f(M,O,B,V),J&&g(M,O,B,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,b(M,C,B,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,B){let O=B.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let J=V[C.id];J===void 0&&(J={},V[C.id]=J);let q=J[O];return q===void 0&&(q=d(l()),J[O]=q),q}function d(M){let C=[],B=[],O=[];for(let V=0;V<e;V++)C[V]=0,B[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,C,B,O){let V=r.attributes,J=C.attributes,q=0,nt=B.getAttributes();for(let W in nt)if(nt[W].location>=0){let ut=V[W],vt=J[W];if(vt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor)),ut===void 0||ut.attribute!==vt||vt&&ut.data!==vt.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(M,C,B,O){let V={},J=C.attributes,q=0,nt=B.getAttributes();for(let W in nt)if(nt[W].location>=0){let ut=J[W];ut===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));let vt={};vt.attribute=ut,ut&&ut.data&&(vt.data=ut.data),V[W]=vt,q++}r.attributes=V,r.attributesNum=q,r.index=O}function _(){let M=r.newAttributes;for(let C=0,B=M.length;C<B;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let B=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;B[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),V[M]!==C&&(n.vertexAttribDivisor(M,C),V[M]=C)}function x(){let M=r.newAttributes,C=r.enabledAttributes;for(let B=0,O=C.length;B<O;B++)C[B]!==M[B]&&(n.disableVertexAttribArray(B),C[B]=0)}function v(M,C,B,O,V,J,q){q===!0?n.vertexAttribIPointer(M,C,B,V,J):n.vertexAttribPointer(M,C,B,O,V,J)}function b(M,C,B,O){_();let V=O.attributes,J=B.getAttributes(),q=C.defaultAttributeValues;for(let nt in J){let W=J[nt];if(W.location>=0){let ot=V[nt];if(ot===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let ut=ot.normalized,vt=ot.itemSize,Gt=t.get(ot);if(Gt===void 0)continue;let ae=Gt.buffer,Z=Gt.type,rt=Gt.bytesPerElement,wt=Z===n.INT||Z===n.UNSIGNED_INT||ot.gpuType===sc;if(ot.isInterleavedBufferAttribute){let ct=ot.data,It=ct.stride,Ut=ot.offset;if(ct.isInstancedInterleavedBuffer){for(let Xt=0;Xt<W.locationSize;Xt++)p(W.location+Xt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Xt=0;Xt<W.locationSize;Xt++)m(W.location+Xt);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Xt=0;Xt<W.locationSize;Xt++)v(W.location+Xt,vt/W.locationSize,Z,ut,It*rt,(Ut+vt/W.locationSize*Xt)*rt,wt)}else{if(ot.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,ot.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let ct=0;ct<W.locationSize;ct++)v(W.location+ct,vt/W.locationSize,Z,ut,vt*rt,vt/W.locationSize*ct*rt,wt)}}else if(q!==void 0){let ut=q[nt];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(W.location,ut);break;case 3:n.vertexAttrib3fv(W.location,ut);break;case 4:n.vertexAttrib4fv(W.location,ut);break;default:n.vertexAttrib1fv(W.location,ut)}}}}x()}function R(){P();for(let M in i){let C=i[M];for(let B in C){let O=C[B];for(let V in O)h(O[V].object),delete O[V];delete C[B]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let B in C){let O=C[B];for(let V in O)h(O[V].object),delete O[V];delete C[B]}delete i[M.id]}function A(M){for(let C in i){let B=i[C];if(B[M.id]===void 0)continue;let O=B[M.id];for(let V in O)h(O[V].object),delete O[V];delete B[M.id]}}function P(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function k0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function z0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==mn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ei&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:R,maxSamples:T}}function H0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Qn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,v=x*4,b=p.clippingState||null;l.value=b,b=h(g,d,v,f);for(let R=0;R!==v;++R)b[R]=e[R];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=f;v!==_;++v,b+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function V0(n){let t=new WeakMap;function e(o,a){return a===Ha?o.mapping=ws:a===Va&&(o.mapping=Es),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ha||a===Va)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var po=class extends uo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xs=4,hh=[.125,.215,.35,.446,.526,.582],Vi=20,ya=new po,uh=new Ht,va=null,Ma=0,ba=0,Sa=!1,ki=(1+Math.sqrt(5))/2,_s=1/ki,dh=[new I(-ki,_s,0),new I(ki,_s,0),new I(-_s,0,ki),new I(_s,0,ki),new I(0,ki,-_s),new I(0,ki,_s),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){va=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(va,Ma,ba),this._renderer.xr.enabled=Sa,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),va=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:cr,format:mn,colorSpace:Us,depthBuffer:!1},s=fh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(r)),this._blurMaterial=W0(r,t,e)}return s}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,i,s){let a=new We(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(uh),h.toneMapping=_i,h.autoClear=!1;let f=new Cs({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Se(new ii,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(uh),_=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Xr(s,x*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ws||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ya)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dh[(s-r-1)%dh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Se(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let p=[],x=0;for(let A=0;A<Vi;++A){let P=A/_,S=Math.exp(-P*P/2);p.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let b=this._sizeLods[s],R=3*b*(s>v-xs?s-v+xs:0),T=4*(this._cubeSize-b);Xr(e,R,T,3*b,2*b),l.setRenderTarget(e),l.render(u,ya)}};function G0(n){let t=[],e=[],i=[],s=n,r=n-xs+1+hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-xs?l=hh[o-n+xs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),v=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,P=T>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(S,_*g*T),v.set(d,m*g*T);let M=[T,T,T,T,T,T];b.set(M,p*g*T)}let R=new Ee;R.setAttribute("position",new Ae(x,_)),R.setAttribute("uv",new Ae(v,m)),R.setAttribute("faceIndex",new Ae(b,p)),t.push(R),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fh(n,t,e){let i=new ni(n,t,e);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function W0(n,t,e){let i=new Float32Array(Vi),s=new I(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ph(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function mh(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function X0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ha||l===Va,h=l===ws||l===Es;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new mo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new mo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function q0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$s("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Y0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let v=0,b=x.length;v<b;v+=3){let R=x[v+0],T=x[v+1],A=x[v+2];d.push(R,T,T,A,A,R)}}else if(g!==void 0){let x=g.array;_=g.version;for(let v=0,b=x.length/3-1;v<b;v+=3){let R=v+0,T=v+1,A=v+2;d.push(R,T,T,A,A,R)}}else return;let m=new(cu(d)?ho:co)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Z0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function J0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $0(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let b=a.attributes.position.count*v,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*R*4*u),A=new ao(T,b,R,u);A.type=On,A.needsUpdate=!0;let P=v*4;for(let M=0;M<u;M++){let C=m[M],B=p[M],O=x[M],V=b*R*4*M;for(let J=0;J<C.count;J++){let q=J*P;f===!0&&(s.fromBufferAttribute(C,J),T[V+q+0]=s.x,T[V+q+1]=s.y,T[V+q+2]=s.z,T[V+q+3]=0),g===!0&&(s.fromBufferAttribute(B,J),T[V+q+4]=s.x,T[V+q+5]=s.y,T[V+q+6]=s.z,T[V+q+7]=0),_===!0&&(s.fromBufferAttribute(O,J),T[V+q+8]=s.x,T[V+q+9]=s.y,T[V+q+10]=s.z,T[V+q+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new yt(b,R)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function K0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var go=class extends Qe{constructor(t,e,i,s,r,o,a,l,c,h=vs){if(h!==vs&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vs&&(i=Xi),i===void 0&&h===Rs&&(i=As),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fu=new Qe,gh=new go(1,1),pu=new ao,mu=new vl,gu=new fo,_h=[],xh=[],yh=new Float32Array(16),vh=new Float32Array(9),Mh=new Float32Array(4);function Fs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ce(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fo(n,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Q0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Ce(e,t)}}function tm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Ce(e,t)}}function em(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Ce(e,t)}}function nm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,i))return;Mh.set(i),n.uniformMatrix2fv(this.addr,!1,Mh),Ce(e,i)}}function im(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,i))return;vh.set(i),n.uniformMatrix3fv(this.addr,!1,vh),Ce(e,i)}}function sm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,i))return;yh.set(i),n.uniformMatrix4fv(this.addr,!1,yh),Ce(e,i)}}function rm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function om(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Ce(e,t)}}function am(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Ce(e,t)}}function lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Ce(e,t)}}function cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Ce(e,t)}}function um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Ce(e,t)}}function dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Ce(e,t)}}function fm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gh.compareFunction=lu,r=gh):r=fu,e.setTexture2D(t||r,s)}function pm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mu,s)}function mm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gu,s)}function gm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pu,s)}function _m(n){switch(n){case 5126:return Q0;case 35664:return j0;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return om;case 35668:case 35672:return am;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(n,t){n.uniform1fv(this.addr,t)}function ym(n,t){let e=Fs(t,this.size,2);n.uniform2fv(this.addr,e)}function vm(n,t){let e=Fs(t,this.size,3);n.uniform3fv(this.addr,e)}function Mm(n,t){let e=Fs(t,this.size,4);n.uniform4fv(this.addr,e)}function bm(n,t){let e=Fs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sm(n,t){let e=Fs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wm(n,t){let e=Fs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Em(n,t){n.uniform1iv(this.addr,t)}function Tm(n,t){n.uniform2iv(this.addr,t)}function Am(n,t){n.uniform3iv(this.addr,t)}function Rm(n,t){n.uniform4iv(this.addr,t)}function Cm(n,t){n.uniform1uiv(this.addr,t)}function Im(n,t){n.uniform2uiv(this.addr,t)}function Pm(n,t){n.uniform3uiv(this.addr,t)}function Lm(n,t){n.uniform4uiv(this.addr,t)}function Dm(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fu,r[o])}function Um(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mu,r[o])}function Nm(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gu,r[o])}function Fm(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pu,r[o])}function Om(n){switch(n){case 5126:return xm;case 35664:return ym;case 35665:return vm;case 35666:return Mm;case 35674:return bm;case 35675:return Sm;case 35676:return wm;case 5124:case 35670:return Em;case 35667:case 35671:return Tm;case 35668:case 35672:return Am;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Im;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}var Sl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_m(e.type)}},wl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Om(e.type)}},El=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},wa=/(\w+)(\])?(\[|\.)?/g;function bh(n,t){n.seq.push(t),n.map[t.id]=t}function Bm(n,t,e){let i=n.name,s=i.length;for(wa.lastIndex=0;;){let r=wa.exec(i),o=wa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bh(e,c===void 0?new Sl(a,n,t):new wl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new El(a),bh(e,u)),e=u}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Bm(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Sh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var km=37297,zm=0;function Hm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wh=new Bt;function Vm(n){te._getMatrix(wh,te.workingColorSpace,n);let t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case No:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Eh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hm(n.getShaderSource(t),o)}else return s}function Gm(n,t){let e=Vm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wm(n,t){let e;switch(t){case pd:e="Linear";break;case md:e="Reinhard";break;case gd:e="Cineon";break;case ic:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case _d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qr=new I;function Xm(){te.getLuminanceCoefficients(qr);let n=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Ym(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zm(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ks(n){return n!==""}function Th(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(n){return n.replace(Jm,Km)}var $m=new Map;function Km(n,t){let e=zt[t];if(e===void 0){let i=$m.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tl(e)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(n){return n.replace(Qm,jm)}function jm(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function tg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===nc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function eg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ws:case Es:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ng(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Es&&(t="ENVMAP_MODE_REFRACTION"),t}function ig(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case dd:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function sg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function rg(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=tg(e),c=eg(e),h=ng(e),u=ig(e),d=sg(e),f=qm(e),g=Ym(r),_=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(m=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?zt.tonemapping_pars_fragment:"",e.toneMapping!==_i?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Xm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=Tl(o),o=Th(o,e),o=Ah(o,e),a=Tl(a),a=Th(a,e),a=Ah(a,e),o=Rh(o),a=Rh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+o,b=x+p+a,R=Sh(s,s.VERTEX_SHADER,v),T=Sh(s,s.FRAGMENT_SHADER,b);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(T).trim(),J=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,T);else{let nt=Eh(s,R,"vertex"),W=Eh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+nt+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||V==="")&&(q=!1);q&&(C.diagnostics={runnable:J,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(R),s.deleteShader(T),P=new bs(s,_),S=Zm(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,km)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var og=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Rl(t),e.set(t,i)),i}},Rl=class{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}};function ag(n,t,e,i,s,r,o){let a=new lo,l=new Al,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,B,O){let V=B.fog,J=O.geometry,q=S.isMeshStandardMaterial?B.environment:null,nt=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),W=nt&&nt.mapping===Uo?nt.image.height:null,ot=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ut=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,vt=ut!==void 0?ut.length:0,Gt=0;J.morphAttributes.position!==void 0&&(Gt=1),J.morphAttributes.normal!==void 0&&(Gt=2),J.morphAttributes.color!==void 0&&(Gt=3);let ae,Z,rt,wt;if(ot){let le=Nn[ot];ae=le.vertexShader,Z=le.fragmentShader}else ae=S.vertexShader,Z=S.fragmentShader,l.update(S),rt=l.getVertexShaderID(S),wt=l.getFragmentShaderID(S);let ct=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Xt=O.isBatchedMesh===!0,Me=!!S.map,Qt=!!S.matcap,we=!!nt,F=!!S.aoMap,dn=!!S.lightMap,Zt=!!S.bumpMap,Jt=!!S.normalMap,Rt=!!S.displacementMap,pe=!!S.emissiveMap,At=!!S.metalnessMap,E=!!S.roughnessMap,y=S.anisotropy>0,k=S.clearcoat>0,$=S.dispersion>0,j=S.iridescence>0,Y=S.sheen>0,Et=S.transmission>0,ht=y&&!!S.anisotropyMap,gt=k&&!!S.clearcoatMap,jt=k&&!!S.clearcoatNormalMap,it=k&&!!S.clearcoatRoughnessMap,_t=j&&!!S.iridescenceMap,Ct=j&&!!S.iridescenceThicknessMap,Pt=Y&&!!S.sheenColorMap,xt=Y&&!!S.sheenRoughnessMap,$t=!!S.specularMap,kt=!!S.specularColorMap,ue=!!S.specularIntensityMap,D=Et&&!!S.transmissionMap,lt=Et&&!!S.thicknessMap,X=!!S.gradientMap,K=!!S.alphaMap,pt=S.alphaTest>0,dt=!!S.alphaHash,Ft=!!S.extensions,be=_i;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(be=n.toneMapping);let ke={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:ae,fragmentShader:Z,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:wt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Us,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:Qt,envMap:we,envMapMode:we&&nt.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:dn,bumpMap:Zt,normalMap:Jt,displacementMap:d&&Rt,emissiveMap:pe,normalMapObjectSpace:Jt&&S.normalMapType===wd,normalMapTangentSpace:Jt&&S.normalMapType===au,metalnessMap:At,roughnessMap:E,anisotropy:y,anisotropyMap:ht,clearcoat:k,clearcoatMap:gt,clearcoatNormalMap:jt,clearcoatRoughnessMap:it,dispersion:$,iridescence:j,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:Y,sheenColorMap:Pt,sheenRoughnessMap:xt,specularMap:$t,specularColorMap:kt,specularIntensityMap:ue,transmission:Et,transmissionMap:D,thicknessMap:lt,gradientMap:X,opaque:S.transparent===!1&&S.blending===ys&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:pt,alphaHash:dt,combine:S.combine,mapUv:Me&&_(S.map.channel),aoMapUv:F&&_(S.aoMap.channel),lightMapUv:dn&&_(S.lightMap.channel),bumpMapUv:Zt&&_(S.bumpMap.channel),normalMapUv:Jt&&_(S.normalMap.channel),displacementMapUv:Rt&&_(S.displacementMap.channel),emissiveMapUv:pe&&_(S.emissiveMap.channel),metalnessMapUv:At&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:ht&&_(S.anisotropyMap.channel),clearcoatMapUv:gt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(S.sheenRoughnessMap.channel),specularMapUv:$t&&_(S.specularMap.channel),specularColorMapUv:kt&&_(S.specularColorMap.channel),specularIntensityMapUv:ue&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:lt&&_(S.thicknessMap.channel),alphaMapUv:K&&_(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Jt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(Me||K),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&te.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&te.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===$e,flipSided:S.side===Ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(M,S),v(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let M=g[S.type],C;if(M){let B=Nn[M];C=$d.clone(B.uniforms)}else C=S.uniforms;return C}function R(S,M){let C;for(let B=0,O=h.length;B<O;B++){let V=h[B];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new rg(n,M,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function lg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function cg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ih(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ph(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||cg),i.length>1&&i.sort(d||Ih),s.length>1&&s.sort(d||Ih)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function hg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ph,n.set(i,[o])):s>=r.length?(o=new Ph,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ug(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ht};break;case"SpotLight":e={position:new I,direction:new I,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function dg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var fg=0;function pg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function mg(n){let t=new ug,e=dg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new Vt,o=new Vt;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,v=0,b=0,R=0,T=0,A=0;c.sort(pg);for(let S=0,M=c.length;S<M;S++){let C=c[S],B=C.color,O=C.intensity,V=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*O,u+=B.g*O,d+=B.b*O;else if(C.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(C.sh.coefficients[q],O);A++}else if(C.isDirectionalLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let nt=C.shadow,W=e.get(C);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=C.shadow.matrix,x++}i.directional[f]=q,f++}else if(C.isSpotLight){let q=t.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(B).multiplyScalar(O),q.distance=V,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,i.spot[_]=q;let nt=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,nt.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=nt.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=J,b++}_++}else if(C.isRectAreaLight){let q=t.get(C);q.color.copy(B).multiplyScalar(O),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=q,m++}else if(C.isPointLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let nt=C.shadow,W=e.get(C);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,W.shadowCameraNear=nt.camera.near,W.shadowCameraFar=nt.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=q,g++}else if(C.isHemisphereLight){let q=t.get(C);q.skyColor.copy(C.color).multiplyScalar(O),q.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==b||P.numSpotMaps!==R||P.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=b,P.numSpotMaps=R,P.numLightProbes=A,i.version=fg++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let v=c[p];if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(v.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let b=i.hemi[_];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Lh(n){let t=new mg(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function gg(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lh(n),t.set(s,[a])):r>=o.length?(a=new Lh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cl=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`;function yg(n,t,e){let i=new ir,s=new yt,r=new yt,o=new _e,a=new Cl({depthPacking:Sd}),l=new Il,c={},h=e.maxTextureSize,u={[xi]:Ke,[Ke]:xi,[$e]:$e},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:_g,fragmentShader:xg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),B=n.state;B.setBlending(gi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=p!==Kn&&this.type===Kn,V=p===Kn&&this.type!==Kn;for(let J=0,q=T.length;J<q;J++){let nt=T[J],W=nt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||O===!0||V===!0){let vt=this.type!==Kn?{minFilter:on,magFilter:on}:{};W.map!==null&&W.map.dispose(),W.map=new ni(s.x,s.y,vt),W.map.texture.name=nt.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ut=W.getViewportCount();for(let vt=0;vt<ut;vt++){let Gt=W.getViewport(vt);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),B.viewport(o),W.updateMatrices(nt,vt),i=W.getFrustum(),b(A,P,W.camera,nt,this.type)}W.isPointLightShadow!==!0&&this.type===Kn&&x(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,C)};function x(T,A){let P=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ni(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,P,f,_,null)}function v(T,A,P,S){let M=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=M.uuid,O=A.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let J=V[O];J===void 0&&(J=M.clone(),V[O]=J,A.addEventListener("dispose",R)),M=J}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Kn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=n.properties.get(M);B.light=P}return M}function b(T,A,P,S,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Kn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let O=t.update(T),V=T.material;if(Array.isArray(V)){let J=O.groups;for(let q=0,nt=J.length;q<nt;q++){let W=J[q],ot=V[W.materialIndex];if(ot&&ot.visible){let ut=v(T,ot,S,M);T.onBeforeShadow(n,T,A,P,O,ut,W),n.renderBufferDirect(P,null,O,ut,T,W),T.onAfterShadow(n,T,A,P,O,ut,W)}}}else if(V.visible){let J=v(T,V,S,M);T.onBeforeShadow(n,T,A,P,O,J,null),n.renderBufferDirect(P,null,O,J,T,null),T.onAfterShadow(n,T,A,P,O,J,null)}}let B=T.children;for(let O=0,V=B.length;O<V;O++)b(B[O],A,P,S,M)}function R(T){T.target.removeEventListener("dispose",R);for(let P in c){let S=c[P],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var vg={[Ua]:Na,[Fa]:ka,[Oa]:za,[Ss]:Ba,[Na]:Ua,[ka]:Fa,[za]:Oa,[Ba]:Ss};function Mg(n,t){function e(){let D=!1,lt=new _e,X=null,K=new _e(0,0,0,0);return{setMask:function(pt){X!==pt&&!D&&(n.colorMask(pt,pt,pt,pt),X=pt)},setLocked:function(pt){D=pt},setClear:function(pt,dt,Ft,be,ke){ke===!0&&(pt*=be,dt*=be,Ft*=be),lt.set(pt,dt,Ft,be),K.equals(lt)===!1&&(n.clearColor(pt,dt,Ft,be),K.copy(lt))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function i(){let D=!1,lt=!1,X=null,K=null,pt=null;return{setReversed:function(dt){if(lt!==dt){let Ft=t.get("EXT_clip_control");lt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let be=pt;pt=null,this.setClear(be)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?ct(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(dt){X!==dt&&!D&&(n.depthMask(dt),X=dt)},setFunc:function(dt){if(lt&&(dt=vg[dt]),K!==dt){switch(dt){case Ua:n.depthFunc(n.NEVER);break;case Na:n.depthFunc(n.ALWAYS);break;case Fa:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Oa:n.depthFunc(n.EQUAL);break;case Ba:n.depthFunc(n.GEQUAL);break;case ka:n.depthFunc(n.GREATER);break;case za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=dt}},setLocked:function(dt){D=dt},setClear:function(dt){pt!==dt&&(lt&&(dt=1-dt),n.clearDepth(dt),pt=dt)},reset:function(){D=!1,X=null,K=null,pt=null,lt=!1}}}function s(){let D=!1,lt=null,X=null,K=null,pt=null,dt=null,Ft=null,be=null,ke=null;return{setTest:function(le){D||(le?ct(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(le){lt!==le&&!D&&(n.stencilMask(le),lt=le)},setFunc:function(le,wn,Wn){(X!==le||K!==wn||pt!==Wn)&&(n.stencilFunc(le,wn,Wn),X=le,K=wn,pt=Wn)},setOp:function(le,wn,Wn){(dt!==le||Ft!==wn||be!==Wn)&&(n.stencilOp(le,wn,Wn),dt=le,Ft=wn,be=Wn)},setLocked:function(le){D=le},setClear:function(le){ke!==le&&(n.clearStencil(le),ke=le)},reset:function(){D=!1,lt=null,X=null,K=null,pt=null,dt=null,Ft=null,be=null,ke=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,v=null,b=null,R=null,T=null,A=new Ht(0,0,0),P=0,S=!1,M=null,C=null,B=null,O=null,V=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=nt>=2);let ot=null,ut={},vt=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),ae=new _e().fromArray(vt),Z=new _e().fromArray(Gt);function rt(D,lt,X,K){let pt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(D,dt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<X;Ft++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(lt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return dt}let wt={};wt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(n.DEPTH_TEST),o.setFunc(Ss),Zt(!1),Jt(Dc),ct(n.CULL_FACE),F(gi);function ct(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function It(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ut(D,lt){return u[D]!==lt?(n.bindFramebuffer(D,lt),u[D]=lt,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Xt(D,lt){let X=f,K=!1;if(D){X=d.get(lt),X===void 0&&(X=[],d.set(lt,X));let pt=D.textures;if(X.length!==pt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Ft=pt.length;dt<Ft;dt++)X[dt]=n.COLOR_ATTACHMENT0+dt;X.length=pt.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function Me(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Qt={[zi]:n.FUNC_ADD,[Ju]:n.FUNC_SUBTRACT,[$u]:n.FUNC_REVERSE_SUBTRACT};Qt[Ku]=n.MIN,Qt[Qu]=n.MAX;let we={[ju]:n.ZERO,[td]:n.ONE,[ed]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[rd]:n.DST_COLOR,[id]:n.DST_ALPHA,[nd]:n.ONE_MINUS_SRC_COLOR,[Da]:n.ONE_MINUS_SRC_ALPHA,[od]:n.ONE_MINUS_DST_COLOR,[sd]:n.ONE_MINUS_DST_ALPHA,[ld]:n.CONSTANT_COLOR,[cd]:n.ONE_MINUS_CONSTANT_COLOR,[hd]:n.CONSTANT_ALPHA,[ud]:n.ONE_MINUS_CONSTANT_ALPHA};function F(D,lt,X,K,pt,dt,Ft,be,ke,le){if(D===gi){_===!0&&(It(n.BLEND),_=!1);return}if(_===!1&&(ct(n.BLEND),_=!0),D!==Zu){if(D!==m||le!==S){if((p!==zi||b!==zi)&&(n.blendEquation(n.FUNC_ADD),p=zi,b=zi),le)switch(D){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uc:n.blendFunc(n.ONE,n.ONE);break;case Nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,v=null,R=null,T=null,A.set(0,0,0),P=0,m=D,S=le}return}pt=pt||lt,dt=dt||X,Ft=Ft||K,(lt!==p||pt!==b)&&(n.blendEquationSeparate(Qt[lt],Qt[pt]),p=lt,b=pt),(X!==x||K!==v||dt!==R||Ft!==T)&&(n.blendFuncSeparate(we[X],we[K],we[dt],we[Ft]),x=X,v=K,R=dt,T=Ft),(be.equals(A)===!1||ke!==P)&&(n.blendColor(be.r,be.g,be.b,ke),A.copy(be),P=ke),m=D,S=!1}function dn(D,lt){D.side===$e?It(n.CULL_FACE):ct(n.CULL_FACE);let X=D.side===Ke;lt&&(X=!X),Zt(X),D.blending===ys&&D.transparent===!1?F(gi):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function Jt(D){D!==qu?(ct(n.CULL_FACE),D!==C&&(D===Dc?n.cullFace(n.BACK):D===Yu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),C=D}function Rt(D){D!==B&&(q&&n.lineWidth(D),B=D)}function pe(D,lt,X){D?(ct(n.POLYGON_OFFSET_FILL),(O!==lt||V!==X)&&(n.polygonOffset(lt,X),O=lt,V=X)):It(n.POLYGON_OFFSET_FILL)}function At(D){D?ct(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function E(D){D===void 0&&(D=n.TEXTURE0+J-1),ot!==D&&(n.activeTexture(D),ot=D)}function y(D,lt,X){X===void 0&&(ot===null?X=n.TEXTURE0+J-1:X=ot);let K=ut[X];K===void 0&&(K={type:void 0,texture:void 0},ut[X]=K),(K.type!==D||K.texture!==lt)&&(ot!==X&&(n.activeTexture(X),ot=X),n.bindTexture(D,lt||wt[D]),K.type=D,K.texture=lt)}function k(){let D=ut[ot];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function jt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){ae.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ae.copy(D))}function xt(D){Z.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function $t(D,lt){let X=c.get(lt);X===void 0&&(X=new WeakMap,c.set(lt,X));let K=X.get(D);K===void 0&&(K=n.getUniformBlockIndex(lt,D.name),X.set(D,K))}function kt(D,lt){let K=c.get(lt).get(D);l.get(lt)!==K&&(n.uniformBlockBinding(lt,K,D.__bindingPointIndex),l.set(lt,K))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,ut={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,v=null,b=null,R=null,T=null,A=new Ht(0,0,0),P=0,S=!1,M=null,C=null,B=null,O=null,V=null,ae.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:It,bindFramebuffer:Ut,drawBuffers:Xt,useProgram:Me,setBlending:F,setMaterial:dn,setFlipSided:Zt,setCullFace:Jt,setLineWidth:Rt,setPolygonOffset:pe,setScissorTest:At,activeTexture:E,bindTexture:y,unbindTexture:k,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:_t,texImage3D:Ct,updateUBOMapping:$t,uniformBlockBinding:kt,texStorage2D:jt,texStorage3D:it,texSubImage2D:Y,texSubImage3D:Et,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Pt,viewport:xt,reset:ue}}function Dh(n,t,e,i){let s=bg(i);switch(e){case tu:return n*t;case nu:return n*t;case iu:return n*t*2;case su:return n*t/s.components*s.byteLength;case ac:return n*t/s.components*s.byteLength;case ru:return n*t*2/s.components*s.byteLength;case lc:return n*t*2/s.components*s.byteLength;case eu:return n*t*3/s.components*s.byteLength;case mn:return n*t*4/s.components*s.byteLength;case cc:return n*t*4/s.components*s.byteLength;case Qr:case jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(n,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(n,8)*Math.max(t,8)/2;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case no:case ul:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ou:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(n){switch(n){case ei:case Kh:return{byteLength:1,components:1};case er:case Qh:case cr:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case Xi:case sc:case On:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Sg(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):ro("canvas")}function _(E,y,k){let $=1,j=At(E);if((j.width>k||j.height>k)&&($=k/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor($*j.width),Et=Math.floor($*j.height);u===void 0&&(u=g(Y,Et));let ht=y?g(Y,Et):u;return ht.width=Y,ht.height=Et,ht.getContext("2d").drawImage(E,0,0,Y,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Et+")."),ht}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(E,y,k,$,j=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=y;if(y===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8)),y===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),y===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8)),y===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),y===n.RGBA){let Et=j?No:te.getTransfer($);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=Et===he?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(E,y){let k;return E?y===null||y===Xi||y===As?k=n.DEPTH24_STENCIL8:y===On?k=n.DEPTH32F_STENCIL8:y===er&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Xi||y===As?k=n.DEPTH_COMPONENT24:y===On?k=n.DEPTH_COMPONENT32F:y===er&&(k=n.DEPTH_COMPONENT16),k}function R(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==on&&E.minFilter!==Fn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function A(E){let y=E.target;y.removeEventListener("dispose",A),M(y)}function P(E){let y=i.get(E);if(y.__webglInit===void 0)return;let k=E.source,$=d.get(k);if($){let j=$[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(E),Object.keys($).length===0&&d.delete(k)}i.remove(E)}function S(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let k=E.source,$=d.get(k);delete $[y.__cacheKey],o.memory.textures--}function M(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let j=0;j<y.__webglFramebuffer[$].length;j++)n.deleteFramebuffer(y.__webglFramebuffer[$][j]);else n.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)n.deleteFramebuffer(y.__webglFramebuffer[$]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=E.textures;for(let $=0,j=k.length;$<j;$++){let Y=i.get(k[$]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(k[$])}i.remove(E)}let C=0;function B(){C=0}function O(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function V(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function J(E,y){let k=i.get(E);if(E.isVideoTexture&&Rt(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,E,y);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+y)}function q(E,y){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Z(k,E,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+y)}function nt(E,y){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Z(k,E,y);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+y)}function W(E,y){let k=i.get(E);if(E.version>0&&k.__version!==E.version){rt(k,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y)}let ot={[Ts]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},ut={[on]:n.NEAREST,[Md]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Jo]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},vt={[Ed]:n.NEVER,[Pd]:n.ALWAYS,[Td]:n.LESS,[lu]:n.LEQUAL,[Ad]:n.EQUAL,[Id]:n.GEQUAL,[Rd]:n.GREATER,[Cd]:n.NOTEQUAL};function Gt(E,y){if(y.type===On&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Fn||y.magFilter===Jo||y.magFilter===Tr||y.magFilter===Wi||y.minFilter===Fn||y.minFilter===Jo||y.minFilter===Tr||y.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ot[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ot[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ot[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ut[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ut[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,vt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===on||y.minFilter!==Tr&&y.minFilter!==Wi||y.type===On&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ae(E,y){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let $=y.source,j=d.get($);j===void 0&&(j={},d.set($,j));let Y=V(y);if(Y!==E.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[Y].usedTimes++;let Et=j[E.__cacheKey];Et!==void 0&&(j[E.__cacheKey].usedTimes--,Et.usedTimes===0&&S(y)),E.__cacheKey=Y,E.__webglTexture=j[Y].texture}return k}function Z(E,y,k){let $=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=n.TEXTURE_3D);let j=ae(E,y),Y=y.source;e.bindTexture($,E.__webglTexture,n.TEXTURE0+k);let Et=i.get(Y);if(Y.version!==Et.__version||j===!0){e.activeTexture(n.TEXTURE0+k);let ht=te.getPrimaries(te.workingColorSpace),gt=y.colorSpace===mi?null:te.getPrimaries(y.colorSpace),jt=y.colorSpace===mi||ht===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let it=_(y.image,!1,s.maxTextureSize);it=pe(y,it);let _t=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),Pt=v(y.internalFormat,_t,Ct,y.colorSpace,y.isVideoTexture);Gt($,y);let xt,$t=y.mipmaps,kt=y.isVideoTexture!==!0,ue=Et.__version===void 0||j===!0,D=Y.dataReady,lt=R(y,it);if(y.isDepthTexture)Pt=b(y.format===Rs,y.type),ue&&(kt?e.texStorage2D(n.TEXTURE_2D,1,Pt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Pt,it.width,it.height,0,_t,Ct,null));else if(y.isDataTexture)if($t.length>0){kt&&ue&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,$t[0].width,$t[0].height);for(let X=0,K=$t.length;X<K;X++)xt=$t[X],kt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(n.TEXTURE_2D,X,Pt,xt.width,xt.height,0,_t,Ct,xt.data);y.generateMipmaps=!1}else kt?(ue&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,it.width,it.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,_t,Ct,it.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,it.width,it.height,0,_t,Ct,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){kt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Pt,$t[0].width,$t[0].height,it.depth);for(let X=0,K=$t.length;X<K;X++)if(xt=$t[X],y.format!==mn)if(_t!==null)if(kt){if(D)if(y.layerUpdates.size>0){let pt=Dh(xt.width,xt.height,y.format,y.type);for(let dt of y.layerUpdates){let Ft=xt.data.subarray(dt*pt/xt.data.BYTES_PER_ELEMENT,(dt+1)*pt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,dt,xt.width,xt.height,1,_t,Ft)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,it.depth,_t,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Pt,xt.width,xt.height,it.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,it.depth,_t,Ct,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Pt,xt.width,xt.height,it.depth,0,_t,Ct,xt.data)}else{kt&&ue&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,$t[0].width,$t[0].height);for(let X=0,K=$t.length;X<K;X++)xt=$t[X],y.format!==mn?_t!==null?kt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(n.TEXTURE_2D,X,Pt,xt.width,xt.height,0,_t,Ct,xt.data)}else if(y.isDataArrayTexture)if(kt){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Pt,it.width,it.height,it.depth),D)if(y.layerUpdates.size>0){let X=Dh(it.width,it.height,y.format,y.type);for(let K of y.layerUpdates){let pt=it.data.subarray(K*X/it.data.BYTES_PER_ELEMENT,(K+1)*X/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,_t,Ct,pt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Ct,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,it.width,it.height,it.depth,0,_t,Ct,it.data);else if(y.isData3DTexture)kt?(ue&&e.texStorage3D(n.TEXTURE_3D,lt,Pt,it.width,it.height,it.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Ct,it.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,it.width,it.height,it.depth,0,_t,Ct,it.data);else if(y.isFramebufferTexture){if(ue)if(kt)e.texStorage2D(n.TEXTURE_2D,lt,Pt,it.width,it.height);else{let X=it.width,K=it.height;for(let pt=0;pt<lt;pt++)e.texImage2D(n.TEXTURE_2D,pt,Pt,X,K,0,_t,Ct,null),X>>=1,K>>=1}}else if($t.length>0){if(kt&&ue){let X=At($t[0]);e.texStorage2D(n.TEXTURE_2D,lt,Pt,X.width,X.height)}for(let X=0,K=$t.length;X<K;X++)xt=$t[X],kt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,_t,Ct,xt):e.texImage2D(n.TEXTURE_2D,X,Pt,_t,Ct,xt);y.generateMipmaps=!1}else if(kt){if(ue){let X=At(it);e.texStorage2D(n.TEXTURE_2D,lt,Pt,X.width,X.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Ct,it)}else e.texImage2D(n.TEXTURE_2D,0,Pt,_t,Ct,it);m(y)&&p($),Et.__version=Y.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function rt(E,y,k){if(y.image.length!==6)return;let $=ae(E,y),j=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let Y=i.get(j);if(j.version!==Y.__version||$===!0){e.activeTexture(n.TEXTURE0+k);let Et=te.getPrimaries(te.workingColorSpace),ht=y.colorSpace===mi?null:te.getPrimaries(y.colorSpace),gt=y.colorSpace===mi||Et===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let jt=y.isCompressedTexture||y.image[0].isCompressedTexture,it=y.image[0]&&y.image[0].isDataTexture,_t=[];for(let K=0;K<6;K++)!jt&&!it?_t[K]=_(y.image[K],!0,s.maxCubemapSize):_t[K]=it?y.image[K].image:y.image[K],_t[K]=pe(y,_t[K]);let Ct=_t[0],Pt=r.convert(y.format,y.colorSpace),xt=r.convert(y.type),$t=v(y.internalFormat,Pt,xt,y.colorSpace),kt=y.isVideoTexture!==!0,ue=Y.__version===void 0||$===!0,D=j.dataReady,lt=R(y,Ct);Gt(n.TEXTURE_CUBE_MAP,y);let X;if(jt){kt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,$t,Ct.width,Ct.height);for(let K=0;K<6;K++){X=_t[K].mipmaps;for(let pt=0;pt<X.length;pt++){let dt=X[pt];y.format!==mn?Pt!==null?kt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,dt.width,dt.height,Pt,dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,$t,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,dt.width,dt.height,Pt,xt,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,$t,dt.width,dt.height,0,Pt,xt,dt.data)}}}else{if(X=y.mipmaps,kt&&ue){X.length>0&&lt++;let K=At(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,$t,K.width,K.height)}for(let K=0;K<6;K++)if(it){kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,_t[K].width,_t[K].height,Pt,xt,_t[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,_t[K].width,_t[K].height,0,Pt,xt,_t[K].data);for(let pt=0;pt<X.length;pt++){let Ft=X[pt].image[K].image;kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Ft.width,Ft.height,Pt,xt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,$t,Ft.width,Ft.height,0,Pt,xt,Ft.data)}}else{kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pt,xt,_t[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,Pt,xt,_t[K]);for(let pt=0;pt<X.length;pt++){let dt=X[pt];kt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Pt,xt,dt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,$t,Pt,xt,dt.image[K])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),Y.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function wt(E,y,k,$,j,Y){let Et=r.convert(k.format,k.colorSpace),ht=r.convert(k.type),gt=v(k.internalFormat,Et,ht,k.colorSpace),jt=i.get(y),it=i.get(k);if(it.__renderTarget=y,!jt.__hasExternalTextures){let _t=Math.max(1,y.width>>Y),Ct=Math.max(1,y.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,gt,_t,Ct,y.depth,0,Et,ht,null):e.texImage2D(j,Y,gt,_t,Ct,0,Et,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Jt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,j,it.__webglTexture,0,Zt(y)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,j,it.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(E,y,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let $=y.depthTexture,j=$&&$.isDepthTexture?$.type:null,Y=b(y.stencilBuffer,j),Et=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Zt(y);Jt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Y,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,E)}else{let $=y.textures;for(let j=0;j<$.length;j++){let Y=$[j],Et=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),gt=v(Y.internalFormat,Et,ht,Y.colorSpace),jt=Zt(y);k&&Jt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,gt,y.width,y.height):Jt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt,gt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,gt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let j=$.__webglTexture,Y=Zt(y);if(y.depthTexture.format===vs)Jt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(y.depthTexture.format===Rs)Jt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ut(E){let y=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=$}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");It(y.__webglFramebuffer,E)}else if(k){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=n.createRenderbuffer(),ct(y.__webglDepthbuffer[$],E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ct(y.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(E,y,k){let $=i.get(E);y!==void 0&&wt($.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ut(E)}function Me(E){let y=E.texture,k=i.get(E),$=i.get(y);E.addEventListener("dispose",A);let j=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Et=j.length>1;if(Et||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=y.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[ht]=[];for(let gt=0;gt<y.mipmaps.length;gt++)k.__webglFramebuffer[ht][gt]=n.createFramebuffer()}else k.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)k.__webglFramebuffer[ht]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Et)for(let ht=0,gt=j.length;ht<gt;ht++){let jt=i.get(j[ht]);jt.__webglTexture===void 0&&(jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&Jt(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ht=0;ht<j.length;ht++){let gt=j[ht];k.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ht]);let jt=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),_t=v(gt.internalFormat,jt,it,gt.colorSpace,E.isXRRenderTarget===!0),Ct=Zt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,_t,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,k.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)wt(k.__webglFramebuffer[ht][gt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else wt(k.__webglFramebuffer[ht],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ht=0,gt=j.length;ht<gt;ht++){let jt=j[ht],it=i.get(jt);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Gt(n.TEXTURE_2D,jt),wt(k.__webglFramebuffer,E,jt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m(jt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,$.__webglTexture),Gt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)wt(k.__webglFramebuffer[gt],E,y,n.COLOR_ATTACHMENT0,ht,gt);else wt(k.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,ht,0);m(y)&&p(ht),e.unbindTexture()}E.depthBuffer&&Ut(E)}function Qt(E){let y=E.textures;for(let k=0,$=y.length;k<$;k++){let j=y[k];if(m(j)){let Y=x(E),Et=i.get(j).__webglTexture;e.bindTexture(Y,Et),p(Y),e.unbindTexture()}}}let we=[],F=[];function dn(E){if(E.samples>0){if(Jt(E)===!1){let y=E.textures,k=E.width,$=E.height,j=n.COLOR_BUFFER_BIT,Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(E),ht=y.length>1;if(ht)for(let gt=0;gt<y.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let gt=0;gt<y.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[gt]);let jt=i.get(y[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,k,$,0,0,k,$,j,n.NEAREST),l===!0&&(we.length=0,F.length=0,we.push(n.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(we.push(Y),F.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<y.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[gt]);let jt=i.get(y[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Zt(E){return Math.min(s.maxSamples,E.samples)}function Jt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Rt(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function pe(E,y){let k=E.colorSpace,$=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Us&&k!==mi&&(te.getTransfer(k)===he?($!==mn||j!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function At(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=W,this.rebindTextures=Xt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Jt}function wg(n,t){function e(i,s=mi){let r,o=te.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===er)return n.UNSIGNED_SHORT;if(i===sc)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===cr)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===eu)return n.RGB;if(i===mn)return n.RGBA;if(i===nu)return n.LUMINANCE;if(i===iu)return n.LUMINANCE_ALPHA;if(i===vs)return n.DEPTH_COMPONENT;if(i===Rs)return n.DEPTH_STENCIL;if(i===su)return n.RED;if(i===ac)return n.RED_INTEGER;if(i===ru)return n.RG;if(i===lc)return n.RG_INTEGER;if(i===cc)return n.RGBA_INTEGER;if(i===Qr||i===jr||i===to||i===eo)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wa||i===Xa||i===qa||i===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===Ja||i===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===Ja)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$a)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ka||i===Qa||i===ja||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ka)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ja)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===il)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===no||i===ul||i===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===no)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===fl||i===pl||i===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===no)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Pl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Bn({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Ps(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends yi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Ll,m=e.getContextAttributes(),p=null,x=null,v=[],b=[],R=new yt,T=null,A=new We;A.viewport=new _e;let P=new We;P.viewport=new _e;let S=[A,P],M=new Pl,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Qs,v[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Qs,v[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Qs,v[Z]=rt),rt.getHandSpace()};function O(Z){let rt=b.indexOf(Z.inputSource);if(rt===-1)return;let wt=v[rt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<v.length;Z++){let rt=b[Z];rt!==null&&(b[Z]=null,v[Z].disconnect(rt))}C=null,B=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ni(f.framebufferWidth,f.framebufferHeight,{format:mn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,wt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Rs:vs,wt=m.stencil?As:Xi);let It={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new ni(d.textureWidth,d.textureHeight,{format:mn,type:ei,depthTexture:new go(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(Z){for(let rt=0;rt<Z.removed.length;rt++){let wt=Z.removed[rt],ct=b.indexOf(wt);ct>=0&&(b[ct]=null,v[ct].disconnect(wt))}for(let rt=0;rt<Z.added.length;rt++){let wt=Z.added[rt],ct=b.indexOf(wt);if(ct===-1){for(let Ut=0;Ut<v.length;Ut++)if(Ut>=b.length){b.push(wt),ct=Ut;break}else if(b[Ut]===null){b[Ut]=wt,ct=Ut;break}if(ct===-1)break}let It=v[ct];It&&It.connect(wt)}}let q=new I,nt=new I;function W(Z,rt,wt){q.setFromMatrixPosition(rt.matrixWorld),nt.setFromMatrixPosition(wt.matrixWorld);let ct=q.distanceTo(nt),It=rt.projectionMatrix.elements,Ut=wt.projectionMatrix.elements,Xt=It[14]/(It[10]-1),Me=It[14]/(It[10]+1),Qt=(It[9]+1)/It[5],we=(It[9]-1)/It[5],F=(It[8]-1)/It[0],dn=(Ut[8]+1)/Ut[0],Zt=Xt*F,Jt=Xt*dn,Rt=ct/(-F+dn),pe=Rt*-F;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(pe),Z.translateZ(Rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),It[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let At=Xt+Rt,E=Me+Rt,y=Zt-pe,k=Jt+(ct-pe),$=Qt*Me/E*At,j=we*Me/E*At;Z.projectionMatrix.makePerspective(y,k,$,j,At,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ot(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,wt=Z.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),M.near=P.near=A.near=rt,M.far=P.far=A.far=wt,(C!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,B=M.far),A.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let ct=Z.parent,It=M.cameras;ot(M,ct);for(let Ut=0;Ut<It.length;Ut++)ot(It[Ut],ct);It.length===2?W(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),ut(Z,M,ct)};function ut(Z,rt,wt){wt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_l*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let vt=null;function Gt(Z,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;wt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Ut=0;Ut<wt.length;Ut++){let Xt=wt[Ut],Me=null;if(f!==null)Me=f.getViewport(Xt);else{let we=u.getViewSubImage(d,Xt);Me=we.viewport,Ut===0&&(t.setRenderTargetTextures(x,we.colorTexture,d.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(x))}let Qt=S[Ut];Qt===void 0&&(Qt=new We,Qt.layers.enable(Ut),Qt.viewport=new _e,S[Ut]=Qt),Qt.matrix.fromArray(Xt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Xt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Me.x,Me.y,Me.width,Me.height),Ut===0&&(M.matrix.copy(Qt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(Qt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Ut=u.getDepthInformation(wt[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let wt=0;wt<v.length;wt++){let ct=b[wt],It=v[wt];ct!==null&&It!==void 0&&It.update(ct,rt,c||o)}vt&&vt(Z,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let ae=new du;ae.setAnimationLoop(Gt),this.setAnimationLoop=function(Z){vt=Z},this.dispose=function(){}}},Bi=new gn,Rg=new Vt;function Cg(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,uu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),v=x.envMap,b=x.envMapRotation;v&&(m.envMap.value=v,Bi.copy(b),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Bi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ig(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let b=v.program;i.uniformBlockBinding(x,b)}function c(x,v){let b=s[x.id];b===void 0&&(g(x),b=h(x),s[x.id]=b,x.addEventListener("dispose",m));let R=v.program;i.updateUBOMapping(x,R);let T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){let v=u();x.__bindingPointIndex=v;let b=n.createBuffer(),R=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],b=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=b.length;T<A;T++){let P=Array.isArray(b[T])?b[T]:[b[T]];for(let S=0,M=P.length;S<M;S++){let C=P[S];if(f(C,T,S,R)===!0){let B=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],V=0;for(let J=0;J<O.length;J++){let q=O[J],nt=_(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,B+V,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,V),V+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,v,b,R){let T=x.value,A=v+"_"+b;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let P=R[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(x){let v=x.uniforms,b=0,R=16;for(let A=0,P=v.length;A<P;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,C=S.length;M<C;M++){let B=S[M],O=Array.isArray(B.value)?B.value:[B.value];for(let V=0,J=O.length;V<J;V++){let q=O[V],nt=_(q),W=b%R,ot=W%nt.boundary,ut=W+ot;b+=ot,ut!==0&&R-ut<nt.storage&&(b+=R-ut),B.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=nt.storage}}}let T=b%R;return T>0&&(b+=R-T),x.__size=b,x.__cache={},this}function _(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var _o=class{constructor(t={}){let{canvas:e=Dd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,x=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=_i,this.toneMappingExposure=1;let b=this,R=!1,T=0,A=0,P=null,S=-1,M=null,C=new _e,B=new _e,O=null,V=new Ht(0),J=0,q=e.width,nt=e.height,W=1,ot=null,ut=null,vt=new _e(0,0,q,nt),Gt=new _e(0,0,q,nt),ae=!1,Z=new ir,rt=!1,wt=!1,ct=new Vt,It=new Vt,Ut=new I,Xt=new _e,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function we(){return P===null?W:1}let F=i;function dn(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),F===null){let U="webgl2";if(F=dn(U,w),F===null)throw dn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Zt,Jt,Rt,pe,At,E,y,k,$,j,Y,Et,ht,gt,jt,it,_t,Ct,Pt,xt,$t,kt,ue,D;function lt(){Zt=new q0(F),Zt.init(),kt=new wg(F,Zt),Jt=new z0(F,Zt,t,kt),Rt=new Mg(F,Zt),Jt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),pe=new J0(F),At=new lg,E=new Sg(F,Zt,Rt,At,Jt,kt,pe),y=new V0(b),k=new X0(b),$=new ef(F),ue=new B0(F,$),j=new Y0(F,$,pe,ue),Y=new K0(F,j,$,pe),Pt=new $0(F,Jt,E),it=new H0(At),Et=new ag(b,y,k,Zt,Jt,ue,it),ht=new Cg(b,At),gt=new hg,jt=new gg(Zt),Ct=new O0(b,y,k,Rt,Y,f,l),_t=new yg(b,Y,Jt),D=new Ig(F,pe,Jt,Rt),xt=new k0(F,Zt,pe),$t=new Z0(F,Zt,pe),pe.programs=Et.programs,b.capabilities=Jt,b.extensions=Zt,b.properties=At,b.renderLists=gt,b.shadowMap=_t,b.state=Rt,b.info=pe}lt();let X=new Dl(b,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,nt,!1))},this.getSize=function(w){return w.set(q,nt)},this.setSize=function(w,U,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,nt=U,e.width=Math.floor(w*W),e.height=Math.floor(U*W),z===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(q*W,nt*W).floor()},this.setDrawingBufferSize=function(w,U,z){q=w,nt=U,W=z,e.width=Math.floor(w*z),e.height=Math.floor(U*z),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,U,z,H){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,U,z,H),Rt.viewport(C.copy(vt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,U,z,H){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,U,z,H),Rt.scissor(B.copy(Gt).multiplyScalar(W).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){Rt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(w=!0,U=!0,z=!0){let H=0;if(w){let N=!1;if(P!==null){let st=P.texture.format;N=st===cc||st===lc||st===ac}if(N){let st=P.texture.type,ft=st===ei||st===Xi||st===er||st===As||st===rc||st===oc,Mt=Ct.getClearColor(),bt=Ct.getClearAlpha(),Dt=Mt.r,Ot=Mt.g,St=Mt.b;ft?(g[0]=Dt,g[1]=Ot,g[2]=St,g[3]=bt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Dt,_[1]=Ot,_[2]=St,_[3]=bt,F.clearBufferiv(F.COLOR,0,_))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT),z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),gt.dispose(),jt.dispose(),At.dispose(),y.dispose(),k.dispose(),Y.dispose(),ue.dispose(),D.dispose(),Et.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ec),X.removeEventListener("sessionend",Tc),Li.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=pe.autoReset,U=_t.enabled,z=_t.autoUpdate,H=_t.needsUpdate,N=_t.type;lt(),pe.autoReset=w,_t.enabled=U,_t.autoUpdate=z,_t.needsUpdate=H,_t.type=N}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ft(w){let U=w.target;U.removeEventListener("dispose",Ft),be(U)}function be(w){ke(w),At.remove(w)}function ke(w){let U=At.get(w).programs;U!==void 0&&(U.forEach(function(z){Et.releaseProgram(z)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,z,H,N,st){U===null&&(U=Me);let ft=N.isMesh&&N.matrixWorld.determinant()<0,Mt=Gu(w,U,z,H,N);Rt.setMaterial(H,ft);let bt=z.index,Dt=1;if(H.wireframe===!0){if(bt=j.getWireframeAttribute(z),bt===void 0)return;Dt=2}let Ot=z.drawRange,St=z.attributes.position,ne=Ot.start*Dt,de=(Ot.start+Ot.count)*Dt;st!==null&&(ne=Math.max(ne,st.start*Dt),de=Math.min(de,(st.start+st.count)*Dt)),bt!==null?(ne=Math.max(ne,0),de=Math.min(de,bt.count)):St!=null&&(ne=Math.max(ne,0),de=Math.min(de,St.count));let me=de-ne;if(me<0||me===1/0)return;ue.setup(N,H,Mt,z,bt);let Ze,se=xt;if(bt!==null&&(Ze=$.get(bt),se=$t,se.setIndex(Ze)),N.isMesh)H.wireframe===!0?(Rt.setLineWidth(H.wireframeLinewidth*we()),se.setMode(F.LINES)):se.setMode(F.TRIANGLES);else if(N.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),Rt.setLineWidth(Tt*we()),N.isLineSegments?se.setMode(F.LINES):N.isLineLoop?se.setMode(F.LINE_LOOP):se.setMode(F.LINE_STRIP)}else N.isPoints?se.setMode(F.POINTS):N.isSprite&&se.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)se.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))se.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Tt=N._multiDrawStarts,Xn=N._multiDrawCounts,re=N._multiDrawCount,En=bt?$.get(bt).bytesPerElement:1,is=At.get(H).currentProgram.getUniforms();for(let nn=0;nn<re;nn++)is.setValue(F,"_gl_DrawID",nn),se.render(Tt[nn]/En,Xn[nn])}else if(N.isInstancedMesh)se.renderInstances(ne,me,N.count);else if(z.isInstancedBufferGeometry){let Tt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Xn=Math.min(z.instanceCount,Tt);se.renderInstances(ne,me,Xn)}else se.render(ne,me)};function le(w,U,z){w.transparent===!0&&w.side===$e&&w.forceSinglePass===!1?(w.side=Ke,w.needsUpdate=!0,Er(w,U,z),w.side=xi,w.needsUpdate=!0,Er(w,U,z),w.side=$e):Er(w,U,z)}this.compile=function(w,U,z=null){z===null&&(z=w),p=jt.get(z),p.init(U),v.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==z&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let H=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let st=N.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){let Mt=st[ft];le(Mt,z,N),H.add(Mt)}else le(st,z,N),H.add(st)}),v.pop(),p=null,H},this.compileAsync=function(w,U,z=null){let H=this.compile(w,U,z);return new Promise(N=>{function st(){if(H.forEach(function(ft){At.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){N(w);return}setTimeout(st,10)}Zt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let wn=null;function Wn(w){wn&&wn(w)}function Ec(){Li.stop()}function Tc(){Li.start()}let Li=new du;Li.setAnimationLoop(Wn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(w){wn=w,X.setAnimationLoop(w),w===null?Li.stop():Li.start()},X.addEventListener("sessionstart",Ec),X.addEventListener("sessionend",Tc),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,U,P),p=jt.get(w,v.length),p.init(U),v.push(p),It.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(It),wt=this.localClippingEnabled,rt=it.init(this.clippingPlanes,wt),m=gt.get(w,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){let st=b.xr.getDepthSensingMesh();st!==null&&Zo(st,U,-1/0,b.sortObjects)}Zo(w,U,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ot,ut),Qt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Qt&&Ct.addToRenderList(m,w),this.info.render.frame++,rt===!0&&it.beginShadows();let z=p.state.shadowsArray;_t.render(z,w,U),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let st=U.cameras;if(N.length>0)for(let ft=0,Mt=st.length;ft<Mt;ft++){let bt=st[ft];Rc(H,N,w,bt)}Qt&&Ct.render(w);for(let ft=0,Mt=st.length;ft<Mt;ft++){let bt=st[ft];Ac(m,w,bt,bt.viewport)}}else N.length>0&&Rc(H,N,w,U),Qt&&Ct.render(w),Ac(m,w,U);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(b,w,U),ue.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],rt===!0&&it.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Zo(w,U,z,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){H&&Xt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);let ft=Y.update(w),Mt=w.material;Mt.visible&&m.push(w,ft,Mt,z,Xt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let ft=Y.update(w),Mt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Xt.copy(ft.boundingSphere.center)),Xt.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(Mt)){let bt=ft.groups;for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){let St=bt[Dt],ne=Mt[St.materialIndex];ne&&ne.visible&&m.push(w,ft,ne,z,Xt.z,St)}}else Mt.visible&&m.push(w,ft,Mt,z,Xt.z,null)}}let st=w.children;for(let ft=0,Mt=st.length;ft<Mt;ft++)Zo(st[ft],U,z,H)}function Ac(w,U,z,H){let N=w.opaque,st=w.transmissive,ft=w.transparent;p.setupLightsView(z),rt===!0&&it.setGlobalState(b.clippingPlanes,z),H&&Rt.viewport(C.copy(H)),N.length>0&&wr(N,U,z),st.length>0&&wr(st,U,z),ft.length>0&&wr(ft,U,z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Rc(w,U,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new ni(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?cr:ei,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let st=p.state.transmissionRenderTarget[H.id],ft=H.viewport||C;st.setSize(ft.z,ft.w);let Mt=b.getRenderTarget();b.setRenderTarget(st),b.getClearColor(V),J=b.getClearAlpha(),J<1&&b.setClearColor(16777215,.5),b.clear(),Qt&&Ct.render(z);let bt=b.toneMapping;b.toneMapping=_i;let Dt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),rt===!0&&it.setGlobalState(b.clippingPlanes,H),wr(w,z,H),E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let St=0,ne=U.length;St<ne;St++){let de=U[St],me=de.object,Ze=de.geometry,se=de.material,Tt=de.group;if(se.side===$e&&me.layers.test(H.layers)){let Xn=se.side;se.side=Ke,se.needsUpdate=!0,Cc(me,z,H,Ze,se,Tt),se.side=Xn,se.needsUpdate=!0,Ot=!0}}Ot===!0&&(E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st))}b.setRenderTarget(Mt),b.setClearColor(V,J),Dt!==void 0&&(H.viewport=Dt),b.toneMapping=bt}function wr(w,U,z){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,st=w.length;N<st;N++){let ft=w[N],Mt=ft.object,bt=ft.geometry,Dt=H===null?ft.material:H,Ot=ft.group;Mt.layers.test(z.layers)&&Cc(Mt,U,z,bt,Dt,Ot)}}function Cc(w,U,z,H,N,st){w.onBeforeRender(b,U,z,H,N,st),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(b,U,z,H,w,st),N.transparent===!0&&N.side===$e&&N.forceSinglePass===!1?(N.side=Ke,N.needsUpdate=!0,b.renderBufferDirect(z,U,H,N,w,st),N.side=xi,N.needsUpdate=!0,b.renderBufferDirect(z,U,H,N,w,st),N.side=$e):b.renderBufferDirect(z,U,H,N,w,st),w.onAfterRender(b,U,z,H,N,st)}function Er(w,U,z){U.isScene!==!0&&(U=Me);let H=At.get(w),N=p.state.lights,st=p.state.shadowsArray,ft=N.state.version,Mt=Et.getParameters(w,N.state,st,U,z),bt=Et.getProgramCacheKey(Mt),Dt=H.programs;H.environment=w.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(w.isMeshStandardMaterial?k:y).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",Ft),Dt=new Map,H.programs=Dt);let Ot=Dt.get(bt);if(Ot!==void 0){if(H.currentProgram===Ot&&H.lightsStateVersion===ft)return Pc(w,Mt),Ot}else Mt.uniforms=Et.getUniforms(w),w.onBeforeCompile(Mt,b),Ot=Et.acquireProgram(Mt,bt),Dt.set(bt,Ot),H.uniforms=Mt.uniforms;let St=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=it.uniform),Pc(w,Mt),H.needsLights=Xu(w),H.lightsStateVersion=ft,H.needsLights&&(St.ambientLightColor.value=N.state.ambient,St.lightProbe.value=N.state.probe,St.directionalLights.value=N.state.directional,St.directionalLightShadows.value=N.state.directionalShadow,St.spotLights.value=N.state.spot,St.spotLightShadows.value=N.state.spotShadow,St.rectAreaLights.value=N.state.rectArea,St.ltc_1.value=N.state.rectAreaLTC1,St.ltc_2.value=N.state.rectAreaLTC2,St.pointLights.value=N.state.point,St.pointLightShadows.value=N.state.pointShadow,St.hemisphereLights.value=N.state.hemi,St.directionalShadowMap.value=N.state.directionalShadowMap,St.directionalShadowMatrix.value=N.state.directionalShadowMatrix,St.spotShadowMap.value=N.state.spotShadowMap,St.spotLightMatrix.value=N.state.spotLightMatrix,St.spotLightMap.value=N.state.spotLightMap,St.pointShadowMap.value=N.state.pointShadowMap,St.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ot,H.uniformsList=null,Ot}function Ic(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=bs.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Pc(w,U){let z=At.get(w);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Gu(w,U,z,H,N){U.isScene!==!0&&(U=Me),E.resetTextureUnits();let st=U.fog,ft=H.isMeshStandardMaterial?U.environment:null,Mt=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Us,bt=(H.isMeshStandardMaterial?k:y).get(H.envMap||ft),Dt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ot=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),St=!!z.morphAttributes.position,ne=!!z.morphAttributes.normal,de=!!z.morphAttributes.color,me=_i;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(me=b.toneMapping);let Ze=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=Ze!==void 0?Ze.length:0,Tt=At.get(H),Xn=p.state.lights;if(rt===!0&&(wt===!0||w!==M)){let fn=w===M&&H.id===S;it.setState(H,w,fn)}let re=!1;H.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Xn.state.version||Tt.outputColorSpace!==Mt||N.isBatchedMesh&&Tt.batching===!1||!N.isBatchedMesh&&Tt.batching===!0||N.isBatchedMesh&&Tt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Tt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Tt.instancing===!1||!N.isInstancedMesh&&Tt.instancing===!0||N.isSkinnedMesh&&Tt.skinning===!1||!N.isSkinnedMesh&&Tt.skinning===!0||N.isInstancedMesh&&Tt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Tt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Tt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Tt.instancingMorph===!1&&N.morphTexture!==null||Tt.envMap!==bt||H.fog===!0&&Tt.fog!==st||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==Dt||Tt.vertexTangents!==Ot||Tt.morphTargets!==St||Tt.morphNormals!==ne||Tt.morphColors!==de||Tt.toneMapping!==me||Tt.morphTargetsCount!==se)&&(re=!0):(re=!0,Tt.__version=H.version);let En=Tt.currentProgram;re===!0&&(En=Er(H,U,N));let is=!1,nn=!1,Vs=!1,ge=En.getUniforms(),Un=Tt.uniforms;if(Rt.useProgram(En.program)&&(is=!0,nn=!0,Vs=!0),H.id!==S&&(S=H.id,nn=!0),is||M!==w){Rt.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),Nd(ct),Fd(ct),ge.setValue(F,"projectionMatrix",ct)):ge.setValue(F,"projectionMatrix",w.projectionMatrix),ge.setValue(F,"viewMatrix",w.matrixWorldInverse);let ai=ge.map.cameraPosition;ai!==void 0&&ai.setValue(F,Ut.setFromMatrixPosition(w.matrixWorld)),Jt.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,nn=!0,Vs=!0)}if(N.isSkinnedMesh){ge.setOptional(F,N,"bindMatrix"),ge.setOptional(F,N,"bindMatrixInverse");let fn=N.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),ge.setValue(F,"boneTexture",fn.boneTexture,E))}N.isBatchedMesh&&(ge.setOptional(F,N,"batchingTexture"),ge.setValue(F,"batchingTexture",N._matricesTexture,E),ge.setOptional(F,N,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",N._indirectTexture,E),ge.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",N._colorsTexture,E));let Gs=z.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&Pt.update(N,z,En),(nn||Tt.receiveShadow!==N.receiveShadow)&&(Tt.receiveShadow=N.receiveShadow,ge.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Un.envMap.value=bt,Un.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Un.envMapIntensity.value=U.environmentIntensity),nn&&(ge.setValue(F,"toneMappingExposure",b.toneMappingExposure),Tt.needsLights&&Wu(Un,Vs),st&&H.fog===!0&&ht.refreshFogUniforms(Un,st),ht.refreshMaterialUniforms(Un,H,W,nt,p.state.transmissionRenderTarget[w.id]),bs.upload(F,Ic(Tt),Un,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(bs.upload(F,Ic(Tt),Un,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(F,"center",N.center),ge.setValue(F,"modelViewMatrix",N.modelViewMatrix),ge.setValue(F,"normalMatrix",N.normalMatrix),ge.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let fn=H.uniformsGroups;for(let ai=0,li=fn.length;ai<li;ai++){let Lc=fn[ai];D.update(Lc,En),D.bind(Lc,En)}}return En}function Wu(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Xu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,U,z){At.get(w.texture).__webglTexture=U,At.get(w.depthTexture).__webglTexture=z;let H=At.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let z=At.get(w);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,z=0){P=w,T=U,A=z;let H=!0,N=null,st=!1,ft=!1;if(w){let bt=At.get(w);if(bt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(bt.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(bt.__hasExternalTextures)E.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let St=w.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&At.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Dt=w.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);let Ot=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?N=Ot[U][z]:N=Ot[U],st=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?N=At.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[z]:N=Ot,C.copy(w.viewport),B.copy(w.scissor),O=w.scissorTest}else C.copy(vt).multiplyScalar(W).floor(),B.copy(Gt).multiplyScalar(W).floor(),O=ae;if(Rt.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&Rt.drawBuffers(w,N),Rt.viewport(C),Rt.scissor(B),Rt.setScissorTest(O),st){let bt=At.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,z)}else if(ft){let bt=At.get(w.texture),Dt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,z||0,Dt)}S=-1},this.readRenderTargetPixels=function(w,U,z,H,N,st,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){Rt.bindFramebuffer(F.FRAMEBUFFER,Mt);try{let bt=w.texture,Dt=bt.format,Ot=bt.type;if(!Jt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&z>=0&&z<=w.height-N&&F.readPixels(U,z,H,N,kt.convert(Dt),kt.convert(Ot),st)}finally{let bt=P!==null?At.get(P).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,U,z,H,N,st,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){let bt=w.texture,Dt=bt.format,Ot=bt.type;if(!Jt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-H&&z>=0&&z<=w.height-N){Rt.bindFramebuffer(F.FRAMEBUFFER,Mt);let St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,st.byteLength,F.STREAM_READ),F.readPixels(U,z,H,N,kt.convert(Dt),kt.convert(Ot),0);let ne=P!==null?At.get(P).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,ne);let de=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ud(F,de,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,st),F.deleteBuffer(St),F.deleteSync(de),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,z=0){w.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let H=Math.pow(2,-z),N=Math.floor(w.image.width*H),st=Math.floor(w.image.height*H),ft=U!==null?U.x:0,Mt=U!==null?U.y:0;E.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,ft,Mt,N,st),Rt.unbindTexture()},this.copyTextureToTexture=function(w,U,z=null,H=null,N=0){w.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,z=null);let st,ft,Mt,bt,Dt,Ot,St,ne,de,me=w.isCompressedTexture?w.mipmaps[N]:w.image;z!==null?(st=z.max.x-z.min.x,ft=z.max.y-z.min.y,Mt=z.isBox3?z.max.z-z.min.z:1,bt=z.min.x,Dt=z.min.y,Ot=z.isBox3?z.min.z:0):(st=me.width,ft=me.height,Mt=me.depth||1,bt=0,Dt=0,Ot=0),H!==null?(St=H.x,ne=H.y,de=H.z):(St=0,ne=0,de=0);let Ze=kt.convert(U.format),se=kt.convert(U.type),Tt;U.isData3DTexture?(E.setTexture3D(U,0),Tt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Tt=F.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Tt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Xn=F.getParameter(F.UNPACK_ROW_LENGTH),re=F.getParameter(F.UNPACK_IMAGE_HEIGHT),En=F.getParameter(F.UNPACK_SKIP_PIXELS),is=F.getParameter(F.UNPACK_SKIP_ROWS),nn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,bt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Dt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ot);let Vs=w.isDataArrayTexture||w.isData3DTexture,ge=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Un=At.get(w),Gs=At.get(U),fn=At.get(Un.__renderTarget),ai=At.get(Gs.__renderTarget);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,fn.__webglFramebuffer),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let li=0;li<Mt;li++)Vs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(w).__webglTexture,N,Ot+li),w.isDepthTexture?(ge&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(U).__webglTexture,N,de+li),F.blitFramebuffer(bt,Dt,st,ft,St,ne,st,ft,F.DEPTH_BUFFER_BIT,F.NEAREST)):ge?F.copyTexSubImage3D(Tt,N,St,ne,de+li,bt,Dt,st,ft):F.copyTexSubImage2D(Tt,N,St,ne,de+li,bt,Dt,st,ft);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ge?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Tt,N,St,ne,de,st,ft,Mt,Ze,se,me.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,N,St,ne,de,st,ft,Mt,Ze,me.data):F.texSubImage3D(Tt,N,St,ne,de,st,ft,Mt,Ze,se,me):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,St,ne,st,ft,Ze,se,me.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,St,ne,me.width,me.height,Ze,me.data):F.texSubImage2D(F.TEXTURE_2D,N,St,ne,st,ft,Ze,se,me);F.pixelStorei(F.UNPACK_ROW_LENGTH,Xn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),F.pixelStorei(F.UNPACK_SKIP_PIXELS,En),F.pixelStorei(F.UNPACK_SKIP_ROWS,is),F.pixelStorei(F.UNPACK_SKIP_IMAGES,nn),N===0&&U.generateMipmaps&&F.generateMipmap(Tt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(w,U,z=null,H=null,N=0){return w.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,z,H,N)},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Rt.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,Rt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var xo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yo=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Uh=new I,Nh=new _e,Fh=new _e,Pg=new I,Oh=new Vt,Yr=new I,Ea=new Mi,Bh=new Vt,Ta=new nr,sr=class extends Se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oc,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Yr),this.boundingBox.expandByPoint(Yr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Yr),this.boundingSphere.expandByPoint(Yr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(s),t.ray.intersectsSphere(Ea)!==!1&&(Bh.copy(s).invert(),Ta.copy(t.ray).applyMatrix4(Bh),!(this.boundingBox!==null&&Ta.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ta)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Nh.fromBufferAttribute(s.attributes.skinIndex,t),Fh.fromBufferAttribute(s.attributes.skinWeight,t),Uh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Fh.getComponent(r);if(o!==0){let a=Nh.getComponent(r);Oh.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Pg.copy(Uh).applyMatrix4(Oh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},rr=class extends Fe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ul=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=on,h=on,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kh=new Vt,Lg=new Vt,vo=class n{constructor(t=[],e=[]){this.uuid=Ns(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Vt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Lg;kh.multiplyMatrices(a,e[r]),kh.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ul(e,t,t,mn,On);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new rr),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}};var Ls=class extends bi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Mo=new I,bo=new I,zh=new Vt,Js=new nr,Zr=new Mi,Aa=new I,Hh=new I,Nl=class extends Fe{constructor(t=new Ee,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Mo.fromBufferAttribute(e,s-1),bo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Mo.distanceTo(bo);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;zh.copy(s).invert(),Js.copy(t.ray).applyMatrix4(zh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),x=h.getX(_+1),v=Jr(this,t,Js,l,p,x);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Jr(this,t,Js,l,_,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=Jr(this,t,Js,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=Jr(this,t,Js,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jr(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Mo.fromBufferAttribute(o,s),bo.fromBufferAttribute(o,r),e.distanceSqToSegment(Mo,bo,Aa,Hh)>i)return;Aa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Aa);if(!(l<t.near||l>t.far))return{distance:l,point:Hh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Vh=new I,Gh=new I,or=class extends Nl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Vh.fromBufferAttribute(e,s),Gh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vh.distanceTo(Gh);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Si=class extends Qe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new I,s=[],r=[],o=[],a=new I,l=new Vt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends _n{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends ar{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var $r=new I,Ra=new uc,Ca=new uc,Ia=new uc,Ol=class extends _n{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ra.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Ca.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Ia.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ca.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ia.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ra.calc(l),Ca.calc(l),Ia.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Dg(n,t){let e=1-n;return e*e*t}function Ug(n,t){return 2*(1-n)*n*t}function Ng(n,t){return n*n*t}function js(n,t,e,i){return Dg(n,t)+Ug(n,e)+Ng(n,i)}function Fg(n,t){let e=1-n;return e*e*e*t}function Og(n,t){let e=1-n;return 3*e*e*n*t}function Bg(n,t){return 3*(1-n)*n*n*t}function kg(n,t){return n*n*n*t}function tr(n,t,e,i,s){return Fg(n,t)+Og(n,e)+Bg(n,i)+kg(n,s)}var So=class extends _n{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends _n{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y),tr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends _n{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends _n{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends _n{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends _n{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y),js(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Wh(a,l.x,c.x,h.x,u.x),Wh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Xh=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Ol,CubicBezierCurve:So,CubicBezierCurve3:Bl,EllipseCurve:ar,LineCurve:wo,LineCurve3:kl,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:zl,SplineCurve:To}),Hl=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Xh[s.type]().fromJSON(s))}return this}},Vl=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wo(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Eo(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new So(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new To(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ar(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gl=class n extends Ee{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new yt,f=new I,g=new I,_=new I,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){let v=i+x*h*s,b=Math.sin(v),R=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*R,o.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);let A=l[3*T+0]*b,P=l[3*T+1],S=l[3*T+0]*R;c.push(A,P,S)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let b=v+x*t.length,R=b,T=b+t.length,A=b+t.length+1,P=b+1;r.push(R,T,P),r.push(A,P,T)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ao=class n extends Gl{constructor(t=1,e=1,i=4,s=8){let r=new Vl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var xe=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function x(){let b=new I,R=new I,T=0,A=(e-t)/i;for(let P=0;P<=r;P++){let S=[],M=P/r,C=M*(e-t)+t;for(let B=0;B<=s;B++){let O=B/s,V=O*l+a,J=Math.sin(V),q=Math.cos(V);R.x=C*J,R.y=-M*i+m,R.z=C*q,u.push(R.x,R.y,R.z),b.set(J,A,q).normalize(),d.push(b.x,b.y,b.z),f.push(O,1-M),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let M=_[S][P],C=_[S+1][P],B=_[S+1][P+1],O=_[S][P+1];(t>0||S!==0)&&(h.push(M,C,O),T+=3),(e>0||S!==r-1)&&(h.push(C,B,O),T+=3)}c.addGroup(p,T,0),p+=T}function v(b){let R=g,T=new yt,A=new I,P=0,S=b===!0?t:e,M=b===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let C=g;for(let B=0;B<=s;B++){let V=B/s*l+a,J=Math.cos(V),q=Math.sin(V);A.x=S*q,A.y=m*M,A.z=S*J,u.push(A.x,A.y,A.z),d.push(0,M,0),T.x=J*.5+.5,T.y=q*.5*M+.5,f.push(T.x,T.y),g++}for(let B=0;B<s;B++){let O=R+B,V=C+B;b===!0?h.push(V,V+1,O):h.push(V+1,V,O),P+=3}c.addGroup(p,P,b===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class n extends xe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Co=class n extends Ee{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,g=new yt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let x=p+m,v=x,b=x+i+1,R=x+i+2,T=x+1;a.push(v,b,T),a.push(b,R,T)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wi=class n extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let x=[],v=p/i,b=0;p===0&&o===0?b=.5/e:p===i&&l===Math.PI&&(b=-.5/e);for(let R=0;R<=e;R++){let T=R/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+b,1-v),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let v=h[p][x+1],b=h[p][x],R=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(v,b,T),(p!==i-1||l<Math.PI)&&f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Io=class n extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var je=class extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Kr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kc:r=t,a=2*e-i;break;case zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:o=t,l=2*i-e;break;case zc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,b=f*m-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+x*o[c+R]+v*o[l+R]+b*o[u+R];return r}},Xl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ql=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=gl;var qi=class extends Cn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=io;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Cn{};Yl.prototype.ValueTypeName="color";var Zl=class extends Cn{};Zl.prototype.ValueTypeName="number";var Jl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ie.slerpFlat(r,0,o,c-a,o,c,l);return r}},Po=class extends Cn{InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Cn{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=io;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Cn{};$l.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Hg=new Kl,Ql=class{constructor(t){this.manager=t!==void 0?t:Hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Do=class extends Lo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pa=new Vt,qh=new I,Yh=new I,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var tc=class extends jl{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends Lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new tc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dc="\\[\\]\\.:\\/",Vg=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",Gg="[^"+dc.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",fc),Xg=/(WCOD+)?/.source.replace("WCOD",Gg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Zg=new RegExp("^"+Wg+Xg+qg+Yg+"$"),Jg=["material","materials","bones","map"],ec=class{constructor(t,e,i){let s=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){let e=Zg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=ec;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var en=(n,t,e)=>new I(n,t,e),si={pelvis:[0,.95,0],spine:[0,1.06,-.005],chest:[0,1.22,-.01],neck:[0,1.475,-.015],head:[0,1.56,0],top:[0,1.78,0],Lsho:[.175,1.425,-.01],Lelb:[.455,1.425,-.01],Lwri:[.705,1.425,-.01],Lfin:[.87,1.425,-.01],Lhip:[.092,.915,0],Lkne:[.092,.495,.012],Lank:[.092,.085,-.012],Ltoe:[.096,.026,.115],Ltip:[.097,.026,.185]};for(let n of["sho","elb","wri","fin","hip","kne","ank","toe","tip"]){let t=si["L"+n];si["R"+n]=[-t[0],t[1],t[2]]}var Zi=[["pelvis","pelvis","spine",null],["spine","spine","chest","pelvis"],["chest","chest","neck","spine"],["neck","neck","head","chest"],["head","head","top","neck"]];for(let n of["L","R"])Zi.push([n+"uarm",n+"sho",n+"elb","chest"],[n+"farm",n+"elb",n+"wri",n+"uarm"],[n+"hand",n+"wri",n+"fin",n+"farm"],[n+"thigh",n+"hip",n+"kne","pelvis"],[n+"shin",n+"kne",n+"ank",n+"thigh"],[n+"foot",n+"ank",n+"toe",n+"shin"],[n+"toe",n+"toe",n+"tip",n+"foot"]);var Lt=Object.fromEntries(Zi.map((n,t)=>[n[0],t])),yn=Object.fromEntries(Object.entries(si).map(([n,t])=>[n,en(...t)])),qe={thigh:yn.Lhip.distanceTo(yn.Lkne),shin:yn.Lkne.distanceTo(yn.Lank)};function mr(n,t){let e=[],i=en();return Zi.forEach((s,r)=>{if(s[3]===null){e[r]=n.clone();return}let o=Lt[s[3]],a=yn[Zi[o][1]];e[r]=i.copy(yn[s[1]]).sub(a).applyQuaternion(t[o]).add(e[o]).clone()}),e}var dr=Math.hypot;function Oe(n,t,e,i,s){let r=e[0]-t[0],o=e[1]-t[1],a=e[2]-t[2],l=n[0]-t[0],c=n[1]-t[1],h=n[2]-t[2],u=Math.max(0,Math.min(1,(l*r+c*o+h*a)/(r*r+o*o+a*a)));return dr(l-r*u,c-o*u,h-a*u)-(i+(s-i)*u)}function De(n,t,e){let i=(n[0]-t[0])/e[0],s=(n[1]-t[1])/e[1],r=(n[2]-t[2])/e[2],o=dr(i,s,r);return(o-1)*Math.min(e[0],e[1],e[2])*(.5+.5*o/Math.max(o,.001))}function ye(n,t,e){let i=Math.max(e-Math.abs(n-t),0)/e;return Math.min(n,t)-i*i*e*.25}function tn(n,t,e,i){let s=[0,1,2].map(m=>Math.ceil((e[m]-t[m])/i)+1),[r,o,a]=s,l=new Float32Array(r*o*a),c=(m,p,x)=>m+r*(p+o*x);for(let m=0;m<a;m++)for(let p=0;p<o;p++)for(let x=0;x<r;x++)l[c(x,p,m)]=n([t[0]+x*i,t[1]+p*i,t[2]+m*i]);let h=[],u=[],d=new Int32Array(r*o*a).fill(-1);for(let m=0;m<a-1;m++)for(let p=0;p<o-1;p++)for(let x=0;x<r-1;x++){let v=0,b=0,R=0,T=0,A=(P,S,M)=>l[c(x+P,p+S,m+M)];for(let[P,S]of xu){let M=A(...P),C=A(...S);if(M<0!=C<0){let B=M/(M-C);v+=P[0]+(S[0]-P[0])*B,b+=P[1]+(S[1]-P[1])*B,R+=P[2]+(S[2]-P[2])*B,T++}}T&&(d[c(x,p,m)]=h.length/3,h.push(t[0]+(x+v/T)*i,t[1]+(p+b/T)*i,t[2]+(m+R/T)*i))}let f=(m,p,x,v,b)=>b?u.push(m,x,p,m,v,x):u.push(m,p,x,m,x,v);for(let m=1;m<a-1;m++)for(let p=1;p<o-1;p++)for(let x=1;x<r-1;x++){let v=l[c(x,p,m)]<0;v!==l[c(x+1,p,m)]<0&&f(d[c(x,p-1,m-1)],d[c(x,p,m-1)],d[c(x,p,m)],d[c(x,p-1,m)],!v),v!==l[c(x,p+1,m)]<0&&f(d[c(x-1,p,m-1)],d[c(x-1,p,m)],d[c(x,p,m)],d[c(x,p,m-1)],!v),v!==l[c(x,p,m+1)]<0&&f(d[c(x-1,p-1,m)],d[c(x,p-1,m)],d[c(x,p,m)],d[c(x-1,p,m)],!v)}let g=[],_=i*.4;for(let m=0;m<h.length;m+=3){let p=[h[m],h[m+1],h[m+2]],x=A=>{let P=[...p],S=[...p];return P[A]+=_,S[A]-=_,n(P)-n(S)},v=x(0),b=x(1),R=x(2),T=dr(v,b,R)||1;g.push(v/T,b/T,R/T)}return{pos:h,nor:g,ix:u}}var xu=[];for(let n=0;n<8;n++)for(let t of[1,2,4])if(!(n&t)){let e=i=>[i&1,i>>1&1,i>>2&1];xu.push([e(n),e(n|t)])}function $g(n,t,e){return Oe(n,t,e,0,0)}function Xe(n,t,e,i=5){let s=new Ee,r=n.pos.length/3,o=new Uint16Array(r*4),a=new Float32Array(r*4),l=new Float32Array(r*3),c=new Ht;for(let h=0;h<r;h++){let u=[n.pos[h*3],n.pos[h*3+1],n.pos[h*3+2]],d=t.map(g=>{let _=Zi[Lt[g]],m=$g(u,si[_[1]],si[_[2]])+.012;return/^[LR](thigh|shin|foot|toe)/.test(g)&&(g[0]==="L"?u[0]:-u[0])<0&&(m+=.05),[Lt[g],1/Math.pow(m,i)]}).sort((g,_)=>_[1]-g[1]).slice(0,4),f=d.reduce((g,_)=>g+_[1],0);d.forEach((g,_)=>{o[h*4+_]=g[0],a[h*4+_]=g[1]/f}),c.set(typeof e=="function"?e(u,[n.nor[h*3],n.nor[h*3+1],n.nor[h*3+2]]):e),l.set([c.r,c.g,c.b],h*3)}return s.setAttribute("position",new Kt(n.pos,3)),s.setAttribute("normal",new Kt(n.nor,3)),s.setAttribute("color",new Ae(l,3)),s.setAttribute("skinIndex",new Ae(o,4)),s.setAttribute("skinWeight",new Ae(a,4)),s.setIndex(n.ix),s}var yu={ikjon:{shirt:"#0097b2",trim:"#f9fbb4",shorts:"#12304b",sock:"#f4f6f7",boot:"#ff7a1a",skin:"#d9a27c",hair:"#241a14"},rival:{shirt:"#c8372d",trim:"#ffffff",shorts:"#f4f4f4",sock:"#c8372d",boot:"#22262b",skin:"#b97f5b",hair:"#15100c"}},hr=(n,t,e)=>i=>Math.max(n(i)-t,e(i)),ur={};function vu(n){let t=yu[n];if(ur[n])return ur[n];let e=[],i=[1,-1],s=(u,d)=>[u[0]*d,u[1],u[2]],r=u=>{let d=[Math.abs(u[0]),u[1],u[2]],f=De(u,[0,1.672,0],[.076,.098,.094]);return f=ye(f,De(u,[0,1.612,.028],[.053,.058,.062]),.05),f=ye(f,Oe(u,[0,1.66,.088],[0,1.634,.106],.009,.013),.02),f=ye(f,De(d,[.079,1.652,-.004],[.012,.03,.02]),.012),f=ye(f,De(u,[0,1.603,.083],[.022,.009,.012]),.014),ye(f,Oe(u,[0,1.44,-.018],[0,1.6,-.008],.056,.05),.035)};e.push(Xe(tn(r,[-.11,1.42,-.13],[.11,1.79,.14],.0068),["head","neck","chest"],t.skin,6));let o=u=>{let d=De(u,[0,1.69,-.012],[.085,.099,.1]),f=Math.max(-(u[2]*.55+u[1]-1.713),-(u[1]-1.6)),g=Math.abs(u[0]);return Math.max(d,u[2]>-.02?1.713-u[1]-(u[2]<.05&&g>.06?.045:0):1.615-u[1])};e.push(Xe(tn(o,[-.11,1.58,-.13],[.11,1.81,.11],.0068),["head"],t.hair));let a=u=>{let d=[Math.abs(u[0]),u[1],u[2]];return Math.min(De(d,[.03,1.663,.0855],[.0078,.0098,.006]),Oe(d,[.018,1.687,.0895],[.044,1.685,.076],.0034,.0028))};e.push(Xe(tn(a,[-.06,1.64,.06],[.06,1.7,.105],.003),["head"],t.hair));for(let u of i){let d=u>0?"L":"R",f=m=>{let p=[m[0]*u,m[1],m[2]],x=Oe(p,[.2,1.425,-.01],[.455,1.425,-.01],.05,.038);x=ye(x,De(p,[.31,1.43,.008],[.1,.044,.046]),.03),x=ye(x,Oe(p,[.455,1.425,-.01],[.7,1.425,-.01],.039,.025),.02),x=ye(x,De(p,[.53,1.426,-.008],[.085,.041,.04]),.03),x=ye(x,De(p,[.765,1.424,-.006],[.052,.019,.04]),.03);for(let[v,b]of[[-.032,.845],[-.011,.868],[.011,.862],[.03,.84]])x=ye(x,Oe(p,[.79,1.424,v*.85-.004],[b,1.418,v-.004],.0105,.0085),.012);return ye(x,Oe(p,[.735,1.42,.022],[.79,1.41,.062],.013,.0095),.018)},g=.24,_=.895;e.push(Xe(tn(f,[u>0?g:-_,1.35,-.08],[u>0?_:-g,1.5,.09],.0078),[d+"uarm",d+"farm",d+"hand"],t.skin,5))}for(let u of i){let d=u>0?"L":"R",f=R=>{let T=[R[0]*u,R[1],R[2]],A=Oe(T,[.095,.8,.004],[.092,.53,.012],.083,.054);return A=ye(A,De(T,[.096,.68,.03],[.066,.17,.062]),.04),A=ye(A,De(T,[.092,.505,.03],[.046,.052,.042]),.03),A=ye(A,Oe(T,[.092,.47,.006],[.092,.12,-.01],.046,.033),.03),ye(A,De(T,[.093,.365,-.026],[.05,.115,.047]),.03)},g=-.03,_=.2,m=[u>0?g:-_,.38,-.1],p=[u>0?_:-g,.82,.12];e.push(Xe(tn(R=>Math.max(f(R)+Math.max(0,R[1]-.62)*.1,.4-R[1],R[1]-.71),m,p,.0095),[d+"thigh",d+"shin"],t.skin,5));let x=R=>Math.max(f(R)-.006,R[1]-.442,.07-R[1]);e.push(Xe(tn(x,[m[0],.05,-.1],[p[0],.47,.1],.0085),[d+"shin",d+"foot"],t.sock,6)),e.push(Xe(tn(hr(f,.0095,R=>Math.abs(R[1]-.42)-.011),[m[0],.4,-.1],[p[0],.44,.1],.0055),[d+"shin",d+"foot"],t.shirt,6));let v=R=>{let T=[R[0]*u,R[1],R[2]],A=(T[2]+.06)/.25,P=.008*Math.sin(Math.max(0,Math.min(1,A))*Math.PI),S=[T[0]-.094-P,T[1],T[2]],M=Oe(S,[0,.05,-.045],[0,.042,.07],.04,.042);return M=ye(M,Oe(S,[0,.04,.06],[.002,.03,.158],.045,.03),.03),M=ye(M,Oe(S,[0,.075,-.025],[0,.118,-.018],.043,.039),.035),M=ye(M,Oe(S,[0,.09,-.01],[0,.052,.085],.03,.027),.03),Math.max(M,.008-T[1],T[1]-.128)};e.push(Xe(tn(v,[u>0?.02:-.17,-.005,-.1],[u>0?.17:-.02,.14,.205],.0062),[d+"foot",d+"toe"],R=>R[1]<.02||R[1]>.119?"#1b2229":t.boot,6));let b=R=>{let T=R[1]*1.3+(R[2]-.01)*.75;return Math.max(Math.abs(T-.095)-.011,.026-R[1],R[2]-.085,.004-R[2],.014-Math.abs(R[0]*u-.1))};e.push(Xe(tn(hr(v,.0016,b),[u>0?.02:-.17,.015,-.01],[u>0?.17:-.02,.12,.095],.0036),[d+"foot",d+"toe"],"#ffffff",6))}let l=u=>{let d=[Math.abs(u[0]),u[1],u[2]],f=De(u,[0,.93,-.006],[.158,.13,.118]);return f=ye(f,Oe(d,[.085,.88,-.004],[.106,.6,.004],.1,.108),.035),f=ye(f,De(d,[.065,.9,-.06],[.075,.085,.068]),.04),Math.max(f,.625-u[1]-0,u[1]-1)};e.push(Xe(tn(l,[-.25,.6,-.16],[.25,1.02,.15],.0095),["pelvis","Lthigh","Rthigh","spine"],t.shorts,4.2)),e.push(Xe(tn(hr(l,.0022,u=>Math.abs(u[1]-.64)-.0085),[-.25,.62,-.16],[.25,.66,.15],.0065),["pelvis","Lthigh","Rthigh","spine"],t.shirt,4.2));let c=u=>{let d=[Math.abs(u[0]),u[1],u[2]],f=De(u,[0,1.31,-.004],[.172,.17,.118]);return f=ye(f,De(u,[0,1.1,-.006],[.147,.19,.102]),.09),f=ye(f,De(u,[0,.965,-.008],[.163,.12,.114]),.07),f=ye(f,Oe(d,[.03,1.425,-.012],[.16,1.42,-.012],.066,.066),.05),f=ye(f,De(d,[.07,1.33,.05],[.075,.06,.055]),.05),f=ye(f,Oe(d,[.165,1.42,-.01],[.35,1.418,-.008],.068,.074),.045),Math.max(f,d[0]-.335,.905-u[1]+.012*Math.cos(u[0]*12),.062-dr(u[0],(u[2]+.012)*1.05,Math.max(0,1.47-u[1])*2.2))};e.push(Xe(tn(c,[-.36,.87,-.17],[.36,1.53,.16],.0098),["pelvis","spine","chest","Luarm","Ruarm"],t.shirt,4.2));let h=["pelvis","spine","chest","Luarm","Ruarm"];return e.push(Xe(tn(hr(c,.0025,u=>Math.abs(Math.abs(u[0])-.326)-.0095),[-.345,1.33,-.1],[.345,1.52,.09],.0068),h,t.trim,4.2)),e.push(Xe(tn(hr(c,.0025,u=>Math.max(dr(u[0],(u[2]+.012)*1.05,Math.max(0,1.47-u[1])*2.2)-.076,1.42-u[1])),[-.1,1.4,-.11],[.1,1.52,.1],.0055),h,t.trim,4.2)),e.number=Kg(c,h),ur[n]=e}function Kg(n,t){let e=[],i=[],s=[],r=[];for(let l=0;l<=14;l++)for(let c=0;c<=14;c++){let h=.095-.19*c/14,u=1.16+.2*l/14,d=-.2;for(let f=0;f<160&&n([h,u,d])>.0035;f++)d+=.001;e.push(h,u,d),i.push(0,0,-1),s.push(c/14,l/14)}for(let l=0;l<14;l++)for(let c=0;c<14;c++){let h=l*15+c;r.push(h,h+1,h+14+2,h,h+14+2,h+14+1)}let a=Xe({pos:e,nor:i,ix:r},t,"#ffffff",4.2);return a.setAttribute("uv",new Kt(s,2)),a}function Qg(n,t){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle=t,i.font="900 210px 'Arial Black',Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,136,236);let s=new Si(e);return s.colorSpace=Pe,new je({map:s,transparent:!0,roughness:.7,side:$e,polygonOffset:!0,polygonOffsetFactor:-2})}var Mu=n=>vu(n),bu=(n,t,e)=>{t.number=e,ur[n]=t},Oo=class{constructor(t="ikjon",e="23"){this.root=new Le,this.bones=Zi.map(()=>new rr);let i=Zi.map(a=>new Vt().makeTranslation(...si[a[1]].map(l=>-l)));this.bones.forEach(a=>this.root.add(a));let s=new vo(this.bones,i),r=new je({vertexColors:!0,roughness:.72,metalness:0,side:$e});for(let a of vu(t)){let l=new sr(a,r);l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.bind(s,new Vt),this.root.add(l)}let o=new sr(ur[t].number,Qg(e,yu[t].trim));o.frustumCulled=!1,o.bind(s,new Vt),this.root.add(o)}set(t,e){mr(t,e).forEach((i,s)=>{this.bones[s].position.copy(i),this.bones[s].quaternion.copy(e[s])})}},_u=en(1,0,0),b1=en(0,1,0),jg=en(0,0,1),t1=new Vt;function fr(n,t){let e=n.clone().negate().normalize(),i=en().crossVectors(e,t).normalize(),s=en().crossVectors(i,e);return new ie().setFromRotationMatrix(t1.makeBasis(i,e,s))}var pr={thigh:new ie().setFromUnitVectors(yn.Lkne.clone().sub(yn.Lhip).normalize(),en(0,-1,0)),shin:new ie().setFromUnitVectors(yn.Lank.clone().sub(yn.Lkne).normalize(),en(0,-1,0))},xn=(n,t,e)=>new ie().setFromEuler(new gn((t||0)*Math.PI/180,(n||0)*Math.PI/180,(e||0)*Math.PI/180,"YXZ"));function Bo(n){let t=[],e=en(...n.p),i=xn(n.yaw,(n.lean||0)*.35,n.tilt);t[Lt.pelvis]=i;let s=xn((n.yaw||0)+(n.twist||0)*.5,(n.lean||0)*.7,(n.side||0)*.5),r=xn((n.yaw||0)+(n.twist||0),n.lean||0,n.side||0);t[Lt.spine]=s,t[Lt.chest]=r;let o=n.look||[0,10];t[Lt.neck]=xn((n.yaw||0)+(n.twist||0)*.5+o[0]*.5,(n.lean||0)*.4+o[1]*.5,0),t[Lt.head]=xn((n.yaw||0)+o[0],o[1],0);for(let a of["L","R"]){let l=n[a],c=a==="L"?1:-1,h=yn[a+"hip"].clone().sub(yn.pelvis).applyQuaternion(i).add(e),u=en(...l.a),d=u.clone().sub(h),f=Math.min(d.length(),qe.thigh+qe.shin-.004);d.normalize();let g=h.clone().addScaledVector(d,f),_=l.yaw||0,m=l.knee??0,p=en(Math.sin((_*.55+(n.yaw||0)*.45+m*c)*Math.PI/180),0,Math.cos((_*.55+(n.yaw||0)*.45+m*c)*Math.PI/180)),x=(qe.thigh**2+f*f-qe.shin**2)/(2*qe.thigh*f),v=Math.acos(Math.max(-1,Math.min(1,x))),b=p.addScaledVector(d,-p.dot(d)).normalize(),R=h.clone().addScaledVector(d,Math.cos(v)*qe.thigh).addScaledVector(b,Math.sin(v)*qe.thigh);t[Lt[a+"thigh"]]=fr(R.clone().sub(h),b).multiply(pr.thigh);let T=g.clone().sub(R);t[Lt[a+"shin"]]=fr(T,b).multiply(pr.shin),t[Lt[a+"foot"]]=xn(_,l.pitch||0,l.roll||0),t[Lt[a+"toe"]]=xn(_,(l.pitch||0)+(l.toe||0),l.roll||0);let A=n[a==="L"?"la":"ra"]||[0,14,25],P=Math.PI/180,S=en(Math.sin(A[1]*P)*c,-Math.cos(A[1]*P)*Math.cos(A[0]*P),Math.cos(A[1]*P)*Math.sin(A[0]*P)).applyQuaternion(r),M=jg.clone().applyQuaternion(r),C=en().crossVectors(S,M).normalize(),B=S.clone().applyAxisAngle(C,A[2]*P).addScaledVector(_u.clone().applyQuaternion(r),-c*.25*Math.sin(A[2]*P)).normalize(),O=new ie().setFromUnitVectors(_u.clone().multiplyScalar(c).applyQuaternion(r),S).multiply(r);t[Lt[a+"uarm"]]=O,t[Lt[a+"farm"]]=new ie().setFromUnitVectors(S,B).multiply(O),t[Lt[a+"hand"]]=t[Lt[a+"farm"]].clone()}return{pel:e,q:t}}var Vn=(n=0,t=0,e=0)=>new I(n,t,e),an=n=>Vn(...n),yr=Math.PI/180,Mn=n=>Math.sin(n*yr),bn=n=>Math.cos(n*yr),ln=.026,Qi=(n,t)=>an(si[n]).sub(an(si[t])),e1={L:Qi("Ltoe","Lank"),R:Qi("Rtoe","Rank")},Ji=Qi("Lelb","Lsho").length(),ko=Qi("Lwri","Lelb").length(),n1=(n,t)=>{let e=an(n).normalize(),i=an(t);return i.addScaledVector(e,-i.dot(e)).normalize(),new ie().setFromRotationMatrix(new Vt().makeBasis(Vn().crossVectors(e,i),e,i))},_r=(n=[0,0,0])=>xn(n[0],n[1],n[2]),gr=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e);function ji(n){let t={p:n.p,B:n.b.u?n1(n.b.u,n.b.f):_r(n.b),c:n.c||[0,0,0],h:[...n.h||[0,0],0,0,0].slice(0,4)};for(let e of["L","R"]){let i=n[e],s=i.rl?t.B.clone().multiply(_r(i.rl)):_r(i.r);t[e]={t:!!i.t,pos:an(i.t||i.a),Q:s,k:an(i.k||[e==="L"?.12:-.12,0,1]).normalize(),tb:i.tb||0}}t.trunk=Bs(t);for(let e of["L","R"]){let i=n[e==="L"?"la":"ra"]||[4,9,12],s=t.trunk.q[Lt.chest],r=t.trunk.sho.L.clone().add(t.trunk.sho.R).multiplyScalar(.5);t[e+"a"]=Array.isArray(i)?{la:i}:i.c?{w:an(i.c).applyQuaternion(s).add(r),e:an(i.e).applyQuaternion(s).normalize(),Q:null}:{w:an(i.w),e:an(i.e||[e==="L"?.4:-.4,-.3,-1]).normalize(),Q:i.f?i1(e,i.f,i.u):null}}return t}var i1=(n,t,e=[0,1,0])=>{let i=an(t).normalize();n==="R"&&i.negate();let s=an(e);return s.addScaledVector(i,-s.dot(i)).normalize(),new ie().setFromRotationMatrix(new Vt().makeBasis(i,s,Vn().crossVectors(i,s)))};function Bs(n){let t=[];t[Lt.pelvis]=n.B,t[Lt.spine]=n.B.clone().multiply(_r(gr([0,0,0],n.c,.5))),t[Lt.chest]=n.B.clone().multiply(_r(n.c));let[e,i,s,r]=n.h;t[Lt.neck]=t[Lt.chest].clone().multiply(xn(e*.5,i*.5+r,s*.5)),t[Lt.head]=t[Lt.chest].clone().multiply(xn(e,i,s));let o=an(n.p),a=(h,u)=>Qi(h,u),l=o.clone().add(a("spine","pelvis").applyQuaternion(t[0])),c=l.clone().add(a("chest","spine").applyQuaternion(t[Lt.spine]));return{q:t,pel:o,sho:{L:c.clone().add(a("Lsho","chest").applyQuaternion(t[Lt.chest])),R:c.clone().add(a("Rsho","chest").applyQuaternion(t[Lt.chest]))},hip:{L:o.clone().add(a("Lhip","pelvis").applyQuaternion(t[0])),R:o.clone().add(a("Rhip","pelvis").applyQuaternion(t[0]))}}}function Eu(n,t,e){let i=n==="L"?1:-1,s=Vn(Mn(t[1])*i,-bn(t[1])*bn(t[0]),bn(t[1])*Mn(t[0])).applyQuaternion(e),r=Vn(0,0,1).applyQuaternion(e),o=Vn().crossVectors(s,r);return o.lengthSq()<.001&&(o=Vn(1,0,0).applyQuaternion(e).negate()),o.normalize(),[s,s.clone().applyAxisAngle(o,t[2]*yr)]}var Su=(n,t)=>{if(!t[n+"a"].la)return t[n+"a"];let e=t.trunk,[i,s]=Eu(n,t[n+"a"].la,e.q[Lt.chest]),r=e.sho[n].clone().addScaledVector(i,Ji),o=r.clone().addScaledVector(s,ko),a=o.clone().sub(e.sho[n]).normalize(),l=r.sub(e.sho[n]);return l.addScaledVector(a,-l.dot(a)),{w:o,e:l.length()>.01?l.normalize():Vn(0,0,-1).applyQuaternion(e.q[Lt.chest]),Q:null}},pc=(n,t)=>t.t?t.pos.clone().sub(e1[n].clone().applyQuaternion(t.Q)):t.pos.clone();function s1(n,t,e,i=0){if(e<=0&&!i)return n;let s={p:gr(n.p,t.p,e),B:n.B.clone().slerp(t.B,e),c:gr(n.c,t.c,e),h:gr(n.h,t.h,e)},r=i*4*e*(1-e);s.p[1]+=r*(n.La.Q&&t.La.Q?.15:.8);for(let o of["L","R"]){let a=n[o],l=t[o],c=a.t&&l.t;s[o]={t:c,pos:(c?a.pos.clone():pc(o,a)).lerp(c?l.pos:pc(o,l),e),Q:a.Q.clone().slerp(l.Q,e),k:a.k.clone().lerp(l.k,e).normalize(),tb:a.tb+(l.tb-a.tb)*e},s[o].pos.y+=r;let h=n[o+"a"],u=t[o+"a"];if(h.la&&u.la)s[o+"a"]={la:gr(h.la,u.la,e)};else{let d=Su(o,n),f=Su(o,t);s[o+"a"]={w:d.w.clone().lerp(f.w,e),e:d.e.clone().lerp(f.e,e).normalize(),Q:d.Q&&f.Q?d.Q.clone().slerp(f.Q,e):e<.5?d.Q:f.Q,free:!(d.Q&&f.Q),k:e,g:d,h:f}}}return s.trunk=Bs(s),s}function r1(n){let{q:t,pel:e,sho:i,hip:s}=n.trunk,r={};for(let o of["L","R"]){let a=n[o],l=s[o],c=pc(o,a),h=c.clone().sub(l),u=h.length(),d=Math.min(u,qe.thigh+qe.shin-.003);r[o]=u-d,h.normalize();let f=a.k.clone().applyQuaternion(t[0]),g=(qe.thigh**2+d*d-qe.shin**2)/(2*qe.thigh*d),_=Math.acos(Math.max(-1,Math.min(1,g))),m=f.addScaledVector(h,-f.dot(h)).normalize(),p=l.clone().addScaledVector(h,Math.cos(_)*qe.thigh).addScaledVector(m,Math.sin(_)*qe.thigh),x=l.clone().addScaledVector(h,d);t[Lt[o+"thigh"]]=fr(p.clone().sub(l),m).multiply(pr.thigh),t[Lt[o+"shin"]]=fr(x.sub(p),m).multiply(pr.shin),t[Lt[o+"foot"]]=a.Q.clone(),t[Lt[o+"toe"]]=a.Q.clone().multiply(xn(0,a.tb,0));let v=t[Lt.chest],b=o==="L"?1:-1,R=n[o+"a"],T,A;if(R.la)[T,A]=Eu(o,R.la,v);else{let C=i[o],B=R.w.clone().sub(C),O=B.length(),V=Math.min(O,Ji+ko-.002);r[o+"a"]=O-V,B.normalize();let J=Math.acos(Math.max(-1,Math.min(1,(Ji*Ji+V*V-ko*ko)/(2*Ji*V)))),q=R.e.clone().addScaledVector(B,-R.e.dot(B)).normalize(),nt=C.clone().addScaledVector(B,Math.cos(J)*Ji).addScaledVector(q,Math.sin(J)*Ji);T=nt.clone().sub(C).normalize(),A=C.clone().addScaledVector(B,V).sub(nt).normalize()}let P=new ie().setFromUnitVectors(Vn(b,0,0).applyQuaternion(v),T).multiply(v),S=new ie().setFromUnitVectors(T,A).multiply(P);t[Lt[o+"uarm"]]=P,t[Lt[o+"farm"]]=S;let M=R.Q||S;if(R.free){let C=R.g.Q||S,B=R.h.Q||S;M=C.clone().slerp(B,R.k)}t[Lt[o+"hand"]]=M.clone()}return{pel:e,q:t,miss:r}}var kn=n=>[-n[0],...n.slice(1)],mc=n=>{let t={...n};for(let e of["a","t","k"])n[e]&&(t[e]=kn(n[e]));for(let e of["r","rl"])n[e]&&(t[e]=[-(n[e][0]||0),n[e][1]||0,-(n[e][2]||0)]);return t},gc=n=>n&&(Array.isArray(n)?n:n.c?{c:kn(n.c),e:kn(n.e)}:{...n,w:kn(n.w),e:n.e&&kn(n.e),f:n.f&&kn(n.f),u:n.u&&kn(n.u)}),xr=n=>({...n,p:kn(n.p),b:n.b.u?{u:kn(n.b.u),f:kn(n.b.f)}:[-n.b[0],n.b[1],-(n.b[2]||0)],c:n.c&&[-n.c[0],n.c[1],-n.c[2]],h:n.h&&[-n.h[0],n.h[1],-(n.h[2]||0),n.h[3]||0],L:mc(n.R),R:mc(n.L),la:gc(n.ra),ra:gc(n.la)}),Q=(n,t,e)=>({...n,...t?{L:t,R:mc(t)}:{},...e?{la:e,ra:gc(e)}:{}}),et=(n,t)=>({...n,...t}),o1=n=>{let t=n.map(e=>[e[0],ji(e[1]),e[2]||{}]);return e=>{for(let i=1;i<t.length;i++)if(e<=t[i][0]){let s=t[i-1],r=t[i],o=(e-s[0])/(r[0]-s[0]);return s1(s[1],r[1],r[2].lin?o:o*o*(3-2*o),r[2].hop||0)}return t[t.length-1][1]}},cn=n=>[...n.map(t=>[t[0]/2,t[1],t[2]]),...n.slice(1).map(t=>[.5+t[0]/2,xr(t[1]),t[2]])],qt=Q({p:[0,.945,0],b:[0,0,0]},{a:[.1,.085,-.01],r:[6,0,0]},[4,9,12]),wu=Qi("Lsho","pelvis").y+Qi("pelvis","Lank").y;function ks(n,t,e,i=.1){let s=9,r;for(let h=20;h<=115;h+=.5){let u=ln+.059*bn(h)+.127*Mn(h),d=e+.059*Mn(h)-.127*bn(h),f=Math.abs(Math.hypot(n-u,t-d)-wu+.006);f<s&&(s=f,r=[h,u,d])}let[o,a,l]=r,c=Math.acos((n-a)/wu)/yr;return{p:[0,n-.475*bn(c),t-.475*Mn(c)],b:[0,c,0],L:{t:[i,ln,e],r:[0,o,0],tb:-o+4},R:{t:[-i,ln,e],r:[0,o,0],tb:-o+4},f:c}}var vr=-1.27,Ti=(n,t,e=0)=>({w:[n,.05,t],e:[.5,.1,-1],f:[-.1*e,-.12,1]}),zn=Q(ks(.568,0,vr),null,Ti(.19,0));zn.h=[0,-16];var a1=(n,t)=>{let e=(n-.055)/.93,i=Math.acos(e)/yr;return{p:[0,.055+.455*e,t+.455*Mn(i)],b:[0,i,0],f:i}},Ai=(n,t,e,i)=>{n.b[1]<0&&(e=-e);let s=Bs(ji(n)),r=s.hip[t],o=Vn(0,-bn(e),-Mn(e)).applyQuaternion(s.q[0]),a=r.clone().addScaledVector(o,.826);return i!=null&&(a.x=i),[a.x,a.y,a.z]},ce=Q({p:[0,.115,0],b:[0,-90,0],h:[0,6]},{a:[.1,.088,.862],rl:[6,12,0]},[2,12,6]),Ei=Q({p:[0,.115,0],b:[0,90,0],h:[0,-8]},{a:[.1,.085,-.86],rl:[0,62,0]},[0,14,6]),vn=Q({p:[0,.5,-.47],b:[0,82,0],h:[0,-14]},{a:[.1,.07,-.925],rl:[0,68,0]},Ti(.18,0)),Tu={u:[0,0,1],f:[-1,0,0]},Ve={p:[0,.205,0],b:Tu,h:[0,4,8],L:{a:[0,.11,-.86],rl:[0,14,0]},R:{a:[0,.295,-.86],rl:[0,14,0]},la:{w:[-.04,.055,.98],e:[-1,0,.2],f:[0,0,1]},ra:{w:[-.3,.05,.24],e:[-.3,1,.2],f:[-.3,-.1,1]}},oi=Q({p:[0,.57,0],b:[0,2,0]},{a:[.1,.085,.42],r:[4,0,0]},[28,8,52]),Hn=Q({p:[0,.885,0],b:[0,0,0]},{a:[.11,.085,.32],r:[5,0,0]},[0,14,8]),zo=Q(qt,{a:[.1,.085,0],r:[4,0,0]},{w:[.2,1.28,.42],e:[.5,-1,-.1],f:[0,1,.02],u:[0,0,-1]}),T1=Q(qt,null,{w:[.06,1.02,.16],e:[1,-.3,-.3]}),oe=["mat",0];var fe={view:"side",look:[0,.3,0],d:3.9,e:.3},l1=(n,t={},e=.012)=>[[0,n],[.5,{...n,p:[n.p[0],n.p[1]+(t.y??e*.3),n.p[2]],c:[(n.c||[0,0,0])[0],(n.c||[0,0,0])[1]-1.6,(n.c||[0,0,0])[2]],...t}],[1,n]],mt={};{let n=Q(Hn,{a:[.12,.085,.43],r:[6,0,0]},[26,6,40]);n.p=[0,.535,0],mt.wallsit={cyc:8,keys:[[0,et(Hn,{L:n.L,R:n.R,p:[0,.8,0]})],[.22,n],[.55,{...n,c:[0,-1.5,0]}],[.85,n],[1,et(Hn,{L:n.L,R:n.R,p:[0,.8,0]})]],props:[["back",-.135]],caps:[[0,0],[.08,1],[.24,2]],view:"side"}}{let n=r=>Q({p:[0,.055+.455*bn(r),.455*Mn(r)],b:[0,r,0]},{a:[.1,.075,-.41],r:[0,158,0]}),t=et(n(3),{la:[40,10,95],ra:[40,10,95]}),e=et(n(56),{la:[72,12,70],ra:[72,12,70]}),i=Q(n(74),null,{w:[.2,.05,1],e:[.7,.6,-.6],f:[0,-.1,1]}),s=Q(n(62),null,{w:[.2,.05,1],e:[.7,.4,-.6],f:[0,-.1,1]});mt.nordic={cyc:7,keys:[[0,t],[.1,t],[.62,e],[.7,i],[.78,s],[.95,t],[1,t]],props:[["bar",-.47],["mat",.3]],caps:[[0,0],[.1,1],[.62,2]],look:[0,.5,.35],d:4.4}}{let t=e=>{let i=a1(e,-.775);return Q({...i,h:[0,-12]},{a:[.09,.22,-1.145],rl:[0,60,0]},Ti(.24,.03))};mt.kneepush={cyc:3,keys:[[0,t(.56)],[.45,t(.19)],[.55,t(.19)],[1,t(.56)]],props:[["mat",-.3]],caps:[[0,0],[.08,1],[.55,2]],look:[0,.3,-.3],d:3.7,view:"side"}}{let n=(t,e)=>{t=(t+1)%1;let i=e*.09,s,r,o;if(t<.44){let a=t/.44;s=.27-.56*a,r=.085+(a>.75?(a-.75)*.2:0),o=a<.2?-10*(1-a/.2):a>.6?(a-.6)*70:0}else{let a=(t-.44)/.56,l=a*a*(3-2*a);s=-.29+.56*l+.3*Math.sin(Math.PI*a)*a,r=.9-Math.sqrt(.676-s*s)+.05*Math.sin(Math.PI*a),o=28-38*l}return{a:[i,r,s],r:[0,o,0]}};mt.bounds={cyc:.72,adv:1.27,pose:t=>ji({p:[0,.935+.022*Math.cos(t*4*Math.PI-2.6),0],b:[0,2,0],c:[5*Math.cos(t*2*Math.PI),2,0],L:n(t,1),R:n(t-.5,-1),la:[-34*Math.cos(t*2*Math.PI-.5),10,70],ra:[34*Math.cos(t*2*Math.PI-.5),10,70]}),caps:[[0,1]],view:"side",look:null}}var In=Q({p:[0,.37,-.06],b:[0,62,0],c:[0,6,0],h:[0,-20]},{t:[.15,ln,.12],r:[8,26,0],tb:-22,k:[.35,0,1]},Ti(.19,.38)),Pn=Q(ks(.568,.38,vr+.38),null,Ti(.19,.38));Pn.h=[0,-14];{let n=Q({p:[0,1.16,.06],b:[0,0,0],h:[0,-8]},{a:[.1,.3,.05],r:[4,42,0]},[168,10,6]),t=Q({p:[0,.72,-.02],b:[0,28,0],c:[0,6,0]},{a:[.13,.085,.02],r:[7,0,0]},[-35,12,20]),e=et(qt,{});mt.burpee={cyc:4.4,keys:[[0,e],[.16,In],[.2,In],[.32,Pn,{hop:.1}],[.42,Pn],[.54,In,{hop:.12}],[.58,In],[.68,t],[.77,n],[.87,t],[1,e]],caps:[[0,0],[.2,1],[.44,2]],look:[0,.98,-.05],d:6.2}}mt.jumpin={cyc:1.9,keys:[[0,Pn],[.08,Pn],[.36,In,{hop:.14}],[.52,In],[.84,Pn,{hop:.12}],[1,Pn]],props:[["mat",-.15]],caps:[[0,0],[.1,1],[.54,2]],look:[0,.36,-.1],d:4};{let n=Q({p:[0,.925,0],b:[0,1,0]},{a:[.075,.095,0],r:[5,4,0]},[0,8,8]),t=e=>Q({p:[0,.885,0],b:[0,1,0]},{a:[.34,.095,0],r:[14,4,0],k:[.4,0,1]},[0,e,e>100?14:4]);mt.jacks={cyc:1,keys:[[0,n],[.5,t(168),{hop:.06}],[1,n,{hop:.06}]],caps:[[0,0],[.14,1],[.6,2]],view:"front",look:[0,1,0],d:5.6},mt.jumpt={cyc:1,keys:[[0,n],[.5,t(90),{hop:.06}],[1,n,{hop:.06}]],caps:[[0,0],[.14,1],[.6,2]],view:"front",look:[0,1,0],d:5.6}}{let n={p:[-.05,.91,0],b:[0,8,0],c:[14,26,0],h:[0,6],R:{a:[-.07,.09,0],r:[-4,2,0]},L:{a:[-.01,.68,.3],r:[-20,6,-50],k:[1,0,.7]},ra:{w:[-.03,.82,.33],e:[-.6,-.4,-.6]},la:[-30,44,30]};mt.toetap={cyc:1.25,keys:[[0,n],[.12,n],[.5,xr(n),{hop:.05}],[.62,xr(n)],[1,n,{hop:.05}]],caps:[[0,1],[.3,0],[.5,1],[.8,2]],view:"front"}}{let n={p:[0,.875,.02],b:[-34,4,0],c:[0,6,0],h:[30,0],L:{a:[.09,.085,.2],r:[-8,0,0]},R:{t:[-.14,ln,-.14],r:[-46,16,0],tb:-14},la:{w:[.08,1.39,.38],e:[.3,-1,0]},ra:{w:[-.06,1.38,.27],e:[-.4,-1,0]}},t=et(n,{b:[-48,6,0],h:[42,0],la:{w:[.02,1.38,.68],e:[.5,-1,0]}}),e=et(n,{b:[14,8,0],c:[10,6,0],h:[-20,0],R:{t:[-.14,ln,-.14],r:[-6,34,0],tb:-32},ra:{w:[0,1.38,.66],e:[-.5,-1,0]},la:{w:[.12,1.37,.24],e:[.4,-1,0]}});mt.punch={cyc:1.25,keys:[[0,n],[.1,n],[.24,t],[.44,n],[.56,n],[.72,e],[.94,n],[1,n]],caps:[[0,0],[.14,1],[.3,2],[.58,1],[.78,2]],view:"front"}}var Ki=n=>{let t=ks(.05+.28*bn(n),.28*Mn(n),-1.34);return t.h=[0,-14],Q(t,null,{w:[.13,.05,.245],e:[.25,-1,-.5],f:[-.1,-.02,1]})};mt.saw={cyc:3.4,keys:[[0,Ki(-10)],[.5,Ki(13)],[1,Ki(-10)]],props:[["mat",-.45]],caps:[[0,0],[.06,1],[.5,2]],look:[0,.3,-.45],d:3.7};var $i=Q(ks(.566,0,vr,.2),null,Ti(.17,0));$i.h=[0,-16];{let n=et($i,{p:[.035,$i.p[1],$i.p[2]],ra:{w:[.1,.56,.1],e:[-1,-.5,.2]}});mt.taps={cyc:2.6,keys:cn([[0,$i],[.3,n],[.55,n],[.9,$i],[1,$i]]),props:[["mat",-.55]],caps:[[0,0],[.1,1],[.5,1],[.86,2]],look:[0,.34,-.5],d:3.9};let t=et(zn,{L:{a:Ai(zn,"L",22),rl:[0,40,0]}});mt.plankleg={cyc:5,keys:cn([[0,zn],[.36,t],[.6,t],[.94,zn],[1,zn]]),props:[["mat",-.55]],caps:[[0,0],[.06,1],[.34,2],[.56,1],[.84,2]],look:[0,.34,-.5],d:3.9}}{let n={p:[0,.5,0],b:Tu,h:[0,0,-4],la:{w:[-.24,.05,.475],e:[0,-1,0],f:[-1,-.02,0]},ra:[2,10,10],R:{a:[0,.56,-.84],rl:[0,10,0]},L:{a:[0,.3,-.8],rl:[0,10,0]}},t=et(n,{p:[0,.4,.02],b:{u:[0,.1,1],f:[-1,0,0]},L:{a:[0,.1,-.76],rl:[0,10,0]}});mt.copen={cyc:8,keys:[[0,t],[.05,t],[.2,n],[.5,{...n,p:[0,.506,0]}],[.8,n],[.95,t],[1,t]],props:[["chairside",-.9],["mat",.2]],caps:[[0,0],[.07,1],[.24,2]],look:[0,.42,-.15],d:3.9}}{let n=et(ce,{c:[0,0,0]}),t=Q(et(ce,{c:[0,30,0],h:[0,16]}),{a:[.07,.36,.82],rl:[2,38,0]},[22,10,4]);mt.hollow={cyc:8,keys:[[0,n],[.05,n],[.2,t],[.5,{...t,c:[0,28,0]}],[.8,t],[.95,n],[1,n]],props:[oe],caps:[[0,0],[.07,1],[.24,2]],...fe};let e={p:[0,.125,.02],b:[0,-34,0],c:[-8,24,0],h:[0,2],L:{a:[.1,.3,.5],r:[2,-8,0]},R:{a:[-.1,.088,.86],rl:[-6,-40,0]},ra:[62,6,88],la:[-46,12,88]};mt.sprinter={cyc:5,keys:cn([[0,ce],[.06,ce],[.42,e],[.56,e],[.96,ce],[1,ce]]),props:[oe],caps:[[0,0],[.05,1],[.3,2],[.55,1],[.8,2]],...fe};let i=et(ce,{L:{a:[.13,.085,.44],r:[5,0,0]}}),s=et(i,{R:{a:Ai(i,"R",44),rl:[-4,6,0]}});mt.slr={cyc:4,keys:[[0,i],[.08,i],[.42,s],[.56,s],[1,i]],props:[oe],caps:[[0,0],[.07,1],[.2,2]],...fe};let r=et(ce,{R:{a:[-.1,.085,.4],r:[-4,-12,0]}});mt.heelslide={cyc:4.4,keys:cn([[0,ce],[.06,ce],[.48,r],[.56,r],[1,ce]]),props:[oe],caps:[[0,0],[.05,1],[.28,2],[.54,1],[.78,2]],...fe}}{let n=et(Ve,{R:{a:Ai(Ve,"R",0),rl:[0,4,0]}}),t=Bs(ji(Ve)).hip.R,e=c=>[0,t.y+.826*Mn(c),t.z-.826*bn(c)],i=et(Ve,{R:{a:e(0),rl:[0,4,0]}}),s=et(Ve,{R:{a:e(38),rl:[0,4,0]}});mt.sideleg={cyc:3.4,keys:[[0,i],[.06,i],[.45,s],[.56,s],[1,i]],props:[oe],caps:[[0,0],[.06,1],[.56,2]],...fe};let r=et(Ve,{R:{a:[-.3,.3,-.5],rl:[0,20,0]}}),o=et(Ve,{R:{a:[-.79,.32,-.2],rl:[0,30,0]}});mt.turnkick={cyc:4,keys:[[0,r],[.1,r],[.45,o],[.6,o],[1,r]],props:[oe],caps:[[0,0],[.1,1],[.56,2]],...fe,look:[0,.35,0]};let a=et(Ve,{L:{a:[0,.1,-.6],rl:[0,10,0]},R:{a:[0,.24,-.6],rl:[0,10,0]}}),l=et(a,{R:{a:[0,.235,-.6],rl:[-30,10,0],k:[-1,0,.35]}});mt.clam={cyc:3.4,keys:[[0,a],[.06,a],[.45,l],[.58,l],[1,a]],props:[oe],caps:[[0,0],[.06,1],[.58,2]],...fe}}{let n=et(vn,{la:{w:[.16,.66,.5],e:[.2,-1,0],f:[0,.05,1]},R:{a:[-.1,.56,-1.325],rl:[0,40,0]},p:[0,.502,-.47]});mt.birddog={cyc:7,keys:cn([[0,vn],[.06,vn],[.32,n],[.7,n],[.95,vn],[1,vn]]),props:[["mat",-.4]],caps:[[0,0],[.05,1],[.17,2],[.5,0],[.55,1],[.67,2]],look:[0,.42,-.4],d:4.2};let t=l=>Q(et(Ei,{c:[0,-17,0],h:[0,-6]}),{a:[.1,.11,-.858],rl:[0,62,0]},[-12,l,l>100?4:8]);mt.swim={cyc:4.6,keys:[[0,t(166)],[.06,t(166)],[.28,t(90)],[.5,t(14)],[.56,t(14)],[.78,t(90)],[1,t(166)]],props:[["mat",.1]],caps:[[0,0],[.06,1],[.54,2]],look:[0,.25,.1],d:4,e:.42,view:"side"};let e=(l,c)=>Q(et(Ei,{c:[0,l,0],h:[0,-4]}),null,[-90,c,6]);mt.fly={cyc:3.4,keys:[[0,e(-3,86)],[.08,e(-3,86)],[.42,e(-19,64)],[.58,e(-19,64)],[1,e(-3,86)]],props:[["mat",.1]],caps:[[0,0],[.08,1],[.5,2]],look:[0,.25,.1],d:4,e:.42,view:"side"};let i=Q(et(Ei,{c:[0,0,0],h:[0,0]}),null,{w:[.23,.05,.33],e:[.5,1,-.8],f:[0,-.1,1]}),s=Q({p:[0,.125,0],b:[0,76,0],c:[0,-58,0],h:[0,-10]},{a:[.1,.085,-.84],rl:[0,74,0]},{w:[.23,.05,.33],e:[.5,.2,-1],f:[0,-.1,1]});mt.cobra={cyc:8,keys:[[0,i],[.06,i],[.3,s],[.55,{...s,c:[0,-60,0]}],[.78,s],[1,i]],props:[["mat",-.1]],caps:[[0,0],[.08,1],[.34,2]],look:[0,.32,-.1],d:3.7};let r=(l,c)=>({p:[0,.8,-.62],b:[0,140,0],c:[0,-4,0],h:[0,14],L:{t:[.1,ln,-.99],r:[0,l,0],tb:-l+4},R:{t:[-.1,ln,-.99],r:[0,c,0],tb:-c+4},la:{w:[.19,.05,.02],e:[.8,0,-.6],f:[0,-.12,1]},ra:{w:[-.19,.05,.02],e:[-.8,0,-.6],f:[0,-.12,1]}});mt.downdog={cyc:5,keys:[[0,r(16,44)],[.12,r(16,44)],[.5,r(44,16)],[.62,r(44,16)],[1,r(16,44)]],props:[["mat",-.5]],caps:[[0,0],[.28,1],[.6,2]],look:[0,.48,-.5],d:4};let o=(l,c)=>Q({p:[0,c,l],b:[0,86,0],h:[0,-10]},{a:[.43,.07,-.74],rl:[40,58,0],k:[1,0,.55]},{w:[.13,.05,.5],e:[.3,-1,-.5],f:[-.1,-.02,1]});mt.frog={cyc:5,keys:[[0,o(-.3,.35)],[.1,o(-.3,.35)],[.5,o(-.43,.33)],[.6,o(-.43,.33)],[1,o(-.3,.35)]],props:[["mat",-.2]],caps:[[0,0],[.1,1],[.58,2]],look:[0,.3,-.1],d:3.8,view:"side",e:.45,a:-.95};let a=(l,c)=>et(vn,{p:[-.02,c,l],b:[0,84,0],L:{a:[.76,.085,-.44],r:[12,0,0]}});mt.adrock={cyc:4.4,keys:[[0,a(-.42,.5)],[.08,a(-.42,.5)],[.48,a(-.64,.42)],[.58,a(-.64,.42)],[1,a(-.42,.5)]],props:[["mat",-.35]],caps:[[0,0],[.1,1],[.2,2]],look:[.1,.35,-.3],d:4,view:"side",e:.4,a:.75}}{let n=Q({p:[0,.125,0],b:[0,-14,0],c:[0,4,0],h:[0,14]},{a:[.1,.088,.838],r:[6,-76,0]},{w:[.26,.05,-.2],e:[.5,.4,-1],f:[.3,-.1,-1]}),t=et(n,{R:{a:[-.1,.088,.812],r:[-6,-66,0]}}),e=et(n,{R:{a:[-.1,.1,.842],r:[-6,-92,0]}});mt.quadset={cyc:5,keys:[[0,t],[.1,t],[.25,e],[.7,e],[.85,t],[1,t]],props:[oe,["roll",.45,-.1]],caps:[[0,0],[.12,1],[.3,2]],look:[0,.34,.3],d:3.3};let i=(r,o)=>({p:[0,.14,0],b:[o,-10,0],c:[o*.3,4,0],h:[o*.4,4],L:{a:[.27,.08,.42],r:[r[0]*30+8,0,-r[0]*58],k:r},R:{a:[-.27,.08,.42],r:[r[0]*30-8,0,-r[0]*58],k:r},la:{w:[.24,.05,-.17],e:[.4,.3,-1],f:[.3,-.1,-1]},ra:{w:[-.24,.05,-.17],e:[-.4,.3,-1],f:[-.3,-.1,-1]}});mt.ninety={cyc:5,keys:[[0,i([1,.12,.1],10)],[.12,i([1,.12,.1],10)],[.31,i([0,1,.3],0)],[.5,i([-1,.12,.1],-10)],[.62,i([-1,.12,.1],-10)],[.81,i([0,1,.3],0)],[1,i([1,.12,.1],10)]],props:[oe],caps:[[0,0],[.14,1],[.5,2],[.64,1]],look:[0,.36,.1],d:3.3,view:"front",e:.3};let s=r=>Q({p:[0,.14,0],b:[0,7,0],c:[0,8,0],h:[0,-4]},{a:[.055,.075,.34],r:[0,6,-84],k:[1,r,.2]},{w:[.07,.17,.36],e:[1,0,-.5],f:[-.3,-.6,.8]});mt.butterfly={cyc:6,keys:[[0,s(.5)],[.5,s(.16)],[1,s(.5)]],props:[oe],caps:[[0,0],[.2,1],[.45,2]],look:[0,.4,.1],d:3,view:"front",e:.2}}var ri={p:[.04,.935,0],b:[0,0,0],R:{a:[-.05,.085,0],r:[-4,0,0]}};{let n={...ri,L:{a:[.13,.085,-.01],r:[6,0,0]},la:[4,10,10],ra:[4,10,10]},t={p:[.042,.935,.02],b:[0,86,0],c:[0,-4,0],h:[0,-18],R:{a:[-.05,.085,0],r:[-4,0,0]},L:{a:[.13,.9,-.83],rl:[0,30,0]},la:[170,10,4],ra:[170,10,4]};t.p[2]=.03,mt.tstand={cyc:7,keys:[[0,n],[.06,n],[.32,t],[.5,{...t,b:[0,87,0]}],[.72,t],[.95,n],[1,n]],caps:[[0,0],[.1,1],[.34,2]],look:[0,.8,0],d:4.8};let e={...ri,c:[0,7,0],L:{a:[.11,.52,.37],r:[2,10,0]},la:{w:[.17,1,.31],e:[1,-.2,-.4],f:[-.1,-.4,1]},ra:{w:[.03,1,.3],e:[-1,-.2,-.4],f:[.1,-.4,1]}};mt.kneebal={cyc:7,keys:[[0,n],[.05,n],[.25,e],[.5,{...e,c:[0,5,0]}],[.75,e],[.95,n],[1,n]],caps:[[0,0],[.08,1],[.28,2]]};let i=h=>{let u=[Mn(h),-bn(h),0],d=[bn(h),Mn(h),0],f=[-.05,.9,0],g=f.map((p,x)=>p+.092*d[x]);g[2]+=.035;let _={p:g,b:{u:[0,.05,1],f:u},h:[0,-10],R:{a:[-.05,.085,0],r:[-4,0,0]},la:[0,88,4],ra:[0,88,4],L:null},m=[g[0]+.092*d[0],g[1]+.092*d[1]-.04,-.826];return _.L={a:m,rl:[0,24,0]},_};mt.airplane={cyc:6.5,keys:[[0,i(0)],[.1,i(0)],[.45,i(42)],[.58,i(42)],[1,i(0)]],caps:[[0,0],[.1,1],[.58,2]],look:[0,.8,0],d:4.9,view:"front",a:-.6};let s={p:[.03,.75,-.13],b:[0,26,0],c:[0,2,0],h:[0,-10],R:{a:[-.05,.085,0],r:[-4,0,0]},L:{a:[.12,.3,.55],r:[2,-16,0]},la:[70,8,6],ra:[70,8,6]};mt.slsquat={cyc:7,keys:[[0,n],[.05,n],[.25,s],[.5,{...s,c:[0,0,0]}],[.75,s],[.95,n],[1,n]],caps:[[0,0],[.08,1],[.28,2]]};let r={...ri,L:{a:[.14,.28,-.2],r:[4,30,0]},la:[0,76,6],ra:[0,76,6]};mt.slbal={cyc:6,keys:[[0,{...r,b:[0,0,1]}],[.3,{...r,b:[0,1,-1.6],la:[0,82,6]}],[.65,{...r,b:[0,0,1.6],ra:[0,84,6]}],[1,{...r,b:[0,0,1]}]],caps:[[0,0],[.3,1],[.65,2]],view:"front"};let o=Q(In,null,null),a={p:[0,.56,0],b:[0,2,0],c:[0,-6,0],h:[0,-8],R:{a:[-.1,.085,.42],r:[-3,0,0]},L:{t:[.1,ln,-.52],r:[0,58,0],tb:-54},la:[168,8,4],ra:[168,8,4]},l={p:[0,.48,.03],b:[0,62,0],c:[0,24,0],h:[0,-8],R:a.R,L:a.L,ra:{w:[-0,.16,.56],e:[.1,-1,-.3],f:[.2,-.3,1]},la:{w:[.2,.05,.46],e:[.5,.2,-1],f:[0,-.1,1]}},c={p:[-.04,.935,.42],b:[0,0,0],R:{a:[-.1,.085,.42],r:[-3,0,0]},L:{a:[.07,.52,.78],r:[2,10,0]},la:[-30,8,80],ra:[40,8,85]};mt.lungeflow={cyc:7,keys:[[0,a],[.08,a],[.19,{...a,p:[0,.53,.02],b:[0,26,0],c:[0,8,0],la:[78,16,24],ra:[78,16,24]}],[.32,l],[.42,l],[.66,c],[.84,c],[1,a]],caps:[[0,0],[.12,1],[.46,2]],look:[0,.9,.1],d:5.2}}{let n=(a,l)=>({p:[.04,l,.02],b:[0,2,0],R:{t:[-.05,ln,.1],r:[-4,a,0],tb:-a},L:{a:[.1,.34,-.2],r:[2,40,0]},la:{w:[.2,1.28,.42],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:[2,12,10]});mt.slcalf={cyc:2.8,keys:[[0,n(0,.93)],[.4,n(40,1)],[.56,n(40,1)],[1,n(0,.93)]],props:[["front",.47]],caps:[[0,0],[.1,1],[.56,2]],feet:1};let t=(a,l,c)=>Q({p:[0,a,0],b:[0,3,0]},{t:[.08,ln+c,.1],r:[5,l,0],tb:-l*.6},[-6,14,62]);mt.hops={cyc:.46,keys:[[0,t(.915,9,0)],[.5,t(1.03,34,.07)],[1,t(.915,9,0)]],caps:[[0,2]],feet:1};let e=a=>Q({p:[0,.9,.02],b:[0,-7,0],h:[0,6]},{a:[.1,.085,.3],r:[4,a,0]},[4,10,10]);mt.tib={cyc:2.4,keys:[[0,e(0)],[.35,e(-30)],[.55,e(-30)],[1,e(0)]],props:[["back",-.14]],caps:[[0,0],[.1,1],[.55,2]],feet:1,view:"side"};let i=(a,l,c)=>Q({p:[0,c,l],b:[0,18,0],h:[0,-8]},{t:[.14,ln,.12],r:[10,a,0],tb:-a+2,k:[.4,0,1]},[62,8,14]);mt.toeroll={cyc:3.6,keys:[[0,i(24,-.07,.31)],[.08,i(24,-.07,.31)],[.5,i(58,.05,.34)],[.62,i(58,.05,.34)],[1,i(24,-.07,.31)]],caps:[[0,0],[.1,1],[.6,2]],look:[0,.55,0],d:3.6,feet:1};let s=Q(qt,{a:[.1,.085,-.01],r:[6,-20,0]}),r=Q(et(qt,{p:[0,1.02,.05]}),{t:[.1,ln,.115],r:[6,42,0],tb:-40});mt.toeraise={cyc:4,keys:[[0,qt],[.22,s],[.34,s],[.5,qt],[.72,r],[.84,r],[1,qt]],caps:[[0,0],[.1,1],[.5,2]],feet:1};let o=a=>et(oi,{h:[0,18],R:{a:[-.1,.087+a*.014,.42],r:[-4,a*12,0],tb:a*26}});mt.towel={cyc:2.2,keys:[[0,o(0)],[.35,o(1)],[.55,o(1)],[1,o(0)]],props:[["chair",0],["towel",.53,-.1]],caps:[[0,0],[.1,1],[.55,2]],look:[0,.62,.1],d:3.9,feet:1,view:"side"}}{let n=Q(zo,null),t=et(n,{L:{a:[.1,.55,-.39],r:[4,82,0]}});mt.hamcurl={cyc:5,keys:cn([[0,n],[.05,n],[.42,t],[.55,t],[.96,n],[1,n]]),props:[["front",.47]],caps:[[0,0],[.05,1],[.28,2],[.54,1],[.78,2]]};let e=et(oi,{b:[0,44,0],h:[0,-16],p:[0,.58,.03],L:{a:[.11,.085,.3],r:[5,0,0]},R:{a:[-.11,.085,.3],r:[-5,0,0]},la:[72,6,8],ra:[72,6,8]}),i=et(e,{b:[0,4,0],p:[0,.57,0],h:[0,0],la:[50,6,20],ra:[50,6,20]}),s=et(e,{b:[0,0,0],h:[0,0],p:[0,.945,.29],la:[10,8,10],ra:[10,8,10]});mt.sitstand={cyc:5,keys:[[0,i],[.06,i],[.2,e],[.42,s],[.55,s],[.82,e],[.94,i],[1,i]],props:[["chair",0]],caps:[[0,0],[.08,1],[.56,2]]};let r=et(Hn,{p:[0,.685,0],la:[30,8,10],ra:[30,8,10]});mt.wallhalf={cyc:4.4,keys:[[0,Hn],[.05,Hn],[.45,r],[.58,r],[1,Hn]],props:[["back",-.135]],caps:[[0,0],[.06,1],[.58,2]],view:"side"};let o=f=>Q(f,null,{w:[.24,1.915,0],e:[1,-.2,-.3]}),a=f=>Q(et(f,{c:[0,-4,0]}),null,{w:[.43,1.5,-.02],e:[.5,-1,-.15]});mt.wext={cyc:3.4,keys:[[0,o(qt)],[.08,o(qt)],[.45,a(qt)],[.62,a(qt)],[1,o(qt)]],caps:[[0,0],[.1,1],[.45,2]],view:"front",look:[0,1,0],d:5.4};let l=Q(et(Hn,{p:[0,.93,0]}),{a:[.11,.085,.16],r:[5,0,0]}),c=Q(l,null,{w:[.3,1.87,-.03],e:[1,-.3,-.1]}),h=Q(l,null,{w:[.43,1.48,-.03],e:[.5,-1,-.02]});mt.angels={cyc:4.4,keys:[[0,h],[.08,h],[.48,c],[.56,c],[1,h]],props:[["back",-.135]],caps:[[0,0],[.1,1],[.56,2]],view:"front",look:[0,1,0],d:5.4};let u=(f,g)=>et(qt,{h:[0,f,0,g]});mt.chin={cyc:5,keys:[[0,u(-4,16)],[.1,u(-4,16)],[.35,u(6,-9)],[.75,u(6,-9)],[1,u(-4,16)]],caps:[[0,0],[.12,1],[.36,2]],look:[0,1.46,0],d:2.1,e:.06,view:"side"};let d=f=>Q(et(qt,{b:[0,f*.16,0],c:[0,f,0],h:[0,f*.5],p:[0,.945,-f*.0016]}),null,{w:[.09,1.05-0*f,-.145],e:[1,-.1,-.8]});mt.backext={cyc:5,keys:[[0,d(0)],[.08,d(0)],[.45,d(-30)],[.6,d(-30)],[1,d(0)]],caps:[[0,0],[.1,1],[.62,2]]}}{let n=Q({p:[0,.31,-.1],b:[0,20,0],c:[0,2,0],h:[0,-10]},{a:[.2,.085,.05],r:[24,0,0],k:[.62,0,1]},{w:[.035,.72,.22],e:[1,-.9,.25],f:[-.12,1,.15],u:[1,0,0]});mt.deepsquat={cyc:7,keys:l1(n),caps:[[0,0],[.25,1],[.6,2]],look:[0,.5,0],d:3.5,view:"front",a:-.5};let t=Q({p:[0,.76,-.13],b:[0,34,0],c:[0,2,0],h:[0,-20]},{a:[.13,.085,0],r:[7,0,0]},[38,7,2]),e=Q({p:[0,1.13,.02],b:[0,2,0],h:[0,-4]},{a:[.11,.27,-.02],r:[4,44,0]},[6,10,4]),i=et(t,{p:[0,.8,-.1],b:[0,28,0],la:[32,7,2],ra:[32,7,2]});mt.trapjump={cyc:2.6,keys:[[0,t],[.22,t],[.42,e],[.6,i],[.72,t],[1,t]],props:[["trap"]],caps:[[0,0],[.22,1],[.6,2]]};let s=(r,o)=>({...ri,L:{a:r,r:o},la:{w:[.17,1,.03],e:[1,-.1,-.5]},ra:{w:[-.1,1,.03],e:[-1,-.1,-.5]}});mt.band={cyc:3.4,keys:[[0,s([.45,.15,.04],[8,0,8])],[.08,s([.45,.15,.04],[8,0,8])],[.45,s([-.16,.14,.17],[4,0,-8])],[.58,s([-.16,.14,.17],[4,0,-8])],[1,s([.45,.15,.04],[8,0,8])]],props:[["band",1.15]],caps:[[0,0],[.08,1],[.58,2]],view:"front"}}var _c={},Au=()=>{for(let n in mt){let t=mt[n],e=t.keys?o1(t.keys):t.pose;_c["f_"+n]={view:"side",hits:[],...t,keys:void 0,f:i=>e(i),solver:r1}}};var hn=.026,xc=Math.PI/180,es=n=>Math.sin(n*xc),Ci=n=>Math.cos(n*xc),tt=(n,t,e,i={})=>{mt[n]={cyc:t,keys:e,caps:[[0,0],[.12,1],[.56,2]],...i}},Wt=(n,t,e=.42,i=.56)=>[[0,n],[.06,n],[e,t],[i,t],[.97,n],[1,n]],Be=(n,t)=>[[0,n],[.05,n],[.2,t],[.5,{...t,c:[(t.c||[0,0,0])[0],(t.c||[0,0,0])[1]-1.5,(t.c||[0,0,0])[2]]}],[.8,t],[.96,n],[1,n]],Ho=(n,t,e)=>{let i=[...n];return i[t]+=e,i};var Ru=(n,t,e)=>n.a?{...n,a:Ho(n.a,t,e)}:{...n,t:Ho(n.t,t,e)},Cu=(n,t,e)=>n&&n.w?{...n,w:Ho(n.w,t,e)}:n,ts=(n,t,e)=>({...n,p:Ho(n.p,t,e),L:Ru(n.L,t,e),R:Ru(n.R,t,e),la:Cu(n.la,t,e),ra:Cu(n.ra,t,e)}),zs=(n,t,e,i=.13,s=t+48)=>Q({p:[0,n,e],b:[0,t,0],c:[0,3,0],h:[0,-t*.5]},{a:[i,.085,0],r:[10,0,0],k:[.28,0,1]},[s,7,8]);tt("minisquat",3.4,Wt(Q(qt,null,[20,8,14]),zs(.83,18,-.07)));tt("squat",3.6,Wt(Q(qt,null,[20,8,14]),zs(.47,40,-.2)),{a:-1.1});{let n=Q({p:[0,.93,-.06],b:[0,2,0]},{a:[.11,.085,0],r:[6,0,0]},[40,8,10]),t=Q({p:[0,.53,-.41],b:[0,12,0],h:[0,-4]},{a:[.11,.085,0],r:[6,0,0]},[80,8,6]);tt("spanish",7,Be(n,t),{props:[["anchor",[0,.5,.95]],["line",[9,"0,.5,.95","#e8622a",.016]],["line",[16,"0,.5,.95","#e8622a",.016]]],look:[0,.8,.15],d:5.2});let e={p:[.01,.895,-.02],b:[0,6,0],L:{a:[.11,.085,.1],r:[5,0,0]},R:{a:[-.1,.085,-.08],r:[-4,0,0]},la:[6,14,14],ra:[6,14,14]};tt("tke",3.2,Wt(e,{...e,p:[0,.94,-.01],b:[0,1,0]},.3,.6),{props:[["anchor",[-.1,.5,.95]],["line",[16,"-.1,.5,.95"]]],look:[0,.85,.25],d:5.2})}{let n=Q({p:[0,1.125,.34],b:[0,1,0]},{a:[.1,.265,.34],r:[6,0,0]},[4,9,12]);tt("stepup",4.2,[[0,qt],[.06,qt],[.2,{p:[-.02,.96,.06],b:[0,13,0],L:{t:[.1,hn,.06],r:[6,24,0],tb:-22},R:{a:[-.1,.265,.34],r:[-5,0,0]},la:[-16,10,30],ra:[24,10,30]}],[.42,n],[.56,n],[.8,{p:[-.03,.93,.1],b:[0,14,0],L:{t:[.1,hn,-.02],r:[6,26,0],tb:-24},R:{a:[-.1,.265,.34],r:[-5,0,0]},la:[10,10,24],ra:[-6,10,24]}],[1,qt]],{props:[["box",.42,[.6,.18,.44]]],caps:[[0,0],[.1,1],[.58,2]],look:[0,.95,.2],d:5});let i=Q({p:[0,1.125,0],b:[0,1,0]},{a:[.1,.265,0],r:[6,0,0]},[4,9,12]);tt("stepdown",4,Wt(i,{p:[-.03,.89,.02],b:[0,17,0],h:[0,-6],R:{a:[-.08,.265,0],r:[-4,0,0]},L:{a:[.1,.09,.33],r:[4,-10,0]},la:[52,8,10],ra:[52,8,10]}),{props:[["box",.02,[.6,.18,.34]]],look:[0,.95,.1],d:5})}{let n=(i,s,r=3)=>({p:[0,i,s],b:[0,r,0],R:{a:[-.1,.085,.36],r:[-3,0,0]},L:{t:[.1,hn,-.46],r:[2,52,0],tb:-50},la:[4,14,16],ra:[4,14,16]});tt("splitsquat",3.4,Wt(n(.85,-.06),n(.52,-.04)));let t=(i,s)=>({p:[0,i,-.04],b:[0,s,0],h:[0,-s*.4],R:{a:[-.1,.085,.2],r:[-3,0,0]},L:{a:[.1,.5,-.66],r:[0,128,0]},la:[4,14,16],ra:[4,14,16]});tt("bulgarian",3.6,Wt(t(.875,6),t(.58,16)),{props:[["box",-.78,[.7,.43,.34]]],look:[0,.8,-.15],d:5}),tt("revlunge",3.6,Wt(qt,{p:[0,.54,-.24],b:[0,6,0],R:{a:[-.1,.085,.03],r:[-3,0,0]},L:{t:[.1,hn,-.74],r:[2,56,0],tb:-53},la:[4,12,16],ra:[4,12,16]}),{look:[0,.85,-.15],d:5})}{let n={p:[-.01,.98,0],b:[0,2,0],R:{a:[-.05,.155,-.03],r:[-3,25,0]},L:{a:[.11,.3,-.18],r:[3,30,0]},la:[30,10,12],ra:[30,10,12]};tt("decline",4,Wt(n,{...n,p:[0,.74,-.06],b:[0,10,0],la:[78,8,6],ra:[78,8,6],L:{a:[.12,.22,-.34],r:[3,40,0]}}),{props:[["slope",0]]});let t=Q({p:[0,.84,0],b:[0,4,0]},{a:[.44,.085,0],r:[10,0,0]},[40,8,60]);tt("sidelunge",3.6,Wt(t,{p:[-.3,.6,-.12],b:[0,26,0],c:[0,4,0],h:[0,-12],R:{a:[-.44,.085,0],r:[-8,0,0],k:[-.15,0,1]},L:{a:[.44,.085,0],r:[6,0,0]},la:[72,8,50],ra:[72,8,50]}),{view:"front"});let i={p:[0,.58,-.34],b:[0,34,0],h:[0,-14],R:{a:[-.06,.085,0],r:[-3,0,0]},L:{a:[.11,.2,.38],r:[2,-14,0]},la:[84,8,6],ra:[84,8,6]},s={...ri,L:{a:[.11,.16,.16],r:[3,-6,0]},la:[30,8,10],ra:[30,8,10]};tt("slchair",4.4,Wt(s,i),{props:[["chair",-.38]],look:[0,.85,-.1]})}{let n=Q({p:[0,.93,0],b:[0,2,0]},{a:[.33,.085,0],r:[34,0,0],k:[.6,0,1]},[36,8,60]);tt("sumo",3.6,Wt(et(n,{p:[0,.885,0]}),et(n,{p:[0,.56,-.06],b:[0,12,0]})),{view:"front"})}{let n={...ri,L:{a:[.13,.085,-.01],r:[6,0,0]},la:[6,8,8],ra:[6,8,8]};tt("slrdl",4.2,Wt(n,{p:[.042,.915,-.03],b:[0,74,0],c:[0,-2,0],h:[0,-14],R:{a:[-.05,.085,0],r:[-4,0,0]},L:{a:[.13,.72,-.83],rl:[0,24,0]},la:[72,6,2],ra:[72,6,2]}),{look:[0,.8,-.05],d:4.9});let e=(r,o,a)=>({p:[0,o,a],b:[0,r,0],c:[0,0,0],h:[0,0],L:{a:[.12,.085,0],r:[6,0,0]},R:{a:[-.12,.085,0],r:[-6,0,0]},la:{c:[.04,.2,-.17],e:[1,.5,-.2]},ra:{c:[-.05,-.34,-.17],e:[-1,-.2,-.5]}});tt("hinge",3.6,Wt(e(2,.94,0),e(58,.87,-.2)),{props:[["line",[[2,0,.52,-.145],[0,0,-.1,-.145],"#c98d55",.013]]]});let i=Q({p:[0,.935,0],b:[0,0,0]},{a:[.19,.085,0],r:[14,0,0],k:[.3,0,1]},{w:[.06,.9,.1],e:[1,.1,-.4],f:[-.1,-1,0],u:[.9,0,.3]}),s=Q({p:[0,.64,-.24],b:[0,60,0],c:[0,-3,0],h:[0,-22]},{a:[.19,.085,0],r:[14,0,0],k:[.3,0,1]},{w:[.06,.385,.04],e:[1,.3,-.2],f:[-.1,-1,0],u:[.9,0,.3]});tt("kbdead",3.6,Wt(i,s),{props:[["kb","B"]],a:-1.1})}var Vo=({cyc:n,adv:t,st:e=.6,lift:i=.1,y:s=.93,pose:r="heel",ra:o,la:a,lean:l=2,bob:c=.016})=>{let h=t*e,u=(d,f)=>{d=(d+1)%1;let g,_=.085,m=0;if(d<e){let p=d/e;g=h/2-h*p,r==="heel"&&(m=p<.12?-16*(1-p/.12):p>.62?(p-.62)*92:0,m>0&&(_=hn+.059*Ci(m)+.127*es(m)))}else{let p=(d-e)/(1-e),x=p*p*(3-2*p);g=-h/2+h*x;let v=Math.sin(Math.PI*p);r==="heel"?(m=35-51*x,_=.085+(.157-.085)*(1-x)+i*v):_+=i*v}return r==="heels"&&(m=-24),r==="toes"&&(m=40,_+=hn+.059*Ci(m)+.127*es(m)-.085),{a:[f*.085,_,g],r:[f*5,m,0],tb:m>5?-m*.8:0}};return{cyc:n,adv:t,pose:d=>{let f=Math.cos(d*2*Math.PI),g=26*f;return ji({p:[.012*Math.sin(d*2*Math.PI),s+c*-Math.cos(d*4*Math.PI),0],b:[-4*f,l,0],c:[8*f,0,0],L:u(d,1),R:u(d-.5,-1),la:a||[-g,8,18],ra:o||[g,8,18]})},view:"side",look:null,caps:[[0,0]]}};mt.walk=Vo({cyc:1.02,adv:1.24,st:.56,y:.9});mt.heelwalk=Vo({cyc:1.1,adv:.7,pose:"heels",lift:.07,y:.935,bob:.006});mt.toewalk=Vo({cyc:1.1,adv:.72,pose:"toes",lift:.07,y:1.01,bob:.006});mt.carry={...Vo({cyc:1.1,adv:1.14,st:.57,y:.9,ra:[3,9,3]}),props:[["kb","R"]],caps:[[0,1]]};tt("march",1.9,cn([[0,qt],[.5,{p:[.02,.94,0],b:[0,1,0],L:{a:[.07,.085,0],r:[5,0,0]},R:{a:[-.1,.52,.33],r:[-2,10,0]},la:[38,8,60],ra:[-30,8,50]}],[1,qt]]),{caps:[[0,1],[.5,2]]});{let n=Q({p:[0,1.195,-.42],b:[0,2,0]},{a:[.11,.335,-.42],r:[6,0,0]},[4,10,14]),t=Q({p:[0,1.06,-.08],b:[0,8,0]},{a:[.12,.2,-.02],r:[6,24,0]},[50,20,20]),e=zs(.72,30,-.1),i=zs(.74,28,-.1);tt("dropland",4,[[0,n],[.2,n],[.34,t],[.44,e],[.72,i],[.9,Q(qt,null,[20,8,14])],[1,Q(qt,null,[20,8,14])]],{props:[["box",-.48,[.6,.25,.4]]],caps:[[0,0],[.28,1],[.48,2]],look:[0,.85,-.15],d:5.2});let s={p:[-.32,.8,-.07],b:[0,22,0],c:[0,4,0],h:[0,-8],R:{a:[-.37,.085,0],r:[-5,0,0]},L:{a:[-.12,.3,-.3],r:[4,44,0]},la:[36,12,60],ra:[-24,12,50]};tt("bound",3.4,cn([[0,s],[.7,s],[1,xr(s),{hop:.13}]]),{view:"front",caps:[[0,1],[.35,0],[.5,1],[.85,2]],d:5.4,look:[0,.85,0]});let r={...ri,L:{a:[.11,.28,-.22],r:[3,36,0]},la:[6,14,20],ra:[6,14,20]},o={p:[.02,.82,-.05],b:[0,18,0],R:{a:[-.05,.085,0],r:[-3,0,0]},L:{a:[.11,.28,-.3],r:[3,44,0]},la:[-40,14,20],ra:[-40,14,20]},a=ts({...o,p:[.02,1,.1],b:[0,8,0],R:{a:[-.05,.27,.1],r:[-3,20,0]},la:[50,14,20],ra:[50,14,20]},2,.3),l=ts(o,2,.72);tt("slhop",3.4,[[0,r],[.1,r],[.22,o],[.33,a],[.42,l],[.8,l],[1,ts(r,2,.72)]],{adv:.72,caps:[[0,0],[.42,1]],look:null});let c=(p,x)=>({p:[p+.03,x,-.03],b:[0,12,0],R:{a:[p-.04,.085,0],r:[-3,0,0]},L:{a:[p+.12,.28,-.26],r:[3,42,0]},la:[14,28,30],ra:[14,28,30]}),h=c(.17,.86),u=c(-.17,.86);tt("lathop",2.6,[[0,u],[.32,u],[.5,h,{hop:.1}],[.82,h],[1,u,{hop:.1}]],{view:"front",caps:[[0,0],[.3,1],[.55,2]],props:[["line",["0,.008,-.5","0,.008,.5","#ffffff",.012]]]});let d=zs(.66,42,-.16,.12,-50),f=Q({p:[0,1.2,.34],b:[0,10,0]},{a:[.11,.55,.42],r:[6,16,0]},[120,10,20]),g=ts(ts(zs(.7,30,-.1),2,.62),1,.35),_=ts(ts(qt,2,.62),1,.35);tt("boxjump",4.6,[[0,qt],[.1,qt],[.22,d],[.33,f],[.42,g],[.52,g],[.66,_],[.74,_],[.88,{p:[0,.95,.2],b:[0,12,0],R:{a:[-.1,.435,.62],r:[-5,0,0]},L:{t:[.1,hn,.14],r:[6,26,0],tb:-24},la:[10,10,24],ra:[-6,10,24]}],[1,qt]],{props:[["box",.7,[.7,.35,.5]]],caps:[[0,0],[.12,1],[.7,2]],look:[0,.95,.3],d:5.6})}{let n=(o,a,l)=>Q(et(zo,{p:[0,a,.02]}),{t:[.1,hn,.115],r:[5,o,0],tb:-o});tt("calfraise",3.6,Wt(n(0,.94),n(42,1.02),.32,.44),{props:[["front",.47]],feet:1}),tt("bentcalf",3.4,Wt(n(3,.855),n(36,.94),.36,.5),{props:[["front",.47]],feet:1}),tt("isocalf",7,Be(n(0,.94),n(24,.99)),{props:[["front",.47]],feet:1,caps:[[0,0],[.22,1],[.82,2]]});let t=.18+hn,e=(o,a,l,c)=>({p:[0,l,.02],b:[0,2,0],R:{t:[-.1,t,.1],r:[-4,a,0],tb:Math.min(0,-a)},L:c?{t:[.1,t+.07,-.02],r:[5,30,0],tb:-10}:{t:[.1,t,.1],r:[5,o,0],tb:-o},la:{w:[.2,1.4,.42],e:[.5,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:{w:[-.2,1.4,.42],e:[-.5,-1,-.1],f:[0,1,.02],u:[0,0,-1]}});tt("eccdrop",5,[[0,e(40,40,1.2)],[.1,e(40,40,1.2)],[.18,e(40,40,1.2,1)],[.66,e(0,-18,1.08,1)],[.76,e(-10,-14,1.09)],[1,e(40,40,1.2)]],{props:[["front",.47],["box",.26,[.6,.18,.34]]],feet:1,caps:[[0,0],[.14,1],[.72,2]],look:[0,.95,.1]});let i=(o,a)=>({p:[.04,a,.02],b:[0,2,0],R:{t:[-.05,hn,.1],r:[-4,o,0],tb:-o-22},L:{a:[.1,.34,-.2],r:[2,40,0]},la:{w:[.2,1.28,.42],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:[2,12,10]});tt("rathleff",8,[[0,i(0,.93)],[.04,i(0,.93)],[.4,i(40,1)],[.64,i(40,1)],[1,i(0,.93)]],{props:[["front",.47],["roll",.2,-.05]],feet:1,caps:[[0,0],[.06,1]]});let s=(o,a,l)=>({p:[0,o,a],b:[0,l,0],R:{a:[-.1,.085,0],r:[-2,0,0]},L:{t:[.1,hn,-.56],r:[2,34,0],tb:-32},la:{w:[.17,1.25,.22],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:{w:[-.17,1.25,.22],e:[-.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]}});tt("kneewall",3.2,Wt(s(.82,-.24,10),s(.765,-.1,4)),{props:[["front",.27]],feet:1,look:[0,.8,-.1],d:5});let r=(o,a)=>({p:[0,o,-.06],b:[0,a,0],R:{a:[-.1,.085,-.46],r:[-2,0,0]},L:{a:[.1,.085,.12],r:[3,0,0]},la:{w:[.19,1.32,.42],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:{w:[-.19,1.32,.42],e:[-.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]}});tt("calfstretch",9,[[0,r(.83,8)],[.45,r(.828,9)],[.6,r(.76,6)],[.9,r(.755,6)],[1,r(.83,8)]],{props:[["front",.47]],caps:[[0,0],[.14,1],[.56,2]]})}{let n=Q({p:[0,.125,0],b:[0,-14,0],c:[0,4,0],h:[0,14]},{a:[.1,.1,.84],r:[6,-76,0]},{w:[.26,.05,-.2],e:[.5,.4,-1],f:[.3,-.1,-1]}),t=r=>Q(n,{a:[.1,.1,.84],r:[6,r,0]});tt("pumps",2.2,[[0,t(-100)],[.1,t(-100)],[.5,t(-38)],[.6,t(-38)],[1,t(-100)]],{props:[oe],caps:[[0,1]],look:[0,.3,.35],d:3.2});let e=(r,o,a)=>et(n,{R:{a:[-.1,.1,.84],r:[r,o,a||0]},la:{w:[.1,.45,.3],e:[1,-.3,-.3]},ra:{w:[-.1,.45,.3],e:[-1,-.3,-.3]},b:[0,-4,0]});tt("band4",8,[[0,e(-4,-82)],[.06,e(-4,-82)],[.16,e(-4,-40)],[.26,e(-4,-82)],[.4,e(-4,-106)],[.5,e(-4,-82)],[.62,e(26,-78,-14)],[.74,e(-4,-82)],[.86,e(-34,-78,14)],[1,e(-4,-82)]],{props:[oe,["line",[[18,0,0,.02],7]],["line",[[18,0,0,.02],14]]],caps:[[0,0],[.08,1]],look:[0,.35,.4],d:3.1});let i=r=>et(oi,{R:{a:[-.1,.34,.68],r:[-4+22*Ci(r),-34+22*es(r),0]},la:{w:[.23,.53,.02],e:[1,.2,-.6]},ra:{w:[-.23,.53,.02],e:[-1,.2,-.6]}});tt("abc",3.4,Array.from({length:9},(r,o)=>[o/8,i(o*45),{lin:1}]),{props:[["chair",0]],feet:0,caps:[[0,0],[.3,1],[.7,2]],look:[0,.6,.2],d:3.7});let s=r=>et(oi,{R:{a:[-.1,.165,r],r:[-4,6-(r-.42)*60,0]}});tt("footroll",3,[[0,s(.35)],[.5,s(.5)],[1,s(.35)]],{props:[["chair",0],["football"]],feet:1,look:[0,.6,.15],d:3.8,caps:[[0,0],[.5,2]]})}{let n=(e,i,s)=>({p:s||[0,.8,-.1],b:[0,20,0],h:[0,-4],R:{a:[-.05,.085,0],r:[-3,0,0]},L:{a:e,r:i},la:[30,50,20],ra:[30,50,20]}),t={...ri,L:{a:[.1,.14,.06],r:[4,0,0]},la:[6,40,16],ra:[6,40,16]};tt("star",7.5,[[0,t],[.06,t],[.2,n([.02,.11,.44],[0,10,0],[0,.78,-.12])],[.34,t],[.5,n([.42,.12,-.34],[40,20,0],[.03,.77,-.06])],[.66,t],[.82,n([-.27,.13,-.4],[-30,30,0],[-.01,.76,-.06])],[1,t]],{view:"front",a:-.7,caps:[[0,0],[.1,1],[.84,2]]})}var Ri=(n,t={})=>{let e=Math.atan2(n-.115,.475)/xc;return Q({...ce,p:[0,n,-.475+.475*Ci(e)],b:[0,-90-e,0],h:[0,6+e],...t},{a:[.12,.085,.42],r:[4,0,0]},[-e,14,4])},Pu=Ri(.115);tt("bridge",3.4,Wt(Pu,Ri(.33)),{props:[oe],...fe});{let n=g=>{let _=Ri(g);return et(_,{L:{a:Ai({...ce,p:_.p},"L",g>.2?24:30),rl:[4,10,0]}})};tt("slbridge",3.6,Wt(n(.115),n(.32)),{props:[oe],...fe});let t=et(Ri(.32),{R:{a:[-.11,.42,.33],r:[-3,-4,0]}});tt("bridgemarch",3.6,cn([[0,Ri(.32)],[.4,t],[.56,t],[1,Ri(.32)]]),{props:[oe],caps:[[0,0],[.1,1],[.7,2]],...fe});let e=Q(Ri(.19),{a:[.11,.085,.78],r:[4,-22,0]},[-9,14,4]),i=Q(Ri(.32),{a:[.11,.085,.44],r:[4,-22,0]},[-24,14,4]);tt("slider",4,[[0,i],[.06,i],[.5,e],[.58,e],[1,i]],{props:[oe],caps:[[0,1],[.1,2]],...fe});let s=et(ce,{R:{a:[-.1,.085,.77],r:[-4,-58,0]}});tt("isoham",6,[[0,s],[.1,s],[.25,et(s,{R:{a:[-.1,.08,.765],r:[-4,-72,0]},p:[0,.12,0]})],[.75,et(s,{R:{a:[-.1,.08,.765],r:[-4,-72,0]},p:[0,.12,0]})],[1,s]],{props:[oe],caps:[[0,0],[.14,1],[.5,2]],...fe});let r=g=>Q(Pu,{a:[.13,.085,.42],r:[2,0,0],k:[g,0,1]},[0,14,4]);tt("adsqueeze",5,[[0,r(.34)],[.1,r(.34)],[.25,r(.27)],[.75,r(.27)],[1,r(.34)]],{props:[oe,["ball",[0,.47,.25],.095]],caps:[[0,0],[.14,1],[.5,2]],...fe,a:-1});let o=Q(ce,{a:[.1,.56,.44],rl:[2,-4,0]},[90,4,2]),a=et(o,{L:{a:[.1,.17,.83],rl:[4,8,0]},ra:[170,8,2]});tt("deadbug",5.4,cn([[0,o],[.08,o],[.5,a],[.6,a],[1,o]]),{props:[oe],caps:[[0,0],[.06,1],[.32,2],[.56,1],[.82,2]],...fe,look:[0,.34,0]});let l=et(ce,{L:{a:[.12,.085,.42],r:[4,0,0]},la:{w:[.09,.05,-.06],e:[1,.1,0]},ra:{w:[-.09,.05,-.06],e:[-1,.1,0]}}),c=et(l,{c:[0,17,0],h:[0,4]});tt("mcgill",8,Be(l,c),{props:[oe],...fe});let h=et(ce,{c:[0,15,0],h:[0,6],R:{a:[-.1,.4,.1],rl:[-2,10,0]},la:{w:[-.01,.47,-.08],e:[1,.2,.1]},ra:{w:[-.19,.47,-.08],e:[-1,.2,.1]}});tt("kneechest",8,Be(ce,h),{props:[oe],...fe,look:[0,.34,0]});let u=g=>et(ce,{R:{a:Ai(ce,"R",g),rl:[0,-6,0]},la:{w:[.1,.5-0*g,-.12],e:[1,-.3,-.2]},ra:{w:[-.14,.5,-.12],e:[-1,-.3,-.2]}});tt("hamstretch",8,Be(et(u(18),{}),u(74)),{props:[oe,["line",[[17,0,-.06,.07],7,"#f3efe6",.012]],["line",[[17,0,-.06,.07],14,"#f3efe6",.012]]],...fe,look:[0,.45,.05],d:4.3});let d=g=>Q(ce,null,[g,10,2]);tt("stickraise",6,[[0,d(48)],[.06,d(48)],[.45,d(164)],[.65,d(164)],[1,d(48)]],{props:[oe,["line",[7,14,"#c98d55",.013,.14]]],...fe,look:[0,.34,-.15],d:4.3,a:-.95});let f=g=>Q(ce,{a:Ai(ce,"L",g),rl:[2,10,0]});tt("legraise",4.4,[[0,f(4)],[.05,f(4)],[.16,f(24),{lin:1}],[.3,f(56),{lin:1}],[.42,f(80),{lin:1}],[.52,f(80)],[.66,f(56),{lin:1}],[.84,f(24),{lin:1}],[1,f(4)]],{props:[oe],...fe,look:[0,.4,0],d:4.2}),mt.slide1={...mt.heelslide,cyc:3.6,keys:Wt(ce,et(ce,{R:{a:[-.1,.085,.38],r:[-4,-12,0]}}),.45,.58),caps:[[0,0],[.08,1],[.58,2]]},tt("legswall",10,[[0,Q(ce,{a:[.09,.935,.07],rl:[0,-4,0]},[0,42,2])],[.5,Q(et(ce,{c:[0,1,0]}),{a:[.09,.935,.07],rl:[0,-4,0]},[0,44,2])],[1,Q(ce,{a:[.09,.935,.07],rl:[0,-4,0]},[0,42,2])]],{props:[["mat",-.5],["front",.2]],...fe,look:[0,.5,-.2],d:4.6,caps:[[0,0],[.33,1],[.66,2]]})}{let n=Bs(ji(Ve)).hip.R,t=m=>({a:[.03,n.y+.826*es(m),n.z-.826*Ci(m)],rl:[0,4,0]}),e=et(Ve,{L:{a:[0,.1,-.58],rl:[0,10,0]}});tt("hipabd",3.6,Wt(et(e,{R:t(0)}),et(e,{R:t(34)})),{props:[oe],...fe});let i=m=>{let p=.5-.475*m,x=[0,m,Math.sqrt(1-m*m)];return{p:[0,p,.475-.475*x[2]],b:{u:x,f:[-1,0,0]},h:[0,0,0],la:{w:[-.24,.05,.475],e:[0,-1,0],f:[-1,-.02,0]},ra:[2,10,10]}},s=i(.235),r=(m,p)=>({a:Ai({...m,b:m.b,L:{a:[0,0,0]},R:{a:[0,0,0]}},p,0),rl:[0,6,0]}),o={...s,L:{a:[0,.1,-.77],rl:[0,6,0]},R:{a:[0,.28,-.8],rl:[0,6,0]}},a={...o,p:[0,.215,.03],b:{u:[0,.44,.9],f:[-1,0,0]}};tt("sideplank",8,Be(a,o),{props:[["mat",-.15]],look:[0,.36,-.15],d:3.8});let l={...Ve,L:{a:[-.02,.1,-.42],rl:[0,0,0]},R:{a:[-.02,.26,-.42],rl:[0,0,0]},h:[0,4,8],la:{w:[-.5,.05,.44],e:[0,-.4,-1],f:[-1,0,0]}},c={...l,ra:{w:[-.5,.16,.46],e:[0,1,-1]}},h={...l,c:[-22,0,0],h:[-14,0,4],ra:{w:[-.1,.88,.47],e:[0,0,-1]}},u={...l,c:[-52,0,0],h:[-30,0,0],ra:{w:[.42,.3,.5],e:[0,.2,-1]}};tt("openbook",7,[[0,c],[.06,c],[.24,h],[.44,u],[.6,u],[.8,h],[1,c]],{props:[oe],...fe,look:[0,.35,.1],d:3.9,caps:[[0,0],[.08,1],[.62,2]]});let d=(m,p)=>({...Ve,L:{a:[0,.1,-.6],rl:[0,10,0]},R:{a:[0,.24,-.6],rl:[0,10,0]},ra:{w:[m,p,.21],e:[.5,.3,-1]}});tt("sider",3.6,Wt(d(-.24,.33),d(-.1,.64)),{props:[oe,["db",["R"]]],...fe,look:[0,.32,.2],d:3.3});let f=m=>({...Ve,R:{a:[-.42,.1,-.46],rl:[0,20,0]},L:{a:[0,m,-.83],rl:[0,4,0]}});tt("sideadd",3,Wt(f(.1),f(.32)),{props:[oe],...fe});let g={...Ve,R:{a:[0,.3,-.84],rl:[0,20,0]}},_={...Ve,R:{a:[.21,.31,-.06],rl:[0,60,0],k:[0,-1,.12]},ra:{w:[.2,.36,0],e:[1,.5,.2]}};tt("quadstretch",8,Be(g,_),{props:[oe],...fe,a:1.9,e:.35})}{let n=(_,m)=>{let p=Q(ks(_,m,vr),null,Ti(.25,.02));return p.h=[0,-14],p};tt("pushup",3,[[0,n(.56,0)],[.06,n(.56,0)],[.48,n(.19,.05)],[.56,n(.19,.05)],[1,n(.56,0)]],{props:[["mat",-.5]],look:[0,.32,-.5],d:3.9}),tt("plank",8,[[0,Ki(1)],[.5,et(Ki(1),{c:[0,-1.5,0]})],[1,Ki(1)]],{props:[["mat",-.45]],look:[0,.3,-.45],d:3.7,caps:[[0,0],[.3,1],[.66,2]]});let t=et(zn,{R:{a:[-.11,.25,-.6],r:[-2,62,0]}});tt("climber",1.3,cn([[0,zn],[.5,t],[1,zn]]),{props:[["mat",-.55]],look:[0,.34,-.5],d:3.9,caps:[[0,1],[.5,2]]});let e=Q(Ei,null,[172,12,2]),i=Q(et(Ei,{p:[0,.12,0],c:[0,-20,0],h:[0,-4]}),{a:[.1,.27,-.835],rl:[0,62,0]},[176,12,2]);tt("superman",5,Be(e,i),{props:[["mat",.15]],look:[0,.25,.1],d:4});let s=(_,m,p,x)=>et(vn,{p:[0,x,-.47],b:[0,_,0],c:[0,m,0],h:[0,p]}),r=s(66,40,20,.5),o=s(98,-26,-26,.49);tt("catcamel",5,[[0,s(82,0,-10,.5)],[.28,r],[.36,r],[.7,o],[.78,o],[1,s(82,0,-10,.5)]],{props:[["mat",-.4]],look:[0,.4,-.4],d:3.5,caps:[[0,0],[.1,1],[.8,2]]});let a=et(vn,{R:{a:[-.1,.57,-1.32],rl:[0,40,0]},p:[.015,.502,-.47]}),l=et(vn,{R:{a:[-.1,.16,-.72],rl:[0,40,0]}});tt("kickback",3,Wt(l,a),{props:[["mat",-.45]],look:[0,.42,-.55],d:4.1});let c=et(vn,{R:{a:[-.52,.47,-.9],rl:[-8,56,0],k:[-1,0,.25]},p:[.03,.5,-.47]});tt("hydrant",3,Wt(vn,c),{props:[["mat",-.4]],look:[0,.4,-.45],d:3.9,a:-2.3,e:.25});let h=(_,m)=>Q(et(Ei,{c:[0,_,0],h:[0,-6]}),null,[-12,m,3]);tt("proney",5,[[0,h(-3,88)],[.08,h(-3,88)],[.26,h(-15,90)],[.34,h(-15,90)],[.58,h(-15,138)],[.68,h(-15,138)],[1,h(-3,88)]],{props:[["mat",.1]],look:[0,.25,.1],d:4,e:.5}),mt.pressup={...mt.cobra,cyc:4.4,keys:Wt(mt.cobra.keys[0][1],mt.cobra.keys[2][1])};let u=_=>Q({p:[0,.265+_,-.45],b:[0,98,0],c:[0,10,0],h:[0,-12]},{a:[.12,.075,-.47],r:[0,158,0],k:[.25,1,.25]},{w:[.17,.05,.38],e:[.7,.3,-.6],f:[0,-.1,1]});tt("child",8,[[0,u(0)],[.5,u(.012)],[1,u(0)]],{props:[["mat",-.1]],look:[0,.25,-.1],d:3.2,caps:[[0,0],[.3,1],[.6,2]]});let d=Q(Ei,null,[172,20,40]),f=(_,m)=>({..._,p:[0,.565,0],L:{a:[.1,m,-.85],rl:[0,30,0]},R:{a:[-.1,m,-.85],rl:[0,30,0]}});tt("pronehang",8,[[0,f(d,.56)],[.6,f(d,.515)],[1,f(d,.56)]],{props:[["box",.32,[.8,.45,1.45,"#dfe9ee"]]],look:[0,.5,-.05],d:4.2,caps:[[0,0],[.3,1],[.65,2]]});let g=(_,m)=>({p:[0,m,_],b:[0,-3,0],R:{a:[-.1,.075,-.42],r:[0,158,0]},L:{a:[.1,.085,.48],r:[4,0,0]},la:{w:[.13,.6,.36],e:[1,.2,-.5]},ra:[4,16,16]});tt("hipflexor",8,Be(g(0,.51),g(.14,.485)),{props:[["mat",0]],look:[0,.6,.05],d:4.2})}var Ln=et(qt,{b:[0,1,0]}),Iu=(n,t)=>({w:[n,1.14,t],e:[-.3,-1,-.7]});{let n=(m,p)=>Q(et(Ln,{c:[0,p,0]}),null,m);tt("scap",5,Be(n([2,10,88],0),n([-26,22,98],-5)),{a:-1});let t=(m,p)=>Q(et(zo,{p:[0,.94,.06]}),null,{w:[.22,m,.43],e:[.35,-1,.3],f:[0,1,0],u:[0,0,-1]});tt("wallslide",4,Wt(t(1.58,0),t(1.79,0)),{props:[["front",.47]],a:-2});let e=(m,p)=>et(Ln,{ra:Iu(m,p),la:{w:[.17,1.02,.06],e:[1,-.1,-.5]}});tt("erband",3.2,Wt(e(-.02,.22),e(-.42,.15)),{props:[["anchor",[.95,1.14,.25]],["line",[[14,-.07,0,0],".95,1.14,.25"]]],view:"front",look:[.1,1,.1],d:4.3}),tt("irband",3.2,Wt(e(-.42,.15),e(-.02,.22)),{props:[["anchor",[-1.15,1.14,.25]],["line",[[14,-.07,0,0],"-1.15,1.14,.25"]]],view:"front",look:[-.1,1,.1],d:4.3});let i=m=>Q(Ln,null,[88,m,3]);tt("pullapart",3.2,Wt(i(4),i(80)),{props:[["line",[[7,.07,0,0],[14,-.07,0,0]]]],view:"front",look:[0,1.1,.1],d:4.4});let s=m=>{let p=.1+.865*Ci(m),x=.865*es(m)-.02;return Q({p:[0,p,x],b:[0,m,0],h:[0,-4]},{a:[.1,.1+0*m,-.02],r:[4,m*.9,0]},{w:[.24,1.32,.66],e:[.9,-.6,-.4],f:[0,1,.05],u:[0,0,-1]})};tt("wallpush",3.4,Wt(s(9),s(21)),{props:[["front",.71]],look:[0,.9,.25],d:5});let r=(m,p,x)=>Q(Ln,null,{w:[m,p,x],e:[.8,-1,.1],f:[0,.1,1],u:[1,0,0]});tt("press",3.4,Wt(r(.25,1.47,.08),r(.17,1.91,0)),{props:[["db",["L","R"]]],view:"front",look:[0,1.05,0],d:5.3}),mt.bandpress={...mt.press,props:[["line",[[7,.07,0,0],[11,0,-.02,.03]]],["line",[[14,-.07,0,0],[18,0,-.02,.03]]]]};let o=m=>Q({p:[0,.86,-.14],b:[0,50,0],h:[0,-20]},{a:[.12,.085,0],r:[7,0,0]},m);tt("row",3.2,Wt(o([50,6,2]),o([-30,16,84])),{props:[["db",["L","R"]]]});let a=m=>Q(Ln,{a:[.14,.085,0],r:[8,0,0]},{w:[.035,1.25,m],e:[.7,-1,-.2]});tt("pallof",4.6,[[0,a(.17)],[.08,a(.17)],[.3,a(.48)],[.66,a(.48)],[1,a(.17)]],{props:[["anchor",[1.1,1.25,.3]],["line",[[7,.03,0,0],"1.1,1.25,.3"]]],view:"front",look:[.15,1,.1],d:4.8});let l=m=>Q(Ln,null,{w:[.68,1.42+.11*es(m),.02+.11*Ci(m)],e:[0,-.3,-1]});tt("armcircles",2.2,Array.from({length:9},(m,p)=>[p/8,l(-p*45),{lin:1}]),{view:"front",look:[0,1,0],d:5,caps:[[0,0],[.3,1]]});let c=m=>et(Ln,{h:[0,0,m],ra:{w:[-.13,1.64,.05],e:[-1,-.6,.2],f:[.25,1,0],u:[-1,.2,0]}});tt("neckiso",6,[[0,c(0)],[.2,c(-3)],[.7,c(-3)],[1,c(0)]],{view:"front",look:[0,1.42,0],d:2.5,e:.08,caps:[[0,0],[.2,1],[.6,2]]});let h=(m,p)=>et(Ln,{h:[m,p,0]});tt("neckmob",8,[[0,h(0,0)],[.12,h(0,32)],[.24,h(0,0)],[.36,h(0,-28)],[.5,h(0,0)],[.62,h(52,0)],[.75,h(0,0)],[.87,h(-52,0)],[1,h(0,0)]],{view:"front",look:[0,1.45,0],d:2.5,e:.08,caps:[[0,0],[.06,1],[.9,2]]});let u=(m,p)=>({p:[0,.94,m],b:[p,3,0],L:{a:[.1,.085,.2],r:[5,0,0]},R:{a:[-.1,.085,-.06],r:[-8,0,0]},la:[4,10,12],ra:{w:[-.46,1.66,.1],e:[-1,-.8,0],f:[0,1,0],u:[-1,0,0]}});tt("cheststretch",8,Be(u(0,0),u(.15,14)),{props:[["post",-.57,.08]],view:"front",look:[0,1,0],d:5});let d=m=>({p:[0,.89,-.16],b:[0,58,0],c:[0,4,0],h:[0,-4],L:{a:[.1,.085,.14],r:[5,0,0]},R:{a:[-.1,.085,-.24],r:[-6,0,0]},la:{w:[.22,.79,.42],e:[1,.2,-.3],f:[0,-.05,1]},ra:{w:[-.2+.08*Ci(m),.64,.3+.08*es(m)],e:[-.2,0,-1]}});tt("pendulum",2.6,Array.from({length:9},(m,p)=>[p/8,d(p*45),{lin:1}]),{props:[["table",.68,.73]],look:[0,.8,.1],d:5,caps:[[0,0],[.3,1],[.65,2]]});let f=(m,p,x)=>et(Ln,{ra:Iu(m,x),la:{w:[p,1.14,x+.03],e:[.3,-1,-.7]}});tt("sticker",6,Be(f(-.18,.26,.25),f(-.4,.06,.17)),{props:[["line",[[7,.06,0,0],[14,-.06,0,0],"#c98d55",.013,.08]]],view:"front",look:[0,1.1,.1],d:4});let g=m=>et(Ln,{ra:{w:[-.02,1.06+m,-.17],e:[-1,.1,-.4]},la:{w:[.1,1.5+m*.9,-.15],e:[.5,1,.1]}});tt("towelbehind",7,Be(g(0),g(.09)),{props:[["line",[7,14,"#f3efe6",.014]]],view:"back",look:[0,1.2,0],d:4});let _=(m,p,x,v)=>({p:[.04,.935,.04],b:[0,1,0],L:{a:[.05,.085,0],r:[4,0,0]},R:{a:[m,p,x],r:[v*40,12,0],k:[v,0,1]},la:{w:[.2,1.25,.42],e:[.6,-1,-.1],f:[0,1,.02],u:[0,0,-1]},ra:[2,24,12]});tt("hipcircles",4,[[0,_(-.1,.3,.12,0)],[.25,_(-.1,.55,.34,0),{lin:1}],[.5,_(-.42,.5,.1,-.9),{lin:1}],[.75,_(-.28,.3,-.14,-.4),{lin:1}],[1,_(-.1,.3,.12,0),{lin:1}]],{props:[["front",.47]],caps:[[0,0],[.2,1],[.7,2]],a:-1.9})}{let n=(e,i,s)=>({p:[e,.85,-.05],b:[0,14,0],L:{a:[i,.085,0],r:[4,0,0]},R:{a:[s,.085,0],r:[-4,0,0]},la:[40,10,60],ra:[40,10,60]});tt("monster",4.6,[[0,n(.14,.28,0)],[.2,n(0,.28,-.28),{hop:.02}],[.45,n(-.14,0,-.28),{hop:.02}],[.52,n(-.14,0,-.28)],[.72,n(0,.28,-.28),{hop:.02}],[.95,n(.14,.28,0),{hop:.02}],[1,n(.14,.28,0)]],{props:[["line",[10,17,"#e8622a",.014]]],view:"front",caps:[[0,0],[.1,1],[.6,2]]});let t=Q(et(Ln,{p:[0,.935,0]}),{a:[.15,.085,0],r:[6,0,0]},{w:[.17,1.02,.06],e:[1,-.1,-.5]});tt("isoabd",6,Be(t,et(t,{p:[0,.925,0]})),{props:[["line",[10,17,"#e8622a",.014]]],view:"front"})}{let n=et(oi,{R:{a:[-.1,.5,.8],r:[-3,-12,0]},la:{w:[.23,.53,.02],e:[1,.2,-.6]},ra:{w:[-.23,.53,.02],e:[-1,.2,-.6]}}),t=et(n,{R:oi.R});tt("legext",3.6,Wt(t,n,.34,.6),{props:[["chair",0]],look:[0,.7,.15],d:4}),tt("nerve",4,Wt(et(t,{c:[0,22,0],h:[0,24]}),et(n,{c:[0,-2,0],h:[0,-24]}),.45,.55),{props:[["chair",0]],look:[0,.75,.15],d:4.1});let e=(r,o)=>Q(et(oi,{c:[0,r,0],h:[0,o]}),null,{c:[.07,.2,-.07],e:[1,.5,.5]});tt("thoracic",4.6,Wt(e(4,0),e(-24,-14)),{props:[["chair",0]],look:[0,.75,.05],d:4});let i=(r,o)=>Q(et(oi,{b:[0,o,0],c:[0,o*.3,0],h:[0,-o*.3]}),null,{w:[.14,.79,r],e:[1,-.2,-.5],f:[0,-.05,1]});tt("tableslide",6.5,Be(i(.46,4),i(.84,40)),{props:[["chair",0],["table",.74,.73]],look:[0,.7,.3],d:4.4});let s=r=>Q({p:[0,r,.16],b:[0,2,0]},{a:[.1,.085,.62],r:[4,0,0]},{w:[.2,.5,0],e:[.2,.2,-1],f:[0,-.3,1]});tt("dip",3,Wt(s(.53),s(.33)),{props:[["chair",-.2]],look:[0,.65,.15],d:4.2})}{let n=(c,h,u)=>Q({p:[0,c,h],b:[0,u,0],c:[0,0,0],h:[0,-10]},{t:[.1,hn,-.99],r:[0,44,0],tb:-40},{w:[.2,.05,.02],e:[.9,0,-.5],f:[0,-.12,1]});tt("pike",3.2,Wt(n(.8,-.62,140),n(.66,-.5,148)),{props:[["mat",-.5]],look:[0,.45,-.5],d:4});let t=Q(qt,null,[0,8,8]);tt("stepjack",1.9,cn([[0,t],[.5,{p:[.05,.92,0],b:[0,0,0],L:{a:[.38,.085,0],r:[12,0,0]},R:{a:[-.05,.085,0],r:[-4,0,0]},la:[0,166,10],ra:[0,166,10]}],[1,t]]),{view:"front",look:[0,1,0],d:5.6,caps:[[0,0],[.2,1],[.6,2]]});let i=et(Pn,{L:In.L}),s=Q(qt,null,[170,8,4]);tt("slowburpee",7,[[0,qt],[.14,In],[.24,i,{hop:.05}],[.34,Pn,{hop:.05}],[.44,Pn],[.54,i,{hop:.05}],[.64,In,{hop:.05}],[.82,s],[.9,s],[1,qt]],{caps:[[0,0],[.18,1],[.6,2]],look:[0,.9,-.1],d:5.8});let r=Q({p:[0,.9,-.1],b:[0,118,0],c:[0,38,0],h:[0,10]},{a:[.1,.085,0],r:[6,0,0]},{w:[.13,.17,.1],e:[.7,.1,-.5],f:[0,-1,.2]});tt("fold",8,Be(et(qt,{}),r),{look:[0,.8,0],d:5});let o=Q(et(Hn,{p:[0,.94,0]}),{a:[.1,.085,.06],r:[5,0,0]},[0,10,4]);tt("wallstand",8,[[0,o],[.5,et(o,{h:[0,1.5]})],[1,o]],{props:[["back",-.135]],caps:[[0,0],[.33,1],[.66,2]],view:"side"});let a=c=>Q({p:[0,1.3,c],b:[0,c*60,0]},{a:[.08,.47,c*1.6-.02],r:[3,38,0]},{w:[.24,2.27,0],e:[1,-.1,-.4],f:[0,1,.1],u:[0,0,-1]});tt("hang",5,[[0,a(-.02)],[.5,a(.03)],[1,a(-.02)]],{props:[["highbar",2.34]],look:[0,1.25,0],d:6.8,caps:[[0,0],[.33,1],[.66,2]]});let l=Q({p:[0,1.02,.04],b:[0,0,0],h:[0,-6]},{t:[.09,hn,.115],r:[5,40,0],tb:-38},{w:[.1,1.97,.03],e:[1,0,-.2]});tt("reach",5,Be(qt,l),{look:[0,1.1,0],d:5.8})}Au();var c1=(n,t,e)=>typeof n=="number"?n+(t-n)*e:n.map((i,s)=>i+(t[s]-i)*e),Lu=n=>n*n*(3-2*n),L=(n,t)=>{if(n<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(n<=t[e][0]){let i=t[e-1],s=t[e],r=(n-i[0])/(s[0]-i[0]||1);return c1(i[1],s[1],s[2]?r:Lu(r))}return t[t.length-1][1]},Nt=.11,Hs=Math.PI/180,Ue=(n,t=0,e=0)=>{let i=Math.cos(e*Hs),s=Math.sin(e*Hs),r=-.059*i-.127*s,o=-.059*s+.127*i,a=Math.cos(t*Hs),l=Math.sin(t*Hs);return{a:[n[0]-o*l,n[1]-r,n[2]-o*a],yaw:t,pitch:e}},Yt=(n,t)=>{let e=L(n,t);return Ue(e.slice(0,3),e[3],e[4])},Sn=(n,t)=>{let e=L(n,t);return{a:e.slice(0,3),yaw:e[3],pitch:e[4],knee:e[5]||0}},h1=(n,t=0)=>{let e=i=>({a:[-i.a[0],i.a[1],i.a[2]+t],yaw:-i.yaw,pitch:i.pitch,knee:i.knee});return{...n,p:[-n.p[0],n.p[1],n.p[2]+t],yaw:-(n.yaw||0),tilt:-(n.tilt||0),twist:-(n.twist||0),side:-(n.side||0),look:n.look&&[-n.look[0],n.look[1]],L:e(n.R),R:e(n.L),la:n.ra,ra:n.la,ball:n.ball&&[-n.ball[0],n.ball[1],n.ball[2]+t]}},Ii=(n,t=0)=>e=>e<.5?n(e*2):h1(n(e*2-1),t),G=.026,ee=.246,Ye={toetaps:{name:"Fast Toe Taps",cyc:1.15,view:"feet",caps:[[0,"Soft touch with the sole, then swap"]],hits:[[0,"R"],[.5,"L"]],f:n=>{let t=(s,r)=>(s=(s+1)%1,Yt(s,[[0,[r*.04,ee,.255,0,2]],[.1,[r*.045,ee+.03,.245,0,6]],[.26,[r*.09,.17,.14,r*4,16]],[.4,[r*.115,G,.085,r*6,0]],[.62,[r*.115,G,.085,r*6,0]],[.76,[r*.1,.12,.11,r*4,22]],[.9,[r*.05,ee+.045,.23,0,6]],[1,[r*.04,ee,.255,0,2]]])),e=Math.cos(n*4*Math.PI),i=Math.cos(n*2*Math.PI);return{p:[.028*i,.9+.018*-e,-.01],lean:13,tilt:-1.5*i,look:[0,24],L:t(n-.5,1),R:t(n,-1),la:[8-26*i,24,58],ra:[8+26*i,24,58],ball:[0,Nt,.25]}}},inside:{name:"Inside-Inside Touches",cyc:.95,view:"feet",caps:[[0,"Small touches, inside to inside. Knees soft"]],hits:[[0,"R"],[.5,"L"]],f:n=>{let t=Math.cos(n*2*Math.PI),e=(i,s)=>(i=(i+1)%1,Yt(i,[[0,[s*.212,.05,.13,s*16,0]],[.1,[s*.19,.045,.135,s*14,0]],[.3,[s*.205,G,.12,s*8,0]],[.62,[s*.205,G,.12,s*8,0]],[.8,[s*.262,.085,.11,s*18,6]],[1,[s*.212,.05,.13,s*16,0]]]));return{p:[.045*t,.885+.014*Math.abs(Math.sin(n*2*Math.PI)),0],lean:13,tilt:-2*t,look:[0,25],L:e(n-.5,1),R:e(n,-1),la:[-18*t,30,62],ra:[18*t,30,62],ball:[-.056*t,Nt,.135]}}},sole:{name:"Sole Rolls",cyc:2.7,view:"feet",caps:[[0,"Roll the ball across with the sole"],[.36,"Stop it with the inside"],[.5,"Roll it back with the other foot"],[.86,"Stop it with the inside"]],hits:[[.05,"R"],[.33,"L"],[.55,"L"],[.83,"R"]],f:Ii(n=>{let t=L(n,[[0,-.17],[.1,-.17],[.64,.17],[1,.17]]),e=L(n,[[.08,-.04],[.62,.03]]),i=n>.07&&n<.6?Ue([t+e,ee-Math.max(0,Math.abs(e)-.03)*.4,.235],-4,3):Yt(n,n<=.07?[[0,[-.325,G,.15,-12,0]],[.01,[-.325,G,.15,-12,0]],[.07,[-.215,ee,.235,-4,3]]]:[[.6,[.2,ee,.235,-4,3]],[.72,[.02,.2,.2,-6,10]],[.9,[-.325,G,.15,-12,0]],[1,[-.325,G,.15,-12,0]]]);return{p:[L(n,[[0,-.05],[.12,.11],[.6,.13],[1,.05]]),.89,-.01],lean:13,tilt:L(n,[[0,0],[.3,-3],[.7,-2],[1,0]]),look:[t*50,25],L:Ue([.325,G,.15],12),R:i,la:[L(n,[[0,20],[.5,-20],[1,-20]]),32,50],ra:[L(n,[[0,-20],[.5,22],[1,20]]),32,50],ball:[t,Nt,.235]}})},vcut:{name:"V-Cuts",cyc:2.5,view:"front",caps:[[0,"Pull the ball back with the sole"],[.2,"Push it out with the inside"],[.5,"Pull back with the other foot"],[.7,"Push it out"]],hits:[[.02,"R"],[.25,"R"],[.52,"L"],[.75,"L"]],f:Ii(n=>{let t=L(n,[[0,[-.17,.43]],[.06,[-.17,.43]],[.36,[-.07,.17]],[.48,[-.06,.155]],[.84,[.17,.43]],[1,[.17,.43]]]),i=(n<.36?Ue([t[0]+.005,ee,t[1]+L(n,[[0,.02],[.36,-.03]])],-6,L(n,[[0,10],[.36,0]])):null)||Yt(n,[[.36,[-.065,ee,.14,-6,0]],[.43,[-.2,.13,.1,-42,8]],[.49,[-.215,.06,.075,-50,0]],[.64,[-.12,.07,.185,-48,0]],[.76,[-.12,.08,.13,-22,4]],[.87,[-.14,G,.07,-8,0]],[1,[-.14,G,.07,-8,0]]]),s=Yt(n,[[0,[.14,G,.07,8,0]],[.84,[.14,G,.07,8,0]],[.92,[.16,.16,.22,7,18]],[1,[.17,ee,.45,6,10]]]);return{p:[L(n,[[0,.03],[.3,.07],[.8,0],[1,-.03]]),L(n,[[0,.885],[.45,.865],[1,.885]]),L(n,[[0,0],[.5,-.02],[1,0]])],lean:14,twist:L(n,[[0,-4],[.45,-10],[.66,10],[1,4]]),look:[t[0]*45,22],L:s,R:i,la:[L(n,[[0,24],[.5,-10],[.7,-26],[1,-10]]),32,45],ra:[L(n,[[0,-10],[.5,18],[1,24]]),32,45],ball:[t[0],Nt,t[1]]}})},stepover:{name:"Stepovers",cyc:3,view:"front",adv:2.4,caps:[[0,"Circle the ball, drop the shoulder"],[.26,"Push off and go the other way"],[.5,"Circle with the other foot"],[.76,"Push off and go"]],hits:[[.285,"L"],[.785,"R"]],f:Ii(n=>{let t=L(n,[[0,[-.2,.42],1],[.57,[-.19,.8],1],[.72,[0,1.2],1],[1,[.2,1.62],1]]),e=Yt(n,[[0,[-.34,G,-.03,-6,0]],[.05,[-.34,G,-.03,-6,4]],[.17,[-.06,.2,.5,-4,10]],[.27,[-.2,.27,.86,-8,4]],[.36,[-.46,.16,.8,-16,0]],[.44,[-.56,G,.68,-22,0]],[.64,[-.56,G,.68,-22,8]],[.76,[-.28,.13,.9,-10,30]],[.9,[.07,.08,1.26,0,4]],[.97,[.1,G,1.32,4,0]],[1,[.1,G,1.32,4,0]]]),i=Yt(n,[[0,[-.1,G,.12,-4,0]],[.26,[-.1,G,.12,-4,0]],[.43,[-.1,G+.008,.13,-10,42]],[.5,[-.17,.11,.36,-20,30]],[.57,[-.22,.06,.62,-30,14]],[.68,[-.02,.1,.92,-16,8]],[.82,[.34,G,1.17,6,0]],[1,[.34,G,1.17,6,0]]]);return{p:[L(n,[[0,-.2],[.4,-.34],[.52,-.35],[.76,.02],[1,.2]]),L(n,[[0,.885],[.3,.88],[.47,.83],[.72,.88],[1,.885]]),L(n,[[0,0],[.25,.24],[.47,.5],[.75,.9],[1,1.2]])],lean:L(n,[[0,13],[.45,17],[1,13]]),tilt:L(n,[[0,0],[.42,7],[.62,-5],[1,0]]),side:L(n,[[0,0],[.4,15],[.64,-10],[1,0]]),twist:L(n,[[0,0],[.3,-14],[.6,8],[1,0]]),look:[0,16],L:i,R:e,la:[L(n,[[0,10],[.3,34],[.6,-24],[1,-10]]),36,55],ra:[L(n,[[0,-10],[.3,-30],[.6,28],[1,10]]),36,55],ball:[t[0],Nt,t[1]]}},1.2)},feint:{name:"Body Feint",cyc:3,view:"front",adv:2.4,caps:[[0,"Step wide, drop the shoulder"],[.26,"Push off and go the other way"],[.5,"Now fake the other side"],[.76,"Push off and go"]],hits:[[.285,"L"],[.785,"R"]],f:Ii(n=>{let t=L(n,[[0,[-.2,.42],1],[.57,[-.19,.8],1],[.72,[0,1.2],1],[1,[.2,1.62],1]]),e=Yt(n,[[0,[-.34,G,-.03,-6,0]],[.05,[-.34,G,-.03,-6,4]],[.17,[-.42,.13,.2,-10,10]],[.28,[-.55,.1,.52,-18,2]],[.36,[-.58,G,.64,-22,0]],[.44,[-.58,G,.64,-22,0]],[.64,[-.56,G,.68,-22,8]],[.76,[-.28,.13,.9,-10,30]],[.9,[.07,.08,1.26,0,4]],[.97,[.1,G,1.32,4,0]],[1,[.1,G,1.32,4,0]]]),i=Yt(n,[[0,[-.1,G,.12,-4,0]],[.26,[-.1,G,.12,-4,0]],[.43,[-.1,G+.008,.13,-10,42]],[.5,[-.17,.11,.36,-20,30]],[.57,[-.22,.06,.62,-30,14]],[.68,[-.02,.1,.92,-16,8]],[.82,[.34,G,1.17,6,0]],[1,[.34,G,1.17,6,0]]]);return{p:[L(n,[[0,-.2],[.4,-.34],[.52,-.35],[.76,.02],[1,.2]]),L(n,[[0,.885],[.3,.88],[.47,.83],[.72,.88],[1,.885]]),L(n,[[0,0],[.25,.24],[.47,.5],[.75,.9],[1,1.2]])],lean:L(n,[[0,13],[.45,17],[1,13]]),tilt:L(n,[[0,0],[.42,7],[.62,-5],[1,0]]),side:L(n,[[0,0],[.4,20],[.64,-10],[1,0]]),twist:L(n,[[0,0],[.3,-14],[.6,8],[1,0]]),look:[0,16],L:i,R:e,la:[L(n,[[0,10],[.3,34],[.6,-24],[1,-10]]),36,55],ra:[L(n,[[0,-10],[.3,-30],[.6,28],[1,10]]),36,55],ball:[t[0],Nt,t[1]]}},1.2)},pass:{name:"Wall Pass (inside of the foot)",cyc:2.6,view:"side",wall:3.3,caps:[[0,"Cushion the ball"],[.16,"Standing foot next to the ball"],[.44,"Ankle locked, hit the middle"],[.58,"Follow through to the target"],[.8,"Get ready for the return"]],hits:[[0,"R"],[.5,"R"]],f:n=>{let t=L(n,[[0,.32],[.07,.25],[.3,.4],[.5,.4],[.73,3.19,1],[1,.32,1]]);return{p:[L(n,[[0,.05],[.5,.06],[1,.05]]),L(n,[[0,.89],[.46,.875],[.56,.9],[1,.89]]),L(n,[[0,0],[.22,0],[.42,.19],[.56,.29],[.68,.24],[.86,0],[1,0]])],lean:L(n,[[0,8],[.4,10],[.56,6],[1,8]]),twist:L(n,[[0,0],[.38,-20],[.58,14],[.8,0],[1,0]]),look:[0,L(n,[[0,26],[.5,26],[.66,4],[.9,16],[1,26]])],L:Sn(n,[[0,[.12,.085,.02,4,0,4]],[.28,[.12,.085,.02,4,0,4]],[.34,[.125,.17,.16,2,14,4]],[.41,[.125,.085,.355,0,0,4]],[.68,[.125,.085,.355,0,0,4]],[.75,[.12,.14,.18,2,10,4]],[.83,[.12,.085,.02,4,0,4]],[1,[.12,.085,.02,4,0,4]]]),R:Sn(n,[[0,[-.06,.105,.15,-80,0,38]],[.07,[-.06,.105,.08,-80,0,38]],[.2,[-.13,.085,.01,-16,0,6]],[.28,[-.13,.085,.01,-16,6,6]],[.4,[-.13,.33,-.24,-48,34,18]],[.5,[-.055,.105,.235,-84,0,40]],[.6,[-.03,.2,.62,-76,-6,34]],[.72,[-.1,.16,.34,-30,4,14]],[.83,[-.13,.085,0,-14,0,6]],[.9,[-.13,.085,0,-14,0,6]],[1,[-.06,.105,.15,-80,0,38]]]),la:[L(n,[[0,5],[.4,38],[.58,-26],[.85,5],[1,5]]),L(n,[[0,22],[.42,48],[.7,26],[1,22]]),30],ra:[L(n,[[0,5],[.4,-34],[.58,30],[.85,5],[1,5]]),26,34],ball:[-.1,Nt,t]}}},onetouch:{name:"One-Touch Passing",cyc:1.7,view:"side",wall:3.3,caps:[[0,"Small steps while the ball comes"],[.36,"One touch: inside of the foot, ankle locked"],[.55,"Back on your toes straight away"]],hits:[[.42,"R"]],f:n=>{let t=n<.42?L(n,[[0,2.02],[.42,.4,1]]):L(n,[[.42,.4],[.73,3.19,1],[1,2.02,1]]);return{p:[.055,L(n,[[0,.885],[.14,.9],[.28,.88],[.42,.885],[.7,.9],[1,.885]]),L(n,[[0,.02],[.3,.17],[.44,.27],[.56,.22],[.8,.02],[1,.02]])],lean:L(n,[[0,11],[.42,8],[1,11]]),twist:L(n,[[0,0],[.28,-16],[.5,12],[.75,0],[1,0]]),look:[0,L(n,[[0,10],[.36,27],[.6,6],[1,10]])],L:Sn(n,[[0,[.13,.085,.03,4,0,6]],[.14,[.13,.085,.03,4,0,6]],[.22,[.13,.17,.2,2,14,6]],[.31,[.125,.085,.355,0,0,4]],[.58,[.125,.085,.355,0,0,4]],[.68,[.13,.15,.18,2,10,6]],[.8,[.13,.085,.03,4,0,6]],[1,[.13,.085,.03,4,0,6]]]),R:Sn(n,[[0,[-.14,.085,-.02,-12,0,8]],[.18,[-.14,.085,-.02,-14,8,8]],[.31,[-.13,.26,-.16,-50,26,20]],[.42,[-.055,.105,.235,-84,0,40]],[.52,[-.03,.19,.56,-76,-6,34]],[.66,[-.11,.14,.24,-26,4,12]],[.78,[-.14,.085,-.02,-12,0,8]],[1,[-.14,.085,-.02,-12,0,8]]]),la:[L(n,[[0,0],[.31,34],[.5,-24],[.8,0],[1,0]]),L(n,[[0,28],[.34,46],[.7,28],[1,28]]),42],ra:[L(n,[[0,0],[.31,-30],[.5,26],[.8,0],[1,0]]),30,42],ball:[-.1,Nt,t]}}},air:{name:"First Touch Out of the Air",cyc:2.5,view:"side",caps:[[0,"Move early, eyes on the ball"],[.2,"Lift the foot to meet it"],[.34,"Give way with the foot: take the speed off"],[.55,"Ball down and ready to play"]],hits:[[.34,"R"]],f:n=>{let t,e;if(n<.34){let s=n/.34;t=2.7-(2.7-.5)*s*s,e=1.25-.83*s}else if(n<.52){let s=(n-.34)/.18;t=.5-.35*Lu(s),e=.42-.02*s}else n<.57?(t=.15-.04*(n-.52)/.05,e=.4):(t=Nt,e=L(n,[[.57,.4],[.75,.46],[1,.46]]));let i=t-.11-.03;return{p:[L(n,[[0,0],[.24,.07],[.56,.07],[.7,0],[1,0]]),L(n,[[0,.9],[.3,.885],[.5,.86],[.7,.89],[1,.9]]),0],lean:L(n,[[0,4],[.33,0],[.52,10],[1,4]]),look:[0,L(n,[[0,-22],[.18,-8],[.34,24],[.7,26],[1,-22]])],L:Ue([.11,G,.07],8),R:n<.34?Sn(n,[[0,[-.11,.085,-.03,-8,0,4]],[.14,[-.11,.085,-.03,-8,4,4]],[.34,[-.1,.395,.3,-4,8,4]]]):n<.52?{a:[-.1,Math.max(.085,i+.035),L(n,[[.34,.3],[.52,.28]])],yaw:-4,pitch:8,knee:4}:Sn(n,[[.52,[-.1,.085,.27,-4,4,4]],[.6,[-.11,.1,.16,-6,4,4]],[.72,[-.11,.085,-.03,-8,0,4]],[1,[-.11,.085,-.03,-8,0,4]]]),la:[L(n,[[0,8],[.33,-14],[.6,6],[1,8]]),L(n,[[0,28],[.33,54],[.6,32],[1,28]]),30],ra:[L(n,[[0,8],[.33,-18],[.6,6],[1,8]]),L(n,[[0,28],[.33,50],[.6,32],[1,28]]),30],ball:[-.1,Math.max(Nt,t),e],fade:n>.94?(1-n)/.06:n<.05?n/.05:1}}},thigh:{name:"Thigh Control",cyc:2.7,view:"side",caps:[[0,"Watch the ball drop"],[.28,"Lift the thigh, then give way"],[.44,"Let it fall in front of you"],[.68,"Sole on the ball: ready to play"]],hits:[[.34,"Rt"],[.72,"R"]],f:n=>{let t=(s,r,o,a)=>s+(r-s)*o+a*4*o*(1-o),e,i;if(n<.34){let s=n/.34;e=2.7-(2.7-1.03)*s*s,i=1.15-.83*s}else if(n<.39)e=1.03-.05*((n-.34)/.05),i=.32+.01*((n-.34)/.05);else if(n<.66){let s=(n-.39)/.27;e=.98+.95*s-1.82*s*s,i=.33+.1*s}else e=Nt,i=.43;return{p:[L(n,[[0,0],[.25,.06],[.45,.06],[.62,0],[1,0]]),L(n,[[0,.9],[.3,.89],[.38,.885],[1,.9]]),0],lean:L(n,[[0,4],[.33,-5],[.5,7],[.75,11],[1,4]]),look:[0,L(n,[[0,-22],[.18,-10],[.34,22],[.7,28],[1,-22]])],L:Ue([.11,G,.1],8),R:Sn(n,[[0,[-.11,.085,-.03,-8,0,4]],[.17,[-.11,.085,-.03,-8,4,4]],[.33,[-.1,.58,.27,-4,24,4]],[.4,[-.1,.52,.24,-4,24,4]],[.54,[-.11,.14,.08,-6,8,4]],[.64,[-.1,.34,.12,-4,0,4]],[.73,[-.09,.305,.305,-2,2,4]],[.88,[-.09,.305,.305,-2,2,4]],[1,[-.11,.085,-.03,-8,0,4]]]),la:[L(n,[[0,10],[.33,-16],[.6,6],[1,10]]),L(n,[[0,30],[.33,58],[.6,34],[1,30]]),30],ra:[L(n,[[0,10],[.33,-22],[.6,6],[1,10]]),L(n,[[0,30],[.33,54],[.6,34],[1,30]]),30],ball:[-.1,Math.max(Nt,e),i],fade:n>.94?(1-n)/.06:n<.05?n/.05:1}}}};function yc(n){let t=n==="cruyff"?.1:-.12,e=[.5,t-.1],i=n==="cruyff"?.46:.24,s=n==="drag"?.44:.48,r=o=>n==="lturn"?L(o,[[0,[-.1,.45]],[.16,[-.1,.45]],[.36,[-.13,t+.1]],[s,[-.13,t+.07]],[.58,[.22,t],1],[.74,[.66,t],1],[1,[.95,t]]]):n==="drag"?L(o,[[0,[-.1,.45]],[.16,[-.1,.45]],[.34,[-.13,.06]],[s,[0,t],1],[.58,[.3,t],1],[.74,[.68,t],1],[1,[.95,t]]]):L(o,[[0,[-.1,.45]],[.4,[-.1,.45]],[.5,[-.06,.22],1],[.6,[.2,t+.02],1],[.76,[.66,t],1],[1,[.95,t]]]);return o=>{let a=r(o),l,c=[[.62,[-.13,G,t+.02,48,0]],[.74,[-.13,G,t+.02,58,26]],[.84,[.16,.15,t+.03,74,24]],[.95,[.5,G,e[1]+.13,82,0]],[1,[.5,G,e[1]+.13,82,0]]],h=[[0,[-.13,G,0,-8,0]],[.05,[-.13,G,0,-8,6]],[.11,[-.12,.3,.24,-6,14]],[.16,[-.1,ee,.47,-4,8]]];n==="lturn"?l=o<.16?Yt(o,h):o<.36?Ue([a[0],ee,a[1]+L(o,[[.16,.02],[.36,-.03]])],-4,L(o,[[.16,8],[.36,0]])):Yt(o,[[.36,[-.13,ee,t+.07,-4,0]],[.42,[-.3,.14,t+.06,-14,4]],[s,[-.285,.05,t+.07,-8,0]],[.55,[-.12,.06,t+.03,6,0]],...c]):n==="drag"?l=o<.16?Yt(o,h):o<s?Ue([a[0]-.01,ee,a[1]+L(o,[[.16,.02],[.34,-.01],[s,0]])],L(o,[[.16,-4],[s,14]]),L(o,[[.16,8],[.34,0]])):Yt(o,[[s,[-.01,ee,t,14,0]],[.53,[-.08,.22,t-.04,26,0]],...c]):l=Yt(o,[[0,[-.13,G,0,-8,0]],[.1,[-.13,G,0,-8,16]],[.22,[-.17,.34,-.34,-14,44]],[.31,[-.28,.22,.4,0,12]],[.36,[-.24,.17,.62,30,8]],[.4,[-.1,.09,.64,64,4]],[.5,[-.04,.07,.4,74,0]],[.57,[-.06,.08,.2,66,0]],...c]);let u=Yt(o,[[0,[.13,G,0,8,0]],[.03,[.13,G,0,8,8]],[.08,[.14,.1,i*.6,8,12]],[.14,[.15,G,i,8,0]],[.56,[.15,G,i,10,0]],[.63,[.17,G+.01,i,40,22]],[.7,[.33,.13,(i+e[1]-.13)/2+.05,76,18]],[.79,[.5,G,e[1]-.13,98,0]],[1,[.5,G,e[1]-.13,98,0]]]);return{p:[L(o,[[0,0],[.16,.07],[.45,.07],[.6,.04],[.74,.24],[.9,.46],[1,.5]]),L(o,[[0,.885],[.3,.87],[.55,.845],[.8,.865],[1,.885]]),L(o,[[0,0],[.16,i*.55],[.45,i*.5],[.6,(i+t)*.5],[.84,e[1]+.02],[1,e[1]]])],yaw:L(o,[[0,0],[.44,0],[.84,86],[1,90]]),lean:L(o,[[0,10],[.3,12],[.6,15],[1,10]]),twist:L(o,[[0,0],[.22,n==="cruyff"?-20:-4],[.44,8],[.66,16],[1,0]]),look:[L(o,[[0,-6],[.5,8],[.64,20],[1,-6]]),22],L:u,R:l,la:[L(o,[[0,0],[.25,n==="cruyff"?34:14],[.5,-16],[.8,20],[1,0]]),L(o,[[0,30],[.25,46],[.7,34],[1,30]]),45],ra:[L(o,[[0,0],[.25,-24],[.5,20],[.8,-20],[1,0]]),34,45],ball:[a[0],Nt,a[1]]}}}var vc={view:"front",next:{deg:90,to:[.5,0],reps:4}};Object.assign(Ye,{lturn:{name:"L-Turn",cyc:2.5,...vc,next:{deg:90,to:[.5,-.22],reps:4},caps:[[0,"Pull the ball back with the sole"],[.36,"Inside pushes it behind the standing leg"],[.6,"Turn and take it with the other foot"]],hits:[[.17,"R"],[.48,"R"]],f:yc("lturn")},drag:{name:"Drag Behind",cyc:2.4,...vc,next:{deg:90,to:[.5,-.22],reps:4},caps:[[0,"Sole on the outside half of the ball"],[.2,"Roll it behind the standing leg in one move"],[.56,"Turn and take it with the other foot"]],hits:[[.17,"R"]],f:yc("drag")},cruyff:{name:"Cruyff Turn",cyc:2.4,...vc,next:{deg:90,to:[.5,0],reps:4},caps:[[0,"Shape to kick: big backswing"],[.3,"Inside of the foot, round the front of the ball"],[.46,"Drag it behind the standing leg"],[.62,"Turn and go"]],hits:[[.41,"R"]],f:yc("cruyff")},outside:{name:"Outside-Outside Touches",cyc:1.9,view:"feet",caps:[[0,"Toe down, push with the outside"],[.25,"Hop across to the other side"],[.5,"Push it back with the other outside"],[.75,"Hop across"]],hits:[[.02,"R"],[.52,"L"]],f:Ii(n=>{let t=L(n,[[0,.17],[.1,.075,1],[.25,-.06,1],[.5,-.145,1],[1,-.17]]);return{p:[L(n,[[0,.45],[.18,.36],[.6,-.4],[1,-.45]]),L(n,[[0,.87],[.25,.885],[.42,.91],[.62,.865],[1,.87]]),.02],lean:13,side:L(n,[[0,5],[.5,0],[1,-5]]),tilt:L(n,[[0,3],[.3,-4],[1,-3]]),look:[L(n,[[0,-22],[.5,0],[1,22]]),24],R:Yt(n,[[0,[.33,.06,.27,16,16]],[.1,[.22,.06,.27,16,16]],[.2,[.06,.1,.16,6,8]],[.36,[-.3,.13,.04,-4,6]],[.52,[-.6,G,.03,-10,0]],[1,[-.6,G,.03,-10,0]]]),L:Yt(n,[[0,[.6,G,.03,10,0]],[.2,[.6,G,.03,10,4]],[.3,[.56,G+.02,.03,8,28]],[.46,[.2,.14,-.06,4,14]],[.66,[-.25,.11,0,0,8]],[.78,[-.36,.09,.04,-6,8]],[.9,[-.385,.08,.24,-14,14]],[1,[-.33,.06,.27,-16,16]]]),la:[L(n,[[0,-10],[1,10]]),38,50],ra:[L(n,[[0,10],[1,-10]]),38,50],ball:[t,Nt,.27]}})},inout:{name:"Inside-Outside Touches",cyc:1.35,view:"feet",caps:[[0,"Inside pushes the ball across"],[.45,"Outside brings it back"]],hits:[[0,"R"],[.5,"R"]],f:n=>{let t=Math.cos(n*2*Math.PI),e=-.12-.1*t;return{p:[.07,.885+.008*Math.cos(n*4*Math.PI),-.01],lean:13,tilt:1.5*t,look:[-8,25],L:Ue([.17,G,-.03],8),R:Yt(n,[[0,[-.375,.05,.29,-10,0]],[.09,[-.33,.05,.3,-8,0]],[.2,[-.33,.13,.16,-8,8]],[.34,[-.05,.17,.1,6,12]],[.44,[.11,.1,.17,14,16]],[.5,[.125,.06,.28,16,16]],[.58,[.115,.06,.29,16,16]],[.7,[.04,.13,.16,8,12]],[.84,[-.26,.17,.1,-6,8]],[.93,[-.38,.09,.18,-10,2]],[1,[-.375,.05,.29,-10,0]]]),la:[14*t,40,55],ra:[-14*t,36,55],ball:[e,Nt,.3]}}},pullpush:{name:"Pull & Push",cyc:2.5,view:"side",caps:[[0,"Pull the ball back with the sole"],[.24,"Push it forward with the laces"],[.42,"Swap feet"],[.5,"Pull back with the other foot"],[.74,"Push it forward with the laces"],[.92,"Swap feet"]],hits:[[.02,"R"],[.27,"R"],[.52,"L"],[.77,"L"]],f:Ii(n=>{let t=L(n,[[0,[-.07,.44]],[.06,[-.07,.44]],[.36,[-.06,.22]],[.54,[-.05,.21]],[.84,[.07,.44]],[1,[.07,.44]]]),e=n<.36?Ue([t[0],ee,t[1]+L(n,[[0,.02],[.36,-.03]])],-4,L(n,[[0,8],[.36,0]])):Yt(n,[[.36,[-.06,ee,.19,-4,0]],[.43,[-.1,.27,.07,-4,14]],[.5,[-.07,.1,-.02,-2,34]],[.55,[-.05,.075,.03,0,32]],[.7,[.02,.09,.18,2,26]],[.79,[-.08,.11,.1,-4,10]],[.87,[-.13,G,0,-8,0]],[1,[-.13,G,0,-8,0]]]);return{p:[L(n,[[0,.04],[.3,.07],[.75,.05],[1,-.04]]),L(n,[[0,.885],[.45,.87],[1,.885]]),-.01],lean:12,twist:L(n,[[0,-4],[.45,-8],[.65,6],[1,4]]),look:[0,24],L:Yt(n,[[0,[.13,G,0,8,0]],[.86,[.13,G,0,8,0]],[.93,[.11,.25,.2,6,16]],[1,[.07,ee,.46,4,8]]]),R:e,la:[L(n,[[0,20],[.5,-16],[.7,18],[1,-10]]),30,48],ra:[L(n,[[0,-10],[.5,18],[.7,-18],[1,20]]),30,48],ball:[t[0],Nt,t[1]]}})},croqueta:{name:"La Croqueta",cyc:2.1,view:"front",adv:1.5,caps:[[0,"Inside of the right foot pushes it across"],[.12,"Left inside takes it away at once"],[.5,"Now the other way: left to right"],[.62,"Right inside takes it away"]],hits:[[0,"R"],[.14,"L"],[.5,"L"],[.64,"R"]],f:Ii(n=>{let t=L(n,[[0,[-.2,.35]],[.28,[.15,.42],1],[.6,[.19,.85],1],[1,[.2,1.1]]]);return{p:[L(n,[[0,-.07],[.24,.1],[.5,.1],[1,.07]]),L(n,[[0,.87],[.26,.85],[.6,.875],[1,.87]]),L(n,[[0,0],[.28,.16],[.6,.48],[1,.75]])],lean:14,side:L(n,[[0,4],[.22,-9],[.6,0],[1,-4]]),tilt:L(n,[[0,0],[.25,4],[1,0]]),look:[0,20],R:Yt(n,[[0,[-.36,.05,.33,-10,0]],[.1,[-.25,.05,.36,-6,0]],[.18,[-.13,G,.36,-4,0]],[.5,[-.13,G,.36,-4,2]],[.6,[-.14,G+.02,.38,-4,30]],[.72,[-.18,.14,.6,-6,14]],[.84,[-.2,G,.85,-8,0]],[1,[-.2,G,.85,-8,0]]]),L:Yt(n,[[0,[.2,G,.1,8,0]],[.06,[.2,G,.1,8,8]],[.16,[.32,.1,.2,10,8]],[.28,[.31,.05,.4,12,0]],[.4,[.33,.06,.56,8,0]],[.5,[.27,G,.68,8,0]],[.76,[.27,G,.68,8,4]],[.83,[.3,.05,.72,8,20]],[.92,[.38,.11,.98,10,6]],[1,[.36,.05,1.08,10,0]]]),la:[L(n,[[0,16],[.28,-14],[.7,18],[1,-10]]),40,55],ra:[L(n,[[0,-10],[.28,18],[.7,-18],[1,16]]),40,55],ball:[t[0],Nt,t[1]]}},.75)},rollcut:{name:"Roll & Cut",cyc:2.2,view:"feet",caps:[[0,"Roll the ball across with the sole"],[.4,"Plant beside it"],[.54,"Inside of the other foot cuts it back"]],hits:[[.02,"R"],[.58,"L"]],f:n=>{let t=L(n,[[0,-.17],[.04,-.17],[.4,.15],[.58,.17],[.9,-.17],[1,-.17]]),e=L(n,[[.04,-.04],[.4,.03]]),i=n>=.03&&n<.38?Ue([t+e,ee-Math.max(0,Math.abs(e)-.03)*.4,.235],-4,3):Yt(n,n<.03?[[0,[-.21,ee,.235,-4,3]],[.03,[-.21,ee,.235,-4,3]]]:[[.38,[.17,ee,.235,-4,3]],[.44,[.06,.24,.16,-6,10]],[.54,[-.24,G,0,-10,0]],[.84,[-.24,G,0,-10,2]],[.92,[-.25,.24,.14,-8,10]],[1,[-.21,ee,.235,-4,3]]]);return{p:[L(n,[[0,.1],[.35,.15],[.56,-.03],[.8,-.02],[1,.1]]),L(n,[[0,.885],[.5,.865],[1,.885]]),-.01],lean:13,twist:L(n,[[0,0],[.5,8],[.68,-10],[1,0]]),look:[t*50,25],R:i,L:Yt(n,[[0,[.32,G,.05,12,0]],[.44,[.32,G,.05,12,0]],[.52,[.38,.11,.16,14,6]],[.58,[.335,.05,.24,12,0]],[.68,[.245,.06,.24,8,0]],[.78,[.28,.09,.1,10,6]],[.86,[.32,G,.05,12,0]],[1,[.32,G,.05,12,0]]]),la:[L(n,[[0,16],[.5,24],[.68,-18],[1,16]]),36,50],ra:[L(n,[[0,-16],[.5,-20],[.68,20],[1,-16]]),36,50],ball:[t,Nt,.235]}}},thighjug:{name:"Thigh Juggling",cyc:1.08,view:"front",caps:[[0,"Thigh flat, ball just above the waist"],[.5,"Left, right. Soft and even"]],hits:[[0,"R"],[.5,"L"]],f:n=>{let t=n%.5*2,e=n<.5?-1:1,i=.54,s=(r,o)=>(r=(r+1)%1,Sn(r,[[0,[o*.1,.56,.26,o*4,24,o*4]],[.1,[o*.1,.52,.24,o*4,24,o*4]],[.34,[o*.12,.1,-.02,o*8,4,o*4]],[.4,[o*.12,.085,-.02,o*8,0,o*4]],[.68,[o*.12,.085,-.02,o*8,0,o*4]],[.76,[o*.12,.13,-.02,o*8,14,o*4]],[1,[o*.1,.56,.26,o*4,24,o*4]]]));return{p:[.05*Math.cos(n*2*Math.PI),.9+.008*Math.cos(n*4*Math.PI),0],lean:-2,tilt:-2*Math.cos(n*2*Math.PI),look:[0,14],L:s(n-.5,1),R:s(n,-1),la:[-8,46,40],ra:[-8,46,40],ball:[e*.1*(1-2*t),1.03+4.905*i*i*t*(1-t),.32]}}},knees:{name:"High Knees",cyc:.64,view:"side",caps:[[0,"Knees to hip height, quick feet, tall chest"]],hits:[],f:n=>{let t=(i,s)=>(i=(i+1)%1,Sn(i,[[0,[s*.1,.5,.26,0,8,0]],[.14,[s*.1,.42,.24,0,8,0]],[.36,[s*.11,.12,.02,s*4,16,0]],[.42,[s*.11,.1,0,s*4,8,0]],[.58,[s*.11,.1,-.02,s*4,10,0]],[.68,[s*.11,.16,-.06,s*4,40,0]],[.84,[s*.1,.36,.04,0,36,0]],[1,[s*.1,.5,.26,0,8,0]]])),e=Math.cos(n*2*Math.PI);return{p:[0,.915+.02*Math.cos(n*4*Math.PI+.4),0],lean:4,twist:5*e,look:[0,2],L:t(n-.5,1),R:t(n,-1),la:[44*e,10,88],ra:[-44*e,10,88],ball:null}}},gate:{name:"Open & Close the Gate",cyc:4.4,view:"front",caps:[[0,"Knee up to hip height"],[.13,"Open: turn the hip out"],[.27,"Close: bring it back across"],[.5,"Other leg: knee up"],[.63,"Open: turn the hip out"],[.77,"Close: bring it back across"]],hits:[],f:Ii(n=>({p:[L(n,[[0,0],[.14,.08],[.84,.08],[1,0]]),.9,0],lean:2,tilt:L(n,[[0,0],[.2,2],[.8,2],[1,0]]),look:[0,4],L:Ue([.11,G,.07],8),R:Sn(n,[[0,[-.11,.085,-.05,-8,0,0]],[.06,[-.11,.1,-.06,-8,14,0]],[.24,[-.1,.52,.33,-4,14,0]],[.3,[-.1,.52,.33,-4,14,0]],[.5,[-.5,.52,.02,-80,14,-38]],[.58,[-.5,.52,.02,-80,14,-38]],[.76,[-.06,.52,.33,4,14,0]],[.95,[-.11,.1,-.04,-8,6,0]],[1,[-.11,.085,-.05,-8,0,0]]]),la:[0,58,20],ra:[0,58,20],ball:null}))},receive:{name:"Receive Across the Body",cyc:2.9,view:"front",caps:[[0,"Look over your shoulder first"],[.2,"Body open, let it run across you"],[.4,"Back foot takes it forward"],[.62,"Head up, ready to play"]],hits:[[.42,"R"]],f:n=>{let t=n<.42?L(n,[[0,[2.6,.42]],[.42,[-.1,.3],1]]):L(n,[[.42,[-.1,.3]],[.72,[-.02,1.05],1],[1,[0,1.5],1]]);return{p:[L(n,[[0,0],[.3,.09],[.5,.08],[.7,0],[1,0]]),L(n,[[0,.89],[.3,.87],[.42,.86],[.7,.885],[1,.89]]),L(n,[[0,0],[.42,.03],[.6,.1],[.84,0],[1,0]])],yaw:L(n,[[0,28],[.36,28],[.56,0],[.86,0],[1,28]]),lean:9,twist:L(n,[[0,0],[.1,-14],[.24,6],[.42,-6],[.55,6],[1,0]]),look:[L(n,[[0,30],[.07,-52],[.14,-52],[.25,34],[.42,-22],[.56,0],[.85,0],[1,30]]),L(n,[[0,10],[.14,2],[.3,18],[.42,26],[.7,10],[1,10]])],L:Yt(n,[[0,[.17,G,.1,40,0]],[.46,[.17,G,.1,40,0]],[.54,[.16,G+.02,.1,16,12]],[.6,[.15,G,.1,6,0]],[.86,[.15,G,.1,6,0]],[.92,[.16,.07,.1,20,6]],[1,[.17,G,.1,40,0]]]),R:Yt(n,[[0,[-.16,G,.04,-6,0]],[.22,[-.16,G,.04,-6,4]],[.34,[-.27,.11,.26,-8,0]],[.42,[-.255,.055,.3,-10,0]],[.52,[-.2,.07,.46,-10,0]],[.62,[-.17,.1,.28,-8,6]],[.72,[-.16,G,.04,-6,0]],[1,[-.16,G,.04,-6,0]]]),la:[L(n,[[0,0],[.42,-10],[.55,16],[1,0]]),40,40],ra:[L(n,[[0,0],[.42,14],[.55,-14],[1,0]]),42,40],ball:[t[0],Nt,t[1]],fade:n>.94?(1-n)/.06:n<.05?n/.05:1}}}});Ye.spin={name:"360\xB0 Turn",cyc:2.3,view:"front",adv:1.4,caps:[[0,"Sole on the ball, drag it back"],[.28,"Spin your body round the ball"],[.5,"Other sole takes it on"],[.72,"Push it forward and go"]],hits:[[.12,"R"],[.5,"L"],[.94,"R"]],f:n=>{let t=L(n,[[0,[-.05,.42]],[.12,[-.05,.46]],[.3,[-.02,.34]],[.48,[.03,.52]],[.68,[.05,.92],1],[1,[-.05,1.82],1]]),e=n>=.12&&n<.3?Ue([t[0],ee,t[1]+L(n,[[.12,.02],[.3,-.02]])],L(n,[[.12,-4],[.3,50]]),L(n,[[.12,8],[.3,0]])):Yt(n,n<.12?[[0,[-.13,G,-.12,-6,20]],[.06,[-.1,.3,.2,-4,16]],[.12,[-.05,ee,.48,-4,8]]]:[[.3,[-.02,ee,.32,50,0]],[.37,[.2,.24,.42,110,10]],[.44,[.38,G,.52,158,0]],[.66,[.38,G,.52,215,10]],[.75,[.12,.17,.72,300,16]],[.84,[-.14,G,1.1,352,0]],[.94,[-.13,.05,1.24,354,24]],[1,[-.13,G,1.28,354,20]]]),i=n>=.5&&n<.68?Ue([t[0],ee,t[1]+L(n,[[.5,0],[.68,0]])],L(n,[[.5,206],[.68,290]]),2):Yt(n,n<.5?[[0,[.13,G,.1,6,0]],[.04,[.13,G+.02,.1,6,14]],[.1,[.24,G,.34,8,0]],[.33,[.26,G,.34,62,12]],[.41,[.2,.24,.42,140,14]],[.5,[.03,ee,.55,206,2]]]:[[.68,[.05,ee,.92,290,2]],[.76,[.14,.16,1.02,335,8]],[.84,[.15,G,1.06,364,0]],[.9,[.15,G+.02,1.08,364,20]],[.96,[.14,.09,1.35,366,10]],[1,[.13,G,1.5,366,0]]]);return{p:[L(n,[[0,0],[.15,.09],[.46,.25],[.66,.24],[.84,.02],[1,0]]),L(n,[[0,.885],[.25,.86],[.5,.87],[.8,.86],[1,.885]]),L(n,[[0,0],[.15,.18],[.46,.46],[.66,.68],[.84,1.08],[1,1.4]])],yaw:L(n,[[0,0],[.16,4],[.48,180],[.68,270],[.84,356],[1,360]]),lean:11,twist:L(n,[[0,0],[.2,18],[.6,14],[.86,0],[1,0]]),look:[L(n,[[0,0],[.3,24],[.6,24],[.85,0],[1,0]]),16],L:i,R:e,la:[L(n,[[0,10],[.5,-14],[1,10]]),44,55],ra:[L(n,[[0,-10],[.5,-14],[1,-10]]),44,55],ball:[t[0],Nt,t[1]]}}};Ye.shield={name:"Control Under Pressure",cyc:3,view:"front",dummy:[.78,-.1],caps:[[0,"Low and side-on, arm out"],[.3,"Roll the ball away from pressure"],[.62,"Keep it on the far foot"]],hits:[[.06,"R"],[.56,"R"]],f:n=>{let t=L(n,[[0,[-.2,.3]],[.1,[-.2,.3]],[.45,[-.46,.24]],[.6,[-.46,.24]],[.95,[-.2,.3]],[1,[-.2,.3]]]);return{p:[L(n,[[0,0],[.1,0],[.45,-.14],[.6,-.14],[.95,0],[1,0]])+.02,.82+.01*Math.cos(n*4*Math.PI),0],yaw:-24,lean:16,side:L(n,[[0,-7],[.45,-10],[1,-7]]),look:[L(n,[[0,30],[.12,30],[.3,-16],[.5,-16],[.66,36],[.86,36],[1,30]]),14],L:Yt(n,[[0,[.24,G,-.08,-4,0]],[.24,[.24,G,-.08,-4,6]],[.33,[.16,.07,-.08,-6,8]],[.42,[.1,G,-.08,-8,0]],[.72,[.1,G,-.08,-8,4]],[.82,[.18,.07,-.08,-6,6]],[.9,[.24,G,-.08,-4,0]],[1,[.24,G,-.08,-4,0]]]),R:Ue([t[0]+.005,ee,t[1]],-26,4),la:[L(n,[[0,-4],[.5,8],[1,-4]]),74,24],ra:[-6,48,40],ball:[t[0],Nt,t[1]]}}};Ye.tackle={name:"Block Tackle",cyc:2.6,view:"side",dummy:[-.06,1.5],caps:[[0,"Stay low, wait for the heavy touch"],[.28,"Step in beside the ball"],[.42,"Inside of the foot, ankle locked"],[.54,"Body weight through the ball"],[.7,"Win it and take it away"]],hits:[[.47,"R"]],f:n=>{let t=L(n,[[0,[-.06,1.2]],[.1,[-.06,1.2]],[.34,[-.06,.86],1],[.47,[-.06,.84]],[.56,[-.08,.88]],[.8,[.34,1.02]],[1,[.42,1.04]]]);return{p:[L(n,[[0,0],[.3,.05],[.48,.05],[.62,.04],[1,.1]]),L(n,[[0,.83],[.25,.84],[.48,.79],[.64,.82],[1,.86]]),L(n,[[0,-.05],[.2,.02],[.48,.52],[.6,.62],[.8,.64],[1,.64]])],lean:L(n,[[0,18],[.35,14],[.5,20],[.7,14],[1,10]]),twist:L(n,[[0,0],[.34,-16],[.5,10],[1,0]]),look:[L(n,[[0,0],[.6,0],[.85,24],[1,24]]),22],L:Sn(n,[[0,[.15,.085,-.02,8,0,4]],[.2,[.15,.085,-.02,8,8,4]],[.28,[.16,.17,.32,6,12,4]],[.36,[.17,.085,.6,4,0,4]],[1,[.17,.085,.6,4,0,4]]]),R:Sn(n,[[0,[-.15,.085,-.06,-10,0,6]],[.3,[-.15,.085,-.06,-14,10,8]],[.39,[-.14,.17,.3,-54,10,24]],[.47,[-.05,.105,.675,-82,0,40]],[.56,[-.06,.105,.71,-82,0,40]],[.66,[-.12,.13,.68,-40,4,14]],[.76,[-.13,.085,.6,-10,0,6]],[1,[-.13,.085,.6,-10,0,6]]]),la:[L(n,[[0,10],[.36,34],[.5,-20],[1,8]]),L(n,[[0,44],[.5,50],[1,36]]),50],ra:[L(n,[[0,-10],[.36,-30],[.5,24],[1,-8]]),L(n,[[0,44],[.5,46],[1,36]]),50],ball:[t[0],Nt,t[1]],fade:n>.95?(1-n)/.05:n<.04?n/.04:1}}};Ye.rapid={...Ye.inside,name:"Rapid Cone Touches",cyc:.78,view:"front",gate:.135,caps:[[0,"Fast and light, never touch a cone"]]};Ye.taprot={...Ye.toetaps,name:"Toe Tap Rotations",cyc:4.6,view:"front",about:.25,caps:[[0,"Tap, tap and step round the ball"]],hits:[0,1,2,3].flatMap(n=>[[n/4,"R"],[n/4+.125,"L"]]),f:n=>({...Ye.toetaps.f(n*4%1),rot:360*n})};function Du(n,t=60){if(n.frames)return n;let e=Math.round(n.cyc*t),i=[];for(let s=0;s<=e;s++){let r=n.f(s/e===1&&!n.adv&&!n.next?0:Math.min(s/e,.99999)),o=(n.solver||Bo)(r),a={pel:o.pel,q:o.q,ball:r.ball?new I(...r.ball):null,fade:r.fade??1};r.rot&&Uu(a,r.rot,[0,n.about],[0,n.about]),i.push(a)}return n.next?Mc(n,t,e,i):br({...n,fps:t,n:e,frames:i})}function Uu(n,t,e,i){let s=t*Hs,r=new ie().setFromAxisAngle(new I(0,1,0),s),o=a=>{a.x-=e[0],a.z-=e[1],a.applyQuaternion(r),a.x+=i[0],a.z+=i[1]};return o(n.pel),n.ball&&o(n.ball),n.q=n.q.map(a=>r.clone().multiply(a)),n}function Mc(n,t,e,i){let{deg:s,to:r,reps:o}=n.next,a=[],l=new I;for(let h=0;h<o;h++){for(let u=h?1:0;u<=e;u++){let d=i[u];a.push(Uu({pel:d.pel.clone(),q:d.q.map(f=>f.clone()),ball:d.ball&&d.ball.clone(),fade:1},s*h,[0,0],[l.x,l.z]))}l.add(new I(r[0],0,r[1]).applyAxisAngle(new I(0,1,0),s*h*Hs))}let c=(h,u)=>Array.from({length:o},(d,f)=>h.map(g=>[(g[0]+f)/o,g[1]])).flat();return br({...n,cyc:n.cyc*o,caps:c(n.caps),hits:c(n.hits),fps:t,n:e*o,frames:a})}function br(n){let t=new ie,e=new I,i=new I;return n.frames.forEach((s,r)=>{if(r&&s.ball){i.copy(s.ball).sub(n.frames[r-1].ball);let o=Math.hypot(i.x,i.z);o>1e-5&&(t=new ie().setFromAxisAngle(e.set(i.z/o,0,-i.x/o),Math.min(o,.06)/Nt).multiply(t))}s.bq=t}),n}var Nu={long:["shot_a",{goal:0,gate:0,dir:[.5,3.1,15]}],first:["shot_c",{feed:[3.4,0,-1.2]}],dribble:["jog",{carry:.2}],carry:["sprint",{carry:.55}]};function u1(n,t){let e=t.length-1,i=[],s=[];t.forEach((c,h)=>{let u=mr(c.pel,c.q)[Lt.Rtoe];i.push(u.z),s.push(u.x),c.toe=u});let r=0,o=-9;for(let c=0;c<e;c++){let h=i[c]-t[c].pel.z;h>o&&(o=h,r=c)}r=Math.max(0,r-1);let a=i[r]+.15,l=s[r]*.8;t.forEach((c,h)=>{let u=(h-r)/e,d=0;u<0&&(u+=1,d=-1),c.ball=new I(l,Nt,a+n.adv*(u+d)+n.carry*4*u*(1-u))}),n.hits=[[r/e,"R"]]}var Mr=n=>[[0,"Run up at an angle"],[n-.14,"Plant the foot beside the ball"],[n-.01,"Laces through the middle"],[n+.1,"Follow through, land balanced"]],d1={long:[[0,"Run up at an angle"],[.4,"Plant the foot beside the ball"],[.53,"Laces, body over the ball"],[.66,"Low follow through to the target"]],first:Mr(.55),dribble:[[0,"A small touch every stride. Ball close"]],carry:[[0,"Push it ahead with the laces, then run"]],sprint:[[0,"Drive the knees, swing the arms from the shoulder"]],jog:[[0,"Relaxed shoulders, light steps"]],stop:[[0,"Run in"],[.3,"Short steps, hips low"],[.6,"Stop balanced, ready to go again"]],pass_r:[[0,"Step beside the ball"],[.3,"Inside of the foot, ankle locked"],[.45,"Follow through to the target"]],shot_d:Mr(.48),pen_a:Mr(.5),pen_b:Mr(.495),jug_a:[[0,"Ankle locked, toes slightly up"],[.45,"Change feet, same soft touch"]],jug_b:[[0,"Ankle locked, toes slightly up"],[.5,"Change feet"]],jug_c:[[0,"Ankle locked, toes slightly up"],[.5,"Change feet"]],step_r:[[0,"Small push to start"],[.14,"Circle with the right foot"],[.36,"Circle with the left foot"],[.54,"Go! Outside of the right foot"]],throw:[[0,"Both hands behind the ball"],[.3,"Ball goes back behind the head"],[.42,"Throw over the head, both feet down"]],gk_high:[[0,"Set position: hands ready"],[.3,"Push off the near foot"],[.47,"Strong hands, tip it over"]],gk_low:[[0,"Set position: hands ready"],[.25,"Small steps, stay low"],[.53,"Body behind the ball, hold it tight"]],def_a:[[0,"Low, side-on, on your toes"],[.68,"Ball in reach: step in"]],def_b:[[0,"Low, side-on, on your toes"],[.45,"Match every move"]],cel_a:[[0,"Knee slide"]],cel_b:[[0,"Arms to the crowd"]],cel_c:[[0,"Jump and punch the air"]],turn:[[0,"Run in"],[.4,"Lower the hips, push off the outside foot"],[.72,"Drive out of the turn"]]};function Fu(n,t){let e=n.f.length-1,i=n.f.map((s,r)=>{let o=[];for(let l=3;l<s.length;l+=4)o.push(new ie(s[l],s[l+1],s[l+2],s[l+3]).normalize());let a=null;if(n.b)a=new I(...n.b[r]);else if(n.hit!=null){let l=(r-n.hit)/n.fps;a=l<0?n.feed?new I(-n.feed[0]*l*1,Nt,-n.feed[2]*l):new I(0,Nt,0):new I(n.dir[0]*l,Math.max(Nt,Nt+n.dir[1]*l-4.9*l*l),n.dir[2]*l)}return{pel:new I(s[0],s[1],s[2]),q:o,ball:a,fade:n.b?Math.min(1,(n.f.length-1-r)/5,(r+1)/4):1}});return n.carry&&u1(n,i),br({...n,f:void 0,b:void 0,n:e,cyc:e/n.fps,frames:i,hits:n.hits||(n.hit!=null?[[n.hit/e,"R"]]:[]),caps:n.hit!=null?Mr(n.hit/e):d1[t]})}Object.assign(Ye,_c);var Dn=(n=0,t=0,e=0)=>new I(n,t,e),bc=new ie,Sc=Dn(0,1,0),Go=Math.PI/180,wc=n=>n*n*(3-2*n),un=30,f1=n=>{let t=[];for(let e=3;e<n.length;e+=4)t.push(new ie(n[e],n[e+1],n[e+2],n[e+3]).normalize());return{pel:Dn(n[0],n[1],n[2]),q:t}},Ou=(n,t,e)=>({pel:n.pel.clone().lerp(t.pel,e),q:n.q.map((i,s)=>i.clone().slerp(t.q[s],e))}),Bu=(n,t)=>n.q.reduce((e,i,s)=>e+i.angleTo(t[s])*(s<5?.5:1),0),Wo=class{constructor(t){this.c=Object.fromEntries(Object.entries(t).map(([e,i])=>[e,i.f.map(f1)])),this.fr=[],this.head=0}get n(){return this.fr.length}get last(){return this.fr[this.n-1]}add(t,e=7){let i=this.head*Go,s=new ie().setFromAxisAngle(Sc,i),r=t[0].pel,o=this.n?this.last.pel.clone():Dn(r.x,0,r.z),a=Dn(o.x,0,o.z).sub(Dn(r.x,0,r.z).applyQuaternion(s)),l=this.n,c=this.last,h=t.map(u=>({pel:u.pel.clone().applyQuaternion(s).add(a),q:u.q.map(d=>s.clone().multiply(d))}));if(c){let u=c.q.map((f,g)=>f.clone().multiply(h[0].q[g].clone().invert())),d=c.pel.y-h[0].pel.y;h.forEach((f,g)=>{let _=1-wc(Math.min(1,g/e));_&&(f.pel.y+=d*_,f.q=f.q.map((m,p)=>bc.clone().slerp(u[p],_).multiply(m)))}),h.shift()}return this.fr.push(...h),{from:l,w:(u,d)=>{let f=Dn(u,0,d).applyQuaternion(s).add(a);return[f.x,f.z]},Q:s}}clip(t,e=0,i=1e9,{rate:s=1,blend:r}={}){let o=this.c[t],a=[];i=Math.min(i,o.length-1);for(let l=e;l<=i;){let c=Math.min(o.length-2,Math.floor(l));a.push(Ou(o[c],o[c+1],l-c));let h=(l-e)/(i-e);l+=typeof s=="number"?s:s(h)}return this.add(a,r)}run(t,{k:e="sprint",r0:i=1,r1:s=1,lean:r=0,end:o,blend:a=8}={}){let l=this.c[e],c=l.length-1,h=l[c].pel.z-l[0].pel.z,u=m=>{let p=Math.floor(m/c),x=m-p*c,v=Math.min(c-1,Math.floor(x)),b=Ou(l[v],l[v+1],x-v);return b.pel.z+=p*h,b},d=0;if(this.n){let m=this.last.q.map(x=>new ie().setFromAxisAngle(Sc,-this.head*Go).multiply(x)),p=9e9;for(let x=0;x<c;x++){let v=Bu(l[x],m);v<p&&(p=v,d=x)}}let f=u(d).pel.z,g=[],_=null;if(o){let m=9e9;for(let p=0;p<c;p++){let x=Bu(l[p],o.q);x<m&&(m=x,_=p)}}for(;;){let m=u(d),p=Math.min(1,(m.pel.z-f)/t),x=r*(1-p)*Math.min(1,g.length/6);if(x){let v=new ie().setFromAxisAngle(Dn(1,0,0),x*Go);m.q=m.q.map((b,R)=>[0,1,2,3,5,6,7,12,13,14].includes(R)?v.clone().slerp(bc,R===0?.6:R===3?.5:0).multiply(b):b)}if(g.push(m),p>=1&&(_===null||Math.abs(((d-_)%c+c)%c)<1.01)||g.length>400)break;d+=i+(s-i)*wc(Math.min(1,p*1.3))}return this.add(g,a)}made(t,e,i=6){let s=Math.round(e*un),r=[];for(let o=0;o<=s;o++)r.push(Bo(t(Math.min(o/s,.99999))));return this.add(r,i)}hold(t){for(let e=0;e<t*un;e++)this.fr.push({pel:this.last.pel.clone(),q:this.last.q.map(i=>i.clone())})}close(t=9){let e=new ie().setFromAxisAngle(Sc,this.head*Go),i=this.fr[0],s=this.last,r=i.q.map((a,l)=>e.clone().multiply(a).multiply(s.q[l].clone().invert())),o=i.pel.y-s.pel.y;for(let a=0;a<t;a++){let l=this.fr[this.n-1-a],c=wc(1-a/t);l.pel.y+=o*c,l.q=l.q.map((h,u)=>bc.clone().slerp(r[u],c).multiply(h))}}feet(t){let e=mr(this.fr[t].pel,this.fr[t].q);return{L:e[Lt.Ltoe],R:e[Lt.Rtoe],La:e[Lt.Lfoot],Ra:e[Lt.Rfoot]}}strides(t,e,i){let s=[],r=[];for(let o=t;o<=e;o++){let a=this.feet(o),l=this.fr[o].pel.z;s.push([i!=="L"?a.R.z-l:-9,i!=="R"?a.L.z-l:-9,a])}for(let o=2;o<s.length-2;o++)for(let a of[0,1])s[o][a]>.28&&s[o][a]>=s[o-1][a]&&s[o][a]>s[o+1][a]&&r.push({i:t+o,S:"RL"[a],p:s[o][2]["RL"[a]]});return r}},Pi=n=>t=>{if(t<=n[0][0])return Dn(n[0][1],n[0][3]??Nt,n[0][2]);for(let i=1;i<n.length;i++)if(t<=n[i][0]){let s=n[i-1],r=n[i],o=(t-s[0])/(r[0]-s[0]);return r[4]==="s"&&(o=1-(1-o)**1.7),Dn(s[1]+(r[1]-s[1])*o,(s[3]??Nt)+((r[3]??Nt)-(s[3]??Nt))*o,s[2]+(r[2]-s[2])*o)}let e=n[n.length-1];return Dn(e[1],e[3]??Nt,e[2])},Sr=(n,t,e=0)=>i=>{let s=Nt+t[1]*i-4.9*i*i;return s<Nt&&(s=Nt+Math.abs(Math.sin((i-t[1]/4.9)*7))*.12*Math.exp(-(i-t[1]/4.9)*3)),Dn(n[0]+t[0]*i+e*i*i,s,n[1]+t[2]*i)},Gn=(n,t)=>{let e=n.n-1;return n.fr.forEach((i,s)=>{let r=t.ball?.(s);i.ball=r||null,i.fade=t.fade?t.fade(s,e):1}),{n:e,cyc:e/un,frames:n.fr,hits:(t.hits||[]).map(i=>[i[0]/e,i[1]]),caps:t.caps.map(i=>[i[0]/e,i[1]])}},ns=(n,t)=>Math.min(1,(t-n)/4,(n+1)/4),p1=n=>({p:[L(n,[[0,0],[.5,.14],[1,.25]]),L(n,[[0,.86],[.45,.8],[1,.84]]),L(n,[[0,0],[.5,-.03],[1,-.06]])],yaw:L(n,[[0,0],[.15,14],[.85,172],[1,180]]),lean:L(n,[[0,10],[.5,20],[1,20]]),twist:L(n,[[0,0],[.3,16],[1,0]]),look:[L(n,[[0,0],[.25,40],[.7,10],[1,0]]),6],L:Yt(n,[[0,[.12,G,0,10,0]],[.15,[.12,G,0,20,8]],[.6,[.12,G,0,130,12]],[.85,[.12,G,-.02,180,0]],[1,[.12,G,-.02,180,0]]]),R:Yt(n,[[0,[-.14,G,.04,-8,0]],[.14,[-.14,G,.04,0,20]],[.38,[.02,.13,.3,74,14]],[.62,[.36,G,.14,150,0]],[1,[.38,G,.14,176,16]]]),la:[L(n,[[0,0],[.5,-30],[1,20]]),30,70],ra:[L(n,[[0,0],[.5,34],[1,-24]]),26,70]}),ku=n=>({p:[L(n,[[0,0],[.3,.05],[.52,.08],[.8,.15],[1,.15]]),L(n,[[0,.89],[.4,.86],[.52,.85],[1,.88]]),L(n,[[0,0],[.3,-.02],[.55,.02],[1,.1]])],yaw:L(n,[[0,180],[.16,172],[.38,100],[.54,74],[.8,0],[1,0]]),lean:L(n,[[0,8],[.5,12],[1,12]]),twist:L(n,[[0,0],[.1,30],[.22,0],[.6,-10],[1,0]]),look:[L(n,[[0,0],[.08,64],[.14,64],[.26,0],[.5,10],[1,0]]),L(n,[[0,8],[.12,0],[.3,18],[.52,26],[1,16]])],L:Yt(n,[[0,[-.13,G,-.02,188,0]],[.2,[-.13,G,-.02,184,10]],[.28,[-.06,.1,-.1,140,8]],[.36,[0,G,-.16,98,0]],[.62,[0,G,-.16,70,18]],[.74,[.17,.12,-.06,24,12]],[.84,[.28,G,.1,6,0]],[1,[.28,G,.1,6,0]]]),R:Yt(n,[[0,[.13,G,-.02,172,0]],[.26,[.13,G,-.02,150,12]],[.4,[.3,.1,.16,92,0]],[.5,[.33,.05,.11,86,0]],[.6,[.3,.06,.26,60,0]],[.7,[.08,G,.24,8,0]],[1,[.02,G,.24,-4,0]]]),la:[L(n,[[0,0],[.5,20],[1,-10]]),L(n,[[0,34],[.5,50],[1,34]]),45],ra:[L(n,[[0,0],[.5,-20],[1,10]]),L(n,[[0,34],[.5,50],[1,34]]),45]}),m1=n=>({p:[0,.79,.02],lean:30+2*Math.sin(n*6),look:[0,-10],L:Ue([.1,G,.24],2),R:Ue([-.1,G+.01,-.24],-4,34),la:[-48,14,70],ra:[52,10,76]}),Xo={sss:{name:"Sprint, stop, sprint",need:["stop","sprint"],view:"side",make(n){n.clip("stop",0,50);let t=n.n;return n.run(4.4,{r0:.5,r1:1.05,lean:16,end:n.fr[0],blend:7}),n.close(),{...Gn(n,{caps:[[0,"Sprint in"],[12,"Short steps, hips low"],[34,"Stop balanced"],[t,"Go again at once: lean and push"]]}),adv:n.last.pel.z-n.fr[0].pel.z}}},first:{name:"First steps",need:["sprint"],view:"side",make(n){n.made(m1,1);let t=n.n;return n.run(5.2,{r0:.55,r1:1.1,lean:24,blend:6}),Gn(n,{caps:[[0,"Front foot loaded, body low"],[t,"Push hard, stay low"],[t+22,"Short fast steps, punch the arms"]]})}},half:{name:"Half turn",need:["stop","sprint"],view:"side",make(n){n.clip("stop",0,32);let t=n.n;n.made(p1,.62,9),n.head=180;let e=n.n;n.run(2.6,{r0:.6,r1:1,lean:14,end:n.fr[0],blend:7}),n.close();let i=Gn(n,{caps:[[0,"Run in"],[10,"Short steps, hips low"],[t,"Plant and turn tight"],[e,"Push out of the turn"]]}),s=n.fr[0].pel,r=n.last.pel;return Mc({...i,next:{deg:180,to:[r.x+s.x,r.z+s.z],reps:2}},un,i.n,n.fr.map(o=>({...o,ball:null})))}},stopgo:{name:"Stop and go",need:["jog","sprint"],view:"side",make(n){let t=n.run(4.2,{k:"jog"}),e=n.n,i=v=>({p:[L(v,[[0,.02],[.3,.07],[.7,.05],[1,0]]),L(v,[[0,.9],[.25,.85],[.6,.86],[1,.89]]),L(v,[[0,0],[.25,.3],[.5,.33],[.75,.42],[1,.62]])],lean:L(v,[[0,4],[.25,-4],[.5,8],[1,18]]),look:[0,L(v,[[0,10],[.3,26],[.7,20],[1,6]])],L:Yt(v,[[0,[.12,G,.1,4,0]],[.12,[.12,.05,.25,4,-8]],[.22,[.14,G,.38,6,0]],[.82,[.14,G,.38,6,0]],[1,[.14,G+.02,.38,6,34]]]),R:Yt(v,[[0,[-.1,.12,0,-4,20]],[.18,[-.1,.29,.45,-4,0]],[.27,[-.08,ee,.63,-4,2]],[.52,[-.08,ee,.63,-4,4]],[.62,[-.1,.3,.36,-2,20]],[.72,[-.08,.09,.42,0,26]],[.8,[-.07,.09,.6,0,22]],[1,[-.1,G,.86,-2,0]]]),la:[L(v,[[0,20],[.3,-20],[.6,20],[.8,-24],[1,30]]),34,60],ra:[L(v,[[0,-20],[.3,-20],[.6,-10],[.8,28],[1,-34]]),34,60]}),s=n.made(i,1.15,7),r=n.n,o=r-e,a=Math.round(e+o*.27),l=Math.round(e+o*.75),c=s.w(-.07,.63);n.run(4.6,{r0:.6,r1:1,lean:12,end:n.fr[0],blend:7}),n.close();let h=n.last.pel.z-n.fr[0].pel.z,u=n.strides(0,e-6),d=n.strides(l+8,n.n-3),f=[],g=u[0];for(let v of u)f.push([v.i,v.p.x*.6,v.p.z+.16]);f.push([a,c[0],c[1],Nt,"s"],[l,c[0],c[1]]);for(let v of d)f.push([v.i,v.p.x*.6,v.p.z+.17]);let _=d[d.length-1]||{i:l};f.push([g.i+n.n-1,g.p.x*.6,g.p.z+.16+h]);let m=f[f.length-1],p=f[f.length-2],x=(0-(p[0]-(n.n-1)))/(m[0]-p[0]);return f.unshift([0,p[1]+(m[1]-p[1])*x,p[2]-h+(m[2]-p[2])*x]),{...Gn(n,{ball:Pi(f),hits:[...u.map(v=>[v.i,v.S]),[a,"R"],[l,"R"],...d.map(v=>[v.i,v.S])],caps:[[0,"Dribble at a steady pace"],[e,"Sole on the ball: stop dead"],[l-3,"Push it out with the laces"],[r,"Sprint after it"]]}),adv:h}}},finesse:{name:"Finesse shot",need:["pass_r"],view:"back",goal:11,side:"R",make(n){let t=n.clip("pass_r",0,82,{rate:s=>s<.42?1.25:1}),e=Math.round(29/1.25),i=Sr(t.w(0,0),[-1.9,5.3,13.5],4.6);return Gn(n,{ball:s=>s<=e?Pi([[0,...t.w(0,0)]])(s):i((s-e)/un),fade:ns,hits:[[e,"R"]],caps:[[0,"Open the body, plant beside the ball"],[e-5,"Inside of the foot, outside half of the ball"],[e+4,"Wrap the foot round it: it curls in"]]})}},posts:{name:"Near and far post",need:["shot_a","pass_r"],view:"back",goal:9,goalX:1.9,behind:-2.98,side:"R",make(n){let t=n.clip("shot_a",8,66),e=32,i=Sr(t.w(0,0),[-.4,1.3,17]),s=n.n,r=new Wo({});r.c=n.c;let o=r.clip("pass_r",0,76,{rate:c=>c<.4?1.2:1}),a=Math.round(29/1.2),l=Sr(o.w(0,0),[5.5,1.6,13]);return n.fr.push(...r.fr),Gn(n,{ball:c=>c<s?c<=e?Pi([[0,...t.w(0,0)]])(c):i((c-e)/un):c-s<=a?Pi([[0,...o.w(0,0)]])(0):l((c-s-a)/un),fade:(c,h)=>c<s?ns(c,s-1):ns(c-s,h-s),hits:[[e,"R"],[s+a,"R"]],caps:[[0,"Near post"],[e-6,"Laces: hard and low"],[s,"Far post"],[s+a-6,"Side-foot it across the keeper"]]})}},turnshot:{name:"Turn and shoot",need:["shot_a"],view:"side",goal:9,side:"R",make(n){let t=n.made(ku,1.7),e=n.n,i=Math.round(.5*1.7*un),s=n.clip("shot_a",17,70,{rate:c=>1.15-.15*c,blend:9}),r=n.n-1-29,o=s.w(0,0),a=Sr(o,[.8,3.9,17]),l=Pi([[0,...t.w(.55,-3.6)],[i,...t.w(.33,-.05)],[r,...o,Nt,"s"]]);return Gn(n,{ball:c=>c<=r?l(c):a((c-r)/un),fade:ns,hits:[[i,"R"],[r,"R"]],caps:[[0,"Look over your shoulder"],[14,"Open up, far foot to the ball"],[i-3,"First touch turns you to goal"],[r-10,"Second touch: shoot"]]})}},turnpass:{name:"Control, turn, pass",need:["pass_r"],view:"side",gate:5.5,side:"R",make(n){let t=n.made(ku,1.7),e=Math.round(.5*1.7*un),i=n.n,s=n.clip("pass_r",4,70,{rate:l=>l<.4?1.15:1,blend:9}),r=i-1+Math.round(25/1.15),o=s.w(0,0),a=Pi([[0,...t.w(.55,-3.6)],[e,...t.w(.33,-.05)],[r,...o,Nt,"s"],[r+30,o[0],o[1]+10]]);return Gn(n,{ball:a,fade:ns,hits:[[e,"R"],[r,"R"]],caps:[[0,"Look over your shoulder"],[14,"Open up, far foot to the ball"],[e-3,"Turn with the first touch"],[r-8,"Pass through the gate"]]})}},scanpass:{name:"Receive, scan, pass",need:["pass_r"],view:"side",gate:5.5,side:"R",make(n){let e=n.made(c=>Ye.receive.f(c*.67),1.95),i=Math.round(.42/.67*1.95*un),s=n.n,r=n.clip("pass_r",4,70,{rate:c=>c<.4?1.15:1,blend:9}),o=s-1+Math.round(25/1.15),a=r.w(0,0),l=Pi([[0,...e.w(2.6,.42)],[i,...e.w(-.1,.3)],[o,...a,Nt,"s"],[o+30,a[0],a[1]+10]]);return Gn(n,{ball:l,fade:ns,hits:[[i,"R"],[o,"R"]],caps:[[0,"Scan: look over your shoulder"],[18,"Body open to the field"],[i-4,"Back foot, forward touch"],[o-8,"Play forward into the space"]]})}},runshot:{name:"Sprint, receive, finish",need:["sprint","shot_a"],view:"side",goal:9,side:"R",make(n){n.run(5,{r0:.8,r1:1,lean:8});let t=n.n,e=n.clip("shot_a",22,70,{rate:c=>c<.35?1.5-c:1.1,blend:10}),i=e.w(0,0),s=t,r=9;for(let c=t;c<n.n;c++){let h=n.feet(c),u=Math.abs(h.R.z-i[1]);if(u<r&&c>t+8&&(r=u,s=c,h.R.z>i[1]-.05))break}let o=n.strides(8,t).filter(c=>c.S==="R").pop()||n.strides(4,t).pop(),a=Sr(i,[1,2.2,17]),l=Pi([[0,o.p.x-3.4,o.p.z+1.6],[o.i,o.p.x*.7,o.p.z+.17],[s,...i,Nt,"s"]]);return Gn(n,{ball:c=>c<=s?l(c):a((c-s)/un),fade:ns,hits:[[o.i,o.S],[s,"R"]],caps:[[0,"Sprint into the channel"],[o.i-5,"Take the ball in your stride"],[s-7,"Finish low across goal"]]})}}};function zu(n,t){let{make:e,need:i,...s}=Xo[n];return br({fps:un,...s,...e(new Wo(t))})}var g1={room:{sky:"#eef4f6",ground:["#dbe6ea","#d5e2e7"],hemi:[1.9,"#ffffff","#b9cbd2"],sun:[2,"#fff8ec"],fog:[9,26],line:"#0097b2"},day:{sky:"#bfe3ef",ground:["#5faa6b","#549c60"],hemi:[1.75,"#ffffff","#7fa98a"],sun:[2.3,"#fff4dd"],fog:[14,42],line:"#ffffff"},night:{sky:"#0a1b2c",ground:["#2f7a4c","#296d43"],hemi:[1.5,"#a9cfe8","#16324a"],sun:[3,"#eaf6ff"],fog:[9,30],line:"#dff1ff"},studio:{sky:"#f9fbb4",ground:["#f9fbb4","#f4f6a6"],hemi:[2,"#ffffff","#e8eba0"],sun:[1.9,"#ffffff"],fog:[10,30],line:"#0097b2"}};function _1(){let e=document.createElement("canvas");e.width=768,e.height=384;let i=e.getContext("2d"),s=i.createImageData(768,384),r=(1+5**.5)/2,o=[],a=Math.hypot(1,r);for(let u of[-1,1])for(let d of[-r,r])o.push([0,u/a,d/a],[u/a,d/a,0],[d/a,0,u/a]);let l=[];for(let u=0;u<12;u++)for(let d=u+1;d<12;d++)for(let f=d+1;f<12;f++){let g=(_,m)=>_[0]*m[0]+_[1]*m[1]+_[2]*m[2];if(g(o[u],o[d])>.4&&g(o[d],o[f])>.4&&g(o[u],o[f])>.4){let _=[0,1,2].map(p=>o[u][p]+o[d][p]+o[f][p]),m=Math.hypot(..._);l.push(_.map(p=>p/m))}}let c=(u,d,f)=>(f=Math.max(0,Math.min(1,(f-u)/(d-u))),f*f*(3-2*f));for(let u=0;u<384;u++)for(let d=0;d<768;d++){let f=(u+.5)/384*Math.PI,g=(d+.5)/768*2*Math.PI,_=[-Math.cos(g)*Math.sin(f),Math.cos(f),Math.sin(g)*Math.sin(f)],m=-1,p=-1;for(let P of o){let S=_[0]*P[0]+_[1]*P[1]+_[2]*P[2];S>m?(p=m,m=S):S>p&&(p=S)}let x=-1,v=-1;for(let P of l){let S=_[0]*P[0]+_[1]*P[1]+_[2]*P[2];S>x?(v=x,x=S):S>v&&(v=S)}let b=c(.235,.25,m-p),R=(1-c(.004,.014,x-v))*.45,T=(u*768+d)*4,A=(1-b)*(1-R);s.data[T]=24+A*228,s.data[T+1]=30+A*223,s.data[T+2]=38+A*216,s.data[T+3]=255}i.putImageData(s,0,0);let h=new Si(e);return h.colorSpace=Pe,h.anisotropy=4,h}var qo=4.8;function x1(n,t,e){let i=document.createElement("canvas");i.width=i.height=512;let s=i.getContext("2d");if(s.fillStyle=n,s.fillRect(0,0,512,512),s.fillStyle=t,s.fillRect(0,0,512,128),s.fillRect(0,256,512,128),!e)for(let o=0;o<15e3;o++)s.fillStyle=Math.random()<.5?"rgba(255,255,255,.055)":"rgba(0,30,10,.075)",s.fillRect(Math.random()*512,Math.random()*512,1.4,3+Math.random()*5);let r=new Si(i);return r.colorSpace=Pe,r.wrapS=r.wrapT=Ts,r.repeat.set(96/qo,96/qo),r.anisotropy=8,r}function y1(n){let t=new Le,e=(a,l=.8,c)=>new je({color:a,roughness:l,...c}),i=(a,l,c,h,u,d=t)=>{let f=new Se(a,l);return f.position.set(c,h,u),f.castShadow=f.receiveShadow=!0,d.add(f),f},s=(a,l,c)=>new ii(a,l,c),r=[],o=a=>{i(s(1.9,2.2,.08),e("#e9e4da",.95),0,1.1,a),i(s(1.9,.1,.1),e("#b9b2a4",.95),0,.05,a)};for(let[a,l,c]of n||[]){if(a==="mat"&&i(s(.74,.012,2.15),e("#0b6f86",.9),0,.004,l),a==="back"&&o(l-.04),a==="front"&&(i(s(1.3,2.2,.08),e("#e9e4da",.95),0,1.1,l+.04),i(s(1.3,.1,.1),e("#b9b2a4",.95),0,.05,l+.04)),a==="bar"){i(new xe(.045,.045,1,18),e("#2b3a48"),0,.19,l).rotation.z=Math.PI/2;for(let h of[-.48,.48])i(s(.06,.22,.34),e("#e8622a"),h,.11,l)}if(a==="chair"||a==="chairside"){let h=e("#c98d55",.75),u=new Le;i(s(.44,.045,.44),h,0,.438,0,u);for(let d of[-.19,.19])for(let f of[-.19,.19])i(s(.04,.42,.04),h,d,.21,f,u);for(let d of[-.19,.19])i(s(.04,.46,.04),h,d,.69,-.2,u);i(s(.42,.2,.03),h,0,.8,-.2,u),a==="chair"?u.position.z=l:(u.position.set(0,0,l-.06),u.rotation.y=0),t.add(u)}if(a==="roll"&&(i(new xe(.05,.05,.3,20),e("#f3efe6",1),c,.055,l).rotation.z=Math.PI/2),a==="towel"&&i(s(.2,.01,.44),e("#f3efe6",1),c,.006,l),a==="box"&&i(s(c[0],c[1],c[2]),e(c[3]||"#c98d55",.8),0,c[1]/2,l),a==="slope"){let h=i(s(.34,.03,.42),e("#c98d55",.8),-.05,.075,l);h.rotation.x=25*Math.PI/180}if(a==="table"){i(s(.9,.04,.6),e("#c98d55",.8),0,c,l);for(let h of[-.4,.4])for(let u of[-.25,.25])i(s(.05,c,.05),e("#a8713f",.8),h,c/2,l+u)}if(a==="post"&&i(s(.1,2.2,.16),e("#e9e4da",.95),l,1.1,c),a==="highbar"){let h=e("#2b3a48",.5);i(new xe(.02,.02,1.3,14),h,0,l,0).rotation.z=Math.PI/2;for(let u of[-.65,.65])i(new xe(.03,.03,l,14),h,u,l/2,0)}if(a==="ball"&&i(new wi(c,28,20),e("#e8622a",.6),...l),a==="football"){let h=i(new wi(.045,24,18),e("#e8622a",.6),0,.045,0);r.push(u=>{let d=u.bones[17].position,f=u.bones[18].position;h.position.set((d.x+f.x)/2,.045,d.z*.5+f.z*.5)})}if(a==="db")for(let h of l){let u=h==="L"?7:14,d=new Le,f=e("#20303d",.6),g=i(new xe(.014,.014,.15,12),e("#aab4bd",.35),0,0,0,d);g.rotation.x=Math.PI/2;for(let _ of[-.08,.08]){let m=i(new xe(.045,.045,.05,24),f,0,0,_,d);m.rotation.x=Math.PI/2}t.add(d),r.push(_=>{let m=_.bones[u];d.position.set((h==="L"?1:-1)*.085,-.03,0).applyQuaternion(m.quaternion).add(m.position),d.quaternion.copy(m.quaternion)})}if(a==="kb"){let h=new Le,u=e("#20303d",.55);i(new wi(.1,26,20),u,0,-.15,0,h);let d=i(new Io(.055,.014,12,26),u,0,-.05,0,h);d.rotation.y=Math.PI/2,t.add(h),r.push(f=>{let g=f.bones[l==="R"?14:7],_=l==="B"?f.bones[14]:g,m=new I(.08,0,0).applyQuaternion(f.bones[7].quaternion),p=new I(-.08,0,0).applyQuaternion(f.bones[14].quaternion);l==="R"?h.position.copy(g.position).add(p):h.position.copy(g.position).add(m).add(_.position).add(p).multiplyScalar(.5),h.position.y=Math.max(.25,h.position.y)})}if(a==="line"){let[h,u,d="#e8622a",f=.011,g=0]=l,_=i(new xe(1,1,1,12),e(d,.65),0,0,0),m=new I(0,1,0),p=(x,v)=>typeof v=="number"?x.bones[v].position.clone():Array.isArray(v)?new I(v[1],v[2],v[3]).applyQuaternion(x.bones[v[0]].quaternion).add(x.bones[v[0]].position):new I(...v.split(",").map(Number));r.push(x=>{let v=p(x,h),b=p(x,u),R=b.clone().sub(v),T=R.length()||.001;R.multiplyScalar(1/T),_.position.copy(v).addScaledVector(R,T/2),_.quaternion.setFromUnitVectors(m,R),_.scale.set(f,T+g*2,f)})}if(a==="anchor"){let h=e("#2b3a48",.6);i(new xe(.025,.025,l[1]+.15,16),h,l[0],(l[1]+.15)/2,l[2]),i(new xe(.14,.16,.04,24),h,l[0],.02,l[2])}if(a==="trap"){let h=new Le,u=e("#aab4bd",.35,{metalness:.6}),d=e("#20303d",.7),f=(g,_,m,p)=>{i(new xe(.016,.016,m,12),u,g,0,_,h).rotation.set(Math.PI/2,0,p||0)};for(let g of[-.34,.34]){let _=i(new xe(.018,.018,.62,12),u,g,0,0,h);_.rotation.x=Math.PI/2;let m=i(new xe(.02,.02,.16,12),d,g,0,0,h);m.rotation.x=Math.PI/2}for(let g of[-.31,.31]){let _=i(new xe(.018,.018,.68,12),u,0,0,g,h);_.rotation.z=Math.PI/2}for(let g of[-1,1]){let _=i(new xe(.018,.018,.3,12),u,g*.49,0,0,h);_.rotation.z=Math.PI/2;let m=i(new xe(.15,.15,.05,32),d,g*.52,0,0,h);m.rotation.z=Math.PI/2}t.add(h),r.push(g=>{let _=g.bones[7].position,m=g.bones[14].position;h.position.set((_.x+m.x)/2,(_.y+m.y)/2-.06,(_.z+m.z)/2)})}if(a==="band"){i(new xe(.03,.03,.5,16),e("#2b3a48"),l,.25,0),i(new xe(.14,.16,.04,24),e("#2b3a48"),l,.02,0);let h=i(new xe(1,1,1,10),e("#e8622a",.6),0,0,0),u=new I(l,.14,0),d=new I,f=new I(0,1,0);r.push(g=>{let _=g.bones[10].position;d.copy(u).sub(_);let m=d.length();h.position.copy(_).addScaledVector(d,.5),h.quaternion.setFromUnitVectors(f,d.normalize()),h.scale.set(.011,m,.011)})}}return t.tick=a=>r.forEach(l=>l(a)),t}var Yo=class{constructor(t,{onCaption:e,load:i,dpr:s=2}={}){this.load=i||(c=>fetch("m/"+c+".json").then(h=>h.json())),this.el=t,this.onCaption=e,this.speed=1,this.playing=!0,this.time=0,this.cache={},this.view=null;let r=this.r=new _o({antialias:!0});r.setPixelRatio(Math.min(s,devicePixelRatio||1)),r.shadowMap.enabled=!0,r.shadowMap.type=nc,r.toneMapping=ic,r.toneMappingExposure=1.12,t.prepend(r.domElement);let o=this.s=new yo;this.hemi=new Do,this.sun=new lr,this.rim=new lr("#bfe9ff",.9);let a=this.sun;a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.normalBias=.025,a.shadow.radius=4,Object.assign(a.shadow.camera,{left:-2.6,right:2.6,top:2.8,bottom:-2.6,near:.5,far:14}),o.add(this.hemi,a,a.target,this.rim,this.rim.target),this.ground=new Se(new Ps(96,96),new je({roughness:1})),this.ground.rotation.x=-Math.PI/2,this.ground.receiveShadow=!0,o.add(this.ground),this.world=new Le,o.add(this.world),this.pl=new Oo,this.world.add(this.pl.root),this.ball=new Se(new wi(.11,40,26),new je({map:_1(),roughness:.45})),this.ball.castShadow=!0,this.world.add(this.ball),this.ring=new Se(new Co(.9,1,48),new Cs({color:"#ff7a1a",transparent:!0,depthTest:!1,side:$e})),o.add(this.ring),this.trail=new or(new Ee,new Ls({vertexColors:!0,transparent:!0})),this.trail.frustumCulled=!1,o.add(this.trail),this.trailOn=!0,this.goal=this.makeGoal(),this.wall=this.makeWall(),this.cones=this.makeCones(),this.dummy=this.makeDummy(),this.world.add(this.dummy,this.goal,this.wall,this.cones),this.cam=new We(30,1,.05,90),this.orb={a:0,e:.2,d:5},this.to={...this.orb},this.tgt=new I(0,.85,0),this.look("day"),this.drag(),new ResizeObserver(()=>this.size()).observe(t),this.size(),this.last=0,this.loopN=0;let l=c=>{if(requestAnimationFrame(l),document.hidden||this.off||!this.el.isConnected){this.last=c;return}let h=Math.min(.05,(c-this.last)/1e3);this.last=c;let u=this.link;if(u){this.playing=!!u.running,this.speed=u.speed||1;let d=!!u.mirror!=!!this.flip;d!==!!this.mir&&this.mirror(d)}this.playing&&(this.time+=h*this.speed),this.draw(h)};requestAnimationFrame(l)}size(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.r.setSize(t,e),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}look(t){let e=g1[t],i=this.s;this.lookName=t,i.background=new Ht(e.sky),i.fog=new xo(e.sky,...e.fog),this.hemi.intensity=e.hemi[0],this.hemi.color.set(e.hemi[1]),this.hemi.groundColor.set(e.hemi[2]),this.sun.intensity=e.sun[0],this.sun.color.set(e.sun[1]),this.ground.material.map?.dispose(),this.ground.material.map=x1(...e.ground,t==="studio"||t==="room"),this.ground.material.needsUpdate=!0}makeGoal(){let t=new Le,e=new je({color:"#fff",roughness:.5}),i=(o,a,l=.05)=>{let c=new I(...o),h=new I(...a),u=new Se(new xe(l,l,c.distanceTo(h),12),e);u.position.copy(c).add(h).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new I(0,1,0),h.clone().sub(c).normalize()),t.add(u)};i([-2.5,0,0],[-2.5,2,0]),i([2.5,0,0],[2.5,2,0]),i([-2.5,2,0],[2.5,2,0]),i([-2.5,0,1.2],[2.5,0,1.2],.03);let s=[];for(let o=0;o<=25;o++){let a=-2.5+o*.2;s.push(a,2,0,a,0,1.2)}for(let o=0;o<=11;o++){let a=o/11;s.push(-2.5,2-2*a,1.2*a,2.5,2-2*a,1.2*a)}for(let o of[-2.5,2.5])for(let a=1;a<=9;a++){let l=a/10;s.push(o,2-2*l,0,o,2-2*l,1.2*l)}let r=new or(new Ee().setAttribute("position",new Kt(s,3)),new Ls({color:"#fff",transparent:!0,opacity:.6}));return t.add(r),t}makeDummy(){let t=new Le,e=new je({color:"#e8622a",roughness:.7}),i=new je({color:"#2b3a48",roughness:.8}),s=(r,o,a,l=1,c=1)=>{let h=new Se(r,o);h.position.y=a,h.scale.set(l,1,c),h.castShadow=!0,t.add(h)};return s(new xe(.2,.23,.05,24),i,.025),s(new xe(.03,.03,.7,12),i,.38),s(new Ao(.19,.5,6,20),e,1.08,1.05,.5),s(new wi(.115,20,16),e,1.62),t}makeCones(){let t=new Le,e=new je({color:"#ff6a13",roughness:.6});for(let i of[-.6,.6]){let s=new Se(new Ro(.1,.26,20),e),r=new Se(new ii(.24,.02,.24),e);s.position.set(i,.14,0),r.position.set(i,.01,0),s.castShadow=!0,t.add(s,r)}return t}makeWall(){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d");e.fillStyle="#e9e2d6",e.fillRect(0,0,256,128);for(let r=0;r<8;r++)for(let o=-1;o<5;o++)e.fillStyle=["#c98a5e","#c28256","#cf9267"][(o*3+r*5+9)%3],e.fillRect(o*64+r%2*32+2,r*16+2,60,12);let i=new Si(t);i.colorSpace=Pe;let s=new Se(new ii(3,1.1,.18),new je({map:i,roughness:.9}));return s.position.y=.55,s.castShadow=s.receiveShadow=!0,s}async get(t){if(this.cache[t])return this.cache[t];if(Ye[t])return this.cache[t]=Du(Ye[t]);if(Xo[t]){let s={};return await Promise.all(Xo[t].need.map(async r=>s[r]=await this.load(r))),this.cache[t]=zu(t,s)}let e=Nu[t],i={...await this.load(e?e[0]:t),...e?e[1]:{}};return this.cache[t]=Fu(i,t)}async set(t){this.ask=t;let e=await this.get(t);this.ask===t&&(this.sk=e,this.key=t,this.time=0,this.loopN=0,this.goal.visible=!!(e.goal||e.gk),this.goal.position.z=e.gk?-1.1:e.goal||0,this.goal.position.x=e.goalX||0,this.dummy.visible=!!e.dummy,e.dummy&&this.dummy.position.set(e.dummy[0],0,e.dummy[1]),this.goal.scale.z=e.gk?-1:1,this.cones.visible=!!e.gate,e.gate&&(this.cones.position.z=e.gate),this.wall.visible=!!e.wall,this.props&&(this.world.remove(this.props),this.props.traverse(i=>{i.geometry?.dispose(),i.material?.dispose()})),this.props=y1(e.props),this.world.add(this.props),this.ring.visible=!1,e.wall&&(this.wall.position.z=e.wall+.09),this.pts=[],this.camTo(e.view,!0),this.cap=null)}camTo(t,e){this.view=t;let i={side:[-1.42,.16,5],front:[-.32,.24,4.7],feet:[-.4,.62,2.15],back:[this.sk?.behind||2.85,.24,4.9],top:[-.02,1.36,5]}[t];[this.to.a,this.to.e,this.to.d]=i;let s=this.sk;s?.d&&(this.to.d*=s.d/5),s&&t===s.view&&(s.e&&(this.to.e=s.e),s.a&&(this.to.a=s.a)),e&&Object.assign(this.orb,this.to)}mirror(t){this.mir=t,this.world.scale.x=t?-1:1;let e=this.pl.root.children.at(-1).material.map;e.wrapS=Ts,e.repeat.x=t?-1:1,e.needsUpdate=!0}drag(){let t=this.r.domElement;t.style.touchAction="pan-y";let e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY],t.setPointerCapture(i.pointerId)}),t.addEventListener("pointermove",i=>{e&&(this.to.a-=(i.clientX-e[0])*.009,i.pointerType==="mouse"&&(this.to.e=Math.max(.03,Math.min(1.4,this.to.e+(i.clientY-e[1])*.006))),e=[i.clientX,i.clientY])});for(let i of["pointerup","pointercancel"])t.addEventListener(i,()=>e=null)}draw(t){let e=this.sk;if(!e)return;let i=e.adv||e.f?0:.7,s=e.cyc+i,r=Math.floor(this.time/s),o=Math.min(1,(this.time-r*s)/e.cyc);r!==this.loopN&&(this.loopN=r,e.adv||(this.pts=[]));let a=o*e.n,l=Math.min(e.n-1,Math.floor(a)),c=a-l,h=e.frames[l],u=e.frames[l+1],d=(e.adv||0)*r,f=h.pel.clone().lerp(u.pel,c),g=h.q.map((C,B)=>C.clone().slerp(u.q[B],c));f.z+=d,this.pl.set(f,g),this.props?.tick(this.pl),this.ball.visible=!!h.ball;let _=null;if(h.ball){if(_=this.ball.position.copy(h.ball).lerp(u.ball,c),_.z+=d,this.ball.quaternion.copy(h.bq).slerp(u.bq,c),e.goal&&_.z>e.goal+.75){let B=_.z-e.goal-.75;_.z=e.goal+.75-Math.min(.5,B*.06),_.y=Math.max(.11,_.y-B*B*.02)}let C=h.fade+(u.fade-h.fade)*c;this.ball.scale.setScalar(Math.max(.001,C))}let m=this.mir?-1:1,p=e.adv?0:f.x*(e.f?.5:.85),x=this.view==="feet",v=e.goal?.45:e.wall?.6:e.gate>1?.5:0;this.want??=new I,this.want.set((e.adv?0:p)*m,x?.24:.86,f.z*(e.adv||!e.f?1:.5)+(x?.16:.12)+v),e.look&&!x&&this.want.set(e.look[0]*m,e.look[1],e.look[2]),r===0&&this.time<.05||Math.abs(this.want.z-this.tgt.z)>1.5?this.tgt.copy(this.want):this.tgt.lerp(this.want,1-Math.exp(-t*9));for(let C of["a","e","d"])this.orb[C]+=(this.to[C]-this.orb[C])*(1-Math.exp(-t*7));let{a:b,e:R}=this.orb,T=this.orb.d*(this.cam.aspect<1?1/Math.max(.62,this.cam.aspect):1);this.cam.position.set(this.tgt.x+Math.sin(b)*Math.cos(R)*T,Math.max(.08,this.tgt.y+Math.sin(R)*T),this.tgt.z+Math.cos(b)*Math.cos(R)*T),this.cam.lookAt(this.tgt),this.sun.position.set(this.tgt.x+2.4,5.6,this.tgt.z+2.6),this.sun.target.position.set(this.tgt.x,0,this.tgt.z),this.rim.position.set(this.tgt.x-3,3,this.tgt.z-4),this.rim.target.position.copy(this.tgt),this.ground.position.z=Math.round(this.tgt.z/qo)*qo;let A=this.ring;if(A.visible=!1,_)for(let[C,B]of e.hits||[]){let O=(o-C)*e.cyc;if(O<0&&e.f&&!e.adv&&(O+=e.cyc),O>=0&&O<.3){let V=O/.3;if(A.visible=!0,A.position.copy(_),A.position.x*=m,A.scale.setScalar(.13+V*.2),A.material.opacity=(1-V)*.95,A.quaternion.copy(this.cam.quaternion),e.goal&&e.hit!=null)A.position.set(0,.14,0);else if(!e.f){let J=e.frames[Math.round(C*e.n)].ball;J&&(A.position.copy(J),A.position.z+=d,A.position.x*=m)}}}let P=this.trail;if(P.visible=this.trailOn&&!e.solver,P.visible&&this.playing){let C=e.side||(e.goal||e.wall||this.key==="thigh"?"R":null),B=this.pl.bones,O=B[18].position,V=B[11].position,J=C?C==="L"?V:O:O.y>V.y?O:V;(this.pts??=[]).push([J.x*m,J.y,J.z,J===O?1:0]),this.pts.length>26&&this.pts.shift();let q=[],nt=[],W=this.pts.length;for(let ot=1;ot<W;ot++){let ut=this.pts[ot-1],vt=this.pts[ot];if(ut[3]!==vt[3]||Math.hypot(ut[0]-vt[0],ut[1]-vt[1],ut[2]-vt[2])>.35)continue;q.push(...ut.slice(0,3),...vt.slice(0,3));let Gt=(ot-1)/W,ae=ot/W;nt.push(1,.48,.1,Gt*.9,1,.48,.1,ae*.9)}P.geometry.dispose(),P.geometry=new Ee,P.geometry.setAttribute("position",new Kt(q,3)),P.geometry.setAttribute("color",new Kt(nt,4))}let S=(e.caps||[]).filter(C=>o>=C[0]).pop(),M=S?typeof S[1]=="number"?this.steps?.[S[1]]||"":S[1]:"";M!==this.cap&&(this.cap=M,this.onCaption?.(M)),this.r.render(this.s,this.cam)}};var Hu={cel_a:{fps:30,hits:[],view:"front",w:79},cel_b:{fps:30,hits:[],view:"front",w:79},cel_c:{fps:30,hits:[],view:"front",w:79},def_a:{fps:30,hits:[],view:"front",w:79},def_b:{fps:30,hits:[],view:"front",w:79},gk_high:{fps:30,hits:[[.5063,"H"]],view:"front",gk:1,w:82},gk_low:{fps:30,hits:[[.5833,"H"]],view:"front",gk:1,w:82},jog:{fps:30,adv:2.2303,loop:1,view:"side",w:79},jug_a:{fps:30,hits:[[.073,"R"],[.2022,"R"],[.3371,"R"],[.441,"R"],[.5562,"L"],[.6938,"L"],[.8118,"L"],[.9382,"L"]],view:"side",foot:1,w:82},jug_b:{fps:30,hits:[[.1057,"L"],[.2846,"L"],[.4512,"L"],[.5976,"R"],[.748,"R"],[.9106,"R"]],view:"side",foot:1,w:82},jug_c:{fps:30,hits:[[.0867,"L"],[.2433,"L"],[.4,"L"],[.5067,"R"],[.6467,"R"],[.7667,"R"],[.9233,"R"]],view:"side",foot:1,w:82},pass_r:{fps:30,hits:[[.3537,"R"]],side:"R",view:"side",gate:5,w:82},pen_a:{fps:30,hits:[[.5047,"R"]],side:"R",view:"back",goal:11,w:82},pen_b:{fps:30,hits:[[.5,"R"]],side:"R",view:"back",goal:11,w:82},shot_a:{fps:30,hit:40,view:"side",goal:9,dir:[.9,4.2,17],w:79},shot_b:{fps:30,hit:42,view:"side",goal:9,dir:[-1,4.8,18],w:79},shot_c:{fps:30,hit:44,view:"side",goal:9,dir:[.6,2.2,17],w:79},shot_d:{fps:30,hits:[[.4828,"L"]],side:"L",view:"side",goal:9,w:82},sprint:{fps:30,adv:2.5516,loop:1,view:"side",w:79},step_r:{fps:30,hits:[[.1585,"R"],[.5671,"R"],[.872,"R"]],view:"front",w:82},stop:{fps:30,view:"side",w:79},throw:{fps:30,hits:[[.4762,"H"]],view:"side",w:82},turn:{fps:30,view:"front",w:79}};var Vu=["position","normal","color","skinIndex","skinWeight","uv"];if(typeof document>"u")onmessage=n=>{let t=Mu(n.data),e=[...t,t.number],i=[],s=e.map(r=>{let o={index:new Uint32Array(r.index.array)};i.push(o.index.buffer);for(let a of Vu)if(r.attributes[a]){let l=r.attributes[a];o[a]=[l.array,l.itemSize],i.push(l.array.buffer)}return o});postMessage(s,i)};else{let n=document.currentScript.src,t=n.replace(/[^/]*$/,""),e=()=>new Promise((r,o)=>{let a=new Worker(n),l=setTimeout(()=>o(new Error("slow")),6e4);a.onerror=o,a.onmessage=c=>{clearTimeout(l),a.terminate();let h=c.data.map(u=>{let d=new Ee;for(let f of Vu)u[f]&&d.setAttribute(f,new Ae(u[f][0],u[f][1]));return d.setIndex(new Ae(u.index,1)),d});bu("ikjon",h.slice(0,-1),h.at(-1)),r()},a.postMessage("ikjon")}),i=async r=>{let o=await fetch(t+"m/"+r+".bin");if(!o.ok)throw new Error(r);let a=new Int16Array(await o.arrayBuffer()),l=Hu[r],c=[],h=l.w>79?[]:void 0;for(let u=0;u<a.length;u+=l.w){let d=new Array(79);for(let f=0;f<79;f++)d[f]=a[u+f]/(f<3?1e3:32767);c.push(d),h&&h.push([a[u+79]/1e3,a[u+80]/1e3,a[u+81]/1e3])}return{...l,f:c,b:h}},s;window.IK3D={start:(r,o,a)=>s||=(async()=>{await e();let l=document.createElement("div");l.className="s3c",l.style.cssText="width:320px;height:240px";let c=new Yo(l,{onCaption:r,load:i,dpr:1.75});return a&&c.look(a),c.r.domElement.addEventListener("webglcontextlost",()=>o&&o()),c})()}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
