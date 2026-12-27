(()=>{var rp=Object.defineProperty;var op=(n,t)=>{for(var e in t)rp(n,e,{get:t[e],enumerable:!0})};var Du=0,gl=1,Lu=2;var yl=1,ta=2,Fn=3,qn=0,Fe=1,pn=2,Kn=0,Vi=1,Lr=2,xl=3,_l=4,Uu=5,gi=100,Nu=101,Fu=102,Ou=103,Bu=104,ku=200,zu=201,Vu=202,Gu=203,Co=204,Ro=205,Hu=206,Wu=207,Xu=208,$u=209,qu=210,Yu=211,Zu=212,Ju=213,Ku=214,ea=0,na=1,ia=2,Gi=3,sa=4,ra=5,oa=6,aa=7,ca=0,ju=1,Qu=2,jn=0,td=1,ed=2,nd=3,la=4,id=5,sd=6,rd=7;var vl=300,Yi=301,Zi=302,ha=303,ua=304,Ur=306,Io=1e3,mi=1001,Po=1002,je=1003,od=1004;var Nr=1005;var wn=1006,da=1007;var Mi=1008;var En=1009,bl=1010,Ml=1011,Ns=1012,fa=1013,Si=1014,An=1015,Fs=1016,pa=1017,ma=1018,Os=1020,Sl=35902,wl=35899,Tl=1021,El=1022,mn=1023,As=1026,Bs=1027,ga=1028,ya=1029,Al=1030,xa=1031;var _a=1033,Fr=33776,Or=33777,Br=33778,kr=33779,va=35840,ba=35841,Ma=35842,Sa=35843,wa=36196,Ta=37492,Ea=37496,Aa=37808,Ca=37809,Ra=37810,Ia=37811,Pa=37812,Da=37813,La=37814,Ua=37815,Na=37816,Fa=37817,Oa=37818,Ba=37819,ka=37820,za=37821,Va=36492,Ga=36494,Ha=36495,Wa=36283,Xa=36284,$a=36285,qa=36286;var dr=2300,Do=2301,Ao=2302,al=2400,cl=2401,ll=2402;var ad=3200,cd=3201;var Ya=0,ld=1,Qn="",$e="srgb",Hi="srgb-linear",fr="linear",se="srgb";var zi=7680;var hl=519,hd=512,ud=513,dd=514,Cl=515,fd=516,pd=517,md=518,gd=519,ul=35044;var Rl="300 es",Sn=2e3,pr=2001;var Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,Lo=180/Math.PI;function zr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function Yt(n,t,e){return Math.max(t,Math.min(e,n))}function ap(n,t){return(n%t+t)%t}function Oc(n,t,e){return(1-e)*n+e*t}function sr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ke(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Gt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=y;return}if(u!==y||c!==d||l!==p||h!==m){let g=1-a,f=c*d+l*p+h*m+u*y,w=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let C=Math.sqrt(T),A=Math.atan2(C,f*w);g=Math.sin(g*A)/C,a=Math.sin(a*A)/C}let v=a*w;if(c=c*g+d*v,l=l*g+p*v,h=h*g+m*v,u=u*g+y*v,g===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*p-l*d,t[e+1]=c*m+h*d+l*u-a*p,t[e+2]=l*m+h*p+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bc.copy(this).projectOnVector(t),this.sub(Bc)}reflect(t){return this.sub(Bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new P,cu=new Qe,zt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],y=s[0],g=s[3],f=s[6],w=s[1],T=s[4],v=s[7],C=s[2],A=s[5],I=s[8];return r[0]=o*y+a*w+c*C,r[3]=o*g+a*T+c*A,r[6]=o*f+a*v+c*I,r[1]=l*y+h*w+u*C,r[4]=l*g+h*T+u*A,r[7]=l*f+h*v+u*I,r[2]=d*y+p*w+m*C,r[5]=d*g+p*T+m*A,r[8]=d*f+p*v+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*l-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kc.makeScale(t,e)),this}rotate(t){return this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new zt;function Il(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yd(){let n=mr("canvas");return n.style.display="block",n}var lu={};function Cs(n){n in lu||(lu[n]=!0,console.warn(n))}function xd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var hu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let n={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hi]:{primaries:t,whitePoint:i,transfer:fr,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:se,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var Jt=cp();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fs,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fs===void 0&&(fs=mr("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($n(e[i]/255)*255):e[i]=$n(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lp=0,Rs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hp=0,Vc=new P,qe=class n extends Yn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mi,s=mi,r=wn,o=Mi,a=mn,c=En,l=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=zr(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Io:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Io:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=vl;qe.DEFAULT_ANISOTROPY=1;var ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],y=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,v=(p+1)/2,C=(f+1)/2,A=(h+d)/4,I=(u+y)/4,L=(m+g)/4;return T>v&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=A/i,r=I/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=L/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=I/r,s=L/r),this.set(i,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-y)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends Yn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new qe(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends No{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gr=class extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),co.subVectors(this.max,rr),ps.subVectors(t.a,rr),ms.subVectors(t.b,rr),gs.subVectors(t.c,rr),ci.subVectors(ms,ps),li.subVectors(gs,ms),Fi.subVectors(ps,gs);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Fi.z,Fi.y,ci.z,0,-ci.x,li.z,0,-li.x,Fi.z,0,-Fi.x,-ci.y,ci.x,0,-li.y,li.x,0,-Fi.y,Fi.x,0];return!Gc(e,ps,ms,gs,co)||(e=[1,0,0,0,1,0,0,0,1],!Gc(e,ps,ms,gs,co))?!1:(lo.crossVectors(ci,li),e=[lo.x,lo.y,lo.z],Gc(e,ps,ms,gs,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new P,new P,new P,new P,new P,new P,new P,new P],vn=new P,ao=new Un,ps=new P,ms=new P,gs=new P,ci=new P,li=new P,Fi=new P,rr=new P,co=new P,lo=new P,Oi=new P;function Gc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Oi.fromArray(n,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),h=i.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var up=new Un,or=new P,Hc=new P,yi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):up.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Hc)),this.expandByPoint(or.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gn=new P,Wc=new P,ho=new P,hi=new P,Xc=new P,uo=new P,$c=new P,yr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wc.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),a=hi.dot(this.direction),c=-hi.dot(ho),l=hi.lengthSq(),h=Math.abs(1-o*o),u,d,p,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wc).addScaledVector(ho,d),p}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,i,s,r){Xc.subVectors(e,t),uo.subVectors(i,t),$c.crossVectors(Xc,uo);let o=this.direction.dot($c),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);let c=a*this.direction.dot(uo.crossVectors(hi,uo));if(c<0)return null;let l=a*this.direction.dot(Xc.cross(hi));if(l<0||c+l>o)return null;let h=-a*hi.dot($c);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,p,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,p,m,y,g)}set(t,e,i,s,r,o,a,c,l,h,u,d,p,m,y,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+m*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,m=l*h,y=l*u;e[0]=d+y*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,m=l*h,y=l*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=m*l-p,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=y-d*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*c,p=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,fp)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ui.crossVectors(i,sn),ui.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ui.crossVectors(i,sn)),ui.normalize(),fo.crossVectors(sn,ui),s[0]=ui.x,s[4]=fo.x,s[8]=sn.x,s[1]=ui.y,s[5]=fo.y,s[9]=sn.y,s[2]=ui.z,s[6]=fo.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],y=i[6],g=i[10],f=i[14],w=i[3],T=i[7],v=i[11],C=i[15],A=s[0],I=s[4],L=s[8],S=s[12],b=s[1],D=s[5],O=s[9],V=s[13],W=s[2],Y=s[6],X=s[10],it=s[14],G=s[3],at=s[7],ut=s[11],Et=s[15];return r[0]=o*A+a*b+c*W+l*G,r[4]=o*I+a*D+c*Y+l*at,r[8]=o*L+a*O+c*X+l*ut,r[12]=o*S+a*V+c*it+l*Et,r[1]=h*A+u*b+d*W+p*G,r[5]=h*I+u*D+d*Y+p*at,r[9]=h*L+u*O+d*X+p*ut,r[13]=h*S+u*V+d*it+p*Et,r[2]=m*A+y*b+g*W+f*G,r[6]=m*I+y*D+g*Y+f*at,r[10]=m*L+y*O+g*X+f*ut,r[14]=m*S+y*V+g*it+f*Et,r[3]=w*A+T*b+v*W+C*G,r[7]=w*I+T*D+v*Y+C*at,r[11]=w*L+T*O+v*X+C*ut,r[15]=w*S+T*V+v*it+C*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],y=t[7],g=t[11],f=t[15];return m*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*p-i*c*p)+y*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+g*(+e*l*u-e*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],y=t[13],g=t[14],f=t[15],w=u*g*l-y*d*l+y*c*p-a*g*p-u*c*f+a*d*f,T=m*d*l-h*g*l-m*c*p+o*g*p+h*c*f-o*d*f,v=h*y*l-m*u*l+m*a*p-o*y*p-h*a*f+o*u*f,C=m*u*c-h*y*c-m*a*d+o*y*d+h*a*g-o*u*g,A=e*w+i*T+s*v+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=w*I,t[1]=(y*d*r-u*g*r-y*s*p+i*g*p+u*s*f-i*d*f)*I,t[2]=(a*g*r-y*c*r+y*s*l-i*g*l-a*s*f+i*c*f)*I,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*p-i*c*p)*I,t[4]=T*I,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*I,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*f-e*c*f)*I,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*I,t[8]=v*I,t[9]=(m*u*r-h*y*r-m*i*p+e*y*p+h*i*f-e*u*f)*I,t[10]=(o*y*r-m*a*r+m*i*l-e*y*l-o*i*f+e*a*f)*I,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*p-e*a*p)*I,t[12]=C*I,t[13]=(h*y*s-m*u*s+m*i*d-e*y*d-h*i*g+e*u*g)*I,t[14]=(m*a*s-o*y*s-m*i*c+e*y*c+o*i*g-e*a*g)*I,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,m=r*u,y=o*h,g=o*u,f=a*u,w=c*l,T=c*h,v=c*u,C=i.x,A=i.y,I=i.z;return s[0]=(1-(y+f))*C,s[1]=(p+v)*C,s[2]=(m-T)*C,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(d+f))*A,s[6]=(g+w)*A,s[7]=0,s[8]=(m+T)*I,s[9]=(g-w)*I,s[10]=(1-(d+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let l=1/r,h=1/o,u=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Sn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,y;if(c)m=r/(o-r),y=o*r/(o-r);else if(a===Sn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===pr)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Sn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,y;if(c)m=1/(o-r),y=o/(o-r);else if(a===Sn)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===pr)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ys=new P,bn=new Qt,dp=new P(0,0,0),fp=new P(1,1,1),ui=new P,fo=new P,sn=new P,du=new Qt,fu=new Qe,He=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,pu=new P,xs=new Qe,Hn=new Qt,po=new P,ar=new P,mp=new P,gp=new Qe,mu=new P(1,0,0),gu=new P(0,1,0),yu=new P(0,0,1),xu={type:"added"},yp={type:"removed"},_s={type:"childadded",child:null},qc={type:"childremoved",child:null},Le=class n extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new He,i=new Qe,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new zt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(ar,po,this.up):Hn.lookAt(po,ar,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(Hn),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xu),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xu),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Le.DEFAULT_UP=new P(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new P,Wn=new P,Yc=new P,Xn=new P,vs=new P,bs=new P,_u=new P,Zc=new P,Jc=new P,Kc=new P,jc=new ie,Qc=new ie,tl=new ie,pi=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mn.subVectors(s,e),Wn.subVectors(i,e),Yc.subVectors(t,e);let o=Mn.dot(Mn),a=Mn.dot(Wn),c=Mn.dot(Yc),l=Wn.dot(Wn),h=Wn.dot(Yc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return jc.setScalar(0),Qc.setScalar(0),tl.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,i),tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(tl,r.z),o}static isFrontFacing(t,e,i,s){return Mn.subVectors(i,e),Wn.subVectors(t,e),Mn.cross(Wn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Mn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,i),bs.subVectors(r,i),Zc.subVectors(t,i);let c=vs.dot(Zc),l=bs.dot(Zc);if(c<=0&&l<=0)return e.copy(i);Jc.subVectors(t,s);let h=vs.dot(Jc),u=bs.dot(Jc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(vs,o);Kc.subVectors(t,r);let p=vs.dot(Kc),m=bs.dot(Kc);if(m>=0&&p<=m)return e.copy(r);let y=p*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(bs,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return _u.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(_u,a);let f=1/(g+y+d);return o=y*f,a=d*f,e.copy(i).addScaledVector(vs,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},mo={h:0,s:0,l:0};function el(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Jt.workingColorSpace){if(t=ap(t,1),e=Yt(e,0,1),i=Yt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=el(o,r,t+1/3),this.g=el(o,r,t),this.b=el(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=_d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Jt.workingToColorSpace(Ve.copy(this),t),Math.round(Yt(Ve.r*255,0,255))*65536+Math.round(Yt(Ve.g*255,0,255))*256+Math.round(Yt(Ve.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=$e){Jt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(mo);let i=Oc(di.h,mo.h,e),s=Oc(di.s,mo.s,e),r=Oc(di.l,mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Ot;Ot.NAMES=_d;var xp=0,Zn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Vi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Ro,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Co&&(i.blendSrc=this.blendSrc),this.blendDst!==Ro&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Nn=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new P,go=new Gt,_p=0,De=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ul,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=sr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ke(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ul&&(t.usage=this.usage),t}};var xr=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _r=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},vp=0,dn=new Qt,nl=new Le,Ms=new P,rn=new Un,cr=new Un,Pe=new P,on=class n extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Il(t)?_r:xr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,i){return dn.makeTranslation(t,e,i),this.applyMatrix4(dn),this}scale(t,e,i){return dn.makeScale(t,e,i),this.applyMatrix4(dn),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(rn.min,cr.min),rn.expandByPoint(Pe),Pe.addVectors(rn.max,cr.max),rn.expandByPoint(Pe)):(rn.expandByPoint(cr.min),rn.expandByPoint(cr.max))}rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pe.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(t,l),Pe.add(Ms)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new P,c[L]=new P;let l=new P,h=new P,u=new P,d=new Gt,p=new Gt,m=new Gt,y=new P,g=new P;function f(L,S,b){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let D=1/(p.x*m.y-m.x*p.y);isFinite(D)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(D),a[L].add(y),a[S].add(y),a[b].add(y),c[L].add(g),c[S].add(g),c[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){let b=w[L],D=b.start,O=b.count;for(let V=D,W=D+O;V<W;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let T=new P,v=new P,C=new P,A=new P;function I(L){C.fromBufferAttribute(s,L),A.copy(C);let S=a[L];T.copy(S),T.sub(C.multiplyScalar(C.dot(S))).normalize(),v.crossVectors(A,S);let D=v.dot(c[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,D)}for(let L=0,S=w.length;L<S;++L){let b=w[L],D=b.start,O=b.count;for(let V=D,W=D+O;V<W;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*h;for(let f=0;f<h;f++)d[m++]=l[p++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new Qt,Bi=new yr,yo=new yi,bu=new P,xo=new P,_o=new P,vo=new P,il=new P,bo=new P,Mu=new P,Mo=new P,oe=class extends Le{constructor(t=new on,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(il.fromBufferAttribute(u,t),o?bo.addScaledVector(il,h):bo.addScaledVector(il.sub(e),h))}e.add(bo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(yo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(yo,bu)===null||Bi.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(vu.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(vu),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],f=o[g.materialIndex],w=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=w,C=T;v<C;v+=3){let A=a.getX(v),I=a.getX(v+1),L=a.getX(v+2);s=So(this,f,t,i,l,h,u,A,I,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,f=y;g<f;g+=3){let w=a.getX(g),T=a.getX(g+1),v=a.getX(g+2);s=So(this,o,t,i,l,h,u,w,T,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],f=o[g.materialIndex],w=Math.max(g.start,p.start),T=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=w,C=T;v<C;v+=3){let A=v,I=v+1,L=v+2;s=So(this,f,t,i,l,h,u,A,I,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let g=m,f=y;g<f;g+=3){let w=g,T=g+1,v=g+2;s=So(this,o,t,i,l,h,u,w,T,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function bp(n,t,e,i,s,r,o,a){let c;if(t.side===Fe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===qn,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Mo);return l<e.near||l>e.far?null:{distance:l,point:Mo.clone(),object:n}}function So(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,xo),n.getVertexPosition(c,_o),n.getVertexPosition(l,vo);let h=bp(n,t,e,i,xo,_o,vo,Mu);if(h){let u=new P;pi.getBarycoord(Mu,xo,_o,vo,u),s&&(h.uv=pi.getInterpolatedAttribute(s,a,c,l,u,new Gt)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,c,l,u,new Gt)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};pi.getNormal(xo,_o,vo,d.normal),h.face=d,h.barycoord=u}return h}var fn=class n extends on{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function m(y,g,f,w,T,v,C,A,I,L,S){let b=v/I,D=C/L,O=v/2,V=C/2,W=A/2,Y=I+1,X=L+1,it=0,G=0,at=new P;for(let ut=0;ut<X;ut++){let Et=ut*D-V;for(let $t=0;$t<Y;$t++){let he=$t*b-O;at[y]=he*w,at[g]=Et*T,at[f]=W,l.push(at.x,at.y,at.z),at[y]=0,at[g]=0,at[f]=A>0?1:-1,h.push(at.x,at.y,at.z),u.push($t/I),u.push(1-ut/L),it+=1}}for(let ut=0;ut<L;ut++)for(let Et=0;Et<I;Et++){let $t=d+Et+Y*ut,he=d+Et+Y*(ut+1),ge=d+(Et+1)+Y*(ut+1),ee=d+(Et+1)+Y*ut;c.push($t,he,ee),c.push(he,ge,ee),G+=6}a.addGroup(p,G,S),p+=G,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ji(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function We(n){let t={};for(let e=0;e<n.length;e++){let i=Ji(n[e]);for(let s in i)t[s]=i[s]}return t}function Mp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var vd={clone:Ji,merge:We},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new P,Su=new Gt,wu=new Gt,Ne=class extends vr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Su,wu),e.subVectors(wu,Su)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,ws=1,Oo=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Ss,ws,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Ss,ws,t,e);r.layers=this.layers,this.add(r);let o=new Ne(Ss,ws,t,e);o.layers=this.layers,this.add(o);let a=new Ne(Ss,ws,t,e);a.layers=this.layers,this.add(a);let c=new Ne(Ss,ws,t,e);c.layers=this.layers,this.add(c);let l=new Ne(Ss,ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},br=class extends qe{constructor(t=[],e=Yi,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bo=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:Kn});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=wn),new Oo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ge=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),f=this._getHandJoint(l,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Wi=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ko=class extends qe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=je,h=je,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new Qt,Tu=new Qt,wo=[],Eu=new Un,Ep=new Qt,lr=new oe,hr=new yi,xi=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),Eu.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),hr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Tu.multiplyMatrices(i,Ts),lr.matrixWorld=Tu,lr.raycast(t,wo);for(let o=0,a=wo.length;o<a;o++){let c=wo[o];c.instanceId=r,c.object=this,e.push(c)}wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(s*this.count),s,this.count,ga,An));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sl=new P,Ap=new P,Cp=new zt,Dn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sl.subVectors(i,e).cross(Ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(sl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new yi,Rp=new Gt(.5,.5),To=new P,Ls=class{constructor(t=new Dn,e=new Dn,i=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Sn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],y=r[9],g=r[10],f=r[11],w=r[12],T=r[13],v=r[14],C=r[15];if(s[0].setComponents(l-o,p-h,f-m,C-w).normalize(),s[1].setComponents(l+o,p+h,f+m,C+w).normalize(),s[2].setComponents(l+a,p+u,f+y,C+T).normalize(),s[3].setComponents(l-a,p-u,f-y,C-T).normalize(),i)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,p-d,f-g,C-v).normalize();else if(s[4].setComponents(l-c,p-d,f-g,C-v).normalize(),e===Sn)s[5].setComponents(l+c,p+d,f+g,C+v).normalize();else if(e===pr)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=Rp.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mr=class extends qe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends qe{constructor(t,e,i=Si,s,r,o,a=je,c=je,l,h=As,u=1){if(h!==As&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wr=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Tr=class n extends on{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jn=class n extends on{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,y=[],g=i/2,f=0;w(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(p,2));function w(){let v=new P,C=new P,A=0,I=(e-t)/i;for(let L=0;L<=r;L++){let S=[],b=L/r,D=b*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,W=V*c+a,Y=Math.sin(W),X=Math.cos(W);C.x=D*Y,C.y=-b*i+g,C.z=D*X,u.push(C.x,C.y,C.z),v.set(Y,I,X).normalize(),d.push(v.x,v.y,v.z),p.push(V,1-b),S.push(m++)}y.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let b=y[S][L],D=y[S+1][L],O=y[S+1][L+1],V=y[S][L+1];(t>0||S!==0)&&(h.push(b,D,V),A+=3),(e>0||S!==r-1)&&(h.push(D,O,V),A+=3)}l.addGroup(f,A,0),f+=A}function T(v){let C=m,A=new Gt,I=new P,L=0,S=v===!0?t:e,b=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let W=O/s*c+a,Y=Math.cos(W),X=Math.sin(W);I.x=S*X,I.y=g*b,I.z=S*Y,u.push(I.x,I.y,I.z),d.push(0,b,0),A.x=Y*.5+.5,A.y=X*.5*b+.5,p.push(A.x,A.y),m++}for(let O=0;O<s;O++){let V=C+O,W=D+O;v===!0?h.push(W,W+1,V):h.push(W+1,W,V),L+=3}l.addGroup(f,L,v===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Er=class n extends Jn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class n extends on{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let T=new P,v=new P,C=new P;for(let A=0;A<e.length;A+=3)p(e[A+0],T),p(e[A+1],v),p(e[A+2],C),c(T,v,C,w)}function c(w,T,v,C){let A=C+1,I=[];for(let L=0;L<=A;L++){I[L]=[];let S=w.clone().lerp(v,L/A),b=T.clone().lerp(v,L/A),D=A-L;for(let O=0;O<=D;O++)O===0&&L===A?I[L][O]=S:I[L][O]=S.clone().lerp(b,O/D)}for(let L=0;L<A;L++)for(let S=0;S<2*(A-L)-1;S++){let b=Math.floor(S/2);S%2===0?(d(I[L][b+1]),d(I[L+1][b]),d(I[L][b])):(d(I[L][b+1]),d(I[L+1][b+1]),d(I[L+1][b]))}}function l(w){let T=new P;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(w),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let w=new P;for(let T=0;T<r.length;T+=3){w.x=r[T+0],w.y=r[T+1],w.z=r[T+2];let v=g(w)/2/Math.PI+.5,C=f(w)/Math.PI+.5;o.push(v,1-C)}m(),u()}function u(){for(let w=0;w<o.length;w+=6){let T=o[w+0],v=o[w+2],C=o[w+4],A=Math.max(T,v,C),I=Math.min(T,v,C);A>.9&&I<.1&&(T<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),C<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function p(w,T){let v=w*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function m(){let w=new P,T=new P,v=new P,C=new P,A=new Gt,I=new Gt,L=new Gt;for(let S=0,b=0;S<r.length;S+=9,b+=6){w.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),A.set(o[b+0],o[b+1]),I.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),C.copy(w).add(T).add(v).divideScalar(3);let D=g(C);y(A,b+0,w,D),y(I,b+2,T,D),y(L,b+4,v,D)}}function y(w,T,v,C){C<0&&w.x===1&&(o[T]=w.x-1),v.x===0&&v.z===0&&(o[T]=C/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function f(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var _i=class n extends zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xi=class n extends on{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],m=[],y=[],g=[];for(let f=0;f<h;f++){let w=f*d-o;for(let T=0;T<l;T++){let v=T*u-r;m.push(v,-w,0),y.push(0,0,1),g.push(T/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let T=w+l*f,v=w+l*(f+1),C=w+1+l*(f+1),A=w+1+l*f;p.push(T,v,A),p.push(v,C,A)}this.setIndex(p),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var tn=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ar=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vo=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Go=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Eo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ip(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $i=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ho=class extends $i{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cl:r=t,a=2*e-i;break;case ll:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case cl:o=t,c=2*i-e;break;case ll:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,f=-d*g+2*d*y-d*m,w=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,T=(-1-p)*g+(1.5+p)*y+.5*m,v=p*g-p*y;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+w*o[l+C]+T*o[c+C]+v*o[u+C];return r}},Wo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Xo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},an=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Eo(e,this.TimeBufferType),this.values=Eo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Eo(t.times,Array),values:Eo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ip(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Do;var vi=class extends an{constructor(t,e,i){super(t,e,i)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=dr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};$o.prototype.ValueTypeName="color";var qo=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};qo.prototype.ValueTypeName="number";var Yo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Qe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Cr=class extends an{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends an{constructor(t,e,i){super(t,e,i)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=dr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};Zo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bd=new Jo,Ko=class{constructor(t){this.manager=t!==void 0?t:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Rr=class extends Us{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rl=new Qt,Au=new P,Cu=new P,jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Au.setFromMatrixPosition(t.matrixWorld),e.position.copy(Au),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ru=new Qt,ur=new P,ol=new P,dl=class extends jo{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),i.position.copy(ur),ol.copy(i.position),ol.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ol),i.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),Ru.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru,i.coordinateSystem,i.reversedDepth)}},qi=class extends Us{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new dl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ir=class extends vr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fl=class extends jo{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Qo=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Dl="\\[\\]\\.:\\/",Pp=new RegExp("["+Dl+"]","g"),Ll="[^"+Dl+"]",Dp="[^"+Dl.replace("\\.","")+"]",Lp=/((?:WC+[\/:])*)/.source.replace("WC",Ll),Up=/(WCOD+)?/.source.replace("WCOD",Dp),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),Op=new RegExp("^"+Lp+Up+Np+Fp+"$"),Bp=["material","materials","bones","map"],pl=class{constructor(t,e,i){let s=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=pl;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hx=new Float32Array(1);var Iu=new Qt,Dr=class{constructor(t,e,i=0,s=1/0){this.ray=new yr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Iu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iu),this}intersectObject(t,e=!0,i=[]){return ml(t,this,i,e),i.sort(Pu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ml(t[s],this,i,e);return i.sort(Pu),i}};function Pu(n,t){return n.distance-t.distance}function ml(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ml(r[o],t,e,!0)}}function Ul(n,t,e,i){let s=kp(i);switch(e){case Tl:return n*t;case ga:return n*t/s.components*s.byteLength;case ya:return n*t/s.components*s.byteLength;case Al:return n*t*2/s.components*s.byteLength;case xa:return n*t*2/s.components*s.byteLength;case El:return n*t*3/s.components*s.byteLength;case mn:return n*t*4/s.components*s.byteLength;case _a:return n*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Br:case kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ba:case Sa:return Math.max(n,16)*Math.max(t,8)/4;case va:case Ma:return Math.max(n,8)*Math.max(t,8)/2;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ga:case Ha:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $a:case qa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(n){switch(n){case En:case bl:return{byteLength:1,components:1};case Ns:case Ml:case Fs:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case Si:case fa:case An:return{byteLength:4,components:1};case Sl:case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $p(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],y=u[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let y=u[p];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Xm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,_0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,T0=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:qp,alphahash_pars_fragment:Yp,alphamap_fragment:Zp,alphamap_pars_fragment:Jp,alphatest_fragment:Kp,alphatest_pars_fragment:jp,aomap_fragment:Qp,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:om,bumpmap_pars_fragment:am,clipping_planes_fragment:cm,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:um,color_fragment:dm,color_pars_fragment:fm,color_pars_vertex:pm,color_vertex:mm,common:gm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:xm,displacementmap_pars_vertex:_m,displacementmap_vertex:vm,emissivemap_fragment:bm,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:wm,envmap_fragment:Tm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Am,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:km,envmap_vertex:Rm,fog_vertex:Im,fog_pars_vertex:Pm,fog_fragment:Dm,fog_pars_fragment:Lm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Nm,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Om,lights_pars_begin:Bm,lights_toon_fragment:zm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Hm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:$m,lights_fragment_maps:qm,lights_fragment_end:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:jm,map_fragment:Qm,map_pars_fragment:tg,map_particle_fragment:eg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:og,morphnormal_vertex:ag,morphtarget_pars_vertex:cg,morphtarget_vertex:lg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:dg,normal_pars_vertex:fg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:_g,opaque_fragment:vg,packing:bg,premultiplied_alpha_fragment:Mg,project_vertex:Sg,dithering_fragment:wg,dithering_pars_fragment:Tg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Pg,skinbase_vertex:Dg,skinning_pars_vertex:Lg,skinning_vertex:Ug,skinnormal_vertex:Ng,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:zg,transmission_pars_fragment:Vg,uv_pars_fragment:Gg,uv_pars_vertex:Hg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:$g,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:Zg,cube_vert:Jg,cube_frag:Kg,depth_vert:jg,depth_frag:Qg,distanceRGBA_vert:t0,distanceRGBA_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:o0,meshbasic_frag:a0,meshlambert_vert:c0,meshlambert_frag:l0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:y0,meshtoon_vert:x0,meshtoon_frag:_0,points_vert:v0,points_frag:b0,shadow_vert:M0,shadow_frag:S0,sprite_vert:w0,sprite_frag:T0},ot={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},On={basic:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:We([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:We([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:We([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:We([ot.points,ot.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:We([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:We([ot.common,ot.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:We([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:We([ot.sprite,ot.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:We([ot.common,ot.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:We([ot.lights,ot.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};On.physical={uniforms:We([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Za={r:0,b:0,g:0},Ki=new He,E0=new Qt;function A0(n,t,e,i,s,r,o){let a=new Ot(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function m(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?e:t).get(v)),v}function y(T){let v=!1,C=m(T);C===null?f(a,c):C&&C.isColor&&(f(C,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(T,v){let C=m(v);C&&(C.isCubeTexture||C.mapping===Ur)?(h===void 0&&(h=new oe(new fn(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ji(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(v.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(Ki)),h.material.toneMapped=Jt.getTransfer(C.colorSpace)!==se,(u!==C||d!==C.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new oe(new Xi(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ji(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(C.colorSpace)!==se,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,v){T.getRGB(Za,Pl(n)),i.buffers.color.setClear(Za.r,Za.g,Za.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),c=v,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(a,c)},render:y,addToRenderList:g,dispose:w}}function C0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,D,O,V,W){let Y=!1,X=u(V,O,D);r!==X&&(r=X,l(r.object)),Y=p(b,V,O,W),Y&&m(b,V,O,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(b,D,O,V),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,D,O){let V=O.wireframe===!0,W=i[b.id];W===void 0&&(W={},i[b.id]=W);let Y=W[D.id];Y===void 0&&(Y={},W[D.id]=Y);let X=Y[V];return X===void 0&&(X=d(c()),Y[V]=X),X}function d(b){let D=[],O=[],V=[];for(let W=0;W<e;W++)D[W]=0,O[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:V,object:b,attributes:{},index:null}}function p(b,D,O,V){let W=r.attributes,Y=D.attributes,X=0,it=O.getAttributes();for(let G in it)if(it[G].location>=0){let ut=W[G],Et=Y[G];if(Et===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Et=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Et=b.instanceColor)),ut===void 0||ut.attribute!==Et||Et&&ut.data!==Et.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function m(b,D,O,V){let W={},Y=D.attributes,X=0,it=O.getAttributes();for(let G in it)if(it[G].location>=0){let ut=Y[G];ut===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor));let Et={};Et.attribute=ut,ut&&ut.data&&(Et.data=ut.data),W[G]=Et,X++}r.attributes=W,r.attributesNum=X,r.index=V}function y(){let b=r.newAttributes;for(let D=0,O=b.length;D<O;D++)b[D]=0}function g(b){f(b,0)}function f(b,D){let O=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;O[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),W[b]!==D&&(n.vertexAttribDivisor(b,D),W[b]=D)}function w(){let b=r.newAttributes,D=r.enabledAttributes;for(let O=0,V=D.length;O<V;O++)D[O]!==b[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function T(b,D,O,V,W,Y,X){X===!0?n.vertexAttribIPointer(b,D,O,W,Y):n.vertexAttribPointer(b,D,O,V,W,Y)}function v(b,D,O,V){y();let W=V.attributes,Y=O.getAttributes(),X=D.defaultAttributeValues;for(let it in Y){let G=Y[it];if(G.location>=0){let at=W[it];if(at===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),at!==void 0){let ut=at.normalized,Et=at.itemSize,$t=t.get(at);if($t===void 0)continue;let he=$t.buffer,ge=$t.type,ee=$t.bytesPerElement,Z=ge===n.INT||ge===n.UNSIGNED_INT||at.gpuType===fa;if(at.isInterleavedBufferAttribute){let j=at.data,pt=j.stride,Nt=at.offset;if(j.isInstancedInterleavedBuffer){for(let wt=0;wt<G.locationSize;wt++)f(G.location+wt,j.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let wt=0;wt<G.locationSize;wt++)g(G.location+wt);n.bindBuffer(n.ARRAY_BUFFER,he);for(let wt=0;wt<G.locationSize;wt++)T(G.location+wt,Et/G.locationSize,ge,ut,pt*ee,(Nt+Et/G.locationSize*wt)*ee,Z)}else{if(at.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)f(G.location+j,at.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let j=0;j<G.locationSize;j++)g(G.location+j);n.bindBuffer(n.ARRAY_BUFFER,he);for(let j=0;j<G.locationSize;j++)T(G.location+j,Et/G.locationSize,ge,ut,Et*ee,Et/G.locationSize*j*ee,Z)}}else if(X!==void 0){let ut=X[it];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(G.location,ut);break;case 3:n.vertexAttrib3fv(G.location,ut);break;case 4:n.vertexAttrib4fv(G.location,ut);break;default:n.vertexAttrib1fv(G.location,ut)}}}}w()}function C(){L();for(let b in i){let D=i[b];for(let O in D){let V=D[O];for(let W in V)h(V[W].object),delete V[W];delete D[O]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let D=i[b.id];for(let O in D){let V=D[O];for(let W in V)h(V[W].object),delete V[W];delete D[O]}delete i[b.id]}function I(b){for(let D in i){let O=i[D];if(O[b.id]===void 0)continue;let V=O[b.id];for(let W in V)h(V[W].object),delete V[W];delete O[b.id]}}function L(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function R0(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*d[y];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function I0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==mn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let L=I===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==En&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==An&&!L)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:C,maxSamples:A}}function P0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Dn,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let w=r?0:i,T=w*4,v=f.clippingState||null;c.value=v,v=h(m,d,T,p);for(let C=0;C!==T;++C)v[C]=e[C];f.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let f=p+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,v=p;T!==y;++T,v+=4)o.copy(u[T]).applyMatrix4(w,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function D0(n){let t=new WeakMap;function e(o,a){return a===ha?o.mapping=Yi:a===ua&&(o.mapping=Zi),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ha||a===ua)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bo(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var zs=4,Md=[.125,.215,.35,.446,.526,.582],ts=20,Nl=new Ir,Sd=new Ot,Fl=null,Ol=0,Bl=0,kl=!1,Qi=(1+Math.sqrt(5))/2,ks=1/Qi,wd=[new P(-Qi,ks,0),new P(Qi,ks,0),new P(-ks,0,Qi),new P(ks,0,Qi),new P(0,Qi,-ks),new P(0,Qi,ks),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],L0=new P,Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=L0}=r;Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fl,Ol,Bl),this._renderer.xr.enabled=kl,t.scissorTest=!1,Ja(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Fs,format:mn,colorSpace:Hi,depthBuffer:!1},s=Td(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(r)),this._blurMaterial=N0(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Nl)}_sceneToCubeUV(t,e,i,s,r){let c=new Ne(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Sd),u.toneMapping=jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Nn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new oe(new fn,y),f=!1,w=t.background;w?w.isColor&&(y.color.copy(w),t.background=null,f=!0):(y.color.copy(Sd),f=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):v===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let C=this._cubeSize;Ja(s,v*C,T>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Yi||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ja(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Nl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wd[(s-r-1)%wd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ts-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):ts;g>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ts}`);let f=[],w=0;for(let I=0;I<ts;++I){let L=I/y,S=Math.exp(-L*L/2);f.push(S),I===0?w+=S:I<g&&(w+=2*S)}for(let I=0;I<f.length;I++)f[I]=f[I]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=m,d.mipInt.value=T-i;let v=this._sizeLods[s],C=3*v*(s>T-zs?s-T+zs:0),A=4*(this._cubeSize-v);Ja(e,C,A,3*v,2*v),c.setRenderTarget(e),c.render(u,Nl)}};function U0(n){let t=[],e=[],i=[],s=n,r=n-zs+1+Md.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-zs?c=Md[o-n+zs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,y=3,g=2,f=1,w=new Float32Array(y*m*p),T=new Float32Array(g*m*p),v=new Float32Array(f*m*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,L=A>2?0:-1,S=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];w.set(S,y*m*A),T.set(d,g*m*A);let b=[A,A,A,A,A,A];v.set(b,f*m*A)}let C=new on;C.setAttribute("position",new De(w,y)),C.setAttribute("uv",new De(T,g)),C.setAttribute("faceIndex",new De(v,f)),t.push(C),s>zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Td(n,t,e){let i=new Ln(n,t,e);return i.texture.mapping=Ur,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ja(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function N0(n,t,e){let i=new Float32Array(ts),s=new P(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Ed(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Ad(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function F0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ha||c===ua,h=c===Yi||c===Zi;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Gs(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Gs(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function O0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Cs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function B0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,m=u.attributes.position,y=0;if(p!==null){let w=p.array;y=p.version;for(let T=0,v=w.length;T<v;T+=3){let C=w[T+0],A=w[T+1],I=w[T+2];d.push(C,A,A,I,I,C)}}else if(m!==void 0){let w=m.array;y=m.version;for(let T=0,v=w.length/3-1;T<v;T+=3){let C=T+0,A=T+1,I=T+2;d.push(C,A,A,I,I,C)}}else return;let g=new(Il(d)?_r:xr)(d,1);g.version=y;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function k0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function l(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*o,m),e.update(p,i,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,i,1)}function u(d,p,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,y,0,m);let f=0;for(let w=0;w<m;w++)f+=p[w]*y[w];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function V0(n,t,e){let i=new WeakMap,s=new ie;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),y===!0&&(T=3);let v=a.attributes.position.count*T,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*C*4*u),I=new gr(A,v,C,u);I.type=An,I.needsUpdate=!0;let L=T*4;for(let b=0;b<u;b++){let D=g[b],O=f[b],V=w[b],W=v*C*4*b;for(let Y=0;Y<D.count;Y++){let X=Y*L;p===!0&&(s.fromBufferAttribute(D,Y),A[W+X+0]=s.x,A[W+X+1]=s.y,A[W+X+2]=s.z,A[W+X+3]=0),m===!0&&(s.fromBufferAttribute(O,Y),A[W+X+4]=s.x,A[W+X+5]=s.y,A[W+X+6]=s.z,A[W+X+7]=0),y===!0&&(s.fromBufferAttribute(V,Y),A[W+X+8]=s.x,A[W+X+9]=s.y,A[W+X+10]=s.z,A[W+X+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new Gt(v,C)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function G0(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var $d=new qe,Cd=new Sr(1,1),qd=new gr,Yd=new Fo,Zd=new br,Rd=[],Id=[],Pd=new Float32Array(16),Dd=new Float32Array(9),Ld=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qa(n,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function H0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function q0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;Ld.set(i),n.uniformMatrix2fv(this.addr,!1,Ld),Re(e,i)}}function Y0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;Dd.set(i),n.uniformMatrix3fv(this.addr,!1,Dd),Re(e,i)}}function Z0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;Pd.set(i),n.uniformMatrix4fv(this.addr,!1,Pd),Re(e,i)}}function J0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function Q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cd.compareFunction=Cl,r=Cd):r=$d,e.setTexture2D(t||r,s)}function ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yd,s)}function oy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zd,s)}function ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qd,s)}function cy(n){switch(n){case 5126:return H0;case 35664:return W0;case 35665:return X0;case 35666:return $0;case 35674:return q0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ay}}function ly(n,t){n.uniform1fv(this.addr,t)}function hy(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function uy(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function dy(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function fy(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function py(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function my(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gy(n,t){n.uniform1iv(this.addr,t)}function yy(n,t){n.uniform2iv(this.addr,t)}function xy(n,t){n.uniform3iv(this.addr,t)}function _y(n,t){n.uniform4iv(this.addr,t)}function vy(n,t){n.uniform1uiv(this.addr,t)}function by(n,t){n.uniform2uiv(this.addr,t)}function My(n,t){n.uniform3uiv(this.addr,t)}function Sy(n,t){n.uniform4uiv(this.addr,t)}function wy(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$d,r[o])}function Ty(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yd,r[o])}function Ey(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zd,r[o])}function Ay(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qd,r[o])}function Cy(n){switch(n){case 5126:return ly;case 35664:return hy;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return yy;case 35668:case 35672:return xy;case 35669:case 35673:return _y;case 5125:return vy;case 36294:return by;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ay}}var Vl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cy(e.type)}},Gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cy(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},zl=/(\w+)(\])?(\[|\.)?/g;function Ud(n,t){n.seq.push(t),n.map[t.id]=t}function Ry(n,t,e){let i=n.name,s=i.length;for(zl.lastIndex=0;;){let r=zl.exec(i),o=zl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ud(e,l===void 0?new Vl(a,n,t):new Gl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Hl(a),Ud(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ry(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Nd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Iy=37297,Py=0;function Dy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Fd=new zt;function Ly(n){Jt._getMatrix(Fd,Jt.workingColorSpace,n);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case fr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Dy(n.getShaderSource(t),a)}else return r}function Uy(n,t){let e=Ly(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ny(n,t){let e;switch(t){case td:e="Linear";break;case ed:e="Reinhard";break;case nd:e="Cineon";break;case la:e="ACESFilmic";break;case sd:e="AgX";break;case rd:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ka=new P;function Fy(){Jt.getLuminanceCoefficients(Ka);let n=Ka.x.toFixed(4),t=Ka.y.toFixed(4),e=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function By(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ky(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Vr(n){return n!==""}function Bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(n){return n.replace(zy,Gy)}var Vy=new Map;function Gy(n,t){let e=Wt[t];if(e===void 0){let i=Vy.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(n){return n.replace(Hy,Wy)}function Wy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Xy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ta?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function $y(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yi:case Zi:t="ENVMAP_TYPE_CUBE";break;case Ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zi&&(t="ENVMAP_MODE_REFRACTION"),t}function Yy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ca:t="ENVMAP_BLENDING_MULTIPLY";break;case ju:t="ENVMAP_BLENDING_MIX";break;case Qu:t="ENVMAP_BLENDING_ADD";break}return t}function Zy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Jy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Xy(e),l=$y(e),h=qy(e),u=Yy(e),d=Zy(e),p=Oy(e),m=By(r),y=s.createProgram(),g,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vr).join(`
`),f.length>0&&(f+=`
`)):(g=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),f=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Uy("linearToOutputTexel",e.outputColorSpace),Fy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),o=Wl(o),o=Bd(o,e),o=kd(o,e),a=Wl(a),a=Bd(a,e),a=kd(a,e),o=zd(o),a=zd(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=w+g+o,v=w+f+a,C=Nd(s,s.VERTEX_SHADER,T),A=Nd(s,s.FRAGMENT_SHADER,v);s.attachShader(y,C),s.attachShader(y,A),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(D){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(A)||"",Y=O.trim(),X=V.trim(),it=W.trim(),G=!0,at=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,C,A);else{let ut=Od(s,C,"vertex"),Et=Od(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+ut+`
`+Et)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||it==="")&&(at=!1);at&&(D.diagnostics={runnable:G,programLog:Y,vertexShader:{log:X,prefix:g},fragmentShader:{log:it,prefix:f}})}s.deleteShader(C),s.deleteShader(A),L=new Vs(s,y),S=ky(s,y)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Iy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Py++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=A,this}var Ky=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $l(t),e.set(t,i)),i}},$l=class{constructor(t){this.id=Ky++,this.code=t,this.usedTimes=0}};function jy(n,t,e,i,s,r,o){let a=new Is,c=new Xl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,D,O,V){let W=O.fog,Y=V.geometry,X=S.isMeshStandardMaterial?O.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),G=it&&it.mapping===Ur?it.image.height:null,at=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Et=ut!==void 0?ut.length:0,$t=0;Y.morphAttributes.position!==void 0&&($t=1),Y.morphAttributes.normal!==void 0&&($t=2),Y.morphAttributes.color!==void 0&&($t=3);let he,ge,ee,Z;if(at){let ne=On[at];he=ne.vertexShader,ge=ne.fragmentShader}else he=S.vertexShader,ge=S.fragmentShader,c.update(S),ee=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);let j=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),Nt=V.isInstancedMesh===!0,wt=V.isBatchedMesh===!0,Zt=!!S.map,ke=!!S.matcap,R=!!it,ye=!!S.aoMap,kt=!!S.lightMap,Pt=!!S.bumpMap,yt=!!S.normalMap,xe=!!S.displacementMap,xt=!!S.emissiveMap,Ht=!!S.metalnessMap,Ie=!!S.roughnessMap,we=S.anisotropy>0,E=S.clearcoat>0,x=S.dispersion>0,B=S.iridescence>0,$=S.sheen>0,K=S.transmission>0,H=we&&!!S.anisotropyMap,St=E&&!!S.clearcoatMap,st=E&&!!S.clearcoatNormalMap,vt=E&&!!S.clearcoatRoughnessMap,bt=B&&!!S.iridescenceMap,et=B&&!!S.iridescenceThicknessMap,ht=$&&!!S.sheenColorMap,It=$&&!!S.sheenRoughnessMap,Mt=!!S.specularMap,ct=!!S.specularColorMap,Vt=!!S.specularIntensityMap,U=K&&!!S.transmissionMap,nt=K&&!!S.thicknessMap,rt=!!S.gradientMap,ft=!!S.alphaMap,Q=S.alphaTest>0,J=!!S.alphaHash,gt=!!S.extensions,Bt=jn;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Bt=n.toneMapping);let ue={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:he,fragmentShader:ge,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:wt,batchingColor:wt&&V._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&V.instanceColor!==null,instancingMorph:Nt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Hi,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:ke,envMap:R,envMapMode:R&&it.mapping,envMapCubeUVHeight:G,aoMap:ye,lightMap:kt,bumpMap:Pt,normalMap:yt,displacementMap:d&&xe,emissiveMap:xt,normalMapObjectSpace:yt&&S.normalMapType===ld,normalMapTangentSpace:yt&&S.normalMapType===Ya,metalnessMap:Ht,roughnessMap:Ie,anisotropy:we,anisotropyMap:H,clearcoat:E,clearcoatMap:St,clearcoatNormalMap:st,clearcoatRoughnessMap:vt,dispersion:x,iridescence:B,iridescenceMap:bt,iridescenceThicknessMap:et,sheen:$,sheenColorMap:ht,sheenRoughnessMap:It,specularMap:Mt,specularColorMap:ct,specularIntensityMap:Vt,transmission:K,transmissionMap:U,thicknessMap:nt,gradientMap:rt,opaque:S.transparent===!1&&S.blending===Vi&&S.alphaToCoverage===!1,alphaMap:ft,alphaTest:Q,alphaHash:J,combine:S.combine,mapUv:Zt&&y(S.map.channel),aoMapUv:ye&&y(S.aoMap.channel),lightMapUv:kt&&y(S.lightMap.channel),bumpMapUv:Pt&&y(S.bumpMap.channel),normalMapUv:yt&&y(S.normalMap.channel),displacementMapUv:xe&&y(S.displacementMap.channel),emissiveMapUv:xt&&y(S.emissiveMap.channel),metalnessMapUv:Ht&&y(S.metalnessMap.channel),roughnessMapUv:Ie&&y(S.roughnessMap.channel),anisotropyMapUv:H&&y(S.anisotropyMap.channel),clearcoatMapUv:St&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:et&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&y(S.sheenRoughnessMap.channel),specularMapUv:Mt&&y(S.specularMap.channel),specularColorMapUv:ct&&y(S.specularColorMap.channel),specularIntensityMapUv:Vt&&y(S.specularIntensityMap.channel),transmissionMapUv:U&&y(S.transmissionMap.channel),thicknessMapUv:nt&&y(S.thicknessMap.channel),alphaMapUv:ft&&y(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(yt||we),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Y.attributes.uv&&(Zt||ft),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:V.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:$t,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:xt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pn,flipSided:S.side===Fe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:gt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&S.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(w(b,S),T(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function w(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function T(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let b=m[S.type],D;if(b){let O=On[b];D=vd.clone(O.uniforms)}else D=S.uniforms;return D}function C(S,b){let D;for(let O=0,V=h.length;O<V;O++){let W=h[O];if(W.cacheKey===b){D=W,++D.usedTimes;break}}return D===void 0&&(D=new Jy(n,b,S,r),h.push(D)),D}function A(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function I(S){c.remove(S)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:C,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:L}}function Qy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function tx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,p,m,y,g){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=y,f.group=g),t++,f}function a(u,d,p,m,y,g){let f=o(u,d,p,m,y,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,m,y,g){let f=o(u,d,p,m,y,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||tx),i.length>1&&i.sort(d||Gd),s.length>1&&s.sort(d||Gd)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ex(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hd,n.set(i,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function nx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ot};break;case"SpotLight":e={position:new P,direction:new P,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function ix(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var sx=0;function rx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ox(n){let t=new nx,e=ix(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new Qt,o=new Qt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,y=0,g=0,f=0,w=0,T=0,v=0,C=0,A=0,I=0;l.sort(rx);for(let S=0,b=l.length;S<b;S++){let D=l[S],O=D.color,V=D.intensity,W=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*V,u+=O.g*V,d+=O.b*V;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],V);I++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=D.shadow.matrix,w++}i.directional[p]=X,p++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(O).multiplyScalar(V),X.distance=W,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[y]=X;let it=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,it.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[y]=it.matrix,D.castShadow){let G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=Y,v++}y++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(O).multiplyScalar(V),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=X,g++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let it=D.shadow,G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,G.shadowCameraNear=it.camera.near,G.shadowCameraFar=it.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=D.shadow.matrix,T++}i.point[m]=X,m++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(V),X.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[f]=X,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==p||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==g||L.hemiLength!==f||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==v||L.numSpotMaps!==C||L.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=v+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,L.directionalLength=p,L.pointLength=m,L.spotLength=y,L.rectAreaLength=g,L.hemiLength=f,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=v,L.numSpotMaps=C,L.numLightProbes=I,i.version=sx++)}function c(l,h){let u=0,d=0,p=0,m=0,y=0,g=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let T=l[f];if(T.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(T.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(T.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:i}}function Wd(n){let t=new ox(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ax(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wd(n),t.set(s,[a])):r>=o.length?(a=new Wd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`;function hx(n,t,e){let i=new Ls,s=new Gt,r=new Gt,o=new ie,a=new Vo({depthPacking:cd}),c=new Go,l={},h=e.maxTextureSize,u={[qn]:Fe,[Fe]:qn,[pn]:pn},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:cx,fragmentShader:lx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new on;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let f=this.type;this.render=function(A,I,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Kn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=f!==Fn&&this.type===Fn,W=f===Fn&&this.type!==Fn;for(let Y=0,X=A.length;Y<X;Y++){let it=A[Y],G=it.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let at=G.getFrameExtents();if(s.multiply(at),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||V===!0||W===!0){let Et=this.type!==Fn?{minFilter:je,magFilter:je}:{};G.map!==null&&G.map.dispose(),G.map=new Ln(s.x,s.y,Et),G.map.texture.name=it.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ut=G.getViewportCount();for(let Et=0;Et<ut;Et++){let $t=G.getViewport(Et);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),O.viewport(o),G.updateMatrices(it,Et),i=G.getFrustum(),v(I,L,G.camera,it,this.type)}G.isPointLightShadow!==!0&&this.type===Fn&&w(G,L),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,D)};function w(A,I){let L=t.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,L,d,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,L,p,y,null)}function T(A,I,L,S){let b=null,D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)b=D;else if(b=L.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=b.uuid,V=I.uuid,W=l[O];W===void 0&&(W={},l[O]=W);let Y=W[V];Y===void 0&&(Y=b.clone(),W[V]=Y,I.addEventListener("dispose",C)),b=Y}if(b.visible=I.visible,b.wireframe=I.wireframe,S===Fn?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=n.properties.get(b);O.light=L}return b}function v(A,I,L,S,b){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Fn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let V=t.update(A),W=A.material;if(Array.isArray(W)){let Y=V.groups;for(let X=0,it=Y.length;X<it;X++){let G=Y[X],at=W[G.materialIndex];if(at&&at.visible){let ut=T(A,at,S,b);A.onBeforeShadow(n,A,I,L,V,ut,G),n.renderBufferDirect(L,null,V,ut,A,G),A.onAfterShadow(n,A,I,L,V,ut,G)}}}else if(W.visible){let Y=T(A,W,S,b);A.onBeforeShadow(n,A,I,L,V,Y,null),n.renderBufferDirect(L,null,V,Y,A,null),A.onAfterShadow(n,A,I,L,V,Y,null)}}let O=A.children;for(let V=0,W=O.length;V<W;V++)v(O[V],I,L,S,b)}function C(A){A.target.removeEventListener("dispose",C);for(let L in l){let S=l[L],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var ux={[ea]:na,[ia]:oa,[sa]:aa,[Gi]:ra,[na]:ea,[oa]:ia,[aa]:sa,[ra]:Gi};function dx(n,t){function e(){let U=!1,nt=new ie,rt=null,ft=new ie(0,0,0,0);return{setMask:function(Q){rt!==Q&&!U&&(n.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){U=Q},setClear:function(Q,J,gt,Bt,ue){ue===!0&&(Q*=Bt,J*=Bt,gt*=Bt),nt.set(Q,J,gt,Bt),ft.equals(nt)===!1&&(n.clearColor(Q,J,gt,Bt),ft.copy(nt))},reset:function(){U=!1,rt=null,ft.set(-1,0,0,0)}}}function i(){let U=!1,nt=!1,rt=null,ft=null,Q=null;return{setReversed:function(J){if(nt!==J){let gt=t.get("EXT_clip_control");J?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),nt=J;let Bt=Q;Q=null,this.setClear(Bt)}},getReversed:function(){return nt},setTest:function(J){J?j(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(J){rt!==J&&!U&&(n.depthMask(J),rt=J)},setFunc:function(J){if(nt&&(J=ux[J]),ft!==J){switch(J){case ea:n.depthFunc(n.NEVER);break;case na:n.depthFunc(n.ALWAYS);break;case ia:n.depthFunc(n.LESS);break;case Gi:n.depthFunc(n.LEQUAL);break;case sa:n.depthFunc(n.EQUAL);break;case ra:n.depthFunc(n.GEQUAL);break;case oa:n.depthFunc(n.GREATER);break;case aa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=J}},setLocked:function(J){U=J},setClear:function(J){Q!==J&&(nt&&(J=1-J),n.clearDepth(J),Q=J)},reset:function(){U=!1,rt=null,ft=null,Q=null,nt=!1}}}function s(){let U=!1,nt=null,rt=null,ft=null,Q=null,J=null,gt=null,Bt=null,ue=null;return{setTest:function(ne){U||(ne?j(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(ne){nt!==ne&&!U&&(n.stencilMask(ne),nt=ne)},setFunc:function(ne,zn,Pn){(rt!==ne||ft!==zn||Q!==Pn)&&(n.stencilFunc(ne,zn,Pn),rt=ne,ft=zn,Q=Pn)},setOp:function(ne,zn,Pn){(J!==ne||gt!==zn||Bt!==Pn)&&(n.stencilOp(ne,zn,Pn),J=ne,gt=zn,Bt=Pn)},setLocked:function(ne){U=ne},setClear:function(ne){ue!==ne&&(n.clearStencil(ne),ue=ne)},reset:function(){U=!1,nt=null,rt=null,ft=null,Q=null,J=null,gt=null,Bt=null,ue=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,y=!1,g=null,f=null,w=null,T=null,v=null,C=null,A=null,I=new Ot(0,0,0),L=0,S=!1,b=null,D=null,O=null,V=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=it>=2);let at=null,ut={},Et=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),he=new ie().fromArray(Et),ge=new ie().fromArray($t);function ee(U,nt,rt,ft){let Q=new Uint8Array(4),J=n.createTexture();n.bindTexture(U,J),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<rt;gt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(nt+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return J}let Z={};Z[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Gi),Pt(!1),yt(gl),j(n.CULL_FACE),ye(Kn);function j(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function pt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Nt(U,nt){return u[U]!==nt?(n.bindFramebuffer(U,nt),u[U]=nt,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function wt(U,nt){let rt=p,ft=!1;if(U){rt=d.get(nt),rt===void 0&&(rt=[],d.set(nt,rt));let Q=U.textures;if(rt.length!==Q.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let J=0,gt=Q.length;J<gt;J++)rt[J]=n.COLOR_ATTACHMENT0+J;rt.length=Q.length,ft=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ft=!0);ft&&n.drawBuffers(rt)}function Zt(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let ke={[gi]:n.FUNC_ADD,[Nu]:n.FUNC_SUBTRACT,[Fu]:n.FUNC_REVERSE_SUBTRACT};ke[Ou]=n.MIN,ke[Bu]=n.MAX;let R={[ku]:n.ZERO,[zu]:n.ONE,[Vu]:n.SRC_COLOR,[Co]:n.SRC_ALPHA,[qu]:n.SRC_ALPHA_SATURATE,[Xu]:n.DST_COLOR,[Hu]:n.DST_ALPHA,[Gu]:n.ONE_MINUS_SRC_COLOR,[Ro]:n.ONE_MINUS_SRC_ALPHA,[$u]:n.ONE_MINUS_DST_COLOR,[Wu]:n.ONE_MINUS_DST_ALPHA,[Yu]:n.CONSTANT_COLOR,[Zu]:n.ONE_MINUS_CONSTANT_COLOR,[Ju]:n.CONSTANT_ALPHA,[Ku]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(U,nt,rt,ft,Q,J,gt,Bt,ue,ne){if(U===Kn){y===!0&&(pt(n.BLEND),y=!1);return}if(y===!1&&(j(n.BLEND),y=!0),U!==Uu){if(U!==g||ne!==S){if((f!==gi||v!==gi)&&(n.blendEquation(n.FUNC_ADD),f=gi,v=gi),ne)switch(U){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lr:n.blendFunc(n.ONE,n.ONE);break;case xl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _l:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,T=null,C=null,A=null,I.set(0,0,0),L=0,g=U,S=ne}return}Q=Q||nt,J=J||rt,gt=gt||ft,(nt!==f||Q!==v)&&(n.blendEquationSeparate(ke[nt],ke[Q]),f=nt,v=Q),(rt!==w||ft!==T||J!==C||gt!==A)&&(n.blendFuncSeparate(R[rt],R[ft],R[J],R[gt]),w=rt,T=ft,C=J,A=gt),(Bt.equals(I)===!1||ue!==L)&&(n.blendColor(Bt.r,Bt.g,Bt.b,ue),I.copy(Bt),L=ue),g=U,S=!1}function kt(U,nt){U.side===pn?pt(n.CULL_FACE):j(n.CULL_FACE);let rt=U.side===Fe;nt&&(rt=!rt),Pt(rt),U.blending===Vi&&U.transparent===!1?ye(Kn):ye(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ft=U.stencilWrite;a.setTest(ft),ft&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function yt(U){U!==Du?(j(n.CULL_FACE),U!==D&&(U===gl?n.cullFace(n.BACK):U===Lu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),D=U}function xe(U){U!==O&&(X&&n.lineWidth(U),O=U)}function xt(U,nt,rt){U?(j(n.POLYGON_OFFSET_FILL),(V!==nt||W!==rt)&&(n.polygonOffset(nt,rt),V=nt,W=rt)):pt(n.POLYGON_OFFSET_FILL)}function Ht(U){U?j(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function Ie(U){U===void 0&&(U=n.TEXTURE0+Y-1),at!==U&&(n.activeTexture(U),at=U)}function we(U,nt,rt){rt===void 0&&(at===null?rt=n.TEXTURE0+Y-1:rt=at);let ft=ut[rt];ft===void 0&&(ft={type:void 0,texture:void 0},ut[rt]=ft),(ft.type!==U||ft.texture!==nt)&&(at!==rt&&(n.activeTexture(rt),at=rt),n.bindTexture(U,nt||Z[U]),ft.type=U,ft.texture=nt)}function E(){let U=ut[at];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(U){he.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),he.copy(U))}function It(U){ge.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ge.copy(U))}function Mt(U,nt){let rt=l.get(nt);rt===void 0&&(rt=new WeakMap,l.set(nt,rt));let ft=rt.get(U);ft===void 0&&(ft=n.getUniformBlockIndex(nt,U.name),rt.set(U,ft))}function ct(U,nt){let ft=l.get(nt).get(U);c.get(nt)!==ft&&(n.uniformBlockBinding(nt,ft,U.__bindingPointIndex),c.set(nt,ft))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,ut={},u={},d=new WeakMap,p=[],m=null,y=!1,g=null,f=null,w=null,T=null,v=null,C=null,A=null,I=new Ot(0,0,0),L=0,S=!1,b=null,D=null,O=null,V=null,W=null,he.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:pt,bindFramebuffer:Nt,drawBuffers:wt,useProgram:Zt,setBlending:ye,setMaterial:kt,setFlipSided:Pt,setCullFace:yt,setLineWidth:xe,setPolygonOffset:xt,setScissorTest:Ht,activeTexture:Ie,bindTexture:we,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:bt,texImage3D:et,updateUBOMapping:Mt,uniformBlockBinding:ct,texStorage2D:st,texStorage3D:vt,texSubImage2D:$,texSubImage3D:K,compressedTexSubImage2D:H,compressedTexSubImage3D:St,scissor:ht,viewport:It,reset:Vt}}function fx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,x){return p?new OffscreenCanvas(E,x):mr("canvas")}function y(E,x,B){let $=1,K=we(E);if((K.width>B||K.height>B)&&($=B/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let H=Math.floor($*K.width),St=Math.floor($*K.height);u===void 0&&(u=m(H,St));let st=x?m(H,St):u;return st.width=H,st.height=St,st.getContext("2d").drawImage(E,0,0,H,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+H+"x"+St+")."),st}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function g(E){return E.generateMipmaps}function f(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,x,B,$,K=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let H=x;if(x===n.RED&&(B===n.FLOAT&&(H=n.R32F),B===n.HALF_FLOAT&&(H=n.R16F),B===n.UNSIGNED_BYTE&&(H=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.R8UI),B===n.UNSIGNED_SHORT&&(H=n.R16UI),B===n.UNSIGNED_INT&&(H=n.R32UI),B===n.BYTE&&(H=n.R8I),B===n.SHORT&&(H=n.R16I),B===n.INT&&(H=n.R32I)),x===n.RG&&(B===n.FLOAT&&(H=n.RG32F),B===n.HALF_FLOAT&&(H=n.RG16F),B===n.UNSIGNED_BYTE&&(H=n.RG8)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RG8UI),B===n.UNSIGNED_SHORT&&(H=n.RG16UI),B===n.UNSIGNED_INT&&(H=n.RG32UI),B===n.BYTE&&(H=n.RG8I),B===n.SHORT&&(H=n.RG16I),B===n.INT&&(H=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RGB8UI),B===n.UNSIGNED_SHORT&&(H=n.RGB16UI),B===n.UNSIGNED_INT&&(H=n.RGB32UI),B===n.BYTE&&(H=n.RGB8I),B===n.SHORT&&(H=n.RGB16I),B===n.INT&&(H=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),B===n.UNSIGNED_INT&&(H=n.RGBA32UI),B===n.BYTE&&(H=n.RGBA8I),B===n.SHORT&&(H=n.RGBA16I),B===n.INT&&(H=n.RGBA32I)),x===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),x===n.RGBA){let St=K?fr:Jt.getTransfer($);B===n.FLOAT&&(H=n.RGBA32F),B===n.HALF_FLOAT&&(H=n.RGBA16F),B===n.UNSIGNED_BYTE&&(H=St===se?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function v(E,x){let B;return E?x===null||x===Si||x===Os?B=n.DEPTH24_STENCIL8:x===An?B=n.DEPTH32F_STENCIL8:x===Ns&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Si||x===Os?B=n.DEPTH_COMPONENT24:x===An?B=n.DEPTH_COMPONENT32F:x===Ns&&(B=n.DEPTH_COMPONENT16),B}function C(E,x){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==je&&E.minFilter!==wn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),L(x),x.isVideoTexture&&h.delete(x)}function I(E){let x=E.target;x.removeEventListener("dispose",I),b(x)}function L(E){let x=i.get(E);if(x.__webglInit===void 0)return;let B=E.source,$=d.get(B);if($){let K=$[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(E),Object.keys($).length===0&&d.delete(B)}i.remove(E)}function S(E){let x=i.get(E);n.deleteTexture(x.__webglTexture);let B=E.source,$=d.get(B);delete $[x.__cacheKey],o.memory.textures--}function b(E){let x=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let K=0;K<x.__webglFramebuffer[$].length;K++)n.deleteFramebuffer(x.__webglFramebuffer[$][K]);else n.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)n.deleteFramebuffer(x.__webglFramebuffer[$]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=E.textures;for(let $=0,K=B.length;$<K;$++){let H=i.get(B[$]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(B[$])}i.remove(E)}let D=0;function O(){D=0}function V(){let E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function W(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Y(E,x){let B=i.get(E);if(E.isVideoTexture&&Ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,E,x);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function X(E,x){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Z(B,E,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function it(E,x){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Z(B,E,x);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function G(E,x){let B=i.get(E);if(E.version>0&&B.__version!==E.version){j(B,E,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}let at={[Io]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Po]:n.MIRRORED_REPEAT},ut={[je]:n.NEAREST,[od]:n.NEAREST_MIPMAP_NEAREST,[Nr]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[da]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},Et={[hd]:n.NEVER,[gd]:n.ALWAYS,[ud]:n.LESS,[Cl]:n.LEQUAL,[dd]:n.EQUAL,[md]:n.GEQUAL,[fd]:n.GREATER,[pd]:n.NOTEQUAL};function $t(E,x){if(x.type===An&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===wn||x.magFilter===da||x.magFilter===Nr||x.magFilter===Mi||x.minFilter===wn||x.minFilter===da||x.minFilter===Nr||x.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,at[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,at[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,at[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ut[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ut[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===je||x.minFilter!==Nr&&x.minFilter!==Mi||x.type===An&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function he(E,x){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let $=x.source,K=d.get($);K===void 0&&(K={},d.set($,K));let H=W(x);if(H!==E.__cacheKey){K[H]===void 0&&(K[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[H].usedTimes++;let St=K[E.__cacheKey];St!==void 0&&(K[E.__cacheKey].usedTimes--,St.usedTimes===0&&S(x)),E.__cacheKey=H,E.__webglTexture=K[H].texture}return B}function ge(E,x,B){return Math.floor(Math.floor(E/B)/x)}function ee(E,x,B,$){let H=E.updateRanges;if(H.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,B,$,x.data);else{H.sort((et,ht)=>et.start-ht.start);let St=0;for(let et=1;et<H.length;et++){let ht=H[St],It=H[et],Mt=ht.start+ht.count,ct=ge(It.start,x.width,4),Vt=ge(ht.start,x.width,4);It.start<=Mt+1&&ct===Vt&&ge(It.start+It.count-1,x.width,4)===ct?ht.count=Math.max(ht.count,It.start+It.count-ht.start):(++St,H[St]=It)}H.length=St+1;let st=n.getParameter(n.UNPACK_ROW_LENGTH),vt=n.getParameter(n.UNPACK_SKIP_PIXELS),bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let et=0,ht=H.length;et<ht;et++){let It=H[et],Mt=Math.floor(It.start/4),ct=Math.ceil(It.count/4),Vt=Mt%x.width,U=Math.floor(Mt/x.width),nt=ct,rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Vt,U,nt,rt,B,$,x.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,st),n.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function Z(E,x,B){let $=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=n.TEXTURE_3D);let K=he(E,x),H=x.source;e.bindTexture($,E.__webglTexture,n.TEXTURE0+B);let St=i.get(H);if(H.version!==St.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let st=Jt.getPrimaries(Jt.workingColorSpace),vt=x.colorSpace===Qn?null:Jt.getPrimaries(x.colorSpace),bt=x.colorSpace===Qn||st===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let et=y(x.image,!1,s.maxTextureSize);et=Ie(x,et);let ht=r.convert(x.format,x.colorSpace),It=r.convert(x.type),Mt=T(x.internalFormat,ht,It,x.colorSpace,x.isVideoTexture);$t($,x);let ct,Vt=x.mipmaps,U=x.isVideoTexture!==!0,nt=St.__version===void 0||K===!0,rt=H.dataReady,ft=C(x,et);if(x.isDepthTexture)Mt=v(x.format===Bs,x.type),nt&&(U?e.texStorage2D(n.TEXTURE_2D,1,Mt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,Mt,et.width,et.height,0,ht,It,null));else if(x.isDataTexture)if(Vt.length>0){U&&nt&&e.texStorage2D(n.TEXTURE_2D,ft,Mt,Vt[0].width,Vt[0].height);for(let Q=0,J=Vt.length;Q<J;Q++)ct=Vt[Q],U?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ht,It,ct.data):e.texImage2D(n.TEXTURE_2D,Q,Mt,ct.width,ct.height,0,ht,It,ct.data);x.generateMipmaps=!1}else U?(nt&&e.texStorage2D(n.TEXTURE_2D,ft,Mt,et.width,et.height),rt&&ee(x,et,ht,It)):e.texImage2D(n.TEXTURE_2D,0,Mt,et.width,et.height,0,ht,It,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Mt,Vt[0].width,Vt[0].height,et.depth);for(let Q=0,J=Vt.length;Q<J;Q++)if(ct=Vt[Q],x.format!==mn)if(ht!==null)if(U){if(rt)if(x.layerUpdates.size>0){let gt=Ul(ct.width,ct.height,x.format,x.type);for(let Bt of x.layerUpdates){let ue=ct.data.subarray(Bt*gt/ct.data.BYTES_PER_ELEMENT,(Bt+1)*gt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Bt,ct.width,ct.height,1,ht,ue)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,et.depth,ht,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Mt,ct.width,ct.height,et.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,et.depth,ht,It,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,Mt,ct.width,ct.height,et.depth,0,ht,It,ct.data)}else{U&&nt&&e.texStorage2D(n.TEXTURE_2D,ft,Mt,Vt[0].width,Vt[0].height);for(let Q=0,J=Vt.length;Q<J;Q++)ct=Vt[Q],x.format!==mn?ht!==null?U?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ht,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,Mt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ht,It,ct.data):e.texImage2D(n.TEXTURE_2D,Q,Mt,ct.width,ct.height,0,ht,It,ct.data)}else if(x.isDataArrayTexture)if(U){if(nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Mt,et.width,et.height,et.depth),rt)if(x.layerUpdates.size>0){let Q=Ul(et.width,et.height,x.format,x.type);for(let J of x.layerUpdates){let gt=et.data.subarray(J*Q/et.data.BYTES_PER_ELEMENT,(J+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,ht,It,gt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ht,It,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,et.width,et.height,et.depth,0,ht,It,et.data);else if(x.isData3DTexture)U?(nt&&e.texStorage3D(n.TEXTURE_3D,ft,Mt,et.width,et.height,et.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ht,It,et.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,et.width,et.height,et.depth,0,ht,It,et.data);else if(x.isFramebufferTexture){if(nt)if(U)e.texStorage2D(n.TEXTURE_2D,ft,Mt,et.width,et.height);else{let Q=et.width,J=et.height;for(let gt=0;gt<ft;gt++)e.texImage2D(n.TEXTURE_2D,gt,Mt,Q,J,0,ht,It,null),Q>>=1,J>>=1}}else if(Vt.length>0){if(U&&nt){let Q=we(Vt[0]);e.texStorage2D(n.TEXTURE_2D,ft,Mt,Q.width,Q.height)}for(let Q=0,J=Vt.length;Q<J;Q++)ct=Vt[Q],U?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ht,It,ct):e.texImage2D(n.TEXTURE_2D,Q,Mt,ht,It,ct);x.generateMipmaps=!1}else if(U){if(nt){let Q=we(et);e.texStorage2D(n.TEXTURE_2D,ft,Mt,Q.width,Q.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,It,et)}else e.texImage2D(n.TEXTURE_2D,0,Mt,ht,It,et);g(x)&&f($),St.__version=H.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function j(E,x,B){if(x.image.length!==6)return;let $=he(E,x),K=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let H=i.get(K);if(K.version!==H.__version||$===!0){e.activeTexture(n.TEXTURE0+B);let St=Jt.getPrimaries(Jt.workingColorSpace),st=x.colorSpace===Qn?null:Jt.getPrimaries(x.colorSpace),vt=x.colorSpace===Qn||St===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let bt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,ht=[];for(let J=0;J<6;J++)!bt&&!et?ht[J]=y(x.image[J],!0,s.maxCubemapSize):ht[J]=et?x.image[J].image:x.image[J],ht[J]=Ie(x,ht[J]);let It=ht[0],Mt=r.convert(x.format,x.colorSpace),ct=r.convert(x.type),Vt=T(x.internalFormat,Mt,ct,x.colorSpace),U=x.isVideoTexture!==!0,nt=H.__version===void 0||$===!0,rt=K.dataReady,ft=C(x,It);$t(n.TEXTURE_CUBE_MAP,x);let Q;if(bt){U&&nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Vt,It.width,It.height);for(let J=0;J<6;J++){Q=ht[J].mipmaps;for(let gt=0;gt<Q.length;gt++){let Bt=Q[gt];x.format!==mn?Mt!==null?U?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,0,0,Bt.width,Bt.height,Mt,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,Vt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,0,0,Bt.width,Bt.height,Mt,ct,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,Vt,Bt.width,Bt.height,0,Mt,ct,Bt.data)}}}else{if(Q=x.mipmaps,U&&nt){Q.length>0&&ft++;let J=we(ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Vt,J.width,J.height)}for(let J=0;J<6;J++)if(et){U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ht[J].width,ht[J].height,Mt,ct,ht[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,ht[J].width,ht[J].height,0,Mt,ct,ht[J].data);for(let gt=0;gt<Q.length;gt++){let ue=Q[gt].image[J].image;U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,0,0,ue.width,ue.height,Mt,ct,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,Vt,ue.width,ue.height,0,Mt,ct,ue.data)}}else{U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt,ct,ht[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,Mt,ct,ht[J]);for(let gt=0;gt<Q.length;gt++){let Bt=Q[gt];U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,0,0,Mt,ct,Bt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,Vt,Mt,ct,Bt.image[J])}}}g(x)&&f(n.TEXTURE_CUBE_MAP),H.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function pt(E,x,B,$,K,H){let St=r.convert(B.format,B.colorSpace),st=r.convert(B.type),vt=T(B.internalFormat,St,st,B.colorSpace),bt=i.get(x),et=i.get(B);if(et.__renderTarget=x,!bt.__hasExternalTextures){let ht=Math.max(1,x.width>>H),It=Math.max(1,x.height>>H);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,H,vt,ht,It,x.depth,0,St,st,null):e.texImage2D(K,H,vt,ht,It,0,St,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),xt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,K,et.__webglTexture,0,xe(x)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,K,et.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(E,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){let $=x.depthTexture,K=$&&$.isDepthTexture?$.type:null,H=v(x.stencilBuffer,K),St=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=xe(x);xt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,H,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,H,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,H,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,E)}else{let $=x.textures;for(let K=0;K<$.length;K++){let H=$[K],St=r.convert(H.format,H.colorSpace),st=r.convert(H.type),vt=T(H.internalFormat,St,st,H.colorSpace),bt=xe(x);B&&xt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,vt,x.width,x.height):xt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,vt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,vt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let K=$.__webglTexture,H=xe(x);if(x.depthTexture.format===As)xt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(x.depthTexture.format===Bs)xt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Zt(E){let x=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=$}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let $=E.texture.mipmaps;$&&$.length>0?wt(x.__webglFramebuffer[0],E):wt(x.__webglFramebuffer,E)}else if(B){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=n.createRenderbuffer(),Nt(x.__webglDepthbuffer[$],E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,H)}}else{let $=E.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Nt(x.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,H)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(E,x,B){let $=i.get(E);x!==void 0&&pt($.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Zt(E)}function R(E){let x=E.texture,B=i.get(E),$=i.get(x);E.addEventListener("dispose",I);let K=E.textures,H=E.isWebGLCubeRenderTarget===!0,St=K.length>1;if(St||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=x.version,o.memory.textures++),H){B.__webglFramebuffer=[];for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[st]=[];for(let vt=0;vt<x.mipmaps.length;vt++)B.__webglFramebuffer[st][vt]=n.createFramebuffer()}else B.__webglFramebuffer[st]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let st=0;st<x.mipmaps.length;st++)B.__webglFramebuffer[st]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(St)for(let st=0,vt=K.length;st<vt;st++){let bt=i.get(K[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&xt(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){let vt=K[st];B.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[st]);let bt=r.convert(vt.format,vt.colorSpace),et=r.convert(vt.type),ht=T(vt.internalFormat,bt,et,vt.colorSpace,E.isXRRenderTarget===!0),It=xe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,ht,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,B.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),$t(n.TEXTURE_CUBE_MAP,x);for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)pt(B.__webglFramebuffer[st][vt],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt);else pt(B.__webglFramebuffer[st],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(x)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let st=0,vt=K.length;st<vt;st++){let bt=K[st],et=i.get(bt),ht=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,et.__webglTexture),$t(ht,bt),pt(B.__webglFramebuffer,E,bt,n.COLOR_ATTACHMENT0+st,ht,0),g(bt)&&f(ht)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(st=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,$.__webglTexture),$t(st,x),x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)pt(B.__webglFramebuffer[vt],E,x,n.COLOR_ATTACHMENT0,st,vt);else pt(B.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,st,0);g(x)&&f(st),e.unbindTexture()}E.depthBuffer&&Zt(E)}function ye(E){let x=E.textures;for(let B=0,$=x.length;B<$;B++){let K=x[B];if(g(K)){let H=w(E),St=i.get(K).__webglTexture;e.bindTexture(H,St),f(H),e.unbindTexture()}}}let kt=[],Pt=[];function yt(E){if(E.samples>0){if(xt(E)===!1){let x=E.textures,B=E.width,$=E.height,K=n.COLOR_BUFFER_BIT,H=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(E),st=x.length>1;if(st)for(let bt=0;bt<x.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);let vt=E.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<x.length;bt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let et=i.get(x[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,B,$,0,0,B,$,K,n.NEAREST),c===!0&&(kt.length=0,Pt.length=0,kt.push(n.COLOR_ATTACHMENT0+bt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(kt.push(H),Pt.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<x.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let et=i.get(x[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function xe(E){return Math.min(s.maxSamples,E.samples)}function xt(E){let x=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ht(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Ie(E,x){let B=E.colorSpace,$=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Hi&&B!==Qn&&(Jt.getTransfer(B)===se?($!==mn||K!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function we(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=it,this.setTextureCube=G,this.rebindTextures=ke,this.setupRenderTarget=R,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=xt}function px(n,t){function e(i,s=Qn){let r,o=Jt.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===pa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ma)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bl)return n.BYTE;if(i===Ml)return n.SHORT;if(i===Ns)return n.UNSIGNED_SHORT;if(i===fa)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===Tl)return n.ALPHA;if(i===El)return n.RGB;if(i===mn)return n.RGBA;if(i===As)return n.DEPTH_COMPONENT;if(i===Bs)return n.DEPTH_STENCIL;if(i===ga)return n.RED;if(i===ya)return n.RED_INTEGER;if(i===Al)return n.RG;if(i===xa)return n.RG_INTEGER;if(i===_a)return n.RGBA_INTEGER;if(i===Fr||i===Or||i===Br||i===kr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===va||i===ba||i===Ma||i===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wa||i===Ta||i===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wa||i===Ta)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ea)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Aa||i===Ca||i===Ra||i===Ia||i===Pa||i===Da||i===La||i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===ka||i===za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Aa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ra)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Da)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===La)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ua)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Na)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ba)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===za)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Ga||i===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wa||i===Xa||i===$a||i===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Tn({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends Yn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new ql,f={},w=e.getContextAttributes(),T=null,v=null,C=[],A=[],I=new Gt,L=null,S=new Ne;S.viewport=new ie;let b=new Ne;b.viewport=new ie;let D=[S,b],O=new Qo,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=C[Z];return j===void 0&&(j=new Ps,C[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=C[Z];return j===void 0&&(j=new Ps,C[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=C[Z];return j===void 0&&(j=new Ps,C[Z]=j),j.getHandSpace()};function Y(Z){let j=A.indexOf(Z.inputSource);if(j===-1)return;let pt=C[j];pt!==void 0&&(pt.update(Z.inputSource,Z.frame,l||o),pt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let Z=0;Z<C.length;Z++){let j=A[Z];j!==null&&(A[Z]=null,C[Z].disconnect(j))}V=null,W=null,g.reset();for(let Z in f)delete f[Z];t.setRenderTarget(T),p=null,d=null,u=null,s=null,v=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Nt=null,wt=null;w.depth&&(wt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=w.stencil?Bs:As,Nt=w.stencil?Os:Si);let Zt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ln(d.textureWidth,d.textureHeight,{format:mn,type:En,depthTexture:new Sr(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ln(p.framebufferWidth,p.framebufferHeight,{format:mn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(Z){for(let j=0;j<Z.removed.length;j++){let pt=Z.removed[j],Nt=A.indexOf(pt);Nt>=0&&(A[Nt]=null,C[Nt].disconnect(pt))}for(let j=0;j<Z.added.length;j++){let pt=Z.added[j],Nt=A.indexOf(pt);if(Nt===-1){for(let Zt=0;Zt<C.length;Zt++)if(Zt>=A.length){A.push(pt),Nt=Zt;break}else if(A[Zt]===null){A[Zt]=pt,Nt=Zt;break}if(Nt===-1)break}let wt=C[Nt];wt&&wt.connect(pt)}}let G=new P,at=new P;function ut(Z,j,pt){G.setFromMatrixPosition(j.matrixWorld),at.setFromMatrixPosition(pt.matrixWorld);let Nt=G.distanceTo(at),wt=j.projectionMatrix.elements,Zt=pt.projectionMatrix.elements,ke=wt[14]/(wt[10]-1),R=wt[14]/(wt[10]+1),ye=(wt[9]+1)/wt[5],kt=(wt[9]-1)/wt[5],Pt=(wt[8]-1)/wt[0],yt=(Zt[8]+1)/Zt[0],xe=ke*Pt,xt=ke*yt,Ht=Nt/(-Pt+yt),Ie=Ht*-Pt;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ie),Z.translateZ(Ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),wt[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let we=ke+Ht,E=R+Ht,x=xe-Ie,B=xt+(Nt-Ie),$=ye*R/E*we,K=kt*R/E*we;Z.projectionMatrix.makePerspective(x,B,$,K,we,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Et(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,pt=Z.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),O.near=b.near=S.near=j,O.far=b.far=S.far=pt,(V!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,W=O.far),O.layers.mask=Z.layers.mask|6,S.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;let Nt=Z.parent,wt=O.cameras;Et(O,Nt);for(let Zt=0;Zt<wt.length;Zt++)Et(wt[Zt],Nt);wt.length===2?ut(O,S,b):O.projectionMatrix.copy(S.projectionMatrix),$t(Z,O,Nt)};function $t(Z,j,pt){pt===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(pt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Lo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Z){return f[Z]};let he=null;function ge(Z,j){if(h=j.getViewerPose(l||o),m=j,h!==null){let pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Nt=!1;pt.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let R=0;R<pt.length;R++){let ye=pt[R],kt=null;if(p!==null)kt=p.getViewport(ye);else{let yt=u.getViewSubImage(d,ye);kt=yt.viewport,R===0&&(t.setRenderTargetTextures(v,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(v))}let Pt=D[R];Pt===void 0&&(Pt=new Ne,Pt.layers.enable(R),Pt.viewport=new ie,D[R]=Pt),Pt.matrix.fromArray(ye.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(ye.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(kt.x,kt.y,kt.width,kt.height),R===0&&(O.matrix.copy(Pt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push(Pt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let R=u.getDepthInformation(pt[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(wt&&wt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let R=0;R<pt.length;R++){let ye=pt[R].camera;if(ye){let kt=f[ye];kt||(kt=new wr,f[ye]=kt);let Pt=u.getCameraImage(ye);kt.sourceTexture=Pt}}}}for(let pt=0;pt<C.length;pt++){let Nt=A[pt],wt=C[pt];Nt!==null&&wt!==void 0&&wt.update(Nt,j,l||o)}he&&he(Z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let ee=new Xd;ee.setAnimationLoop(ge),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},ji=new He,yx=new Qt;function xx(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Pl(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,w,T,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,w,T):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Fe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Fe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let w=t.get(f),T=w.envMap,v=w.envMapRotation;T&&(g.envMap.value=T,ji.copy(v),ji.x*=-1,ji.y*=-1,ji.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),g.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(ji)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,w,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=T*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let w=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _x(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){let v=T.program;i.uniformBlockBinding(w,v)}function l(w,T){let v=s[w.id];v===void 0&&(m(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",g));let C=T.program;i.updateUBOMapping(w,C);let A=t.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let T=u();w.__bindingPointIndex=T;let v=n.createBuffer(),C=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let T=s[w.id],v=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,I=v.length;A<I;A++){let L=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,b=L.length;S<b;S++){let D=L[S];if(p(D,A,S,C)===!0){let O=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],W=0;for(let Y=0;Y<V.length;Y++){let X=V[Y],it=y(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,O+W,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,W),W+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,T,v,C){let A=w.value,I=T+"_"+v;if(C[I]===void 0)return typeof A=="number"||typeof A=="boolean"?C[I]=A:C[I]=A.clone(),!0;{let L=C[I];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return C[I]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(w){let T=w.uniforms,v=0,C=16;for(let I=0,L=T.length;I<L;I++){let S=Array.isArray(T[I])?T[I]:[T[I]];for(let b=0,D=S.length;b<D;b++){let O=S[b],V=Array.isArray(O.value)?O.value:[O.value];for(let W=0,Y=V.length;W<Y;W++){let X=V[W],it=y(X),G=v%C,at=G%it.boundary,ut=G+at;v+=at,ut!==0&&C-ut<it.storage&&(v+=C-ut),O.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=it.storage}}}let A=v%C;return A>0&&(v+=C-A),w.__size=v,w.__cache={},this}function y(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function g(w){let T=w.target;T.removeEventListener("dispose",g);let v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ja=class{constructor(t={}){let{canvas:e=yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,w=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=$e;let A=0,I=0,L=null,S=-1,b=null,D=new ie,O=new ie,V=null,W=new Ot(0),Y=0,X=e.width,it=e.height,G=1,at=null,ut=null,Et=new ie(0,0,X,it),$t=new ie(0,0,X,it),he=!1,ge=new Ls,ee=!1,Z=!1,j=new Qt,pt=new P,Nt=new ie,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function ke(){return L===null?G:1}let R=i;function ye(_,N){return e.getContext(_,N)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",Q,!1),R===null){let N="webgl2";if(R=ye(N,_),R===null)throw ye(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let kt,Pt,yt,xe,xt,Ht,Ie,we,E,x,B,$,K,H,St,st,vt,bt,et,ht,It,Mt,ct,Vt;function U(){kt=new O0(R),kt.init(),Mt=new px(R,kt),Pt=new I0(R,kt,t,Mt),yt=new dx(R,kt),Pt.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),xe=new z0(R),xt=new Qy,Ht=new fx(R,kt,yt,xt,Pt,Mt,xe),Ie=new D0(v),we=new F0(v),E=new $p(R),ct=new C0(R,E),x=new B0(R,E,xe,ct),B=new G0(R,x,E,xe),et=new V0(R,Pt,Ht),st=new P0(xt),$=new jy(v,Ie,we,kt,Pt,ct,st),K=new xx(v,xt),H=new ex,St=new ax(kt),bt=new A0(v,Ie,we,yt,B,p,c),vt=new hx(v,B,Pt),Vt=new _x(R,xe,Pt,yt),ht=new R0(R,kt,xe),It=new k0(R,kt,xe),xe.programs=$.programs,v.capabilities=Pt,v.extensions=kt,v.properties=xt,v.renderLists=H,v.shadowMap=vt,v.state=yt,v.info=xe}U();let nt=new Yl(v,R);this.xr=nt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let _=kt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=kt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(_){_!==void 0&&(G=_,this.setSize(X,it,!1))},this.getSize=function(_){return _.set(X,it)},this.setSize=function(_,N,k=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=_,it=N,e.width=Math.floor(_*G),e.height=Math.floor(N*G),k===!0&&(e.style.width=_+"px",e.style.height=N+"px"),this.setViewport(0,0,_,N)},this.getDrawingBufferSize=function(_){return _.set(X*G,it*G).floor()},this.setDrawingBufferSize=function(_,N,k){X=_,it=N,G=k,e.width=Math.floor(_*k),e.height=Math.floor(N*k),this.setViewport(0,0,_,N)},this.getCurrentViewport=function(_){return _.copy(D)},this.getViewport=function(_){return _.copy(Et)},this.setViewport=function(_,N,k,z){_.isVector4?Et.set(_.x,_.y,_.z,_.w):Et.set(_,N,k,z),yt.viewport(D.copy(Et).multiplyScalar(G).round())},this.getScissor=function(_){return _.copy($t)},this.setScissor=function(_,N,k,z){_.isVector4?$t.set(_.x,_.y,_.z,_.w):$t.set(_,N,k,z),yt.scissor(O.copy($t).multiplyScalar(G).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(_){yt.setScissorTest(he=_)},this.setOpaqueSort=function(_){at=_},this.setTransparentSort=function(_){ut=_},this.getClearColor=function(_){return _.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(_=!0,N=!0,k=!0){let z=0;if(_){let F=!1;if(L!==null){let tt=L.texture.format;F=tt===_a||tt===xa||tt===ya}if(F){let tt=L.texture.type,lt=tt===En||tt===Si||tt===Ns||tt===Os||tt===pa||tt===ma,mt=bt.getClearColor(),dt=bt.getClearAlpha(),Rt=mt.r,Dt=mt.g,At=mt.b;lt?(m[0]=Rt,m[1]=Dt,m[2]=At,m[3]=dt,R.clearBufferuiv(R.COLOR,0,m)):(y[0]=Rt,y[1]=Dt,y[2]=At,y[3]=dt,R.clearBufferiv(R.COLOR,0,y))}else z|=R.COLOR_BUFFER_BIT}N&&(z|=R.DEPTH_BUFFER_BIT),k&&(z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),bt.dispose(),H.dispose(),St.dispose(),xt.dispose(),Ie.dispose(),we.dispose(),B.dispose(),ct.dispose(),Vt.dispose(),$.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Pn),nt.removeEventListener("sessionend",nu),Ui.stop()};function rt(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let _=xe.autoReset,N=vt.enabled,k=vt.autoUpdate,z=vt.needsUpdate,F=vt.type;U(),xe.autoReset=_,vt.enabled=N,vt.autoUpdate=k,vt.needsUpdate=z,vt.type=F}function Q(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function J(_){let N=_.target;N.removeEventListener("dispose",J),gt(N)}function gt(_){Bt(_),xt.remove(_)}function Bt(_){let N=xt.get(_).programs;N!==void 0&&(N.forEach(function(k){$.releaseProgram(k)}),_.isShaderMaterial&&$.releaseShaderCache(_))}this.renderBufferDirect=function(_,N,k,z,F,tt){N===null&&(N=wt);let lt=F.isMesh&&F.matrixWorld.determinant()<0,mt=Qf(_,N,k,z,F);yt.setMaterial(z,lt);let dt=k.index,Rt=1;if(z.wireframe===!0){if(dt=x.getWireframeAttribute(k),dt===void 0)return;Rt=2}let Dt=k.drawRange,At=k.attributes.position,qt=Dt.start*Rt,re=(Dt.start+Dt.count)*Rt;tt!==null&&(qt=Math.max(qt,tt.start*Rt),re=Math.min(re,(tt.start+tt.count)*Rt)),dt!==null?(qt=Math.max(qt,0),re=Math.min(re,dt.count)):At!=null&&(qt=Math.max(qt,0),re=Math.min(re,At.count));let Se=re-qt;if(Se<0||Se===1/0)return;ct.setup(F,z,mt,k,dt);let de,ce=ht;if(dt!==null&&(de=E.get(dt),ce=It,ce.setIndex(de)),F.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*ke()),ce.setMode(R.LINES)):ce.setMode(R.TRIANGLES);else if(F.isLine){let Ct=z.linewidth;Ct===void 0&&(Ct=1),yt.setLineWidth(Ct*ke()),F.isLineSegments?ce.setMode(R.LINES):F.isLineLoop?ce.setMode(R.LINE_LOOP):ce.setMode(R.LINE_STRIP)}else F.isPoints?ce.setMode(R.POINTS):F.isSprite&&ce.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ce.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ct=F._multiDrawStarts,be=F._multiDrawCounts,Kt=F._multiDrawCount,en=dt?E.get(dt).bytesPerElement:1,ds=xt.get(z).currentProgram.getUniforms();for(let nn=0;nn<Kt;nn++)ds.setValue(R,"_gl_DrawID",nn),ce.render(Ct[nn]/en,be[nn])}else if(F.isInstancedMesh)ce.renderInstances(qt,Se,F.count);else if(k.isInstancedBufferGeometry){let Ct=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,be=Math.min(k.instanceCount,Ct);ce.renderInstances(qt,Se,be)}else ce.render(qt,Se)};function ue(_,N,k){_.transparent===!0&&_.side===pn&&_.forceSinglePass===!1?(_.side=Fe,_.needsUpdate=!0,oo(_,N,k),_.side=qn,_.needsUpdate=!0,oo(_,N,k),_.side=pn):oo(_,N,k)}this.compile=function(_,N,k=null){k===null&&(k=_),f=St.get(k),f.init(N),T.push(f),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),_!==k&&_.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let z=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let tt=F.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){let mt=tt[lt];ue(mt,k,F),z.add(mt)}else ue(tt,k,F),z.add(tt)}),f=T.pop(),z},this.compileAsync=function(_,N,k=null){let z=this.compile(_,N,k);return new Promise(F=>{function tt(){if(z.forEach(function(lt){xt.get(lt).currentProgram.isReady()&&z.delete(lt)}),z.size===0){F(_);return}setTimeout(tt,10)}kt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ne=null;function zn(_){ne&&ne(_)}function Pn(){Ui.stop()}function nu(){Ui.start()}let Ui=new Xd;Ui.setAnimationLoop(zn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(_){ne=_,nt.setAnimationLoop(_),_===null?Ui.stop():Ui.start()},nt.addEventListener("sessionstart",Pn),nt.addEventListener("sessionend",nu),this.render=function(_,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),_.isScene===!0&&_.onBeforeRender(v,_,N,L),f=St.get(_,T.length),f.init(N),T.push(f),j.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ge.setFromProjectionMatrix(j,Sn,N.reversedDepth),Z=this.localClippingEnabled,ee=st.init(this.clippingPlanes,Z),g=H.get(_,w.length),g.init(),w.push(g),nt.enabled===!0&&nt.isPresenting===!0){let tt=v.xr.getDepthSensingMesh();tt!==null&&Uc(tt,N,-1/0,v.sortObjects)}Uc(_,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(at,ut),Zt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Zt&&bt.addToRenderList(g,_),this.info.render.frame++,ee===!0&&st.beginShadows();let k=f.state.shadowsArray;vt.render(k,_,N),ee===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,F=g.transmissive;if(f.setupLights(),N.isArrayCamera){let tt=N.cameras;if(F.length>0)for(let lt=0,mt=tt.length;lt<mt;lt++){let dt=tt[lt];su(z,F,_,dt)}Zt&&bt.render(_);for(let lt=0,mt=tt.length;lt<mt;lt++){let dt=tt[lt];iu(g,_,dt,dt.viewport)}}else F.length>0&&su(z,F,_,N),Zt&&bt.render(_),iu(g,_,N);L!==null&&I===0&&(Ht.updateMultisampleRenderTarget(L),Ht.updateRenderTargetMipmap(L)),_.isScene===!0&&_.onAfterRender(v,_,N),ct.resetDefaultState(),S=-1,b=null,T.pop(),T.length>0?(f=T[T.length-1],ee===!0&&st.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Uc(_,N,k,z){if(_.visible===!1)return;if(_.layers.test(N.layers)){if(_.isGroup)k=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(N);else if(_.isLight)f.pushLight(_),_.castShadow&&f.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||ge.intersectsSprite(_)){z&&Nt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(j);let lt=B.update(_),mt=_.material;mt.visible&&g.push(_,lt,mt,k,Nt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||ge.intersectsObject(_))){let lt=B.update(_),mt=_.material;if(z&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Nt.copy(_.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Nt.copy(lt.boundingSphere.center)),Nt.applyMatrix4(_.matrixWorld).applyMatrix4(j)),Array.isArray(mt)){let dt=lt.groups;for(let Rt=0,Dt=dt.length;Rt<Dt;Rt++){let At=dt[Rt],qt=mt[At.materialIndex];qt&&qt.visible&&g.push(_,lt,qt,k,Nt.z,At)}}else mt.visible&&g.push(_,lt,mt,k,Nt.z,null)}}let tt=_.children;for(let lt=0,mt=tt.length;lt<mt;lt++)Uc(tt[lt],N,k,z)}function iu(_,N,k,z){let F=_.opaque,tt=_.transmissive,lt=_.transparent;f.setupLightsView(k),ee===!0&&st.setGlobalState(v.clippingPlanes,k),z&&yt.viewport(D.copy(z)),F.length>0&&ro(F,N,k),tt.length>0&&ro(tt,N,k),lt.length>0&&ro(lt,N,k),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function su(_,N,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new Ln(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Fs:En,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let tt=f.state.transmissionRenderTarget[z.id],lt=z.viewport||D;tt.setSize(lt.z*v.transmissionResolutionScale,lt.w*v.transmissionResolutionScale);let mt=v.getRenderTarget(),dt=v.getActiveCubeFace(),Rt=v.getActiveMipmapLevel();v.setRenderTarget(tt),v.getClearColor(W),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Zt&&bt.render(k);let Dt=v.toneMapping;v.toneMapping=jn;let At=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),ee===!0&&st.setGlobalState(v.clippingPlanes,z),ro(_,k,z),Ht.updateMultisampleRenderTarget(tt),Ht.updateRenderTargetMipmap(tt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let re=0,Se=N.length;re<Se;re++){let de=N[re],ce=de.object,Ct=de.geometry,be=de.material,Kt=de.group;if(be.side===pn&&ce.layers.test(z.layers)){let en=be.side;be.side=Fe,be.needsUpdate=!0,ru(ce,k,z,Ct,be,Kt),be.side=en,be.needsUpdate=!0,qt=!0}}qt===!0&&(Ht.updateMultisampleRenderTarget(tt),Ht.updateRenderTargetMipmap(tt))}v.setRenderTarget(mt,dt,Rt),v.setClearColor(W,Y),At!==void 0&&(z.viewport=At),v.toneMapping=Dt}function ro(_,N,k){let z=N.isScene===!0?N.overrideMaterial:null;for(let F=0,tt=_.length;F<tt;F++){let lt=_[F],mt=lt.object,dt=lt.geometry,Rt=lt.group,Dt=lt.material;Dt.allowOverride===!0&&z!==null&&(Dt=z),mt.layers.test(k.layers)&&ru(mt,N,k,dt,Dt,Rt)}}function ru(_,N,k,z,F,tt){_.onBeforeRender(v,N,k,z,F,tt),_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(v,N,k,z,_,tt),F.transparent===!0&&F.side===pn&&F.forceSinglePass===!1?(F.side=Fe,F.needsUpdate=!0,v.renderBufferDirect(k,N,z,F,_,tt),F.side=qn,F.needsUpdate=!0,v.renderBufferDirect(k,N,z,F,_,tt),F.side=pn):v.renderBufferDirect(k,N,z,F,_,tt),_.onAfterRender(v,N,k,z,F,tt)}function oo(_,N,k){N.isScene!==!0&&(N=wt);let z=xt.get(_),F=f.state.lights,tt=f.state.shadowsArray,lt=F.state.version,mt=$.getParameters(_,F.state,tt,N,k),dt=$.getProgramCacheKey(mt),Rt=z.programs;z.environment=_.isMeshStandardMaterial?N.environment:null,z.fog=N.fog,z.envMap=(_.isMeshStandardMaterial?we:Ie).get(_.envMap||z.environment),z.envMapRotation=z.environment!==null&&_.envMap===null?N.environmentRotation:_.envMapRotation,Rt===void 0&&(_.addEventListener("dispose",J),Rt=new Map,z.programs=Rt);let Dt=Rt.get(dt);if(Dt!==void 0){if(z.currentProgram===Dt&&z.lightsStateVersion===lt)return au(_,mt),Dt}else mt.uniforms=$.getUniforms(_),_.onBeforeCompile(mt,v),Dt=$.acquireProgram(mt,dt),Rt.set(dt,Dt),z.uniforms=mt.uniforms;let At=z.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(At.clippingPlanes=st.uniform),au(_,mt),z.needsLights=ep(_),z.lightsStateVersion=lt,z.needsLights&&(At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.directionalShadowMap.value=F.state.directionalShadowMap,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotShadowMap.value=F.state.spotShadowMap,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMap.value=F.state.pointShadowMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=Dt,z.uniformsList=null,Dt}function ou(_){if(_.uniformsList===null){let N=_.currentProgram.getUniforms();_.uniformsList=Vs.seqWithValue(N.seq,_.uniforms)}return _.uniformsList}function au(_,N){let k=xt.get(_);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Qf(_,N,k,z,F){N.isScene!==!0&&(N=wt),Ht.resetTextureUnits();let tt=N.fog,lt=z.isMeshStandardMaterial?N.environment:null,mt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Hi,dt=(z.isMeshStandardMaterial?we:Ie).get(z.envMap||lt),Rt=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Dt=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),At=!!k.morphAttributes.position,qt=!!k.morphAttributes.normal,re=!!k.morphAttributes.color,Se=jn;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Se=v.toneMapping);let de=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=de!==void 0?de.length:0,Ct=xt.get(z),be=f.state.lights;if(ee===!0&&(Z===!0||_!==b)){let Xe=_===b&&z.id===S;st.setState(z,_,Xe)}let Kt=!1;z.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==be.state.version||Ct.outputColorSpace!==mt||F.isBatchedMesh&&Ct.batching===!1||!F.isBatchedMesh&&Ct.batching===!0||F.isBatchedMesh&&Ct.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ct.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ct.instancing===!1||!F.isInstancedMesh&&Ct.instancing===!0||F.isSkinnedMesh&&Ct.skinning===!1||!F.isSkinnedMesh&&Ct.skinning===!0||F.isInstancedMesh&&Ct.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ct.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ct.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ct.instancingMorph===!1&&F.morphTexture!==null||Ct.envMap!==dt||z.fog===!0&&Ct.fog!==tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Rt||Ct.vertexTangents!==Dt||Ct.morphTargets!==At||Ct.morphNormals!==qt||Ct.morphColors!==re||Ct.toneMapping!==Se||Ct.morphTargetsCount!==ce)&&(Kt=!0):(Kt=!0,Ct.__version=z.version);let en=Ct.currentProgram;Kt===!0&&(en=oo(z,N,F));let ds=!1,nn=!1,ir=!1,Me=en.getUniforms(),hn=Ct.uniforms;if(yt.useProgram(en.program)&&(ds=!0,nn=!0,ir=!0),z.id!==S&&(S=z.id,nn=!0),ds||b!==_){yt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Me.setValue(R,"projectionMatrix",_.projectionMatrix),Me.setValue(R,"viewMatrix",_.matrixWorldInverse);let Je=Me.map.cameraPosition;Je!==void 0&&Je.setValue(R,pt.setFromMatrixPosition(_.matrixWorld)),Pt.logarithmicDepthBuffer&&Me.setValue(R,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Me.setValue(R,"isOrthographic",_.isOrthographicCamera===!0),b!==_&&(b=_,nn=!0,ir=!0)}if(F.isSkinnedMesh){Me.setOptional(R,F,"bindMatrix"),Me.setOptional(R,F,"bindMatrixInverse");let Xe=F.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Me.setValue(R,"boneTexture",Xe.boneTexture,Ht))}F.isBatchedMesh&&(Me.setOptional(R,F,"batchingTexture"),Me.setValue(R,"batchingTexture",F._matricesTexture,Ht),Me.setOptional(R,F,"batchingIdTexture"),Me.setValue(R,"batchingIdTexture",F._indirectTexture,Ht),Me.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(R,"batchingColorTexture",F._colorsTexture,Ht));let un=k.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&et.update(F,k,en),(nn||Ct.receiveShadow!==F.receiveShadow)&&(Ct.receiveShadow=F.receiveShadow,Me.setValue(R,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(hn.envMap.value=dt,hn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),nn&&(Me.setValue(R,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&tp(hn,ir),tt&&z.fog===!0&&K.refreshFogUniforms(hn,tt),K.refreshMaterialUniforms(hn,z,G,it,f.state.transmissionRenderTarget[_.id]),Vs.upload(R,ou(Ct),hn,Ht)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Vs.upload(R,ou(Ct),hn,Ht),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Me.setValue(R,"center",F.center),Me.setValue(R,"modelViewMatrix",F.modelViewMatrix),Me.setValue(R,"normalMatrix",F.normalMatrix),Me.setValue(R,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Xe=z.uniformsGroups;for(let Je=0,Nc=Xe.length;Je<Nc;Je++){let Ni=Xe[Je];Vt.update(Ni,en),Vt.bind(Ni,en)}}return en}function tp(_,N){_.ambientLightColor.needsUpdate=N,_.lightProbe.needsUpdate=N,_.directionalLights.needsUpdate=N,_.directionalLightShadows.needsUpdate=N,_.pointLights.needsUpdate=N,_.pointLightShadows.needsUpdate=N,_.spotLights.needsUpdate=N,_.spotLightShadows.needsUpdate=N,_.rectAreaLights.needsUpdate=N,_.hemisphereLights.needsUpdate=N}function ep(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(_,N,k){let z=xt.get(_);z.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),xt.get(_.texture).__webglTexture=N,xt.get(_.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,N){let k=xt.get(_);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};let np=R.createFramebuffer();this.setRenderTarget=function(_,N=0,k=0){L=_,A=N,I=k;let z=!0,F=null,tt=!1,lt=!1;if(_){let dt=xt.get(_);if(dt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(R.FRAMEBUFFER,null),z=!1;else if(dt.__webglFramebuffer===void 0)Ht.setupRenderTarget(_);else if(dt.__hasExternalTextures)Ht.rebindTextures(_,xt.get(_.texture).__webglTexture,xt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let At=_.depthTexture;if(dt.__boundDepthTexture!==At){if(At!==null&&xt.has(At)&&(_.width!==At.image.width||_.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(_)}}let Rt=_.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(lt=!0);let Dt=xt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?F=Dt[N][k]:F=Dt[N],tt=!0):_.samples>0&&Ht.useMultisampledRTT(_)===!1?F=xt.get(_).__webglMultisampledFramebuffer:Array.isArray(Dt)?F=Dt[k]:F=Dt,D.copy(_.viewport),O.copy(_.scissor),V=_.scissorTest}else D.copy(Et).multiplyScalar(G).floor(),O.copy($t).multiplyScalar(G).floor(),V=he;if(k!==0&&(F=np),yt.bindFramebuffer(R.FRAMEBUFFER,F)&&z&&yt.drawBuffers(_,F),yt.viewport(D),yt.scissor(O),yt.setScissorTest(V),tt){let dt=xt.get(_.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,k)}else if(lt){let dt=N;for(let Rt=0;Rt<_.textures.length;Rt++){let Dt=xt.get(_.textures[Rt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Rt,Dt.__webglTexture,k,dt)}}else if(_!==null&&k!==0){let dt=xt.get(_.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,dt.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(_,N,k,z,F,tt,lt,mt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=xt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&lt!==void 0&&(dt=dt[lt]),dt){yt.bindFramebuffer(R.FRAMEBUFFER,dt);try{let Rt=_.textures[mt],Dt=Rt.format,At=Rt.type;if(!Pt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=_.width-z&&k>=0&&k<=_.height-F&&(_.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+mt),R.readPixels(N,k,z,F,Mt.convert(Dt),Mt.convert(At),tt))}finally{let Rt=L!==null?xt.get(L).__webglFramebuffer:null;yt.bindFramebuffer(R.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(_,N,k,z,F,tt,lt,mt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=xt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&lt!==void 0&&(dt=dt[lt]),dt)if(N>=0&&N<=_.width-z&&k>=0&&k<=_.height-F){yt.bindFramebuffer(R.FRAMEBUFFER,dt);let Rt=_.textures[mt],Dt=Rt.format,At=Rt.type;if(!Pt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,qt),R.bufferData(R.PIXEL_PACK_BUFFER,tt.byteLength,R.STREAM_READ),_.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+mt),R.readPixels(N,k,z,F,Mt.convert(Dt),Mt.convert(At),0);let re=L!==null?xt.get(L).__webglFramebuffer:null;yt.bindFramebuffer(R.FRAMEBUFFER,re);let Se=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await xd(R,Se,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,qt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,tt),R.deleteBuffer(qt),R.deleteSync(Se),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,N=null,k=0){let z=Math.pow(2,-k),F=Math.floor(_.image.width*z),tt=Math.floor(_.image.height*z),lt=N!==null?N.x:0,mt=N!==null?N.y:0;Ht.setTexture2D(_,0),R.copyTexSubImage2D(R.TEXTURE_2D,k,0,0,lt,mt,F,tt),yt.unbindTexture()};let ip=R.createFramebuffer(),sp=R.createFramebuffer();this.copyTextureToTexture=function(_,N,k=null,z=null,F=0,tt=null){tt===null&&(F!==0?(Cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=F,F=0):tt=0);let lt,mt,dt,Rt,Dt,At,qt,re,Se,de=_.isCompressedTexture?_.mipmaps[tt]:_.image;if(k!==null)lt=k.max.x-k.min.x,mt=k.max.y-k.min.y,dt=k.isBox3?k.max.z-k.min.z:1,Rt=k.min.x,Dt=k.min.y,At=k.isBox3?k.min.z:0;else{let un=Math.pow(2,-F);lt=Math.floor(de.width*un),mt=Math.floor(de.height*un),_.isDataArrayTexture?dt=de.depth:_.isData3DTexture?dt=Math.floor(de.depth*un):dt=1,Rt=0,Dt=0,At=0}z!==null?(qt=z.x,re=z.y,Se=z.z):(qt=0,re=0,Se=0);let ce=Mt.convert(N.format),Ct=Mt.convert(N.type),be;N.isData3DTexture?(Ht.setTexture3D(N,0),be=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),be=R.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),be=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let Kt=R.getParameter(R.UNPACK_ROW_LENGTH),en=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ds=R.getParameter(R.UNPACK_SKIP_PIXELS),nn=R.getParameter(R.UNPACK_SKIP_ROWS),ir=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,de.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,de.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Rt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Dt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,At);let Me=_.isDataArrayTexture||_.isData3DTexture,hn=N.isDataArrayTexture||N.isData3DTexture;if(_.isDepthTexture){let un=xt.get(_),Xe=xt.get(N),Je=xt.get(un.__renderTarget),Nc=xt.get(Xe.__renderTarget);yt.bindFramebuffer(R.READ_FRAMEBUFFER,Je.__webglFramebuffer),yt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nc.__webglFramebuffer);for(let Ni=0;Ni<dt;Ni++)Me&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xt.get(_).__webglTexture,F,At+Ni),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xt.get(N).__webglTexture,tt,Se+Ni)),R.blitFramebuffer(Rt,Dt,lt,mt,qt,re,lt,mt,R.DEPTH_BUFFER_BIT,R.NEAREST);yt.bindFramebuffer(R.READ_FRAMEBUFFER,null),yt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||xt.has(_)){let un=xt.get(_),Xe=xt.get(N);yt.bindFramebuffer(R.READ_FRAMEBUFFER,ip),yt.bindFramebuffer(R.DRAW_FRAMEBUFFER,sp);for(let Je=0;Je<dt;Je++)Me?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,un.__webglTexture,F,At+Je):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,un.__webglTexture,F),hn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xe.__webglTexture,tt,Se+Je):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Xe.__webglTexture,tt),F!==0?R.blitFramebuffer(Rt,Dt,lt,mt,qt,re,lt,mt,R.COLOR_BUFFER_BIT,R.NEAREST):hn?R.copyTexSubImage3D(be,tt,qt,re,Se+Je,Rt,Dt,lt,mt):R.copyTexSubImage2D(be,tt,qt,re,Rt,Dt,lt,mt);yt.bindFramebuffer(R.READ_FRAMEBUFFER,null),yt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else hn?_.isDataTexture||_.isData3DTexture?R.texSubImage3D(be,tt,qt,re,Se,lt,mt,dt,ce,Ct,de.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(be,tt,qt,re,Se,lt,mt,dt,ce,de.data):R.texSubImage3D(be,tt,qt,re,Se,lt,mt,dt,ce,Ct,de):_.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,tt,qt,re,lt,mt,ce,Ct,de.data):_.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,tt,qt,re,de.width,de.height,ce,de.data):R.texSubImage2D(R.TEXTURE_2D,tt,qt,re,lt,mt,ce,Ct,de);R.pixelStorei(R.UNPACK_ROW_LENGTH,Kt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,en),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ds),R.pixelStorei(R.UNPACK_SKIP_ROWS,nn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ir),tt===0&&N.generateMipmaps&&R.generateMipmap(be),yt.unbindTexture()},this.initRenderTarget=function(_){xt.get(_).__webglFramebuffer===void 0&&Ht.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ht.setTextureCube(_,0):_.isData3DTexture?Ht.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ht.setTexture2DArray(_,0):Ht.setTexture2D(_,0),yt.unbindTexture()},this.resetState=function(){A=0,I=0,L=null,yt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var tc=class extends Wi{constructor(){super();let t=new fn;t.deleteAttribute("uv");let e=new tn({side:Fe}),i=new tn,s=new qi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new oe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new xi(t,i,6),a=new Le;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new oe(t,Ws(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new oe(t,Ws(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new oe(t,Ws(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new oe(t,Ws(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new oe(t,Ws(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new oe(t,Ws(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ws(n){return new Ar({color:0,emissive:16777215,emissiveIntensity:n})}var Gr=new P;function gn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Gr.copy(t),Gr[i]=0,Gr.normalize();let l=.5*o/(o+a),h=1-Gr.angleTo(n)/c;return Math.sign(Gr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var ec=class n extends fn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,y=new P,g=.5/o;for(let f=0,w=0;f<u.length;f+=3,w+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/m)){case 0:y.set(1,0,0),p[w+0]=gn(y,l,"z","y",r,i),p[w+1]=1-gn(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),p[w+0]=1-gn(y,l,"z","y",r,i),p[w+1]=1-gn(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),p[w+0]=1-gn(y,l,"x","z",r,t),p[w+1]=gn(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),p[w+0]=1-gn(y,l,"x","z",r,t),p[w+1]=1-gn(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),p[w+0]=1-gn(y,l,"x","y",r,t),p[w+1]=1-gn(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),p[w+0]=gn(y,l,"x","y",r,t),p[w+1]=1-gn(y,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Kd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new on,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Jd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][d]);let m=Jd(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Jd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let y=h.getComponent(d,m);a.setComponent(d+u,m,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var vx={m:new tn({vertexColors:!0,roughness:.82,metalness:0}),g:new tn({vertexColors:!0,roughness:.24,metalness:.05,envMapIntensity:1.1}),c:new tn({vertexColors:!0,roughness:.28,metalness:.85}),e:new Nn({vertexColors:!0,toneMapped:!1})},nc=new Ot,jd=new Qt,bx=new Qe,Qd=new He,Mx=new P,Sx=new P(1,1,1),Ue=class{constructor(){this.p={m:[],g:[],c:[],e:[]}}add(t,e,i,s,r,o={}){t.index&&(t=t.toNonIndexed());for(let h of Object.keys(t.attributes))h!=="position"&&h!=="normal"&&t.deleteAttribute(h);Qd.set(o.rx||0,o.ry||0,o.rz||0),jd.compose(Mx.set(e,i,s),bx.setFromEuler(Qd),Sx),t.applyMatrix4(jd),nc.set(r);let a=t.attributes.position.count,c=new Float32Array(a*3),l=t.attributes.position;for(let h=0;h<a;h++){let u=o.flat?1:.8+.2*Math.min(1,Math.max(0,l.getY(h)/1.6));c[h*3]=nc.r*u,c[h*3+1]=nc.g*u,c[h*3+2]=nc.b*u}return t.setAttribute("color",new De(c,3)),this.p[o.m||"m"].push(t),this}box(t,e,i,s,r,o,a,c={}){let l=c.r===void 0?Math.min(.08,Math.min(s,r,o)*.3):c.r;return this.add(l?new ec(s,r,o,c.s||(l<=.06?1:2),l):new fn(s,r,o),t,e,i,a,c)}cyl(t,e,i,s,r,o,a={}){return this.add(new Jn(a.r2===void 0?s:a.r2,s,r,a.n||20),t,e,i,o,a)}sph(t,e,i,s,r,o={}){let a=new _i(s,o.d===void 0?1:o.d);return o.sy&&a.scale(1,o.sy,1),this.add(a,t,e,i,r,o)}build(t={}){let e=new Ge;for(let i in this.p){if(!this.p[i].length)continue;let s=new oe(Kd(this.p[i],!1),vx[i]);s.castShadow=t.cast!==!1&&i!=="e",s.receiveShadow=t.recv!==!1&&i!=="e",e.add(s),this.p[i].forEach(r=>r.dispose())}return e}},tf={};function Bn(n,t={}){let e=n+JSON.stringify(t),i=tf[e],s=t.px||128;if(!i){let a=document.createElement("canvas"),c=a.getContext("2d"),l=`${t.w||900} ${s*.78}px Rubik, sans-serif`;c.font=l,a.width=Math.ceil(c.measureText(n).width+s*(t.pad??.3)),a.height=s,c.font=l,t.bg&&(c.fillStyle=t.bg,c.beginPath(),c.roundRect(0,0,a.width,s,s*.16),c.fill()),c.fillStyle=t.c||"#fff",c.textAlign="center",c.textBaseline="middle",c.fillText(n,a.width/2,s*.54),i=tf[e]=new Mr(a),i.colorSpace=$e,i.anisotropy=8,i.as=a.width/s}let r=t.h||.5;return new oe(new Xi(r*i.as,r),new tn({map:i,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}))}function wi(n,t,e,i=.46,s=.34){let r=Math.sign(e);n.cyl(t,i,e,i,s,"#1b1d21",{rx:Math.PI/2,n:22,flat:1}),n.cyl(t,i,e+r*s*.42,i*.6,.08,"#d7dbe0",{rx:Math.PI/2,n:18,m:"c",flat:1}),n.cyl(t,i,e+r*s*.52,i*.2,.1,"#8d949c",{rx:Math.PI/2,n:10,m:"c",flat:1})}var Kl=[{cab:"#7f93a8",body:"#a9b3b9",tr:"#5d6b78",txt:"#4d5b68",old:1},{cab:"#1f5fd0",body:"#1f5fd0",tr:"#16469b",txt:"#ffffff"},{cab:"#0f9d7a",body:"#0f9d7a",tr:"#0a7058",txt:"#ffffff",bar:1},{cab:"#e2362b",body:"#e2362b",tr:"#a81f17",txt:"#ffffff",bar:1,ch:1},{cab:"#1a1d25",body:"#1a1d25",tr:"#e7b10a",txt:"#ffcc00",bar:1,ch:1,gold:1}],dM=Kl.length;function ef(n,t,e,i){let s=e.cab,r=2.3,o=i?2.75:2.15,a=.62,c=1.85;n.box(t+c/2,a+o/2,0,c,o,r,s,{m:"g",r:.2,s:4}),n.box(t+c/2,.52,0,c*.95,.42,r*.84,"#20242b",{r:.06}),n.box(t+c-.02,a+o*(i?.6:.62),0,.12,o*.34,r*.88,"#16202e",{m:"g",r:.05}),n.box(t+c+.02,a+o*(i?.6:.62)+.12,.45,.02,o*.16,r*.2,"#5d7590",{m:"g",r:.01,rx:.35});for(let l of[-1,1])n.box(t+c*.62,a+o*(i?.6:.62),l*r*.495,c*.46,o*.3,.06,"#16202e",{m:"g",r:.03}),n.box(t+c*.98,a+o*.56,l*(r*.5+.2),.12,.62,.2,"#20242b",{r:.05}),n.box(t+c+.06,.86,l*.82,.1,.26,.42,"#20242b",{r:.04}),n.box(t+c+.11,.88,l*.84,.05,.17,.3,"#fff6da",{m:"e",r:.02,flat:1}),n.box(t+c+.08,.86,l*1.1,.09,.18,.1,"#ff9d1c",{m:"e",r:.02,flat:1});n.box(t+c+.02,a+o*.24,0,.1,o*.24,r*.7,"#262b33",{r:.04});for(let l=0;l<3;l++)n.box(t+c+.08,a+o*(.16+l*.075),0,.04,.05,r*.64,e.ch?"#e6e9ee":"#4a525d",{m:"c",r:.01});if(n.box(t+c+.02,.62,0,.24,.42,r*1,e.old?"#5f7082":s,{m:"g",r:.08}),n.box(t+c+.15,.6,0,.03,.16,.62,"#f3f1e4",{r:.01}),i&&n.box(t+c*.45,a+o+.16,0,c*.8,.42,r*.86,s,{m:"g",r:.16,s:3,rz:.12}),e.bar){let l=a+o+(i?.42:.12);n.box(t+c*.62,l,0,.16,.12,r*.7,"#2a2f38",{r:.03});for(let h=-2;h<=2;h++)n.box(t+c*.62+.07,l,h*.32,.08,.12,.2,"#fff1b8",{m:"e",r:.03,flat:1})}if(e.old&&(n.box(t+c*.35,a+.4,r*.503,.5,.34,.02,"#8a5a3a",{r:.01}),n.box(t+c*.7,a+.22,r*.503,.3,.2,.02,"#96633f",{r:.01})),e.ch)for(let l of[-1,1])n.cyl(t-.12,a+1.7,l*.95,.09,2.5,"#eef1f5",{m:"c",n:12,flat:1})}function nf(n,t,e){n.box((t+e)/2,.78,0,e-t,.24,1,"#23272e",{r:.03})}function sf(n,t=2.3){for(let e of[-1,1])n.box(-.04,.8,e*.88,.08,.16,.42,"#ff3b30",{m:"e",r:.02,flat:1});n.box(.02,.62,0,.1,.12,t*.95,"#c8cdd4",{r:.02})}function rf(n,t,e,i,s,r,o,a={}){let l=(e+i)/2,h=i-e;if(n.box(l,s+r/2,0,h,r,2.34,o,{m:a.gloss?"g":"m",r:.07}),n.box(l,s+r+.02,0,h+.04,.1,2.34+.04,a.trim||"#e4e8ec",{r:.03}),n.box(l,s,0,h+.04,.14,2.34+.05,a.trim||"#e4e8ec",{r:.03}),a.ribs){let u=Math.round(h/.62);for(let d=1;d<u;d++)for(let p of[-1,1])n.box(e+d*h/u,s+r*.5,p*(2.34/2+.012),.05,r*.86,.03,t.tr,{r:0})}if(a.straps){let u=Math.round(h/.7);for(let d=0;d<=u;d++)for(let p of[-1,1])n.box(e+.15+d*(h-.3)/u,s+.2,p*(2.34/2+.02),.05,.32,.03,"#23272e",{r:0})}for(let u of[-1,1])n.box(e-.03,s+r*.5,u*.56,.05,r*.86,1.02,"#eef0f2",{r:.02});if(n.box(e-.06,s+r*.5,0,.04,r*.8,.05,"#7b838c",{r:.01}),t.gold)for(let u of[-1,1])n.box(l,s+r*.16,u*(2.34/2+.02),h*.98,.14,.03,"#ffcc00",{r:0})}function of(n,t){let e=Kl[Math.min(t,Kl.length-1)],i={kind:n},s=(h,u,d,p,m,y=2.36,g=e.txt)=>{for(let f of[-1,1]){let w=Bn(p,{c:g,h:m});w.position.set(u,d,f*(y/2+.035)),f<0&&(w.rotation.y=Math.PI),h.add(w)}};if(["parcel","flat","box"].includes(n)){let h=new Ue,u={parcel:3.5,flat:5.1,box:4.9}[n];if(nf(h,0,u+1.6),ef(h,u+.12,e,0),sf(h),n==="flat"){h.box(u/2,1.02,0,u,.2,2.34,"#a9774a",{r:.03});for(let m of[-1,1])h.box(u/2,1.2,m*1.15,u,.3,.07,e.body,{m:"g",r:.02});h.box(u-.04,1.6,0,.1,1.1,2.3,e.body,{m:"g",r:.04});for(let m=0;m<3;m++)for(let y of[-1,1])h.box(.72+m*1.18,1.52,y*.55,.98,.78,.92,m%2?"#c4603c":"#d8743f",{r:.03}),h.box(.72+m*1.18,1.16,y*.55,1.02,.1,.98,"#b98a56",{r:0}),h.box(.72+m*1.18,1.93,y*.55,.2,.03,.95,"#2f3540",{r:0});h.box(u-.55,1.7,0,.42,1.4,.5,"#ffcc00",{m:"g",r:.06}),h.box(u-1.5,2.45,0,2.3,.24,.26,"#ffcc00",{m:"g",r:.05,rz:-.08})}else rf(h,e,0,u,1,n==="box"?2.35:1.95,n==="box"?"#f4f6f8":e.body,{gloss:n==="box",trim:n==="box"?e.body:void 0,ribs:n==="parcel"&&!e.old});let d=n==="parcel"?.42:.46;for(let m of[-1,1])wi(h,u*.27,m*.95,d,.46),n!=="parcel"&&wi(h,u*.27+1,m*.95,d,.46),wi(h,u+1.05,m*.98,d);let p=h.build();if(n==="parcel"&&s(p,u/2,2.02,"PARCELS",.62),n==="box"&&(s(p,u/2,2.42,"FRESH FOOD",.72,2.36,e.old?e.txt:e.body),!e.old)){let m=new Ue;for(let y of[-1,1])m.box(u/2,1.5,y*1.19,u*.96,.28,.02,e.body,{m:"g",r:0});p.add(m.build())}return i.body=p,i.len=u+2,i.f=u+1.05,i.r=u*.27+(n==="parcel"?0:.5),i}let r=new Ue;nf(r,-1.35,1.6),ef(r,.45,e,1);for(let h of[-1,1])wi(r,-.5,h*.95,.46,.46),wi(r,1.5,h*.98),r.cyl(.35,.72,h*.95,.24,.8,"#dfe3e8",{rz:Math.PI/2,m:"c",n:14});r.cyl(-.5,.98,0,.5,.12,"#23272e",{n:18});let o=r.build();for(let h of[-1,1]){let u=Bn("MARLPIT",{c:e.txt,h:.26});u.position.set(1.05,1.32,h*1.18),h<0&&(u.rotation.y=Math.PI),o.add(u)}let a=new Ue,c=7.4;if(sf(a),n==="tank"){let h=e.old?"#b9c0c6":"#eef1f4";a.cyl(c/2,2.18,0,1.12,c-.5,h,{rz:Math.PI/2,n:28,m:e.old?"m":"c"});for(let u of[.27,c-.27])a.sph(u,2.18,0,1.1,h,{d:3,m:e.old?"m":"c"});for(let u=0;u<4;u++)a.cyl(1.2+u*1.65,2.18,0,1.15,.1,e.body,{rz:Math.PI/2,n:28,m:"g"});a.box(c/2,3.36,0,c-1.4,.08,.7,"#8b939c",{r:.02});for(let u=0;u<4;u++)a.cyl(1.4+u*1.5,3.45,0,.26,.16,"#ffcc00",{n:14});a.box(c/2,1.02,0,c-.6,.22,1.4,e.body,{m:"g",r:.05});for(let u of[-1,1])a.box(.95,1.42,u*1.2,.74,.5,.05,"#ff7a00",{r:.02}),a.box(.95,1.42,u*1.235,.66,.03,.02,"#111",{r:0})}else if(n==="cont"){a.box(c/2,1.02,0,c,.24,.9,"#c0392b",{r:.03});for(let u of[.3,c-.4])a.box(u,1.1,0,.24,.18,2.3,"#c0392b",{r:.03});let h=e.old?["#8a6f56","#6f7f73"]:["#ff8a1f","#1e9bd7"];[[.1,3.62,h[0]],[3.74,3.62,h[1]]].forEach(([u,d,p])=>{a.box(u+d/2,2.42,0,d,2.45,2.3,p,{r:.04});for(let m=0;m<9;m++)for(let y of[-1,1])a.box(u+.28+m*(d-.56)/8,2.42,y*1.16,.13,2.1,.05,p,{r:.01});for(let m of[u+.05,u+d-.05])for(let y of[-1,1])a.box(m,2.42,y*1.1,.12,2.48,.14,"#2b3038",{r:.01})})}else{rf(a,e,0,c,1.06,2.62,"#f6f8fa",{gloss:1,trim:e.body});for(let h of[-1,1])a.box(c/2,1.62,h*1.19,c*.98,.34,.02,e.body,{m:"g",r:0});a.box(c+.16,3,0,.4,1,1.7,"#e9edf1",{r:.08}),a.box(c+.38,2.95,0,.03,.6,1.2,"#59626d",{r:.02}),a.cyl(c+.38,2.95,0,.27,.05,"#8f99a4",{rz:Math.PI/2,n:16})}for(let h=0;h<3;h++)for(let u of[-1,1])wi(a,.95+h*1.02,u*.95,.44,.42);for(let h of[-1,1])a.box(4.6,.78,h*1.1,1.7,.34,.05,"#c9ced4",{r:.02}),a.box(5.55,.5,h*.62,.14,.9,.14,"#2b3038",{r:.02});let l=a.build();return n==="fridge"&&s(l,c/2,2.68,"MARLPIT CHILLED",.74,2.36,e.old?e.txt:e.body),n==="tank"&&!e.old&&s(l,c/2+.2,2.2,"MARLPIT",.5,2.32,e.body),i.body=l,i.tract=o,i.king=6.35,i.r=1.97,i.f=i.king+1.5,i.len=9,i}function ic(n,t){let e=new Ue;e.box(0,.32,.12,.2,.62,.2,"#26334d",{r:.06}),e.box(0,.32,-.12,.2,.62,.2,"#26334d",{r:.06}),e.box(0,.9,0,.34,.62,.54,n,{r:.12,s:3}),e.box(0,.86,0,.36,.09,.56,"#f2f4f6",{r:.03}),e.sph(0,1.42,0,.24,"#e6b08a",{d:2}),e.sph(0,1.5,0,.25,t,{d:2,sy:.8});for(let i of[-1,1])e.box(.02,.92,i*.34,.16,.5,.14,n,{r:.05});return e.build()}function af(){let n=new Ue;n.box(0,.62,0,1.3,.6,.95,"#ffb800",{m:"g",r:.1}),n.box(-.5,.75,0,.4,.8,.95,"#3a404a",{r:.1});for(let t of[-.35,.4])for(let e of[-1,1])n.box(t,1.45,e*.4,.07,1.2,.07,"#2a2f38",{r:.02});n.box(.02,2.06,0,.95,.08,.95,"#2a2f38",{r:.03});for(let t of[-1,1])n.box(.74,1.1,t*.28,.08,2,.09,"#3a404a",{r:.02}),n.box(1.15,.18,t*.26,.8,.06,.13,"#6b737d",{r:.01}),wi(n,.38,t*.45,.26,.2),wi(n,-.42,t*.45,.22,.2);return n.sph(-.02,1.75,0,.18,"#e6b08a",{d:1}),n.box(-.05,1.3,0,.3,.5,.4,"#ff7a1a",{r:.08}),n.box(1.2,.55,0,.8,.66,.8,"#c99a62",{r:.04}),n.build()}function cf(n,t){let e=new Ue;return e.cyl(0,n*.18,0,.14,n*.4,"#7a5637",{n:7}),e.sph(0,n*.55,0,n*.3,t,{sy:1.05,flat:0}),e.sph(n*.15,n*.76,n*.06,n*.22,t,{}),e.sph(-n*.14,n*.72,-n*.08,n*.2,t,{}),e}function lf(n){let t=new Ue,e=n==="police";t.box(2,.72,0,4.1,.62,1.75,"#f7f9fb",{m:"g",r:.16,s:3}),t.box(1.75,1.22,0,2.3,.6,1.5,"#1b2735",{m:"g",r:.2,s:3}),t.box(1.75,1.5,0,1.75,.1,1.36,"#f7f9fb",{m:"g",r:.04});for(let o=0;o<7;o++)for(let a of[-1,1])t.box(.35+o*.55,.86,a*.885,.275,.17,.02,o%2?e?"#1d4fc4":"#0d7a4a":"#ffd21f",{r:0}),t.box(.625+o*.55,.69,a*.885,.275,.17,.02,o%2?e?"#1d4fc4":"#0d7a4a":"#ffd21f",{r:0});for(let o of[.75,3.2])for(let a of[-1,1])t.cyl(o,.34,a*.8,.34,.24,"#1b1d21",{rx:Math.PI/2,n:20,flat:1}),t.cyl(o,.34,a*.93,.19,.03,"#d7dbe0",{rx:Math.PI/2,n:14,m:"c",flat:1});for(let o of[-1,1])t.box(4.04,.78,o*.62,.06,.16,.36,"#fff6da",{m:"e",r:.02,flat:1}),t.box(-.04,.78,o*.62,.06,.16,.36,"#ff3b30",{m:"e",r:.02,flat:1});let i=t.build(),s=[];for(let o of[-1,1]){let a=new Ue;a.box(1.75,1.62,o*.36,.24,.16,.6,e?"#2f7dff":"#ffab1c",{m:"e",r:.04,flat:1});let c=a.build();i.add(c),s.push(c)}i.userData.fl=s;let r=Bn(e?"POLICE":"DVSA",{c:"#0d1b38",h:.42});return r.rotation.x=-Math.PI/2,r.rotation.z=Math.PI/2,r.rotation.order="YXZ",r.rotation.set(-Math.PI/2,-Math.PI/2,0),r.position.set(3.35,1.05,0),i.add(r),i}function hf(){let n=new Ue;return n.box(0,.5,0,1.15,1,1,"#d9a25f",{r:.05}),n.box(0,.5,0,1.17,.2,1.02,"#f3e3c4",{r:.02}),n.box(0,1,0,1.1,.03,.2,"#f3e3c4",{r:0}),n.build()}var uf=[["officer","DVSA stop","How many short 9-hour rests can he have between weekly rests?","3",["5","1"],"Three at most. After that it's back to 11 hours.",1],["officer","DVSA stop","How long can your driver go before a weekly rest has to start?","144 hours after the last one",["168 hours after the last one","120 hours after the last one"],"That's six 24-hour periods. Then the weekly rest starts.",1],["officer","DVSA stop","How often must the lorry's own tacho unit be downloaded?","At least every 90 days",["At least every 28 days","At least every 12 months"],"90 days for the lorry, 28 days for the driver's card.",1],["officer","DVSA stop","How often does a digital tachograph need calibrating?","Every 2 years",["Every 6 months","Every 5 years"],"Every 2 years, or sooner after things like a repair or a tyre size change.",1],["officer","DVSA stop","Your driver works in the UK. What records must he have with him?","Today and the last 28 days",["Just today","Today and the last 7 days"],"Today plus the 28 days before it. Trips to the EU need 56.",1],["officer","DVSA stop","How long do you keep tachograph data?","At least 12 months",["At least 3 months","At least 28 days"],"A year for tacho data. Working time records are kept for 2 years.",1],["officer","DVSA stop","What's the longest anyone can work in a single week?","60 hours",["48 hours","72 hours"],"60 in one week, but the average has to stay at 48 or less.",1],["officer","DVSA stop","And the working week on average?","48 hours",["40 hours","56 hours"],"Usually averaged over 17 weeks. 56 is the driving limit, not the working one.",1],["officer","DVSA stop","How many hours can he work before a break, driving or not?","6",["4 and a half","8"],"Loading counts too. 4 and a half hours is for driving, 6 is for any work.",1],["ron","Ron","I split my rest: 3 hours at lunch. What do I need tonight?","9 hours",["8 hours","6 hours"],"3 then 9, in that order. It's 12 altogether.",1],["kyle","Kyle","I helped unload for my whole break. Still counts, right?","No, a break means no work",["Yes, you weren't driving, were you","Yes, if it was only light stuff"],"A break is for resting. Loading, paperwork and cleaning are all work.",0],["gary","Gary","Stuck in traffic and I'm on 4 hours 20. Home's 40 minutes.","Stop at the next safe place",["Keep going, you're nearly back","Pull the card out and carry on home"],"He has 10 minutes left. Plan the break before the clock does it for you.",0],["kyle","Kyle","If I take my card out for the last hour, nobody will know.","That's fraud. The card stays in",["Just this once, then","Only if you're close to home"],"The lorry records driving without a card. A false record can mean prison.",0],["dean","Dean","I took a 24-hour weekly rest, not 45. Is that the end of it?","No, you're owed 21 more",["Yes, 24 hours is plenty","No, you're owed 11 more"],"The lost hours are paid back in one go by the end of the third week after.",1],["priya","Priya","Shaz has done 56 hours' driving this week. What can I give her next week?","34 hours at most",["56 hours again","45 hours at most"],"90 in any two weeks. 90 take away 56 is 34.",1],["marek","Marek","I'm on nights this week. Is there a limit?","10 hours' work in 24",["No, same as days","8 hours' work in 24"],"10 hours, unless there's an agreement with the staff to go over.",1],["bev","Bev","I lost my card yesterday. How long to apply for a new one?","7 days",["28 days","14 days"],"Apply within 7 days, and drive on printouts for up to 15.",1],["mick","Mick","How far apart can the safety inspections be?","4 to 13 weeks, by age and work",["Once a year, with the MOT","Every 6 months"],"Hard work or an old lorry means more often. 12 years and over is 6 weeks or less.",0],["mick","Mick","I've changed that wheel. When do the nuts get checked again?","After 30 minutes or 40 to 80 km",["At the next safety inspection","When it's back at the end of the week"],"New wheels settle. Check again early, before a nut can work loose.",0],["mick","Mick","This front tyre's 11 years old. Loads of tread, though.","It comes off today",["Leave it, the tread's good","Move it to the other side"],"Tyres over 10 years old are banned from the front axle, whatever the tread.",1],["mick","Mick","How far ahead should our inspection planner go?","At least 6 months",["A couple of weeks","To the end of the month"],"DVSA want to see it planned at least 6 months ahead.",1],["officer","DVSA stop","No faults found on the check. How long should you keep that sheet?","At least 3 months",["Bin it the same day","At least 5 years"],"Three months for a clean one. 15 months if there's a fault on it.",1],["officer","DVSA stop","How old is a lorry when it has its first annual test?","1 year",["3 years","2 years"],"Cars wait 3 years. Lorries go every year, from the first.",1],["dean","Dean","My brake pedal went a bit soft on the way in. Tomorrow do?","No, it stays here",["Yes, but take it steady","Yes, if it's a short run"],"You never send out a lorry with a brake fault you know about.",0],["tyler","Tyler","I ticked every box on the check sheet before I came down. Saves time.","Tear it up and do it properly",["Good thinking","Fine, if the lorry's new"],"A sheet filled in before the check is a false record.",0],["mick","Mick","Fault's fixed. What goes on the sheet?","The repair, a name and the date",["A tick, so we know it's been done","Nothing, the fault has gone now"],"If it's not signed off, you can't prove it was ever repaired.",0],["shaz","Shaz","One indicator bulb's gone. Can I go and fix it later?","No, change it first",["Yes, use your arm to signal","Yes, it's still daylight"],"It takes five minutes here, or a prohibition at the roadside.",0],["ron","Ron","How often do I really need to walk round the thing?","Every day you use it",["Once a week","After every service"],"At least once in every 24 hours it's in use.",0],["gary","Gary","There's ice on the roof of my trailer. It'll melt.","Clear it before you go",["Go slowly, then","Leave it, nobody looks up"],"A sheet of ice through a windscreen can kill. It comes off first.",2],["officer","DVSA stop","What's the most a 3-axle rigid can weigh?","26 tonnes",["18 tonnes","32 tonnes"],"18 on 2 axles, 26 on 3 and 32 on 4, if the plate allows it.",1],["officer","DVSA stop","And a normal 2-axle lorry?","18 tonnes",["12 tonnes","26 tonnes"],"18 tonnes, or less if its plate says so.",1],["officer","DVSA stop","5 axles on this artic. What's its limit?","40 tonnes",["44 tonnes","38 tonnes"],"44 needs 6 axles. With 5 it's 40.",2],["bev","Bev","I'm under on the total, but over on the front axle. Good to go?","No, move the load first",["Yes, it's the total that counts","Yes, as long as it's only a bit"],"Every axle has its own limit. You can be stopped for one on its own.",1],["ron","Ron","How much should the straps hold if I brake hard?","All of its weight",["Half of its weight","A quarter of it"],"All of it forwards, and half of it sideways and backwards.",1],["ron","Ron","Three drops done. The weight's all at the front now. Matter?","Yes, the front could be over",["No, it's lighter than it was before","No, only the first weight counts"],"Loads shift the balance as they come off. Check it after each drop.",2],["shaz","Shaz","The curtains are shut tight. That'll hold the pallets in.","No, strap them",["Good, no straps then","Only strap the back row"],"A normal curtain keeps the rain out, not the load in.",2],["dean","Dean","What's the longest a normal artic can be?","16.5 metres",["12 metres","18.75 metres"],"16.5 for an artic, 12 for a rigid, 18.75 for a lorry with a drawbar trailer.",2],["bev","Bev","How wide can a normal lorry be?","2.55 metres",["3 metres","2.3 metres"],"2.55, and fridges get 2.6 because of the thick walls.",2],["kyle","Kyle","Forklift's busy. Can I ride down on the tail lift with the pallet?","Only if it's built for people",["Yes, if you hold on to the pallet","Yes, if it's just the once"],"Lifts that carry people are examined every 6 months, not 12.",1],["mick","Mick","When does a tail lift that carries people get its LOLER exam?","Every 6 months",["Every 2 years","Every 3 years"],"6 months for people, 12 for goods only.",1],["officer","DVSA stop","Lorry over 7.5 tonnes, single carriageway, England. The limit?","50",["60","40"],"50 in England and Wales. In Scotland it's 40.",0],["officer","DVSA stop","What's the top speed for a lorry over 7.5 tonnes on a motorway?","60",["70","50"],"60, though the limiter usually holds it at 56.",0],["kyle","Kyle","What's the speed limiter set to on the big ones?","56 mph",["60 mph","62 mph"],"56 mph, which is 90 km/h.",1],["officer","DVSA stop","When must the lorry's height be shown in the cab?","If it's over 3 metres",["Only if it's over 5 metres","Only on motorways"],"Over 3 metres, where the driver can see it, and right for today's load.",1],["shaz","Shaz","No height sign on that bridge ahead. What does that tell me?","It should clear 16 ft 6",["It's been closed to lorries","It's too low to bother with"],"Bridges lower than that normally carry a sign.",1],["imran","Imran","How many points for using a phone at the wheel?","6",["3","2"],"6 points and \xA3200. A court can fine a lorry driver up to \xA32,500.",0],["tyler","Tyler","I passed last year. Six points isn't much, is it?","It's your whole licence",["No, you get 12","No, they drop off in a year"],"In your first 2 years, 6 points and the licence is gone.",0],["bev","Bev","Clipped a parked car and there's nobody about. What now?","Tell the police within 24 hours",["Leave it, it's only a small scratch","Wait and see if they ring us about it"],"If you can't swap details, report it as soon as you can, and within 24 hours.",0],["dean","Dean","How many points before a ban?","12 in 3 years",["9 in 3 years","20 in 5 years"],"12 within 3 years usually means at least 6 months off the road.",0],["gary","Gary","Delivery in London tomorrow. What does a lorry over 12 tonnes need?","An HGV Safety Permit",["A letter from the customer","A green light on the roof"],"No permit can cost up to \xA3550. It's to do with how much the driver can see.",2],["officer","DVSA stop","How many stars does a lorry need for that London permit?","3",["1","5"],"3 stars, or fewer with the full safety kit fitted.",2],["kyle","Kyle","I had a few pints last night. Up at five. Am I all right?","If you're not sure, don't drive",["Have a strong coffee and get going","You've had a sleep, so you'll be fine"],"Sleep and coffee don't speed it up. Plenty get caught the morning after.",0],["bev","Bev","These new tablets say they might make me drowsy.","Don't drive. Ask a pharmacist",["Open the window and see how it goes","Take half of one before you set off"],"Driving unfit through medicine is the same offence as any other drug.",0],["tc","Traffic Commissioner","How often does your operator's licence come up for renewal?","Every 5 years",["Every year","Every 10 years"],"You confirm it and pay the fee every 5 years, or the licence ends.",1],["tc","Traffic Commissioner","You want more lorries than your licence allows. What comes first?","Apply for a bigger licence",["Buy them, then tell me","Park the extra ones off site"],"Running more than you're allowed is a breach, even for a day.",1],["tc","Traffic Commissioner","Standard licence. How much money must you show for the first lorry?","\xA38,000",["\xA33,100","\xA31,000"],"\xA38,000 for the first and \xA34,500 for each one after.",1],["tc","Traffic Commissioner","And for every extra lorry after that?","\xA34,500",["\xA38,000","\xA31,700"],"\xA34,500 each. \xA31,700 is the figure for a restricted licence.",1],["tc","Traffic Commissioner","Who must be in charge of transport, all the time?","The transport manager",["The accountant","Whoever's in that day"],"They need continuous and effective control, not just a name on the form.",0],["tc","Traffic Commissioner","You want to carry goods for other people. Which licence?","A standard one",["A restricted one","None, under 10 lorries"],"Restricted is for your own goods only.",1],["tc","Traffic Commissioner","How far back does the DVSA score look?","3 years",["6 months","10 years"],"A 3-year rolling period, with recent events counting for more.",1],["tc","Traffic Commissioner","You've moved the lorries to a new yard. Did you ask me first?","Yes, it goes on the licence",["No, it's only just up the road","No, but I did tell the landlord"],"You can only keep lorries at an operating centre that's on your licence.",1],["tc","Traffic Commissioner","One of your drivers was convicted last month. What should I hear?","That you told me within 28 days",["Nothing, it's his problem","That you've sacked him"],"Relevant convictions of the firm and its staff are reported within 28 days.",1],["tc","Traffic Commissioner","What's the most I can do to your licence?","Take it away for good",["Give you a \xA3100 fine","Send you a letter"],"The commissioner can cut it, suspend it or revoke it.",0],["clive","Clive","Let's get a tenth lorry. The licence says 9, but who counts?","No, we apply first",["Fine, hide it round the back","Yes, and swap the discs over"],"The Traffic Commissioner counts. So do DVSA's cameras.",1],["priya","Priya","When did we last check the drivers' licences with DVLA?","It should be every 3 months",["When they joined is enough","Every 5 years is fine for that"],"A ban can happen any day. The driver might not tell you.",0],["shaz","Shaz","Someone's stood behind my lorry while I reverse. All right?","Stop until they're clear",["Beep twice and carry on back","Go back slowly with the hazards on"],"Reversing kills people in yards every year. If you can't see them, stop.",0],["dean","Dean","Visitor's wandering about the yard with no hi-vis.","Get them on the walkway, in hi-vis",["Leave them, they won't be here long","Shout at them to get a move on"],"Keep people and lorries apart. It's the best rule in any yard.",0],["priya","Priya","Ron's hurt his back and he'll be off for two weeks. Do we tell anyone?","Yes, HSE within 15 days",["No, it wasn't serious","Only if he asks us to"],"More than 7 days off after an accident at work gets reported under RIDDOR.",1],["tyler","Tyler","Do lorry drivers really get 5.6 weeks' holiday?","Yes, by law",["Only after 5 years","No, it's 3 weeks"],"28 days for a 5-day week. That can include bank holidays.",0],["clive","Clive","Our insurance ran out on Friday. One more run won't hurt.","Nothing moves until it's sorted",["Only the short ones, then","Use the cover on your own car for now"],"Uninsured is an offence for the driver and the firm, and lorries get seized.",0],["priya","Priya","Harte haven't paid for 60 days and want another load. Do we go?","Payment first, then the load",["Yes, they've always been good for it","Yes, and don't mention the money"],"More haulage firms go under from late payers than from a lack of work.",0],["marek","Marek","Trailer's coupled up. How do I know it's really on?","Tug test, then get out and look",["It made the right noise going on","The light on the dash has gone green"],"Low gear, trailer brakes on, a gentle pull. Then look at the pin and clip.",2],["shaz","Shaz","Found cut ropes on my trailer near Calais. Carry on?","Don't open it. Call the police",["Have a quick look inside yourself","Drive on and check it in Dover"],"People hiding on board can cost you up to \xA310,000 each. And they may need help.",2],["marek","Marek","I've dropped in Lyon. How many extra jobs can I do in France?","1",["3","None"],"Two extra jobs in the EU in 7 days, and only one inside the same country.",2],["officer","DVSA stop","What's the trailer breakaway cable or cut-off for?","It stops a trailer that comes off",["It keeps the trailer's battery charged","It stops people stealing the trailer"],"If the trailer parts from the lorry, its brakes come on by themselves.",2],["gary","Gary","Fridge says plus 2. The paperwork says keep it frozen.","Don't deliver. Ring the customer",["Turn it down and say nothing","Drive faster"],"Once frozen food warms up it can't be refrozen and sold.",2],["imran","Imran","How long does my ADR card last?","5 years",["2 years","10 years"],"5 years, with a refresher and an exam in the last one.",3],["imran","Imran","How much fire extinguisher on a tanker over 7.5 tonnes?","12 kg in total",["2 kg in total","4 kg in total"],"12 kg, and one of them has to be at least 6.",3],["officer","DVSA stop","This is a fuel tanker. What are the numbers on the orange plate for?","What's inside, and the danger",["Which depot the tanker belongs to","How much the tanker weighs when full"],"The top number is the danger. The bottom one is the UN number.",3],["imran","Imran","Which way up is the UN number on the orange plate?","On the bottom",["On the top","It goes on the back only"],"Danger on top, UN number underneath. Petrol is 1203.",3],["tyler","Tyler","Can I have a smoke while Imran fills the tanker?","Not anywhere near it",["Yes, stand behind it","Yes, if it's windy"],"No smoking, flames or phones around loading. The vapour is what lights.",3]];var pe=[{k:"parcel",n:"Parcels",s:"Parcels",d:"kyle",dn:"Kyle",t:7,rev:3.5,c0:4,cf:1.1,tier:0},{k:"flat",n:"Bricks",s:"Bricks",d:"ron",dn:"Ron",t:11,rev:37,c0:120,cf:1.14,tier:0},{k:"box",n:"Groceries",s:"Groceries",d:"dean",dn:"Dean",t:15,rev:300,c0:2200,cf:1.14,tier:0},{k:"fridge",n:"Chilled food",s:"Chilled",d:"gary",dn:"Gary",t:21,rev:3300,c0:38e3,cf:1.135,tier:1},{k:"cont",n:"Containers",s:"Containers",d:"shaz",dn:"Shaz",t:29,rev:35500,c0:52e4,cf:1.13,tier:1},{k:"tank",n:"Fuel tanker",s:"Fuel",d:"imran",dn:"Imran",t:40,rev:42e4,c0:9e6,cf:1.125,tier:2}],es=[60,1400,2e4,18e4,22e5,4e7],jl=[10,25,50,75,100,150,200,250,300,400,500],df=[10,25,50,100],Cn=[{n:"Muddy yard",c:0},{n:"Concrete yard",c:28e3},{n:"Proper depot",c:65e5}],Ti={mick:{n:"Mick",r:"Fitter",c:6e3,t:"Inspects every lorry on time, so none get parked up."},priya:{n:"Priya",r:"Night desk",c:9e4,t:"Keeps the yard earning for 10 hours while you're away, not 2."}},Ei=[{n:"Marlpit",sky:"day"},{n:"Kennet Vale",sky:"eve"},{n:"Harte Docks",sky:"night"}],yn=[["officer","DVSA stop","How long can your driver drive before a 45-minute break?","4 hours 30 minutes",["5 hours 30 minutes","6 hours"],"4 hours 30 of driving, then a 45-minute break."],["officer","DVSA stop","The daily driving limit is 9 hours. How often can it go up to 10?","Twice a week",["Every day","Once a month"],"Two 10-hour days a week, and no more."],["officer","DVSA stop","How long do you keep your drivers' defect reports?","15 months",["3 weeks","6 months"],"Reports with a defect, and the repair record, are kept for 15 months."],["officer","DVSA stop","What's the most a driver can drive in one week?","56 hours",["48 hours","70 hours"],"56 hours in a week, and 90 across any two weeks in a row."],["officer","DVSA stop","And across any two weeks in a row?","90 hours",["112 hours","100 hours"],"It's 90, not double 56. A 56-hour week leaves 34 for the next."],["officer","DVSA stop","How often must you download a driver's card?","At least every 28 days",["Once every 90 days","Once a year"],"Driver cards every 28 days. The lorry's own unit is every 90."],["officer","DVSA stop","Your driver splits the 45-minute break in two. Which way round?","15 minutes, then 30",["30 minutes, then 15","20 minutes, then 25"],"At least 15 first, then at least 30. The order matters."],["officer","DVSA stop","What's a normal daily rest?","11 hours",["8 hours","10 hours"],"11 hours. It can drop to 9, but only 3 times between weekly rests."],["officer","DVSA stop","How long is a full weekly rest?","45 hours",["24 hours","36 hours"],"45 hours. 24 is a reduced one, and the time has to be paid back."],["officer","DVSA stop","How much training keeps a Driver CPC card going?","35 hours every 5 years",["7 hours every 5 years","35 hours every year"],"35 hours in each 5-year period. No card, no driving for a living."],["officer","DVSA stop","What can a 6-axle artic weigh, fully loaded?","44 tonnes",["38 tonnes","50 tonnes"],"44 tonnes is the limit on 6 axles, if the lorry's plate allows it."],["tc","Traffic Commissioner","Your transport manager has left. How long have you got to tell me?","28 days",["3 months","Until the licence renewal"],"Changes like this must be reported within 28 days."],["kyle","Kyle","I've done my walkaround check, boss. From the cab. With a brew.","Get out and walk round it",["Fair enough, it's raining","Do it when you get back"],"The check is done on foot, before the lorry goes on the road."],["kyle","Kyle","The bridge says 12 foot 9. My cab says 13 foot. I reckon it'll go.","Stop. Find another way",["Go through slowly","Let some air out of the tyres"],"If your height is more than the sign, you don't fit."],["bev","Bev","They want 2 more pallets on. I'm at 25.9 tonnes and my limit is 26.","No, leave them behind",["Squeeze one on","Load them over the front axle"],"A pallet is far more than 100 kg. Overloading is on you and the driver."],["dean","Dean","There's an orange light on the dash. It's probably nothing.","Report it. Mick checks it first",["Put some tape over it","See if it goes off by Bristol"],"A fault gets reported and looked at before the lorry leaves."],["gary","Gary","You rang while I was driving, boss. Shall I just pick up next time?","Never. Park up, then ring me",["Yes, but be quick","Only on the motorway"],"Holding a phone at the wheel is 6 points and a \xA3200 fine."],["marek","Marek","I finished at ten to ten last night. Can I start at five?","No, you need at least 9 hours off",["Yes, if you feel fine","Yes, with a long break later"],"9 hours is the shortest daily rest. That makes it 06:50 at the earliest."],["shaz","Shaz","It's a heavy load, it won't slide. Do I need the straps?","Yes, strap every load",["No, the weight holds it","Only if it's windy"],"Heavy loads shift too. Brake hard and an unstrapped one keeps going."],["imran","Imran","I've lost my tacho card. Am I off the road?","Use printouts and order a new one today",["Use Ron's card for now","Just write it down when you're back"],"You can drive for up to 15 days on printouts. Never on someone else's card."],["clive","Clive","That inspection we missed. Just write last month's date on the sheet.","No. We do a real one",["Fine, just this once","Get Mick to sign it"],"False records can cost the licence and end your career."],["tyler","Tyler","My mate says he'll lend us his operator licence disc. Handy, eh?","No. Discs can't be lent",["Great, how much?","Only for the weekend"],"Lending a licence is illegal. Both firms could lose theirs."],["mick","Mick","Tyre's got cords showing. You want it back out today?","Not until there's a new tyre on",["One more run, then change it","Swap it to the back"],"Cords showing means the lorry is stopped on the spot, with points for the driver."],["officer","DVSA stop","What does a driver do first thing, before pulling away?","A walkaround check",["Warm up the engine","Ring the customer"],"Every day, before the first journey. Write down any faults."],...uf],Ql=[{t:"Send the van out 3 times",f:n=>n.n.sent,g:3},{t:"Get Parcels to level 5",f:n=>n.r[0].l,g:5},{t:"Hire Kyle to drive for you",f:n=>n.r[0].d,g:1,go:"team"},{t:"Open bay 2",f:n=>n.r[1].l?1:0,g:1},{t:"Get Parcels to level 10",f:n=>n.r[0].l,g:10},{t:"Get a lorry inspected",f:n=>n.n.insp||n.mick,g:1},{t:"Hire Ron",f:n=>n.r[1].d,g:1,go:"team"},{t:"Take a contract",f:n=>n.n.con+(n.con?1:0),g:1,go:"jobs"},{t:"Answer someone in your yard",f:n=>n.n.right+n.n.wrong,g:1},{t:"Get Bricks to level 10",f:n=>n.r[1].l,g:10},{t:"Open bay 3",f:n=>n.r[2].l?1:0,g:1},{t:"Hire Mick the fitter",f:n=>n.mick,g:1,go:"team"},{t:"Tap \xD71 to buy more levels at once",f:n=>n.n.buy||0,g:1},{t:"Sort out trouble in the yard",f:n=>n.n.tb||0,g:1},{t:"Get Parcels to level 25",f:n=>n.r[0].l,g:25},{t:"Concrete the yard",f:n=>n.tier,g:1,go:"yard"},{t:"Open bay 4",f:n=>n.r[3].l?1:0,g:1},{t:"Get 5 answers right",f:n=>n.n.right,g:5},{t:"Hire Dean",f:n=>n.r[2].d,g:1,go:"team"},{t:"Swap two drivers over",f:n=>n.n.swap,g:1,go:"team"},{t:"Get Groceries to level 25",f:n=>n.r[2].l,g:25},{t:"Hire Priya for the night desk",f:n=>n.priya,g:1,go:"team"},{t:"Finish 5 contracts",f:n=>n.n.con,g:5,go:"jobs"},{t:"Buy some kit for the yard",f:n=>Object.keys(n.kit||{}).length,g:1,go:"yard"},{t:"Open bay 5",f:n=>n.r[4].l?1:0,g:1},{t:"Get Chilled to level 25",f:n=>n.r[3].l,g:25},{t:"Hire Shaz",f:n=>n.r[4].d,g:1,go:"team"},{t:"Build a proper depot",f:n=>n.tier,g:2,go:"yard"},{t:"Get 10 answers right",f:n=>n.n.right,g:10},{t:"Open bay 6",f:n=>n.r[5].l?1:0,g:1},{t:"Hire Imran",f:n=>n.r[5].d,g:1,go:"team"},{t:"Get every lorry to level 25",f:n=>n.r.filter(t=>t.l>=25).length,g:6},{t:"Sell up and start a bigger yard",f:n=>0,g:1,go:"yard"}],te=[{k:"kyle",n:"Kyle",sp:5,ca:1,lic:"C",p:"Quick, but DVSA stop him a lot"},{k:"ron",n:"Ron",sp:1,ca:5,lic:"CE",p:"Slow and spotless"},{k:"dean",n:"Dean",sp:3,ca:4,lic:"CE",p:"Reports every fault"},{k:"gary",n:"Gary",sp:4,ca:2,lic:"CE",p:"Customers love him: double trust",tr:2},{k:"shaz",n:"Shaz",sp:4,ca:4,lic:"CE",p:"Quick and tidy"},{k:"imran",n:"Imran",sp:3,ca:5,lic:"CE",adr:1,p:"Never late, whatever happens",ot:1},{k:"bev",n:"Bev",sp:3,ca:3,lic:"CE",p:"Gets 20% more for every contract",pay:1.2,need:4},{k:"marek",n:"Marek",sp:5,ca:3,lic:"CE",adr:1,p:"Overnight jobs pay half as much again",nt:1.5,need:10}],Hr=["Avonmead Foods","Kennet Builders","Brightwater Stores","Severn Steel","Ridgeway Farms","Portway Freight"],ti=[["Online orders","safe rush",[0,2],2],["Flat-pack furniture","safe",[0,2],2],["Machine parts","risky rush",[0,1],3],["Roof tiles","safe risky",[1],1],["Steel beams","risky",[1,4],3],["Scaffolding","safe risky",[1],1],["Hospital supplies","rush",[0,2,3],2],["Bottled water","safe",[2,3],0],["Fresh milk","rush",[2,3],4],["Frozen chips","safe risky",[3],0],["Christmas turkeys","rush risky",[2,3],4],["Festival staging","rush risky",[0,1,4],5],["Shipping containers","safe risky",[4],5],["Paper reels","safe",[2,4],5],["Heating oil","risky rush",[5],4],["Aviation fuel","risky",[5],5],["Vegetables","safe rush",[0,1,2,3],4],["Paving slabs","safe rush",[0,1],1]],th=["Glasgow","Leeds","Hull","Norwich","Dover","Plymouth","Holyhead","Carlisle","Derby","Preston","Lincoln","Cardiff"],eh={Glasgow:380,Leeds:210,Hull:220,Norwich:220,Dover:180,Plymouth:140,Holyhead:230,Carlisle:290,Derby:130,Preston:200,Lincoln:180,Cardiff:60},ff=[3,14,15,24,26,28],Rn={safe:{n:"Safe",d:"Steady money, double trust, and more work sooner.",D:90,secs:90,gap:40,st:[[.5,.2]]},risky:{n:"Risky",d:"Heavy load on a busy road. DVSA will be interested.",D:135,secs:228,gap:110,st:[[.3,.8],[.65,.7]]},rush:{n:"Rush",d:"Late means less than half the money.",D:95,lim:98,secs:132,gap:75,st:[[.5,.5]]}};var le=28*Math.PI/180,ns=44*Math.PI/180,mf=5.5,Lt=mf/Math.cos(le),Xs=new P(Math.sin(le),0,Math.cos(le)),ih=new P(Math.cos(le),0,-Math.sin(le)),gf=2.9,rh=(n,t,e)=>{let i=e>0?Math.PI/2-le:Math.PI/2+le,s=n-t*Math.tan(i/2);return{A0:s,A1:s+t*i,R:t,sg:e,x:s+t*Math.sin(i),z:e*(t-t*Math.cos(i)),dx:e*Xs.x,dz:e*Xs.z}},Xr=rh(12.2,4.4,1),sh=rh(12.2,3.7,-1),Wr=rh(12.2+gf/Math.cos(le),4.4,1),_e=Xr.x*ih.x+Xr.z*ih.z+gf/2,nh=n=>n<3?sh:Xr,ei=n=>new P().addScaledVector(Xs,-n*Lt),Xt=(n,t,e=0)=>new P().addScaledVector(ih,n).addScaledVector(Xs,t).setY(e);function sc(n,t,e,i){if(n>=i.A1||t){let s=n-i.A1;e.x=i.x+i.dx*s,e.z=i.z+i.dz*s}else if(n<=i.A0)e.x=n,e.z=0;else{let s=(n-i.A0)/i.R;e.x=i.A0+i.R*Math.sin(s),e.z=i.sg*(i.R-i.R*Math.cos(s))}return e}var wx={day:{sun:"#ffedcc",si:2.7,sky:"#bcd9ff",gr:"#8fa56f",hi:.7,pos:[-14,26,16],grass:"#74ad3c",g2:"#67a034",bg:"#74ad3c",tr:["#4f9a3d","#5fab46","#458a3a"],exp:.92},eve:{sun:"#ffb35c",si:3.1,sky:"#c9b2c4",gr:"#a07a48",hi:.6,pos:[-24,15,12],grass:"#a3a64b",g2:"#959a42",bg:"#a3a64b",tr:["#c9822f","#b5662c","#8f9a3c"],exp:1},night:{sun:"#9db8ff",si:1.25,sky:"#6f8ad0",gr:"#2c3a55",hi:.95,pos:[-12,26,8],grass:"#2f5a55",g2:"#2a524e",bg:"#2f5a55",tr:["#24504a","#2c5d52","#1f4640"],exp:1.05,lit:1}},pf=[{y:"#9c7548",y2:"#85613a",road:"#8a673f",line:null},{y:"#a3a8a9",y2:"#959a9c",road:"#646b73",line:"#ffffff"},{y:"#4d545e",y2:"#59616b",road:"#3a414b",line:"#ffd21f"}],rc=class{constructor(t){this.r=new ja({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.pr=Math.min(2,window.devicePixelRatio||1),this.r.setPixelRatio(this.pr),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=ta,this.r.toneMapping=la,this.s=new Wi;let e=new Gs(this.r);this.s.environment=e.fromScene(new tc,.04).texture,this.s.environmentIntensity=.28,this.cam=new Ne(16,1,10,400),this.hemi=new Rr("#fff","#888",1),this.sun=new Pr("#fff",3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,this.s.add(this.hemi,this.sun,this.sun.target),this.world=new Ge,this.s.add(this.world),this.v=[],this.bays=[],this.sched=[],this.T=0,this.view={n:2,pan:0,w:0,cv:null},this.pads={t:110,b:150},this.poofs=[],this.ray=new Dr,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches;let i=new _i(.5,1);this.poofM=new xi(i,new tn({color:"#fff",roughness:1,transparent:!0,opacity:.9}),70),this.poofM.count=0,this.poofM.frustumCulled=!1,this.s.add(this.poofM),this.air=new xi(new _i(.5,0),new Nn({color:"#fff"}),260),this.air.count=0,this.air.frustumCulled=!1,this.s.add(this.air),this.airP=Array.from({length:260},()=>[Math.random(),Math.random(),Math.random(),.6+Math.random()*.8,Math.random()*6.28]),this.props={},this.wx="",this.smk=0}site(t){this.sk=t;let e=wx[t],i=this.S=this.wx==="snow"?{...e,...t==="night"?{grass:"#8fa3c4",g2:"#8297b8",bg:"#8fa3c4",tr:["#9fb2cf","#7d93b5","#6f87a8"],exp:1}:{grass:"#e6edf3",g2:"#dbe5ee",bg:"#e6edf3",tr:["#dfe9ee","#c3d6d8","#a9c4bf"],sun:"#fff3e4",si:2.1,exp:.86},snow:1}:e;this.s.background=new Ot(i.bg),this.sun.color.set(i.sun),this.sun.intensity=i.si,this.hemi.color.set(i.sky),this.hemi.groundColor.set(i.gr),this.hemi.intensity=i.hi,this.r.toneMappingExposure=i.exp}clear(t){t.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map&&e.material.dispose())}),t.removeFromParent()}build(t){this.stat&&this.clear(this.stat);let e=this.stat=new Ge;this.world.add(e);let i=this.S,s=t.tier,r=i.snow?{y:s?"#cfd7de":"#ded9d2",y2:s?"#c3ccd4":"#c4b7a6",road:s?"#98a2ac":"#a8998a",line:pf[s].line&&"#f4f7fa"}:pf[s],o=new Ue,a=(m,y,g,f,w,T,v)=>{let C=Xt((m+y)/2,(g+f)/2);o.box(C.x,w-.1,C.z,y-m,.2,f-g,T,{ry:le,r:0,flat:1,m:v})},c=-6.75*Lt,l=2.6*Lt;o.box(0,-.35,0,190,.4,190,i.grass,{r:0,flat:1});let h=7,u=()=>(h=h*16807%2147483647)/2147483647;for(let m=0;m<26;m++){let y=Xt(-46+u()*100,-62+u()*90);o.cyl(y.x,-.145,y.z,2+u()*5,.02,i.g2,{n:14,flat:1})}if(a(-6.3,_e+3.3,c-20,l+16,-.01,r.y),a(_e-2.95,_e+2.95,c-40,l+40,.02,r.road),s===0){for(let m=0;m<34;m++){let y=Xt(-1+u()*15,c+u()*(l-c));o.cyl(y.x,0,y.z,.5+u()*1.5,.03,r.y2,{n:12,flat:1})}for(let[m,y,g]of[[6.4,1.2,1.1],[7.4,-.62,.8],[5.2,-1.62,.9],[7,-2.4,1],[5.8,-3.5,1],[7.6,-4.6,.8]]){let f=Xt(m,y*Lt);o.add(new Jn(g,g,.03,24).scale(1.5,1,.8),f.x,.03,f.z,"#7d98a8",{m:"g",flat:1,ry:le})}for(let m of[-2.2,-.7,.7,2.2])for(let y=0;y<30;y++){let g=Xt(_e+m+u()*.2,c-10+y*2.4);o.box(g.x,.035,g.z,.42,.02,1.9,"#836443",{ry:le,r:0,flat:1})}}else{for(let m of[-3,3])a(_e+m-.09,_e+m+.09,c-40,l+40,.05,"#e9ecee");for(let m=0;m<34;m++)a(_e-.08,_e+.08,c-30+m*3.4,c-30+m*3.4+1.5,.035,"#ffffff");for(let m=0;m<7;m++){let y=ei(m-.5);m<7&&o.box(y.x+4.7,.02,y.z,7.8,.03,.13,r.line,{r:0,flat:1})}for(let m=0;m<6;m++){let y=ei(m),g=Bn(String(m+1),{c:r.line,h:1.25});g.rotation.order="YXZ",g.rotation.y=le,g.rotation.x=-Math.PI/2;let f=Xt(_e-3.85,-m*Lt+1.9);g.position.set(f.x,.05,f.z),e.add(g)}}for(let m=0;m<40;m++){let y=c-14+m*2.1,g=Xt(_e+3.7,y),f=s===0?1:1.7;if(o.box(g.x,f/2,g.z,.12,f,.12,s===0?"#8a6a48":"#8d969f",{ry:le,r:0}),s===0)for(let w of[.45,.85]){let T=Xt(_e+3.7,y+1.05);o.box(T.x,w,T.z,.07,.14,2.1,"#a07d55",{ry:le,r:0})}else for(let w of[.35,.8,1.25,1.65]){let T=Xt(_e+3.7,y+1.05);o.box(T.x,w,T.z,.04,.05,2.1,"#aab2ba",{ry:le,r:0})}}if(s===2)for(let m=0;m<26;m++){let y=Xt(_e+4.6,c-6+m*2.6);o.box(y.x,.4,y.z,1,.9,2.2,i.tr[1],{ry:le,r:.3,s:3})}let d=[];for(let m=0;m<150&&d.length<78;m++){let y=u()<.55,g=y?_e+6.8+u()*34:-11-u()*34,f=-66+u()*96;if(d.every(w=>Math.hypot(w[0]-g,w[1]-f)>3)){d.push([g,f]);let w=Xt(g,f),T=2.6+u()*2.6,v=cf(T,i.tr[m%3]);for(let C in v.p)for(let A of v.p[C])A.translate(w.x,-.15,w.z),o.p[C].push(A)}}if([[24,-8],[31,-22],[-24,-20],[-30,2],[27,8]].forEach(([m,y],g)=>{let f=Xt(m,y),w=["#f1e6d2","#d9b49a","#e6e0d6"][g%3];o.box(f.x,1.4,f.z,4,2.8,3.4,w,{r:.05}),o.add(new Jn(.1,2.9,1.8,4),f.x,3.6,f.z,"#a8543c",{ry:Math.PI/4}),o.box(f.x+.6,1.6,f.z+1.72,.8,.8,.05,i.lit?"#ffe9a8":"#6d8296",{r:0,m:i.lit?"e":"g",flat:i.lit})}),this.office(o,e,s),this.shop(o,e,s,t.mick),i.lit||s===2)for(let[m,y]of[[_e+3.7,.6],[_e+3.7,-1.9],[_e+3.7,-4.4]]){let g=Xt(m,y*Lt);o.cyl(g.x,3,g.z,.09,6,"#5d6670",{n:8});let f=Xt(m-.7,y*Lt);if(o.box(f.x,6,f.z,1.7,.16,.4,"#5d6670",{ry:le,r:.04}),o.box(f.x,5.9,f.z,1.2,.06,.32,"#fff3c4",{ry:le,r:0,m:i.lit?"e":"m",flat:1}),i.lit){let w=new qi("#ffd99a",60,16,1.8),T=Xt(m-1.6,y*Lt);w.position.set(T.x,5,T.z),e.add(w)}}this.kit(o,e,t.kit||{},s);let p=o.build();p.children.forEach(m=>{m.receiveShadow=!0}),e.add(p)}kit(t,e,i,s){let r=(o,a)=>{let c=Xt(o,a*Lt);return[c.x,c.z]};if(i.grit){let[o,a]=r(_e-4.3,-5.55);t.box(o,.5,a,1.7,.9,1.1,"#ffcc00",{ry:le,r:.12}),t.box(o,1.02,a,1.8,.2,1.2,"#e0a800",{ry:le,r:.08});let c=Bn("GRIT",{c:"#0d1b38",h:.5});c.rotation.y=le;let l=Xt(_e-4.3,-5.55*Lt+.57);c.position.set(l.x,.52,l.z),e.add(c)}if(i.spill){let[o,a]=r(5.6,1.95);t.box(o,.62,a,.85,1.15,.8,"#ffcc00",{ry:le,r:.1}),t.box(o,1.24,a,.92,.14,.88,"#2b3038",{ry:le,r:.05});let c=Bn("SPILL KIT",{c:"#0d1b38",h:.2});c.rotation.y=le;let l=Xt(5.6,1.95*Lt+.42);c.position.set(l.x,.8,l.z),e.add(c)}if(i.fence)for(let o of[1.9,-.9,-3.4,-6]){let[a,c]=r(_e+3.7,o);t.cyl(a,2.6,c,.09,5.2,"#5d6670",{n:8}),t.box(a-.35,5.1,c,.75,.24,.26,"#f4f6f8",{r:.05}),t.box(a-.78,5.1,c,.12,.2,.2,"#16202e",{m:"g",r:.03}),t.box(a,5.45,c,.5,.14,.4,"#fff3c4",{m:"e",r:.03,flat:1})}if(i.height){let[o,a]=r(_e-3.4,1.75);for(let h of[-1.5,1.5]){let u=Xt(_e-3.4+h,1.75*Lt);t.cyl(u.x,2.2,u.z,.08,4.4,"#5d6670",{n:8})}t.box(o,4.4,a,3.3,.34,.12,"#ffcc00",{ry:le,r:.03});let c=Bn("CHECK YOUR HEIGHT",{c:"#0d1b38",h:.27});c.rotation.y=le;let l=Xt(_e-3.4,1.75*Lt+.08);c.position.set(l.x,4.4,l.z),e.add(c)}}weather(t,e){if(t===this.wx)return;let i=t==="snow"!=(this.wx==="snow");if(this.wx=t,!!i){this.site(this.sk),this.build(e);for(let s=0;s<6;s++)this.bay(s,e);this.people(e)}}mark(t,e){let i=this.v[t];if(!i||i.mk===e||(i.mk=e,i.fx&&(this.clear(i.fx),i.fl&&this.clear(i.fl),i.fx=i.fl=null),!e||e==="wind"||e==="sick"||e==="inq"))return;let s=new Ue,r=pe[t].k;if(e==="bridge"){let c={flat:[4.4,2.5,1.2],box:[4,3.35,2.34],fridge:[6.3,3.68,2.34],cont:[6.3,3.66,2.3]}[r]||[2.6,3,2.3],[l,h,u]=c,d=r==="cont"?"#1e9bd7":r==="flat"?"#ffcc00":"#f4f6f8";if(r==="flat")s.box(l-1.2,h+.45,.5,2.4,.24,.26,d,{m:"g",rz:.7,ry:.5}),s.box(l-2.6,1.98,-.3,1.3,.22,.24,d,{m:"g",ry:1});else{s.box(l,h+.03,0,1.9,.12,u*.92,"#1b2027",{r:.02});for(let[p,m,y,g,f]of[[-.95,-.62,.2,.9,1],[-.8,.1,-.15,1.15,1.15],[-1,.75,-.3,.75,.95],[.75,-.4,.3,-.5,.8],[.6,.6,-.2,-.8,.7]])s.box(l+p,h+.38,m,f,.07,.62,d,{rx:y,rz:g,r:.01});for(let p=0;p<5;p++)s.box(l-.6+p*.32,h+.12,-.7+p*37%5*.34,.5,.05,.12,"#8d969f",{ry:p,rz:.4,r:0})}}if(e==="theft"&&(r==="flat"?0:1)){let h=i.len>8?3:2.2;for(let u of[-1,1])s.box(h,2.1,u*(2.36/2+.03),1.5,1.7,.03,"#15191f",{r:0}),s.box(h+.86,1.75,u*(2.36/2+.18),.5,1.4,.05,"#d5dbe0",{ry:.5*u,r:.01}),s.box(h-.3,1.5,u*(2.36/2-.02),.7,.5,.12,"#c99a62",{r:.02})}i.fx=s.build(),i.body.add(i.fx);let o=new Ue,a=i.len>8?7.4:i.len;for(let c of[-1,1])o.box(-.1,1.15,c*.95,.14,.26,.34,"#ff9d1c",{m:"e",r:.03,flat:1});i.fl=o.build(),i.body.add(i.fl),i.fx.traverse(c=>c.userData.v=t),i.fl.traverse(c=>c.userData.v=t)}prop(t,e,i=0){let s=this.props;if(!!s[t]==!!e)return;if(!e){this.clear(s[t]),delete s[t];return}let r=new Ge;if(t==="spill"){let o=Xt(8.6,-1.05*Lt);for(let[a,c,l,h]of[[0,0,1.5,"#262b36"],[1.3,.7,.95,"#2f3547"],[-1.25,.55,1,"#2a2f3c"],[.4,-1.2,.8,"#33334d"],[2.3,1.5,.5,"#262b36"]]){let u=new oe(new Tr(l,28),new tn({color:h,roughness:.12,metalness:.35,polygonOffset:!0,polygonOffsetFactor:-3}));u.rotation.x=-Math.PI/2,u.position.set(o.x+a,.075+l*.004,o.z+c),u.receiveShadow=!0,r.add(u)}for(let[a,c]of[[-2.1,1.5],[2.9,-.5],[.2,2.1]]){let l=new Ue;l.cyl(0,.4,0,.24,.75,"#ff7a1a",{r2:.05,n:12}),l.box(0,.05,0,.55,.08,.55,"#ff7a1a",{r:.02}),l.cyl(0,.48,0,.16,.14,"#fff",{r2:.12,n:12});let h=l.build();h.position.set(o.x+a,0,o.z+c),r.add(h)}}if(t==="boxes"){let o=ei(i);[[2.7,2.5,.4],[4.3,3.4,1.1],[5.7,2.2,.1],[7,3.3,.7],[8.3,2.1,.2],[8.8,3.7,.9]].forEach(([a,c,l],h)=>{let u=hf();u.position.set(o.x+a,0,o.z+c),u.rotation.y=l,u.userData.b=h,r.add(u)})}if(t==="police"||t==="dvsa"){let o=lf(t),a=Xt(_e-4.4,.62*Lt);o.position.copy(a),o.rotation.y=le+Math.PI/2,r.add(o),r.userData.fl=o.userData.fl,this.poof(a.clone(),8,"#ffffff",.9)}this.world.add(r),s[t]=r}goto(t){this.c0!==void 0&&(this.view.pan=-t*Lt+1.2-this.c0)}boxNear(t,e){let i=this.props.boxes;if(!i)return-1;let s=-1,r=46;return i.children.forEach((o,a)=>{if(!o.visible)return;let[c,l]=this.scr(o.position.x,.5,o.position.z),h=Math.hypot(c-t,l-e);h<r&&(r=h,s=a)}),s}boxHit(t){let e=this.props.boxes&&this.props.boxes.children[t];return!e||!e.visible?null:(e.visible=!1,this.poof(e.position.clone(),6,"#f3e3c4",.8),this.scr(e.position.x,1,e.position.z))}boxSkip(t){let e=this.props.boxes;e&&e.children.forEach((i,s)=>{s<t&&(i.visible=!1)})}drift(t){let e=this.wx,i=this.air;if(!e||this.calm){i.count=0;return}let s=e==="snow",r=s?260:70,o=this.view.w||24,a=Xt(6,this.view.cv||0),c=new Qt,l=new Qe,h=new He,u=o*1.5;i.count=r;let d=new Ot;for(let p=0;p<r;p++){let m=this.airP[p];s?(m[1]-=t*.16*m[3],m[0]+=t*.018):(m[0]+=t*.62*m[3],m[1]-=t*.05,m[4]+=t*7),m[0]-=Math.floor(m[0]),m[1]-=Math.floor(m[1]);let y=a.x+(m[0]-.5)*u+Math.sin(this.T*1.3+m[4])*.3,g=m[1]*(s?13:7)+.2,f=a.z+(m[2]-.5)*u*1.5,w=s?.16+.13*m[3]:.2;h.set(m[4],m[4]*.7,0),l.setFromEuler(h),c.compose(new P(y,g,f),l,s?new P(w,w,w):new P(w*2,w*.35,w*1.2)),i.setMatrixAt(p,c),i.setColorAt(p,d.set(s?"#ffffff":["#d8892f","#8a9a3c","#c4602e"][p%3]))}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}office(t,e,i){let s=Xt(1.6,-6.7*Lt),r=s.x,o=s.z,a=this.S.lit,c=a?"#ffe9a8":"#7fb4d8",l=a?"e":"g";if(i===0){t.box(r,1.45,o,6.4,2.5,3,"#d8d2c2",{r:.08}),t.box(r,2.78,o,6.7,.2,3.3,"#8b8f8c",{r:.04});for(let d of[-1.9,.2])t.box(r+d,1.75,o+1.52,1.3,.9,.06,c,{m:l,r:.02,flat:a});t.box(r+2.2,1.3,o+1.52,.95,1.9,.07,"#4f6f8f",{r:.03}),t.box(r+2.2,.2,o+2,1.4,.35,.9,"#8a6a48",{r:.02});for(let d of[-2.8,2.8])t.box(r+d,.15,o,.4,.4,2.8,"#8d8d88",{r:.02})}else if(i===1){t.box(r,2.6,o,8,5.2,4,"#b5654a",{r:.06}),t.box(r,5.3,o,8.4,.35,4.4,"#e8e4da",{r:.05});for(let d of[1.6,3.9])for(let p of[-2.8,-.95,.95,2.8])d<2&&p===.95||(t.box(r+p,d,o+2.02,1.2,1.15,.06,c,{m:l,r:.02,flat:a}),t.box(r+p,d-.68,o+2.06,1.4,.14,.16,"#e8e4da",{r:.02}));t.box(r+.95,1.15,o+2.02,1.2,2.2,.08,"#1f3a5f",{r:.03}),t.box(r+.95,2.45,o+2.5,1.9,.14,1.1,"#ffcc00",{r:.03})}else{t.box(r,3.4,o,9,6.8,4.4,"#27466e",{m:"g",r:.08});for(let d=0;d<3;d++)for(let p=0;p<6;p++)t.box(r-3.6+p*1.44,1.35+d*2.15,o+2.22,1.28,1.8,.08,a&&(p*3+d)%4?"#ffe9a8":"#9fd0ee",{m:a&&(p*3+d)%4?"e":"g",r:.03,flat:a});t.box(r,6.95,o,9.4,.34,4.8,"#f4f6f8",{r:.06}),t.box(r,0+2.45,o+2.9,3.4,.18,1.5,"#ffcc00",{r:.04});for(let d=0;d<3;d++)t.box(r-2.8+d*2.8,7.3,o,2.2,.1,2.6,"#1c3557",{rx:.25,m:"g",r:.02})}let h=[3.3,6,7.9][i],u=Bn(this.siteName||"MARLPIT",{c:"#0d1b38",bg:"#ffcc00",h:[.95,1.15,1.35][i],pad:.7});u.position.set(r-(i?0:.7),h+.1,o+(i?2.1:1.3)),e.add(u),t.box(r-(i?0:.7),h-.5,o+(i?2:1.2),.1,.8,.08,"#5d6670",{r:0})}shop(t,e,i,s){let r=Xt(2.2,1.42*Lt),o=r.x,a=r.z,c=["#8f7358","#8fa3b3","#f2f4f6"][i];if(t.box(o-1.6,1.9,a,5.4,3.8,4.2,c,{r:.05}),t.box(o-1.6,3.9,a,5.8,.26,4.6,["#6f4b38","#5b7186","#1d3a63"][i],{r:.05}),t.box(o+1.12,1.5,a,.08,2.8,2.9,"#2c323a",{r:.02}),t.box(o+1.15,3.05,a,.12,.3,3.1,"#ffcc00",{r:.02}),i)for(let h=0;h<8;h++)t.box(o-4+h*.68,1.9,a+2.12,.06,3.5,.04,i===1?"#7e93a4":"#dfe4e9",{r:0});for(let[h,u]of[[2,1.75],[2.35,1.75],[2,-1.7]])t.cyl(o+h-.2,.35,a+u,.3,.7,["#d14b3a","#2f7dd1","#d14b3a"][h>2.2?1:0],{n:14});for(let h=0;h<3;h++)t.cyl(o+1.9,.16+h*.3,a+2.7,.46,.28,"#1f2227",{n:16});let l=Bn("WORKSHOP",{c:"#fff",h:.62});l.position.set(o-1.6,2.9,a+2.14),e.add(l)}shed(t,e){let i=e.tier,s=new Ge,r=new Ue,o=this.S.lit,a=mf-.06;if(!e.r[t].l){let c=i>0?"#aeb3b6":"#937250";r.box(-2.4,.06,0,4.6,.12,a-.4,c,{r:.02});for(let[l,h]of[[-.2,-2],[-.2,2],[-4.4,2],[-4.4,-2]])r.cyl(l,.42,h,.2,.75,"#ff7a1a",{r2:.05,n:12}),r.box(l,.1,h,.5,.08,.5,"#ff7a1a",{r:.02}),r.cyl(l,.5,h,.135,.14,"#fff",{r2:.1,n:12});return r.box(-2.4,.42,-.5,1.1,.7,1.1,"#c99a62",{r:.03}),r.box(-3.2,.32,.7,1.3,.5,.9,"#d8743f",{r:.03}),s.add(r.build()),s}if(this.S.snow){let c=[3.62,4.22,4.9][i];r.box(-2.65,c,0,i?4.7:5,.24,a-.3,"#f7fafc",{r:.1,rz:i?0:.05})}if(i===0){let c=t%2?"#a8674a":"#9a7a5c";r.box(-2.6,1.65,0,4.9,3.3,a,c,{r:.03});for(let l=0;l<9;l++)r.box(-.13,1.65,-2.4+l*.6,.07,3.2,.08,"#7d5a44",{r:0});r.box(-2.6,3.45,0,5.4,.2,a+.1,"#7b4a35",{rz:.05,r:.03});for(let l=0;l<8;l++)r.box(-4.9+l*.68,3.58-0+(l-3.5)*.034,0,.1,.08,a,"#925b42",{r:0});r.box(-.08,1.55,0,.14,2.7,3,"#5b4636",{r:.03});for(let l=0;l<5;l++)r.box(0,.5+l*.5,0,.05,.4,2.8,l%2?"#8d6f55":"#9d7d60",{r:.01});r.box(-1.2,3.7,1.4,1.3,.06,1.2,"#8d9aa3",{rz:.05,r:.01})}else{let c=i===1?"#8fb0cc":"#f3f5f7",l=i===1?"#4f6f8d":"#16305a",h=i===1?3.9:4.5;r.box(-2.7,h/2,0,5.1,h,a,c,{r:.03});for(let u=0;u<8;u++)r.box(-.13,h/2,-2.45+u*.7,.05,h-.1,.06,i===1?"#7d9fbd":"#e2e7ec",{r:0});if(r.box(-2.7,h+.1,0,5.3,.3,a+.02,l,{r:.04}),r.box(-2.7,h+.28,0,4.8,.06,a-.5,i===1?"#a9b9c6":"#c9d1d9",{r:0}),i===2){r.box(-.1,h-.75,0,.12,.26,a,"#ffcc00",{r:0});for(let u of[-1.3,1.3]){r.box(-3.2,h+.5,u,2.6,.08,1.9,"#1c3557",{rz:.16,m:"g",r:.02});for(let d=-1;d<2;d++)r.box(-3.2+d*.8,h+.555+d*.13,u,.04,.02,1.9,"#8fb0d6",{rz:.16,r:0})}}else r.box(-3,h+.55,.9,1.2,.6,1.2,"#c9d2d9",{r:.06});r.box(-.06,1.65,0,.14,3,3.1,"#2a313b",{r:.04});for(let u=0;u<7;u++)r.box(0,.5+u*.4,0,.05,.32,2.8,i===1?"#dfe5ea":"#ffcc00",{r:.01,m:"g"});for(let u of[-1.75,1.75])r.box(.02,.55,u,.2,.8,.3,"#1b1f26",{r:.05});for(let u of[-1.75,1.75])r.box(0,3,u,.12,.24,.3,"#3ddc84",{m:"e",r:.04,flat:1})}return s.add(r.build()),s}bay(t,e){this.bays[t]&&this.clear(this.bays[t]);let i=this.shed(t,e);i.position.copy(ei(t)),this.world.add(i),this.bays[t]=i}veh(t,e){let i=this.v[t];i&&this.clear(i.g);let s=of(pe[t].k,e),r=new Ge;if(r.add(s.body),s.tract&&r.add(s.tract),this.world.add(r),this.S.lit){let o=this.beam();(s.tract||s.body).add(o),o.position.set(s.tract?2.35:s.len,.85,0)}this.v[t]={...s,g:r,i:t,hop:0,lag:i?i.lag:0,next:i?i.next:null},r.traverse(o=>o.userData.v=t),this.pose(t,.15,0),i&&i.mk&&this.mark(t,i.mk)}beam(){let t=new Ge;for(let e of[-1,1]){let i=new oe(new Er(1.1,5,16,1,!0),new Nn({color:"#fff0b8",transparent:!0,opacity:.16,depthWrite:!1,blending:Lr,side:pn}));i.rotation.z=Math.PI/2,i.position.set(2.5,-.1,e*.84),t.add(i)}return t}drop(t){this.v[t]&&(this.clear(this.v[t].g),this.v[t]=null)}pose(t,e,i,s){let r=this.v[t],o=s?Wr:nh(t),a=ei(t),c={},l={};sc(e+r.r,i,c,o),sc(e+(r.tract?r.king:r.f),i,l,o);let h=Math.atan2(l.z-c.z,l.x-c.x);if(r.body.rotation.y=-h,r.body.position.set(a.x+c.x-Math.cos(h)*r.r,0,a.z+c.z-Math.sin(h)*r.r),r.tract){let u=sc(e+r.f,i,{},o),d=Math.atan2(u.z-l.z,u.x-l.x);r.tract.rotation.y=-d,r.tract.position.set(a.x+l.x,0,a.z+l.z)}r.ax=a.x+(c.x+l.x)/2,r.az=a.z+(c.z+l.z)/2,r.sx=e}trip(t,e,i){let s=this.v[t];if(i===0&&this.sched[t]&&!s.home&&s.lag>0){s.next=[e,this.T];return}s.next=null,i>0&&(s.lag=0);let r=Math.max(this.view.n,t+1),o=this.v[t],a=nh(t),c=a.A1-(t<3?t*Lt+20:(r-t)*Lt+15),l=Wr.A1+t*Lt+18,h=a.A1-o.r+.5,u=o.tract?2.1:1.5,d=i>0?0:.65,p=d+u+.25+.9,m=15,y=e-p-.15;(l+h-c)/m>y&&(m=Math.min(46,(l+h-c)/y));let f={t0:this.T-i,Tt:e,ld:d,ta:.9,v:m,end:l,top:c,stop:h,rv:u,d:0,b:0};f.to=f.ta/2+l/m,f.ti=(h-c)/m+.45;let w=Math.max(0,e-(d+f.to+f.ti+.25+u));this.sched[t]=f,o.lag=0;let T=(v,C,A)=>{for(let I=C;I<A;I+=.17){let L=this.at(t,I);if(L)for(let S=0;S<6;S++){if(S===t||!this.v[S])continue;let b=this.at(S,I);if(b&&(L.r||b.r)&&this.close(L,b))return!1}}return!0};if(i===0){for(let v=0;v<16&&v*.3<=w*.6&&(f.d=v*.3,!T(0,f.t0+d+f.d,f.t0+d+f.d+f.to));v++);for(let v=0;v<30&&v*.3<=w-f.d;v++){f.b=v*.3;let C=f.t0+e-f.b;if(T(1,C-f.ti-f.rv-.25,C))break}}}st(t,e){let i=this.sched[t];if(!i)return{s:.15,r:0};let s=e-i.t0;if(s>=i.Tt)return{s:.15,r:0};let r=s-i.ld-i.d;if(r<0)return{s:.15,r:0,l:1};if(r<i.to)return{s:.15+(r<i.ta?.5*i.v/i.ta*r*r:i.v*(r-i.ta/2)),r:0,m:1,o:1};let o=i.Tt-i.b-s;if(o<=0)return{s:.15,r:0};if(o<=i.rv){let c=1-o/i.rv,l=c*c*(3-2*c);return{s:i.stop+(.15-i.stop)*l,r:0,m:-1}}let a=o-i.rv-.25;return a<=0?{s:i.stop,r:1}:a<i.ti?{s:i.stop-(a<.9?.5*i.v/.9*a*a:i.v*(a-.45)),r:1,m:1}:{s:0,off:1}}at(t,e){let i=this.st(t,e-(this.v[t].lag||0));if(i.off)return null;let s=this.v[t],r=ei(t),o=[];for(let a=0;a<4;a++){let c=sc(i.s+s.r-1+(s.f-s.r+1.4)*a/3,i.r,{},i.o?Wr:nh(t));o.push([r.x+c.x,r.z+c.z])}return{P:o,r:i.s>1||i.r}}close(t,e,i=2.75){if(Math.hypot(t.P[1][0]-e.P[1][0],t.P[1][1]-e.P[1][1])>14)return!1;for(let s of t.P)for(let r of e.P)if(Math.hypot(s[0]-r[0],s[1]-r[1])<i)return!0;return!1}people(t){this.ppl&&this.ppl.forEach(r=>this.clear(r.g)),this.ppl=[];let e=(r,o,a,c)=>{this.world.add(r),this.ppl.push({g:r,path:o,sp:a,off:c})},i=ic("#ffcc00","#ffffff"),s=ic("#ff7a1a","#ffcc00");e(i,[Xt(8.2,-6.15*Lt),Xt(1.5,-6*Lt),Xt(4,-5.85*Lt)],1.1,0),t.mick&&e(s,[Xt(5.6,1.25*Lt),Xt(6.6,1.75*Lt),Xt(4.7,1.7*Lt)],.9,0),t.tier>0&&e(af(),[Xt(5.9,.92*Lt),Xt(8.6,.86*Lt),Xt(8.6,1.5*Lt),Xt(6.3,1.35*Lt)],2.4,0),t.tier>1&&e(ic("#ffcc00","#2f7dd1"),[Xt(9.8,-6.2*Lt),Xt(9.9,-5.7*Lt)],.8,1)}walk(t){for(let e of this.ppl||[]){let i=0,s=e.path.length,r=e.path.map((d,p)=>d.distanceTo(e.path[(p+1)%s]));i=r.reduce((d,p)=>d+p,0),e.off=(e.off+t*e.sp)%i;let o=e.off,a=0;for(;o>r[a];)o-=r[a],a++;let c=e.path[a],l=e.path[(a+1)%s];e.g.position.lerpVectors(c,l,o/r[a]),e.g.position.y=Math.abs(Math.sin(this.T*7*e.sp))*(e.sp>2?0:.06);let u=-Math.atan2(l.z-c.z,l.x-c.x)-e.g.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),e.g.rotation.y+=u*Math.min(1,t*8)}}poof(t,e=9,i="#ffffff",s=1){if(!this.calm)for(let r=0;r<e&&this.poofs.length<70;r++){let o=Math.random()*6.28;this.poofs.push({p:t.clone().add(new P((Math.random()-.5)*3,.3,(Math.random()-.5)*2)),v:new P(Math.cos(o)*2.2,1.4+Math.random()*1.4,Math.sin(o)*2.2),t:0,l:.55+Math.random()*.4,s:(.6+Math.random()*.7)*s,c:new Ot(i)})}}now(t){return this.T-(this.v[t]&&this.v[t].lag||0)}give(t,e){let i=this.v[t],s=this.sched[t];if(!s){i.lag=0;return}let r=this.now(t)-s.t0;i.lag=i.lag||0;let o=this.st(t,this.now(t)),a=i.lag>0?Math.min(i.lag,e*1.4):0,c=0;if(!o.off&&i.lag<3.2){let l=o.m===1&&o.o&&o.s<2.2,h=o.r&&o.m===1,u=o.o&&!l;if(l||h||u){let d=this.at(t,this.T+e+a+.12);if(d)for(let p=0;p<6&&!c;p++){if(p===t||!this.v[p]||!this.sched[p])continue;let m=this.st(p,this.now(p));if(m.off||m.s<1&&!m.r&&!m.m)continue;let y=this.at(p,this.T);if(y&&this.close(d,y,2.7)){if(h&&m.r&&m.m===1&&p>t&&t<3==p<3&&Math.abs(m.s-o.s)<.1)continue;u?m.o&&m.s-Wr.A1-p*Lt>o.s-Wr.A1-t*Lt&&(c=1):h&&m.r&&m.m===1?(t<3?m.s-sh.A1+p*Lt-(o.s-sh.A1+t*Lt):m.s-Xr.A1-p*Lt-(o.s-Xr.A1-t*Lt))>0&&(c=1):h&&m.o&&m.s<2.2||(c=1)}}}}if(c?i.lag+=e:i.lag>0&&(i.lag=Math.max(0,i.lag-a)),i.next&&this.now(t)-s.t0>=s.Tt){let[l,h]=i.next,u=this.T-h;i.next=null,i.home=!0,this.sched[t]=null,i.lag=0,this.trip(t,l,0),this.sched[t].t0=h,i.lag=u}}step(t){this.T+=t;for(let r=0;r<6;r++){let o=this.v[r];if(!o)continue;this.give(r,t);let a=this.st(r,this.now(r));o.g.visible=!a.off,o.away=!!a.off,o.home=a.s<=.2&&!a.r&&!a.off,a.off||this.pose(r,a.s,a.r,a.o);let c=0;a.l&&(c=Math.abs(Math.sin(this.T*16))*.05),o.hop>0&&(o.hop=Math.max(0,o.hop-t*2.6),c+=Math.sin(o.hop*Math.PI)*.45),o.g.position.y=c,a.m===1&&!o.was&&a.s<2&&this.poof(ei(r).add(new P(1,0,0)),4,this.dust||"#d9c3a2",.7),o.was=a.m===1&&a.s<8}let e=Math.floor(this.T*2.4)%2;for(let r of this.v)r&&r.fl&&(r.fl.visible=!!e);for(let r of["police","dvsa"]){let o=this.props[r];o&&o.userData.fl.forEach((a,c)=>a.visible=Math.floor(this.T*5)%2===c)}if(this.smk-=t,this.smk<=0){this.smk=.16;for(let r=0;r<6;r++){let o=this.v[r];if(o&&o.mk==="brk"&&o.home&&!this.calm&&this.poofs.length<60){let a=ei(r);this.poofs.push({p:new P(a.x+o.len-.2,2.2,a.z+(Math.random()-.5)),v:new P((Math.random()-.3)*.8,2.6,(Math.random()-.5)*.8),t:0,l:1.3,s:1.1+Math.random()*.7,c:new Ot(Math.random()<.5?"#d7dce1":"#aeb6be")})}}}this.drift(t),this.walk(t);let i=new Qt,s=new Qe;this.poofs=this.poofs.filter(r=>(r.t+=t)<r.l),this.poofM.count=this.poofs.length,this.poofs.forEach((r,o)=>{r.p.addScaledVector(r.v,t),r.v.multiplyScalar(Math.max(0,1-2.4*t*(r.l>1.2?.3:1)));let a=r.t/r.l,c=r.s*Math.sin(Math.min(1,a*1.15+.12)*Math.PI*.95);i.compose(r.p,s,new P(c,c,c)),this.poofM.setMatrixAt(o,i),this.poofM.setColorAt(o,r.c)}),this.poofM.instanceMatrix.needsUpdate=!0,this.poofM.instanceColor&&(this.poofM.instanceColor.needsUpdate=!0)}size(t,e){this.W=t,this.H=e,this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.look(0,1)}look(t,e){let i=this.W,s=this.H,r=i>s*.9,o=s-this.pads.t-this.pads.b,a=this.view.n,c=r?Math.max(20,(a+1.6)*Lt*Math.sin(ns)*i/o*.98):Math.max(a<3?19:21,Math.min(27,(a+.6)*Lt*Math.sin(ns)*i/o)),l=c/i,h=(this.pads.t-this.pads.b)/2,u=o*l/Math.sin(ns),d=a<3&&!r?1.1*Lt-u*.5+.55*Lt:-(a-1)/2*Lt+.35*Lt;this.c0=d;let p=-6.9*Lt+u*.36,m=1.9*Lt-u*.42;this.lim=[Math.min(p,m)-d,Math.max(p,m)-d],this.view.pan=Math.max(this.lim[0],Math.min(this.lim[1],this.view.pan));let y=d+this.view.pan,g=e?1:1-Math.exp(-t*(this.drag?30:4));this.view.w=this.view.w?this.view.w+(c-this.view.w)*g:c,this.view.cv=this.view.cv===null?y:this.view.cv+(y-this.view.cv)*g;let f=this.view.w/i,w=Xt(r?6.4:5.75,this.view.cv+h*f/Math.sin(ns)*-1),T=this.cam.fov*Math.PI/180,v=s*f/2/Math.tan(T/2);this.cam.position.set(w.x+Xs.x*Math.cos(ns)*v,Math.sin(ns)*v,w.z+Xs.z*Math.cos(ns)*v),this.cam.lookAt(w),this.cam.near=v-70,this.cam.far=v+110,this.cam.near<1&&(this.cam.near=1),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let C=Xt(6,this.view.cv),A=this.S;this.sun.target.position.copy(C),this.sun.position.set(C.x+A.pos[0]*1.4,A.pos[1]*1.4,C.z+A.pos[2]*1.4);let I=this.sun.shadow.camera,L=Math.min(46,Math.max(22,u*.62));I.right!==L&&(I.left=-L,I.right=L,I.top=L,I.bottom=-L,I.near=1,I.far=120,I.updateProjectionMatrix()),this.upp=f}scr(t,e,i){let s=new P(t,e,i).project(this.cam);return[(s.x+1)/2*this.W,(1-s.y)/2*this.H]}bayScr(t,e,i,s=0){let r=ei(t);return this.scr(r.x+e,i,r.z+s)}hit(t,e){this.ray.setFromCamera(new Gt(t/this.W*2-1,1-e/this.H*2),this.cam);let i=this.ray.intersectObjects(this.v.filter(s=>s&&s.g.visible).map(s=>s.g),!0)[0];return i?i.object.userData.v:-1}near(t,e){let i=-1,s=70;return this.v.forEach((r,o)=>{if(!r||!r.home)return;let[a,c]=this.bayScr(o,4,1.2),l=Math.hypot(a-t,(c-e)*1.4);l<s&&(s=l,i=o)}),i}draw(){this.r.render(this.s,this.cam)}lower(){this.pr>1.3?(this.pr=1.25,this.r.setPixelRatio(this.pr),this.size(this.W,this.H)):this.sun.shadow.mapSize.x>1024&&(this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map&&this.sun.shadow.map.dispose(),this.sun.shadow.map=null)}};var kh={};op(kh,{AWAYFIT:()=>_f,BOOST:()=>lh,BREAK:()=>Zr,DRIVE:()=>hh,FIT:()=>ac,NIGHT:()=>rs,OCHALF:()=>Ph,OCO:()=>Dh,QUIET:()=>Tf,answer:()=>vh,away:()=>bh,awayCap:()=>Ef,band:()=>ii,bayOf:()=>Ai,board:()=>wh,boxPay:()=>Tc,buyKit:()=>Oh,buyN:()=>uc,can:()=>ch,canOpen:()=>fc,canSell:()=>js,card:()=>Jr,claim:()=>_h,conAns:()=>Eh,conEnd:()=>Ah,conLate:()=>vc,conOpen:()=>Kr,conPay:()=>xc,conRuns:()=>jr,cost:()=>Sc,costN:()=>hc,crew:()=>gh,drv:()=>xn,earn:()=>si,est:()=>_c,fresh:()=>Ys,glob:()=>vf,goalAt:()=>xh,goalOf:()=>Js,goalPay:()=>Ks,hire:()=>mh,income:()=>Ci,inspect:()=>fh,kitCost:()=>eo,look:()=>$s,maxN:()=>bf,mend:()=>Bh,milest:()=>oc,money:()=>jt,nextStep:()=>cc,nightDone:()=>Ri,nightGet:()=>Ih,nightGo:()=>Rh,nightOpen:()=>Ch,nightPay:()=>Qr,offT:()=>wc,pave:()=>yh,perSec:()=>dc,price:()=>mc,quizEnd:()=>Fh,rate:()=>Zs,rev:()=>lc,runT:()=>is,score:()=>Yr,sell:()=>Mh,sellMult:()=>pc,send:()=>dh,slowM:()=>$r,stage:()=>wf,swap:()=>Sh,swapOk:()=>yc,take:()=>Th,team:()=>gc,tick:()=>uh,trDo:()=>Nh,trName:()=>Ax,trPick:()=>Cf,trReady:()=>Lh,trScene:()=>os,trStart:()=>Uh,trWho:()=>to,trust:()=>qs,upgrade:()=>ph});var ni={cover:{n:"Breakdown cover",t:"Recovery is paid for, and a broken-down lorry is back in half the time.",c:9e3},grit:{n:"Grit store",t:"The yard is gritted before the first lorry moves, so snow doesn't slow you down.",c:25e3},height:{n:"Heights and lorry sat navs",t:"The height in every cab and routes that miss low bridges. No more bridge strikes.",c:22e4},spill:{n:"Spill kits",t:"Any leak is soaked up on the spot, before it gets near a drain.",c:12e5},fence:{n:"Fence, lights and cameras",t:"Thieves try somewhere else.",c:9e6}},Ye={brk:{n:"Breakdown",kit:"cover",bays:[0,1,2,3,4,5],v:[{w:"d",s:"{d} has broken down",q:"Temperature's in the red and there's steam pouring out of the front.",o:[["Get him recovered","g",{c:22,off:25},"Towed in and fixed. The engine's saved."],["Send Mick out to it","o",{off:75},"Mick got there in the end. It cost you time, not money."],["Top it up with water, then carry on","b",{off:150,oc:5,luck:.3},"The engine cooked itself on the A34. Now it's a proper repair.","Free, no delay"]],why:"An overheating engine needs to stop. Driving on turns a hose into a new engine."},{w:"d",s:"{d} has a brake warning",q:"I'm losing air and the brake light won't go out. I'm in a lay-by.",o:[["Stay there, help's coming","g",{c:22,off:25},"It turned out to be a split air line. Fixed, tested and back out."],["Wait there for Mick","o",{off:75},"Mick found a split air line and fixed it in the lay-by."],["Bring it home slowly, hazards on","b",{off:120,oc:14},"DVSA pulled him in on the way. Prohibition on the spot, and points on your score.","Free, back sooner"]],why:"A lorry with a brake fault doesn't move. Lose enough air and the brakes lock on by themselves."},{w:"d",s:"{d} has a blowout",q:"Tyre's gone on the motorway. I'm on the hard shoulder with my jack out.",o:[["Get behind the barrier and wait","g",{c:18,off:22},"New tyre on and nobody hurt."],["Leave it for the motorway recovery people","o",{off:70},"They towed him to the next services. Slow, but safe."],["Change it, and be quick","b",{off:110,oc:8},"A police car stopped him before a lorry hit him. That's one for your score.","Free, 10 minutes"]],why:"Nobody changes a wheel on a hard shoulder. Out of the left-hand door, behind the barrier, and wait."}]},bridge:{n:"Bridge strike",kit:"height",bays:[1,2,3,4],v:[{w:"d",s:"{d} has hit a bridge",q:"I've hit a railway bridge, boss. The roof's peeled back. What do I do first?",o:[["Ring the number on the bridge plate","g",{c:20,off:45},"The trains were stopped in time and the bridge was checked. The lorry's in for a new roof."],["Back it out and clear the road first","b",{off:130,oc:18},"Bits of roof all over the road, and nobody told the railway. That's as bad as it gets.","Clears the road"],["Ring the insurance company's helpline","b",{off:90,oc:10},"A train crossed the bridge before anyone checked it. The call to the railway comes first.","They'll sort it"]],why:"Railway first, so they can stop the trains. Then 999, then you. Don't move the lorry."},{w:"d",s:"{d} has hit a bridge",q:"It's a road bridge, not a railway one. There's no plate on it. Who do I ring?",o:[["999","g",{c:20,off:45},"The police closed the road until the bridge was checked."],["Nobody, it's only a scrape","b",{off:130,oc:18},"Someone filmed it. Not reporting it is worse than the strike.","Saves the bother"],["The council, on Monday","b",{off:90,oc:10},"It could have come down before Monday.","No rush"]],why:"No plate means ring 999. Any damaged bridge could be unsafe for whoever comes next."}]},snow:{n:"Snow",kit:"grit",all:1,v:[{w:"priya",s:"It's snowing",q:"It's settling. The yard's like glass and the first lorries are due out.",o:[["Grit the yard, then go","g",{c:18,sl:[1.25,45]},"Gritted and salted. Everyone got out in one piece."],["Send them out slowly","o",{sl:[1.55,90]},"Slow going, but nobody got hurt."],["Normal times, please","b",{sl:[1.55,90],off:90,oc:4,luck:.25},"{d} slid into the gate before he got to the road.","No delay"]],why:"Yards are where most people slip and most lorries slide. Grit first, then give everyone more time."},{w:"ron",s:"It's snowing",q:"Blizzard on the high road. They're telling lorries to stay off it.",o:[["Go round by the low road","g",{c:10,sl:[1.35,55]},"Longer way round, but they kept moving."],["Wait for the snowplough","o",{sl:[1.7,75]},"The plough came through after an hour."],["Risk the high road","b",{sl:[1.6,80],off:110,oc:4,luck:.2},"{d} got stuck on the hill until a tractor pulled him out.","Shortest way"]],why:"A stuck lorry shuts the road for everyone, gritters included."}]},wind:{n:"High winds",all:1,need:n=>n.r[2].l&&n.r[2].d,v:[{w:"shaz",s:"Gale warning",q:"Gusts of 60 on the bridge and I'm going out empty. It's shut to high-sided lorries.",o:[["Park the high ones for now","g",{hi:35},"They sat it out for a bit. All still the right way up."],["Send them the long way round","o",{c:14,sl:[1.4,60]},"More miles and more diesel, but it worked."],["It's only wind. Go","b",{off:140,oc:8,luck:.2},"{d}'s lorry went over on its side. He's all right. The lorry isn't.","No delay"]],why:"An empty high-sided lorry is the easiest to blow over. If the bridge is shut to them, they wait."}]},sick:{n:"Off sick",bays:[0,1,2,3,4,5],v:[{w:"d",s:"{d} is ill",q:"Been up all night being sick, boss. I can hardly stand up.",o:[["Go home. I'll get cover","g",{c:20,off:12},"You checked his licence, his tacho card and his CPC, then gave him the keys."],["Go home. The lorry can wait","o",{off:70},"Nobody drove it today. It costs you the runs, but nothing else."],["Could you just manage the first one?","b",{off:130,oc:6},"He pulled over halfway, too ill to go on. You knew before he left.","No delay"]],why:"If you know a driver isn't fit and you send them, it's on you as well as them."},{w:"priya",x:1,s:"{d} hasn't come in",q:"{d} rang in sick. {x} says he'll do both shifts, his and {d}'s.",o:[["No. Get an agency driver","g",{c:20,off:12},"Checked, briefed and out of the gate."],["No. Leave it parked today","o",{off:70},"You lost a day on one lorry. {x} got his rest."],["Good lad, {x}. Get yourself a coffee","b",{off:60,oc:12},"14 hours' driving, all on his card. DVSA found it in a minute.","Free, no delay"]],why:"Two shifts is far over the daily limit, and it leaves no time for his 11 hours' rest."}]},spill:{n:"Diesel spill",kit:"spill",yard:1,v:[{w:"mick",s:"Diesel on the yard",q:"Someone's overfilled. There's diesel all over and it's running for the drain.",o:[["Block the drain, soak it up","g",{c:12,sl:[1.15,25]},"Drain covered, granules down, all swept up."],["Close the yard and call a firm in","o",{c:30,sl:[1.4,40]},"They did a proper job and sent a proper bill."],["Hose it away while it's still wet","b",{c:70,oc:8},"It went straight into the river. The Environment Agency want a word, and a cheque.","Free, 5 minutes"]],why:"Yard drains often run straight to a river. If it does get in, ring the pollution hotline: 0800 80 70 60."}]},boxes:{n:"Dropped pallet",bays:[0,1,2,3,4,5],tap:1,v:[{w:"dean",s:"Pallet's gone over",q:"It wasn't wrapped and it's gone all over the yard. Tap the boxes to pick them up.",why:"Wrapped, stacked square and strapped. It takes two minutes and saves an hour."}]},road:{n:"Road closed",all:1,v:[{w:"priya",s:"The motorway's shut",q:"Crash on the M4, both ways. Everything we've got is heading for it.",o:[["Send them on the lorry route","g",{c:12,sl:[1.2,55]},"Extra miles, but they stayed on roads that fit."],["Wait for it to open","o",{sl:[1.5,75]},"It opened in the end."],["Let them cut through the villages","b",{sl:[1.45,75],oc:7,luck:.2},"There's a 7.5 tonne limit through there. Someone sent the council your number plates.","Quickest way"]],why:"Weight limits on village roads are there day and night. A diversion has to be one your lorry can use."},{w:"d",s:"{d}'s running out of hours",q:"Stuck behind a crash and I'm on 4 hours 20. There's a lay-by just ahead. The depot's 50 minutes.",o:[["Pull in and take your 45","g",{off:20},"Break done, card clean, and he's home in time for tea."],["Send another driver out to him","o",{c:20,off:5},"It worked, but you paid two drivers to move one lorry."],["You're nearly here. Keep going","b",{oc:12,luck:.15},"40 minutes over, on his record for a year.","No delay"]],why:"He can only run over to reach a safe place to stop, and he's got one right there."}]},theft:{n:"Break-in",kit:"fence",bays:[1,2,3,4,5],v:[{w:"priya",s:"Somebody's been in",q:"The lock's cut on {d}'s lorry and half the load has gone.",o:[["Ring the police, then the customer","g",{c:15,off:30},"Crime number, photos and an honest phone call. The customer's staying with you."],["Pay for the load yourself","o",{c:45,off:10},"It's gone away, but that was a lot of money."],["Deliver what's left and say nothing","b",{off:60,oc:6},"They counted it. Now they think it was you.","No delay"]],why:"Tell the customer before they find out. Most policies want to hear quickly as well."}]}},oh={n:"DVSA visit",w:"officer",s:"DVSA are here",q:"Your score's in the red, so we'd like to go through your records. Three questions."},ah={n:"Public inquiry",w:"tc",s:"Public inquiry",q:"I've read DVSA's report. Three questions, and then I'll decide what happens to your licence."};var ac=170,_f=15,lh=60,Ys=()=>({v:1,cash:0,life:0,all:0,r:pe.map((n,t)=>({l:t?0:1,d:0,p:0,on:0,fit:ac,due:0,w:t,T:n.t,con:0,h:0,bk:0,off:0})),tier:0,mick:0,priya:0,stars:0,boost:0,goal:0,site:0,mult:1,n:{sent:0,insp:0,right:0,wrong:0,con:0,swap:0,tb:0},con:null,night:null,bd:null,bdT:0,bdDay:"",tr:{},bench:[],gv:3,oc:0,ol:[],kit:{},tb:null,trT:150,tbc:{},slow:null,vis:0,pi:0,c:{},ev:0,evT:55,buy:1,t:0,last:0,days:[],snd:1,seen:{}}),oc=n=>jl.filter(t=>n>=t).length,$s=n=>df.filter(t=>n>=t).length,cc=n=>jl.find(t=>t>n),vf=n=>1.16*n.mult*Math.pow(2,n.tier)*(1+n.stars*.03),lc=(n,t)=>pe[t].rev*n.r[t].l*Math.pow(2,oc(n.r[t].l))*vf(n),hc=(n,t,e)=>{let i=pe[t],s=n.r[t].l;return i.c0*Math.pow(i.cf,s)*(Math.pow(i.cf,e)-1)/(i.cf-1)},bf=(n,t)=>{let e=pe[t],i=n.r[t].l;return Math.max(0,Math.floor(Math.log(1+n.cash*(e.cf-1)/(e.c0*Math.pow(e.cf,i)))/Math.log(e.cf)+1e-9))},uc=(n,t)=>{if(n.buy==="next"){let e=cc(n.r[t].l);return e?e-n.r[t].l:1}return n.buy==="max"?Math.max(1,bf(n,t)):n.buy},Tx=[1.16,1.08,1,.93,.87],Ex=[1.24,1.12,1,.9,.8],Mf=[.6,.8,1,1.35,1.8],Sf=[1.25,1.1,1,.65,.3],xn=(n,t)=>te[n.r[t].w],is=(n,t)=>pe[t].t*(n.r[t].d?Tx[xn(n,t).sp-1]:1),hh=100,Zr=4500/270,$r=n=>n.slow?n.slow.m:1,Zs=(n,t)=>{let e=is(n,t),i=Math.max(1,Math.floor(hh/e));return i*lc(n,t)/(i*e+Zr)},dc=n=>n.r.reduce((t,e,i)=>t+(e.l&&e.d&&!e.due&&!e.con&&!e.off?Zs(n,i)/$r(n):0),0)*(n.boost>0?2:1),Ci=n=>n.r.reduce((t,e,i)=>t+(e.l?lc(n,i)/pe[i].t*(e.d?1:.5):0),0),si=(n,t)=>{n.cash+=t,n.life+=t,n.all+=t};function uh(n,t,e=()=>{}){n.t+=t,n.boost>0&&(n.boost=Math.max(0,n.boost-t));let i=n.con,s=n.night;if(n.oc>0&&(n.oc=Math.max(0,n.oc*Math.pow(.5,t/Ph)-t*.004)),n.slow&&(n.slow.t-=t,n.slow.t<=0)){let r=n.slow.k;n.slow=null,e("clear",-1,r)}!n.tb&&n.trT>0&&(n.trT-=t),n.r.forEach((r,o)=>{if(!r.l||r.con)return;if(!r.on){if(r.bk>0&&(r.bk=Math.max(0,r.bk-t),r.bk||e("bkend",o)),r.off){r.off>0&&(r.off=Math.max(0,r.off-t),r.off||e("fixed",o));return}if(r.bk>0)return;if(!r.due&&i&&i.wait&&i.i===o){i.wait=0,r.con=1,e("cgo",o);return}if(!r.due&&s&&s.wait&&s.i===o){s.wait=0,r.con=2,s.end=Date.now()+rs*1e3,e("ngo",o);return}if(r.d&&!r.due)r.on=1,r.p=0,r.T=is(n,o)*$r(n),e("go",o);else return}r.p+=t,n.mick||(r.fit-=t/(r.d?Mf[xn(n,o).ca-1]:1));let a=r.T;if(r.p>=a){let c=lc(n,o)*(n.boost>0?2:1);si(n,c),r.p=0,r.on=0,e("paid",o,c),r.d&&(r.h=(r.h||0)+is(n,o),r.h+is(n,o)>hh&&(r.h=0,r.bk=Zr,e("break",o))),!n.mick&&r.fit<=0?(r.due=1,e("due",o)):!r.bk&&!r.off&&r.d&&!(i&&i.wait&&i.i===o)&&!(s&&s.wait&&s.i===o)&&(r.on=1,r.T=is(n,o)*$r(n),e("go",o))}}),i&&!i.wait&&Af(n,t,e),n.bdT>0&&(n.bdT-=t),n.evT-=t}var dh=(n,t)=>{let e=n.r[t];return!e.l||e.on||e.due||e.con||e.off||e.bk>0?!1:(e.on=1,e.p=0,e.T=is(n,t)*$r(n),n.n.sent++,!0)},fh=(n,t)=>{let e=n.r[t];return e.due?(e.due=0,e.fit=ac,n.n.insp++,!0):!1},fc=(n,t)=>n.tier>=pe[t].tier;function ph(n,t){let e=n.r[t],i=e.l?uc(n,t):1,s=hc(n,t,i);if(!fc(n,t)||n.cash<s)return 0;let r=oc(e.l),o=$s(e.l);return n.cash-=s,e.l+=i,{n:i,step:oc(e.l)-r,look:$s(e.l)-o,open:e.l===i&&t>0&&i===1&&r===0&&e.l===1}}var mh=(n,t)=>n.r[t].d||!n.r[t].l||n.cash<es[t]?!1:(n.cash-=es[t],n.r[t].d=1,!0),gh=(n,t)=>n[t]||n.cash<Ti[t].c?!1:(n.cash-=Ti[t].c,n[t]=1,t==="mick"&&n.r.forEach(e=>{e.due=0,e.fit=ac}),!0),yh=n=>{let t=Cn[n.tier+1];return!t||n.cash<t.c?!1:(n.cash-=t.c,n.tier++,!0)},Js=n=>Ql[n.goal],Ks=n=>Math.max(10,Ci(n)*20),xh=n=>{let t=Js(n);return t?Math.min(t.g,t.f(n)):0};function _h(n){let t=Js(n);if(!t||t.f(n)<t.g)return 0;let e=Ks(n);return n.goal++,si(n,e),e}var wf=n=>n.r[5].l?3:n.tier>=1?2:n.n.right+n.n.wrong>=5||n.tier?1:0;function Jr(n,t,e=[]){let i=wf(n),s=yn.map((a,c)=>({i:c,c:n.c[c]||{n:0,at:0,w:0}})).filter(a=>(yn[a.i][6]||0)<=i&&!e.includes(a.i)&&(!t||yn[a.i][0]===(t==="tc"?"tc":"officer"))),r=s.filter(a=>a.c.w&&n.ev-a.c.at>=3),o=s.filter(a=>!a.c.n);if(r.length&&n.ev%2)return r[0].i;if(o.length){let a=n.ev===0&&!t?o.filter(c=>c.i===12):o;return(a[Math.floor(Math.random()*a.length)]||o[0]).i}return s.sort((a,c)=>c.c.w-a.c.w||a.c.at-c.c.at)[0].i}function vh(n,t,e){let i=n.c[t]=n.c[t]||{n:0,at:0,w:0};n.ev++,i.n++,i.at=n.ev,i.w=e?0:1,e?(n.stars++,n.n.right++,n.boost=lh):n.n.wrong++}var Tf=.2,Ef=n=>n.priya?36e3:7200;function bh(n,t){let e=Ef(n),i=Math.min(t,e),s=0,r=0;return n.r.forEach((o,a)=>{if(!o.l||!o.d||o.due||o.con)return;let c=i,l=_f*Mf[xn(n,a).ca-1];o.off<0?c=0:o.off>0&&(c=Math.max(0,i-o.off),o.off=Math.max(0,o.off-i)),o.bk=0,n.mick||(c=Math.min(c,o.fit*l),o.fit-=i/l,o.fit<=0&&(o.fit=0,o.due=1,o.on=0,o.p=0,r++)),s+=c*Zs(n,a)}),n.slow&&(n.slow.t-=t,n.slow.t<=0&&(n.slow=null)),n.oc=Math.max(0,n.oc*Math.pow(.5,t/Ph/4)),n.con&&!n.con.wait&&!n.con.hold&&Af(n,t,()=>{},1),n.bdT>0&&(n.bdT-=t),n.boost=0,s*=Tf,{v:s,sec:i,full:t>=e,park:r}}var js=n=>n.tier===2&&n.r[5].l>0,pc=n=>Math.max(2,Math.floor(2+Math.log10(Math.max(1,n.life/2e7))));function Mh(n){if(!js(n))return!1;n.con&&Ah(n);let t=Ys(),e=pc(n);return["all","stars","n","c","ev","snd","days","t","seen","last","tr","score","bdDay","bdT","bench","oc","ol","tbc"].forEach(i=>t[i]=n[i]),t.site=n.site+1,t.mult=n.mult*e,t.goal=Ql.length-1,t.cash=60*t.mult,t.r[0].d=1,n.night&&!n.night.wait&&(t.night=Object.assign({},n.night,{i:-1,v:n.night.v*e})),t.bench=n.bench.filter(i=>i>5),n.r.forEach(i=>{i.d&&i.w>5&&t.bench.push(i.w)}),Object.assign(n,t),e}var yf=["","k","m","bn","tn","aa","bb","cc","dd","ee"],mc=n=>jt(n<1e3?Math.ceil(n-1e-6):n),jt=n=>{if(n<1e3)return"\xA3"+(n<10&&n%1?n.toFixed(1):Math.floor(n+1e-6));let t=0;for(;n>=999.5&&t<yf.length-1;)n/=1e3,t++;return"\xA3"+(n>=100?Math.round(n):n>=10?n.toFixed(1).replace(/\.0$/,""):n.toFixed(2).replace(/\.?0+$/,""))+yf[t]},ch=(n,t)=>(t<3||te[n].lic==="CE")&&(t<5||!!te[n].adr),Ai=(n,t)=>n.r.findIndex(e=>e.d&&e.w===t),gc=n=>[...n.r.map((t,e)=>t.d?t.w:-1).filter(t=>t>=0),...n.bench];function yc(n,t,e){let i=Ai(n,t),s=Ai(n,e);return t===e||i<0&&s<0?"":i>=0&&(n.r[i].con||qr(n,i))||s>=0&&(n.r[s].con||qr(n,s))?"Out on a job":s>=0&&!ch(t,s)?xf(t,s):i>=0&&!ch(e,i)?xf(e,i):"ok"}var qr=(n,t)=>n.con&&n.con.wait&&n.con.i===t||n.night&&n.night.wait&&n.night.i===t,xf=(n,t)=>t===5&&!te[n].adr?`${te[n].n} has no ADR card for fuel`:`${te[n].n} can't drive artics`;function Sh(n,t,e){if(yc(n,t,e)!=="ok")return!1;let i=Ai(n,t),s=Ai(n,e);return i>=0&&s>=0?(n.r[i].w=e,n.r[s].w=t):i>=0?(n.r[i].w=e,n.bench=n.bench.filter(r=>r!==e).concat(t)):(n.r[s].w=t,n.bench=n.bench.filter(r=>r!==t).concat(e)),n.n.swap++,!0}var rs=6*3600,qs=(n,t)=>{let e=n.tr[t]||0;return e>=12?3:e>=6?2:e>=2?1:0},Kr=n=>n.r.filter(t=>t.d).length>=2,ss=n=>n[Math.floor(Math.random()*n.length)];function wh(n,t){if(!Kr(n)||n.con)return!1;let e=t!==n.bdDay;if(!e&&(n.bd||n.bdT>0))return!1;let i=[],s=o=>o[2].some(a=>n.r[a].l&&n.r[a].d),r=["safe","risky","rush"].map((o,a)=>{let c=ti.map((u,d)=>[u,d]).filter(([u,d])=>u[1].includes(o)&&s(u)&&!i.includes(d));if(c.length||(c=ti.map((u,d)=>[u,d]).filter(([u])=>u[1].includes(o)&&s(u))),!c.length)return null;let[l,h]=ss(c);return i.push(h),{k:o,l:h,cu:l[3],to:ss(th.filter(u=>!i.includes(u))),g:0}}).filter(Boolean);return r.forEach(o=>i.push(o.to)),r.length?(e&&r.length&&(ss(r).g=1),n.bd=r,n.bdDay=t,n.bdT=0,!0):!1}var xc=(n,t,e=-1)=>Math.max(30,Ci(n)*Rn[t.k].secs)*(1+.25*qs(n,t.cu))*(t.g?2:1)*(e>=0&&xn(n,e).pay||1),jr=(n,t)=>ti[t.l][2].filter(e=>n.r[e].l&&n.r[e].d);function _c(n,t,e){let i=Rn[t.k],s=xn(n,e),r=i.D*Ex[s.sp-1];return{D:r,v:xc(n,t,e),stop:1-i.st.reduce((o,a)=>o*(1-Math.min(.95,a[1]*Sf[s.ca-1]*Dh[ii(n)])),1),late:!!i.lim&&r>i.lim&&!s.ot,spare:i.lim?i.lim-r:0,lose:Zs(n,e)*r}}function Th(n,t,e){let i=n.bd&&n.bd[t],s=n.r[e];if(!i||n.con||!s||!s.d||s.con||s.off||qr(n,e))return!1;let r=_c(n,i,e),o=Rn[i.k],a=xn(n,e);return n.con={...i,i:e,dr:s.w,D:r.D,p:0,v:r.v,wait:1,hold:0,bad:0,good:0,st:o.st.filter(c=>Math.random()<Math.min(.95,c[1]*Sf[a.ca-1]*Dh[ii(n)])).map(c=>c[0]*r.D)},n.bd=null,!0}function Af(n,t,e,i){let s=n.con;if(!(!s||s.hold)){if(s.p+=t,s.st.length&&s.p>=s.st[0]){s.p=s.st.shift(),s.hold=1,e("hold",s.i);return}if(!i&&s.p>=s.D){let r=Ah(n);e("cdone",r.i,r)}}}var vc=n=>n.k==="rush"&&n.D>Rn.rush.lim&&!te[n.dr].ot;function Eh(n,t){let e=n.con;return!e||!e.hold?"":(e.hold=0,t?(e.good++,e.v*=1.1,Yr(n,-5,"Clear stop at the roadside"),"10% more for this job"):(e.bad++,Yr(n,e.k==="risky"?14:10,"Failed a roadside check"),e.k==="rush"?(e.D+=30,"It lost 30 seconds"):(e.v*=e.k==="risky"?.5:.75,e.k==="risky"?"This job now pays half":"This job pays a quarter less")))}function Ah(n){let t=n.con,e=vc(t),i=t.v*(e?.4:1),s=qs(n,t.cu),r=!e&&!t.bad;n.tr[t.cu]=(n.tr[t.cu]||0)+(r?(te[t.dr].tr||1)*(t.k==="safe"?2:1):0),n.r[t.i].con=0,n.r[t.i].h=0,n.con=null,n.n.con++,n.bdT=Rn[t.k].gap,si(n,i);let o=te.findIndex(a=>a.need===n.n.con);return o>=0&&!gc(n).includes(o)&&n.bench.push(o),{v:i,late:e,clean:r,cu:t.cu,up:qs(n,t.cu)>s,i:t.i,dr:t.dr,nw:o}}var Ch=n=>n.r.filter(t=>t.d).length>=3,Qr=(n,t)=>Math.max(500,Ci(n)*1200)*[.55,.7,.8,1,1.1,1.2][t]*(xn(n,t).nt||1);function Rh(n,t){let e=n.r[t];return n.night||!e.d||e.con||e.off||qr(n,t)||n.r.filter(i=>i.d&&!i.con).length<2?!1:(n.night={i:t,dr:e.w,v:Qr(n,t),to:ss(th.slice(0,8)),wait:1,end:0},!0)}var Ri=n=>!!n.night&&!n.night.wait&&Date.now()>=n.night.end;function Ih(n){if(!Ri(n))return 0;let t=n.night.v;return n.night.i>=0&&(n.r[n.night.i].con=0),n.night=null,si(n,t),t}var Ph=480,Dh=[.75,1,1.35],ii=n=>n.oc>25?2:n.oc>10?1:0;function Yr(n,t,e){let i=ii(n);return n.oc=Math.max(0,n.oc+t),n.ol=[[t,e],...n.ol||[]].slice(0,6),ii(n)===2&&i<2&&!n.pi&&(n.vis=1),ii(n)-i}var bc=(n,t)=>{let e=n.r[t];return e.l&&e.d&&!e.con&&!e.due&&!e.off&&!qr(n,t)},Lh=n=>!n.tb&&n.trT<=0&&n.r.filter(t=>t.d).length>=2&&!(n.con&&n.con.hold)&&!(n.night&&Ri(n));function Cf(n){if(n.vis||n.pi)return n.pi?"inq":"visit";let t=Object.keys(Ye).filter(s=>{let r=Ye[s];return r.need&&!r.need(n)?!1:!r.bays||r.bays.some(o=>bc(n,o))});if(!n.n.tb&&!n.tbc.boxes&&t.includes("boxes"))return"boxes";t.sort((s,r)=>(n.tbc[s]||0)-(n.tbc[r]||0)||Math.random()-.5);let e=n.tbc[t[0]]||0,i=t.filter(s=>(n.tbc[s]||0)<=e+1&&s!==n.tbl);return i.length?ss(i):t[0]}function Uh(n,t=Cf(n)){if(!t)return null;if(t==="visit"||t==="inq")return n.tb={k:t,v:0,i:-1},n.vis=0,n.pi=0,n.tb;let e=Ye[t],i=n.tbc[t]||0;n.tbc[t]=i+1,n.tbl=t;let s=e.bays||[0,1,2,3,4,5],r=s.filter(l=>bc(n,l)),o=r.length?ss(r):-1;if(e.kit&&n.kit[e.kit]&&t!=="brk")return n.trT=Mc(),{k:t,saved:e.kit};let a=i%e.v.length,c=o>=0&&(e.bays||e.v[a].w==="d");return n.tb={k:t,v:a,i:c?o:-1},c&&(n.r[o].off=-1,n.r[o].ow=t),n.tb}var Mc=()=>120+Math.random()*70,os=n=>n.tb&&Ye[n.tb.k]?Ye[n.tb.k].v[n.tb.v]:null,to=n=>{let t=n.tb,e=os(n);return e&&e.w!=="d"?e.w:t&&t.i>=0?te[n.r[t.i].w].k:"priya"},Ax=n=>n.tb&&n.tb.i>=0?te[n.r[n.tb.i].w].n:"Your driver",Sc=(n,t)=>{let e=t[2].c||0;return(n.tb&&Ye[n.tb.k]&&Ye[n.tb.k].kit)==="cover"&&n.kit.cover?0:Ci(n)*e},wc=(n,t)=>(t[2].off||0)*(n.tb&&n.tb.k==="brk"&&n.kit.cover?.5:1);function Nh(n,t){let e=n.tb,i=os(n);if(!i||!i.o)return null;let s=i.o[t],r=s[2],o=s[1],a=o==="b"&&r.luck&&Math.random()<r.luck,c=e.i>=0?n.r[e.i]:null,l=a?0:Math.min(n.cash,Sc(n,s));n.cash-=l;let h=e.i,u=a?0:wc(n,s),d=(p,m)=>{p.off=m,p.ow=e.k};if(c)d(c,u||0);else if(u){let p=n.r.map((m,y)=>y).filter(m=>bc(n,m)&&(e.k!=="wind"||m>1&&m<5));p.length&&d(n.r[h=ss(p)],u)}return a||(r.sl&&(n.slow={k:e.k,m:r.sl[0],t:r.sl[1],T:r.sl[1]}),r.hi&&[2,3,4].forEach(p=>{let m=n.r[p];m.l&&!m.con&&d(m,Math.max(m.off||0,r.hi))})),o==="g"?(n.stars++,n.boost=lh/2,Yr(n,-3,Ye[e.k].n+", dealt with properly")):r.oc&&!a&&Yr(n,r.oc,Ye[e.k].n+", dealt with badly"),n.n.tb=(n.n.tb||0)+1,n.tb=null,n.trT=Mc(),{g:o,lucky:a,c:l,off:u,text:a?"You got away with it. This time.":s[3],why:i.why,k:e.k,i:h}}function Tc(n,t,e){let i=n.tb;if(!i||i.k!=="boxes")return 0;i.i>=0&&n.r[i.i].off<0&&(n.r[i.i].off=0),n.tb=null,n.trT=Mc(),n.n.tb=(n.n.tb||0)+1;let s=Math.max(20,Ci(n)*25)*t/e;return si(n,s),s}function Fh(n,t){let e=n.tb&&n.tb.k;if(n.tb=null,n.trT=Mc(),n.n.tb=(n.n.tb||0)+1,e==="visit")return t>=2?(n.oc*=.3,n.ol=[[0,"DVSA visit: satisfied"],...n.ol].slice(0,6),{k:e,ok:1}):(n.pi=1,n.trT=40,{k:e,ok:0});let i=t>=3?0:t===2?1:2,s=n.r.map((r,o)=>o).filter(r=>bc(n,r)).reverse().slice(0,i);return s.forEach(r=>{n.r[r].off=i===1?90:180,n.r[r].ow="inq"}),n.oc=Math.min(n.oc,t>=2?8:14),n.ol=[[0,"Public inquiry"],...n.ol].slice(0,6),{k:e,ok:t>=3?1:0,cut:s.length,secs:i===1?90:180}}var eo=(n,t)=>ni[t].c*n.mult;function Oh(n,t){let e=eo(n,t);return n.kit[t]||n.cash<e?!1:(n.cash-=e,n.kit[t]=1,!0)}function Bh(n,t){if(n.r.forEach((e,i)=>{e.w===void 0&&(e.w=i),e.T||(e.T=pe[i].t),["con","h","bk","off"].forEach(s=>e[s]=e[s]||0),e.off<0&&!n.tb&&(e.off=0)}),["con","swap","tb"].forEach(e=>n.n[e]=n.n[e]||0),t===void 0||t<2){let e=n.goal;n.goal=e+(e>6?1:0)+(e>16?1:0)+(e>18?1:0)}if(t!==3){let e=n.goal;n.goal=e+(e>12?1:0)+(e>21?1:0),n.gv=3}return n}var Be=null,If=!0,Ec=null,zh=n=>{If=n};function no(){if(Be){Be.state!=="running"&&Be.resume();return}try{Be=new(window.AudioContext||window.webkitAudioContext),Ec=Be.createGain(),Ec.gain.value=.5;let n=Be.createDynamicsCompressor();Ec.connect(n),n.connect(Be.destination)}catch{}}var Pf=()=>{Be&&Be.suspend&&Be.suspend()};function Oe(n,t,e,i,s="triangle",r){let o=Be.createOscillator(),a=Be.createGain(),c=Be.currentTime+t;o.type=s,o.frequency.setValueAtTime(n,c),r&&o.frequency.exponentialRampToValueAtTime(r,c+e),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(i,c+.008),a.gain.exponentialRampToValueAtTime(8e-4,c+e),o.connect(a),a.connect(Ec),o.start(c),o.stop(c+e+.03)}var Rf=0;function Tt(n,t=0){if(!(!If||!Be||Be.state!=="running")){if(n==="coin"){if(Be.currentTime-Rf<.09)return;Rf=Be.currentTime,Oe(988+t*40,0,.09,.05,"sine"),Oe(1480+t*40,.05,.2,.06,"sine")}else if(n==="up")Oe(330*Math.pow(1.03,t%14),0,.1,.11),Oe(495*Math.pow(1.03,t%14),.045,.13,.08);else if(n==="no")Oe(170,0,.12,.09,"square",120);else if(n==="tap")Oe(620,0,.05,.05,"sine");else if(n==="horn")Oe(311,0,.32,.05,"sawtooth"),Oe(392,0,.32,.05,"sawtooth");else if(n==="engine")Oe(70,0,.55,.1,"sawtooth",120);else if(n==="step")[523,659,784,1047].forEach((e,i)=>Oe(e,i*.07,.24,.09));else if(n==="big")[392,523,659,784,1047,1319].forEach((e,i)=>{Oe(e,i*.09,.5,.09),Oe(e/2,i*.09,.5,.06,"sine")});else if(n==="right")[659,988].forEach((e,i)=>Oe(e,i*.09,.3,.1));else if(n==="wrong")[300,220].forEach((e,i)=>Oe(e,i*.13,.28,.09,"triangle"));else if(n==="ping")Oe(880,0,.16,.07,"sine"),Oe(1175,.1,.25,.07,"sine");else if(n==="tool")for(let e=0;e<4;e++)Oe(1300+e%2*300,e*.07,.05,.05,"square")}}var Nf="tt_yard",_t=n=>document.querySelector(n),kn=n=>{let t=document.createElement("div");return t.innerHTML=n,t.firstElementChild},Cx=n=>n>=3600?`${Math.floor(n/3600)} h ${Math.floor(n%3600/60)} min`:n>=60?`${Math.floor(n/60)} min`:`${Math.round(n)} s`,Ze=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),oi={star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2l3 6.3 6.8.9-5 4.8 1.3 6.8L12 17.6 5.9 21l1.3-6.8-5-4.8 6.8-.9z"/></svg>',gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',team:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8.5" cy="8" r="3.8"/><path d="M1.5 20c0-4.2 3-7 7-7s7 2.800 7 7z"/><circle cx="17" cy="9" r="2.900"/><path d="M17.200 13.200c3.200 0 5.300 2.300 5.300 5.800H17c-.1-2.200-.8-4-2-5.200.7-.4 1.400-.6 2.200-.6z"/></svg>',yard:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 9.500L12 3.500l10 6V21h-3.500v-8.500h-13V21H2z"/><path d="M7.500 14.300h9v2.200h-9zM7.500 18.500h9V21h-9z"/></svg>',book:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 4.500c3-1 6-.8 8.200 1V20C9 18.600 6 18.300 3 19zM21 4.500c-3-1-6-.8-8.200 1V20c2.200-1.400 5.200-1.700 8.200-1z"/></svg>',x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',box:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l9 4.500v11L12 22l-9-4.500v-11z" opacity=".35"/><path d="M12 2l9 4.500-9 4.500-9-4.500zM11 12.500V22l-8-4V8.500zM13 12.500V22l8-4V8.500z"/></svg>',van:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.500L22.500 21h-21z" opacity=".35"/><path d="M10.800 9h2.400l-.4 6h-1.600zM12 16.300a1.300 1.300 0 110 2.600 1.300 1.300 0 010-2.600z"/></svg>',job:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h8v3h4v17H4V5h4z" opacity=".35"/><path d="M8 2h8v5H8zM7 10.500h10v2.300H7zM7 14.800h7v2.300H7z"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.500 14.500A9 9 0 119.500 3.500a7.200 7.200 0 0011 11z"/></svg>'},ln=n=>(n=Math.max(0,Math.ceil(n)),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),Ff=n=>{let t=Math.max(1,Math.ceil(n/60));return t>=60?`${Math.floor(t/60)} h${t%60?` ${t%60} min`:""}`:`${t} min`},Of=["Bath","Exeter","Bristol","Swansea","Southampton","Cardiff"],Ii=n=>`../job/c/${n}_f.webp`,us=(n,t="n")=>`../job/c/${n}_${t}.webp`,_n=null,io=0,M,q,Ft=null,Qs=0,cn="",Ac=0,Bf=!0,Rc=0,Vh=0,Gh=0,Ic=[],as=[0,0],Ut=null,Pi=0,Rx=()=>{try{let n=JSON.parse(localStorage.getItem(Nf)||"null");if(n&&n.v===1){let t=Ys();return Bh(Object.assign(t,n,{n:Object.assign(t.n,n.n)}),n.gv)}}catch{}return null},ae=()=>{if(M){M.last=Date.now();try{localStorage.setItem(Nf,JSON.stringify(M))}catch{}}},Xh=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},jh=()=>{let n=Xh();M.days.includes(n)||(M.days.push(n),M.days=M.days.slice(-60))},Li=()=>M.r.filter(n=>n.l).length;function Pc(){let n=Ei[M.site%Ei.length];q.site(n.sky),q.siteName=n.n.toUpperCase(),q.dust=M.tier?"#e8ebee":"#c9a77c",q.build(M);for(let t=0;t<6;t++)q.bay(t,M),M.r[t].l?q.veh(t,$s(M.r[t].l)):q.drop(t),q.sched[t]=null;q.people(M),q.view.n=Math.min(6,Li()+1);for(let t=0;t<6;t++)kf(t)}function kf(n){let t=M.r[n];t.l&&(t.con===1&&M.con?q.trip(n,M.con.D,Math.max(.01,M.con.p)):t.con===2&&M.night?q.trip(n,rs,Math.max(.01,rs-Math.max(0,(M.night.end-Date.now())/1e3))):t.on&&q.trip(n,t.T,Math.max(.01,t.p)))}function so(n,t,e){if(document.hidden)return;let i=kn(`<span class="fl" style="left:${n}px;top:${t}px">${e}</span>`);_t("#fx").append(i),setTimeout(()=>i.remove(),1150)}function cs(n,t,e){if(q.calm||document.hidden||_t("#fx").childElementCount>60)return;let i=_t(".coin").getBoundingClientRect(),s=i.left+i.width/2-10,r=i.top+i.height/2-10;for(let o=0;o<e;o++){let a=kn('<span class="cn"></span>');_t("#fx").append(a);let c=Math.random()*6.28,l=18+Math.random()*34,h=n-10+Math.cos(c)*l,u=t-10+Math.sin(c)*l,d=a.animate([{transform:`translate(${n-10}px,${t-10}px) scale(.3)`},{transform:`translate(${h}px,${u}px) scale(1)`,offset:.3,easing:"cubic-bezier(.5,0,.9,.6)"},{transform:`translate(${s}px,${r}px) scale(.7)`}],{duration:620+o*45,easing:"ease-out"});d.onfinish=()=>{a.remove();let p=_t(".coin");p&&(p.classList.remove("b"),p.offsetWidth,p.classList.add("b"))}}}function $h(){if(q.calm)return;let n=innerWidth,t=innerHeight,e=["#ffcc00","#2f7dd1","#e2362b","#1fae5b","#fff"];for(let i=0;i<60;i++){let s=kn(`<span class="cf" style="background:${e[i%5]}"></span>`);_t("#fx").append(s);let r=Math.random()*n;s.animate([{transform:`translate(${r}px,-20px) rotate(0)`},{transform:`translate(${r+(Math.random()-.5)*160}px,${t+20}px) rotate(${Math.random()*1200}deg)`}],{duration:1500+Math.random()*1300,easing:"cubic-bezier(.3,.2,.7,1)"}).onfinish=()=>s.remove()}}function ve(n,t=""){let e=_t("#toast");for(;e.childElementCount>1;)e.firstElementChild.remove();let i=kn(`<div class="ts">${n}${t?`<small>${t}</small>`:""}</div>`);e.append(i),setTimeout(()=>i.remove(),2450)}var Ix=(n,t,e)=>{if(n==="go")q.trip(t,M.r[t].T,0);else if(n==="cgo")q.trip(t,M.con.D,0),Tt("engine"),nr();else if(n==="ngo")q.trip(t,rs,0),Tt("engine"),nr();else if(n==="hold")Lc();else if(n==="cdone")Fx(e);else if(n==="paid"){let[i,s]=q.bayScr(t,6.4,2.6);s>40&&s<innerHeight-120&&(so(i,s,"+"+jt(e)),cs(i,s,t?3:2)),Tt("coin",t)}else n==="due"?Tt("ping"):n==="break"?M.seen.bk||(M.seen.bk=1,ve(`${xn(M,t).n}'s on a break`,"45 minutes after 4 and a half hours of driving")):n==="fixed"?(Tt("tool"),q.v[t]&&(q.v[t].hop=1),M.r[t].ow=""):n==="clear"&&e==="snow"&&ve("The snow's cleared","Everyone's back to normal")};function tr(){let n=M.boost>0,t=`<div class="hl"><div class="cash"><span class="coin">\xA3</span><div><b id="mn"></b><span id="ps"></span></div></div><button class="ocr" data-a="ocrs"></button></div><span class="sp"></span><button class="chip st" data-a="know" aria-label="Good name: ${M.stars}">${oi.star}<span>${M.stars}</span></button><button class="chip sq" data-a="set" aria-label="Settings">${oi.gear}</button>`;_t("#hud").innerHTML=t,Qs=M.cash,zf()}var Px=["green","amber","red"];function zf(){let n=ii(M),t=_t(".ocr"),e=`DVSA score: ${Px[n]}`;t&&t.dataset.k!==e&&(t.dataset.k&&Tt(n?"no":"step"),t.dataset.k=e,t.className="ocr b"+n,t.innerHTML=`<i></i>${e}`)}var Dc="";function Ae(){let n=Js(M),t=xh(M),e=n&&t>=n.g,i=pe.filter((l,h)=>M.r[h].l&&!M.r[h].d&&M.cash>=es[h]).length+["mick","priya"].filter(l=>!M[l]&&M.cash>=Ti[l].c&&Li()>1).length,s=Cn[M.tier+1]&&M.cash>=Cn[M.tier+1].c?1:0,r={1:"\xD71",10:"\xD710",next:"Next",max:"Max"}[M.buy],o=(M.bd&&!M.con?1:0)||(Ri(M)?1:0)||(M.con&&M.con.hold?1:0),a=[M.goal,t,e,i,s,o,M.buy,e?0:jt(Ks(M))].join("|");if(a===Dc)return;Dc=a;let c=`<div class="dk">${n?`<button class="goal ${e?"ok":""}" data-a="goal"><span>${Ze(n.t)}<i><u style="width:${t/n.g*100}%"></u></i></span><em>${e?"Collect "+jt(Ks(M)):n.g>1?`${t} of ${n.g}`:"+"+jt(Ks(M))}</em></button>`:""}<nav class="nav"><button data-a="jobs">${oi.job}Contracts${o?"<em>!</em>":""}</button><button data-a="team">${oi.team}Team${i?`<em>${i}</em>`:""}</button><button data-a="yard">${oi.yard}Yard${s?"<em>1</em>":""}</button><button class="buy" data-a="buy" aria-label="Buy ${r} levels at a time"><b>${r}</b>Levels</button></nav></div>`;_t("#dkc").innerHTML=c}function Vf(){let n=_t("#tags");n.innerHTML="",Ic=[];for(let t=0;t<6;t++){let e=kn(`<div class="tag"><button class="up" data-up="${t}"></button></div>`),i=kn(`<button class="call" data-call="${t}" hidden><b></b></button>`),s=kn('<div class="trip" hidden><div><b></b><i><u></u></i></div></div>');n.append(s,e,i),Ic.push({t:e,c:i,p:s,k:"",ck:""})}}function Di(n){let t=M.r[n],e=pe[n],i=Ic[n],s=Li(),r="",o="";if(t.l){i.show=1;let c=uc(M,n),l=hc(M,n,c),h=M.cash>=l,u=[0,10,25,50,75,100,150,200,250,300,400,500].filter(p=>p<=t.l).pop(),d=cc(t.l)||t.l;o=h?"ok":"no",r=`<span class="l">${e.s}${c>1?`<b>+${c}</b>`:""}</span><span class="c">${mc(l)}</span><span class="p"><i style="transform:scaleX(${d>u?(t.l-u)/(d-u):1})"></i></span>`}else{if(n>s){i.show=0;return}i.show=1,fc(M,n)?(o="new "+(M.cash>=e.c0?"ok":"no"),r=`<span class="l">Open bay ${n+1}</span><span class="c">${mc(e.c0)}</span>`):(o="new lock",r=`<span class="l">Bay ${n+1} needs</span><span class="c">${e.tier===1?"concrete":"a depot"}</span>`)}if(r!==i.k){i.k=r;let c=i.t.firstElementChild;c.innerHTML=r}let a="up "+o;i.cl!==a&&(i.cl=a,i.t.firstElementChild.className=a,i.t.firstElementChild.setAttribute("aria-label",t.l?`Upgrade ${e.n}, level ${t.l}`:`Open bay ${n+1}, ${e.n}`))}function qh(){let n=innerWidth,t=76,e=q.bayScr(0,0,0)[1]-q.bayScr(1,0,0)[1],i=e<56;i!==qh.m&&(qh.m=i,_t("#tags").className=i?"mini":"");for(let s=0;s<6;s++){let r=Ic[s],o=M.r[s];if(!r.show){r.t.hidden=!0,r.c.hidden=!0,r.p.hidden=!0;continue}r.t.hidden=!1;let[a,c]=q.bayScr(s,-3.9,2.2),l=n>700?Math.round(a-t/2):Math.max(5,Math.round(a-t/2));r.t.style.transform=`translate(${l}px,${Math.round(c-(i?21:27))}px)`;let h=c<q.pads.t+14&&q.pads.t>30?"hidden":"";r.vz!==h&&(r.vz=h,r.t.style.visibility=h);let u=q.v[s],d="";if(o.l&&u&&u.home&&(o.off<0?d="trb":o.off>0||(o.due?d="insp":!o.on&&!o.d&&!o.con&&(d="send"))),d==="trb"&&o.ow==="boxes"&&(d=""),d!==r.ck&&(r.ck=d,r.c.hidden=!d,r.c.className="call "+d,r.c.firstElementChild.textContent=d==="trb"?Ye[o.ow].n:d==="insp"?"Inspection due":"Tap to send"),d){let[y,g]=q.bayScr(s,u.tract?6:5.2,u.tract?4.6:3.6);r.c.style.transform=`translate(${Math.round(Math.min(n-78,y))}px,${Math.round(g)}px)`}let p=(o.on||o.con)&&u&&u.away,m=!p&&u&&u.home&&!d&&o.l&&!o.con?o.off>0?[Qh[o.ow]||"Off the road",ln(o.off),"off"]:o.bk>0?["45 min break","","brk"]:0:0;if(r.p.hidden=!p&&!m,m){let y=m[0]+(m[1]?" "+m[1]:""),g="trip "+m[2];r.tx!==y&&(r.tx=y,r.p.querySelector("b").textContent=y),r.pc!==g&&(r.pc=g,r.p.className=g),r.p.style.transform=`translate(${Math.round(Math.min(n-62,q.bayScr(s,u.tract?6:5.2,0)[0]))}px,${Math.round(q.bayScr(s,4,u.tract?4.4:3.7)[1])}px)`;let f=r.p.querySelector("u");f.style.transform=`scaleX(${m[2]==="brk"?1-o.bk/Zr:1})`}else if(p){let y=o.con===1?M.con:0,g=o.con===2?M.night:0,f=y?y.D-y.p:g?(g.end-Date.now())/1e3:0,w=y?y.hold?"DVSA stop":y.to+" "+ln(f):g?g.to+", "+(f>0?Ff(f):"back"):Of[s],T="trip"+(y?y.hold?" held":" out":g?" out":"");r.tx!==w&&(r.tx=w,r.p.querySelector("b").textContent=w),r.pc!==T&&(r.pc=T,r.p.className=T);let v=y?y.p/y.D:g?1-f/rs:o.p/o.T,[C,A]=q.bayScr(s,5.6,0);r.p.style.transform=`translate(${Math.round(C)}px,${Math.round(A)}px)`,r.p.querySelector("u").style.transform=`scaleX(${Math.max(0,Math.min(1,v))})`}}}var Qh={brk:"Being fixed",bridge:"New roof",snow:"Being dug out",wind:"Parked up, wind",sick:"No driver",road:"Taking a break",theft:"With the police",inq:"Off the licence",spill:"Off the road",boxes:"Off the road"},Dx=["shaz","bev"];function er(n,t,e){let i=t>=0?te[M.r[t].w]:null,s=i?i.n:"One lorry";return n=n.replace(/\{d\}/g,s).replace(/\{x\}/g,s==="Ron"?"Dean":"Ron"),i&&Dx.includes(i.k)&&!e&&(n=n.replace(/\bhe\b/g,"she").replace(/\bHe\b/g,"She").replace(/\bhim\b/g,"her").replace(/\bhis\b/g,"her")),n}var Hh=()=>!_t("#over").firstChild;function Yh(n,t,e){_t("#side").innerHTML="",_t("#side").append(kn(`<button class="vis ${n}" data-a="visit"><i>${Ze(t)}</i><span><img src="${Ii(e)}" alt=""><em>!</em></span></button>`)),Tt("ping")}function Gf(){let n=M.tb;if(!n)return;if(n.k==="boxes"){Ft={bx:1,t:24,n:0},q.prop("boxes",1,n.i);let i=q.props.boxes;Ft.of=i.children.length,q.goto(n.i),Yh("stop",er("Tap the boxes: 24",n.i),"dean");return}let t=n.k==="visit"?oh:n.k==="inq"?ah:null,e=os(M);Ft={tb:1,t:1e9},Yh("stop",t?t.s:er(e.s,n.i,e.x),t?t.w:to(M))}function Lx(n){let t=q.boxHit(n);!t||!Ft||!Ft.bx||(Ft.n++,Tt("coin",Ft.n),so(t[0],t[1],Ft.n===Ft.of?"All of them!":String(Ft.n)),Ft.n>=Ft.of&&Hf())}function Hf(){let n=Ft.n,t=Ft.of,e=M.tb?M.tb.i:0;ai(1),q.prop("boxes",0);let i=Tc(M,n,t),[s,r]=q.bayScr(e,8,1);n&&(cs(s,r,Math.min(12,n*2)),Tt(n===t?"step":"coin")),ve(n===t?`Yard's clear: ${jt(i)}`:n?`${n} of ${t} boxes: ${jt(i)}`:"The forklift cleared it up",Ye.boxes.v[0].why),Ae(),ae()}var Ux=n=>{let t=n[2];if(n[4])return n[4];let e=Sc(M,n),i=wc(M,n),s=[];return s.push(e?jt(Math.min(e,Math.max(M.cash,0))):"Free"),i&&s.push(`off the road ${ln(i)}`),t.hi&&s.push(`tall lorries parked ${ln(t.hi)}`),t.sl&&s.push(`${t.sl[0]>=1.5?"much slower":"a bit slower"} for ${ln(t.sl[1])}`),s.join(", ")};function tu(){let n=M.tb;if(!n||n.k==="boxes"||Ut)return;n.i>=0&&q.goto(n.i);let t=n.k==="visit"?oh:n.k==="inq"?ah:null;if(ai(1),t){Ut={seq:n.k,n:0,right:0,used:[]},In(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic of"><img src="${us(t.w)}" alt=""></div><span class="nm rd">${t.n}</span><h3>${t.q}</h3><p class="why">${n.k==="visit"?"Get 2 right and your score drops back down. If not, it goes to the Traffic Commissioner.":"All 3 right and you keep everything. Get some wrong and lorries come off your licence for a while."}</p><button class="btn wide" data-a="qz">Answer them</button></div></div>`);return}let e=os(M),i=to(M),s=e.o.map((r,o)=>[Math.random(),o]).sort((r,o)=>r[0]-o[0]).map(r=>r[1]);Ut={tr:1,O:s},In(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic al"><img src="${us(i,"w")}" alt=""></div><span class="nm rd">${Ye[n.k].n}</span><h3>${Ze(er(e.q,n.i,e.x))}</h3><div class="ans tr">${s.map(r=>`<button data-ans="${r}">${Ze(er(e.o[r][0],n.i,e.x))}<small>${Ze(Ux(e.o[r]))}</small></button>`).join("")}</div><div id="vd"></div></div></div>`)}function Nx(n){if(Ut.done)return;Ut.done=1;let t=os(M),e=to(M),i=Ut.O,s=!!t.x,r=M.stars,o=Nh(M,n),[a]=[er(o.text,o.i,s)];document.querySelectorAll(".ans button").forEach((u,d)=>{let p=t.o[i[d]][1];u.className=i[d]===n?p==="g"?"r":p==="o"?"m":"b":p==="g"?"r2":"f",u.disabled=!0});let c=_t(".cd .pic img");c&&(c.src=us(e,o.g==="g"?"h":o.g==="o"?"n":"w"));let l=o.g==="g"?" Double money for 30 seconds, and 3% more for good.":o.g==="b"&&!o.lucky?` ${o.c?`It cost ${jt(o.c)}. `:""}${o.off?`Off the road for ${ln(o.off)}.`:""}`:"";_t("#vd").innerHTML=`<div style="display:grid;gap:12px"><div class="vd ${o.g==="g"?"g":o.g==="o"||o.lucky?"m":"b"}">${Ze(a)}${l}</div><p class="why">${Ze(er(t.why,o.i,s))}</p><button class="btn wide ${o.g==="b"?"y":""}" data-a="cardok">${o.g==="b"?"Got it":"Back to work"}</button></div>`;let h=_t(".cd");h.scrollTop=h.scrollHeight,Tt(o.g==="b"?"wrong":"right"),tr(),Ae(),ae()}function Wf(){let n=M.tb&&M.tb.k,t=M.slow?M.slow.k:n;q.weather(t==="snow"||t==="wind"?t:"",M),M.r.forEach((e,i)=>{q.v[i]&&q.mark(i,e.off?e.ow:"")}),q.prop("spill",n==="spill"||M.slow&&M.slow.k==="spill"),q.prop("police",n==="theft"||M.r.some(e=>e.off&&e.ow==="theft")),q.prop("dvsa",n==="visit"),q.props.boxes&&n!=="boxes"&&q.prop("boxes",0),zf()}function Xf(){let n=M.ev>=2&&Math.random()<.24;Ft=n?{vip:1,t:40}:{i:Jr(M),t:50};let t=n?null:yn[Ft.i];_t("#side").innerHTML="";let e=kn(n?`<button class="vis vip" data-a="vip"><i>Rush job, paid up front</i><span>${oi.box}<em>\xA3</em></span></button>`:`<button class="vis" data-a="visit"><i>${Ze(t[1])} ${t[0]==="officer"?"at the gate":"wants a word"}</i><span><img src="${Ii(t[0])}" alt=""><em>!</em></span></button>`);_t("#side").append(e),Tt("ping")}function Lc(){let n=te[M.con.dr].n;if(Ut)return;Ft={con:1,i:Jr(M,1),t:1e9},Yh("stop",`DVSA have stopped ${n}`,"officer")}function Fx(n){let t=te[n.dr].n,[e,i]=q.bayScr(n.i,6,2);cs(e,i,12),so(e,i,"+"+jt(n.v)),Tt(n.late?"wrong":"big"),n.late||$h(),ve(n.late?`${t} was late`:`${t} delivered`,n.late?`They only paid ${jt(n.v)}`:`${jt(n.v)} from ${Hr[n.cu]}`),n.up&&setTimeout(()=>ve(`${Hr[n.cu]} trust you more`,"Their jobs pay 25% more"),1500),n.nw>=0&&setTimeout(()=>ve(`${te[n.nw].n} wants to join you`,"Spare driver: swap them in from Team"),3e3),nr(),Ae(),ae()}var nr=()=>{(cn==="jobs"||cn==="team")&&me(cn,1)};function ai(n){Ft=null,n||(M.evT=60+Math.random()*30),_t("#side").innerHTML=""}function Ox(){if(!(!Ft||Ft.vip)&&!Ft.bx){if(Ft.tb)return tu();eu(Ft.i,Ft.con)}}function eu(n,t,e){let i=yn[n],s=t&&M.con,r=[[i[3],1],[i[4][0],0],[i[4][1],0]].map(o=>[Math.random(),o]).sort((o,a)=>o[0]-a[0]).map(o=>o[1]);Ut=e?Object.assign(e,{i:n,A:r,done:0}):{i:n,A:r,con:t},In(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic ${i[0]==="officer"||i[0]==="tc"?"of":""}"><img src="${us(i[0],["clive","tyler"].includes(i[0])?"c":"n")}" alt=""></div><span class="nm">${e?`${e.seq==="inq"?"Public inquiry":"DVSA visit"}: ${e.n+1} of 3`:s?`DVSA stop: ${te[M.con.dr].n}'s contract`:Ze(i[1])}</span><h3>${Ze(i[2])}</h3><div class="ans">${r.map((o,a)=>`<button data-ans="${a}">${Ze(o[0])}</button>`).join("")}</div><div id="vd"></div></div></div>`),e||ai()}function Bx(n){if(Ut&&Ut.tr)return Nx(n);if(!Ut||Ut.done||!Ut.A)return;Ut.done=1;let t=M.boost,{i:e,A:i}=Ut,s=yn[e],r=i[n][1],o=!(M.c[e]&&M.c[e].ok);vh(M,e,r),r&&(M.c[e].ok=1),Ut.seq&&(M.boost=t,Ut.n++,r&&Ut.right++);let a="";if(Ut.con&&M.con){let h=M.con.D;a=Eh(M,r);let u=q.sched[M.con.i];u&&(u.Tt+=M.con.D-h),nr()}document.querySelectorAll(".ans button").forEach((h,u)=>{h.className=i[u][1]?"r":u===n?"b":"f",h.disabled=!0});let c=_t(".cd .pic img");c&&(c.src=us(s[0],r?"h":"w")),_t("#vd").innerHTML=`<div style="display:grid;gap:12px"><div class="vd ${r?"g":"b"}">${Ut.seq?r?"Right. 3% more for good.":"Wrong. They've written that down.":r?`Right. ${a?a+", double":"Double"} money for 60 seconds, and 3% more for good.`:a?`Not that one. ${a}.`:"Not that one. No bonus this time, and they'll ask again."}</div><p class="why">${Ze(s[5])}</p><button class="btn wide ${r?"":"y"}" data-a="cardok">${Ut.seq?Ut.n<3?"Next question":"Hear the result":r?"Back to work":"Got it"}</button></div>`;let l=_t(".cd");l.scrollTop=l.scrollHeight,Tt(r?"right":"wrong"),tr(),ae()}var In=n=>{n&&(_t("#toast").innerHTML=""),_t("#over").innerHTML=n},ls=()=>{cn="",Pi=0,_t("#sheet").innerHTML=""},ri=(n,t)=>`<div class="shade" data-a="shut"><section class="sh" data-a="in" role="dialog" aria-label="${n}"><header><h2>${n}</h2><button class="x" data-a="shut" aria-label="Close">${oi.x}</button></header><div class="sb">${t}</div></section></div>`,Wh=(n,t,e="Hire")=>`<button class="btn ${M.cash>=t?"":"off"}" data-a="${n}">${e} ${jt(t)}</button>`,Df=n=>`<i class="pp">${[1,2,3,4,5].map(t=>`<u class="${t<=n?"on":""}"></u>`).join("")}</i>`,kx=n=>{let t=qs(M,n);return`<i class="dt" aria-label="Trust ${t} of 3">${[1,2,3].map(e=>`<u class="${e<=t?"on":""}"></u>`).join("")}</i>`},Cc=(n,t,e,i,s)=>{let r=te[n];return`<div class="row ${s?"dim":""}"><img src="${Ii(r.k)}" alt=""><div><b>${r.n}${t>=0?`<span class="bay">${pe[t].n}</span>`:t===-1?'<span class="bay sp">Spare</span>':""}</b><p>${i||r.p}</p>${s?"":`<div class="sts"><span>Quick${Df(r.sp)}</span><span>Careful${Df(r.ca)}</span>${r.lic==="C"?"<em>No artics</em>":r.adr?"<em>ADR card</em>":""}</div>`}</div>${e}</div>`},$f=()=>{let n=M.con,t=te[n.dr].n;return n.wait?M.r[n.i].due?"Waiting for its inspection":M.r[n.i].bk>0?`${t} leaves after this break`:`${t} leaves after this run`:n.hold?`DVSA have stopped ${t}`:`${t} is back in ${ln(n.D-n.p)}${n.k==="rush"?vc(n)?". Running late":`. ${Math.round(Rn.rush.lim-n.D)} seconds to spare`:""}`},qf={team(){let n=Li(),t=gc(M);if(_n!==null){let e=te[_n],i=Ai(M,_n);return ri(`Swap ${e.n} with`,`<p class="hint">${i>=0?`${e.n} drives ${pe[i].n} now.`:`${e.n} is spare.`} Tap who to swap with.</p>`+t.filter(s=>s!==_n).map(s=>{let r=Ai(M,s),o=yc(M,_n,s);return o===""?"":Cc(s,r,o==="ok"?`<button class="btn" data-a="swapto:${s}">Swap</button>`:`<span class="no">${o}</span>`)}).join("")+'<button class="btn w wide" data-a="swap:x">Back</button>')}return ri("Team",`${pe.map((e,i)=>{let s=M.r[i];if(i>n)return"";if(s.d)return Cc(s.w,i,t.length>1?`<button class="btn w" data-a="swap:${s.w}">Swap</button>`:"");let r=!s.l;return Cc(i,-2,r?"":Wh("hire:"+i,es[i]),r?`Open bay ${i+1} first`:`${te[i].p}. Drives ${e.n} for you, even while you're away.`,r)}).join("")}${M.bench.map(e=>Cc(e,-1,`<button class="btn w" data-a="swap:${e}">Swap</button>`)).join("")}${Kr(M)?te.map((e,i)=>e.need&&M.n.con<e.need?`<div class="row dim"><img src="${Ii(e.k)}" alt=""><div><b>${e.n}</b><p>Joins after ${e.need} contracts. You've done ${M.n.con}.</p></div></div>`:"").join(""):""}${n>1?["mick","priya"].map(e=>{let i=Ti[e];return`<div class="row"><img src="${Ii(e)}" alt=""><div><b>${i.n}, ${i.r.toLowerCase()}</b><p>${i.t}</p></div>${M[e]?'<span class="done">Hired</span>':Wh("crew:"+e,i.c)}</div>`}).join(""):""}`)},jobs(){if(!Kr(M))return ri("Contracts",`<div class="big"><h3>Nobody's asked you yet</h3><p>Customers offer you work once you've got 2 drivers.</p><button class="btn wide" data-a="team">Go to your team</button></div>`);let n=M.con,t=M.night,e="";if(n){let s=ti[n.l],r=te[n.dr],o=n.k==="rush";e+=`<div class="job k-${n.k}"><div class="jt"><em>${Rn[n.k].n}</em><span>${Hr[n.cu]}</span></div><h3>${s[0]} to ${n.to}</h3><div class="jr"><img src="${Ii(r.k)}" alt=""><p id="cst">${$f()}</p><strong>${jt(n.v)}</strong></div><i class="jb"><u style="width:${n.p/n.D*100}%"></u></i>${n.hold?'<button class="btn y wide" data-a="visit">Deal with the stop</button>':""}</div>`}else M.bd?e+=`<p class="hint">Pick one. The lorry you send stops its normal run until it's back.</p>`+M.bd.map((s,r)=>{let o=ti[s.l],a=jr(M,s),c=Rn[s.k];return`<div class="job k-${s.k}"><div class="jt"><em>${c.n}</em><span>${Hr[s.cu]}</span>${kx(s.cu)}${s.g?'<b class="gd">Double today</b>':""}</div><h3>${o[0]} to ${s.to}</h3><p class="sp2">${eh[s.to]} miles each way${eh[s.to]>200?", with a break on the road":""}</p><div class="jr"><p>${c.d}</p><strong>${jt(xc(M,s))}</strong></div><button class="btn wide ${a.length?"":"off"}" data-a="pickj:${r}">Choose a driver</button></div>`}).join(""):e+=`<div class="big"><h3>More work in <span id="bdt">${ln(M.bdT)}</span></h3><p>There are always three new jobs each morning too, and one of them pays double.</p></div>`;let i=e;return e=`<div class="job k-night"><div class="jt"><em>Overnight</em><span>${t?t.to:"6 hours, in real time"}</span></div>`,!Ch(M)&&!t?e+=`<div class="jr"><p>Needs 3 drivers. One goes away for the night and you collect the money when you're next in.</p></div>`:t?Ri(M)?e+=`<h3>${te[t.dr].n} is back from ${t.to}</h3><button class="btn y wide" data-a="nightget">Collect ${jt(t.v)}</button>`:e+=`<div class="jr"><img src="${Ii(te[t.dr].k)}" alt=""><p>${te[t.dr].n} ${t.wait?"leaves after this run":`is back in ${Ff((t.end-Date.now())/1e3)}`}</p><strong>${jt(t.v)}</strong></div>`:e+=`<h3>Long run, back in the morning</h3><div class="jr"><p>Send one before you put your phone down.</p><strong>${jt(Math.max(...M.r.map((s,r)=>s.d?Qr(M,r):0)))}</strong></div><button class="btn wide" data-a="pickn">Choose a driver</button>`,e+="</div>",ri("Contracts",t&&Ri(M)?e+i:i+e)},pick(){let n=io==="n",t=n?null:M.bd&&M.bd[io];if(!n&&!t)return qf.jobs();let e=n?M.r.map((s,r)=>r).filter(s=>M.r[s].l&&M.r[s].d):jr(M,t),i=t&&Rn[t.k];return ri(n?"Who goes overnight?":"Who are you sending?",`<p class="hint">${n?"Back in 6 hours. Bigger lorries bring back more.":`${ti[t.l][0]} to ${t.to}. ${t.k==="rush"?`It has to be back in ${ln(i.lim)}.`:i.d}`}</p>`+e.map(s=>{let r=M.r[s],o=xn(M,s),a=r.con?"Already out on a job":r.off?Qh[r.ow]||"Off the road":r.due?"Needs its inspection first":"",c;n&&(c=`Brings back ${jt(Qr(M,s))}. Without it you lose ${jt(Zs(M,s)*60)} a minute.`);let l=n?null:_c(M,t,s);return`<div class="row col"><div class="rt"><img src="${Ii(o.k)}" alt=""><div><b>${o.n}</b><p>${pe[s].n} lorry, carries ${ff[s]} tonnes. ${o.p}.</p></div></div>${n?`<p class="nt">${c}</p>`:`<div class="es"><span class="${l.late?"bad":t.k==="rush"?l.spare<20?"mid":"good":""}"><small>Time</small>${ln(l.D)}${l.late?", late":""}</span><span class="${l.stop>.75?"bad":l.stop>.35?"mid":"good"}"><small>DVSA stop</small>${l.stop>.75?"Very likely":l.stop>.35?"Likely":"Unlikely"}</span><span><small>Pays</small>${jt(l.v*(l.late?.4:1))}</span><span><small>Normal run loses</small>${jt(l.lose)}</span></div>`}<button class="btn wide ${a?"off":""}" data-a="${a?"busy":n?"gon:"+s:"goc:"+s}">${a||`Send ${o.n}`}</button></div>`}).join("")+`<button class="btn w wide" data-a="${n?"jobs":"team"}">${n?"Back":"Swap drivers first"}</button>${n?"":'<button class="btn w wide" data-a="jobs">Back to the jobs</button>'}`)},yard(){let n=Cn[M.tier+1],t=pc(M),e=Ei[(M.site+1)%3].n;return ri("Yard",`<div class="row"><span class="ic">${oi.yard}</span><div><b>${Ei[M.site%3].n}: ${Cn[M.tier].n.toLowerCase()}</b><p>${Li()} of 6 bays open. ${jt(dc(M))} a second.</p></div></div>${n?`<div class="big"><h3>${M.tier?"Build a proper depot":"Concrete the yard"}</h3><ul><li>Doubles everything you earn</li><li>${M.tier?"Room for bay 6, the fuel tanker":"Artics can get in: bays 4 and 5"}</li><li>${M.tier?"New offices and docks":"No more mud"}</li></ul><button class="btn wide ${M.cash>=n.c?"":"off"}" data-a="pave">${jt(n.c)}</button></div>`:`<div class="big"><h3>Sell up and go bigger</h3><p>${js(M)?`Sell this yard and start again at ${e}. Everything there earns ${t} times more, for good. You keep your know-how and Kyle comes with you.`:"Open bay 6 first. Then you can sell this yard and start a bigger one."}</p><button class="btn wide ${js(M)?"y":"off"}" data-a="sell">${Pi?"Tap again to sell up":`Sell up for \xD7${t}`}</button></div>`}${Li()>1?"<h4>Kit that stops trouble</h4>"+Object.keys(ni).map(i=>`<div class="row"><div><b>${ni[i].n}</b><p>${ni[i].t}</p></div>${M.kit[i]?'<span class="done">Got it</span>':Wh("kit:"+i,eo(M,i),"")}</div>`).join(""):""}`)},ocrs(){let n=ii(M);return ri("DVSA score",`<div class="oc b${n}"><i></i><div><b>${["Green: low risk","Amber: medium risk","Red: high risk"][n]}</b><p>${["DVSA leave your lorries alone more often.","Your lorries get stopped a normal amount.","Your lorries get stopped far more, and DVSA will come to your yard."][n]}</p></div><strong>${Math.round(M.oc)}</strong></div><i class="om"><u style="left:${Math.min(98,M.oc/40*100)}%"></u></i><p class="hint">Points go up when you fail a stop or break the rules. They drop when a stop goes well, and fade over time. Real operators get this score too, called OCRS. It's green up to 10 and red over 25.</p>${(M.ol||[]).length?"<h4>What moved it</h4>"+M.ol.map(([t,e])=>`<div class="rule ol"><span>${Ze(e)}</span>${t?`<b class="${t>0?"up_":"dn"}">${t>0?"+":"\u2212"}${Math.abs(t)}</b>`:""}</div>`).join(""):""}`)},know(){let n=yn.map((e,i)=>M.c[i]&&M.c[i].ok?e:null),t=n.filter(Boolean).length;return ri("Know-how",`<div class="kn">${oi.star}<div><b>+${M.stars*3}% on everything</b><p>3% for every right answer, for good. Bigger yards keep it too.</p></div></div>${n.filter(Boolean).map(e=>`<div class="rule"><b>${Ze(e[2])}</b>${Ze(e[5])}</div>`).join("")}<div class="rule q">${t<yn.length?`${yn.length-t} still to learn. Answer whoever turns up in your yard.`:"You know the lot."}</div>`)},set(){return ri("Settings",`<div class="row"><div><b>Sound</b><p>Coins, horns and engines</p></div><button class="btn ${M.snd?"":"off"}" data-a="snd">${M.snd?"On":"Off"}</button></div><div class="big"><h3>What do you think of it?</h3><p>This is an early sample. Give it a score and send it to whoever sent you the link.</p><div class="st5">${[1,2,3,4,5].map(n=>`<button class="${M.score>=n?"on":""}" data-a="score:${n}" aria-label="${n} out of 5">${n}</button>`).join("")}</div><button class="btn wide ${M.score?"":"off"}" data-a="share">Send my score</button></div><div class="row"><div><b>Start again</b><p>Wipes this game</p></div><button class="btn w" data-a="wipe">${Pi?"Tap again":"Wipe it"}</button></div>`)}};function me(n,t){let e=t&&_t(".sb")?_t(".sb").scrollTop:0;t||(Pi=0),cn=n;let i=t&&_t("#sheet .sh");_t("#sheet").innerHTML=qf[n](),i&&(_t("#sheet .sh").style.animation="none",_t("#sheet .shade").style.animation="none"),e&&(_t(".sb").scrollTop=e)}function Yf(){let n=Math.round(M.t/60);return`The Yard: ${M.score}/5. Played ${n} min on ${M.days.length} ${M.days.length===1?"day":"different days"}. Got to ${Ei[M.site%3].n}, ${Cn[M.tier].n.toLowerCase()}, ${Li()} bays. ${M.n.con} contracts, ${M.n.right} answers right, ${M.n.wrong} wrong, ${M.n.tb} bits of trouble sorted.`}function Lf(n,t){let e=M.r[n].l,i=ph(M,n);if(!i)return t||Tt("no"),0;let s=new P;if(e)Tt("up",M.r[n].l),i.look?(q.veh(n,$s(M.r[n].l)),q.poof(s.copy(Zh(n)).add(new P(3,1,0)),14,"#ffffff",1.3),Tt("step"),ve(`${pe[n].dn}'s got a better lorry`,`${pe[n].n} earns double`)):i.step?(Tt("step"),ve(`${pe[n].n} earns double`,`Level ${M.r[n].l}`)):q.v[n]&&(q.v[n].hop=Math.max(q.v[n].hop,.5));else{q.bay(n,M),q.veh(n,0),q.view.n=Math.min(6,Li()+1);let r=q.bayScr(n,0,0);for(let o=0;o<3;o++)q.poof(s.copy(Zh(n)).add(new P(-3+o*3,.5,0)),10,q.dust,1.5);Tt("big"),ve(`Bay ${n+1} is open`,`${pe[n].n} for ${Of[n]}`)}return Di(n),Ae(),1}var Zh=n=>(q.v[n],q.bays[n].position);function Uf(n){let t=M.r[n];if(!t.con){if(t.off<0){Ft&&Ft.tb&&tu();return}if(t.off>0||t.bk>0){ve(t.off>0?`${Qh[t.ow]||"Off the road"}: ${ln(t.off)}`:`${xn(M,n).n}'s on a break`,t.off>0?"":"45 minutes after 4 and a half hours of driving"),Tt("tap");return}if(t.due){fh(M,n),Tt("tool"),q.v[n].hop=1,q.poof(new P().copy(Zh(n)).add(new P(4,1.5,0)),6,"#bfe8cf",.9),ve("Inspected and signed off","Back on the road"),ae();return}if(dh(M,n)){q.trip(n,t.T,0),Tt("engine");return}q.v[n]&&(q.v[n].hop=1,Tt("horn"))}}var hs={shut(){_n=null,ls()},in(){},team(){_n=null,me("team")},jobs(){me("jobs")},pickj(n){if(!jr(M,M.bd[n]).length){Tt("no");return}io=+n,me("pick")},pickn(){if(M.r.filter(n=>n.d&&!n.con).length<2){Tt("no"),ve("Everyone's busy","Wait for the contract to finish");return}io="n",me("pick")},busy(){Tt("no")},goc(n){if(Th(M,io,+n)){Tt("horn"),me("jobs");let t=M.con;ve(`${te[t.dr].n}'s got the job`,`${ti[t.l][0]} to ${t.to}`),Ae(),ae()}else Tt("no")},gon(n){Rh(M,+n)?(Tt("horn"),me("jobs"),Ae(),ae()):Tt("no")},nightget(){let n=Ih(M);n&&(cs(innerWidth/2,innerHeight*.6,14),Tt("big"),ve(jt(n),"From the overnight run"),me("jobs"),Ae(),ae())},swap(n){_n=n==="x"?null:+n,me("team")},swapto(n){if(Sh(M,_n,+n)){let t=te[_n].n,e=te[n].n;_n=null,Tt("step"),ve(`${t} and ${e} have swapped`),me("team"),Ae(),ae()}else Tt("no")},yard(){me("yard")},know(){me("know")},ocrs(){me("ocrs")},kit(n){if(Oh(M,n)){Tt("step"),ve(ni[n].n,"In the yard now");let t=q.sched.slice();q.build(M),q.sched=t,me("yard",1),Ae(),ae()}else Tt("no")},set(){me("set")},buy(){let n=[1,10,"next","max"];M.buy=n[(n.indexOf(M.buy)+1)%4],M.n.buy=(M.n.buy||0)+1,Tt("tap");for(let t=0;t<6;t++)Di(t);Ae()},goal(){let n=Js(M);if(!n)return;let t=_h(M);if(t){let e=_t(".goal").getBoundingClientRect();cs(e.right-60,e.top+20,8),Tt("step"),so(e.right-70,e.top,"+"+jt(t)),Ae(),ae()}else if(n.go)me(n.go);else{let e=/bay (\d)/.exec(n.t);e&&q.goto(e[1]-1),Tt("tap")}},hire(n){mh(M,+n)?(Tt("step"),ve(`${pe[n].dn}'s on the team`,`${pe[n].n} runs on its own now`),me("team",1),Ae(),ae()):Tt("no")},crew(n){gh(M,n)?(Tt("step"),ve(`${Ti[n].n}'s on the team`,n==="mick"?"No more missed inspections":"10 hours of earnings while you're away"),q.people(M),me("team",1),Ae(),ae()):Tt("no")},pave(){if(yh(M)){ls(),_t("#over").insertAdjacentHTML("beforeend",'<div class="flash"></div>'),setTimeout(()=>{let t=_t(".flash");t&&t.remove()},750);let n=q.sched.slice();q.dust="#e8ebee",q.build(M);for(let t=0;t<6;t++)q.bay(t,M);q.people(M),q.sched=n,Tt("big"),$h(),ve(Cn[M.tier].n,"Everything earns double");for(let t=0;t<6;t++)Di(t);Ae(),ae()}else Tt("no")},sell(){if(!js(M)){Tt("no");return}if(!Pi){Pi=1,me("yard",1);return}let n=Mh(M);ls(),ai(),q.wx="",Object.keys(q.props).forEach(t=>q.prop(t,0)),q.view.pan=0,Pc(),Vf();for(let t=0;t<6;t++)Di(t);tr(),Dc="",Ae(),Tt("big"),$h(),_t("#over").innerHTML='<div class="flash"></div>',setTimeout(()=>In(""),750),ve("Welcome to "+Ei[M.site%3].n,`Everything earns ${n} times more`),ae()},visit(){Ox()},qz(){if(!Ut||!Ut.seq)return;let n=Jr(M,Ut.seq==="inq"?"tc":1,Ut.used);Ut.used.push(n),eu(n,0,Ut)},cardok(){if(Ut&&Ut.seq&&Ut.n<3)return hs.qz();if(Ut&&Ut.seq){let n=Fh(M,Ut.right),t=Ut.right,e=n.k==="visit",i=n.ok;Ut=null,In(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic of"><img src="${us(e?"officer":"tc",i?"h":"w")}" alt=""></div><span class="nm rd">${e?"DVSA visit":"Public inquiry"}: ${t} of 3</span><h3>${e?i?"That's what we wanted to see.":"We're not happy with these records.":i?"You run a tight ship. No action.":`I'm taking ${n.cut} ${n.cut===1?"lorry":"lorries"} off your licence.`}</h3><p class="why">${e?i?"Your DVSA score has dropped right back. Fewer of your lorries will get stopped.":"Your report's gone to the Traffic Commissioner. Expect a letter soon.":i?"Your score's back in the green.":`They're parked for ${ln(n.secs)}. Your score comes down too, so it's a fresh start.`}</p><button class="btn wide" data-a="cardok">Back to work</button></div></div>`),Tt(i?"big":"wrong"),tr(),Ae(),ae();return}Ut=null,In(""),Ae(),M.tier===2&&!M.seen.ask&&(M.seen.ask=1,me("set"))},vip(n){let t=Math.max(50,Ci(M)*45),e=_t(".vis").getBoundingClientRect();si(M,t),cs(e.right-40,e.top+30,10),so(e.right-60,e.top+70,"+"+jt(t)),Tt("step"),ai()},snd(){M.snd=M.snd?0:1,zh(!!M.snd),M.snd&&Tt("coin"),me("set",1),ae()},score(n){M.score=+n,me("set",1),ae()},async share(){if(!M.score){Tt("no");return}let n=Yf();try{if(navigator.share){await navigator.share({text:n});return}}catch(t){if(t&&t.name==="AbortError")return}try{await navigator.clipboard.writeText(n),ve("Copied","Paste it in a message")}catch{prompt("Copy this:",n)}},wipe(){if(!Pi){Pi=1,me("set",1);return}M=Ys(),Ut=null,Object.keys(q.props).forEach(n=>q.prop(n,0)),q.wx="",M.last=Date.now(),jh(),ls(),ai(),q.view.pan=0,Pc();for(let n=0;n<6;n++)Di(n);tr(),Dc="",Ae(),ae(),Zf()},start(){In(""),M.seen.intro=1,ae()},home(){let n=M.pend||0;M.pend=0,In(""),n&&(si(M,n),cs(innerWidth/2,innerHeight/2,16),Tt("step")),ae()}},Zf=()=>In(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic"><img src="${us("priya","h")}" alt=""></div><span class="nm">Priya, traffic desk</span><h3>So this is it. One van, one shed and a lot of mud.</h3><p class="why">Get lorries on the road, build the yard up, and keep it legal. It carries on earning when you put your phone down.</p><button class="btn wide" data-a="start">Let's get to work</button></div></div>`);function Jh(n){if(n<60&&!M.pend)return;let t=n<60?{v:1e-9,sec:n,park:0}:bh(M,n);q.sched=[];for(let e=0;e<6;e++)kf(e);M.con&&M.con.hold&&Lc(),Ft&&Ft.bx&&(ai(1),q.prop("boxes",0),Tc(M,0,6)),!(t.v<=0)&&(M.pend=(M.pend||0)+t.v,ae(),ls(),Ut=null,In(`<div class="shade mid"><div class="cd hero" role="dialog" aria-modal="true"><h3>While you were away</h3><div class="n">${jt(M.pend)}</div><p>${n<60?"You hadn't collected this yet":`${Cx(t.sec)} of work, at a quieter pace without you`}${t.full?`. ${M.priya?"10 hours is the most they'll do without you.":"They stop after 2 hours. Priya can keep them going for 10."}`:"."}${t.park?` ${t.park===1?"One lorry":t.park+" lorries"} parked up when the inspection ran out. Mick would sort that.`:""}</p><button class="btn wide" data-a="home">Collect</button></div></div>`))}function zx(){let n=_t("#cv"),t=null;n.addEventListener("pointerdown",o=>{no(),t={x:o.clientX,y:o.clientY,p:q.view.pan,m:0};try{n.setPointerCapture(o.pointerId)}catch{}}),n.addEventListener("pointermove",o=>{if(!t)return;let a=o.clientY-t.y;!t.m&&Math.hypot(a,o.clientX-t.x)>9&&(t.m=1),t.m&&(q.drag=1,q.view.pan=t.p-a*q.upp/Math.sin(44*Math.PI/180))});let e=o=>{if(!t)return;let a=t.m;if(t=null,q.drag=0,a||o.type==="pointercancel")return;let c=Ft&&Ft.bx?q.boxNear(o.clientX,o.clientY):-1;if(c>=0){Lx(c);return}let l=q.hit(o.clientX,o.clientY);l<0&&(l=q.near(o.clientX,o.clientY)),l>=0&&Uf(l)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e),n.addEventListener("wheel",o=>{q.view.pan+=o.deltaY*q.upp,o.preventDefault()},{passive:!1});let i=0,s=0,r=()=>{clearTimeout(i),clearInterval(s),i=s=0};_t("#tags").addEventListener("pointerdown",o=>{let a=o.target.closest("[data-up]");if(no(),!a)return;let c=+a.dataset.up;Ac=0,r(),M.r[c].l&&(i=setTimeout(()=>{s=setInterval(()=>{Ac=1,Lf(c,1)||r()},115)},380))}),["pointerup","pointercancel","blur"].forEach(o=>addEventListener(o,r)),document.addEventListener("click",o=>{no();let a=o.target.closest("[data-up],[data-call],[data-ans],[data-a]");if(!a)return;let c=a.dataset;if(c.up!==void 0){if(Ac){Ac=0;return}Lf(+c.up)}else if(c.call!==void 0)Uf(+c.call);else if(c.ans!==void 0)Bx(+c.ans);else{let[l,h]=c.a.split(":");["team","yard","know","set","shut","start","jobs","pickj","pickn","swap","ocrs","qz"].includes(l)&&Tt("tap"),hs[l]&&hs[l](h)}}),document.addEventListener("gesturestart",o=>o.preventDefault()),document.addEventListener("contextmenu",o=>o.preventDefault()),addEventListener("keydown",o=>{o.key==="Escape"&&ls()}),addEventListener("resize",Jf),addEventListener("pagehide",ae),document.addEventListener("visibilitychange",()=>{document.hidden?(ae(),Pf()):(no(),jh())}),n.addEventListener("webglcontextlost",o=>{o.preventDefault(),ae(),setTimeout(()=>location.reload(),300)})}function Jf(){let n=innerWidth,t=innerHeight,e=t<480&&n>t;q.pads.t=e?20:(_t("#hud").getBoundingClientRect().bottom||70)+8,q.pads.b=e?20:_t("#dock").getBoundingClientRect().height+14,q.size(n,t)}function Kf(n){let t=Math.min(n,60);for(;t>0;){let e=Math.min(.2,t);uh(M,e,Ix),t-=e}if(M.con&&M.con.hold&&q.sched[M.con.i]&&(q.sched[M.con.i].t0+=n),q.step(Math.min(n,.1)+Math.max(0,n-.1)),Wf(),Ft&&!Ut)if((!Ft.bx||!cn&&Hh())&&(Ft.t-=n),Ft.bx){let e=`Tap the boxes: ${Math.max(0,Math.ceil(Ft.t))}`,i=_t(".vis i");i&&i.textContent!==e&&(i.textContent=e),Ft.t<=0&&Hf()}else(Ft.t<=0||Ft.con&&!(M.con&&M.con.hold)||Ft.tb&&!M.tb)&&ai();else if(!Ft&&!Ut&&M.con&&M.con.hold&&!_t("#over").firstChild)Lc();else if(!Ft&&!Ut&&M.tb&&Hh())(M.tb.i<0||!M.r[M.tb.i].on)&&(M.tb.k!=="boxes"||!cn)&&Gf();else if(!Ft&&!Ut&&!cn&&Hh()&&M.seen.intro&&Lh(M)){let e=Uh(M);e&&e.saved&&(ve({snow:"Snow, but the yard's gritted",bridge:"Low bridge missed",spill:"Diesel leak soaked up",theft:"Thieves gave up"}[e.k],`${ni[e.saved].n} paid off`),Tt("step")),ae()}else!Ft&&!Ut&&!M.con&&M.evT<=0&&M.seen.intro&&!_t("#over").firstChild&&Xf()}function jf(n){Bf&&requestAnimationFrame(jf);let t=Date.now(),e=Rc?(t-Rc)/1e3:0;Rc=t,e<0&&(e=0),e>60&&(Jh(e),e=0),Kh(e),e&&e<.5&&as[1]>=0&&(as[0]+=e,as[1]++,as[1]>150&&(as[0]/as[1]>.034&&q.lower(),as=[0,M.t<400?0:-1]))}function Kh(n){Kf(n),q.look(n),q.draw(),qh(),Qs+=(M.cash-Qs)*Math.min(1,n*9),Math.abs(M.cash-Qs)<Math.max(.5,M.cash*.002)&&(Qs=M.cash);let t=jt(Qs),e=_t("#mn");if(e.textContent!==t&&(e.textContent=t),Gh+=n,Gh>.12||!n){Gh=0;for(let c=0;c<6;c++)Di(c);Ae();let i=dc(M),s=i?jt(i)+" a second":"Hire a driver to earn on its own",r=_t("#ps"),o=i?s:"";r.textContent!==o&&(r.textContent=o);let a=_t(".boost");if(M.boost>0){a||(a=kn('<div class="boost"></div>'),_t("#bst").append(a));let c="Double money "+Math.ceil(M.boost)+" s";a.textContent!==c&&(a.textContent=c)}else a&&a.remove();if(!M.con&&(!M.bd||M.bdDay!==Xh())&&wh(M,Xh())&&(Tt("ping"),ve(M.n.con?"New contracts are in":"Your first contracts are in","Pick one of three"),nr()),cn==="jobs"&&M.con){let c=_t("#cst");if(c){let l=$f();c.textContent!==l&&(c.textContent=l);let h=_t(".jb u");h&&(h.style.width=M.con.p/M.con.D*100+"%")}}else cn==="jobs"&&_t("#bdt")&&(_t("#bdt").textContent=ln(M.bdT));if(M.night&&!M.night.told&&Ri(M)&&(M.night.told=1,Tt("ping"),ve(`${te[M.night.dr].n} is back from ${M.night.to}`,"Collect it in Contracts"),nr()),cn==="team"&&_n===null||cn==="yard"){let c=M.r.map((l,h)=>M.cash>=es[h]?1:0).join("")+["mick","priya"].map(l=>M.cash>=Ti[l].c?1:0).join("")+(Cn[M.tier+1]&&M.cash>=Cn[M.tier+1].c?1:0)+Object.keys(ni).map(l=>M.cash>=eo(M,l)?1:0).join("");if(c!==hs.k){let l=hs.k;hs.k=c,l&&me(cn,1)}}}Vh+=n,Vh>5&&(Vh=0,ae())}async function Vx(){try{await Promise.race([document.fonts.load("900 64px Rubik"),new Promise(e=>setTimeout(e,2500))])}catch{}M=Rx();let n=!M;M||(M=Ys(),M.last=Date.now()),jh(),zh(!!M.snd);try{q=new rc(_t("#cv"))}catch{_t("#splash").innerHTML=`<div style="padding:24px;font-size:18px;font-weight:600">This phone can't show the 3D yard. Try another browser.</div>`;return}Vf(),tr(),q.site(Ei[M.site%3].sky),Ae();for(let e=0;e<6;e++)Di(e);Pc(),Jf(),q.look(0,1),zx();let t=(Date.now()-M.last)/1e3;M.seen.intro?Jh(t):Zf(),M.con&&M.con.hold&&!Ft&&Lc(),ae(),Rc=Date.now(),window.__yard={TRB:Ye,CARDS:yn,ask:eu,boxAt(){let e=q.props.boxes;return e?e.children.filter(i=>i.visible).map(i=>q.scr(i.position.x,.5,i.position.z)):[]},get card(){return Ut},get vis(){return Ft},scene:Wf,troubled:Gf,openTr:tu,reset(){Ut=null,In(""),ls(),ai(),Object.keys(q.props).forEach(e=>q.prop(e,0))},get s(){return M},set s(e){M=e},Y:q,G:kh,tock:Kh,step:Kf,world:Pc,visit:Xf,open:me,back:Jh,report:Yf,stop(){Bf=!1},upd:Di,A:hs},Kh(0),requestAnimationFrame(()=>{_t("#splash").classList.add("go"),setTimeout(()=>_t("#splash")&&_t("#splash").remove(),600),requestAnimationFrame(jf)})}Vx();})();
