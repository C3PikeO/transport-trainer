(()=>{var gp=Object.defineProperty;var yp=(n,t)=>{for(var e in t)gp(n,e,{get:t[e],enumerable:!0})};var zu=0,Sc=1,Vu=2;var wc=1,oa=2,On=3,Zn=0,Oe=1,gn=2,Qn=0,Wi=1,kr=2,Tc=3,Ec=4,Gu=5,xi=100,Hu=101,Wu=102,Xu=103,$u=104,qu=200,Yu=201,Zu=202,Ju=203,Uo=204,No=205,Ku=206,ju=207,Qu=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,aa=0,la=1,ca=2,Xi=3,ha=4,ua=5,da=6,fa=7,pa=0,od=1,ad=2,ti=0,ld=1,cd=2,hd=3,ma=4,ud=5,dd=6,fd=7;var Ac=300,Ki=301,ji=302,ga=303,ya=304,zr=306,Fo=1e3,yi=1001,Oo=1002,tn=1003,pd=1004;var Vr=1005;var En=1006,xa=1007;var wi=1008;var Cn=1009,Cc=1010,Rc=1011,Bs=1012,va=1013,Ti=1014,Rn=1015,ks=1016,_a=1017,ba=1018,zs=1020,Ic=35902,Pc=35899,Dc=1021,Lc=1022,yn=1023,Is=1026,Vs=1027,Ma=1028,Sa=1029,Uc=1030,wa=1031;var Ta=1033,Gr=33776,Hr=33777,Wr=33778,Xr=33779,Ea=35840,Aa=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,Da=37496,La=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,ka=37814,za=37815,Va=37816,Ga=37817,Ha=37818,Wa=37819,Xa=37820,$a=37821,qa=36492,Ya=36494,Za=36495,Ja=36283,Ka=36284,ja=36285,Qa=36286;var xr=2300,Bo=2301,Lo=2302,pc=2400,mc=2401,gc=2402;var md=3200,gd=3201;var tl=0,yd=1,ei="",Ze="srgb",$i="srgb-linear",vr="linear",re="srgb";var Hi=7680;var yc=519,xd=512,vd=513,_d=514,Nc=515,bd=516,Md=517,Sd=518,wd=519,xc=35044;var Fc="300 es",Tn=2e3,_r=2001;var Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,ko=180/Math.PI;function $r(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Yt(n,t,e){return Math.max(t,Math.min(e,n))}function xp(n,t){return(n%t+t)%t}function Wl(n,t,e){return(1-e)*n+e*t}function hr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Gt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=y;return}if(u!==y||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*y,w=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let C=Math.sqrt(T),A=Math.atan2(C,p*w);g=Math.sin(g*A)/C,a=Math.sin(a*A)/C}let b=a*w;if(l=l*g+d*b,c=c*g+f*b,h=h*g+m*b,u=u*g+y*b,g===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new P,gu=new en,zt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],y=s[0],g=s[3],p=s[6],w=s[1],T=s[4],b=s[7],C=s[2],A=s[5],I=s[8];return r[0]=o*y+a*w+l*C,r[3]=o*g+a*T+l*A,r[6]=o*p+a*b+l*I,r[1]=c*y+h*w+u*C,r[4]=c*g+h*T+u*A,r[7]=c*p+h*b+u*I,r[2]=d*y+f*w+m*C,r[5]=d*g+f*T+m*A,r[8]=d*p+f*b+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($l.makeScale(t,e)),this}rotate(t){return this.premultiply($l.makeRotation(-t)),this}translate(t,e){return this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new zt;function Oc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Td(){let n=br("canvas");return n.style.display="block",n}var yu={};function Ps(n){n in yu||(yu[n]=!0,console.warn(n))}function Ed(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){let n={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$i]:{primaries:t,whitePoint:i,transfer:vr,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:i,transfer:re,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),n}var Jt=vp();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gs===void 0&&(gs=br("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_p=0,Ds=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=$r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ql(s[o].image)):r.push(ql(s[o]))}else r=ql(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bp=0,Yl=new P,Je=class n extends Jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=yi,s=yi,r=En,o=wi,a=yn,l=Cn,c=n.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=$r(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fo:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fo:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Ac;Je.DEFAULT_ANISOTROPY=1;var se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(f+1)/2,C=(p+1)/2,A=(h+d)/4,I=(u+y)/4,L=(m+g)/4;return T>b&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=A/i,r=I/i):b>C?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=L/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=I/r,s=L/r),this.set(i,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-y)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends Jn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Je(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Vo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Mr=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),mo.subVectors(this.max,ur),ys.subVectors(t.a,ur),xs.subVectors(t.b,ur),vs.subVectors(t.c,ur),hi.subVectors(xs,ys),ui.subVectors(vs,xs),ki.subVectors(ys,vs);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-ki.z,ki.y,hi.z,0,-hi.x,ui.z,0,-ui.x,ki.z,0,-ki.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-ki.y,ki.x,0];return!Zl(e,ys,xs,vs,mo)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,ys,xs,vs,mo))?!1:(go.crossVectors(hi,ui),e=[go.x,go.y,go.z],Zl(e,ys,xs,vs,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hn=[new P,new P,new P,new P,new P,new P,new P,new P],Mn=new P,po=new Nn,ys=new P,xs=new P,vs=new P,hi=new P,ui=new P,ki=new P,ur=new P,mo=new P,go=new P,zi=new P;function Zl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mp=new Nn,dr=new P,Jl=new P,vi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Jl)),this.expandByPoint(dr.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wn=new P,Kl=new P,yo=new P,di=new P,jl=new P,xo=new P,Ql=new P,Sr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Kl.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Kl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=di.dot(this.direction),l=-di.dot(yo),c=di.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kl).addScaledVector(yo,d),f}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){jl.subVectors(e,t),xo.subVectors(i,t),Ql.crossVectors(jl,xo);let o=this.direction.dot(Ql),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);let l=a*this.direction.dot(xo.crossVectors(di,xo));if(l<0)return null;let c=a*this.direction.dot(jl.cross(di));if(c<0||l+c>o)return null;let h=-a*di.dot(Ql);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,m,y,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;e[0]=d+y*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,wp)}lookAt(t,e,i){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),fi.crossVectors(i,an),fi.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),fi.crossVectors(i,an)),fi.normalize(),vo.crossVectors(an,fi),s[0]=fi.x,s[4]=vo.x,s[8]=an.x,s[1]=fi.y,s[5]=vo.y,s[9]=an.y,s[2]=fi.z,s[6]=vo.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],y=i[6],g=i[10],p=i[14],w=i[3],T=i[7],b=i[11],C=i[15],A=s[0],I=s[4],L=s[8],S=s[12],M=s[1],D=s[5],O=s[9],V=s[13],X=s[2],Y=s[6],$=s[10],it=s[14],G=s[3],lt=s[7],dt=s[11],At=s[15];return r[0]=o*A+a*M+l*X+c*G,r[4]=o*I+a*D+l*Y+c*lt,r[8]=o*L+a*O+l*$+c*dt,r[12]=o*S+a*V+l*it+c*At,r[1]=h*A+u*M+d*X+f*G,r[5]=h*I+u*D+d*Y+f*lt,r[9]=h*L+u*O+d*$+f*dt,r[13]=h*S+u*V+d*it+f*At,r[2]=m*A+y*M+g*X+p*G,r[6]=m*I+y*D+g*Y+p*lt,r[10]=m*L+y*O+g*$+p*dt,r[14]=m*S+y*V+g*it+p*At,r[3]=w*A+T*M+b*X+C*G,r[7]=w*I+T*D+b*Y+C*lt,r[11]=w*L+T*O+b*$+C*dt,r[15]=w*S+T*V+b*it+C*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],y=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+y*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],y=t[13],g=t[14],p=t[15],w=u*g*c-y*d*c+y*l*f-a*g*f-u*l*p+a*d*p,T=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,b=h*y*c-m*u*c+m*a*f-o*y*f-h*a*p+o*u*p,C=m*u*l-h*y*l-m*a*d+o*y*d+h*a*g-o*u*g,A=e*w+i*T+s*b+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=w*I,t[1]=(y*d*r-u*g*r-y*s*f+i*g*f+u*s*p-i*d*p)*I,t[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*p+i*l*p)*I,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*I,t[4]=T*I,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*I,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*I,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*I,t[8]=b*I,t[9]=(m*u*r-h*y*r-m*i*f+e*y*f+h*i*p-e*u*p)*I,t[10]=(o*y*r-m*a*r+m*i*c-e*y*c-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*I,t[12]=C*I,t[13]=(h*y*s-m*u*s+m*i*d-e*y*d-h*i*g+e*u*g)*I,t[14]=(m*a*s-o*y*s-m*i*l+e*y*l+o*i*g-e*a*g)*I,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,y=o*h,g=o*u,p=a*u,w=l*c,T=l*h,b=l*u,C=i.x,A=i.y,I=i.z;return s[0]=(1-(y+p))*C,s[1]=(f+b)*C,s[2]=(m-T)*C,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(d+p))*A,s[6]=(g+w)*A,s[7]=0,s[8]=(m+T)*I,s[9]=(g-w)*I,s[10]=(1-(d+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let c=1/r,h=1/o,u=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Tn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===_r)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Tn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Tn)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===_r)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_s=new P,Sn=new te,Sp=new P(0,0,0),wp=new P(1,1,1),fi=new P,vo=new P,an=new P,_u=new te,bu=new en,Xe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bu.setFromEuler(this),this.setFromQuaternion(bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tp=0,Mu=new P,bs=new en,Xn=new te,_o=new P,fr=new P,Ep=new P,Ap=new en,Su=new P(1,0,0),wu=new P(0,1,0),Tu=new P(0,0,1),Eu={type:"added"},Cp={type:"removed"},Ms={type:"childadded",child:null},tc={type:"childremoved",child:null},Le=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Xe,i=new en,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new zt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_o.copy(t):_o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(fr,_o,this.up):Xn.lookAt(_o,fr,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(Xn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Le.DEFAULT_UP=new P(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new P,$n=new P,ec=new P,qn=new P,Ss=new P,ws=new P,Au=new P,nc=new P,ic=new P,sc=new P,rc=new se,oc=new se,ac=new se,gi=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wn.subVectors(s,e),$n.subVectors(i,e),ec.subVectors(t,e);let o=wn.dot(wn),a=wn.dot($n),l=wn.dot(ec),c=$n.dot($n),h=$n.dot(ec),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,i),ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(t,e,i,s){return wn.subVectors(i,e),$n.subVectors(t,e),wn.cross($n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),wn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,i),ws.subVectors(r,i),nc.subVectors(t,i);let l=Ss.dot(nc),c=ws.dot(nc);if(l<=0&&c<=0)return e.copy(i);ic.subVectors(t,s);let h=Ss.dot(ic),u=ws.dot(ic);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ss,o);sc.subVectors(t,r);let f=Ss.dot(sc),m=ws.dot(sc);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(ws,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Au.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Au,a);let p=1/(g+y+d);return o=y*p,a=d*p,e.copy(i).addScaledVector(Ss,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function lc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Jt.workingColorSpace){if(t=xp(t,1),e=Yt(e,0,1),i=Yt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lc(o,r,t+1/3),this.g=lc(o,r,t),this.b=lc(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let i=Ad[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Jt.workingToColorSpace(He.copy(this),t),Math.round(Yt(He.r*255,0,255))*65536+Math.round(Yt(He.g*255,0,255))*256+Math.round(Yt(He.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(He.copy(this),e);let i=He.r,s=He.g,r=He.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ze){Jt.workingToColorSpace(He.copy(this),t);let e=He.r,i=He.g,s=He.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(bo);let i=Wl(pi.h,bo.h,e),s=Wl(pi.s,bo.s,e),r=Wl(pi.l,bo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Ot;Ot.NAMES=Ad;var Rp=0,Kn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Wi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=No,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uo&&(i.blendSrc=this.blendSrc),this.blendDst!==No&&(i.blendDst=this.blendDst),this.blendEquation!==xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new P,Mo=new Gt,Ip=0,De=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=hr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}};var wr=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Tr=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pp=0,pn=new te,cc=new Le,Ts=new P,ln=new Nn,pr=new Nn,Pe=new P,cn=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oc(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(ln.min,pr.min),ln.expandByPoint(Pe),Pe.addVectors(ln.max,pr.max),ln.expandByPoint(Pe)):(ln.expandByPoint(pr.min),ln.expandByPoint(pr.max))}ln.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pe.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),Pe.add(Ts)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new P,l[L]=new P;let c=new P,h=new P,u=new P,d=new Gt,f=new Gt,m=new Gt,y=new P,g=new P;function p(L,S,M){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[L].add(y),a[S].add(y),a[M].add(y),l[L].add(g),l[S].add(g),l[M].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){let M=w[L],D=M.start,O=M.count;for(let V=D,X=D+O;V<X;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let T=new P,b=new P,C=new P,A=new P;function I(L){C.fromBufferAttribute(s,L),A.copy(C);let S=a[L];T.copy(S),T.sub(C.multiplyScalar(C.dot(S))).normalize(),b.crossVectors(A,S);let D=b.dot(l[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,D)}for(let L=0,S=w.length;L<S;++L){let M=w[L],D=M.start,O=M.count;for(let V=D,X=D+O;V<X;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new te,Vi=new Sr,So=new vi,Ru=new P,wo=new P,To=new P,Eo=new P,hc=new P,Ao=new P,Iu=new P,Co=new P,ae=class extends Le{constructor(t=new cn,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hc.fromBufferAttribute(u,t),o?Ao.addScaledVector(hc,h):Ao.addScaledVector(hc.sub(e),h))}e.add(Ao)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(So.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(So,Ru)===null||Vi.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Cu),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),T=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=w,C=T;b<C;b+=3){let A=a.getX(b),I=a.getX(b+1),L=a.getX(b+2);s=Ro(this,p,t,i,c,h,u,A,I,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let w=a.getX(g),T=a.getX(g+1),b=a.getX(g+2);s=Ro(this,o,t,i,c,h,u,w,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=w,C=T;b<C;b+=3){let A=b,I=b+1,L=b+2;s=Ro(this,p,t,i,c,h,u,A,I,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let w=g,T=g+1,b=g+2;s=Ro(this,o,t,i,c,h,u,w,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Dp(n,t,e,i,s,r,o,a){let l;if(t.side===Oe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Zn,a),l===null)return null;Co.copy(a),Co.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Co);return c<e.near||c>e.far?null:{distance:c,point:Co.clone(),object:n}}function Ro(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,wo),n.getVertexPosition(l,To),n.getVertexPosition(c,Eo);let h=Dp(n,t,e,i,wo,To,Eo,Iu);if(h){let u=new P;gi.getBarycoord(Iu,wo,To,Eo,u),s&&(h.uv=gi.getInterpolatedAttribute(s,a,l,c,u,new Gt)),r&&(h.uv1=gi.getInterpolatedAttribute(r,a,l,c,u,new Gt)),o&&(h.normal=gi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};gi.getNormal(wo,To,Eo,d.normal),h.face=d,h.barycoord=u}return h}var mn=class n extends cn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function m(y,g,p,w,T,b,C,A,I,L,S){let M=b/I,D=C/L,O=b/2,V=C/2,X=A/2,Y=I+1,$=L+1,it=0,G=0,lt=new P;for(let dt=0;dt<$;dt++){let At=dt*D-V;for(let $t=0;$t<Y;$t++){let he=$t*M-O;lt[y]=he*w,lt[g]=At*T,lt[p]=X,c.push(lt.x,lt.y,lt.z),lt[y]=0,lt[g]=0,lt[p]=A>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push($t/I),u.push(1-dt/L),it+=1}}for(let dt=0;dt<L;dt++)for(let At=0;At<I;At++){let $t=d+At+Y*dt,he=d+At+Y*(dt+1),ye=d+(At+1)+Y*(dt+1),ne=d+(At+1)+Y*dt;l.push($t,he,ne),l.push(he,ye,ne),G+=6}a.addGroup(f,G,S),f+=G,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $e(n){let t={};for(let e=0;e<n.length;e++){let i=Qi(n[e]);for(let s in i)t[s]=i[s]}return t}function Lp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Cd={clone:Qi,merge:$e},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Er=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new P,Pu=new Gt,Du=new Gt,Fe=class extends Er{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Du),e.subVectors(Du,Pu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,As=1,Ho=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Es,As,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Es,As,t,e);r.layers=this.layers,this.add(r);let o=new Fe(Es,As,t,e);o.layers=this.layers,this.add(o);let a=new Fe(Es,As,t,e);a.layers=this.layers,this.add(a);let l=new Fe(Es,As,t,e);l.layers=this.layers,this.add(l);let c=new Fe(Es,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ar=class extends Je{constructor(t=[],e=Ki,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:Qn});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=En),new Ho(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},We=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fp={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var qi=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xo=class extends Je{constructor(t=null,e=1,i=1,s,r,o,a,l,c=tn,h=tn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new te,Lu=new te,Io=[],Uu=new Nn,Op=new te,mr=new ae,gr=new vi,_i=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),Uu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),gr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(i),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Lu.multiplyMatrices(i,Cs),mr.matrixWorld=Lu,mr.raycast(t,Io);for(let o=0,a=Io.length;o<a;o++){let l=Io[o];l.instanceId=r,l.object=this,e.push(l)}Io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(s*this.count),s,this.count,Ma,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uc=new P,Bp=new P,kp=new zt,Ln=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=uc.subVectors(i,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(uc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kp.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new vi,zp=new Gt(.5,.5),Po=new P,Fs=class{constructor(t=new Ln,e=new Ln,i=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Tn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],g=r[10],p=r[11],w=r[12],T=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,p-m,C-w).normalize(),s[1].setComponents(c+o,f+h,p+m,C+w).normalize(),s[2].setComponents(c+a,f+u,p+y,C+T).normalize(),s[3].setComponents(c-a,f-u,p-y,C-T).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,f-d,p-g,C-b).normalize();else if(s[4].setComponents(c-l,f-d,p-g,C-b).normalize(),e===Tn)s[5].setComponents(c+l,f+d,p+g,C+b).normalize();else if(e===_r)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=zp.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends Je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rr=class extends Je{constructor(t,e,i=Ti,s,r,o,a=tn,l=tn,c,h=Is,u=1){if(h!==Is&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ir=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Pr=class n extends cn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class n extends cn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],g=i/2,p=0;w(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(f,2));function w(){let b=new P,C=new P,A=0,I=(e-t)/i;for(let L=0;L<=r;L++){let S=[],M=L/r,D=M*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,X=V*l+a,Y=Math.sin(X),$=Math.cos(X);C.x=D*Y,C.y=-M*i+g,C.z=D*$,u.push(C.x,C.y,C.z),b.set(Y,I,$).normalize(),d.push(b.x,b.y,b.z),f.push(V,1-M),S.push(m++)}y.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let M=y[S][L],D=y[S+1][L],O=y[S+1][L+1],V=y[S][L+1];(t>0||S!==0)&&(h.push(M,D,V),A+=3),(e>0||S!==r-1)&&(h.push(D,O,V),A+=3)}c.addGroup(p,A,0),p+=A}function T(b){let C=m,A=new Gt,I=new P,L=0,S=b===!0?t:e,M=b===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let X=O/s*l+a,Y=Math.cos(X),$=Math.sin(X);I.x=S*$,I.y=g*M,I.z=S*Y,u.push(I.x,I.y,I.z),d.push(0,M,0),A.x=Y*.5+.5,A.y=$*.5*M+.5,f.push(A.x,A.y),m++}for(let O=0;O<s;O++){let V=C+O,X=D+O;b===!0?h.push(X,X+1,V):h.push(X+1,X,V),L+=3}c.addGroup(p,L,b===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dr=class n extends jn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$o=class n extends cn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let T=new P,b=new P,C=new P;for(let A=0;A<e.length;A+=3)f(e[A+0],T),f(e[A+1],b),f(e[A+2],C),l(T,b,C,w)}function l(w,T,b,C){let A=C+1,I=[];for(let L=0;L<=A;L++){I[L]=[];let S=w.clone().lerp(b,L/A),M=T.clone().lerp(b,L/A),D=A-L;for(let O=0;O<=D;O++)O===0&&L===A?I[L][O]=S:I[L][O]=S.clone().lerp(M,O/D)}for(let L=0;L<A;L++)for(let S=0;S<2*(A-L)-1;S++){let M=Math.floor(S/2);S%2===0?(d(I[L][M+1]),d(I[L+1][M]),d(I[L][M])):(d(I[L][M+1]),d(I[L+1][M+1]),d(I[L+1][M]))}}function c(w){let T=new P;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(w),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let w=new P;for(let T=0;T<r.length;T+=3){w.x=r[T+0],w.y=r[T+1],w.z=r[T+2];let b=g(w)/2/Math.PI+.5,C=p(w)/Math.PI+.5;o.push(b,1-C)}m(),u()}function u(){for(let w=0;w<o.length;w+=6){let T=o[w+0],b=o[w+2],C=o[w+4],A=Math.max(T,b,C),I=Math.min(T,b,C);A>.9&&I<.1&&(T<.2&&(o[w+0]+=1),b<.2&&(o[w+2]+=1),C<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,T){let b=w*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function m(){let w=new P,T=new P,b=new P,C=new P,A=new Gt,I=new Gt,L=new Gt;for(let S=0,M=0;S<r.length;S+=9,M+=6){w.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),A.set(o[M+0],o[M+1]),I.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),C.copy(w).add(T).add(b).divideScalar(3);let D=g(C);y(A,M+0,w,D),y(I,M+2,T,D),y(L,M+4,b,D)}}function y(w,T,b,C){C<0&&w.x===1&&(o[T]=w.x-1),b.x===0&&b.z===0&&(o[T]=C/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var bi=class n extends $o{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yi=class n extends cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let w=p*d-o;for(let T=0;T<c;T++){let b=T*u-r;m.push(b,-w,0),y.push(0,0,1),g.push(T/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let T=w+c*p,b=w+c*(p+1),C=w+1+c*(p+1),A=w+1+c*p;f.push(T,b,A),f.push(b,C,A)}this.setIndex(f),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var nn=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Lr=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qo=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Do(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Vp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends Zi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mc:r=t,a=2*e-i;break;case gc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:o=t,l=2*i-e;break;case gc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,w=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,T=(-1-f)*g+(1.5+f)*y+.5*m,b=f*g-f*y;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+w*o[c+C]+T*o[l+C]+b*o[u+C];return r}},Jo=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ko=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Do(e,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Do(t.times,Array),values:Do(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Bo;var Mi=class extends hn{constructor(t,e,i){super(t,e,i)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=xr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends hn{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="color";var Qo=class extends hn{constructor(t,e,i,s){super(t,e,i,s)}};Qo.prototype.ValueTypeName="number";var ta=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ur=class extends hn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends hn{constructor(t,e,i){super(t,e,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=xr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends hn{constructor(t,e,i,s){super(t,e,i,s)}};ea.prototype.ValueTypeName="vector";var na=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rd=new na,ia=class{constructor(t){this.manager=t!==void 0?t:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Nr=class extends Os{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dc=new te,Nu=new P,Fu=new P,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ou=new te,yr=new P,fc=new P,vc=class extends sa{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(yr),fc.copy(i.position),fc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(fc),i.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),Ou.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou,i.coordinateSystem,i.reversedDepth)}},Ji=class extends Os{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fr=class extends Er{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_c=class extends sa{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ra=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var kc="\\[\\]\\.:\\/",Gp=new RegExp("["+kc+"]","g"),zc="[^"+kc+"]",Hp="[^"+kc.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",zc),Xp=/(WCOD+)?/.source.replace("WCOD",Hp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),Yp=new RegExp("^"+Wp+Xp+$p+qp+"$"),Zp=["material","materials","bones","map"],bc=class{constructor(t,e,i){let s=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(t){let e=Yp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=bc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ev=new Float32Array(1);var Bu=new te,Br=class{constructor(t,e,i=0,s=1/0){this.ray=new Sr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,i=[]){return Mc(t,this,i,e),i.sort(ku),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mc(t[s],this,i,e);return i.sort(ku),i}};function ku(n,t){return n.distance-t.distance}function Mc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Mc(r[o],t,e,!0)}}function Vc(n,t,e,i){let s=Jp(i);switch(e){case Dc:return n*t;case Ma:return n*t/s.components*s.byteLength;case Sa:return n*t/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case wa:return n*t*2/s.components*s.byteLength;case Lc:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case Ta:return n*t*4/s.components*s.byteLength;case Gr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(n,16)*Math.max(t,8)/4;case Ea:case Ca:return Math.max(n,8)*Math.max(t,8)/2;case Ia:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qa:case Ya:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ja:case Ka:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ja:case Qa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jp(n){switch(n){case Cn:case Cc:return{byteLength:1,components:1};case Bs:case Rc:case ks:return{byteLength:2,components:1};case _a:case ba:return{byteLength:2,components:4};case Ti:case va:case Rn:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function im(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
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
#endif`,ng=`struct PhysicalMaterial {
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
}`,ig=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,A0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`uniform vec3 color;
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
}`,N0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:om,alphamap_pars_fragment:am,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:ym,bumpmap_pars_fragment:xm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Mm,color_fragment:Sm,color_pars_fragment:wm,color_pars_vertex:Tm,color_vertex:Em,common:Am,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Im,displacementmap_vertex:Pm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Lm,colorspace_fragment:Um,colorspace_pars_fragment:Nm,envmap_fragment:Fm,envmap_common_pars_fragment:Om,envmap_pars_fragment:Bm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Jm,envmap_vertex:zm,fog_vertex:Vm,fog_pars_vertex:Gm,fog_fragment:Hm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:$m,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Km,lights_toon_pars_fragment:jm,lights_phong_fragment:Qm,lights_phong_pars_fragment:tg,lights_physical_fragment:eg,lights_physical_pars_fragment:ng,lights_fragment_begin:ig,lights_fragment_maps:sg,lights_fragment_end:rg,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:cg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:dg,map_particle_pars_fragment:fg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:yg,morphnormal_vertex:xg,morphtarget_pars_vertex:vg,morphtarget_vertex:_g,normal_fragment_begin:bg,normal_fragment_maps:Mg,normal_pars_fragment:Sg,normal_pars_vertex:wg,normal_vertex:Tg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Ig,opaque_fragment:Pg,packing:Dg,premultiplied_alpha_fragment:Lg,project_vertex:Ug,dithering_fragment:Ng,dithering_pars_fragment:Fg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:zg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Gg,skinbase_vertex:Hg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:$g,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:Zg,tonemapping_pars_fragment:Jg,transmission_fragment:Kg,transmission_pars_fragment:jg,uv_pars_fragment:Qg,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:o0,cube_vert:a0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distanceRGBA_vert:u0,distanceRGBA_frag:d0,equirect_vert:f0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:y0,meshbasic_frag:x0,meshlambert_vert:v0,meshlambert_frag:_0,meshmatcap_vert:b0,meshmatcap_frag:M0,meshnormal_vert:S0,meshnormal_frag:w0,meshphong_vert:T0,meshphong_frag:E0,meshphysical_vert:A0,meshphysical_frag:C0,meshtoon_vert:R0,meshtoon_frag:I0,points_vert:P0,points_frag:D0,shadow_vert:L0,shadow_frag:U0,sprite_vert:N0,sprite_frag:F0},at={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Bn={basic:{uniforms:$e([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:$e([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:$e([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:$e([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:$e([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:$e([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:$e([at.points,at.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:$e([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:$e([at.common,at.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:$e([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:$e([at.sprite,at.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:$e([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:$e([at.lights,at.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Bn.physical={uniforms:$e([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var el={r:0,b:0,g:0},ts=new Xe,O0=new te;function B0(n,t,e,i,s,r,o){let a=new Ot(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function y(T){let b=!1,C=m(T);C===null?p(a,l):C&&C.isColor&&(p(C,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(T,b){let C=m(b);C&&(C.isCubeTexture||C.mapping===zr)?(h===void 0&&(h=new ae(new mn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Qi(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(b.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(ts)),h.material.toneMapped=Jt.getTransfer(C.colorSpace)!==re,(u!==C||d!==C.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ae(new Yi(2,2),new An({name:"BackgroundMaterial",uniforms:Qi(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(C.colorSpace)!==re,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,b){T.getRGB(el,Bc(n)),i.buffers.color.setClear(el.r,el.g,el.b,b,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:y,addToRenderList:g,dispose:w}}function k0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,D,O,V,X){let Y=!1,$=u(V,O,D);r!==$&&(r=$,c(r.object)),Y=f(M,V,O,X),Y&&m(M,V,O,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,b(M,D,O,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,D,O){let V=O.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Y=X[D.id];Y===void 0&&(Y={},X[D.id]=Y);let $=Y[V];return $===void 0&&($=d(l()),Y[V]=$),$}function d(M){let D=[],O=[],V=[];for(let X=0;X<e;X++)D[X]=0,O[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:V,object:M,attributes:{},index:null}}function f(M,D,O,V){let X=r.attributes,Y=D.attributes,$=0,it=O.getAttributes();for(let G in it)if(it[G].location>=0){let dt=X[G],At=Y[G];if(At===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),dt===void 0||dt.attribute!==At||At&&dt.data!==At.data)return!0;$++}return r.attributesNum!==$||r.index!==V}function m(M,D,O,V){let X={},Y=D.attributes,$=0,it=O.getAttributes();for(let G in it)if(it[G].location>=0){let dt=Y[G];dt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let At={};At.attribute=dt,dt&&dt.data&&(At.data=dt.data),X[G]=At,$++}r.attributes=X,r.attributesNum=$,r.index=V}function y(){let M=r.newAttributes;for(let D=0,O=M.length;D<O;D++)M[D]=0}function g(M){p(M,0)}function p(M,D){let O=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;O[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),X[M]!==D&&(n.vertexAttribDivisor(M,D),X[M]=D)}function w(){let M=r.newAttributes,D=r.enabledAttributes;for(let O=0,V=D.length;O<V;O++)D[O]!==M[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function T(M,D,O,V,X,Y,$){$===!0?n.vertexAttribIPointer(M,D,O,X,Y):n.vertexAttribPointer(M,D,O,V,X,Y)}function b(M,D,O,V){y();let X=V.attributes,Y=O.getAttributes(),$=D.defaultAttributeValues;for(let it in Y){let G=Y[it];if(G.location>=0){let lt=X[it];if(lt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let dt=lt.normalized,At=lt.itemSize,$t=t.get(lt);if($t===void 0)continue;let he=$t.buffer,ye=$t.type,ne=$t.bytesPerElement,Z=ye===n.INT||ye===n.UNSIGNED_INT||lt.gpuType===va;if(lt.isInterleavedBufferAttribute){let j=lt.data,mt=j.stride,Ft=lt.offset;if(j.isInstancedInterleavedBuffer){for(let Et=0;Et<G.locationSize;Et++)p(G.location+Et,j.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Et=0;Et<G.locationSize;Et++)g(G.location+Et);n.bindBuffer(n.ARRAY_BUFFER,he);for(let Et=0;Et<G.locationSize;Et++)T(G.location+Et,At/G.locationSize,ye,dt,mt*ne,(Ft+At/G.locationSize*Et)*ne,Z)}else{if(lt.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)p(G.location+j,lt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let j=0;j<G.locationSize;j++)g(G.location+j);n.bindBuffer(n.ARRAY_BUFFER,he);for(let j=0;j<G.locationSize;j++)T(G.location+j,At/G.locationSize,ye,dt,At*ne,At/G.locationSize*j*ne,Z)}}else if($!==void 0){let dt=$[it];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(G.location,dt);break;case 3:n.vertexAttrib3fv(G.location,dt);break;case 4:n.vertexAttrib4fv(G.location,dt);break;default:n.vertexAttrib1fv(G.location,dt)}}}}w()}function C(){L();for(let M in i){let D=i[M];for(let O in D){let V=D[O];for(let X in V)h(V[X].object),delete V[X];delete D[O]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let D=i[M.id];for(let O in D){let V=D[O];for(let X in V)h(V[X].object),delete V[X];delete D[O]}delete i[M.id]}function I(M){for(let D in i){let O=i[D];if(O[M.id]===void 0)continue;let V=O[M.id];for(let X in V)h(V[X].object),delete V[X];delete O[M.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function z0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*d[y];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function V0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==yn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let L=I===ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Cn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Rn&&!L)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:C,maxSamples:A}}function G0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ln,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let w=r?0:i,T=w*4,b=p.clippingState||null;l.value=b,b=h(m,d,T,f);for(let C=0;C!==T;++C)b[C]=e[C];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=f+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,b=f;T!==y;++T,b+=4)o.copy(u[T]).applyMatrix4(w,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function H0(n){let t=new WeakMap;function e(o,a){return a===ga?o.mapping=Ki:a===ya&&(o.mapping=ji),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ga||a===ya)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wo(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Hs=4,Id=[.125,.215,.35,.446,.526,.582],is=20,Gc=new Fr,Pd=new Ot,Hc=null,Wc=0,Xc=0,$c=!1,ns=(1+Math.sqrt(5))/2,Gs=1/ns,Dd=[new P(-ns,Gs,0),new P(ns,Gs,0),new P(-Gs,0,ns),new P(Gs,0,ns),new P(0,ns,-Gs),new P(0,ns,Gs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],W0=new P,Xs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=W0}=r;Hc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hc,Wc,Xc),this._renderer.xr.enabled=$c,t.scissorTest=!1,nl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:ks,format:yn,colorSpace:$i,depthBuffer:!1},s=Ld(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X0(r)),this._blurMaterial=$0(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Gc)}_sceneToCubeUV(t,e,i,s,r){let l=new Fe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Pd),u.toneMapping=ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Fn({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new ae(new mn,y),p=!1,w=t.background;w?w.isColor&&(y.color.copy(w),t.background=null,p=!0):(y.color.copy(Pd),p=!0);for(let T=0;T<6;T++){let b=T%3;b===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):b===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let C=this._cubeSize;nl(s,b*C,T>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ki||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;nl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Gc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dd[(s-r-1)%Dd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);let p=[],w=0;for(let I=0;I<is;++I){let L=I/y,S=Math.exp(-L*L/2);p.push(S),I===0?w+=S:I<g&&(w+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=m,d.mipInt.value=T-i;let b=this._sizeLods[s],C=3*b*(s>T-Hs?s-T+Hs:0),A=4*(this._cubeSize-b);nl(e,C,A,3*b,2*b),l.setRenderTarget(e),l.render(u,Gc)}};function X0(n){let t=[],e=[],i=[],s=n,r=n-Hs+1+Id.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Hs?l=Id[o-n+Hs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,y=3,g=2,p=1,w=new Float32Array(y*m*f),T=new Float32Array(g*m*f),b=new Float32Array(p*m*f);for(let A=0;A<f;A++){let I=A%3*2/3-1,L=A>2?0:-1,S=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];w.set(S,y*m*A),T.set(d,g*m*A);let M=[A,A,A,A,A,A];b.set(M,p*m*A)}let C=new cn;C.setAttribute("position",new De(w,y)),C.setAttribute("uv",new De(T,g)),C.setAttribute("faceIndex",new De(b,p)),t.push(C),s>Hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ld(n,t,e){let i=new Un(n,t,e);return i.texture.mapping=zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function $0(n,t,e){let i=new Float32Array(is),s=new P(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nh(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ud(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Nd(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function nh(){return`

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
	`}function q0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ga||l===ya,h=l===Ki||l===ji;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Xs(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Xs(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Y0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ps("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Z0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,y=0;if(f!==null){let w=f.array;y=f.version;for(let T=0,b=w.length;T<b;T+=3){let C=w[T+0],A=w[T+1],I=w[T+2];d.push(C,A,A,I,I,C)}}else if(m!==void 0){let w=m.array;y=m.version;for(let T=0,b=w.length/3-1;T<b;T+=3){let C=T+0,A=T+1,I=T+2;d.push(C,A,A,I,I,C)}}else return;let g=new(Oc(d)?Tr:wr)(d,1);g.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function J0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,y,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*y[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j0(n,t,e){let i=new WeakMap,s=new se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),y===!0&&(T=3);let b=a.attributes.position.count*T,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*C*4*u),I=new Mr(A,b,C,u);I.type=Rn,I.needsUpdate=!0;let L=T*4;for(let M=0;M<u;M++){let D=g[M],O=p[M],V=w[M],X=b*C*4*M;for(let Y=0;Y<D.count;Y++){let $=Y*L;f===!0&&(s.fromBufferAttribute(D,Y),A[X+$+0]=s.x,A[X+$+1]=s.y,A[X+$+2]=s.z,A[X+$+3]=0),m===!0&&(s.fromBufferAttribute(O,Y),A[X+$+4]=s.x,A[X+$+5]=s.y,A[X+$+6]=s.z,A[X+$+7]=0),y===!0&&(s.fromBufferAttribute(V,Y),A[X+$+8]=s.x,A[X+$+9]=s.y,A[X+$+10]=s.z,A[X+$+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new Gt(b,C)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Q0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var tf=new Je,Fd=new Rr(1,1),ef=new Mr,nf=new Go,sf=new Ar,Od=[],Bd=[],kd=new Float32Array(16),zd=new Float32Array(9),Vd=new Float32Array(4);function $s(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rl(n,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),Re(e,i)}}function ry(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;zd.set(i),n.uniformMatrix3fv(this.addr,!1,zd),Re(e,i)}}function oy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;kd.set(i),n.uniformMatrix4fv(this.addr,!1,kd),Re(e,i)}}function ay(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function my(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fd.compareFunction=Nc,r=Fd):r=tf,e.setTexture2D(t||r,s)}function gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nf,s)}function yy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||sf,s)}function xy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ef,s)}function vy(n){switch(n){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return xy}}function _y(n,t){n.uniform1fv(this.addr,t)}function by(n,t){let e=$s(t,this.size,2);n.uniform2fv(this.addr,e)}function My(n,t){let e=$s(t,this.size,3);n.uniform3fv(this.addr,e)}function Sy(n,t){let e=$s(t,this.size,4);n.uniform4fv(this.addr,e)}function wy(n,t){let e=$s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ty(n,t){let e=$s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ey(n,t){let e=$s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ay(n,t){n.uniform1iv(this.addr,t)}function Cy(n,t){n.uniform2iv(this.addr,t)}function Ry(n,t){n.uniform3iv(this.addr,t)}function Iy(n,t){n.uniform4iv(this.addr,t)}function Py(n,t){n.uniform1uiv(this.addr,t)}function Dy(n,t){n.uniform2uiv(this.addr,t)}function Ly(n,t){n.uniform3uiv(this.addr,t)}function Uy(n,t){n.uniform4uiv(this.addr,t)}function Ny(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tf,r[o])}function Fy(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nf,r[o])}function Oy(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sf,r[o])}function By(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ef,r[o])}function ky(n){switch(n){case 5126:return _y;case 35664:return by;case 35665:return My;case 35666:return Sy;case 35674:return wy;case 35675:return Ty;case 35676:return Ey;case 5124:case 35670:return Ay;case 35667:case 35671:return Cy;case 35668:case 35672:return Ry;case 35669:case 35673:return Iy;case 5125:return Py;case 36294:return Dy;case 36295:return Ly;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}var Yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vy(e.type)}},Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ky(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Gd(n,t){n.seq.push(t),n.map[t.id]=t}function zy(n,t,e){let i=n.name,s=i.length;for(qc.lastIndex=0;;){let r=qc.exec(i),o=qc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gd(e,c===void 0?new Yc(a,n,t):new Zc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Jc(a),Gd(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);zy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Hd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vy=37297,Gy=0;function Hy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Wd=new zt;function Wy(n){Jt._getMatrix(Wd,Jt.workingColorSpace,n);let t=`mat3( ${Wd.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case vr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Hy(n.getShaderSource(t),a)}else return r}function Xy(n,t){let e=Wy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $y(n,t){let e;switch(t){case ld:e="Linear";break;case cd:e="Reinhard";break;case hd:e="Cineon";break;case ma:e="ACESFilmic";break;case dd:e="AgX";break;case fd:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new P;function qy(){Jt.getLuminanceCoefficients(il);let n=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function Zy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qr(n){return n!==""}function $d(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(Ky,Qy)}var jy=new Map;function Qy(n,t){let e=Wt[t];if(e===void 0){let i=jy.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}var tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(n){return n.replace(tx,ex)}function ex(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function nx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===oa?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function ix(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ki:case ji:t="ENVMAP_TYPE_CUBE";break;case zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ji&&(t="ENVMAP_MODE_REFRACTION"),t}function rx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pa:t="ENVMAP_BLENDING_MULTIPLY";break;case od:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function ox(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ax(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=nx(e),c=ix(e),h=sx(e),u=rx(e),d=ox(e),f=Yy(e),m=Zy(r),y=s.createProgram(),g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(g=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ti?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Xy("linearToOutputTexel",e.outputColorSpace),qy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=Kc(o),o=$d(o,e),o=qd(o,e),a=Kc(a),a=$d(a,e),a=qd(a,e),o=Yd(o),a=Yd(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=w+g+o,b=w+p+a,C=Hd(s,s.VERTEX_SHADER,T),A=Hd(s,s.FRAGMENT_SHADER,b);s.attachShader(y,C),s.attachShader(y,A),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(D){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(C)||"",X=s.getShaderInfoLog(A)||"",Y=O.trim(),$=V.trim(),it=X.trim(),G=!0,lt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,C,A);else{let dt=Xd(s,C,"vertex"),At=Xd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+dt+`
`+At)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):($===""||it==="")&&(lt=!1);lt&&(D.diagnostics={runnable:G,programLog:Y,vertexShader:{log:$,prefix:g},fragmentShader:{log:it,prefix:p}})}s.deleteShader(C),s.deleteShader(A),L=new Ws(s,y),S=Jy(s,y)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,Vy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=A,this}var lx=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qc(t),e.set(t,i)),i}},Qc=class{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}};function cx(n,t,e,i,s,r,o){let a=new Ls,l=new jc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,D,O,V){let X=O.fog,Y=V.geometry,$=S.isMeshStandardMaterial?O.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),G=it&&it.mapping===zr?it.image.height:null,lt=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,At=dt!==void 0?dt.length:0,$t=0;Y.morphAttributes.position!==void 0&&($t=1),Y.morphAttributes.normal!==void 0&&($t=2),Y.morphAttributes.color!==void 0&&($t=3);let he,ye,ne,Z;if(lt){let ie=Bn[lt];he=ie.vertexShader,ye=ie.fragmentShader}else he=S.vertexShader,ye=S.fragmentShader,l.update(S),ne=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);let j=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ft=V.isInstancedMesh===!0,Et=V.isBatchedMesh===!0,Zt=!!S.map,Ve=!!S.matcap,R=!!it,xe=!!S.aoMap,kt=!!S.lightMap,Lt=!!S.bumpMap,xt=!!S.normalMap,ve=!!S.displacementMap,vt=!!S.emissiveMap,Ht=!!S.metalnessMap,Ie=!!S.roughnessMap,we=S.anisotropy>0,E=S.clearcoat>0,v=S.dispersion>0,B=S.iridescence>0,q=S.sheen>0,K=S.transmission>0,H=we&&!!S.anisotropyMap,wt=E&&!!S.clearcoatMap,st=E&&!!S.clearcoatNormalMap,bt=E&&!!S.clearcoatRoughnessMap,Mt=B&&!!S.iridescenceMap,et=B&&!!S.iridescenceThicknessMap,ut=q&&!!S.sheenColorMap,Dt=q&&!!S.sheenRoughnessMap,St=!!S.specularMap,ct=!!S.specularColorMap,Vt=!!S.specularIntensityMap,U=K&&!!S.transmissionMap,nt=K&&!!S.thicknessMap,rt=!!S.gradientMap,pt=!!S.alphaMap,Q=S.alphaTest>0,J=!!S.alphaHash,yt=!!S.extensions,Bt=ti;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Bt=n.toneMapping);let ue={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:he,fragmentShader:ye,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Et,batchingColor:Et&&V._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&V.instanceColor!==null,instancingMorph:Ft&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:$i,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:Ve,envMap:R,envMapMode:R&&it.mapping,envMapCubeUVHeight:G,aoMap:xe,lightMap:kt,bumpMap:Lt,normalMap:xt,displacementMap:d&&ve,emissiveMap:vt,normalMapObjectSpace:xt&&S.normalMapType===yd,normalMapTangentSpace:xt&&S.normalMapType===tl,metalnessMap:Ht,roughnessMap:Ie,anisotropy:we,anisotropyMap:H,clearcoat:E,clearcoatMap:wt,clearcoatNormalMap:st,clearcoatRoughnessMap:bt,dispersion:v,iridescence:B,iridescenceMap:Mt,iridescenceThicknessMap:et,sheen:q,sheenColorMap:ut,sheenRoughnessMap:Dt,specularMap:St,specularColorMap:ct,specularIntensityMap:Vt,transmission:K,transmissionMap:U,thicknessMap:nt,gradientMap:rt,opaque:S.transparent===!1&&S.blending===Wi&&S.alphaToCoverage===!1,alphaMap:pt,alphaTest:Q,alphaHash:J,combine:S.combine,mapUv:Zt&&y(S.map.channel),aoMapUv:xe&&y(S.aoMap.channel),lightMapUv:kt&&y(S.lightMap.channel),bumpMapUv:Lt&&y(S.bumpMap.channel),normalMapUv:xt&&y(S.normalMap.channel),displacementMapUv:ve&&y(S.displacementMap.channel),emissiveMapUv:vt&&y(S.emissiveMap.channel),metalnessMapUv:Ht&&y(S.metalnessMap.channel),roughnessMapUv:Ie&&y(S.roughnessMap.channel),anisotropyMapUv:H&&y(S.anisotropyMap.channel),clearcoatMapUv:wt&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:et&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&y(S.sheenRoughnessMap.channel),specularMapUv:St&&y(S.specularMap.channel),specularColorMapUv:ct&&y(S.specularColorMap.channel),specularIntensityMapUv:Vt&&y(S.specularIntensityMap.channel),transmissionMapUv:U&&y(S.transmissionMap.channel),thicknessMapUv:nt&&y(S.thicknessMap.channel),alphaMapUv:pt&&y(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(xt||we),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Y.attributes.uv&&(Zt||pt),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:V.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:$t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:vt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gn,flipSided:S.side===Oe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:yt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&S.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(w(M,S),T(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function w(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let M=m[S.type],D;if(M){let O=Bn[M];D=Cd.clone(O.uniforms)}else D=S.uniforms;return D}function C(S,M){let D;for(let O=0,V=h.length;O<V;O++){let X=h[O];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new ax(n,M,S,r),h.push(D)),D}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:C,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:L}}function hx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ux(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Jd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,m,y,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=y,p.group=g),t++,p}function a(u,d,f,m,y,g){let p=o(u,d,f,m,y,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,y,g){let p=o(u,d,f,m,y,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||ux),i.length>1&&i.sort(d||Jd),s.length>1&&s.sort(d||Jd)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function dx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Kd,n.set(i,[o])):s>=r.length?(o=new Kd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function fx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ot};break;case"SpotLight":e={position:new P,direction:new P,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var mx=0;function gx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function yx(n){let t=new fx,e=px(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new te,o=new te;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,w=0,T=0,b=0,C=0,A=0,I=0;c.sort(gx);for(let S=0,M=c.length;S<M;S++){let D=c[S],O=D.color,V=D.intensity,X=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*V,u+=O.g*V,d+=O.b*V;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],V);I++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=D.shadow.matrix,w++}i.directional[f]=$,f++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(O).multiplyScalar(V),$.distance=X,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[y]=$;let it=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,it.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[y]=it.matrix,D.castShadow){let G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=Y,b++}y++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(O).multiplyScalar(V),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=$,g++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let it=D.shadow,G=e.get(D);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,G.shadowCameraNear=it.camera.near,G.shadowCameraFar=it.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=D.shadow.matrix,T++}i.point[m]=$,m++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(V),$.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[p]=$,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==b||L.numSpotMaps!==C||L.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=b+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,L.directionalLength=f,L.pointLength=m,L.spotLength=y,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=b,L.numSpotMaps=C,L.numLightProbes=I,i.version=mx++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let T=c[p];if(T.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(T.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(T.isRectAreaLight){let b=i.rectArea[m];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(T.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function jd(n){let t=new yx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jd(n),t.set(s,[a])):r>=o.length?(a=new jd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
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
}`;function bx(n,t,e){let i=new Fs,s=new Gt,r=new Gt,o=new se,a=new qo({depthPacking:gd}),l=new Yo,c={},h=e.maxTextureSize,u={[Zn]:Oe,[Oe]:Zn,[gn]:gn},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:vx,fragmentShader:_x}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new cn;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ae(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let p=this.type;this.render=function(A,I,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Qn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=p!==On&&this.type===On,X=p===On&&this.type!==On;for(let Y=0,$=A.length;Y<$;Y++){let it=A[Y],G=it.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let lt=G.getFrameExtents();if(s.multiply(lt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,G.mapSize.y=r.y)),G.map===null||V===!0||X===!0){let At=this.type!==On?{minFilter:tn,magFilter:tn}:{};G.map!==null&&G.map.dispose(),G.map=new Un(s.x,s.y,At),G.map.texture.name=it.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let dt=G.getViewportCount();for(let At=0;At<dt;At++){let $t=G.getViewport(At);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),O.viewport(o),G.updateMatrices(it,At),i=G.getFrustum(),b(I,L,G.camera,it,this.type)}G.isPointLightShadow!==!0&&this.type===On&&w(G,L),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,D)};function w(A,I){let L=t.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Un(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,L,d,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,L,f,y,null)}function T(A,I,L,S){let M=null,D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)M=D;else if(M=L.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=M.uuid,V=I.uuid,X=c[O];X===void 0&&(X={},c[O]=X);let Y=X[V];Y===void 0&&(Y=M.clone(),X[V]=Y,I.addEventListener("dispose",C)),M=Y}if(M.visible=I.visible,M.wireframe=I.wireframe,S===On?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=n.properties.get(M);O.light=L}return M}function b(A,I,L,S,M){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===On)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let V=t.update(A),X=A.material;if(Array.isArray(X)){let Y=V.groups;for(let $=0,it=Y.length;$<it;$++){let G=Y[$],lt=X[G.materialIndex];if(lt&&lt.visible){let dt=T(A,lt,S,M);A.onBeforeShadow(n,A,I,L,V,dt,G),n.renderBufferDirect(L,null,V,dt,A,G),A.onAfterShadow(n,A,I,L,V,dt,G)}}}else if(X.visible){let Y=T(A,X,S,M);A.onBeforeShadow(n,A,I,L,V,Y,null),n.renderBufferDirect(L,null,V,Y,A,null),A.onAfterShadow(n,A,I,L,V,Y,null)}}let O=A.children;for(let V=0,X=O.length;V<X;V++)b(O[V],I,L,S,M)}function C(A){A.target.removeEventListener("dispose",C);for(let L in c){let S=c[L],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Mx={[aa]:la,[ca]:da,[ha]:fa,[Xi]:ua,[la]:aa,[da]:ca,[fa]:ha,[ua]:Xi};function Sx(n,t){function e(){let U=!1,nt=new se,rt=null,pt=new se(0,0,0,0);return{setMask:function(Q){rt!==Q&&!U&&(n.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){U=Q},setClear:function(Q,J,yt,Bt,ue){ue===!0&&(Q*=Bt,J*=Bt,yt*=Bt),nt.set(Q,J,yt,Bt),pt.equals(nt)===!1&&(n.clearColor(Q,J,yt,Bt),pt.copy(nt))},reset:function(){U=!1,rt=null,pt.set(-1,0,0,0)}}}function i(){let U=!1,nt=!1,rt=null,pt=null,Q=null;return{setReversed:function(J){if(nt!==J){let yt=t.get("EXT_clip_control");J?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),nt=J;let Bt=Q;Q=null,this.setClear(Bt)}},getReversed:function(){return nt},setTest:function(J){J?j(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(J){rt!==J&&!U&&(n.depthMask(J),rt=J)},setFunc:function(J){if(nt&&(J=Mx[J]),pt!==J){switch(J){case aa:n.depthFunc(n.NEVER);break;case la:n.depthFunc(n.ALWAYS);break;case ca:n.depthFunc(n.LESS);break;case Xi:n.depthFunc(n.LEQUAL);break;case ha:n.depthFunc(n.EQUAL);break;case ua:n.depthFunc(n.GEQUAL);break;case da:n.depthFunc(n.GREATER);break;case fa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=J}},setLocked:function(J){U=J},setClear:function(J){Q!==J&&(nt&&(J=1-J),n.clearDepth(J),Q=J)},reset:function(){U=!1,rt=null,pt=null,Q=null,nt=!1}}}function s(){let U=!1,nt=null,rt=null,pt=null,Q=null,J=null,yt=null,Bt=null,ue=null;return{setTest:function(ie){U||(ie?j(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(ie){nt!==ie&&!U&&(n.stencilMask(ie),nt=ie)},setFunc:function(ie,Gn,Dn){(rt!==ie||pt!==Gn||Q!==Dn)&&(n.stencilFunc(ie,Gn,Dn),rt=ie,pt=Gn,Q=Dn)},setOp:function(ie,Gn,Dn){(J!==ie||yt!==Gn||Bt!==Dn)&&(n.stencilOp(ie,Gn,Dn),J=ie,yt=Gn,Bt=Dn)},setLocked:function(ie){U=ie},setClear:function(ie){ue!==ie&&(n.clearStencil(ie),ue=ie)},reset:function(){U=!1,nt=null,rt=null,pt=null,Q=null,J=null,yt=null,Bt=null,ue=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,w=null,T=null,b=null,C=null,A=null,I=new Ot(0,0,0),L=0,S=!1,M=null,D=null,O=null,V=null,X=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,it=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=it>=2);let lt=null,dt={},At=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),he=new se().fromArray(At),ye=new se().fromArray($t);function ne(U,nt,rt,pt){let Q=new Uint8Array(4),J=n.createTexture();n.bindTexture(U,J),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<rt;yt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(nt+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return J}let Z={};Z[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Xi),Lt(!1),xt(Sc),j(n.CULL_FACE),xe(Qn);function j(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function mt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ft(U,nt){return u[U]!==nt?(n.bindFramebuffer(U,nt),u[U]=nt,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Et(U,nt){let rt=f,pt=!1;if(U){rt=d.get(nt),rt===void 0&&(rt=[],d.set(nt,rt));let Q=U.textures;if(rt.length!==Q.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let J=0,yt=Q.length;J<yt;J++)rt[J]=n.COLOR_ATTACHMENT0+J;rt.length=Q.length,pt=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,pt=!0);pt&&n.drawBuffers(rt)}function Zt(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let Ve={[xi]:n.FUNC_ADD,[Hu]:n.FUNC_SUBTRACT,[Wu]:n.FUNC_REVERSE_SUBTRACT};Ve[Xu]=n.MIN,Ve[$u]=n.MAX;let R={[qu]:n.ZERO,[Yu]:n.ONE,[Zu]:n.SRC_COLOR,[Uo]:n.SRC_ALPHA,[ed]:n.SRC_ALPHA_SATURATE,[Qu]:n.DST_COLOR,[Ku]:n.DST_ALPHA,[Ju]:n.ONE_MINUS_SRC_COLOR,[No]:n.ONE_MINUS_SRC_ALPHA,[td]:n.ONE_MINUS_DST_COLOR,[ju]:n.ONE_MINUS_DST_ALPHA,[nd]:n.CONSTANT_COLOR,[id]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[rd]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(U,nt,rt,pt,Q,J,yt,Bt,ue,ie){if(U===Qn){y===!0&&(mt(n.BLEND),y=!1);return}if(y===!1&&(j(n.BLEND),y=!0),U!==Gu){if(U!==g||ie!==S){if((p!==xi||b!==xi)&&(n.blendEquation(n.FUNC_ADD),p=xi,b=xi),ie)switch(U){case Wi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kr:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,T=null,C=null,A=null,I.set(0,0,0),L=0,g=U,S=ie}return}Q=Q||nt,J=J||rt,yt=yt||pt,(nt!==p||Q!==b)&&(n.blendEquationSeparate(Ve[nt],Ve[Q]),p=nt,b=Q),(rt!==w||pt!==T||J!==C||yt!==A)&&(n.blendFuncSeparate(R[rt],R[pt],R[J],R[yt]),w=rt,T=pt,C=J,A=yt),(Bt.equals(I)===!1||ue!==L)&&(n.blendColor(Bt.r,Bt.g,Bt.b,ue),I.copy(Bt),L=ue),g=U,S=!1}function kt(U,nt){U.side===gn?mt(n.CULL_FACE):j(n.CULL_FACE);let rt=U.side===Oe;nt&&(rt=!rt),Lt(rt),U.blending===Wi&&U.transparent===!1?xe(Qn):xe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let pt=U.stencilWrite;a.setTest(pt),pt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function xt(U){U!==zu?(j(n.CULL_FACE),U!==D&&(U===Sc?n.cullFace(n.BACK):U===Vu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),D=U}function ve(U){U!==O&&($&&n.lineWidth(U),O=U)}function vt(U,nt,rt){U?(j(n.POLYGON_OFFSET_FILL),(V!==nt||X!==rt)&&(n.polygonOffset(nt,rt),V=nt,X=rt)):mt(n.POLYGON_OFFSET_FILL)}function Ht(U){U?j(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function Ie(U){U===void 0&&(U=n.TEXTURE0+Y-1),lt!==U&&(n.activeTexture(U),lt=U)}function we(U,nt,rt){rt===void 0&&(lt===null?rt=n.TEXTURE0+Y-1:rt=lt);let pt=dt[rt];pt===void 0&&(pt={type:void 0,texture:void 0},dt[rt]=pt),(pt.type!==U||pt.texture!==nt)&&(lt!==rt&&(n.activeTexture(rt),lt=rt),n.bindTexture(U,nt||Z[U]),pt.type=U,pt.texture=nt)}function E(){let U=dt[lt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(U){he.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),he.copy(U))}function Dt(U){ye.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ye.copy(U))}function St(U,nt){let rt=c.get(nt);rt===void 0&&(rt=new WeakMap,c.set(nt,rt));let pt=rt.get(U);pt===void 0&&(pt=n.getUniformBlockIndex(nt,U.name),rt.set(U,pt))}function ct(U,nt){let pt=c.get(nt).get(U);l.get(nt)!==pt&&(n.uniformBlockBinding(nt,pt,U.__bindingPointIndex),l.set(nt,pt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,dt={},u={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,w=null,T=null,b=null,C=null,A=null,I=new Ot(0,0,0),L=0,S=!1,M=null,D=null,O=null,V=null,X=null,he.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:mt,bindFramebuffer:Ft,drawBuffers:Et,useProgram:Zt,setBlending:xe,setMaterial:kt,setFlipSided:Lt,setCullFace:xt,setLineWidth:ve,setPolygonOffset:vt,setScissorTest:Ht,activeTexture:Ie,bindTexture:we,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:B,texImage2D:Mt,texImage3D:et,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:st,texStorage3D:bt,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:H,compressedTexSubImage3D:wt,scissor:ut,viewport:Dt,reset:Vt}}function wx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return f?new OffscreenCanvas(E,v):br("canvas")}function y(E,v,B){let q=1,K=we(E);if((K.width>B||K.height>B)&&(q=B/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let H=Math.floor(q*K.width),wt=Math.floor(q*K.height);u===void 0&&(u=m(H,wt));let st=v?m(H,wt):u;return st.width=H,st.height=wt,st.getContext("2d").drawImage(E,0,0,H,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+H+"x"+wt+")."),st}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,v,B,q,K=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let H=v;if(v===n.RED&&(B===n.FLOAT&&(H=n.R32F),B===n.HALF_FLOAT&&(H=n.R16F),B===n.UNSIGNED_BYTE&&(H=n.R8)),v===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.R8UI),B===n.UNSIGNED_SHORT&&(H=n.R16UI),B===n.UNSIGNED_INT&&(H=n.R32UI),B===n.BYTE&&(H=n.R8I),B===n.SHORT&&(H=n.R16I),B===n.INT&&(H=n.R32I)),v===n.RG&&(B===n.FLOAT&&(H=n.RG32F),B===n.HALF_FLOAT&&(H=n.RG16F),B===n.UNSIGNED_BYTE&&(H=n.RG8)),v===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RG8UI),B===n.UNSIGNED_SHORT&&(H=n.RG16UI),B===n.UNSIGNED_INT&&(H=n.RG32UI),B===n.BYTE&&(H=n.RG8I),B===n.SHORT&&(H=n.RG16I),B===n.INT&&(H=n.RG32I)),v===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RGB8UI),B===n.UNSIGNED_SHORT&&(H=n.RGB16UI),B===n.UNSIGNED_INT&&(H=n.RGB32UI),B===n.BYTE&&(H=n.RGB8I),B===n.SHORT&&(H=n.RGB16I),B===n.INT&&(H=n.RGB32I)),v===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),B===n.UNSIGNED_INT&&(H=n.RGBA32UI),B===n.BYTE&&(H=n.RGBA8I),B===n.SHORT&&(H=n.RGBA16I),B===n.INT&&(H=n.RGBA32I)),v===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),v===n.RGBA){let wt=K?vr:Jt.getTransfer(q);B===n.FLOAT&&(H=n.RGBA32F),B===n.HALF_FLOAT&&(H=n.RGBA16F),B===n.UNSIGNED_BYTE&&(H=wt===re?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function b(E,v){let B;return E?v===null||v===Ti||v===zs?B=n.DEPTH24_STENCIL8:v===Rn?B=n.DEPTH32F_STENCIL8:v===Bs&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ti||v===zs?B=n.DEPTH_COMPONENT24:v===Rn?B=n.DEPTH_COMPONENT32F:v===Bs&&(B=n.DEPTH_COMPONENT16),B}function C(E,v){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==tn&&E.minFilter!==En?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function A(E){let v=E.target;v.removeEventListener("dispose",A),L(v),v.isVideoTexture&&h.delete(v)}function I(E){let v=E.target;v.removeEventListener("dispose",I),M(v)}function L(E){let v=i.get(E);if(v.__webglInit===void 0)return;let B=E.source,q=d.get(B);if(q){let K=q[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(E),Object.keys(q).length===0&&d.delete(B)}i.remove(E)}function S(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let B=E.source,q=d.get(B);delete q[v.__cacheKey],o.memory.textures--}function M(E){let v=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let K=0;K<v.__webglFramebuffer[q].length;K++)n.deleteFramebuffer(v.__webglFramebuffer[q][K]);else n.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)n.deleteFramebuffer(v.__webglFramebuffer[q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=E.textures;for(let q=0,K=B.length;q<K;q++){let H=i.get(B[q]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(B[q])}i.remove(E)}let D=0;function O(){D=0}function V(){let E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function X(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Y(E,v){let B=i.get(E);if(E.isVideoTexture&&Ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+v)}function $(E,v){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Z(B,E,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+v)}function it(E,v){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Z(B,E,v);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+v)}function G(E,v){let B=i.get(E);if(E.version>0&&B.__version!==E.version){j(B,E,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+v)}let lt={[Fo]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[Oo]:n.MIRRORED_REPEAT},dt={[tn]:n.NEAREST,[pd]:n.NEAREST_MIPMAP_NEAREST,[Vr]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[xa]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},At={[xd]:n.NEVER,[wd]:n.ALWAYS,[vd]:n.LESS,[Nc]:n.LEQUAL,[_d]:n.EQUAL,[Sd]:n.GEQUAL,[bd]:n.GREATER,[Md]:n.NOTEQUAL};function $t(E,v){if(v.type===Rn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===En||v.magFilter===xa||v.magFilter===Vr||v.magFilter===wi||v.minFilter===En||v.minFilter===xa||v.minFilter===Vr||v.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,lt[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,lt[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,lt[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,dt[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,dt[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,At[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===tn||v.minFilter!==Vr&&v.minFilter!==wi||v.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function he(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",A));let q=v.source,K=d.get(q);K===void 0&&(K={},d.set(q,K));let H=X(v);if(H!==E.__cacheKey){K[H]===void 0&&(K[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[H].usedTimes++;let wt=K[E.__cacheKey];wt!==void 0&&(K[E.__cacheKey].usedTimes--,wt.usedTimes===0&&S(v)),E.__cacheKey=H,E.__webglTexture=K[H].texture}return B}function ye(E,v,B){return Math.floor(Math.floor(E/B)/v)}function ne(E,v,B,q){let H=E.updateRanges;if(H.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,B,q,v.data);else{H.sort((et,ut)=>et.start-ut.start);let wt=0;for(let et=1;et<H.length;et++){let ut=H[wt],Dt=H[et],St=ut.start+ut.count,ct=ye(Dt.start,v.width,4),Vt=ye(ut.start,v.width,4);Dt.start<=St+1&&ct===Vt&&ye(Dt.start+Dt.count-1,v.width,4)===ct?ut.count=Math.max(ut.count,Dt.start+Dt.count-ut.start):(++wt,H[wt]=Dt)}H.length=wt+1;let st=n.getParameter(n.UNPACK_ROW_LENGTH),bt=n.getParameter(n.UNPACK_SKIP_PIXELS),Mt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let et=0,ut=H.length;et<ut;et++){let Dt=H[et],St=Math.floor(Dt.start/4),ct=Math.ceil(Dt.count/4),Vt=St%v.width,U=Math.floor(St/v.width),nt=ct,rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Vt,U,nt,rt,B,q,v.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,st),n.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function Z(E,v,B){let q=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=n.TEXTURE_3D);let K=he(E,v),H=v.source;e.bindTexture(q,E.__webglTexture,n.TEXTURE0+B);let wt=i.get(H);if(H.version!==wt.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let st=Jt.getPrimaries(Jt.workingColorSpace),bt=v.colorSpace===ei?null:Jt.getPrimaries(v.colorSpace),Mt=v.colorSpace===ei||st===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let et=y(v.image,!1,s.maxTextureSize);et=Ie(v,et);let ut=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type),St=T(v.internalFormat,ut,Dt,v.colorSpace,v.isVideoTexture);$t(q,v);let ct,Vt=v.mipmaps,U=v.isVideoTexture!==!0,nt=wt.__version===void 0||K===!0,rt=H.dataReady,pt=C(v,et);if(v.isDepthTexture)St=b(v.format===Vs,v.type),nt&&(U?e.texStorage2D(n.TEXTURE_2D,1,St,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,St,et.width,et.height,0,ut,Dt,null));else if(v.isDataTexture)if(Vt.length>0){U&&nt&&e.texStorage2D(n.TEXTURE_2D,pt,St,Vt[0].width,Vt[0].height);for(let Q=0,J=Vt.length;Q<J;Q++)ct=Vt[Q],U?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,Dt,ct.data):e.texImage2D(n.TEXTURE_2D,Q,St,ct.width,ct.height,0,ut,Dt,ct.data);v.generateMipmaps=!1}else U?(nt&&e.texStorage2D(n.TEXTURE_2D,pt,St,et.width,et.height),rt&&ne(v,et,ut,Dt)):e.texImage2D(n.TEXTURE_2D,0,St,et.width,et.height,0,ut,Dt,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,St,Vt[0].width,Vt[0].height,et.depth);for(let Q=0,J=Vt.length;Q<J;Q++)if(ct=Vt[Q],v.format!==yn)if(ut!==null)if(U){if(rt)if(v.layerUpdates.size>0){let yt=Vc(ct.width,ct.height,v.format,v.type);for(let Bt of v.layerUpdates){let ue=ct.data.subarray(Bt*yt/ct.data.BYTES_PER_ELEMENT,(Bt+1)*yt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Bt,ct.width,ct.height,1,ut,ue)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,et.depth,ut,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,St,ct.width,ct.height,et.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,et.depth,ut,Dt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,St,ct.width,ct.height,et.depth,0,ut,Dt,ct.data)}else{U&&nt&&e.texStorage2D(n.TEXTURE_2D,pt,St,Vt[0].width,Vt[0].height);for(let Q=0,J=Vt.length;Q<J;Q++)ct=Vt[Q],v.format!==yn?ut!==null?U?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,Dt,ct.data):e.texImage2D(n.TEXTURE_2D,Q,St,ct.width,ct.height,0,ut,Dt,ct.data)}else if(v.isDataArrayTexture)if(U){if(nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,St,et.width,et.height,et.depth),rt)if(v.layerUpdates.size>0){let Q=Vc(et.width,et.height,v.format,v.type);for(let J of v.layerUpdates){let yt=et.data.subarray(J*Q/et.data.BYTES_PER_ELEMENT,(J+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,ut,Dt,yt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ut,Dt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,et.width,et.height,et.depth,0,ut,Dt,et.data);else if(v.isData3DTexture)U?(nt&&e.texStorage3D(n.TEXTURE_3D,pt,St,et.width,et.height,et.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ut,Dt,et.data)):e.texImage3D(n.TEXTURE_3D,0,St,et.width,et.height,et.depth,0,ut,Dt,et.data);else if(v.isFramebufferTexture){if(nt)if(U)e.texStorage2D(n.TEXTURE_2D,pt,St,et.width,et.height);else{let Q=et.width,J=et.height;for(let yt=0;yt<pt;yt++)e.texImage2D(n.TEXTURE_2D,yt,St,Q,J,0,ut,Dt,null),Q>>=1,J>>=1}}else if(Vt.length>0){if(U&&nt){let Q=we(Vt[0]);e.texStorage2D(n.TEXTURE_2D,pt,St,Q.width,Q.height)}for(let Q=0,J=Vt.length;Q<J;Q++)ct=Vt[Q],U?rt&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ut,Dt,ct):e.texImage2D(n.TEXTURE_2D,Q,St,ut,Dt,ct);v.generateMipmaps=!1}else if(U){if(nt){let Q=we(et);e.texStorage2D(n.TEXTURE_2D,pt,St,Q.width,Q.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,Dt,et)}else e.texImage2D(n.TEXTURE_2D,0,St,ut,Dt,et);g(v)&&p(q),wt.__version=H.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function j(E,v,B){if(v.image.length!==6)return;let q=he(E,v),K=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let H=i.get(K);if(K.version!==H.__version||q===!0){e.activeTexture(n.TEXTURE0+B);let wt=Jt.getPrimaries(Jt.workingColorSpace),st=v.colorSpace===ei?null:Jt.getPrimaries(v.colorSpace),bt=v.colorSpace===ei||wt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Mt=v.isCompressedTexture||v.image[0].isCompressedTexture,et=v.image[0]&&v.image[0].isDataTexture,ut=[];for(let J=0;J<6;J++)!Mt&&!et?ut[J]=y(v.image[J],!0,s.maxCubemapSize):ut[J]=et?v.image[J].image:v.image[J],ut[J]=Ie(v,ut[J]);let Dt=ut[0],St=r.convert(v.format,v.colorSpace),ct=r.convert(v.type),Vt=T(v.internalFormat,St,ct,v.colorSpace),U=v.isVideoTexture!==!0,nt=H.__version===void 0||q===!0,rt=K.dataReady,pt=C(v,Dt);$t(n.TEXTURE_CUBE_MAP,v);let Q;if(Mt){U&&nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Vt,Dt.width,Dt.height);for(let J=0;J<6;J++){Q=ut[J].mipmaps;for(let yt=0;yt<Q.length;yt++){let Bt=Q[yt];v.format!==yn?St!==null?U?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,Bt.width,Bt.height,St,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,Vt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,Bt.width,Bt.height,St,ct,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,Vt,Bt.width,Bt.height,0,St,ct,Bt.data)}}}else{if(Q=v.mipmaps,U&&nt){Q.length>0&&pt++;let J=we(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Vt,J.width,J.height)}for(let J=0;J<6;J++)if(et){U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ut[J].width,ut[J].height,St,ct,ut[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,ut[J].width,ut[J].height,0,St,ct,ut[J].data);for(let yt=0;yt<Q.length;yt++){let ue=Q[yt].image[J].image;U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,ue.width,ue.height,St,ct,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,Vt,ue.width,ue.height,0,St,ct,ue.data)}}else{U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,St,ct,ut[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,St,ct,ut[J]);for(let yt=0;yt<Q.length;yt++){let Bt=Q[yt];U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,St,ct,Bt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,Vt,St,ct,Bt.image[J])}}}g(v)&&p(n.TEXTURE_CUBE_MAP),H.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function mt(E,v,B,q,K,H){let wt=r.convert(B.format,B.colorSpace),st=r.convert(B.type),bt=T(B.internalFormat,wt,st,B.colorSpace),Mt=i.get(v),et=i.get(B);if(et.__renderTarget=v,!Mt.__hasExternalTextures){let ut=Math.max(1,v.width>>H),Dt=Math.max(1,v.height>>H);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,H,bt,ut,Dt,v.depth,0,wt,st,null):e.texImage2D(K,H,bt,ut,Dt,0,wt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),vt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,K,et.__webglTexture,0,ve(v)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,K,et.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(E,v,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let q=v.depthTexture,K=q&&q.isDepthTexture?q.type:null,H=b(v.stencilBuffer,K),wt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=ve(v);vt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,H,v.width,v.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,H,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,H,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,E)}else{let q=v.textures;for(let K=0;K<q.length;K++){let H=q[K],wt=r.convert(H.format,H.colorSpace),st=r.convert(H.type),bt=T(H.internalFormat,wt,st,H.colorSpace),Mt=ve(v);B&&vt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,bt,v.width,v.height):vt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,bt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,bt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);let K=q.__webglTexture,H=ve(v);if(v.depthTexture.format===Is)vt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(v.depthTexture.format===Vs)vt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Zt(E){let v=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let q=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=q}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let q=E.texture.mipmaps;q&&q.length>0?Et(v.__webglFramebuffer[0],E):Et(v.__webglFramebuffer,E)}else if(B){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=n.createRenderbuffer(),Ft(v.__webglDepthbuffer[q],E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,H)}}else{let q=E.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ft(v.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,H)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(E,v,B){let q=i.get(E);v!==void 0&&mt(q.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Zt(E)}function R(E){let v=E.texture,B=i.get(E),q=i.get(v);E.addEventListener("dispose",I);let K=E.textures,H=E.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=v.version,o.memory.textures++),H){B.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[st]=[];for(let bt=0;bt<v.mipmaps.length;bt++)B.__webglFramebuffer[st][bt]=n.createFramebuffer()}else B.__webglFramebuffer[st]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)B.__webglFramebuffer[st]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(wt)for(let st=0,bt=K.length;st<bt;st++){let Mt=i.get(K[st]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&vt(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){let bt=K[st];B.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[st]);let Mt=r.convert(bt.format,bt.colorSpace),et=r.convert(bt.type),ut=T(bt.internalFormat,Mt,et,bt.colorSpace,E.isXRRenderTarget===!0),Dt=ve(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,ut,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,B.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),$t(n.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)mt(B.__webglFramebuffer[st][bt],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt);else mt(B.__webglFramebuffer[st],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let st=0,bt=K.length;st<bt;st++){let Mt=K[st],et=i.get(Mt),ut=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,et.__webglTexture),$t(ut,Mt),mt(B.__webglFramebuffer,E,Mt,n.COLOR_ATTACHMENT0+st,ut,0),g(Mt)&&p(ut)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(st=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,q.__webglTexture),$t(st,v),v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)mt(B.__webglFramebuffer[bt],E,v,n.COLOR_ATTACHMENT0,st,bt);else mt(B.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,st,0);g(v)&&p(st),e.unbindTexture()}E.depthBuffer&&Zt(E)}function xe(E){let v=E.textures;for(let B=0,q=v.length;B<q;B++){let K=v[B];if(g(K)){let H=w(E),wt=i.get(K).__webglTexture;e.bindTexture(H,wt),p(H),e.unbindTexture()}}}let kt=[],Lt=[];function xt(E){if(E.samples>0){if(vt(E)===!1){let v=E.textures,B=E.width,q=E.height,K=n.COLOR_BUFFER_BIT,H=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(E),st=v.length>1;if(st)for(let Mt=0;Mt<v.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let bt=E.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<v.length;Mt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let et=i.get(v[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,B,q,0,0,B,q,K,n.NEAREST),l===!0&&(kt.length=0,Lt.length=0,kt.push(n.COLOR_ATTACHMENT0+Mt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(kt.push(H),Lt.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let Mt=0;Mt<v.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let et=i.get(v[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ve(E){return Math.min(s.maxSamples,E.samples)}function vt(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ht(E){let v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ie(E,v){let B=E.colorSpace,q=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==$i&&B!==ei&&(Jt.getTransfer(B)===re?(q!==yn||K!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function we(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=$,this.setTexture3D=it,this.setTextureCube=G,this.rebindTextures=Ve,this.setupRenderTarget=R,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=vt}function Tx(n,t){function e(i,s=ei){let r,o=Jt.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===_a)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ba)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ic)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cc)return n.BYTE;if(i===Rc)return n.SHORT;if(i===Bs)return n.UNSIGNED_SHORT;if(i===va)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===ks)return n.HALF_FLOAT;if(i===Dc)return n.ALPHA;if(i===Lc)return n.RGB;if(i===yn)return n.RGBA;if(i===Is)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===Ma)return n.RED;if(i===Sa)return n.RED_INTEGER;if(i===Uc)return n.RG;if(i===wa)return n.RG_INTEGER;if(i===Ta)return n.RGBA_INTEGER;if(i===Gr||i===Hr||i===Wr||i===Xr)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ea||i===Aa||i===Ca||i===Ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ia||i===Pa||i===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ia||i===Pa)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Da)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===La||i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===ka||i===za||i===Va||i===Ga||i===Ha||i===Wa||i===Xa||i===$a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===La)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ua)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Na)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ba)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===za)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Va)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ga)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ha)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$a)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Ya||i===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ja||i===Ka||i===ja||i===Qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:Ex,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends Jn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new th,p={},w=e.getContextAttributes(),T=null,b=null,C=[],A=[],I=new Gt,L=null,S=new Fe;S.viewport=new se;let M=new Fe;M.viewport=new se;let D=[S,M],O=new ra,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=C[Z];return j===void 0&&(j=new Us,C[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=C[Z];return j===void 0&&(j=new Us,C[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=C[Z];return j===void 0&&(j=new Us,C[Z]=j),j.getHandSpace()};function Y(Z){let j=A.indexOf(Z.inputSource);if(j===-1)return;let mt=C[j];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,c||o),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",it);for(let Z=0;Z<C.length;Z++){let j=A[Z];j!==null&&(A[Z]=null,C[Z].disconnect(j))}V=null,X=null,g.reset();for(let Z in p)delete p[Z];t.setRenderTarget(T),f=null,d=null,u=null,s=null,b=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",$),s.addEventListener("inputsourceschange",it),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ft=null,Et=null;w.depth&&(Et=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=w.stencil?Vs:Is,Ft=w.stencil?zs:Ti);let Zt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Un(d.textureWidth,d.textureHeight,{format:yn,type:Cn,depthTexture:new Rr(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Un(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(Z){for(let j=0;j<Z.removed.length;j++){let mt=Z.removed[j],Ft=A.indexOf(mt);Ft>=0&&(A[Ft]=null,C[Ft].disconnect(mt))}for(let j=0;j<Z.added.length;j++){let mt=Z.added[j],Ft=A.indexOf(mt);if(Ft===-1){for(let Zt=0;Zt<C.length;Zt++)if(Zt>=A.length){A.push(mt),Ft=Zt;break}else if(A[Zt]===null){A[Zt]=mt,Ft=Zt;break}if(Ft===-1)break}let Et=C[Ft];Et&&Et.connect(mt)}}let G=new P,lt=new P;function dt(Z,j,mt){G.setFromMatrixPosition(j.matrixWorld),lt.setFromMatrixPosition(mt.matrixWorld);let Ft=G.distanceTo(lt),Et=j.projectionMatrix.elements,Zt=mt.projectionMatrix.elements,Ve=Et[14]/(Et[10]-1),R=Et[14]/(Et[10]+1),xe=(Et[9]+1)/Et[5],kt=(Et[9]-1)/Et[5],Lt=(Et[8]-1)/Et[0],xt=(Zt[8]+1)/Zt[0],ve=Ve*Lt,vt=Ve*xt,Ht=Ft/(-Lt+xt),Ie=Ht*-Lt;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ie),Z.translateZ(Ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Et[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let we=Ve+Ht,E=R+Ht,v=ve-Ie,B=vt+(Ft-Ie),q=xe*R/E*we,K=kt*R/E*we;Z.projectionMatrix.makePerspective(v,B,q,K,we,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function At(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,mt=Z.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),O.near=M.near=S.near=j,O.far=M.far=S.far=mt,(V!==O.near||X!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,X=O.far),O.layers.mask=Z.layers.mask|6,S.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let Ft=Z.parent,Et=O.cameras;At(O,Ft);for(let Zt=0;Zt<Et.length;Zt++)At(Et[Zt],Ft);Et.length===2?dt(O,S,M):O.projectionMatrix.copy(S.projectionMatrix),$t(Z,O,Ft)};function $t(Z,j,mt){mt===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ko*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let he=null;function ye(Z,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ft=!1;mt.length!==O.cameras.length&&(O.cameras.length=0,Ft=!0);for(let R=0;R<mt.length;R++){let xe=mt[R],kt=null;if(f!==null)kt=f.getViewport(xe);else{let xt=u.getViewSubImage(d,xe);kt=xt.viewport,R===0&&(t.setRenderTargetTextures(b,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(b))}let Lt=D[R];Lt===void 0&&(Lt=new Fe,Lt.layers.enable(R),Lt.viewport=new se,D[R]=Lt),Lt.matrix.fromArray(xe.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(xe.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(kt.x,kt.y,kt.width,kt.height),R===0&&(O.matrix.copy(Lt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ft===!0&&O.cameras.push(Lt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let R=u.getDepthInformation(mt[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(Et&&Et.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let R=0;R<mt.length;R++){let xe=mt[R].camera;if(xe){let kt=p[xe];kt||(kt=new Ir,p[xe]=kt);let Lt=u.getCameraImage(xe);kt.sourceTexture=Lt}}}}for(let mt=0;mt<C.length;mt++){let Ft=A[mt],Et=C[mt];Ft!==null&&Et!==void 0&&Et.update(Ft,j,c||o)}he&&he(Z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let ne=new Qd;ne.setAnimationLoop(ye),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},es=new Xe,Cx=new te;function Rx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Bc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,T,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Oe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Oe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=t.get(p),T=w.envMap,b=w.envMapRotation;T&&(g.envMap.value=T,es.copy(b),es.x*=-1,es.y*=-1,es.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(es)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ix(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){let b=T.program;i.uniformBlockBinding(w,b)}function c(w,T){let b=s[w.id];b===void 0&&(m(w),b=h(w),s[w.id]=b,w.addEventListener("dispose",g));let C=T.program;i.updateUBOMapping(w,C);let A=t.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let T=u();w.__bindingPointIndex=T;let b=n.createBuffer(),C=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,b),b}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let T=s[w.id],b=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,I=b.length;A<I;A++){let L=Array.isArray(b[A])?b[A]:[b[A]];for(let S=0,M=L.length;S<M;S++){let D=L[S];if(f(D,A,S,C)===!0){let O=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],X=0;for(let Y=0;Y<V.length;Y++){let $=V[Y],it=y($);typeof $=="number"||typeof $=="boolean"?(D.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,O+X,D.__data)):$.isMatrix3?(D.__data[0]=$.elements[0],D.__data[1]=$.elements[1],D.__data[2]=$.elements[2],D.__data[3]=0,D.__data[4]=$.elements[3],D.__data[5]=$.elements[4],D.__data[6]=$.elements[5],D.__data[7]=0,D.__data[8]=$.elements[6],D.__data[9]=$.elements[7],D.__data[10]=$.elements[8],D.__data[11]=0):($.toArray(D.__data,X),X+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,T,b,C){let A=w.value,I=T+"_"+b;if(C[I]===void 0)return typeof A=="number"||typeof A=="boolean"?C[I]=A:C[I]=A.clone(),!0;{let L=C[I];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return C[I]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(w){let T=w.uniforms,b=0,C=16;for(let I=0,L=T.length;I<L;I++){let S=Array.isArray(T[I])?T[I]:[T[I]];for(let M=0,D=S.length;M<D;M++){let O=S[M],V=Array.isArray(O.value)?O.value:[O.value];for(let X=0,Y=V.length;X<Y;X++){let $=V[X],it=y($),G=b%C,lt=G%it.boundary,dt=G+lt;b+=lt,dt!==0&&C-dt<it.storage&&(b+=C-dt),O.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=it.storage}}}let A=b%C;return A>0&&(b+=C-A),w.__size=b,w.__cache={},this}function y(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function g(w){let T=w.target;T.removeEventListener("dispose",g);let b=o.indexOf(T.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sl=class{constructor(t={}){let{canvas:e=Td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,w=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1;this._outputColorSpace=Ze;let A=0,I=0,L=null,S=-1,M=null,D=new se,O=new se,V=null,X=new Ot(0),Y=0,$=e.width,it=e.height,G=1,lt=null,dt=null,At=new se(0,0,$,it),$t=new se(0,0,$,it),he=!1,ye=new Fs,ne=!1,Z=!1,j=new te,mt=new P,Ft=new se,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Ve(){return L===null?G:1}let R=i;function xe(_,N){return e.getContext(_,N)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),R===null){let N="webgl2";if(R=xe(N,_),R===null)throw xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let kt,Lt,xt,ve,vt,Ht,Ie,we,E,v,B,q,K,H,wt,st,bt,Mt,et,ut,Dt,St,ct,Vt;function U(){kt=new Y0(R),kt.init(),St=new Tx(R,kt),Lt=new V0(R,kt,t,St),xt=new Sx(R,kt),Lt.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),ve=new K0(R),vt=new hx,Ht=new wx(R,kt,xt,vt,Lt,St,ve),Ie=new H0(b),we=new q0(b),E=new im(R),ct=new k0(R,E),v=new Z0(R,E,ve,ct),B=new Q0(R,v,E,ve),et=new j0(R,Lt,Ht),st=new G0(vt),q=new cx(b,Ie,we,kt,Lt,ct,st),K=new Rx(b,vt),H=new dx,wt=new xx(kt),Mt=new B0(b,Ie,we,xt,B,f,l),bt=new bx(b,B,Lt),Vt=new Ix(R,ve,Lt,xt),ut=new z0(R,kt,ve),Dt=new J0(R,kt,ve),ve.programs=q.programs,b.capabilities=Lt,b.extensions=kt,b.properties=vt,b.renderLists=H,b.shadowMap=bt,b.state=xt,b.info=ve}U();let nt=new eh(b,R);this.xr=nt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let _=kt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=kt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(_){_!==void 0&&(G=_,this.setSize($,it,!1))},this.getSize=function(_){return _.set($,it)},this.setSize=function(_,N,k=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=_,it=N,e.width=Math.floor(_*G),e.height=Math.floor(N*G),k===!0&&(e.style.width=_+"px",e.style.height=N+"px"),this.setViewport(0,0,_,N)},this.getDrawingBufferSize=function(_){return _.set($*G,it*G).floor()},this.setDrawingBufferSize=function(_,N,k){$=_,it=N,G=k,e.width=Math.floor(_*k),e.height=Math.floor(N*k),this.setViewport(0,0,_,N)},this.getCurrentViewport=function(_){return _.copy(D)},this.getViewport=function(_){return _.copy(At)},this.setViewport=function(_,N,k,z){_.isVector4?At.set(_.x,_.y,_.z,_.w):At.set(_,N,k,z),xt.viewport(D.copy(At).multiplyScalar(G).round())},this.getScissor=function(_){return _.copy($t)},this.setScissor=function(_,N,k,z){_.isVector4?$t.set(_.x,_.y,_.z,_.w):$t.set(_,N,k,z),xt.scissor(O.copy($t).multiplyScalar(G).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(_){xt.setScissorTest(he=_)},this.setOpaqueSort=function(_){lt=_},this.setTransparentSort=function(_){dt=_},this.getClearColor=function(_){return _.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(_=!0,N=!0,k=!0){let z=0;if(_){let F=!1;if(L!==null){let tt=L.texture.format;F=tt===Ta||tt===wa||tt===Sa}if(F){let tt=L.texture.type,ht=tt===Cn||tt===Ti||tt===Bs||tt===zs||tt===_a||tt===ba,gt=Mt.getClearColor(),ft=Mt.getClearAlpha(),It=gt.r,Ut=gt.g,Ct=gt.b;ht?(m[0]=It,m[1]=Ut,m[2]=Ct,m[3]=ft,R.clearBufferuiv(R.COLOR,0,m)):(y[0]=It,y[1]=Ut,y[2]=Ct,y[3]=ft,R.clearBufferiv(R.COLOR,0,y))}else z|=R.COLOR_BUFFER_BIT}N&&(z|=R.DEPTH_BUFFER_BIT),k&&(z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),Mt.dispose(),H.dispose(),wt.dispose(),vt.dispose(),Ie.dispose(),we.dispose(),B.dispose(),ct.dispose(),Vt.dispose(),q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Dn),nt.removeEventListener("sessionend",hu),Oi.stop()};function rt(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let _=ve.autoReset,N=bt.enabled,k=bt.autoUpdate,z=bt.needsUpdate,F=bt.type;U(),ve.autoReset=_,bt.enabled=N,bt.autoUpdate=k,bt.needsUpdate=z,bt.type=F}function Q(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function J(_){let N=_.target;N.removeEventListener("dispose",J),yt(N)}function yt(_){Bt(_),vt.remove(_)}function Bt(_){let N=vt.get(_).programs;N!==void 0&&(N.forEach(function(k){q.releaseProgram(k)}),_.isShaderMaterial&&q.releaseShaderCache(_))}this.renderBufferDirect=function(_,N,k,z,F,tt){N===null&&(N=Et);let ht=F.isMesh&&F.matrixWorld.determinant()<0,gt=hp(_,N,k,z,F);xt.setMaterial(z,ht);let ft=k.index,It=1;if(z.wireframe===!0){if(ft=v.getWireframeAttribute(k),ft===void 0)return;It=2}let Ut=k.drawRange,Ct=k.attributes.position,qt=Ut.start*It,oe=(Ut.start+Ut.count)*It;tt!==null&&(qt=Math.max(qt,tt.start*It),oe=Math.min(oe,(tt.start+tt.count)*It)),ft!==null?(qt=Math.max(qt,0),oe=Math.min(oe,ft.count)):Ct!=null&&(qt=Math.max(qt,0),oe=Math.min(oe,Ct.count));let Se=oe-qt;if(Se<0||Se===1/0)return;ct.setup(F,z,gt,k,ft);let fe,le=ut;if(ft!==null&&(fe=E.get(ft),le=Dt,le.setIndex(fe)),F.isMesh)z.wireframe===!0?(xt.setLineWidth(z.wireframeLinewidth*Ve()),le.setMode(R.LINES)):le.setMode(R.TRIANGLES);else if(F.isLine){let Rt=z.linewidth;Rt===void 0&&(Rt=1),xt.setLineWidth(Rt*Ve()),F.isLineSegments?le.setMode(R.LINES):F.isLineLoop?le.setMode(R.LINE_LOOP):le.setMode(R.LINE_STRIP)}else F.isPoints?le.setMode(R.POINTS):F.isSprite&&le.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))le.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Rt=F._multiDrawStarts,be=F._multiDrawCounts,Qt=F._multiDrawCount,rn=ft?E.get(ft).bytesPerElement:1,ms=vt.get(z).currentProgram.getUniforms();for(let on=0;on<Qt;on++)ms.setValue(R,"_gl_DrawID",on),le.render(Rt[on]/rn,be[on])}else if(F.isInstancedMesh)le.renderInstances(qt,Se,F.count);else if(k.isInstancedBufferGeometry){let Rt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,be=Math.min(k.instanceCount,Rt);le.renderInstances(qt,Se,be)}else le.render(qt,Se)};function ue(_,N,k){_.transparent===!0&&_.side===gn&&_.forceSinglePass===!1?(_.side=Oe,_.needsUpdate=!0,fo(_,N,k),_.side=Zn,_.needsUpdate=!0,fo(_,N,k),_.side=gn):fo(_,N,k)}this.compile=function(_,N,k=null){k===null&&(k=_),p=wt.get(k),p.init(N),T.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),_!==k&&_.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let z=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let tt=F.material;if(tt)if(Array.isArray(tt))for(let ht=0;ht<tt.length;ht++){let gt=tt[ht];ue(gt,k,F),z.add(gt)}else ue(tt,k,F),z.add(tt)}),p=T.pop(),z},this.compileAsync=function(_,N,k=null){let z=this.compile(_,N,k);return new Promise(F=>{function tt(){if(z.forEach(function(ht){vt.get(ht).currentProgram.isReady()&&z.delete(ht)}),z.size===0){F(_);return}setTimeout(tt,10)}kt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ie=null;function Gn(_){ie&&ie(_)}function Dn(){Oi.stop()}function hu(){Oi.start()}let Oi=new Qd;Oi.setAnimationLoop(Gn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(_){ie=_,nt.setAnimationLoop(_),_===null?Oi.stop():Oi.start()},nt.addEventListener("sessionstart",Dn),nt.addEventListener("sessionend",hu),this.render=function(_,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),_.isScene===!0&&_.onBeforeRender(b,_,N,L),p=wt.get(_,T.length),p.init(N),T.push(p),j.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ye.setFromProjectionMatrix(j,Tn,N.reversedDepth),Z=this.localClippingEnabled,ne=st.init(this.clippingPlanes,Z),g=H.get(_,w.length),g.init(),w.push(g),nt.enabled===!0&&nt.isPresenting===!0){let tt=b.xr.getDepthSensingMesh();tt!==null&&Vl(tt,N,-1/0,b.sortObjects)}Vl(_,N,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(lt,dt),Zt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Zt&&Mt.addToRenderList(g,_),this.info.render.frame++,ne===!0&&st.beginShadows();let k=p.state.shadowsArray;bt.render(k,_,N),ne===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){let tt=N.cameras;if(F.length>0)for(let ht=0,gt=tt.length;ht<gt;ht++){let ft=tt[ht];du(z,F,_,ft)}Zt&&Mt.render(_);for(let ht=0,gt=tt.length;ht<gt;ht++){let ft=tt[ht];uu(g,_,ft,ft.viewport)}}else F.length>0&&du(z,F,_,N),Zt&&Mt.render(_),uu(g,_,N);L!==null&&I===0&&(Ht.updateMultisampleRenderTarget(L),Ht.updateRenderTargetMipmap(L)),_.isScene===!0&&_.onAfterRender(b,_,N),ct.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(p=T[T.length-1],ne===!0&&st.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Vl(_,N,k,z){if(_.visible===!1)return;if(_.layers.test(N.layers)){if(_.isGroup)k=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(N);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||ye.intersectsSprite(_)){z&&Ft.setFromMatrixPosition(_.matrixWorld).applyMatrix4(j);let ht=B.update(_),gt=_.material;gt.visible&&g.push(_,ht,gt,k,Ft.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||ye.intersectsObject(_))){let ht=B.update(_),gt=_.material;if(z&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ft.copy(_.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ft.copy(ht.boundingSphere.center)),Ft.applyMatrix4(_.matrixWorld).applyMatrix4(j)),Array.isArray(gt)){let ft=ht.groups;for(let It=0,Ut=ft.length;It<Ut;It++){let Ct=ft[It],qt=gt[Ct.materialIndex];qt&&qt.visible&&g.push(_,ht,qt,k,Ft.z,Ct)}}else gt.visible&&g.push(_,ht,gt,k,Ft.z,null)}}let tt=_.children;for(let ht=0,gt=tt.length;ht<gt;ht++)Vl(tt[ht],N,k,z)}function uu(_,N,k,z){let F=_.opaque,tt=_.transmissive,ht=_.transparent;p.setupLightsView(k),ne===!0&&st.setGlobalState(b.clippingPlanes,k),z&&xt.viewport(D.copy(z)),F.length>0&&uo(F,N,k),tt.length>0&&uo(tt,N,k),ht.length>0&&uo(ht,N,k),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function du(_,N,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Un(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?ks:Cn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let tt=p.state.transmissionRenderTarget[z.id],ht=z.viewport||D;tt.setSize(ht.z*b.transmissionResolutionScale,ht.w*b.transmissionResolutionScale);let gt=b.getRenderTarget(),ft=b.getActiveCubeFace(),It=b.getActiveMipmapLevel();b.setRenderTarget(tt),b.getClearColor(X),Y=b.getClearAlpha(),Y<1&&b.setClearColor(16777215,.5),b.clear(),Zt&&Mt.render(k);let Ut=b.toneMapping;b.toneMapping=ti;let Ct=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ne===!0&&st.setGlobalState(b.clippingPlanes,z),uo(_,k,z),Ht.updateMultisampleRenderTarget(tt),Ht.updateRenderTargetMipmap(tt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let oe=0,Se=N.length;oe<Se;oe++){let fe=N[oe],le=fe.object,Rt=fe.geometry,be=fe.material,Qt=fe.group;if(be.side===gn&&le.layers.test(z.layers)){let rn=be.side;be.side=Oe,be.needsUpdate=!0,fu(le,k,z,Rt,be,Qt),be.side=rn,be.needsUpdate=!0,qt=!0}}qt===!0&&(Ht.updateMultisampleRenderTarget(tt),Ht.updateRenderTargetMipmap(tt))}b.setRenderTarget(gt,ft,It),b.setClearColor(X,Y),Ct!==void 0&&(z.viewport=Ct),b.toneMapping=Ut}function uo(_,N,k){let z=N.isScene===!0?N.overrideMaterial:null;for(let F=0,tt=_.length;F<tt;F++){let ht=_[F],gt=ht.object,ft=ht.geometry,It=ht.group,Ut=ht.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),gt.layers.test(k.layers)&&fu(gt,N,k,ft,Ut,It)}}function fu(_,N,k,z,F,tt){_.onBeforeRender(b,N,k,z,F,tt),_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(b,N,k,z,_,tt),F.transparent===!0&&F.side===gn&&F.forceSinglePass===!1?(F.side=Oe,F.needsUpdate=!0,b.renderBufferDirect(k,N,z,F,_,tt),F.side=Zn,F.needsUpdate=!0,b.renderBufferDirect(k,N,z,F,_,tt),F.side=gn):b.renderBufferDirect(k,N,z,F,_,tt),_.onAfterRender(b,N,k,z,F,tt)}function fo(_,N,k){N.isScene!==!0&&(N=Et);let z=vt.get(_),F=p.state.lights,tt=p.state.shadowsArray,ht=F.state.version,gt=q.getParameters(_,F.state,tt,N,k),ft=q.getProgramCacheKey(gt),It=z.programs;z.environment=_.isMeshStandardMaterial?N.environment:null,z.fog=N.fog,z.envMap=(_.isMeshStandardMaterial?we:Ie).get(_.envMap||z.environment),z.envMapRotation=z.environment!==null&&_.envMap===null?N.environmentRotation:_.envMapRotation,It===void 0&&(_.addEventListener("dispose",J),It=new Map,z.programs=It);let Ut=It.get(ft);if(Ut!==void 0){if(z.currentProgram===Ut&&z.lightsStateVersion===ht)return mu(_,gt),Ut}else gt.uniforms=q.getUniforms(_),_.onBeforeCompile(gt,b),Ut=q.acquireProgram(gt,ft),It.set(ft,Ut),z.uniforms=gt.uniforms;let Ct=z.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ct.clippingPlanes=st.uniform),mu(_,gt),z.needsLights=dp(_),z.lightsStateVersion=ht,z.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=Ut,z.uniformsList=null,Ut}function pu(_){if(_.uniformsList===null){let N=_.currentProgram.getUniforms();_.uniformsList=Ws.seqWithValue(N.seq,_.uniforms)}return _.uniformsList}function mu(_,N){let k=vt.get(_);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function hp(_,N,k,z,F){N.isScene!==!0&&(N=Et),Ht.resetTextureUnits();let tt=N.fog,ht=z.isMeshStandardMaterial?N.environment:null,gt=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:$i,ft=(z.isMeshStandardMaterial?we:Ie).get(z.envMap||ht),It=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ut=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ct=!!k.morphAttributes.position,qt=!!k.morphAttributes.normal,oe=!!k.morphAttributes.color,Se=ti;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Se=b.toneMapping);let fe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=fe!==void 0?fe.length:0,Rt=vt.get(z),be=p.state.lights;if(ne===!0&&(Z===!0||_!==M)){let Ye=_===M&&z.id===S;st.setState(z,_,Ye)}let Qt=!1;z.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==be.state.version||Rt.outputColorSpace!==gt||F.isBatchedMesh&&Rt.batching===!1||!F.isBatchedMesh&&Rt.batching===!0||F.isBatchedMesh&&Rt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Rt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Rt.instancing===!1||!F.isInstancedMesh&&Rt.instancing===!0||F.isSkinnedMesh&&Rt.skinning===!1||!F.isSkinnedMesh&&Rt.skinning===!0||F.isInstancedMesh&&Rt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Rt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Rt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Rt.instancingMorph===!1&&F.morphTexture!==null||Rt.envMap!==ft||z.fog===!0&&Rt.fog!==tt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==It||Rt.vertexTangents!==Ut||Rt.morphTargets!==Ct||Rt.morphNormals!==qt||Rt.morphColors!==oe||Rt.toneMapping!==Se||Rt.morphTargetsCount!==le)&&(Qt=!0):(Qt=!0,Rt.__version=z.version);let rn=Rt.currentProgram;Qt===!0&&(rn=fo(z,N,F));let ms=!1,on=!1,cr=!1,Me=rn.getUniforms(),dn=Rt.uniforms;if(xt.useProgram(rn.program)&&(ms=!0,on=!0,cr=!0),z.id!==S&&(S=z.id,on=!0),ms||M!==_){xt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Me.setValue(R,"projectionMatrix",_.projectionMatrix),Me.setValue(R,"viewMatrix",_.matrixWorldInverse);let je=Me.map.cameraPosition;je!==void 0&&je.setValue(R,mt.setFromMatrixPosition(_.matrixWorld)),Lt.logarithmicDepthBuffer&&Me.setValue(R,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Me.setValue(R,"isOrthographic",_.isOrthographicCamera===!0),M!==_&&(M=_,on=!0,cr=!0)}if(F.isSkinnedMesh){Me.setOptional(R,F,"bindMatrix"),Me.setOptional(R,F,"bindMatrixInverse");let Ye=F.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Me.setValue(R,"boneTexture",Ye.boneTexture,Ht))}F.isBatchedMesh&&(Me.setOptional(R,F,"batchingTexture"),Me.setValue(R,"batchingTexture",F._matricesTexture,Ht),Me.setOptional(R,F,"batchingIdTexture"),Me.setValue(R,"batchingIdTexture",F._indirectTexture,Ht),Me.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(R,"batchingColorTexture",F._colorsTexture,Ht));let fn=k.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&et.update(F,k,rn),(on||Rt.receiveShadow!==F.receiveShadow)&&(Rt.receiveShadow=F.receiveShadow,Me.setValue(R,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(dn.envMap.value=ft,dn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&N.environment!==null&&(dn.envMapIntensity.value=N.environmentIntensity),on&&(Me.setValue(R,"toneMappingExposure",b.toneMappingExposure),Rt.needsLights&&up(dn,cr),tt&&z.fog===!0&&K.refreshFogUniforms(dn,tt),K.refreshMaterialUniforms(dn,z,G,it,p.state.transmissionRenderTarget[_.id]),Ws.upload(R,pu(Rt),dn,Ht)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ws.upload(R,pu(Rt),dn,Ht),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Me.setValue(R,"center",F.center),Me.setValue(R,"modelViewMatrix",F.modelViewMatrix),Me.setValue(R,"normalMatrix",F.normalMatrix),Me.setValue(R,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ye=z.uniformsGroups;for(let je=0,Gl=Ye.length;je<Gl;je++){let Bi=Ye[je];Vt.update(Bi,rn),Vt.bind(Bi,rn)}}return rn}function up(_,N){_.ambientLightColor.needsUpdate=N,_.lightProbe.needsUpdate=N,_.directionalLights.needsUpdate=N,_.directionalLightShadows.needsUpdate=N,_.pointLights.needsUpdate=N,_.pointLightShadows.needsUpdate=N,_.spotLights.needsUpdate=N,_.spotLightShadows.needsUpdate=N,_.rectAreaLights.needsUpdate=N,_.hemisphereLights.needsUpdate=N}function dp(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(_,N,k){let z=vt.get(_);z.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),vt.get(_.texture).__webglTexture=N,vt.get(_.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,N){let k=vt.get(_);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};let fp=R.createFramebuffer();this.setRenderTarget=function(_,N=0,k=0){L=_,A=N,I=k;let z=!0,F=null,tt=!1,ht=!1;if(_){let ft=vt.get(_);if(ft.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(R.FRAMEBUFFER,null),z=!1;else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(_);else if(ft.__hasExternalTextures)Ht.rebindTextures(_,vt.get(_.texture).__webglTexture,vt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ct=_.depthTexture;if(ft.__boundDepthTexture!==Ct){if(Ct!==null&&vt.has(Ct)&&(_.width!==Ct.image.width||_.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(_)}}let It=_.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ht=!0);let Ut=vt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?F=Ut[N][k]:F=Ut[N],tt=!0):_.samples>0&&Ht.useMultisampledRTT(_)===!1?F=vt.get(_).__webglMultisampledFramebuffer:Array.isArray(Ut)?F=Ut[k]:F=Ut,D.copy(_.viewport),O.copy(_.scissor),V=_.scissorTest}else D.copy(At).multiplyScalar(G).floor(),O.copy($t).multiplyScalar(G).floor(),V=he;if(k!==0&&(F=fp),xt.bindFramebuffer(R.FRAMEBUFFER,F)&&z&&xt.drawBuffers(_,F),xt.viewport(D),xt.scissor(O),xt.setScissorTest(V),tt){let ft=vt.get(_.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,k)}else if(ht){let ft=N;for(let It=0;It<_.textures.length;It++){let Ut=vt.get(_.textures[It]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+It,Ut.__webglTexture,k,ft)}}else if(_!==null&&k!==0){let ft=vt.get(_.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ft.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(_,N,k,z,F,tt,ht,gt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=vt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft){xt.bindFramebuffer(R.FRAMEBUFFER,ft);try{let It=_.textures[gt],Ut=It.format,Ct=It.type;if(!Lt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=_.width-z&&k>=0&&k<=_.height-F&&(_.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+gt),R.readPixels(N,k,z,F,St.convert(Ut),St.convert(Ct),tt))}finally{let It=L!==null?vt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(R.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(_,N,k,z,F,tt,ht,gt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=vt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft)if(N>=0&&N<=_.width-z&&k>=0&&k<=_.height-F){xt.bindFramebuffer(R.FRAMEBUFFER,ft);let It=_.textures[gt],Ut=It.format,Ct=It.type;if(!Lt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,qt),R.bufferData(R.PIXEL_PACK_BUFFER,tt.byteLength,R.STREAM_READ),_.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+gt),R.readPixels(N,k,z,F,St.convert(Ut),St.convert(Ct),0);let oe=L!==null?vt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(R.FRAMEBUFFER,oe);let Se=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ed(R,Se,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,qt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,tt),R.deleteBuffer(qt),R.deleteSync(Se),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,N=null,k=0){let z=Math.pow(2,-k),F=Math.floor(_.image.width*z),tt=Math.floor(_.image.height*z),ht=N!==null?N.x:0,gt=N!==null?N.y:0;Ht.setTexture2D(_,0),R.copyTexSubImage2D(R.TEXTURE_2D,k,0,0,ht,gt,F,tt),xt.unbindTexture()};let pp=R.createFramebuffer(),mp=R.createFramebuffer();this.copyTextureToTexture=function(_,N,k=null,z=null,F=0,tt=null){tt===null&&(F!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=F,F=0):tt=0);let ht,gt,ft,It,Ut,Ct,qt,oe,Se,fe=_.isCompressedTexture?_.mipmaps[tt]:_.image;if(k!==null)ht=k.max.x-k.min.x,gt=k.max.y-k.min.y,ft=k.isBox3?k.max.z-k.min.z:1,It=k.min.x,Ut=k.min.y,Ct=k.isBox3?k.min.z:0;else{let fn=Math.pow(2,-F);ht=Math.floor(fe.width*fn),gt=Math.floor(fe.height*fn),_.isDataArrayTexture?ft=fe.depth:_.isData3DTexture?ft=Math.floor(fe.depth*fn):ft=1,It=0,Ut=0,Ct=0}z!==null?(qt=z.x,oe=z.y,Se=z.z):(qt=0,oe=0,Se=0);let le=St.convert(N.format),Rt=St.convert(N.type),be;N.isData3DTexture?(Ht.setTexture3D(N,0),be=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),be=R.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),be=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let Qt=R.getParameter(R.UNPACK_ROW_LENGTH),rn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ms=R.getParameter(R.UNPACK_SKIP_PIXELS),on=R.getParameter(R.UNPACK_SKIP_ROWS),cr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,fe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,fe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,It),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ut),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ct);let Me=_.isDataArrayTexture||_.isData3DTexture,dn=N.isDataArrayTexture||N.isData3DTexture;if(_.isDepthTexture){let fn=vt.get(_),Ye=vt.get(N),je=vt.get(fn.__renderTarget),Gl=vt.get(Ye.__renderTarget);xt.bindFramebuffer(R.READ_FRAMEBUFFER,je.__webglFramebuffer),xt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Gl.__webglFramebuffer);for(let Bi=0;Bi<ft;Bi++)Me&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vt.get(_).__webglTexture,F,Ct+Bi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vt.get(N).__webglTexture,tt,Se+Bi)),R.blitFramebuffer(It,Ut,ht,gt,qt,oe,ht,gt,R.DEPTH_BUFFER_BIT,R.NEAREST);xt.bindFramebuffer(R.READ_FRAMEBUFFER,null),xt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||vt.has(_)){let fn=vt.get(_),Ye=vt.get(N);xt.bindFramebuffer(R.READ_FRAMEBUFFER,pp),xt.bindFramebuffer(R.DRAW_FRAMEBUFFER,mp);for(let je=0;je<ft;je++)Me?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fn.__webglTexture,F,Ct+je):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fn.__webglTexture,F),dn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ye.__webglTexture,tt,Se+je):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ye.__webglTexture,tt),F!==0?R.blitFramebuffer(It,Ut,ht,gt,qt,oe,ht,gt,R.COLOR_BUFFER_BIT,R.NEAREST):dn?R.copyTexSubImage3D(be,tt,qt,oe,Se+je,It,Ut,ht,gt):R.copyTexSubImage2D(be,tt,qt,oe,It,Ut,ht,gt);xt.bindFramebuffer(R.READ_FRAMEBUFFER,null),xt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else dn?_.isDataTexture||_.isData3DTexture?R.texSubImage3D(be,tt,qt,oe,Se,ht,gt,ft,le,Rt,fe.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(be,tt,qt,oe,Se,ht,gt,ft,le,fe.data):R.texSubImage3D(be,tt,qt,oe,Se,ht,gt,ft,le,Rt,fe):_.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,tt,qt,oe,ht,gt,le,Rt,fe.data):_.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,tt,qt,oe,fe.width,fe.height,le,fe.data):R.texSubImage2D(R.TEXTURE_2D,tt,qt,oe,ht,gt,le,Rt,fe);R.pixelStorei(R.UNPACK_ROW_LENGTH,Qt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,rn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ms),R.pixelStorei(R.UNPACK_SKIP_ROWS,on),R.pixelStorei(R.UNPACK_SKIP_IMAGES,cr),tt===0&&N.generateMipmaps&&R.generateMipmap(be),xt.unbindTexture()},this.initRenderTarget=function(_){vt.get(_).__webglFramebuffer===void 0&&Ht.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ht.setTextureCube(_,0):_.isData3DTexture?Ht.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ht.setTexture2DArray(_,0):Ht.setTexture2D(_,0),xt.unbindTexture()},this.resetState=function(){A=0,I=0,L=null,xt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var ol=class extends qi{constructor(){super();let t=new mn;t.deleteAttribute("uv");let e=new nn({side:Oe}),i=new nn,s=new Ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ae(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new _i(t,i,6),a=new Le;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ae(t,qs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ae(t,qs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ae(t,qs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ae(t,qs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ae(t,qs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ae(t,qs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function qs(n){return new Lr({color:0,emissive:16777215,emissiveIntensity:n})}var Yr=new P;function xn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Yr.copy(t),Yr[i]=0,Yr.normalize();let c=.5*o/(o+a),h=1-Yr.angleTo(n)/l;return Math.sign(Yr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var al=class n extends mn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,y=new P,g=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:y.set(1,0,0),f[w+0]=xn(y,c,"z","y",r,i),f[w+1]=1-xn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[w+0]=1-xn(y,c,"z","y",r,i),f[w+1]=1-xn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[w+0]=1-xn(y,c,"x","z",r,t),f[w+1]=xn(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[w+0]=1-xn(y,c,"x","z",r,t),f[w+1]=1-xn(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[w+0]=1-xn(y,c,"x","y",r,t),f[w+1]=1-xn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[w+0]=xn(y,c,"x","y",r,t),f[w+1]=1-xn(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function of(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new cn,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=rf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let m=rf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function rf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let y=h.getComponent(d,m);a.setComponent(d+u,m,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Px={m:new nn({vertexColors:!0,roughness:.82,metalness:0}),g:new nn({vertexColors:!0,roughness:.24,metalness:.05,envMapIntensity:1.1}),c:new nn({vertexColors:!0,roughness:.28,metalness:.85}),e:new Fn({vertexColors:!0,toneMapped:!1})},ll=new Ot,af=new te,Dx=new en,lf=new Xe,Lx=new P,Ux=new P(1,1,1),Ue=class{constructor(){this.p={m:[],g:[],c:[],e:[]}}add(t,e,i,s,r,o={}){t.index&&(t=t.toNonIndexed());for(let h of Object.keys(t.attributes))h!=="position"&&h!=="normal"&&t.deleteAttribute(h);lf.set(o.rx||0,o.ry||0,o.rz||0),af.compose(Lx.set(e,i,s),Dx.setFromEuler(lf),Ux),t.applyMatrix4(af),ll.set(r);let a=t.attributes.position.count,l=new Float32Array(a*3),c=t.attributes.position;for(let h=0;h<a;h++){let u=o.flat?1:.8+.2*Math.min(1,Math.max(0,c.getY(h)/1.6));l[h*3]=ll.r*u,l[h*3+1]=ll.g*u,l[h*3+2]=ll.b*u}return t.setAttribute("color",new De(l,3)),this.p[o.m||"m"].push(t),this}box(t,e,i,s,r,o,a,l={}){let c=l.r===void 0?Math.min(.08,Math.min(s,r,o)*.3):l.r;return this.add(c?new al(s,r,o,l.s||(c<=.06?1:2),c):new mn(s,r,o),t,e,i,a,l)}cyl(t,e,i,s,r,o,a={}){return this.add(new jn(a.r2===void 0?s:a.r2,s,r,a.n||20),t,e,i,o,a)}sph(t,e,i,s,r,o={}){let a=new bi(s,o.d===void 0?1:o.d);return o.sy&&a.scale(1,o.sy,1),this.add(a,t,e,i,r,o)}build(t={}){let e=new We;for(let i in this.p){if(!this.p[i].length)continue;let s=new ae(of(this.p[i],!1),Px[i]);s.castShadow=t.cast!==!1&&i!=="e",s.receiveShadow=t.recv!==!1&&i!=="e",e.add(s),this.p[i].forEach(r=>r.dispose())}return e}},cf={};function kn(n,t={}){let e=n+JSON.stringify(t),i=cf[e],s=t.px||128;if(!i){let a=document.createElement("canvas"),l=a.getContext("2d"),c=`${t.w||900} ${s*.78}px Rubik, sans-serif`;l.font=c,a.width=Math.ceil(l.measureText(n).width+s*(t.pad??.3)),a.height=s,l.font=c,t.bg&&(l.fillStyle=t.bg,l.beginPath(),l.roundRect(0,0,a.width,s,s*.16),l.fill()),l.fillStyle=t.c||"#fff",l.textAlign="center",l.textBaseline="middle",l.fillText(n,a.width/2,s*.54),i=cf[e]=new Cr(a),i.colorSpace=Ze,i.anisotropy=8,i.as=a.width/s}let r=t.h||.5;return new ae(new Yi(r*i.as,r),new nn({map:i,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}))}function Ei(n,t,e,i=.46,s=.34){let r=Math.sign(e);n.cyl(t,i,e,i,s,"#1b1d21",{rx:Math.PI/2,n:22,flat:1}),n.cyl(t,i,e+r*s*.42,i*.6,.08,"#d7dbe0",{rx:Math.PI/2,n:18,m:"c",flat:1}),n.cyl(t,i,e+r*s*.52,i*.2,.1,"#8d949c",{rx:Math.PI/2,n:10,m:"c",flat:1})}var sh=[{cab:"#7f93a8",body:"#a9b3b9",tr:"#5d6b78",txt:"#4d5b68",old:1},{cab:"#1f5fd0",body:"#1f5fd0",tr:"#16469b",txt:"#ffffff"},{cab:"#0f9d7a",body:"#0f9d7a",tr:"#0a7058",txt:"#ffffff",bar:1},{cab:"#e2362b",body:"#e2362b",tr:"#a81f17",txt:"#ffffff",bar:1,ch:1},{cab:"#1a1d25",body:"#1a1d25",tr:"#e7b10a",txt:"#ffcc00",bar:1,ch:1,gold:1}],wM=sh.length;function hf(n,t,e,i){let s=e.cab,r=2.3,o=i?2.75:2.15,a=.62,l=1.85;n.box(t+l/2,a+o/2,0,l,o,r,s,{m:"g",r:.2,s:4}),n.box(t+l/2,.52,0,l*.95,.42,r*.84,"#20242b",{r:.06}),n.box(t+l-.02,a+o*(i?.6:.62),0,.12,o*.34,r*.88,"#16202e",{m:"g",r:.05}),n.box(t+l+.02,a+o*(i?.6:.62)+.12,.45,.02,o*.16,r*.2,"#5d7590",{m:"g",r:.01,rx:.35});for(let c of[-1,1])n.box(t+l*.62,a+o*(i?.6:.62),c*r*.495,l*.46,o*.3,.06,"#16202e",{m:"g",r:.03}),n.box(t+l*.98,a+o*.56,c*(r*.5+.2),.12,.62,.2,"#20242b",{r:.05}),n.box(t+l+.06,.86,c*.82,.1,.26,.42,"#20242b",{r:.04}),n.box(t+l+.11,.88,c*.84,.05,.17,.3,"#fff6da",{m:"e",r:.02,flat:1}),n.box(t+l+.08,.86,c*1.1,.09,.18,.1,"#ff9d1c",{m:"e",r:.02,flat:1});n.box(t+l+.02,a+o*.24,0,.1,o*.24,r*.7,"#262b33",{r:.04});for(let c=0;c<3;c++)n.box(t+l+.08,a+o*(.16+c*.075),0,.04,.05,r*.64,e.ch?"#e6e9ee":"#4a525d",{m:"c",r:.01});if(n.box(t+l+.02,.62,0,.24,.42,r*1,e.old?"#5f7082":s,{m:"g",r:.08}),n.box(t+l+.15,.6,0,.03,.16,.62,"#f3f1e4",{r:.01}),i&&n.box(t+l*.45,a+o+.16,0,l*.8,.42,r*.86,s,{m:"g",r:.16,s:3,rz:.12}),e.bar){let c=a+o+(i?.42:.12);n.box(t+l*.62,c,0,.16,.12,r*.7,"#2a2f38",{r:.03});for(let h=-2;h<=2;h++)n.box(t+l*.62+.07,c,h*.32,.08,.12,.2,"#fff1b8",{m:"e",r:.03,flat:1})}if(e.old&&(n.box(t+l*.35,a+.4,r*.503,.5,.34,.02,"#8a5a3a",{r:.01}),n.box(t+l*.7,a+.22,r*.503,.3,.2,.02,"#96633f",{r:.01})),e.ch)for(let c of[-1,1])n.cyl(t-.12,a+1.7,c*.95,.09,2.5,"#eef1f5",{m:"c",n:12,flat:1})}function uf(n,t,e){n.box((t+e)/2,.78,0,e-t,.24,1,"#23272e",{r:.03})}function df(n,t=2.3){for(let e of[-1,1])n.box(-.04,.8,e*.88,.08,.16,.42,"#ff3b30",{m:"e",r:.02,flat:1});n.box(.02,.62,0,.1,.12,t*.95,"#c8cdd4",{r:.02})}function ff(n,t,e,i,s,r,o,a={}){let c=(e+i)/2,h=i-e;if(n.box(c,s+r/2,0,h,r,2.34,o,{m:a.gloss?"g":"m",r:.07}),n.box(c,s+r+.02,0,h+.04,.1,2.34+.04,a.trim||"#e4e8ec",{r:.03}),n.box(c,s,0,h+.04,.14,2.34+.05,a.trim||"#e4e8ec",{r:.03}),a.ribs){let u=Math.round(h/.62);for(let d=1;d<u;d++)for(let f of[-1,1])n.box(e+d*h/u,s+r*.5,f*(2.34/2+.012),.05,r*.86,.03,t.tr,{r:0})}if(a.straps){let u=Math.round(h/.7);for(let d=0;d<=u;d++)for(let f of[-1,1])n.box(e+.15+d*(h-.3)/u,s+.2,f*(2.34/2+.02),.05,.32,.03,"#23272e",{r:0})}for(let u of[-1,1])n.box(e-.03,s+r*.5,u*.56,.05,r*.86,1.02,"#eef0f2",{r:.02});if(n.box(e-.06,s+r*.5,0,.04,r*.8,.05,"#7b838c",{r:.01}),t.gold)for(let u of[-1,1])n.box(c,s+r*.16,u*(2.34/2+.02),h*.98,.14,.03,"#ffcc00",{r:0})}function pf(n,t){let e=sh[Math.min(t,sh.length-1)],i={kind:n},s=(h,u,d,f,m,y=2.36,g=e.txt)=>{for(let p of[-1,1]){let w=kn(f,{c:g,h:m});w.position.set(u,d,p*(y/2+.035)),p<0&&(w.rotation.y=Math.PI),h.add(w)}};if(["parcel","flat","box"].includes(n)){let h=new Ue,u={parcel:3.5,flat:5.1,box:4.9}[n];if(uf(h,0,u+1.6),hf(h,u+.12,e,0),df(h),n==="flat"){h.box(u/2,1.02,0,u,.2,2.34,"#a9774a",{r:.03});for(let m of[-1,1])h.box(u/2,1.2,m*1.15,u,.3,.07,e.body,{m:"g",r:.02});h.box(u-.04,1.6,0,.1,1.1,2.3,e.body,{m:"g",r:.04});for(let m=0;m<3;m++)for(let y of[-1,1])h.box(.72+m*1.18,1.52,y*.55,.98,.78,.92,m%2?"#c4603c":"#d8743f",{r:.03}),h.box(.72+m*1.18,1.16,y*.55,1.02,.1,.98,"#b98a56",{r:0}),h.box(.72+m*1.18,1.93,y*.55,.2,.03,.95,"#2f3540",{r:0});h.box(u-.55,1.7,0,.42,1.4,.5,"#ffcc00",{m:"g",r:.06}),h.box(u-1.5,2.45,0,2.3,.24,.26,"#ffcc00",{m:"g",r:.05,rz:-.08})}else ff(h,e,0,u,1,n==="box"?2.35:1.95,n==="box"?"#f4f6f8":e.body,{gloss:n==="box",trim:n==="box"?e.body:void 0,ribs:n==="parcel"&&!e.old});let d=n==="parcel"?.42:.46;for(let m of[-1,1])Ei(h,u*.27,m*.95,d,.46),n!=="parcel"&&Ei(h,u*.27+1,m*.95,d,.46),Ei(h,u+1.05,m*.98,d);let f=h.build();if(n==="parcel"&&s(f,u/2,2.02,"PARCELS",.62),n==="box"&&(s(f,u/2,2.42,"FRESH FOOD",.72,2.36,e.old?e.txt:e.body),!e.old)){let m=new Ue;for(let y of[-1,1])m.box(u/2,1.5,y*1.19,u*.96,.28,.02,e.body,{m:"g",r:0});f.add(m.build())}return i.body=f,i.len=u+2,i.f=u+1.05,i.r=u*.27+(n==="parcel"?0:.5),i}let r=new Ue;uf(r,-1.35,1.6),hf(r,.45,e,1);for(let h of[-1,1])Ei(r,-.5,h*.95,.46,.46),Ei(r,1.5,h*.98),r.cyl(.35,.72,h*.95,.24,.8,"#dfe3e8",{rz:Math.PI/2,m:"c",n:14});r.cyl(-.5,.98,0,.5,.12,"#23272e",{n:18});let o=r.build();for(let h of[-1,1]){let u=kn("MARLPIT",{c:e.txt,h:.26});u.position.set(1.05,1.32,h*1.18),h<0&&(u.rotation.y=Math.PI),o.add(u)}let a=new Ue,l=7.4;if(df(a),n==="tank"){let h=e.old?"#b9c0c6":"#eef1f4";a.cyl(l/2,2.18,0,1.12,l-.5,h,{rz:Math.PI/2,n:28,m:e.old?"m":"c"});for(let u of[.27,l-.27])a.sph(u,2.18,0,1.1,h,{d:3,m:e.old?"m":"c"});for(let u=0;u<4;u++)a.cyl(1.2+u*1.65,2.18,0,1.15,.1,e.body,{rz:Math.PI/2,n:28,m:"g"});a.box(l/2,3.36,0,l-1.4,.08,.7,"#8b939c",{r:.02});for(let u=0;u<4;u++)a.cyl(1.4+u*1.5,3.45,0,.26,.16,"#ffcc00",{n:14});a.box(l/2,1.02,0,l-.6,.22,1.4,e.body,{m:"g",r:.05});for(let u of[-1,1])a.box(.95,1.42,u*1.2,.74,.5,.05,"#ff7a00",{r:.02}),a.box(.95,1.42,u*1.235,.66,.03,.02,"#111",{r:0})}else if(n==="cont"){a.box(l/2,1.02,0,l,.24,.9,"#c0392b",{r:.03});for(let u of[.3,l-.4])a.box(u,1.1,0,.24,.18,2.3,"#c0392b",{r:.03});let h=e.old?["#8a6f56","#6f7f73"]:["#ff8a1f","#1e9bd7"];[[.1,3.62,h[0]],[3.74,3.62,h[1]]].forEach(([u,d,f])=>{a.box(u+d/2,2.42,0,d,2.45,2.3,f,{r:.04});for(let m=0;m<9;m++)for(let y of[-1,1])a.box(u+.28+m*(d-.56)/8,2.42,y*1.16,.13,2.1,.05,f,{r:.01});for(let m of[u+.05,u+d-.05])for(let y of[-1,1])a.box(m,2.42,y*1.1,.12,2.48,.14,"#2b3038",{r:.01})})}else{ff(a,e,0,l,1.06,2.62,"#f6f8fa",{gloss:1,trim:e.body});for(let h of[-1,1])a.box(l/2,1.62,h*1.19,l*.98,.34,.02,e.body,{m:"g",r:0});a.box(l+.16,3,0,.4,1,1.7,"#e9edf1",{r:.08}),a.box(l+.38,2.95,0,.03,.6,1.2,"#59626d",{r:.02}),a.cyl(l+.38,2.95,0,.27,.05,"#8f99a4",{rz:Math.PI/2,n:16})}for(let h=0;h<3;h++)for(let u of[-1,1])Ei(a,.95+h*1.02,u*.95,.44,.42);for(let h of[-1,1])a.box(4.6,.78,h*1.1,1.7,.34,.05,"#c9ced4",{r:.02}),a.box(5.55,.5,h*.62,.14,.9,.14,"#2b3038",{r:.02});let c=a.build();return n==="fridge"&&s(c,l/2,2.68,"MARLPIT CHILLED",.74,2.36,e.old?e.txt:e.body),n==="tank"&&!e.old&&s(c,l/2+.2,2.2,"MARLPIT",.5,2.32,e.body),i.body=c,i.tract=o,i.king=6.35,i.r=1.97,i.f=i.king+1.5,i.len=9,i}function cl(n,t){let e=new Ue;e.box(0,.32,.12,.2,.62,.2,"#26334d",{r:.06}),e.box(0,.32,-.12,.2,.62,.2,"#26334d",{r:.06}),e.box(0,.9,0,.34,.62,.54,n,{r:.12,s:3}),e.box(0,.86,0,.36,.09,.56,"#f2f4f6",{r:.03}),e.sph(0,1.42,0,.24,"#e6b08a",{d:2}),e.sph(0,1.5,0,.25,t,{d:2,sy:.8});for(let i of[-1,1])e.box(.02,.92,i*.34,.16,.5,.14,n,{r:.05});return e.build()}function mf(){let n=new Ue;n.box(0,.62,0,1.3,.6,.95,"#ffb800",{m:"g",r:.1}),n.box(-.5,.75,0,.4,.8,.95,"#3a404a",{r:.1});for(let t of[-.35,.4])for(let e of[-1,1])n.box(t,1.45,e*.4,.07,1.2,.07,"#2a2f38",{r:.02});n.box(.02,2.06,0,.95,.08,.95,"#2a2f38",{r:.03});for(let t of[-1,1])n.box(.74,1.1,t*.28,.08,2,.09,"#3a404a",{r:.02}),n.box(1.15,.18,t*.26,.8,.06,.13,"#6b737d",{r:.01}),Ei(n,.38,t*.45,.26,.2),Ei(n,-.42,t*.45,.22,.2);return n.sph(-.02,1.75,0,.18,"#e6b08a",{d:1}),n.box(-.05,1.3,0,.3,.5,.4,"#ff7a1a",{r:.08}),n.box(1.2,.55,0,.8,.66,.8,"#c99a62",{r:.04}),n.build()}function gf(n,t){let e=new Ue;return e.cyl(0,n*.18,0,.14,n*.4,"#7a5637",{n:7}),e.sph(0,n*.55,0,n*.3,t,{sy:1.05,flat:0}),e.sph(n*.15,n*.76,n*.06,n*.22,t,{}),e.sph(-n*.14,n*.72,-n*.08,n*.2,t,{}),e}function yf(n){let t=new Ue,e=n==="police";t.box(2,.72,0,4.1,.62,1.75,"#f7f9fb",{m:"g",r:.16,s:3}),t.box(1.75,1.22,0,2.3,.6,1.5,"#1b2735",{m:"g",r:.2,s:3}),t.box(1.75,1.5,0,1.75,.1,1.36,"#f7f9fb",{m:"g",r:.04});for(let o=0;o<7;o++)for(let a of[-1,1])t.box(.35+o*.55,.86,a*.885,.275,.17,.02,o%2?e?"#1d4fc4":"#0d7a4a":"#ffd21f",{r:0}),t.box(.625+o*.55,.69,a*.885,.275,.17,.02,o%2?e?"#1d4fc4":"#0d7a4a":"#ffd21f",{r:0});for(let o of[.75,3.2])for(let a of[-1,1])t.cyl(o,.34,a*.8,.34,.24,"#1b1d21",{rx:Math.PI/2,n:20,flat:1}),t.cyl(o,.34,a*.93,.19,.03,"#d7dbe0",{rx:Math.PI/2,n:14,m:"c",flat:1});for(let o of[-1,1])t.box(4.04,.78,o*.62,.06,.16,.36,"#fff6da",{m:"e",r:.02,flat:1}),t.box(-.04,.78,o*.62,.06,.16,.36,"#ff3b30",{m:"e",r:.02,flat:1});let i=t.build(),s=[];for(let o of[-1,1]){let a=new Ue;a.box(1.75,1.62,o*.36,.24,.16,.6,e?"#2f7dff":"#ffab1c",{m:"e",r:.04,flat:1});let l=a.build();i.add(l),s.push(l)}i.userData.fl=s;let r=kn(e?"POLICE":"DVSA",{c:"#0d1b38",h:.42});return r.rotation.x=-Math.PI/2,r.rotation.z=Math.PI/2,r.rotation.order="YXZ",r.rotation.set(-Math.PI/2,-Math.PI/2,0),r.position.set(3.35,1.05,0),i.add(r),i}function xf(){let n=new Ue;return n.box(0,.5,0,1.15,1,1,"#d9a25f",{r:.05}),n.box(0,.5,0,1.17,.2,1.02,"#f3e3c4",{r:.02}),n.box(0,1,0,1.1,.03,.2,"#f3e3c4",{r:0}),n.build()}var vf=[["officer","DVSA stop","How many short 9-hour rests can he have between weekly rests?","3",["5","1"],"Three at most. After that it's back to 11 hours.",1],["officer","DVSA stop","How long can your driver go before a weekly rest has to start?","144 hours after the last one",["168 hours after the last one","120 hours after the last one"],"That's six 24-hour periods. Then the weekly rest starts.",1],["officer","DVSA stop","How often must the lorry's own tacho unit be downloaded?","At least every 90 days",["At least every 28 days","At least every 12 months"],"90 days for the lorry, 28 days for the driver's card.",1],["officer","DVSA stop","How often does a digital tachograph need calibrating?","Every 2 years",["Every 6 months","Every 5 years"],"Every 2 years, or sooner after things like a repair or a tyre size change.",1],["officer","DVSA stop","Your driver works in the UK. What records must he have with him?","Today and the last 28 days",["Just today","Today and the last 7 days"],"Today plus the 28 days before it. Trips to the EU need 56.",1],["officer","DVSA stop","How long do you keep tachograph data?","At least 12 months",["At least 3 months","At least 28 days"],"A year for tacho data. Working time records are kept for 2 years.",1],["officer","DVSA stop","What's the longest anyone can work in a single week?","60 hours",["48 hours","72 hours"],"60 in one week, but the average has to stay at 48 or less.",1],["officer","DVSA stop","And the working week on average?","48 hours",["40 hours","56 hours"],"Usually averaged over 17 weeks. 56 is the driving limit, not the working one.",1],["officer","DVSA stop","How many hours can he work before a break, driving or not?","6",["4 and a half","8"],"Loading counts too. 4 and a half hours is for driving, 6 is for any work.",1],["ron","Ron","I split my rest: 3 hours at lunch. What do I need tonight?","9 hours",["8 hours","6 hours"],"3 then 9, in that order. It's 12 altogether.",1],["kyle","Kyle","I helped unload for my whole break. Still counts, right?","No, a break means no work",["Yes, you weren't driving, were you","Yes, if it was only light stuff"],"A break is for resting. Loading, paperwork and cleaning are all work.",0],["gary","Gary","Stuck in traffic and I'm on 4 hours 20. Home's 40 minutes.","Stop at the next safe place",["Keep going, you're nearly back","Pull the card out and carry on home"],"He has 10 minutes left. Plan the break before the clock does it for you.",0],["kyle","Kyle","If I take my card out for the last hour, nobody will know.","That's fraud. The card stays in",["Just this once, then","Only if you're close to home"],"The lorry records driving without a card. A false record can mean prison.",0],["dean","Dean","I took a 24-hour weekly rest, not 45. Is that the end of it?","No, you're owed 21 more",["Yes, 24 hours is plenty","No, you're owed 11 more"],"The lost hours are paid back in one go by the end of the third week after.",1],["priya","Priya","Shaz has done 56 hours' driving this week. What can I give her next week?","34 hours at most",["56 hours again","45 hours at most"],"90 in any two weeks. 90 take away 56 is 34.",1],["marek","Marek","I'm on nights this week. Is there a limit?","10 hours' work in 24",["No, same as days","8 hours' work in 24"],"10 hours, unless there's an agreement with the staff to go over.",1],["bev","Bev","I lost my card yesterday. How long to apply for a new one?","7 days",["28 days","14 days"],"Apply within 7 days, and drive on printouts for up to 15.",1],["mick","Mick","How far apart can the safety inspections be?","4 to 13 weeks, by age and work",["Once a year, with the MOT","Every 6 months"],"Hard work or an old lorry means more often. 12 years and over is 6 weeks or less.",0],["mick","Mick","I've changed that wheel. When do the nuts get checked again?","After 30 minutes or 40 to 80 km",["At the next safety inspection","When it's back at the end of the week"],"New wheels settle. Check again early, before a nut can work loose.",0],["mick","Mick","This front tyre's 11 years old. Loads of tread, though.","It comes off today",["Leave it, the tread's good","Move it to the other side"],"Tyres over 10 years old are banned from the front axle, whatever the tread.",1],["mick","Mick","How far ahead should our inspection planner go?","At least 6 months",["A couple of weeks","To the end of the month"],"DVSA want to see it planned at least 6 months ahead.",1],["officer","DVSA stop","No faults found on the check. How long should you keep that sheet?","At least 3 months",["Bin it the same day","At least 5 years"],"Three months for a clean one. 15 months if there's a fault on it.",1],["officer","DVSA stop","How old is a lorry when it has its first annual test?","1 year",["3 years","2 years"],"Cars wait 3 years. Lorries go every year, from the first.",1],["dean","Dean","My brake pedal went a bit soft on the way in. Tomorrow do?","No, it stays here",["Yes, but take it steady","Yes, if it's a short run"],"You never send out a lorry with a brake fault you know about.",0],["tyler","Tyler","I ticked every box on the check sheet before I came down. Saves time.","Tear it up and do it properly",["Good thinking","Fine, if the lorry's new"],"A sheet filled in before the check is a false record.",0],["mick","Mick","Fault's fixed. What goes on the sheet?","The repair, a name and the date",["A tick, so we know it's been done","Nothing, the fault has gone now"],"If it's not signed off, you can't prove it was ever repaired.",0],["shaz","Shaz","One indicator bulb's gone. Can I go and fix it later?","No, change it first",["Yes, use your arm to signal","Yes, it's still daylight"],"It takes five minutes here, or a prohibition at the roadside.",0],["ron","Ron","How often do I really need to walk round the thing?","Every day you use it",["Once a week","After every service"],"At least once in every 24 hours it's in use.",0],["gary","Gary","There's ice on the roof of my trailer. It'll melt.","Clear it before you go",["Go slowly, then","Leave it, nobody looks up"],"A sheet of ice through a windscreen can kill. It comes off first.",2],["officer","DVSA stop","What's the most a 3-axle rigid can weigh?","26 tonnes",["18 tonnes","32 tonnes"],"18 on 2 axles, 26 on 3 and 32 on 4, if the plate allows it.",1],["officer","DVSA stop","And a normal 2-axle lorry?","18 tonnes",["12 tonnes","26 tonnes"],"18 tonnes, or less if its plate says so.",1],["officer","DVSA stop","5 axles on this artic. What's its limit?","40 tonnes",["44 tonnes","38 tonnes"],"44 needs 6 axles. With 5 it's 40.",2],["bev","Bev","I'm under on the total, but over on the front axle. Good to go?","No, move the load first",["Yes, it's the total that counts","Yes, as long as it's only a bit"],"Every axle has its own limit. You can be stopped for one on its own.",1],["ron","Ron","How much should the straps hold if I brake hard?","All of its weight",["Half of its weight","A quarter of it"],"All of it forwards, and half of it sideways and backwards.",1],["ron","Ron","Three drops done. The weight's all at the front now. Matter?","Yes, the front could be over",["No, it's lighter than it was before","No, only the first weight counts"],"Loads shift the balance as they come off. Check it after each drop.",2],["shaz","Shaz","The curtains are shut tight. That'll hold the pallets in.","No, strap them",["Good, no straps then","Only strap the back row"],"A normal curtain keeps the rain out, not the load in.",2],["dean","Dean","What's the longest a normal artic can be?","16.5 metres",["12 metres","18.75 metres"],"16.5 for an artic, 12 for a rigid, 18.75 for a lorry with a drawbar trailer.",2],["bev","Bev","How wide can a normal lorry be?","2.55 metres",["3 metres","2.3 metres"],"2.55, and fridges get 2.6 because of the thick walls.",2],["kyle","Kyle","Forklift's busy. Can I ride down on the tail lift with the pallet?","Only if it's built for people",["Yes, if you hold on to the pallet","Yes, if it's just the once"],"Lifts that carry people are examined every 6 months, not 12.",1],["mick","Mick","When does a tail lift that carries people get its LOLER exam?","Every 6 months",["Every 2 years","Every 3 years"],"6 months for people, 12 for goods only.",1],["officer","DVSA stop","Lorry over 7.5 tonnes, single carriageway, England. The limit?","50",["60","40"],"50 in England and Wales. In Scotland it's 40.",0],["officer","DVSA stop","What's the top speed for a lorry over 7.5 tonnes on a motorway?","60",["70","50"],"60, though the limiter usually holds it at 56.",0],["kyle","Kyle","What's the speed limiter set to on the big ones?","56 mph",["60 mph","62 mph"],"56 mph, which is 90 km/h.",1],["officer","DVSA stop","When must the lorry's height be shown in the cab?","If it's over 3 metres",["Only if it's over 5 metres","Only on motorways"],"Over 3 metres, where the driver can see it, and right for today's load.",1],["shaz","Shaz","No height sign on that bridge ahead. What does that tell me?","It should clear 16 ft 6",["It's been closed to lorries","It's too low to bother with"],"Bridges lower than that normally carry a sign.",1],["imran","Imran","How many points for using a phone at the wheel?","6",["3","2"],"6 points and \xA3200. A court can fine a lorry driver up to \xA32,500.",0],["tyler","Tyler","I passed last year. Six points isn't much, is it?","It's your whole licence",["No, you get 12","No, they drop off in a year"],"In your first 2 years, 6 points and the licence is gone.",0],["bev","Bev","Clipped a parked car and there's nobody about. What now?","Tell the police within 24 hours",["Leave it, it's only a small scratch","Wait and see if they ring us about it"],"If you can't swap details, report it as soon as you can, and within 24 hours.",0],["dean","Dean","How many points before a ban?","12 in 3 years",["9 in 3 years","20 in 5 years"],"12 within 3 years usually means at least 6 months off the road.",0],["gary","Gary","Delivery in London tomorrow. What does a lorry over 12 tonnes need?","An HGV Safety Permit",["A letter from the customer","A green light on the roof"],"No permit can cost up to \xA3550. It's to do with how much the driver can see.",2],["officer","DVSA stop","How many stars does a lorry need for that London permit?","3",["1","5"],"3 stars, or fewer with the full safety kit fitted.",2],["kyle","Kyle","I had a few pints last night. Up at five. Am I all right?","If you're not sure, don't drive",["Have a strong coffee and get going","You've had a sleep, so you'll be fine"],"Sleep and coffee don't speed it up. Plenty get caught the morning after.",0],["bev","Bev","These new tablets say they might make me drowsy.","Don't drive. Ask a pharmacist",["Open the window and see how it goes","Take half of one before you set off"],"Driving unfit through medicine is the same offence as any other drug.",0],["tc","Traffic Commissioner","How often does your operator's licence come up for renewal?","Every 5 years",["Every year","Every 10 years"],"You confirm it and pay the fee every 5 years, or the licence ends.",1],["tc","Traffic Commissioner","You want more lorries than your licence allows. What comes first?","Apply for a bigger licence",["Buy them, then tell me","Park the extra ones off site"],"Running more than you're allowed is a breach, even for a day.",1],["tc","Traffic Commissioner","Standard licence. How much money must you show for the first lorry?","\xA38,000",["\xA33,100","\xA31,000"],"\xA38,000 for the first and \xA34,500 for each one after.",1],["tc","Traffic Commissioner","And for every extra lorry after that?","\xA34,500",["\xA38,000","\xA31,700"],"\xA34,500 each. \xA31,700 is the figure for a restricted licence.",1],["tc","Traffic Commissioner","Who must be in charge of transport, all the time?","The transport manager",["The accountant","Whoever's in that day"],"They need continuous and effective control, not just a name on the form.",0],["tc","Traffic Commissioner","You want to carry goods for other people. Which licence?","A standard one",["A restricted one","None, under 10 lorries"],"Restricted is for your own goods only.",1],["tc","Traffic Commissioner","How far back does the DVSA score look?","3 years",["6 months","10 years"],"A 3-year rolling period, with recent events counting for more.",1],["tc","Traffic Commissioner","You've moved the lorries to a new yard. Did you ask me first?","Yes, it goes on the licence",["No, it's only just up the road","No, but I did tell the landlord"],"You can only keep lorries at an operating centre that's on your licence.",1],["tc","Traffic Commissioner","One of your drivers was convicted last month. What should I hear?","That you told me within 28 days",["Nothing, it's his problem","That you've sacked him"],"Relevant convictions of the firm and its staff are reported within 28 days.",1],["tc","Traffic Commissioner","What's the most I can do to your licence?","Take it away for good",["Give you a \xA3100 fine","Send you a letter"],"The commissioner can cut it, suspend it or revoke it.",0],["clive","Clive","Let's get a tenth lorry. The licence says 9, but who counts?","No, we apply first",["Fine, hide it round the back","Yes, and swap the discs over"],"The Traffic Commissioner counts. So do DVSA's cameras.",1],["priya","Priya","When did we last check the drivers' licences with DVLA?","It should be every 3 months",["When they joined is enough","Every 5 years is fine for that"],"A ban can happen any day. The driver might not tell you.",0],["shaz","Shaz","Someone's stood behind my lorry while I reverse. All right?","Stop until they're clear",["Beep twice and carry on back","Go back slowly with the hazards on"],"Reversing kills people in yards every year. If you can't see them, stop.",0],["dean","Dean","Visitor's wandering about the yard with no hi-vis.","Get them on the walkway, in hi-vis",["Leave them, they won't be here long","Shout at them to get a move on"],"Keep people and lorries apart. It's the best rule in any yard.",0],["priya","Priya","Ron's hurt his back and he'll be off for two weeks. Do we tell anyone?","Yes, HSE within 15 days",["No, it wasn't serious","Only if he asks us to"],"More than 7 days off after an accident at work gets reported under RIDDOR.",1],["tyler","Tyler","Do lorry drivers really get 5.6 weeks' holiday?","Yes, by law",["Only after 5 years","No, it's 3 weeks"],"28 days for a 5-day week. That can include bank holidays.",0],["clive","Clive","Our insurance ran out on Friday. One more run won't hurt.","Nothing moves until it's sorted",["Only the short ones, then","Use the cover on your own car for now"],"Uninsured is an offence for the driver and the firm, and lorries get seized.",0],["priya","Priya","Harte haven't paid for 60 days and want another load. Do we go?","Payment first, then the load",["Yes, they've always been good for it","Yes, and don't mention the money"],"More haulage firms go under from late payers than from a lack of work.",0],["marek","Marek","Trailer's coupled up. How do I know it's really on?","Tug test, then get out and look",["It made the right noise going on","The light on the dash has gone green"],"Low gear, trailer brakes on, a gentle pull. Then look at the pin and clip.",2],["shaz","Shaz","Found cut ropes on my trailer near Calais. Carry on?","Don't open it. Call the police",["Have a quick look inside yourself","Drive on and check it in Dover"],"People hiding on board can cost you up to \xA310,000 each. And they may need help.",2],["marek","Marek","I've dropped in Lyon. How many extra jobs can I do in France?","1",["3","None"],"Two extra jobs in the EU in 7 days, and only one inside the same country.",2],["officer","DVSA stop","What's the trailer breakaway cable or cut-off for?","It stops a trailer that comes off",["It keeps the trailer's battery charged","It stops people stealing the trailer"],"If the trailer parts from the lorry, its brakes come on by themselves.",2],["gary","Gary","Fridge says plus 2. The paperwork says keep it frozen.","Don't deliver. Ring the customer",["Turn it down and say nothing","Drive faster"],"Once frozen food warms up it can't be refrozen and sold.",2],["imran","Imran","How long does my ADR card last?","5 years",["2 years","10 years"],"5 years, with a refresher and an exam in the last one.",3],["imran","Imran","How much fire extinguisher on a tanker over 7.5 tonnes?","12 kg in total",["2 kg in total","4 kg in total"],"12 kg, and one of them has to be at least 6.",3],["officer","DVSA stop","This is a fuel tanker. What are the numbers on the orange plate for?","What's inside, and the danger",["Which depot the tanker belongs to","How much the tanker weighs when full"],"The top number is the danger. The bottom one is the UN number.",3],["imran","Imran","Which way up is the UN number on the orange plate?","On the bottom",["On the top","It goes on the back only"],"Danger on top, UN number underneath. Petrol is 1203.",3],["tyler","Tyler","Can I have a smoke while Imran fills the tanker?","Not anywhere near it",["Yes, stand behind it","Yes, if it's windy"],"No smoking, flames or phones around loading. The vapour is what lights.",3]];var de=[{k:"parcel",n:"Parcels",s:"Parcels",d:"kyle",dn:"Kyle",t:7,rev:3.5,c0:4,cf:1.1,tier:0},{k:"flat",n:"Bricks",s:"Bricks",d:"ron",dn:"Ron",t:11,rev:37,c0:120,cf:1.14,tier:0},{k:"box",n:"Groceries",s:"Groceries",d:"dean",dn:"Dean",t:15,rev:300,c0:2200,cf:1.14,tier:0},{k:"fridge",n:"Chilled food",s:"Chilled",d:"gary",dn:"Gary",t:21,rev:3300,c0:38e3,cf:1.135,tier:1},{k:"cont",n:"Containers",s:"Containers",d:"shaz",dn:"Shaz",t:29,rev:35500,c0:52e4,cf:1.13,tier:1},{k:"tank",n:"Fuel tanker",s:"Fuel",d:"imran",dn:"Imran",t:40,rev:42e4,c0:9e6,cf:1.125,tier:2}],ss=[60,1400,2e4,18e4,22e5,4e7],rh=[10,25,50,75,100,150,200,250,300,400,500],_f=[10,25,50,100],In=[{n:"Muddy yard",c:0},{n:"Concrete yard",c:28e3},{n:"Proper depot",c:65e5}],Ai={mick:{n:"Mick",r:"Fitter",c:6e3,t:"Inspects every lorry on time, so none get parked up."},priya:{n:"Priya",r:"Night desk",c:9e4,t:"Keeps the yard earning for 10 hours while you're away, not 2."}},Ci=[{n:"Marlpit",sky:"day"},{n:"Kennet Vale",sky:"eve"},{n:"Harte Docks",sky:"night"}],vn=[["officer","DVSA stop","How long can your driver drive before a 45-minute break?","4 hours 30 minutes",["5 hours 30 minutes","6 hours"],"4 hours 30 of driving, then a 45-minute break."],["officer","DVSA stop","The daily driving limit is 9 hours. How often can it go up to 10?","Twice a week",["Every day","Once a month"],"Two 10-hour days a week, and no more."],["officer","DVSA stop","How long do you keep your drivers' defect reports?","15 months",["3 weeks","6 months"],"Reports with a defect, and the repair record, are kept for 15 months."],["officer","DVSA stop","What's the most a driver can drive in one week?","56 hours",["48 hours","70 hours"],"56 hours in a week, and 90 across any two weeks in a row."],["officer","DVSA stop","And across any two weeks in a row?","90 hours",["112 hours","100 hours"],"It's 90, not double 56. A 56-hour week leaves 34 for the next."],["officer","DVSA stop","How often must you download a driver's card?","At least every 28 days",["Once every 90 days","Once a year"],"Driver cards every 28 days. The lorry's own unit is every 90."],["officer","DVSA stop","Your driver splits the 45-minute break in two. Which way round?","15 minutes, then 30",["30 minutes, then 15","20 minutes, then 25"],"At least 15 first, then at least 30. The order matters."],["officer","DVSA stop","What's a normal daily rest?","11 hours",["8 hours","10 hours"],"11 hours. It can drop to 9, but only 3 times between weekly rests."],["officer","DVSA stop","How long is a full weekly rest?","45 hours",["24 hours","36 hours"],"45 hours. 24 is a reduced one, and the time has to be paid back."],["officer","DVSA stop","How much training keeps a Driver CPC card going?","35 hours every 5 years",["7 hours every 5 years","35 hours every year"],"35 hours in each 5-year period. No card, no driving for a living."],["officer","DVSA stop","What can a 6-axle artic weigh, fully loaded?","44 tonnes",["38 tonnes","50 tonnes"],"44 tonnes is the limit on 6 axles, if the lorry's plate allows it."],["tc","Traffic Commissioner","Your transport manager has left. How long have you got to tell me?","28 days",["3 months","Until the licence renewal"],"Changes like this must be reported within 28 days."],["kyle","Kyle","I've done my walkaround check, boss. From the cab. With a brew.","Get out and walk round it",["Fair enough, it's raining","Do it when you get back"],"The check is done on foot, before the lorry goes on the road."],["kyle","Kyle","The bridge says 12 foot 9. My cab says 13 foot. I reckon it'll go.","Stop. Find another way",["Go through slowly","Let some air out of the tyres"],"If your height is more than the sign, you don't fit."],["bev","Bev","They want 2 more pallets on. I'm at 25.9 tonnes and my limit is 26.","No, leave them behind",["Squeeze one on","Load them over the front axle"],"A pallet is far more than 100 kg. Overloading is on you and the driver."],["dean","Dean","There's an orange light on the dash. It's probably nothing.","Report it. Mick checks it first",["Put some tape over it","See if it goes off by Bristol"],"A fault gets reported and looked at before the lorry leaves."],["gary","Gary","You rang while I was driving, boss. Shall I just pick up next time?","Never. Park up, then ring me",["Yes, but be quick","Only on the motorway"],"Holding a phone at the wheel is 6 points and a \xA3200 fine."],["marek","Marek","I finished at ten to ten last night. Can I start at five?","No, you need at least 9 hours off",["Yes, if you feel fine","Yes, with a long break later"],"9 hours is the shortest daily rest. That makes it 06:50 at the earliest."],["shaz","Shaz","It's a heavy load, it won't slide. Do I need the straps?","Yes, strap every load",["No, the weight holds it","Only if it's windy"],"Heavy loads shift too. Brake hard and an unstrapped one keeps going."],["imran","Imran","I've lost my tacho card. Am I off the road?","Use printouts and order a new one today",["Use Ron's card for now","Just write it down when you're back"],"You can drive for up to 15 days on printouts. Never on someone else's card."],["clive","Clive","That inspection we missed. Just write last month's date on the sheet.","No. We do a real one",["Fine, just this once","Get Mick to sign it"],"False records can cost the licence and end your career."],["tyler","Tyler","My mate says he'll lend us his operator licence disc. Handy, eh?","No. Discs can't be lent",["Great, how much?","Only for the weekend"],"Lending a licence is illegal. Both firms could lose theirs."],["mick","Mick","Tyre's got cords showing. You want it back out today?","Not until there's a new tyre on",["One more run, then change it","Swap it to the back"],"Cords showing means the lorry is stopped on the spot, with points for the driver."],["officer","DVSA stop","What does a driver do first thing, before pulling away?","A walkaround check",["Warm up the engine","Ring the customer"],"Every day, before the first journey. Write down any faults."],...vf],oh=[{t:"Send the van out 3 times",f:n=>n.n.sent,g:3},{t:"Get Parcels to level 5",f:n=>n.r[0].l,g:5},{t:"Hire Kyle to drive for you",f:n=>n.r[0].d,g:1,go:"team"},{t:"Open bay 2",f:n=>n.r[1].l?1:0,g:1},{t:"Get Parcels to level 10",f:n=>n.r[0].l,g:10},{t:"Get a lorry inspected",f:n=>n.n.insp||n.mick,g:1},{t:"Hire Ron",f:n=>n.r[1].d,g:1,go:"team"},{t:"Take a contract",f:n=>n.n.con+(n.con?1:0),g:1,go:"jobs"},{t:"Answer someone in your yard",f:n=>n.n.right+n.n.wrong,g:1},{t:"Get Bricks to level 10",f:n=>n.r[1].l,g:10},{t:"Open bay 3",f:n=>n.r[2].l?1:0,g:1},{t:"Hire Mick the fitter",f:n=>n.mick,g:1,go:"team"},{t:"Tap \xD71 to buy more levels at once",f:n=>n.n.buy||0,g:1},{t:"Sort out trouble in the yard",f:n=>n.n.tb||0,g:1},{t:"Get Parcels to level 25",f:n=>n.r[0].l,g:25},{t:"Concrete the yard",f:n=>n.tier,g:1,go:"yard"},{t:"Open bay 4",f:n=>n.r[3].l?1:0,g:1},{t:"Get 5 answers right",f:n=>n.n.right,g:5},{t:"Hire Dean",f:n=>n.r[2].d,g:1,go:"team"},{t:"Swap two drivers over",f:n=>n.n.swap,g:1,go:"team"},{t:"Get Groceries to level 25",f:n=>n.r[2].l,g:25},{t:"Hire Priya for the night desk",f:n=>n.priya,g:1,go:"team"},{t:"Finish 5 contracts",f:n=>n.n.con,g:5,go:"jobs"},{t:"Buy some kit for the yard",f:n=>Object.keys(n.kit||{}).length,g:1,go:"yard"},{t:"Open bay 5",f:n=>n.r[4].l?1:0,g:1},{t:"Get Chilled to level 25",f:n=>n.r[3].l,g:25},{t:"Hire Shaz",f:n=>n.r[4].d,g:1,go:"team"},{t:"Build a proper depot",f:n=>n.tier,g:2,go:"yard"},{t:"Get 10 answers right",f:n=>n.n.right,g:10},{t:"Open bay 6",f:n=>n.r[5].l?1:0,g:1},{t:"Hire Imran",f:n=>n.r[5].d,g:1,go:"team"},{t:"Get every lorry to level 25",f:n=>n.r.filter(t=>t.l>=25).length,g:6},{t:"Sell up and start a bigger yard",f:n=>0,g:1,go:"yard"}],ee=[{k:"kyle",n:"Kyle",sp:5,ca:1,lic:"C",p:"Quick, but DVSA stop him a lot"},{k:"ron",n:"Ron",sp:1,ca:5,lic:"CE",p:"Slow and spotless"},{k:"dean",n:"Dean",sp:3,ca:4,lic:"CE",p:"Reports every fault"},{k:"gary",n:"Gary",sp:4,ca:2,lic:"CE",p:"Customers love him: double trust",tr:2},{k:"shaz",n:"Shaz",sp:4,ca:4,lic:"CE",p:"Quick and tidy"},{k:"imran",n:"Imran",sp:3,ca:5,lic:"CE",adr:1,p:"Never late, whatever happens",ot:1},{k:"bev",n:"Bev",sp:3,ca:3,lic:"CE",p:"Gets 20% more for every contract",pay:1.2,need:4},{k:"marek",n:"Marek",sp:5,ca:3,lic:"CE",adr:1,p:"Overnight jobs pay half as much again",nt:1.5,need:10}],Zr=["Avonmead Foods","Kennet Builders","Brightwater Stores","Severn Steel","Ridgeway Farms","Portway Freight"],ni=[["Online orders","safe rush",[0,2],2],["Flat-pack furniture","safe",[0,2],2],["Machine parts","risky rush",[0,1],3],["Roof tiles","safe risky",[1],1],["Steel beams","risky",[1,4],3],["Scaffolding","safe risky",[1],1],["Hospital supplies","rush",[0,2,3],2],["Bottled water","safe",[2,3],0],["Fresh milk","rush",[2,3],4],["Frozen chips","safe risky",[3],0],["Christmas turkeys","rush risky",[2,3],4],["Festival staging","rush risky",[0,1,4],5],["Shipping containers","safe risky",[4],5],["Paper reels","safe",[2,4],5],["Heating oil","risky rush",[5],4],["Aviation fuel","risky",[5],5],["Vegetables","safe rush",[0,1,2,3],4],["Paving slabs","safe rush",[0,1],1]],ah=["Glasgow","Leeds","Hull","Norwich","Dover","Plymouth","Holyhead","Carlisle","Derby","Preston","Lincoln","Cardiff"],lh={Glasgow:380,Leeds:210,Hull:220,Norwich:220,Dover:180,Plymouth:140,Holyhead:230,Carlisle:290,Derby:130,Preston:200,Lincoln:180,Cardiff:60},bf=[3,14,15,24,26,28],Pn={safe:{n:"Safe",d:"Steady money, double trust, and more work sooner.",D:90,secs:90,gap:40,st:[[.5,.2]]},risky:{n:"Risky",d:"Heavy load on a busy road. DVSA will be interested.",D:135,secs:228,gap:110,st:[[.3,.8],[.65,.7]]},rush:{n:"Rush",d:"Late means less than half the money.",D:95,lim:98,secs:132,gap:75,st:[[.5,.5]]}};var ce=28*Math.PI/180,rs=44*Math.PI/180,Sf=5.5,Nt=Sf/Math.cos(ce),Ys=new P(Math.sin(ce),0,Math.cos(ce)),hh=new P(Math.cos(ce),0,-Math.sin(ce)),wf=2.9,dh=(n,t,e)=>{let i=e>0?Math.PI/2-ce:Math.PI/2+ce,s=n-t*Math.tan(i/2);return{A0:s,A1:s+t*i,R:t,sg:e,x:s+t*Math.sin(i),z:e*(t-t*Math.cos(i)),dx:e*Ys.x,dz:e*Ys.z}},Kr=dh(12.2,4.4,1),uh=dh(12.2,3.7,-1),Jr=dh(12.2+wf/Math.cos(ce),4.4,1),_e=Kr.x*hh.x+Kr.z*hh.z+wf/2,ch=n=>n<3?uh:Kr,ii=n=>new P().addScaledVector(Ys,-n*Nt),Xt=(n,t,e=0)=>new P().addScaledVector(hh,n).addScaledVector(Ys,t).setY(e);function hl(n,t,e,i){if(n>=i.A1||t){let s=n-i.A1;e.x=i.x+i.dx*s,e.z=i.z+i.dz*s}else if(n<=i.A0)e.x=n,e.z=0;else{let s=(n-i.A0)/i.R;e.x=i.A0+i.R*Math.sin(s),e.z=i.sg*(i.R-i.R*Math.cos(s))}return e}var Nx={day:{sun:"#ffedcc",si:2.7,sky:"#bcd9ff",gr:"#8fa56f",hi:.7,pos:[-14,26,16],grass:"#74ad3c",g2:"#67a034",bg:"#74ad3c",tr:["#4f9a3d","#5fab46","#458a3a"],exp:.92},eve:{sun:"#ffb35c",si:3.1,sky:"#c9b2c4",gr:"#a07a48",hi:.6,pos:[-24,15,12],grass:"#a3a64b",g2:"#959a42",bg:"#a3a64b",tr:["#c9822f","#b5662c","#8f9a3c"],exp:1},night:{sun:"#9db8ff",si:1.25,sky:"#6f8ad0",gr:"#2c3a55",hi:.95,pos:[-12,26,8],grass:"#2f5a55",g2:"#2a524e",bg:"#2f5a55",tr:["#24504a","#2c5d52","#1f4640"],exp:1.05,lit:1}},Mf=[{y:"#9c7548",y2:"#85613a",road:"#8a673f",line:null},{y:"#a3a8a9",y2:"#959a9c",road:"#646b73",line:"#ffffff"},{y:"#4d545e",y2:"#59616b",road:"#3a414b",line:"#ffd21f"}],ul=class{constructor(t){this.r=new sl({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.pr=Math.min(2,window.devicePixelRatio||1),this.r.setPixelRatio(this.pr),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=oa,this.r.toneMapping=ma,this.s=new qi;let e=new Xs(this.r);this.s.environment=e.fromScene(new ol,.04).texture,this.s.environmentIntensity=.28,this.cam=new Fe(16,1,10,400),this.hemi=new Nr("#fff","#888",1),this.sun=new Or("#fff",3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,this.s.add(this.hemi,this.sun,this.sun.target),this.world=new We,this.s.add(this.world),this.v=[],this.bays=[],this.sched=[],this.T=0,this.view={n:2,pan:0,w:0,cv:null},this.pads={t:110,b:150},this.poofs=[],this.ray=new Br,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches;let i=new bi(.5,1);this.poofM=new _i(i,new nn({color:"#fff",roughness:1,transparent:!0,opacity:.9}),70),this.poofM.count=0,this.poofM.frustumCulled=!1,this.s.add(this.poofM),this.air=new _i(new bi(.5,0),new Fn({color:"#fff"}),260),this.air.count=0,this.air.frustumCulled=!1,this.s.add(this.air),this.airP=Array.from({length:260},()=>[Math.random(),Math.random(),Math.random(),.6+Math.random()*.8,Math.random()*6.28]),this.props={},this.wx="",this.smk=0}site(t){this.sk=t;let e=Nx[t],i=this.S=this.wx==="snow"?{...e,...t==="night"?{grass:"#8fa3c4",g2:"#8297b8",bg:"#8fa3c4",tr:["#9fb2cf","#7d93b5","#6f87a8"],exp:1}:{grass:"#e6edf3",g2:"#dbe5ee",bg:"#e6edf3",tr:["#dfe9ee","#c3d6d8","#a9c4bf"],sun:"#fff3e4",si:2.1,exp:.86},snow:1}:e;this.s.background=new Ot(i.bg),this.sun.color.set(i.sun),this.sun.intensity=i.si,this.hemi.color.set(i.sky),this.hemi.groundColor.set(i.gr),this.hemi.intensity=i.hi,this.r.toneMappingExposure=i.exp}clear(t){t.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map&&e.material.dispose())}),t.removeFromParent()}build(t){this.stat&&this.clear(this.stat);let e=this.stat=new We;this.world.add(e);let i=this.S,s=t.tier,r=i.snow?{y:s?"#cfd7de":"#ded9d2",y2:s?"#c3ccd4":"#c4b7a6",road:s?"#98a2ac":"#a8998a",line:Mf[s].line&&"#f4f7fa"}:Mf[s],o=new Ue,a=(m,y,g,p,w,T,b)=>{let C=Xt((m+y)/2,(g+p)/2);o.box(C.x,w-.1,C.z,y-m,.2,p-g,T,{ry:ce,r:0,flat:1,m:b})},l=-6.75*Nt,c=2.6*Nt;o.box(0,-.35,0,190,.4,190,i.grass,{r:0,flat:1});let h=7,u=()=>(h=h*16807%2147483647)/2147483647;for(let m=0;m<26;m++){let y=Xt(-46+u()*100,-62+u()*90);o.cyl(y.x,-.145,y.z,2+u()*5,.02,i.g2,{n:14,flat:1})}if(a(-6.3,_e+3.3,l-20,c+16,-.01,r.y),a(_e-2.95,_e+2.95,l-40,c+40,.02,r.road),s===0){for(let m=0;m<34;m++){let y=Xt(-1+u()*15,l+u()*(c-l));o.cyl(y.x,0,y.z,.5+u()*1.5,.03,r.y2,{n:12,flat:1})}for(let[m,y,g]of[[6.4,1.2,1.1],[7.4,-.62,.8],[5.2,-1.62,.9],[7,-2.4,1],[5.8,-3.5,1],[7.6,-4.6,.8]]){let p=Xt(m,y*Nt);o.add(new jn(g,g,.03,24).scale(1.5,1,.8),p.x,.03,p.z,"#7d98a8",{m:"g",flat:1,ry:ce})}for(let m of[-2.2,-.7,.7,2.2])for(let y=0;y<30;y++){let g=Xt(_e+m+u()*.2,l-10+y*2.4);o.box(g.x,.035,g.z,.42,.02,1.9,"#836443",{ry:ce,r:0,flat:1})}}else{for(let m of[-3,3])a(_e+m-.09,_e+m+.09,l-40,c+40,.05,"#e9ecee");for(let m=0;m<34;m++)a(_e-.08,_e+.08,l-30+m*3.4,l-30+m*3.4+1.5,.035,"#ffffff");for(let m=0;m<7;m++){let y=ii(m-.5);m<7&&o.box(y.x+4.7,.02,y.z,7.8,.03,.13,r.line,{r:0,flat:1})}for(let m=0;m<6;m++){let y=ii(m),g=kn(String(m+1),{c:r.line,h:1.25});g.rotation.order="YXZ",g.rotation.y=ce,g.rotation.x=-Math.PI/2;let p=Xt(_e-3.85,-m*Nt+1.9);g.position.set(p.x,.05,p.z),e.add(g)}}for(let m=0;m<40;m++){let y=l-14+m*2.1,g=Xt(_e+3.7,y),p=s===0?1:1.7;if(o.box(g.x,p/2,g.z,.12,p,.12,s===0?"#8a6a48":"#8d969f",{ry:ce,r:0}),s===0)for(let w of[.45,.85]){let T=Xt(_e+3.7,y+1.05);o.box(T.x,w,T.z,.07,.14,2.1,"#a07d55",{ry:ce,r:0})}else for(let w of[.35,.8,1.25,1.65]){let T=Xt(_e+3.7,y+1.05);o.box(T.x,w,T.z,.04,.05,2.1,"#aab2ba",{ry:ce,r:0})}}if(s===2)for(let m=0;m<26;m++){let y=Xt(_e+4.6,l-6+m*2.6);o.box(y.x,.4,y.z,1,.9,2.2,i.tr[1],{ry:ce,r:.3,s:3})}let d=[];for(let m=0;m<150&&d.length<78;m++){let y=u()<.55,g=y?_e+6.8+u()*34:-11-u()*34,p=-66+u()*96;if(d.every(w=>Math.hypot(w[0]-g,w[1]-p)>3)){d.push([g,p]);let w=Xt(g,p),T=2.6+u()*2.6,b=gf(T,i.tr[m%3]);for(let C in b.p)for(let A of b.p[C])A.translate(w.x,-.15,w.z),o.p[C].push(A)}}if([[24,-8],[31,-22],[-24,-20],[-30,2],[27,8]].forEach(([m,y],g)=>{let p=Xt(m,y),w=["#f1e6d2","#d9b49a","#e6e0d6"][g%3];o.box(p.x,1.4,p.z,4,2.8,3.4,w,{r:.05}),o.add(new jn(.1,2.9,1.8,4),p.x,3.6,p.z,"#a8543c",{ry:Math.PI/4}),o.box(p.x+.6,1.6,p.z+1.72,.8,.8,.05,i.lit?"#ffe9a8":"#6d8296",{r:0,m:i.lit?"e":"g",flat:i.lit})}),this.office(o,e,s),this.shop(o,e,s,t.mick),i.lit||s===2)for(let[m,y]of[[_e+3.7,.6],[_e+3.7,-1.9],[_e+3.7,-4.4]]){let g=Xt(m,y*Nt);o.cyl(g.x,3,g.z,.09,6,"#5d6670",{n:8});let p=Xt(m-.7,y*Nt);if(o.box(p.x,6,p.z,1.7,.16,.4,"#5d6670",{ry:ce,r:.04}),o.box(p.x,5.9,p.z,1.2,.06,.32,"#fff3c4",{ry:ce,r:0,m:i.lit?"e":"m",flat:1}),i.lit){let w=new Ji("#ffd99a",60,16,1.8),T=Xt(m-1.6,y*Nt);w.position.set(T.x,5,T.z),e.add(w)}}this.kit(o,e,t.kit||{},s);let f=o.build();f.children.forEach(m=>{m.receiveShadow=!0}),e.add(f)}kit(t,e,i,s){let r=(o,a)=>{let l=Xt(o,a*Nt);return[l.x,l.z]};if(i.grit){let[o,a]=r(_e-4.3,-5.55);t.box(o,.5,a,1.7,.9,1.1,"#ffcc00",{ry:ce,r:.12}),t.box(o,1.02,a,1.8,.2,1.2,"#e0a800",{ry:ce,r:.08});let l=kn("GRIT",{c:"#0d1b38",h:.5});l.rotation.y=ce;let c=Xt(_e-4.3,-5.55*Nt+.57);l.position.set(c.x,.52,c.z),e.add(l)}if(i.spill){let[o,a]=r(5.6,1.95);t.box(o,.62,a,.85,1.15,.8,"#ffcc00",{ry:ce,r:.1}),t.box(o,1.24,a,.92,.14,.88,"#2b3038",{ry:ce,r:.05});let l=kn("SPILL KIT",{c:"#0d1b38",h:.2});l.rotation.y=ce;let c=Xt(5.6,1.95*Nt+.42);l.position.set(c.x,.8,c.z),e.add(l)}if(i.fence)for(let o of[1.9,-.9,-3.4,-6]){let[a,l]=r(_e+3.7,o);t.cyl(a,2.6,l,.09,5.2,"#5d6670",{n:8}),t.box(a-.35,5.1,l,.75,.24,.26,"#f4f6f8",{r:.05}),t.box(a-.78,5.1,l,.12,.2,.2,"#16202e",{m:"g",r:.03}),t.box(a,5.45,l,.5,.14,.4,"#fff3c4",{m:"e",r:.03,flat:1})}if(i.height){let[o,a]=r(_e-3.4,1.75);for(let h of[-1.5,1.5]){let u=Xt(_e-3.4+h,1.75*Nt);t.cyl(u.x,2.2,u.z,.08,4.4,"#5d6670",{n:8})}t.box(o,4.4,a,3.3,.34,.12,"#ffcc00",{ry:ce,r:.03});let l=kn("CHECK YOUR HEIGHT",{c:"#0d1b38",h:.27});l.rotation.y=ce;let c=Xt(_e-3.4,1.75*Nt+.08);l.position.set(c.x,4.4,c.z),e.add(l)}}weather(t,e){if(t===this.wx)return;let i=t==="snow"!=(this.wx==="snow");if(this.wx=t,!!i){this.site(this.sk),this.build(e);for(let s=0;s<6;s++)this.bay(s,e);this.people(e)}}mark(t,e){let i=this.v[t];if(!i||i.mk===e||(i.mk=e,i.fx&&(this.clear(i.fx),i.fl&&this.clear(i.fl),i.fx=i.fl=null),!e||e==="wind"||e==="sick"||e==="inq"))return;let s=new Ue,r=de[t].k;if(e==="bridge"){let l={flat:[4.4,2.5,1.2],box:[4,3.35,2.34],fridge:[6.3,3.68,2.34],cont:[6.3,3.66,2.3]}[r]||[2.6,3,2.3],[c,h,u]=l,d=r==="cont"?"#1e9bd7":r==="flat"?"#ffcc00":"#f4f6f8";if(r==="flat")s.box(c-1.2,h+.45,.5,2.4,.24,.26,d,{m:"g",rz:.7,ry:.5}),s.box(c-2.6,1.98,-.3,1.3,.22,.24,d,{m:"g",ry:1});else{s.box(c,h+.03,0,1.9,.12,u*.92,"#1b2027",{r:.02});for(let[f,m,y,g,p]of[[-.95,-.62,.2,.9,1],[-.8,.1,-.15,1.15,1.15],[-1,.75,-.3,.75,.95],[.75,-.4,.3,-.5,.8],[.6,.6,-.2,-.8,.7]])s.box(c+f,h+.38,m,p,.07,.62,d,{rx:y,rz:g,r:.01});for(let f=0;f<5;f++)s.box(c-.6+f*.32,h+.12,-.7+f*37%5*.34,.5,.05,.12,"#8d969f",{ry:f,rz:.4,r:0})}}if(e==="theft"&&(r==="flat"?0:1)){let h=i.len>8?3:2.2;for(let u of[-1,1])s.box(h,2.1,u*(2.36/2+.03),1.5,1.7,.03,"#15191f",{r:0}),s.box(h+.86,1.75,u*(2.36/2+.18),.5,1.4,.05,"#d5dbe0",{ry:.5*u,r:.01}),s.box(h-.3,1.5,u*(2.36/2-.02),.7,.5,.12,"#c99a62",{r:.02})}i.fx=s.build(),i.body.add(i.fx);let o=new Ue,a=i.len>8?7.4:i.len;for(let l of[-1,1])o.box(-.1,1.15,l*.95,.14,.26,.34,"#ff9d1c",{m:"e",r:.03,flat:1});i.fl=o.build(),i.body.add(i.fl),i.fx.traverse(l=>l.userData.v=t),i.fl.traverse(l=>l.userData.v=t)}prop(t,e,i=0){let s=this.props;if(!!s[t]==!!e)return;if(!e){this.clear(s[t]),delete s[t];return}let r=new We;if(t==="spill"){let o=Xt(8.6,-1.05*Nt);for(let[a,l,c,h]of[[0,0,1.5,"#262b36"],[1.3,.7,.95,"#2f3547"],[-1.25,.55,1,"#2a2f3c"],[.4,-1.2,.8,"#33334d"],[2.3,1.5,.5,"#262b36"]]){let u=new ae(new Pr(c,28),new nn({color:h,roughness:.12,metalness:.35,polygonOffset:!0,polygonOffsetFactor:-3}));u.rotation.x=-Math.PI/2,u.position.set(o.x+a,.075+c*.004,o.z+l),u.receiveShadow=!0,r.add(u)}for(let[a,l]of[[-2.1,1.5],[2.9,-.5],[.2,2.1]]){let c=new Ue;c.cyl(0,.4,0,.24,.75,"#ff7a1a",{r2:.05,n:12}),c.box(0,.05,0,.55,.08,.55,"#ff7a1a",{r:.02}),c.cyl(0,.48,0,.16,.14,"#fff",{r2:.12,n:12});let h=c.build();h.position.set(o.x+a,0,o.z+l),r.add(h)}}if(t==="boxes"){let o=ii(i);[[2.7,2.5,.4],[4.3,3.4,1.1],[5.7,2.2,.1],[7,3.3,.7],[8.3,2.1,.2],[8.8,3.7,.9]].forEach(([a,l,c],h)=>{let u=xf();u.position.set(o.x+a,0,o.z+l),u.rotation.y=c,u.userData.b=h,r.add(u)})}if(t==="police"||t==="dvsa"){let o=yf(t),a=Xt(_e-4.4,.62*Nt);o.position.copy(a),o.rotation.y=ce+Math.PI/2,r.add(o),r.userData.fl=o.userData.fl,this.poof(a.clone(),8,"#ffffff",.9)}this.world.add(r),s[t]=r}goto(t){this.c0!==void 0&&(this.view.pan=-t*Nt+1.2-this.c0)}boxNear(t,e){let i=this.props.boxes;if(!i)return-1;let s=-1,r=46;return i.children.forEach((o,a)=>{if(!o.visible)return;let[l,c]=this.scr(o.position.x,.5,o.position.z),h=Math.hypot(l-t,c-e);h<r&&(r=h,s=a)}),s}boxHit(t){let e=this.props.boxes&&this.props.boxes.children[t];return!e||!e.visible?null:(e.visible=!1,this.poof(e.position.clone(),6,"#f3e3c4",.8),this.scr(e.position.x,1,e.position.z))}boxSkip(t){let e=this.props.boxes;e&&e.children.forEach((i,s)=>{s<t&&(i.visible=!1)})}drift(t){let e=this.wx,i=this.air;if(!e||this.calm){i.count=0;return}let s=e==="snow",r=s?260:70,o=this.view.w||24,a=Xt(6,this.view.cv||0),l=new te,c=new en,h=new Xe,u=o*1.5;i.count=r;let d=new Ot;for(let f=0;f<r;f++){let m=this.airP[f];s?(m[1]-=t*.16*m[3],m[0]+=t*.018):(m[0]+=t*.62*m[3],m[1]-=t*.05,m[4]+=t*7),m[0]-=Math.floor(m[0]),m[1]-=Math.floor(m[1]);let y=a.x+(m[0]-.5)*u+Math.sin(this.T*1.3+m[4])*.3,g=m[1]*(s?13:7)+.2,p=a.z+(m[2]-.5)*u*1.5,w=s?.16+.13*m[3]:.2;h.set(m[4],m[4]*.7,0),c.setFromEuler(h),l.compose(new P(y,g,p),c,s?new P(w,w,w):new P(w*2,w*.35,w*1.2)),i.setMatrixAt(f,l),i.setColorAt(f,d.set(s?"#ffffff":["#d8892f","#8a9a3c","#c4602e"][f%3]))}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}office(t,e,i){let s=Xt(1.6,-6.7*Nt),r=s.x,o=s.z,a=this.S.lit,l=a?"#ffe9a8":"#7fb4d8",c=a?"e":"g";if(i===0){t.box(r,1.45,o,6.4,2.5,3,"#d8d2c2",{r:.08}),t.box(r,2.78,o,6.7,.2,3.3,"#8b8f8c",{r:.04});for(let d of[-1.9,.2])t.box(r+d,1.75,o+1.52,1.3,.9,.06,l,{m:c,r:.02,flat:a});t.box(r+2.2,1.3,o+1.52,.95,1.9,.07,"#4f6f8f",{r:.03}),t.box(r+2.2,.2,o+2,1.4,.35,.9,"#8a6a48",{r:.02});for(let d of[-2.8,2.8])t.box(r+d,.15,o,.4,.4,2.8,"#8d8d88",{r:.02})}else if(i===1){t.box(r,2.6,o,8,5.2,4,"#b5654a",{r:.06}),t.box(r,5.3,o,8.4,.35,4.4,"#e8e4da",{r:.05});for(let d of[1.6,3.9])for(let f of[-2.8,-.95,.95,2.8])d<2&&f===.95||(t.box(r+f,d,o+2.02,1.2,1.15,.06,l,{m:c,r:.02,flat:a}),t.box(r+f,d-.68,o+2.06,1.4,.14,.16,"#e8e4da",{r:.02}));t.box(r+.95,1.15,o+2.02,1.2,2.2,.08,"#1f3a5f",{r:.03}),t.box(r+.95,2.45,o+2.5,1.9,.14,1.1,"#ffcc00",{r:.03})}else{t.box(r,3.4,o,9,6.8,4.4,"#27466e",{m:"g",r:.08});for(let d=0;d<3;d++)for(let f=0;f<6;f++)t.box(r-3.6+f*1.44,1.35+d*2.15,o+2.22,1.28,1.8,.08,a&&(f*3+d)%4?"#ffe9a8":"#9fd0ee",{m:a&&(f*3+d)%4?"e":"g",r:.03,flat:a});t.box(r,6.95,o,9.4,.34,4.8,"#f4f6f8",{r:.06}),t.box(r,0+2.45,o+2.9,3.4,.18,1.5,"#ffcc00",{r:.04});for(let d=0;d<3;d++)t.box(r-2.8+d*2.8,7.3,o,2.2,.1,2.6,"#1c3557",{rx:.25,m:"g",r:.02})}let h=[3.3,6,7.9][i],u=kn(this.siteName||"MARLPIT",{c:"#0d1b38",bg:"#ffcc00",h:[.95,1.15,1.35][i],pad:.7});u.position.set(r-(i?0:.7),h+.1,o+(i?2.1:1.3)),e.add(u),t.box(r-(i?0:.7),h-.5,o+(i?2:1.2),.1,.8,.08,"#5d6670",{r:0})}shop(t,e,i,s){let r=Xt(2.2,1.42*Nt),o=r.x,a=r.z,l=["#8f7358","#8fa3b3","#f2f4f6"][i];if(t.box(o-1.6,1.9,a,5.4,3.8,4.2,l,{r:.05}),t.box(o-1.6,3.9,a,5.8,.26,4.6,["#6f4b38","#5b7186","#1d3a63"][i],{r:.05}),t.box(o+1.12,1.5,a,.08,2.8,2.9,"#2c323a",{r:.02}),t.box(o+1.15,3.05,a,.12,.3,3.1,"#ffcc00",{r:.02}),i)for(let h=0;h<8;h++)t.box(o-4+h*.68,1.9,a+2.12,.06,3.5,.04,i===1?"#7e93a4":"#dfe4e9",{r:0});for(let[h,u]of[[2,1.75],[2.35,1.75],[2,-1.7]])t.cyl(o+h-.2,.35,a+u,.3,.7,["#d14b3a","#2f7dd1","#d14b3a"][h>2.2?1:0],{n:14});for(let h=0;h<3;h++)t.cyl(o+1.9,.16+h*.3,a+2.7,.46,.28,"#1f2227",{n:16});let c=kn("WORKSHOP",{c:"#fff",h:.62});c.position.set(o-1.6,2.9,a+2.14),e.add(c)}shed(t,e){let i=e.tier,s=new We,r=new Ue,o=this.S.lit,a=Sf-.06;if(!e.r[t].l){let l=i>0?"#aeb3b6":"#937250";r.box(-2.4,.06,0,4.6,.12,a-.4,l,{r:.02});for(let[c,h]of[[-.2,-2],[-.2,2],[-4.4,2],[-4.4,-2]])r.cyl(c,.42,h,.2,.75,"#ff7a1a",{r2:.05,n:12}),r.box(c,.1,h,.5,.08,.5,"#ff7a1a",{r:.02}),r.cyl(c,.5,h,.135,.14,"#fff",{r2:.1,n:12});return r.box(-2.4,.42,-.5,1.1,.7,1.1,"#c99a62",{r:.03}),r.box(-3.2,.32,.7,1.3,.5,.9,"#d8743f",{r:.03}),s.add(r.build()),s}if(this.S.snow){let l=[3.62,4.22,4.9][i];r.box(-2.65,l,0,i?4.7:5,.24,a-.3,"#f7fafc",{r:.1,rz:i?0:.05})}if(i===0){let l=t%2?"#a8674a":"#9a7a5c";r.box(-2.6,1.65,0,4.9,3.3,a,l,{r:.03});for(let c=0;c<9;c++)r.box(-.13,1.65,-2.4+c*.6,.07,3.2,.08,"#7d5a44",{r:0});r.box(-2.6,3.45,0,5.4,.2,a+.1,"#7b4a35",{rz:.05,r:.03});for(let c=0;c<8;c++)r.box(-4.9+c*.68,3.58-0+(c-3.5)*.034,0,.1,.08,a,"#925b42",{r:0});r.box(-.08,1.55,0,.14,2.7,3,"#5b4636",{r:.03});for(let c=0;c<5;c++)r.box(0,.5+c*.5,0,.05,.4,2.8,c%2?"#8d6f55":"#9d7d60",{r:.01});r.box(-1.2,3.7,1.4,1.3,.06,1.2,"#8d9aa3",{rz:.05,r:.01})}else{let l=i===1?"#8fb0cc":"#f3f5f7",c=i===1?"#4f6f8d":"#16305a",h=i===1?3.9:4.5;r.box(-2.7,h/2,0,5.1,h,a,l,{r:.03});for(let u=0;u<8;u++)r.box(-.13,h/2,-2.45+u*.7,.05,h-.1,.06,i===1?"#7d9fbd":"#e2e7ec",{r:0});if(r.box(-2.7,h+.1,0,5.3,.3,a+.02,c,{r:.04}),r.box(-2.7,h+.28,0,4.8,.06,a-.5,i===1?"#a9b9c6":"#c9d1d9",{r:0}),i===2){r.box(-.1,h-.75,0,.12,.26,a,"#ffcc00",{r:0});for(let u of[-1.3,1.3]){r.box(-3.2,h+.5,u,2.6,.08,1.9,"#1c3557",{rz:.16,m:"g",r:.02});for(let d=-1;d<2;d++)r.box(-3.2+d*.8,h+.555+d*.13,u,.04,.02,1.9,"#8fb0d6",{rz:.16,r:0})}}else r.box(-3,h+.55,.9,1.2,.6,1.2,"#c9d2d9",{r:.06});r.box(-.06,1.65,0,.14,3,3.1,"#2a313b",{r:.04});for(let u=0;u<7;u++)r.box(0,.5+u*.4,0,.05,.32,2.8,i===1?"#dfe5ea":"#ffcc00",{r:.01,m:"g"});for(let u of[-1.75,1.75])r.box(.02,.55,u,.2,.8,.3,"#1b1f26",{r:.05});for(let u of[-1.75,1.75])r.box(0,3,u,.12,.24,.3,"#3ddc84",{m:"e",r:.04,flat:1})}return s.add(r.build()),s}bay(t,e){this.bays[t]&&this.clear(this.bays[t]);let i=this.shed(t,e);i.position.copy(ii(t)),this.world.add(i),this.bays[t]=i}veh(t,e){let i=this.v[t];i&&this.clear(i.g);let s=pf(de[t].k,e),r=new We;if(r.add(s.body),s.tract&&r.add(s.tract),this.world.add(r),this.S.lit){let o=this.beam();(s.tract||s.body).add(o),o.position.set(s.tract?2.35:s.len,.85,0)}this.v[t]={...s,g:r,i:t,hop:0,lag:i?i.lag:0,next:i?i.next:null},r.traverse(o=>o.userData.v=t),this.pose(t,.15,0),i&&i.mk&&this.mark(t,i.mk)}beam(){let t=new We;for(let e of[-1,1]){let i=new ae(new Dr(1.1,5,16,1,!0),new Fn({color:"#fff0b8",transparent:!0,opacity:.16,depthWrite:!1,blending:kr,side:gn}));i.rotation.z=Math.PI/2,i.position.set(2.5,-.1,e*.84),t.add(i)}return t}drop(t){this.v[t]&&(this.clear(this.v[t].g),this.v[t]=null)}pose(t,e,i,s){let r=this.v[t],o=s?Jr:ch(t),a=ii(t),l={},c={};hl(e+r.r,i,l,o),hl(e+(r.tract?r.king:r.f),i,c,o);let h=Math.atan2(c.z-l.z,c.x-l.x);if(r.body.rotation.y=-h,r.body.position.set(a.x+l.x-Math.cos(h)*r.r,0,a.z+l.z-Math.sin(h)*r.r),r.tract){let u=hl(e+r.f,i,{},o),d=Math.atan2(u.z-c.z,u.x-c.x);r.tract.rotation.y=-d,r.tract.position.set(a.x+c.x,0,a.z+c.z)}r.ax=a.x+(l.x+c.x)/2,r.az=a.z+(l.z+c.z)/2,r.sx=e}trip(t,e,i){let s=this.v[t];if(i===0&&this.sched[t]&&!s.home&&s.lag>0){s.next=[e,this.T];return}s.next=null,i>0&&(s.lag=0);let r=Math.max(this.view.n,t+1),o=this.v[t],a=ch(t),l=a.A1-(t<3?t*Nt+20:(r-t)*Nt+15),c=Jr.A1+t*Nt+18,h=a.A1-o.r+.5,u=o.tract?2.1:1.5,d=i>0?0:.65,f=d+u+.25+.9,m=15,y=e-f-.15;(c+h-l)/m>y&&(m=Math.min(46,(c+h-l)/y));let p={t0:this.T-i,Tt:e,ld:d,ta:.9,v:m,end:c,top:l,stop:h,rv:u,d:0,b:0};p.to=p.ta/2+c/m,p.ti=(h-l)/m+.45;let w=Math.max(0,e-(d+p.to+p.ti+.25+u));this.sched[t]=p,o.lag=0;let T=(b,C,A)=>{for(let I=C;I<A;I+=.17){let L=this.at(t,I);if(L)for(let S=0;S<6;S++){if(S===t||!this.v[S])continue;let M=this.at(S,I);if(M&&(L.r||M.r)&&this.close(L,M))return!1}}return!0};if(i===0){for(let b=0;b<16&&b*.3<=w*.6&&(p.d=b*.3,!T(0,p.t0+d+p.d,p.t0+d+p.d+p.to));b++);for(let b=0;b<30&&b*.3<=w-p.d;b++){p.b=b*.3;let C=p.t0+e-p.b;if(T(1,C-p.ti-p.rv-.25,C))break}}}st(t,e){let i=this.sched[t];if(!i)return{s:.15,r:0};let s=e-i.t0;if(s>=i.Tt)return{s:.15,r:0};let r=s-i.ld-i.d;if(r<0)return{s:.15,r:0,l:1};if(r<i.to)return{s:.15+(r<i.ta?.5*i.v/i.ta*r*r:i.v*(r-i.ta/2)),r:0,m:1,o:1};let o=i.Tt-i.b-s;if(o<=0)return{s:.15,r:0};if(o<=i.rv){let l=1-o/i.rv,c=l*l*(3-2*l);return{s:i.stop+(.15-i.stop)*c,r:0,m:-1}}let a=o-i.rv-.25;return a<=0?{s:i.stop,r:1}:a<i.ti?{s:i.stop-(a<.9?.5*i.v/.9*a*a:i.v*(a-.45)),r:1,m:1}:{s:0,off:1}}at(t,e){let i=this.st(t,e-(this.v[t].lag||0));if(i.off)return null;let s=this.v[t],r=ii(t),o=[];for(let a=0;a<4;a++){let l=hl(i.s+s.r-1+(s.f-s.r+1.4)*a/3,i.r,{},i.o?Jr:ch(t));o.push([r.x+l.x,r.z+l.z])}return{P:o,r:i.s>1||i.r}}close(t,e,i=2.75){if(Math.hypot(t.P[1][0]-e.P[1][0],t.P[1][1]-e.P[1][1])>14)return!1;for(let s of t.P)for(let r of e.P)if(Math.hypot(s[0]-r[0],s[1]-r[1])<i)return!0;return!1}people(t){this.ppl&&this.ppl.forEach(r=>this.clear(r.g)),this.ppl=[];let e=(r,o,a,l)=>{this.world.add(r),this.ppl.push({g:r,path:o,sp:a,off:l})},i=cl("#ffcc00","#ffffff"),s=cl("#ff7a1a","#ffcc00");e(i,[Xt(8.2,-6.15*Nt),Xt(1.5,-6*Nt),Xt(4,-5.85*Nt)],1.1,0),t.mick&&e(s,[Xt(5.6,1.25*Nt),Xt(6.6,1.75*Nt),Xt(4.7,1.7*Nt)],.9,0),t.tier>0&&e(mf(),[Xt(5.9,.92*Nt),Xt(8.6,.86*Nt),Xt(8.6,1.5*Nt),Xt(6.3,1.35*Nt)],2.4,0),t.tier>1&&e(cl("#ffcc00","#2f7dd1"),[Xt(9.8,-6.2*Nt),Xt(9.9,-5.7*Nt)],.8,1)}walk(t){for(let e of this.ppl||[]){let i=0,s=e.path.length,r=e.path.map((d,f)=>d.distanceTo(e.path[(f+1)%s]));i=r.reduce((d,f)=>d+f,0),e.off=(e.off+t*e.sp)%i;let o=e.off,a=0;for(;o>r[a];)o-=r[a],a++;let l=e.path[a],c=e.path[(a+1)%s];e.g.position.lerpVectors(l,c,o/r[a]),e.g.position.y=Math.abs(Math.sin(this.T*7*e.sp))*(e.sp>2?0:.06);let u=-Math.atan2(c.z-l.z,c.x-l.x)-e.g.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),e.g.rotation.y+=u*Math.min(1,t*8)}}poof(t,e=9,i="#ffffff",s=1){if(!this.calm)for(let r=0;r<e&&this.poofs.length<70;r++){let o=Math.random()*6.28;this.poofs.push({p:t.clone().add(new P((Math.random()-.5)*3,.3,(Math.random()-.5)*2)),v:new P(Math.cos(o)*2.2,1.4+Math.random()*1.4,Math.sin(o)*2.2),t:0,l:.55+Math.random()*.4,s:(.6+Math.random()*.7)*s,c:new Ot(i)})}}now(t){return this.T-(this.v[t]&&this.v[t].lag||0)}give(t,e){let i=this.v[t],s=this.sched[t];if(!s){i.lag=0;return}let r=this.now(t)-s.t0;i.lag=i.lag||0;let o=this.st(t,this.now(t)),a=i.lag>0?Math.min(i.lag,e*1.4):0,l=0;if(!o.off&&i.lag<3.2){let c=o.m===1&&o.o&&o.s<2.2,h=o.r&&o.m===1,u=o.o&&!c;if(c||h||u){let d=this.at(t,this.T+e+a+.12);if(d)for(let f=0;f<6&&!l;f++){if(f===t||!this.v[f]||!this.sched[f])continue;let m=this.st(f,this.now(f));if(m.off||m.s<1&&!m.r&&!m.m)continue;let y=this.at(f,this.T);if(y&&this.close(d,y,2.7)){if(h&&m.r&&m.m===1&&f>t&&t<3==f<3&&Math.abs(m.s-o.s)<.1)continue;u?m.o&&m.s-Jr.A1-f*Nt>o.s-Jr.A1-t*Nt&&(l=1):h&&m.r&&m.m===1?(t<3?m.s-uh.A1+f*Nt-(o.s-uh.A1+t*Nt):m.s-Kr.A1-f*Nt-(o.s-Kr.A1-t*Nt))>0&&(l=1):h&&m.o&&m.s<2.2||(l=1)}}}}if(l?i.lag+=e:i.lag>0&&(i.lag=Math.max(0,i.lag-a)),i.next&&this.now(t)-s.t0>=s.Tt){let[c,h]=i.next,u=this.T-h;i.next=null,i.home=!0,this.sched[t]=null,i.lag=0,this.trip(t,c,0),this.sched[t].t0=h,i.lag=u}}step(t){this.T+=t;for(let r=0;r<6;r++){let o=this.v[r];if(!o)continue;this.give(r,t);let a=this.st(r,this.now(r));o.g.visible=!a.off,o.away=!!a.off,o.home=a.s<=.2&&!a.r&&!a.off,a.off||this.pose(r,a.s,a.r,a.o);let l=0;a.l&&(l=Math.abs(Math.sin(this.T*16))*.05),o.hop>0&&(o.hop=Math.max(0,o.hop-t*2.6),l+=Math.sin(o.hop*Math.PI)*.45),o.g.position.y=l,a.m===1&&!o.was&&a.s<2&&this.poof(ii(r).add(new P(1,0,0)),4,this.dust||"#d9c3a2",.7),o.was=a.m===1&&a.s<8}let e=Math.floor(this.T*2.4)%2;for(let r of this.v)r&&r.fl&&(r.fl.visible=!!e);for(let r of["police","dvsa"]){let o=this.props[r];o&&o.userData.fl.forEach((a,l)=>a.visible=Math.floor(this.T*5)%2===l)}if(this.smk-=t,this.smk<=0){this.smk=.16;for(let r=0;r<6;r++){let o=this.v[r];if(o&&o.mk==="brk"&&o.home&&!this.calm&&this.poofs.length<60){let a=ii(r);this.poofs.push({p:new P(a.x+o.len-.2,2.2,a.z+(Math.random()-.5)),v:new P((Math.random()-.3)*.8,2.6,(Math.random()-.5)*.8),t:0,l:1.3,s:1.1+Math.random()*.7,c:new Ot(Math.random()<.5?"#d7dce1":"#aeb6be")})}}}this.drift(t),this.walk(t);let i=new te,s=new en;this.poofs=this.poofs.filter(r=>(r.t+=t)<r.l),this.poofM.count=this.poofs.length,this.poofs.forEach((r,o)=>{r.p.addScaledVector(r.v,t),r.v.multiplyScalar(Math.max(0,1-2.4*t*(r.l>1.2?.3:1)));let a=r.t/r.l,l=r.s*Math.sin(Math.min(1,a*1.15+.12)*Math.PI*.95);i.compose(r.p,s,new P(l,l,l)),this.poofM.setMatrixAt(o,i),this.poofM.setColorAt(o,r.c)}),this.poofM.instanceMatrix.needsUpdate=!0,this.poofM.instanceColor&&(this.poofM.instanceColor.needsUpdate=!0)}size(t,e){this.W=t,this.H=e,this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.look(0,1)}look(t,e){let i=this.W,s=this.H,r=i>s*.9,o=s-this.pads.t-this.pads.b,a=this.view.n,l=r?Math.max(20,(a+1.6)*Nt*Math.sin(rs)*i/o*.98):Math.max(a<3?19:21,Math.min(27,(a+.6)*Nt*Math.sin(rs)*i/o)),c=l/i,h=(this.pads.t-this.pads.b)/2,u=o*c/Math.sin(rs),d=a<3&&!r?1.1*Nt-u*.5+.55*Nt:-(a-1)/2*Nt+.35*Nt;this.c0=d;let f=-6.9*Nt+u*.36,m=1.9*Nt-u*.42;this.lim=[Math.min(f,m)-d,Math.max(f,m)-d],this.view.pan=Math.max(this.lim[0],Math.min(this.lim[1],this.view.pan));let y=d+this.view.pan,g=e?1:1-Math.exp(-t*(this.drag?30:4));this.view.w=this.view.w?this.view.w+(l-this.view.w)*g:l,this.view.cv=this.view.cv===null?y:this.view.cv+(y-this.view.cv)*g;let p=this.view.w/i,w=Xt(r?6.4:5.75,this.view.cv+h*p/Math.sin(rs)*-1),T=this.cam.fov*Math.PI/180,b=s*p/2/Math.tan(T/2);this.cam.position.set(w.x+Ys.x*Math.cos(rs)*b,Math.sin(rs)*b,w.z+Ys.z*Math.cos(rs)*b),this.cam.lookAt(w),this.cam.near=b-70,this.cam.far=b+110,this.cam.near<1&&(this.cam.near=1),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let C=Xt(6,this.view.cv),A=this.S;this.sun.target.position.copy(C),this.sun.position.set(C.x+A.pos[0]*1.4,A.pos[1]*1.4,C.z+A.pos[2]*1.4);let I=this.sun.shadow.camera,L=Math.min(46,Math.max(22,u*.62));I.right!==L&&(I.left=-L,I.right=L,I.top=L,I.bottom=-L,I.near=1,I.far=120,I.updateProjectionMatrix()),this.upp=p}scr(t,e,i){let s=new P(t,e,i).project(this.cam);return[(s.x+1)/2*this.W,(1-s.y)/2*this.H]}bayScr(t,e,i,s=0){let r=ii(t);return this.scr(r.x+e,i,r.z+s)}hit(t,e){this.ray.setFromCamera(new Gt(t/this.W*2-1,1-e/this.H*2),this.cam);let i=this.ray.intersectObjects(this.v.filter(s=>s&&s.g.visible).map(s=>s.g),!0)[0];return i?i.object.userData.v:-1}near(t,e){let i=-1,s=70;return this.v.forEach((r,o)=>{if(!r||!r.home)return;let[a,l]=this.bayScr(o,4,1.2),c=Math.hypot(a-t,(l-e)*1.4);c<s&&(s=c,i=o)}),i}draw(){this.r.render(this.s,this.cam)}lower(){this.pr>1.3?(this.pr=1.25,this.r.setPixelRatio(this.pr),this.size(this.W,this.H)):this.sun.shadow.mapSize.x>1024&&(this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map&&this.sun.shadow.map.dispose(),this.sun.shadow.map=null)}};var $h={};yp($h,{AWAYFIT:()=>Af,BOOST:()=>gh,BREAK:()=>eo,DRIVE:()=>yh,FIT:()=>fl,NIGHT:()=>ls,OCHALF:()=>Bh,OCO:()=>kh,QUIET:()=>Lf,answer:()=>Ah,away:()=>Ch,awayCap:()=>Uf,band:()=>zn,bayOf:()=>Ri,board:()=>Ph,boxPay:()=>Il,buyKit:()=>Wh,buyN:()=>gl,can:()=>mh,canOpen:()=>xl,canSell:()=>nr,card:()=>no,claim:()=>Eh,conAns:()=>Lh,conEnd:()=>Uh,conLate:()=>Tl,conOpen:()=>io,conPay:()=>Sl,conRuns:()=>so,cost:()=>Cl,costN:()=>js,crew:()=>Sh,drv:()=>_n,earn:()=>ri,est:()=>wl,fresh:()=>Ks,glob:()=>Cf,goalAt:()=>Th,goalOf:()=>tr,goalPay:()=>er,hire:()=>Mh,income:()=>Ii,inspect:()=>_h,kitCost:()=>ao,look:()=>Zs,maxN:()=>Rf,mend:()=>Xh,milest:()=>dl,money:()=>Kt,nextStep:()=>pl,nightDone:()=>Pi,nightGet:()=>Oh,nightGo:()=>Fh,nightOpen:()=>Nh,nightPay:()=>ro,offT:()=>Rl,pave:()=>wh,perSec:()=>yl,price:()=>_l,quizEnd:()=>Hh,rate:()=>Qs,rev:()=>ml,runT:()=>os,score:()=>to,sell:()=>Rh,sellMult:()=>vl,send:()=>vh,slowM:()=>jr,stage:()=>Df,swap:()=>Ih,swapOk:()=>Ml,take:()=>Dh,team:()=>bl,tick:()=>xh,trDo:()=>Gh,trName:()=>Bx,trPick:()=>Ff,trReady:()=>zh,trScene:()=>cs,trStart:()=>Vh,trWho:()=>oo,trust:()=>Js,upgrade:()=>bh});var si={cover:{n:"Breakdown cover",t:"Recovery is paid for, and a broken-down lorry is back in half the time.",c:9e3},grit:{n:"Grit store",t:"The yard is gritted before the first lorry moves, so snow doesn't slow you down.",c:25e3},height:{n:"Heights and lorry sat navs",t:"The height in every cab and routes that miss low bridges. No more bridge strikes.",c:22e4},spill:{n:"Spill kits",t:"Any leak is soaked up on the spot, before it gets near a drain.",c:12e5},fence:{n:"Fence, lights and cameras",t:"Thieves try somewhere else.",c:9e6}},Ke={brk:{n:"Breakdown",kit:"cover",bays:[0,1,2,3,4,5],v:[{w:"d",s:"{d} has broken down",q:"Temperature's in the red and there's steam pouring out of the front.",o:[["Get him recovered","g",{c:22,off:25},"Towed in and fixed. The engine's saved."],["Send Mick out to it","o",{off:75},"Mick got there in the end. It cost you time, not money."],["Top it up with water, then carry on","b",{off:150,oc:5,luck:.3},"The engine cooked itself on the A34. Now it's a proper repair.","Free, no delay"]],why:"An overheating engine needs to stop. Driving on turns a hose into a new engine."},{w:"d",s:"{d} has a brake warning",q:"I'm losing air and the brake light won't go out. I'm in a lay-by.",o:[["Stay there, help's coming","g",{c:22,off:25},"It turned out to be a split air line. Fixed, tested and back out."],["Wait there for Mick","o",{off:75},"Mick found a split air line and fixed it in the lay-by."],["Bring it home slowly, hazards on","b",{off:120,oc:14},"DVSA pulled him in on the way. Prohibition on the spot, and points on your score.","Free, back sooner"]],why:"A lorry with a brake fault doesn't move. Lose enough air and the brakes lock on by themselves."},{w:"d",s:"{d} has a blowout",q:"Tyre's gone on the motorway. I'm on the hard shoulder with my jack out.",o:[["Get behind the barrier and wait","g",{c:18,off:22},"New tyre on and nobody hurt."],["Leave it for the motorway recovery people","o",{off:70},"They towed him to the next services. Slow, but safe."],["Change it, and be quick","b",{off:110,oc:8},"A police car stopped him before a lorry hit him. That's one for your score.","Free, 10 minutes"]],why:"Nobody changes a wheel on a hard shoulder. Out of the left-hand door, behind the barrier, and wait."}]},bridge:{n:"Bridge strike",kit:"height",bays:[1,2,3,4],v:[{w:"d",s:"{d} has hit a bridge",q:"I've hit a railway bridge, boss. The roof's peeled back. What do I do first?",o:[["Ring the number on the bridge plate","g",{c:20,off:45},"The trains were stopped in time and the bridge was checked. The lorry's in for a new roof."],["Back it out and clear the road first","b",{off:130,oc:18},"Bits of roof all over the road, and nobody told the railway. That's as bad as it gets.","Clears the road"],["Ring the insurance company's helpline","b",{off:90,oc:10},"A train crossed the bridge before anyone checked it. The call to the railway comes first.","They'll sort it"]],why:"Railway first, so they can stop the trains. Then 999, then you. Don't move the lorry."},{w:"d",s:"{d} has hit a bridge",q:"It's a road bridge, not a railway one. There's no plate on it. Who do I ring?",o:[["999","g",{c:20,off:45},"The police closed the road until the bridge was checked."],["Nobody, it's only a scrape","b",{off:130,oc:18},"Someone filmed it. Not reporting it is worse than the strike.","Saves the bother"],["The council, on Monday","b",{off:90,oc:10},"It could have come down before Monday.","No rush"]],why:"No plate means ring 999. Any damaged bridge could be unsafe for whoever comes next."}]},snow:{n:"Snow",kit:"grit",all:1,v:[{w:"priya",s:"It's snowing",q:"It's settling. The yard's like glass and the first lorries are due out.",o:[["Grit the yard, then go","g",{c:18,sl:[1.25,45]},"Gritted and salted. Everyone got out in one piece."],["Send them out slowly","o",{sl:[1.55,90]},"Slow going, but nobody got hurt."],["Normal times, please","b",{sl:[1.55,90],off:90,oc:4,luck:.25},"{d} slid into the gate before he got to the road.","No delay"]],why:"Yards are where most people slip and most lorries slide. Grit first, then give everyone more time."},{w:"ron",s:"It's snowing",q:"Blizzard on the high road. They're telling lorries to stay off it.",o:[["Go round by the low road","g",{c:10,sl:[1.35,55]},"Longer way round, but they kept moving."],["Wait for the snowplough","o",{sl:[1.7,75]},"The plough came through after an hour."],["Risk the high road","b",{sl:[1.6,80],off:110,oc:4,luck:.2},"{d} got stuck on the hill until a tractor pulled him out.","Shortest way"]],why:"A stuck lorry shuts the road for everyone, gritters included."}]},wind:{n:"High winds",all:1,need:n=>n.r[2].l&&n.r[2].d,v:[{w:"shaz",s:"Gale warning",q:"Gusts of 60 on the bridge and I'm going out empty. It's shut to high-sided lorries.",o:[["Park the high ones for now","g",{hi:35},"They sat it out for a bit. All still the right way up."],["Send them the long way round","o",{c:14,sl:[1.4,60]},"More miles and more diesel, but it worked."],["It's only wind. Go","b",{off:140,oc:8,luck:.2},"{d}'s lorry went over on its side. He's all right. The lorry isn't.","No delay"]],why:"An empty high-sided lorry is the easiest to blow over. If the bridge is shut to them, they wait."}]},sick:{n:"Off sick",bays:[0,1,2,3,4,5],v:[{w:"d",s:"{d} is ill",q:"Been up all night being sick, boss. I can hardly stand up.",o:[["Go home. I'll get cover","g",{c:20,off:12},"You checked his licence, his tacho card and his CPC, then gave him the keys."],["Go home. The lorry can wait","o",{off:70},"Nobody drove it today. It costs you the runs, but nothing else."],["Could you just manage the first one?","b",{off:130,oc:6},"He pulled over halfway, too ill to go on. You knew before he left.","No delay"]],why:"If you know a driver isn't fit and you send them, it's on you as well as them."},{w:"priya",x:1,s:"{d} hasn't come in",q:"{d} rang in sick. {x} says he'll do both shifts, his and {d}'s.",o:[["No. Get an agency driver","g",{c:20,off:12},"Checked, briefed and out of the gate."],["No. Leave it parked today","o",{off:70},"You lost a day on one lorry. {x} got his rest."],["Good lad, {x}. Get yourself a coffee","b",{off:60,oc:12},"14 hours' driving, all on his card. DVSA found it in a minute.","Free, no delay"]],why:"Two shifts is far over the daily limit, and it leaves no time for his 11 hours' rest."}]},spill:{n:"Diesel spill",kit:"spill",yard:1,v:[{w:"mick",s:"Diesel on the yard",q:"Someone's overfilled. There's diesel all over and it's running for the drain.",o:[["Block the drain, soak it up","g",{c:12,sl:[1.15,25]},"Drain covered, granules down, all swept up."],["Close the yard and call a firm in","o",{c:30,sl:[1.4,40]},"They did a proper job and sent a proper bill."],["Hose it away while it's still wet","b",{c:70,oc:8},"It went straight into the river. The Environment Agency want a word, and a cheque.","Free, 5 minutes"]],why:"Yard drains often run straight to a river. If it does get in, ring the pollution hotline: 0800 80 70 60."}]},boxes:{n:"Dropped pallet",bays:[0,1,2,3,4,5],tap:1,v:[{w:"dean",s:"Pallet's gone over",q:"It wasn't wrapped and it's gone all over the yard. Tap the boxes to pick them up.",why:"Wrapped, stacked square and strapped. It takes two minutes and saves an hour."}]},road:{n:"Road closed",all:1,v:[{w:"priya",s:"The motorway's shut",q:"Crash on the M4, both ways. Everything we've got is heading for it.",o:[["Send them on the lorry route","g",{c:12,sl:[1.2,55]},"Extra miles, but they stayed on roads that fit."],["Wait for it to open","o",{sl:[1.5,75]},"It opened in the end."],["Let them cut through the villages","b",{sl:[1.45,75],oc:7,luck:.2},"There's a 7.5 tonne limit through there. Someone sent the council your number plates.","Quickest way"]],why:"Weight limits on village roads are there day and night. A diversion has to be one your lorry can use."},{w:"d",s:"{d}'s running out of hours",q:"Stuck behind a crash and I'm on 4 hours 20. There's a lay-by just ahead. The depot's 50 minutes.",o:[["Pull in and take your 45","g",{off:20},"Break done, card clean, and he's home in time for tea."],["Send another driver out to him","o",{c:20,off:5},"It worked, but you paid two drivers to move one lorry."],["You're nearly here. Keep going","b",{oc:12,luck:.15},"40 minutes over, on his record for a year.","No delay"]],why:"He can only run over to reach a safe place to stop, and he's got one right there."}]},theft:{n:"Break-in",kit:"fence",bays:[1,2,3,4,5],v:[{w:"priya",s:"Somebody's been in",q:"The lock's cut on {d}'s lorry and half the load has gone.",o:[["Ring the police, then the customer","g",{c:15,off:30},"Crime number, photos and an honest phone call. The customer's staying with you."],["Pay for the load yourself","o",{c:45,off:10},"It's gone away, but that was a lot of money."],["Deliver what's left and say nothing","b",{off:60,oc:6},"They counted it. Now they think it was you.","No delay"]],why:"Tell the customer before they find out. Most policies want to hear quickly as well."}]}},fh={n:"DVSA visit",w:"officer",s:"DVSA are here",q:"Your score's in the red, so we'd like to go through your records. Three questions."},ph={n:"Public inquiry",w:"tc",s:"Public inquiry",q:"I've read DVSA's report. Three questions, and then I'll decide what happens to your licence."};var fl=170,Af=15,gh=60,Ks=()=>({v:1,cash:0,life:0,all:0,r:de.map((n,t)=>({l:t?0:1,d:0,p:0,on:0,fit:fl,due:0,w:t,T:n.t,con:0,h:0,bk:0,off:0})),tier:0,mick:0,priya:0,stars:0,boost:0,goal:0,site:0,mult:1,n:{sent:0,insp:0,right:0,wrong:0,con:0,swap:0,tb:0},con:null,night:null,bd:null,bdT:0,bdDay:"",tr:{},bench:[],gv:3,oc:0,ol:[],kit:{},tb:null,trT:150,tbc:{},slow:null,vis:0,pi:0,c:{},ev:0,evT:55,buy:1,t:0,last:0,days:[],snd:1,seen:{}}),dl=n=>rh.filter(t=>n>=t).length,Zs=n=>_f.filter(t=>n>=t).length,pl=n=>rh.find(t=>t>n),Cf=n=>1.16*n.mult*Math.pow(2,n.tier)*(1+n.stars*.03),ml=(n,t)=>de[t].rev*n.r[t].l*Math.pow(2,dl(n.r[t].l))*Cf(n),js=(n,t,e)=>{let i=de[t],s=n.r[t].l;return i.c0*Math.pow(i.cf,s)*(Math.pow(i.cf,e)-1)/(i.cf-1)},Rf=(n,t)=>{let e=de[t],i=n.r[t].l;return Math.max(0,Math.floor(Math.log(1+n.cash*(e.cf-1)/(e.c0*Math.pow(e.cf,i)))/Math.log(e.cf)+1e-9))},gl=(n,t)=>{if(n.buy==="next"){let e=pl(n.r[t].l);return e?e-n.r[t].l:1}return n.buy==="max"?Math.max(1,Rf(n,t)):n.buy},Fx=[1.16,1.08,1,.93,.87],Ox=[1.24,1.12,1,.9,.8],If=[.6,.8,1,1.35,1.8],Pf=[1.25,1.1,1,.65,.3],_n=(n,t)=>ee[n.r[t].w],os=(n,t)=>de[t].t*(n.r[t].d?Fx[_n(n,t).sp-1]:1),yh=100,eo=4500/270,jr=n=>n.slow?n.slow.m:1,Qs=(n,t)=>{let e=os(n,t),i=Math.max(1,Math.floor(yh/e));return i*ml(n,t)/(i*e+eo)},yl=n=>n.r.reduce((t,e,i)=>t+(e.l&&e.d&&!e.due&&!e.con&&!e.off?Qs(n,i)/jr(n):0),0)*(n.boost>0?2:1),Ii=n=>n.r.reduce((t,e,i)=>t+(e.l?ml(n,i)/de[i].t*(e.d?1:.5):0),0),ri=(n,t)=>{n.cash+=t,n.life+=t,n.all+=t};function xh(n,t,e=()=>{}){n.t+=t,n.boost>0&&(n.boost=Math.max(0,n.boost-t));let i=n.con,s=n.night;if(n.oc>0&&(n.oc=Math.max(0,n.oc*Math.pow(.5,t/Bh)-t*.004)),n.slow&&(n.slow.t-=t,n.slow.t<=0)){let r=n.slow.k;n.slow=null,e("clear",-1,r)}!n.tb&&n.trT>0&&(n.trT-=t),n.r.forEach((r,o)=>{if(!r.l||r.con)return;if(!r.on){if(r.bk>0&&(r.bk=Math.max(0,r.bk-t),r.bk||e("bkend",o)),r.off){r.off>0&&(r.off=Math.max(0,r.off-t),r.off||e("fixed",o));return}if(r.bk>0)return;if(!r.due&&i&&i.wait&&i.i===o){i.wait=0,r.con=1,e("cgo",o);return}if(!r.due&&s&&s.wait&&s.i===o){s.wait=0,r.con=2,s.end=Date.now()+ls*1e3,e("ngo",o);return}if(r.d&&!r.due)r.on=1,r.p=0,r.T=os(n,o)*jr(n),e("go",o);else return}r.p+=t,n.mick||(r.fit-=t/(r.d?If[_n(n,o).ca-1]:1));let a=r.T;if(r.p>=a){let l=ml(n,o)*(n.boost>0?2:1);ri(n,l),r.p=0,r.on=0,e("paid",o,l),r.d&&(r.h=(r.h||0)+os(n,o),r.h+os(n,o)>yh&&(r.h=0,r.bk=eo,e("break",o))),!n.mick&&r.fit<=0?(r.due=1,e("due",o)):!r.bk&&!r.off&&r.d&&!(i&&i.wait&&i.i===o)&&!(s&&s.wait&&s.i===o)&&(r.on=1,r.T=os(n,o)*jr(n),e("go",o))}}),i&&!i.wait&&Nf(n,t,e),n.bdT>0&&(n.bdT-=t),n.evT-=t}var vh=(n,t)=>{let e=n.r[t];return!e.l||e.on||e.due||e.con||e.off||e.bk>0?!1:(e.on=1,e.p=0,e.T=os(n,t)*jr(n),n.n.sent++,!0)},_h=(n,t)=>{let e=n.r[t];return e.due?(e.due=0,e.fit=fl,n.n.insp++,!0):!1},xl=(n,t)=>n.tier>=de[t].tier;function bh(n,t){let e=n.r[t],i=e.l?gl(n,t):1,s=js(n,t,i);if(!xl(n,t)||n.cash<s)return 0;let r=dl(e.l),o=Zs(e.l);return n.cash-=s,e.l+=i,{n:i,step:dl(e.l)-r,look:Zs(e.l)-o,open:e.l===i&&t>0&&i===1&&r===0&&e.l===1}}var Mh=(n,t)=>n.r[t].d||!n.r[t].l||n.cash<ss[t]?!1:(n.cash-=ss[t],n.r[t].d=1,!0),Sh=(n,t)=>n[t]||n.cash<Ai[t].c?!1:(n.cash-=Ai[t].c,n[t]=1,t==="mick"&&n.r.forEach(e=>{e.due=0,e.fit=fl}),!0),wh=n=>{let t=In[n.tier+1];return!t||n.cash<t.c?!1:(n.cash-=t.c,n.tier++,!0)},tr=n=>oh[n.goal],er=n=>Math.max(10,Ii(n)*20),Th=n=>{let t=tr(n);return t?Math.min(t.g,t.f(n)):0};function Eh(n){let t=tr(n);if(!t||t.f(n)<t.g)return 0;let e=er(n);return n.goal++,ri(n,e),e}var Df=n=>n.r[5].l?3:n.tier>=1?2:n.n.right+n.n.wrong>=5||n.tier?1:0;function no(n,t,e=[]){let i=Df(n),s=vn.map((a,l)=>({i:l,c:n.c[l]||{n:0,at:0,w:0}})).filter(a=>(vn[a.i][6]||0)<=i&&!e.includes(a.i)&&(!t||vn[a.i][0]===(t==="tc"?"tc":"officer"))),r=s.filter(a=>a.c.w&&n.ev-a.c.at>=3),o=s.filter(a=>!a.c.n);if(r.length&&n.ev%2)return r[0].i;if(o.length){let a=n.ev===0&&!t?o.filter(l=>l.i===12):o;return(a[Math.floor(Math.random()*a.length)]||o[0]).i}return s.sort((a,l)=>l.c.w-a.c.w||a.c.at-l.c.at)[0].i}function Ah(n,t,e){let i=n.c[t]=n.c[t]||{n:0,at:0,w:0};n.ev++,i.n++,i.at=n.ev,i.w=e?0:1,e?(n.stars++,n.n.right++,n.boost=gh):n.n.wrong++}var Lf=.2,Uf=n=>n.priya?36e3:7200;function Ch(n,t){let e=Uf(n),i=Math.min(t,e),s=0,r=0;return n.r.forEach((o,a)=>{if(!o.l||!o.d||o.due||o.con)return;let l=i,c=Af*If[_n(n,a).ca-1];o.off<0?l=0:o.off>0&&(l=Math.max(0,i-o.off),o.off=Math.max(0,o.off-i)),o.bk=0,n.mick||(l=Math.min(l,o.fit*c),o.fit-=i/c,o.fit<=0&&(o.fit=0,o.due=1,o.on=0,o.p=0,r++)),s+=l*Qs(n,a)}),n.slow&&(n.slow.t-=t,n.slow.t<=0&&(n.slow=null)),n.oc=Math.max(0,n.oc*Math.pow(.5,t/Bh/4)),n.con&&!n.con.wait&&!n.con.hold&&Nf(n,t,()=>{},1),n.bdT>0&&(n.bdT-=t),n.boost=0,s*=Lf,{v:s,sec:i,full:t>=e,park:r}}var nr=n=>n.tier===2&&n.r[5].l>0,vl=n=>Math.max(2,Math.floor(2+Math.log10(Math.max(1,n.life/2e7))));function Rh(n){if(!nr(n))return!1;n.con&&Uh(n);let t=Ks(),e=vl(n);return["all","stars","n","c","ev","snd","days","t","seen","last","tr","score","bdDay","bdT","bench","oc","ol","tbc"].forEach(i=>t[i]=n[i]),t.site=n.site+1,t.mult=n.mult*e,t.goal=oh.length-1,t.cash=60*t.mult,t.r[0].d=1,n.night&&!n.night.wait&&(t.night=Object.assign({},n.night,{i:-1,v:n.night.v*e})),t.bench=n.bench.filter(i=>i>5),n.r.forEach(i=>{i.d&&i.w>5&&t.bench.push(i.w)}),Object.assign(n,t),e}var Tf=["","k","m","bn","tn","aa","bb","cc","dd","ee"],_l=n=>Kt(n<1e3?Math.ceil(n-1e-6):n),Kt=n=>{if(n<1e3)return"\xA3"+(n<10&&n%1>.04&&n%1<.96?n.toFixed(1):Math.floor(n+.04));let t=0;for(;n>=999.5&&t<Tf.length-1;)n/=1e3,t++;return"\xA3"+(n>=100?Math.round(n):n>=10?n.toFixed(1).replace(/\.0$/,""):n.toFixed(2).replace(/\.?0+$/,""))+Tf[t]},mh=(n,t)=>(t<3||ee[n].lic==="CE")&&(t<5||!!ee[n].adr),Ri=(n,t)=>n.r.findIndex(e=>e.d&&e.w===t),bl=n=>[...n.r.map((t,e)=>t.d?t.w:-1).filter(t=>t>=0),...n.bench];function Ml(n,t,e){let i=Ri(n,t),s=Ri(n,e);return t===e||i<0&&s<0?"":i>=0&&(n.r[i].con||Qr(n,i))||s>=0&&(n.r[s].con||Qr(n,s))?"Out on a job":s>=0&&!mh(t,s)?Ef(t,s):i>=0&&!mh(e,i)?Ef(e,i):"ok"}var Qr=(n,t)=>n.con&&n.con.wait&&n.con.i===t||n.night&&n.night.wait&&n.night.i===t,Ef=(n,t)=>t===5&&!ee[n].adr?`${ee[n].n} has no ADR card for fuel`:`${ee[n].n} can't drive artics`;function Ih(n,t,e){if(Ml(n,t,e)!=="ok")return!1;let i=Ri(n,t),s=Ri(n,e);return i>=0&&s>=0?(n.r[i].w=e,n.r[s].w=t):i>=0?(n.r[i].w=e,n.bench=n.bench.filter(r=>r!==e).concat(t)):(n.r[s].w=t,n.bench=n.bench.filter(r=>r!==t).concat(e)),n.n.swap++,!0}var ls=6*3600,Js=(n,t)=>{let e=n.tr[t]||0;return e>=12?3:e>=6?2:e>=2?1:0},io=n=>n.r.filter(t=>t.d).length>=2,as=n=>n[Math.floor(Math.random()*n.length)];function Ph(n,t){if(!io(n)||n.con)return!1;let e=t!==n.bdDay;if(!e&&(n.bd||n.bdT>0))return!1;let i=[],s=o=>o[2].some(a=>n.r[a].l&&n.r[a].d),r=["safe","risky","rush"].map((o,a)=>{let l=ni.map((u,d)=>[u,d]).filter(([u,d])=>u[1].includes(o)&&s(u)&&!i.includes(d));if(l.length||(l=ni.map((u,d)=>[u,d]).filter(([u])=>u[1].includes(o)&&s(u))),!l.length)return null;let[c,h]=as(l);return i.push(h),{k:o,l:h,cu:c[3],to:as(ah.filter(u=>!i.includes(u))),g:0}}).filter(Boolean);return r.forEach(o=>i.push(o.to)),r.length?(e&&r.length&&(as(r).g=1),n.bd=r,n.bdDay=t,n.bdT=0,!0):!1}var Sl=(n,t,e=-1)=>Math.max(30,Ii(n)*Pn[t.k].secs)*(1+.25*Js(n,t.cu))*(t.g?2:1)*(e>=0&&_n(n,e).pay||1),so=(n,t)=>ni[t.l][2].filter(e=>n.r[e].l&&n.r[e].d);function wl(n,t,e){let i=Pn[t.k],s=_n(n,e),r=i.D*Ox[s.sp-1];return{D:r,v:Sl(n,t,e),stop:1-i.st.reduce((o,a)=>o*(1-Math.min(.95,a[1]*Pf[s.ca-1]*kh[zn(n)])),1),late:!!i.lim&&r>i.lim&&!s.ot,spare:i.lim?i.lim-r:0,lose:Qs(n,e)*r}}function Dh(n,t,e){let i=n.bd&&n.bd[t],s=n.r[e];if(!i||n.con||!s||!s.d||s.con||s.off||Qr(n,e))return!1;let r=wl(n,i,e),o=Pn[i.k],a=_n(n,e);return n.con={...i,i:e,dr:s.w,D:r.D,p:0,v:r.v,wait:1,hold:0,bad:0,good:0,st:o.st.filter(l=>Math.random()<Math.min(.95,l[1]*Pf[a.ca-1]*kh[zn(n)])).map(l=>l[0]*r.D)},n.bd=null,!0}function Nf(n,t,e,i){let s=n.con;if(!(!s||s.hold)){if(s.p+=t,s.st.length&&s.p>=s.st[0]){s.p=s.st.shift(),s.hold=1,e("hold",s.i);return}if(!i&&s.p>=s.D){let r=Uh(n);e("cdone",r.i,r)}}}var Tl=n=>n.k==="rush"&&n.D>Pn.rush.lim&&!ee[n.dr].ot;function Lh(n,t){let e=n.con;return!e||!e.hold?"":(e.hold=0,t?(e.good++,e.v*=1.1,to(n,-5,"Clear stop at the roadside"),"10% more for this job"):(e.bad++,to(n,e.k==="risky"?14:10,"Failed a roadside check"),e.k==="rush"?(e.D+=30,"It lost 30 seconds"):(e.v*=e.k==="risky"?.5:.75,e.k==="risky"?"This job now pays half":"This job pays a quarter less")))}function Uh(n){let t=n.con,e=Tl(t),i=t.v*(e?.4:1),s=Js(n,t.cu),r=!e&&!t.bad;n.tr[t.cu]=(n.tr[t.cu]||0)+(r?(ee[t.dr].tr||1)*(t.k==="safe"?2:1):0),n.r[t.i].con=0,n.r[t.i].h=0,n.con=null,n.n.con++,n.bdT=Pn[t.k].gap,ri(n,i);let o=ee.findIndex(a=>a.need===n.n.con);return o>=0&&!bl(n).includes(o)&&n.bench.push(o),{v:i,late:e,clean:r,cu:t.cu,up:Js(n,t.cu)>s,i:t.i,dr:t.dr,nw:o}}var Nh=n=>n.r.filter(t=>t.d).length>=3,ro=(n,t)=>Math.max(500,Ii(n)*1200)*[.55,.7,.8,1,1.1,1.2][t]*(_n(n,t).nt||1);function Fh(n,t){let e=n.r[t];return n.night||!e.d||e.con||e.off||Qr(n,t)||n.r.filter(i=>i.d&&!i.con).length<2?!1:(n.night={i:t,dr:e.w,v:ro(n,t),to:as(ah.slice(0,8)),wait:1,end:0},!0)}var Pi=n=>!!n.night&&!n.night.wait&&Date.now()>=n.night.end;function Oh(n){if(!Pi(n))return 0;let t=n.night.v;return n.night.i>=0&&(n.r[n.night.i].con=0),n.night=null,ri(n,t),t}var Bh=480,kh=[.75,1,1.35],zn=n=>n.oc>25?2:n.oc>10?1:0;function to(n,t,e){let i=zn(n);return n.oc=Math.max(0,n.oc+t),n.ol=[[t,e],...n.ol||[]].slice(0,6),zn(n)===2&&i<2&&!n.pi&&(n.vis=1),zn(n)-i}var El=(n,t)=>{let e=n.r[t];return e.l&&e.d&&!e.con&&!e.due&&!e.off&&!Qr(n,t)},zh=n=>!n.tb&&n.trT<=0&&n.r.filter(t=>t.d).length>=2&&!(n.con&&n.con.hold)&&!(n.night&&Pi(n));function Ff(n){if(n.vis||n.pi)return n.pi?"inq":"visit";let t=Object.keys(Ke).filter(s=>{let r=Ke[s];return r.need&&!r.need(n)?!1:!r.bays||r.bays.some(o=>El(n,o))});if(!n.n.tb&&!n.tbc.boxes&&t.includes("boxes"))return"boxes";t.sort((s,r)=>(n.tbc[s]||0)-(n.tbc[r]||0)||Math.random()-.5);let e=n.tbc[t[0]]||0,i=t.filter(s=>(n.tbc[s]||0)<=e+1&&s!==n.tbl);return i.length?as(i):t[0]}function Vh(n,t=Ff(n)){if(!t)return null;if(t==="visit"||t==="inq")return n.tb={k:t,v:0,i:-1},n.vis=0,n.pi=0,n.tb;let e=Ke[t],i=n.tbc[t]||0;n.tbc[t]=i+1,n.tbl=t;let s=e.bays||[0,1,2,3,4,5],r=s.filter(c=>El(n,c)),o=r.length?as(r):-1;if(e.kit&&n.kit[e.kit]&&t!=="brk")return n.trT=Al(),{k:t,saved:e.kit};let a=i%e.v.length,l=o>=0&&(e.bays||e.v[a].w==="d");return n.tb={k:t,v:a,i:l?o:-1},l&&(n.r[o].off=-1,n.r[o].ow=t),n.tb}var Al=()=>120+Math.random()*70,cs=n=>n.tb&&Ke[n.tb.k]?Ke[n.tb.k].v[n.tb.v]:null,oo=n=>{let t=n.tb,e=cs(n);return e&&e.w!=="d"?e.w:t&&t.i>=0?ee[n.r[t.i].w].k:"priya"},Bx=n=>n.tb&&n.tb.i>=0?ee[n.r[n.tb.i].w].n:"Your driver",Cl=(n,t)=>{let e=t[2].c||0;return(n.tb&&Ke[n.tb.k]&&Ke[n.tb.k].kit)==="cover"&&n.kit.cover?0:Ii(n)*e},Rl=(n,t)=>(t[2].off||0)*(n.tb&&n.tb.k==="brk"&&n.kit.cover?.5:1);function Gh(n,t){let e=n.tb,i=cs(n);if(!i||!i.o)return null;let s=i.o[t],r=s[2],o=s[1],a=o==="b"&&r.luck&&Math.random()<r.luck,l=e.i>=0?n.r[e.i]:null,c=a?0:Math.min(n.cash,Cl(n,s));n.cash-=c;let h=e.i,u=a?0:Rl(n,s),d=(f,m)=>{f.off=m,f.ow=e.k};if(l)d(l,u||0);else if(u){let f=n.r.map((m,y)=>y).filter(m=>El(n,m)&&(e.k!=="wind"||m>1&&m<5));f.length&&d(n.r[h=as(f)],u)}return a||(r.sl&&(n.slow={k:e.k,m:r.sl[0],t:r.sl[1],T:r.sl[1]}),r.hi&&[2,3,4].forEach(f=>{let m=n.r[f];m.l&&!m.con&&d(m,Math.max(m.off||0,r.hi))})),o==="g"?(n.stars++,n.boost=gh/2,to(n,-3,Ke[e.k].n+", dealt with properly")):r.oc&&!a&&to(n,r.oc,Ke[e.k].n+", dealt with badly"),n.n.tb=(n.n.tb||0)+1,n.tb=null,n.trT=Al(),{g:o,lucky:a,c,off:u,text:a?"You got away with it. This time.":s[3],why:i.why,k:e.k,i:h}}function Il(n,t,e){let i=n.tb;if(!i||i.k!=="boxes")return 0;i.i>=0&&n.r[i.i].off<0&&(n.r[i.i].off=0),n.tb=null,n.trT=Al(),n.n.tb=(n.n.tb||0)+1;let s=Math.max(20,Ii(n)*25)*t/e;return ri(n,s),s}function Hh(n,t){let e=n.tb&&n.tb.k;if(n.tb=null,n.trT=Al(),n.n.tb=(n.n.tb||0)+1,e==="visit")return t>=2?(n.oc*=.3,n.ol=[[0,"DVSA visit: satisfied"],...n.ol].slice(0,6),{k:e,ok:1}):(n.pi=1,n.trT=40,{k:e,ok:0});let i=t>=3?0:t===2?1:2,s=n.r.map((r,o)=>o).filter(r=>El(n,r)).reverse().slice(0,i);return s.forEach(r=>{n.r[r].off=i===1?90:180,n.r[r].ow="inq"}),n.oc=Math.min(n.oc,t>=2?8:14),n.ol=[[0,"Public inquiry"],...n.ol].slice(0,6),{k:e,ok:t>=3?1:0,cut:s.length,secs:i===1?90:180}}var ao=(n,t)=>si[t].c*n.mult;function Wh(n,t){let e=ao(n,t);return n.kit[t]||n.cash<e?!1:(n.cash-=e,n.kit[t]=1,!0)}function Xh(n,t){if(n.r.forEach((e,i)=>{e.w===void 0&&(e.w=i),e.T||(e.T=de[i].t),["con","h","bk","off"].forEach(s=>e[s]=e[s]||0),e.off<0&&!n.tb&&(e.off=0)}),["con","swap","tb"].forEach(e=>n.n[e]=n.n[e]||0),t===void 0||t<2){let e=n.goal;n.goal=e+(e>6?1:0)+(e>16?1:0)+(e>18?1:0)}if(t!==3){let e=n.goal;n.goal=e+(e>12?1:0)+(e>21?1:0),n.gv=3}return n}var ke=null,Bf=!0,Pl=null,qh=n=>{Bf=n};function lo(){if(ke){ke.state!=="running"&&ke.resume();return}try{ke=new(window.AudioContext||window.webkitAudioContext),Pl=ke.createGain(),Pl.gain.value=.5;let n=ke.createDynamicsCompressor();Pl.connect(n),n.connect(ke.destination)}catch{}}var kf=()=>{ke&&ke.suspend&&ke.suspend()};function Be(n,t,e,i,s="triangle",r){let o=ke.createOscillator(),a=ke.createGain(),l=ke.currentTime+t;o.type=s,o.frequency.setValueAtTime(n,l),r&&o.frequency.exponentialRampToValueAtTime(r,l+e),a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(i,l+.008),a.gain.exponentialRampToValueAtTime(8e-4,l+e),o.connect(a),a.connect(Pl),o.start(l),o.stop(l+e+.03)}var Of=0;function _t(n,t=0){if(!(!Bf||!ke||ke.state!=="running")){if(n==="coin"){if(ke.currentTime-Of<.09)return;Of=ke.currentTime,Be(988+t*40,0,.09,.05,"sine"),Be(1480+t*40,.05,.2,.06,"sine")}else if(n==="up")Be(330*Math.pow(1.03,t%14),0,.1,.11),Be(495*Math.pow(1.03,t%14),.045,.13,.08);else if(n==="no")Be(170,0,.12,.09,"square",120);else if(n==="tap")Be(620,0,.05,.05,"sine");else if(n==="horn")Be(311,0,.32,.05,"sawtooth"),Be(392,0,.32,.05,"sawtooth");else if(n==="engine")Be(70,0,.55,.1,"sawtooth",120);else if(n==="step")[523,659,784,1047].forEach((e,i)=>Be(e,i*.07,.24,.09));else if(n==="big")[392,523,659,784,1047,1319].forEach((e,i)=>{Be(e,i*.09,.5,.09),Be(e/2,i*.09,.5,.06,"sine")});else if(n==="right")[659,988].forEach((e,i)=>Be(e,i*.09,.3,.1));else if(n==="wrong")[300,220].forEach((e,i)=>Be(e,i*.13,.28,.09,"triangle"));else if(n==="ping")Be(880,0,.16,.07,"sine"),Be(1175,.1,.25,.07,"sine");else if(n==="tool")for(let e=0;e<4;e++)Be(1300+e%2*300,e*.07,.05,.05,"square")}}var Wf="tt_yard",ot=n=>document.querySelector(n),Vn=n=>{let t=document.createElement("div");return t.innerHTML=n,t.firstElementChild},kx=n=>n>=3600?`${Math.floor(n/3600)} h ${Math.floor(n%3600/60)} min`:n>=60?`${Math.floor(n/60)} min`:`${Math.round(n)} s`,qe=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),li={star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2l3 6.3 6.8.9-5 4.8 1.3 6.8L12 17.6 5.9 21l1.3-6.8-5-4.8 6.8-.9z"/></svg>',gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',team:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8.5" cy="8" r="3.8"/><path d="M1.5 20c0-4.2 3-7 7-7s7 2.800 7 7z"/><circle cx="17" cy="9" r="2.900"/><path d="M17.200 13.200c3.200 0 5.300 2.300 5.300 5.800H17c-.1-2.200-.8-4-2-5.200.7-.4 1.400-.6 2.200-.6z"/></svg>',yard:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 9.500L12 3.500l10 6V21h-3.500v-8.500h-13V21H2z"/><path d="M7.500 14.300h9v2.200h-9zM7.500 18.500h9V21h-9z"/></svg>',book:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 4.500c3-1 6-.8 8.200 1V20C9 18.600 6 18.300 3 19zM21 4.500c-3-1-6-.8-8.200 1V20c2.200-1.400 5.200-1.700 8.200-1z"/></svg>',x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',box:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l9 4.500v11L12 22l-9-4.500v-11z" opacity=".35"/><path d="M12 2l9 4.500-9 4.500-9-4.500zM11 12.500V22l-8-4V8.500zM13 12.500V22l8-4V8.500z"/></svg>',van:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.500L22.500 21h-21z" opacity=".35"/><path d="M10.800 9h2.400l-.4 6h-1.600zM12 16.300a1.300 1.300 0 110 2.600 1.300 1.300 0 010-2.600z"/></svg>',job:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h8v3h4v17H4V5h4z" opacity=".35"/><path d="M8 2h8v5H8zM7 10.500h10v2.300H7zM7 14.800h7v2.300H7z"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.500 14.500A9 9 0 119.500 3.500a7.200 7.200 0 0011 11z"/></svg>'},un=n=>(n=Math.max(0,Math.ceil(n)),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),Xf=n=>{let t=Math.max(1,Math.ceil(n/60));return t>=60?`${Math.floor(t/60)} h${t%60?` ${t%60} min`:""}`:`${t} min`},$f=["Bath","Exeter","Bristol","Swansea","Southampton","Cardiff"],ai=n=>`../job/c/${n}_f.webp`,Fi=(n,t="n")=>`../job/c/${n}_${t}.webp`,bn=null,co=0,x,W,Tt=null,ir=0,Ne="",Dl=0,qf=!0,Nl=0,Yh=0,Zh=0,Fl=[],hs=[0,0],Pt=null,Li=0,zx=()=>{try{let n=JSON.parse(localStorage.getItem(Wf)||"null");if(n&&n.v===1){let t=Ks();return Xh(Object.assign(t,n,{n:Object.assign(t.n,n.n)}),n.gv)}}catch{}return null},jt=()=>{if(x){x.last=Date.now();try{localStorage.setItem(Wf,JSON.stringify(x))}catch{}}},jh=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},ou=()=>{let n=jh();x.days.includes(n)||(x.days.push(n),x.days=x.days.slice(-60))},Ni=()=>x.r.filter(n=>n.l).length;function Ol(){let n=Ci[x.site%Ci.length];W.site(n.sky),W.siteName=n.n.toUpperCase(),W.dust=x.tier?"#e8ebee":"#c9a77c",W.build(x);for(let t=0;t<6;t++)W.bay(t,x),x.r[t].l?W.veh(t,Zs(x.r[t].l)):W.drop(t),W.sched[t]=null;W.people(x),W.view.n=Math.min(6,Ni()+1);for(let t=0;t<6;t++)Yf(t)}function Yf(n){let t=x.r[n];t.l&&(t.con===1&&x.con?W.trip(n,x.con.D,Math.max(.01,x.con.p)):t.con===2&&x.night?W.trip(n,ls,Math.max(.01,ls-Math.max(0,(x.night.end-Date.now())/1e3))):t.on&&W.trip(n,t.T,Math.max(.01,t.p)))}function ho(n,t,e){if(document.hidden)return;let i=Vn(`<span class="fl" style="left:${n}px;top:${t}px">${e}</span>`);ot("#fx").append(i),setTimeout(()=>i.remove(),1150)}function us(n,t,e){if(W.calm||document.hidden||ot("#fx").childElementCount>60)return;let i=ot(".coin").getBoundingClientRect(),s=i.left+i.width/2-10,r=i.top+i.height/2-10;for(let o=0;o<e;o++){let a=Vn('<span class="cn"></span>');ot("#fx").append(a);let l=Math.random()*6.28,c=18+Math.random()*34,h=n-10+Math.cos(l)*c,u=t-10+Math.sin(l)*c,d=a.animate([{transform:`translate(${n-10}px,${t-10}px) scale(.3)`},{transform:`translate(${h}px,${u}px) scale(1)`,offset:.3,easing:"cubic-bezier(.5,0,.9,.6)"},{transform:`translate(${s}px,${r}px) scale(.7)`}],{duration:620+o*45,easing:"ease-out"});d.onfinish=()=>{a.remove();let f=ot(".coin");f&&(f.classList.remove("b"),f.offsetWidth,f.classList.add("b"))}}}function Qh(){if(W.calm)return;let n=innerWidth,t=innerHeight,e=["#ffcc00","#2f7dd1","#e2362b","#1fae5b","#fff"];for(let i=0;i<60;i++){let s=Vn(`<span class="cf" style="background:${e[i%5]}"></span>`);ot("#fx").append(s);let r=Math.random()*n;s.animate([{transform:`translate(${r}px,-20px) rotate(0)`},{transform:`translate(${r+(Math.random()-.5)*160}px,${t+20}px) rotate(${Math.random()*1200}deg)`}],{duration:1500+Math.random()*1300,easing:"cubic-bezier(.3,.2,.7,1)"}).onfinish=()=>s.remove()}}function ge(n,t=""){if(ot("#over .shade,#over .lk"))return;let e=ot("#toast");for(;e.childElementCount>1;)e.firstElementChild.remove();let i=Vn(`<div class="ts">${n}${t?`<small>${t}</small>`:""}</div>`);e.append(i),setTimeout(()=>i.remove(),2450)}var Vx=(n,t,e)=>{if(n==="go")W.trip(t,x.r[t].T,0);else if(n==="cgo")W.trip(t,x.con.D,0),_t("engine"),lr();else if(n==="ngo")W.trip(t,ls,0),_t("engine"),lr();else if(n==="hold")zl();else if(n==="cdone")qx(e);else if(n==="paid"){let[i,s]=W.bayScr(t,6.4,2.6);s>40&&s<innerHeight-120&&(ho(i,s,"+"+Kt(e)),us(i,s,t?3:2)),_t("coin",t)}else n==="due"?_t("ping"):n==="break"?x.seen.bk||(x.seen.bk=1,ge(`${_n(x,t).n}'s on a break`,"45 minutes after 4 and a half hours of driving")):n==="fixed"?(_t("tool"),W.v[t]&&(W.v[t].hop=1),x.r[t].ow=""):n==="clear"&&e==="snow"&&ge("The snow's cleared","Everyone's back to normal")};function rr(){let n=x.boost>0,t=`<div class="hl"><div class="cash"><span class="coin">\xA3</span><div><b id="mn"></b><span id="ps"></span></div></div><button class="ocr" data-a="ocrs"></button></div><span class="sp"></span><button class="chip st" data-a="know" aria-label="Good name: ${x.stars}">${li.star}<span>${x.stars}</span></button><button class="chip sq" data-a="set" aria-label="Menu">${li.gear}</button>`;ot("#hud").innerHTML=t,ir=x.cash,Zf()}var Gx=["green","amber","red"];function Zf(){let n=zn(x),t=ot(".ocr"),e=`DVSA score: ${Gx[n]}`;t&&t.dataset.k!==e&&(t.dataset.k&&_t(n?"no":"step"),t.dataset.k=e,t.className="ocr b"+n,t.innerHTML=`<i></i>${e}`)}var Bl="";function Ae(){let n=tr(x),t=Th(x),e=n&&t>=n.g,i=de.filter((c,h)=>x.r[h].l&&!x.r[h].d&&x.cash>=ss[h]).length+["mick","priya"].filter(c=>!x[c]&&x.cash>=Ai[c].c&&Ni()>1).length,s=In[x.tier+1]&&x.cash>=In[x.tier+1].c?1:0,r={1:"\xD71",10:"\xD710",next:"Next",max:"Max"}[x.buy],o=(x.bd&&!x.con?1:0)||(Pi(x)?1:0)||(x.con&&x.con.hold?1:0),a=[x.goal,t,e,i,s,o,x.buy,e?0:Kt(er(x))].join("|");if(a===Bl)return;Bl=a;let l=`<div class="dk">${n?`<button class="goal ${e?"ok":""}" data-a="goal"><span>${qe(n.t)}<i><u style="width:${t/n.g*100}%"></u></i></span><em>${e?"Collect "+Kt(er(x)):n.g>1?`${t} of ${n.g}`:"+"+Kt(er(x))}</em></button>`:""}<nav class="nav"><button data-a="jobs">${li.job}Contracts${o?"<em>!</em>":""}</button><button data-a="team">${li.team}Team${i?`<em>${i}</em>`:""}</button><button data-a="yard">${li.yard}Yard${s?"<em>1</em>":""}</button><button class="buy" data-a="buy" aria-label="Buy ${r} levels at a time"><b>${r}</b>Levels</button></nav></div>`;ot("#dkc").innerHTML=l}function Jf(){let n=ot("#tags");n.innerHTML="",Fl=[];for(let t=0;t<6;t++){let e=Vn(`<div class="tag"><button class="up" data-up="${t}"></button></div>`),i=Vn(`<button class="call" data-call="${t}" hidden><b></b></button>`),s=Vn('<div class="trip" hidden><div><b></b><i><u></u></i></div></div>');n.append(s,e,i),Fl.push({t:e,c:i,p:s,k:"",ck:""})}}function Ui(n){let t=x.r[n],e=de[n],i=Fl[n],s=Ni(),r="",o="";if(t.l){i.show=1;let l=gl(x,n),c=js(x,n,l),h=x.cash>=c,u=[0,10,25,50,75,100,150,200,250,300,400,500].filter(f=>f<=t.l).pop(),d=pl(t.l)||t.l;o=h?"ok":"no",r=`<span class="l">${e.s}${l>1?`<b>+${l}</b>`:""}</span><span class="c">${_l(c)}</span><span class="p"><i style="transform:scaleX(${d>u?(t.l-u)/(d-u):1})"></i></span>`}else{if(n>s){i.show=0;return}i.show=1,xl(x,n)?(o="new "+(x.cash>=e.c0?"ok":"no"),r=`<span class="l">Open bay ${n+1}</span><span class="c">${_l(e.c0)}</span>`):(o="new lock",r=`<span class="l">Bay ${n+1} needs</span><span class="c">${e.tier===1?"concrete":"a depot"}</span>`)}if(r!==i.k){i.k=r;let l=i.t.firstElementChild;l.innerHTML=r}let a="up "+o;i.cl!==a&&(i.cl=a,i.t.firstElementChild.className=a,i.t.firstElementChild.setAttribute("aria-label",t.l?`Upgrade ${e.n}, level ${t.l}`:`Open bay ${n+1}, ${e.n}`))}function tu(){let n=innerWidth,t=76,e=W.bayScr(0,0,0)[1]-W.bayScr(1,0,0)[1],i=e<56;i!==tu.m&&(tu.m=i,ot("#tags").className=i?"mini":"");for(let s=0;s<6;s++){let r=Fl[s],o=x.r[s];if(!r.show){r.t.hidden=!0,r.c.hidden=!0,r.p.hidden=!0;continue}r.t.hidden=!1;let[a,l]=W.bayScr(s,-3.9,2.2),c=n>700?Math.round(a-t/2):Math.max(5,Math.round(a-t/2));r.t.style.transform=`translate(${c}px,${Math.round(l-(i?21:27))}px)`;let h=l<W.pads.t+14&&W.pads.t>30?"hidden":"";r.vz!==h&&(r.vz=h,r.t.style.visibility=h);let u=W.v[s],d="";if(o.l&&u&&u.home&&(o.off<0?d="trb":o.off>0||(o.due?d="insp":!o.on&&!o.d&&!o.con&&(d="send"))),d==="trb"&&o.ow==="boxes"&&(d=""),d!==r.ck&&(r.ck=d,r.c.hidden=!d,r.c.className="call "+d,r.c.firstElementChild.textContent=d==="trb"?Ke[o.ow].n:d==="insp"?"Inspection due":"Tap to send"),d){let[y,g]=W.bayScr(s,u.tract?6:5.2,u.tract?4.6:3.6);r.c.style.transform=`translate(${Math.round(Math.min(n-78,y))}px,${Math.round(g)}px)`}let f=(o.on||o.con)&&u&&u.away,m=!f&&u&&u.home&&!d&&o.l&&!o.con?o.off>0?[au[o.ow]||"Off the road",un(o.off),"off"]:o.bk>0?["45 min break","","brk"]:0:0;if(r.p.hidden=!f&&!m,m){let y=m[0]+(m[1]?" "+m[1]:""),g="trip "+m[2];r.tx!==y&&(r.tx=y,r.p.querySelector("b").textContent=y),r.pc!==g&&(r.pc=g,r.p.className=g),r.p.style.transform=`translate(${Math.round(Math.min(n-62,W.bayScr(s,u.tract?6:5.2,0)[0]))}px,${Math.round(W.bayScr(s,4,u.tract?4.4:3.7)[1])}px)`;let p=r.p.querySelector("u");p.style.transform=`scaleX(${m[2]==="brk"?1-o.bk/eo:1})`}else if(f){let y=o.con===1?x.con:0,g=o.con===2?x.night:0,p=y?y.D-y.p:g?(g.end-Date.now())/1e3:0,w=y?y.hold?"DVSA stop":y.to+" "+un(p):g?g.to+", "+(p>0?Xf(p):"back"):$f[s],T="trip"+(y?y.hold?" held":" out":g?" out":"");r.tx!==w&&(r.tx=w,r.p.querySelector("b").textContent=w),r.pc!==T&&(r.pc=T,r.p.className=T);let b=y?y.p/y.D:g?1-p/ls:o.p/o.T,[C,A]=W.bayScr(s,5.6,0);r.p.style.transform=`translate(${Math.round(C)}px,${Math.round(A)}px)`,r.p.querySelector("u").style.transform=`scaleX(${Math.max(0,Math.min(1,b))})`}}}var au={brk:"Being fixed",bridge:"New roof",snow:"Being dug out",wind:"Parked up, wind",sick:"No driver",road:"Taking a break",theft:"With the police",inq:"Off the licence",spill:"Off the road",boxes:"Off the road"},Hx=["shaz","bev"];function ar(n,t,e){let i=t>=0?ee[x.r[t].w]:null,s=i?i.n:"One lorry";return n=n.replace(/\{d\}/g,s).replace(/\{x\}/g,s==="Ron"?"Dean":"Ron"),i&&Hx.includes(i.k)&&!e&&(n=n.replace(/\bhe\b/g,"she").replace(/\bHe\b/g,"She").replace(/\bhim\b/g,"her").replace(/\bhis\b/g,"her")),n}var or=()=>!ot("#over").firstChild;function eu(n,t,e){ot("#side").innerHTML="",ot("#side").append(Vn(`<button class="vis ${n}" data-a="visit"><i>${qe(t)}</i><span><img src="${ai(e)}" alt=""><em>!</em></span></button>`)),_t("ping")}function Kf(){let n=x.tb;if(!n)return;if(n.k==="boxes"){Tt={bx:1,t:24,n:0},W.prop("boxes",1,n.i);let i=W.props.boxes;Tt.of=i.children.length,W.goto(n.i),eu("stop",ar("Tap the boxes: 24",n.i),"dean");return}let t=n.k==="visit"?fh:n.k==="inq"?ph:null,e=cs(x);Tt={tb:1,t:1e9},eu("stop",t?t.s:ar(e.s,n.i,e.x),t?t.w:oo(x))}function Wx(n){let t=W.boxHit(n);!t||!Tt||!Tt.bx||(Tt.n++,_t("coin",Tt.n),ho(t[0],t[1],Tt.n===Tt.of?"All of them!":String(Tt.n)),Tt.n>=Tt.of&&jf())}function jf(){let n=Tt.n,t=Tt.of,e=x.tb?x.tb.i:0;ci(1),W.prop("boxes",0);let i=Il(x,n,t),[s,r]=W.bayScr(e,8,1);n&&(us(s,r,Math.min(12,n*2)),_t(n===t?"step":"coin")),ge(n===t?`Yard's clear: ${Kt(i)}`:n?`${n} of ${t} boxes: ${Kt(i)}`:"The forklift cleared it up",Ke.boxes.v[0].why),Ae(),jt()}var Xx=n=>{let t=n[2];if(n[4])return n[4];let e=Cl(x,n),i=Rl(x,n),s=[];return s.push(e?Kt(Math.min(e,Math.max(x.cash,0))):"Free"),i&&s.push(`off the road ${un(i)}`),t.hi&&s.push(`tall lorries parked ${un(t.hi)}`),t.sl&&s.push(`${t.sl[0]>=1.5?"much slower":"a bit slower"} for ${un(t.sl[1])}`),s.join(", ")};function lu(){let n=x.tb;if(!n||n.k==="boxes"||Pt)return;n.i>=0&&W.goto(n.i);let t=n.k==="visit"?fh:n.k==="inq"?ph:null;if(ci(1),t){Pt={seq:n.k,n:0,right:0,used:[]},sn(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic of"><img src="${Fi(t.w)}" alt=""></div><span class="nm rd">${t.n}</span><h3>${t.q}</h3><p class="why">${n.k==="visit"?"Get 2 right and your score drops back down. If not, it goes to the Traffic Commissioner.":"All 3 right and you keep everything. Get some wrong and lorries come off your licence for a while."}</p><button class="btn wide" data-a="qz">Answer them</button></div></div>`);return}let e=cs(x),i=oo(x),s=e.o.map((r,o)=>[Math.random(),o]).sort((r,o)=>r[0]-o[0]).map(r=>r[1]);Pt={tr:1,O:s},sn(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic al"><img src="${Fi(i,"w")}" alt=""></div><span class="nm rd">${Ke[n.k].n}</span><h3>${qe(ar(e.q,n.i,e.x))}</h3><div class="ans tr">${s.map(r=>`<button data-ans="${r}">${qe(ar(e.o[r][0],n.i,e.x))}<small>${qe(Xx(e.o[r]))}</small></button>`).join("")}</div><div id="vd"></div></div></div>`)}function $x(n){if(Pt.done)return;Pt.done=1;let t=cs(x),e=oo(x),i=Pt.O,s=!!t.x,r=x.stars,o=Gh(x,n),[a]=[ar(o.text,o.i,s)];document.querySelectorAll(".ans button").forEach((u,d)=>{let f=t.o[i[d]][1];u.className=i[d]===n?f==="g"?"r":f==="o"?"m":"b":f==="g"?"r2":"f",u.disabled=!0});let l=ot(".cd .pic img");l&&(l.src=Fi(e,o.g==="g"?"h":o.g==="o"?"n":"w"));let c=o.g==="g"?" Double money for 30 seconds, and 3% more for good.":o.g==="b"&&!o.lucky?` ${o.c?`It cost ${Kt(o.c)}. `:""}${o.off?`Off the road for ${un(o.off)}.`:""}`:"";ot("#vd").innerHTML=`<div style="display:grid;gap:12px"><div class="vd ${o.g==="g"?"g":o.g==="o"||o.lucky?"m":"b"}">${qe(a)}${c}</div><p class="why">${qe(ar(t.why,o.i,s))}</p><button class="btn wide ${o.g==="b"?"y":""}" data-a="cardok">${o.g==="b"?"Got it":"Back to work"}</button></div>`;let h=ot(".cd");h.scrollTop=h.scrollHeight,_t(o.g==="b"?"wrong":"right"),rr(),Ae(),jt()}function Qf(){let n=x.tb&&x.tb.k,t=x.slow?x.slow.k:n;W.weather(t==="snow"||t==="wind"?t:"",x),x.r.forEach((e,i)=>{W.v[i]&&W.mark(i,e.off?e.ow:"")}),W.prop("spill",n==="spill"||x.slow&&x.slow.k==="spill"),W.prop("police",n==="theft"||x.r.some(e=>e.off&&e.ow==="theft")),W.prop("dvsa",n==="visit"),W.props.boxes&&n!=="boxes"&&W.prop("boxes",0),Zf()}function tp(){let n=x.ev>=2&&Math.random()<.24;Tt=n?{vip:1,t:40}:{i:no(x),t:50};let t=n?null:vn[Tt.i];ot("#side").innerHTML="";let e=Vn(n?`<button class="vis vip" data-a="vip"><i>Rush job, paid up front</i><span>${li.box}<em>\xA3</em></span></button>`:`<button class="vis" data-a="visit"><i>${qe(t[1])} ${t[0]==="officer"?"at the gate":"wants a word"}</i><span><img src="${ai(t[0])}" alt=""><em>!</em></span></button>`);ot("#side").append(e),_t("ping")}function zl(){let n=ee[x.con.dr].n;if(Pt)return;Tt={con:1,i:no(x,1),t:1e9},eu("stop",`DVSA have stopped ${n}`,"officer")}function qx(n){let t=ee[n.dr].n,[e,i]=W.bayScr(n.i,6,2);us(e,i,12),ho(e,i,"+"+Kt(n.v)),_t(n.late?"wrong":"big"),n.late||Qh(),ge(n.late?`${t} was late`:`${t} delivered`,n.late?`They only paid ${Kt(n.v)}`:`${Kt(n.v)} from ${Zr[n.cu]}`),n.up&&setTimeout(()=>ge(`${Zr[n.cu]} trust you more`,"Their jobs pay 25% more"),1500),n.nw>=0&&setTimeout(()=>ge(`${ee[n.nw].n} wants to join you`,"Spare driver: swap them in from Team"),3e3),lr(),Ae(),jt()}var lr=()=>{(Ne==="jobs"||Ne==="team")&&me(Ne,1)};function ci(n){Tt=null,n||(x.evT=60+Math.random()*30),ot("#side").innerHTML=""}function Yx(){if(!(!Tt||Tt.vip)&&!Tt.bx){if(Tt.tb)return lu();cu(Tt.i,Tt.con)}}function cu(n,t,e){let i=vn[n],s=t&&x.con,r=[[i[3],1],[i[4][0],0],[i[4][1],0]].map(o=>[Math.random(),o]).sort((o,a)=>o[0]-a[0]).map(o=>o[1]);Pt=e?Object.assign(e,{i:n,A:r,done:0}):{i:n,A:r,con:t},sn(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic ${i[0]==="officer"||i[0]==="tc"?"of":""}"><img src="${Fi(i[0],["clive","tyler"].includes(i[0])?"c":"n")}" alt=""></div><span class="nm">${e?`${e.seq==="inq"?"Public inquiry":"DVSA visit"}: ${e.n+1} of 3`:s?`DVSA stop: ${ee[x.con.dr].n}'s contract`:qe(i[1])}</span><h3>${qe(i[2])}</h3><div class="ans">${r.map((o,a)=>`<button data-ans="${a}">${qe(o[0])}</button>`).join("")}</div><div id="vd"></div></div></div>`),e||ci()}function Zx(n){if(Pt&&Pt.tr)return $x(n);if(!Pt||Pt.done||!Pt.A)return;Pt.done=1;let t=x.boost,{i:e,A:i}=Pt,s=vn[e],r=i[n][1],o=!(x.c[e]&&x.c[e].ok);Ah(x,e,r),r&&(x.c[e].ok=1),Pt.seq&&(x.boost=t,Pt.n++,r&&Pt.right++);let a="";if(Pt.con&&x.con){let h=x.con.D;a=Lh(x,r);let u=W.sched[x.con.i];u&&(u.Tt+=x.con.D-h),lr()}document.querySelectorAll(".ans button").forEach((h,u)=>{h.className=i[u][1]?"r":u===n?"b":"f",h.disabled=!0});let l=ot(".cd .pic img");l&&(l.src=Fi(s[0],r?"h":"w")),ot("#vd").innerHTML=`<div style="display:grid;gap:12px"><div class="vd ${r?"g":"b"}">${Pt.seq?r?"Right. 3% more for good.":"Wrong. They've written that down.":r?`Right. ${a?a+", double":"Double"} money for 60 seconds, and 3% more for good.`:a?`Not that one. ${a}.`:"Not that one. No bonus this time, and they'll ask again."}</div><p class="why">${qe(s[5])}</p><button class="btn wide ${r?"":"y"}" data-a="cardok">${Pt.seq?Pt.n<3?"Next question":"Hear the result":r?"Back to work":"Got it"}</button></div>`;let c=ot(".cd");c.scrollTop=c.scrollHeight,_t(r?"right":"wrong"),rr(),jt()}var sn=n=>{n&&(ot("#toast").innerHTML=""),ot("#over").innerHTML=n},Di=()=>{Ne="",Li=0,ot("#sheet").innerHTML=""},oi=(n,t)=>`<div class="shade" data-a="shut"><section class="sh" data-a="in" role="dialog" aria-label="${n}"><header><h2>${n}</h2><button class="x" data-a="shut" aria-label="Close">${li.x}</button></header><div class="sb">${t}</div></section></div>`,Jh=(n,t,e="Hire")=>`<button class="btn ${x.cash>=t?"":"off"}" data-a="${n}">${e} ${Kt(t)}</button>`,zf=n=>`<i class="pp">${[1,2,3,4,5].map(t=>`<u class="${t<=n?"on":""}"></u>`).join("")}</i>`,Jx=n=>{let t=Js(x,n);return`<i class="dt" aria-label="Trust ${t} of 3">${[1,2,3].map(e=>`<u class="${e<=t?"on":""}"></u>`).join("")}</i>`},Ll=(n,t,e,i,s)=>{let r=ee[n];return`<div class="row ${s?"dim":""}"><img src="${ai(r.k)}" alt=""><div><b>${r.n}${t>=0?`<span class="bay">${de[t].n}</span>`:t===-1?'<span class="bay sp">Spare</span>':""}</b><p>${i||r.p}</p>${s?"":`<div class="sts"><span>Quick${zf(r.sp)}</span><span>Careful${zf(r.ca)}</span>${r.lic==="C"?"<em>No artics</em>":r.adr?"<em>ADR card</em>":""}</div>`}</div>${e}</div>`},ep=()=>{let n=x.con,t=ee[n.dr].n;return n.wait?x.r[n.i].due?"Waiting for its inspection":x.r[n.i].bk>0?`${t} leaves after this break`:`${t} leaves after this run`:n.hold?`DVSA have stopped ${t}`:`${t} is back in ${un(n.D-n.p)}${n.k==="rush"?Tl(n)?". Running late":`. ${Math.round(Pn.rush.lim-n.D)} seconds to spare`:""}`},np={team(){let n=Ni(),t=bl(x);if(bn!==null){let e=ee[bn],i=Ri(x,bn);return oi(`Swap ${e.n} with`,`<p class="hint">${i>=0?`${e.n} drives ${de[i].n} now.`:`${e.n} is spare.`} Tap who to swap with.</p>`+t.filter(s=>s!==bn).map(s=>{let r=Ri(x,s),o=Ml(x,bn,s);return o===""?"":Ll(s,r,o==="ok"?`<button class="btn" data-a="swapto:${s}">Swap</button>`:`<span class="no">${o}</span>`)}).join("")+'<button class="btn w wide" data-a="swap:x">Back</button>')}return oi("Team",`${de.map((e,i)=>{let s=x.r[i];if(i>n)return"";if(s.d)return Ll(s.w,i,t.length>1?`<button class="btn w" data-a="swap:${s.w}">Swap</button>`:"");let r=!s.l;return Ll(i,-2,r?"":Jh("hire:"+i,ss[i]),r?`Open bay ${i+1} first`:`${ee[i].p}. Drives ${e.n} for you, even while you're away.`,r)}).join("")}${x.bench.map(e=>Ll(e,-1,`<button class="btn w" data-a="swap:${e}">Swap</button>`)).join("")}${io(x)?ee.map((e,i)=>e.need&&x.n.con<e.need?`<div class="row dim"><img src="${ai(e.k)}" alt=""><div><b>${e.n}</b><p>Joins after ${e.need} contracts. You've done ${x.n.con}.</p></div></div>`:"").join(""):""}${n>1?["mick","priya"].map(e=>{let i=Ai[e];return`<div class="row"><img src="${ai(e)}" alt=""><div><b>${i.n}, ${i.r.toLowerCase()}</b><p>${i.t}</p></div>${x[e]?'<span class="done">Hired</span>':Jh("crew:"+e,i.c)}</div>`}).join(""):""}`)},jobs(){if(!io(x))return oi("Contracts",`<div class="big"><h3>Nobody's asked you yet</h3><p>Customers offer you work once you've got 2 drivers.</p><button class="btn wide" data-a="team">Go to your team</button></div>`);let n=x.con,t=x.night,e="";if(n){let s=ni[n.l],r=ee[n.dr],o=n.k==="rush";e+=`<div class="job k-${n.k}"><div class="jt"><em>${Pn[n.k].n}</em><span>${Zr[n.cu]}</span></div><h3>${s[0]} to ${n.to}</h3><div class="jr"><img src="${ai(r.k)}" alt=""><p id="cst">${ep()}</p><strong>${Kt(n.v)}</strong></div><i class="jb"><u style="width:${n.p/n.D*100}%"></u></i>${n.hold?'<button class="btn y wide" data-a="visit">Deal with the stop</button>':""}</div>`}else x.bd?e+=`<p class="hint">Pick one. The lorry you send stops its normal run until it's back.</p>`+x.bd.map((s,r)=>{let o=ni[s.l],a=so(x,s),l=Pn[s.k];return`<div class="job k-${s.k}"><div class="jt"><em>${l.n}</em><span>${Zr[s.cu]}</span>${Jx(s.cu)}${s.g?'<b class="gd">Double today</b>':""}</div><h3>${o[0]} to ${s.to}</h3><p class="sp2">${lh[s.to]} miles each way${lh[s.to]>200?", with a break on the road":""}</p><div class="jr"><p>${l.d}</p><strong>${Kt(Sl(x,s))}</strong></div><button class="btn wide ${a.length?"":"off"}" data-a="pickj:${r}">Choose a driver</button></div>`}).join(""):e+=`<div class="big"><h3>More work in <span id="bdt">${un(x.bdT)}</span></h3><p>There are always three new jobs each morning too, and one of them pays double.</p></div>`;let i=e;return e=`<div class="job k-night"><div class="jt"><em>Overnight</em><span>${t?t.to:"6 hours, in real time"}</span></div>`,!Nh(x)&&!t?e+=`<div class="jr"><p>Needs 3 drivers. One goes away for the night and you collect the money when you're next in.</p></div>`:t?Pi(x)?e+=`<h3>${ee[t.dr].n} is back from ${t.to}</h3><button class="btn y wide" data-a="nightget">Collect ${Kt(t.v)}</button>`:e+=`<div class="jr"><img src="${ai(ee[t.dr].k)}" alt=""><p>${ee[t.dr].n} ${t.wait?"leaves after this run":`is back in ${Xf((t.end-Date.now())/1e3)}`}</p><strong>${Kt(t.v)}</strong></div>`:e+=`<h3>Long run, back in the morning</h3><div class="jr"><p>Send one before you put your phone down.</p><strong>${Kt(Math.max(...x.r.map((s,r)=>s.d?ro(x,r):0)))}</strong></div><button class="btn wide" data-a="pickn">Choose a driver</button>`,e+="</div>",oi("Contracts",t&&Pi(x)?e+i:i+e)},pick(){let n=co==="n",t=n?null:x.bd&&x.bd[co];if(!n&&!t)return np.jobs();let e=n?x.r.map((s,r)=>r).filter(s=>x.r[s].l&&x.r[s].d):so(x,t),i=t&&Pn[t.k];return oi(n?"Who goes overnight?":"Who are you sending?",`<p class="hint">${n?"Back in 6 hours. Bigger lorries bring back more.":`${ni[t.l][0]} to ${t.to}. ${t.k==="rush"?`It has to be back in ${un(i.lim)}.`:i.d}`}</p>`+e.map(s=>{let r=x.r[s],o=_n(x,s),a=r.con?"Already out on a job":r.off?au[r.ow]||"Off the road":r.due?"Needs its inspection first":"",l;n&&(l=`Brings back ${Kt(ro(x,s))}. Without it you lose ${Kt(Qs(x,s)*60)} a minute.`);let c=n?null:wl(x,t,s);return`<div class="row col"><div class="rt"><img src="${ai(o.k)}" alt=""><div><b>${o.n}</b><p>${de[s].n} lorry, carries ${bf[s]} tonnes. ${o.p}.</p></div></div>${n?`<p class="nt">${l}</p>`:`<div class="es"><span class="${c.late?"bad":t.k==="rush"?c.spare<20?"mid":"good":""}"><small>Time</small>${un(c.D)}${c.late?", late":""}</span><span class="${c.stop>.75?"bad":c.stop>.35?"mid":"good"}"><small>DVSA stop</small>${c.stop>.75?"Very likely":c.stop>.35?"Likely":"Unlikely"}</span><span><small>Pays</small>${Kt(c.v*(c.late?.4:1))}</span><span><small>Normal run loses</small>${Kt(c.lose)}</span></div>`}<button class="btn wide ${a?"off":""}" data-a="${a?"busy":n?"gon:"+s:"goc:"+s}">${a||`Send ${o.n}`}</button></div>`}).join("")+`<button class="btn w wide" data-a="${n?"jobs":"team"}">${n?"Back":"Swap drivers first"}</button>${n?"":'<button class="btn w wide" data-a="jobs">Back to the jobs</button>'}`)},yard(){let n=In[x.tier+1],t=vl(x),e=Ci[(x.site+1)%3].n;return oi("Yard",`<div class="row"><span class="ic">${li.yard}</span><div><b>${Ci[x.site%3].n}: ${In[x.tier].n.toLowerCase()}</b><p>${Ni()} of 6 bays open. ${Kt(yl(x))} a second.</p></div></div>${n?`<div class="big"><h3>${x.tier?"Build a proper depot":"Concrete the yard"}</h3><ul><li>Doubles everything you earn</li><li>${x.tier?"Room for bay 6, the fuel tanker":"Artics can get in: bays 4 and 5"}</li><li>${x.tier?"New offices and docks":"No more mud"}</li></ul><button class="btn wide ${x.cash>=n.c?"":"off"}" data-a="pave">${Kt(n.c)}</button></div>`:`<div class="big"><h3>Sell up and go bigger</h3><p>${nr(x)?`Sell this yard and start again at ${e}. Everything there earns ${t} times more, for good. You keep your know-how and Kyle comes with you.`:"Open bay 6 first. Then you can sell this yard and start a bigger one."}</p><button class="btn wide ${nr(x)?"y":"off"}" data-a="sell">${Li?"Tap again to sell up":`Sell up for \xD7${t}`}</button></div>`}${Ni()>1?"<h4>Kit that stops trouble</h4>"+Object.keys(si).map(i=>`<div class="row"><div><b>${si[i].n}</b><p>${si[i].t}</p></div>${x.kit[i]?'<span class="done">Got it</span>':Jh("kit:"+i,ao(x,i),"")}</div>`).join(""):""}`)},ocrs(){let n=zn(x);return oi("DVSA score",`<div class="oc b${n}"><i></i><div><b>${["Green: low risk","Amber: medium risk","Red: high risk"][n]}</b><p>${["DVSA leave your lorries alone more often.","Your lorries get stopped a normal amount.","Your lorries get stopped far more, and DVSA will come to your yard."][n]}</p></div><strong>${Math.round(x.oc)}</strong></div><i class="om"><u style="left:${Math.min(98,x.oc/40*100)}%"></u></i><p class="hint">Points go up when you fail a stop or break the rules. They drop when a stop goes well, and fade over time. Real operators get this score too, called OCRS. It's green up to 10 and red over 25.</p>${(x.ol||[]).length?"<h4>What moved it</h4>"+x.ol.map(([t,e])=>`<div class="rule ol"><span>${qe(e)}</span>${t?`<b class="${t>0?"up_":"dn"}">${t>0?"+":"\u2212"}${Math.abs(t)}</b>`:""}</div>`).join(""):""}`)},know(){let n=vn.map((e,i)=>x.c[i]&&x.c[i].ok?e:null),t=n.filter(Boolean).length;return oi("Know-how",`<div class="kn">${li.star}<div><b>+${x.stars*3}% on everything</b><p>3% for every right answer, for good. Bigger yards keep it too.</p></div></div>${n.filter(Boolean).map(e=>`<div class="rule"><b>${qe(e[2])}</b>${qe(e[5])}</div>`).join("")}<div class="rule q">${t<vn.length?`${vn.length-t} still to learn. Answer whoever turns up in your yard.`:"You know the lot."}</div>`)},set(){return oi("Menu",`<div class="row"><div><b>How to play</b><p>A look round the screen, about a minute</p></div><button class="btn y" data-a="look">Show me</button></div><div class="row"><div><b>Leave the yard</b><p>Back to your training. It keeps earning.</p></div><button class="btn w" data-a="quit">Leave</button></div><div class="row"><div><b>Sound</b><p>Coins, horns and engines</p></div><button class="btn ${x.snd?"":"off"}" data-a="snd">${x.snd?"On":"Off"}</button></div><div class="big"><h3>What do you think of it?</h3><p>This is an early sample. Give it a score and send it to whoever sent you the link.</p><div class="st5">${[1,2,3,4,5].map(n=>`<button class="${x.score>=n?"on":""}" data-a="score:${n}" aria-label="${n} out of 5">${n}</button>`).join("")}</div><button class="btn wide ${x.score?"":"off"}" data-a="share">Send my score</button></div><div class="row"><div><b>Start again</b><p>Wipes this game</p></div><button class="btn w" data-a="wipe">${Li?"Tap again":"Wipe it"}</button></div>`)}};function me(n,t){let e=t&&ot(".sb")?ot(".sb").scrollTop:0;t||(Li=0),Ne=n;let i=t&&ot("#sheet .sh");ot("#sheet").innerHTML=np[n](),i&&(ot("#sheet .sh").style.animation="none",ot("#sheet .shade").style.animation="none"),e&&(ot(".sb").scrollTop=e)}function ip(){let n=Math.round(x.t/60);return`The Yard: ${x.score}/5. Played ${n} min on ${x.days.length} ${x.days.length===1?"day":"different days"}. Got to ${Ci[x.site%3].n}, ${In[x.tier].n.toLowerCase()}, ${Ni()} bays. ${x.n.con} contracts, ${x.n.right} answers right, ${x.n.wrong} wrong, ${x.n.tb} bits of trouble sorted.`}var Kh=()=>ot(".call.send:not([hidden]) b"),ds=[{at:Kh,t:"This is your first van. Tap it to send it out.",ok:()=>x.n.sent>0},{at:()=>0,t:"It's off to Bath. When it gets back, you get paid.",ok:()=>x.life>0},{at:()=>x.cash>=js(x,0,1)?ot('[data-up="0"]'):Kh(),t:()=>x.cash>=js(x,0,1)?"Spend it here. Every level makes the van earn more.":"Send it again. You need a bit more money.",ok:()=>x.r[0].l>=3},{at:()=>x.cash<60?Kh():ot(Ne==="team"?'#sheet [data-a="hire:0"]':".nav [data-a=team]"),t:()=>x.cash<60?`Save up \xA360 to hire a driver. You've got ${Kt(x.cash)}.`:Ne==="team"?"Hire Kyle. Then the van runs on its own.":"You can afford a driver. Open Team.",ok:()=>x.r[0].d>0}],Vf=[["insp",()=>ot(".call.insp:not([hidden]) b"),"Every lorry needs a safety inspection now and then. Tap it to get it done."],["vis",()=>Tt&&!Tt.vip&&!Tt.tb&&!Tt.bx&&!Tt.con&&ot(".vis span"),"Someone wants a word. Get the answer right and you earn double for a minute."],["vip",()=>Tt&&Tt.vip&&ot(".vis span"),"Free money. Tap it before it goes."],["trb",()=>Tt&&Tt.tb&&ot(".vis span"),"Something's gone wrong. Tap here and decide what to do."],["box",()=>Tt&&Tt.bx&&ot(".vis span"),"A pallet's gone over. Tap each box on the ground to pick it up."],["bay",()=>!x.r[1].l&&x.r[0].d&&x.cash>=de[1].c0&&ot('[data-up="1"]'),"You can afford a second lorry. Open bay 2."],["con",()=>x.bd&&!x.con&&!Ne&&ot(".nav [data-a=jobs]"),"Customers are offering you work. Have a look."],["ocr",()=>zn(x)>0&&ot(".ocr"),"Your DVSA score has gone up. Tap it to see why it matters."]],ze=null,Ul="";function sp(n){let t=ot("#coach"),e=!or()||document.hidden,i=null;if(x.tut<ds.length&&x.seen.intro){let f=ds[x.tut];if(f.ok()){x.tut++,x.tutT=0,x.tut===ds.length&&(x.seen.look=1,setTimeout(()=>{ge("You're up and running","The bar at the bottom tells you what to do next"),_t("step")},300),jt());return}e||(i={k:"t"+x.tut,e:f.at(),t:typeof f.t=="function"?f.t():f.t,skip:1})}else if(!e&&x.seen.intro){if(ze&&ze.tip){let f=Vf.find(y=>y[0]===ze.tip),m=f[1]();ze.left-=n,!m||ze.left<=0?(x.seen["c_"+ze.tip]=1,ze=null):i={k:"c"+ze.tip,e:m,t:f[2],tip:ze.tip,left:ze.left}}else if(!Ne&&!ot("#toast").firstChild){let f=Vf.find(m=>!x.seen["c_"+m[0]]&&m[1]());f&&(i={k:"c"+f[0],e:f[1](),t:f[2],tip:f[0],left:14})}}if(!i||Ne&&!(i.e&&i.e.closest("#sheet"))){Ul&&(Ul="",t.innerHTML=""),(!i||!i.tip)&&(ze=i&&i.tip?i:null);return}ze=i;let s=i.k+"|"+!!i.e;if(s===Ul){let f=t.querySelector("p");f.textContent!==i.t&&(f.textContent=i.t)}else Ul=s,t.innerHTML=`<div class="cb"><img src="${ai("priya")}" alt=""><p>${qe(i.t)}</p>${i.skip?'<button data-a="tutskip">Skip</button>':'<button data-a="tipok" aria-label="Close tip">OK</button>'}</div>${i.e?'<i class="hand"><svg viewBox="0 0 48 56"><path d="M17 4a5 5 0 0110 0v19l12 3.200c4 1 6 4 5.400 8L42 48c-.7 4-3.500 7-8 7H22c-4 0-6-1.500-8.200-4.500L3.500 36c-2-3 1.500-7 5-5l8.500 5z" fill="#fff" stroke="#0d1b38" stroke-width="3" stroke-linejoin="round"/></svg></i>':""}`;let r=t.querySelector(".cb"),o=innerWidth,a=innerHeight,l=r.offsetWidth,c=r.offsetHeight,h=(o-l)/2,u=a*.36;if(i.e){let f=i.e.getBoundingClientRect(),m=f.left+f.width/2,y=f.top+f.height/2,g=t.querySelector(".hand"),p=y>a*.62;g.style.transform=`translate(${Math.round(m-10)}px,${Math.round(p?f.top-54:f.bottom-6)}px)`,g.className="hand"+(p?" up":""),u=p?f.top-c-62:f.bottom+54,h=Math.max(8,Math.min(o-l-8,m-l/2)),u=Math.max(8,Math.min(a-c-8,u))}let d=`translate(${Math.round(h)}px,${Math.round(u)}px)`;r.style.transform!==d&&(r.style.transform=d)}var sr=[[".cash","Your money","The big number is what you can spend. Under it is what your hired drivers earn every second."],[".ocr","Your DVSA score","Green, amber or red, like a real operator's. Break the rules or fail a stop and it goes up. In the red, DVSA come to your yard."],[".chip.st","Right answers","Each one adds 3% to everything you earn, for good. Tap it to see what you've learned."],[()=>[...document.querySelectorAll(".tag")].filter(n=>!n.hidden&&n.style.visibility!=="hidden").pop(),"Level buttons","One for each bay. Green means you can afford it. Hold it down to keep buying."],[()=>{let n=W.v.map((i,s)=>s).filter(i=>W.v[i]&&!W.v[i].away),t=n.find(i=>W.v[i].home)??n[0]??0,e=W.v[t];if(e){let[i,s]=W.v[t].away?W.bayScr(t,3.5,1.2):W.scr(e.ax,1.4,e.az);return i<70||i>innerWidth-70||s<150||s>innerHeight-220?null:{getBoundingClientRect:()=>({left:i-62,top:s-46,right:i+62,bottom:s+46,width:124,height:92})}}},"Your lorries","They leave, deliver and come back with the money. The label shows if one is on a break, being fixed or waiting for you."],[".goal","What to do next","Always one small job, with money for doing it. Not sure what to do? Do this."],[".nav [data-a=jobs]","Contracts","Bigger jobs for one lorry. Safe is steady, Risky gets stopped by DVSA, Rush needs a quick driver. Overnight runs pay while you sleep."],[".nav [data-a=team]","Team","Hire drivers and swap them over. Some are quick, some are careful, and not everyone can drive an artic."],[".nav [data-a=yard]","Yard","Build it up to double what you earn, and buy kit that stops snow, spills and bridge strikes."],[".nav [data-a=buy]","Levels","How many levels you buy with each tap: 1, 10, up to the next big one, or as many as you can."]],ps=-1;function kl(n){let t=sr[n],e=typeof t[0]=="function"?t[0]():ot(t[0]);if(!e)return n+1<sr.length?kl(n+1):nu();ps=n;let i=e.getBoundingClientRect(),s=7,r=innerWidth,o=innerHeight,a=Math.max(3,i.left-s),l=Math.max(3,i.top-s),c=Math.min(r-3,i.right+s)-a,h=Math.min(o-3,i.bottom+s)-l,u=n===sr.length-1,d=ot(".lk");d||(sn('<div class="lk" role="dialog" aria-modal="true"><i></i><div class="lc"></div></div>'),d=ot(".lk")),d.firstElementChild.style.cssText=`left:${a}px;top:${l}px;width:${c}px;height:${h}px`;let f=d.querySelector(".lc");f.innerHTML=`<small>${n+1} of ${sr.length}</small><b>${t[1]}</b><p>${t[2]}</p><div><button class="btn w" data-a="lookx">Close</button><button class="btn" data-a="lookn">${u?"Done":"Next"}</button></div>`;let m=r>o,y=f.offsetHeight,g=f.offsetWidth,p=l+h+14;p+y>o-10&&(p=l-y-14),p<10&&(p=Math.max(10,(o-y)/2));let w=Math.max(10,Math.min(r-g-10,a+c/2-g/2));m&&p<l+h&&p+y>l&&(w=a+c+16+g<r?a+c+16:Math.max(10,a-g-16)),f.style.left=Math.round(w)+"px",f.style.top=Math.round(p)+"px",_t("tap")}function nu(){ps=-1,x.seen.look=1,sn(""),jt()}var rp=()=>sn(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic"><img src="${Fi("priya","h")}" alt=""></div><span class="nm">Priya, traffic desk</span><h3>There's a lot more going on now. Want a quick look round?</h3><p class="why">It takes about a minute. You can also find it in the menu, top right.</p><button class="btn wide" data-a="look">Show me</button><button class="btn w wide" data-a="lookx">Not now</button></div></div>`);function Gf(n,t){let e=x.r[n].l,i=bh(x,n);if(!i)return t||_t("no"),0;let s=new P;if(e)_t("up",x.r[n].l),i.look?(W.veh(n,Zs(x.r[n].l)),W.poof(s.copy(iu(n)).add(new P(3,1,0)),14,"#ffffff",1.3),_t("step"),ge(`${de[n].dn}'s got a better lorry`,`${de[n].n} earns double`)):i.step?(_t("step"),ge(`${de[n].n} earns double`,`Level ${x.r[n].l}`)):W.v[n]&&(W.v[n].hop=Math.max(W.v[n].hop,.5));else{W.bay(n,x),W.veh(n,0),W.view.n=Math.min(6,Ni()+1);let r=W.bayScr(n,0,0);for(let o=0;o<3;o++)W.poof(s.copy(iu(n)).add(new P(-3+o*3,.5,0)),10,W.dust,1.5);_t("big"),ge(`Bay ${n+1} is open`,`${de[n].n} for ${$f[n]}`)}return Ui(n),Ae(),1}var iu=n=>(W.v[n],W.bays[n].position);function Hf(n){let t=x.r[n];if(!t.con){if(t.off<0){Tt&&Tt.tb&&lu();return}if(t.off>0||t.bk>0){ge(t.off>0?`${au[t.ow]||"Off the road"}: ${un(t.off)}`:`${_n(x,n).n}'s on a break`,t.off>0?"":"45 minutes after 4 and a half hours of driving"),_t("tap");return}if(t.due){_h(x,n),_t("tool"),W.v[n].hop=1,W.poof(new P().copy(iu(n)).add(new P(4,1.5,0)),6,"#bfe8cf",.9),ge("Inspected and signed off","Back on the road"),jt();return}if(vh(x,n)){W.trip(n,t.T,0),_t("engine");return}W.v[n]&&(W.v[n].hop=1,_t("horn"))}}var fs={shut(){bn=null,Di()},in(){},team(){bn=null,me("team")},jobs(){me("jobs")},pickj(n){if(!so(x,x.bd[n]).length){_t("no");return}co=+n,me("pick")},pickn(){if(x.r.filter(n=>n.d&&!n.con).length<2){_t("no"),ge("Everyone's busy","Wait for the contract to finish");return}co="n",me("pick")},busy(){_t("no")},goc(n){if(Dh(x,co,+n)){_t("horn"),me("jobs");let t=x.con;ge(`${ee[t.dr].n}'s got the job`,`${ni[t.l][0]} to ${t.to}`),Ae(),jt()}else _t("no")},gon(n){Fh(x,+n)?(_t("horn"),me("jobs"),Ae(),jt()):_t("no")},nightget(){let n=Oh(x);n&&(us(innerWidth/2,innerHeight*.6,14),_t("big"),ge(Kt(n),"From the overnight run"),me("jobs"),Ae(),jt())},swap(n){bn=n==="x"?null:+n,me("team")},swapto(n){if(Ih(x,bn,+n)){let t=ee[bn].n,e=ee[n].n;bn=null,_t("step"),ge(`${t} and ${e} have swapped`),me("team"),Ae(),jt()}else _t("no")},yard(){me("yard")},know(){me("know")},ocrs(){me("ocrs")},kit(n){if(Wh(x,n)){_t("step"),ge(si[n].n,"In the yard now");let t=W.sched.slice();W.build(x),W.sched=t,me("yard",1),Ae(),jt()}else _t("no")},set(){me("set")},buy(){let n=[1,10,"next","max"];x.buy=n[(n.indexOf(x.buy)+1)%4],x.n.buy=(x.n.buy||0)+1,_t("tap");for(let t=0;t<6;t++)Ui(t);Ae()},goal(){let n=tr(x);if(!n)return;let t=Eh(x);if(t){let e=ot(".goal").getBoundingClientRect();us(e.right-60,e.top+20,8),_t("step"),ho(e.right-70,e.top,"+"+Kt(t)),Ae(),jt()}else if(n.go)me(n.go);else{let e=/bay (\d)/.exec(n.t);e&&W.goto(e[1]-1),_t("tap")}},hire(n){Mh(x,+n)?(_t("step"),ge(`${de[n].dn}'s on the team`,`${de[n].n} runs on its own now`),me("team",1),Ae(),jt()):_t("no")},crew(n){Sh(x,n)?(_t("step"),ge(`${Ai[n].n}'s on the team`,n==="mick"?"No more missed inspections":"10 hours of earnings while you're away"),W.people(x),me("team",1),Ae(),jt()):_t("no")},pave(){if(wh(x)){Di(),ot("#over").insertAdjacentHTML("beforeend",'<div class="flash"></div>'),setTimeout(()=>{let t=ot(".flash");t&&t.remove()},750);let n=W.sched.slice();W.dust="#e8ebee",W.build(x);for(let t=0;t<6;t++)W.bay(t,x);W.people(x),W.sched=n,_t("big"),Qh(),ge(In[x.tier].n,"Everything earns double");for(let t=0;t<6;t++)Ui(t);Ae(),jt()}else _t("no")},sell(){if(!nr(x)){_t("no");return}if(!Li){Li=1,me("yard",1);return}let n=Rh(x);Di(),ci(),W.wx="",Object.keys(W.props).forEach(t=>W.prop(t,0)),W.view.pan=0,Ol(),Jf();for(let t=0;t<6;t++)Ui(t);rr(),Bl="",Ae(),_t("big"),Qh(),ot("#over").innerHTML='<div class="flash"></div>',setTimeout(()=>sn(""),750),ge("Welcome to "+Ci[x.site%3].n,`Everything earns ${n} times more`),jt()},visit(){Yx()},qz(){if(!Pt||!Pt.seq)return;let n=no(x,Pt.seq==="inq"?"tc":1,Pt.used);Pt.used.push(n),cu(n,0,Pt)},cardok(){if(Pt&&Pt.seq&&Pt.n<3)return fs.qz();if(Pt&&Pt.seq){let n=Hh(x,Pt.right),t=Pt.right,e=n.k==="visit",i=n.ok;Pt=null,sn(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic of"><img src="${Fi(e?"officer":"tc",i?"h":"w")}" alt=""></div><span class="nm rd">${e?"DVSA visit":"Public inquiry"}: ${t} of 3</span><h3>${e?i?"That's what we wanted to see.":"We're not happy with these records.":i?"You run a tight ship. No action.":`I'm taking ${n.cut} ${n.cut===1?"lorry":"lorries"} off your licence.`}</h3><p class="why">${e?i?"Your DVSA score has dropped right back. Fewer of your lorries will get stopped.":"Your report's gone to the Traffic Commissioner. Expect a letter soon.":i?"Your score's back in the green.":`They're parked for ${un(n.secs)}. Your score comes down too, so it's a fresh start.`}</p><button class="btn wide" data-a="cardok">Back to work</button></div></div>`),_t(i?"big":"wrong"),rr(),Ae(),jt();return}Pt=null,sn(""),Ae(),x.tier===2&&!x.seen.ask&&(x.seen.ask=1,me("set"))},vip(n){let t=Math.max(50,Ii(x)*45),e=ot(".vis").getBoundingClientRect();ri(x,t),us(e.right-40,e.top+30,10),ho(e.right-60,e.top+70,"+"+Kt(t)),_t("step"),ci()},snd(){x.snd=x.snd?0:1,qh(!!x.snd),x.snd&&_t("coin"),me("set",1),jt()},score(n){x.score=+n,me("set",1),jt()},async share(){if(!x.score){_t("no");return}let n=ip();try{if(navigator.share){await navigator.share({text:n});return}}catch(t){if(t&&t.name==="AbortError")return}try{await navigator.clipboard.writeText(n),ge("Copied","Paste it in a message")}catch{prompt("Copy this:",n)}},look(){Di(),Pt=null,kl(0)},lookn(){ps+1<sr.length?kl(ps+1):nu()},lookx(){nu()},tutskip(){x.tut=99,x.seen.look=1,ze=null,jt(),_t("tap")},tipok(){ze&&ze.tip&&(x.seen["c_"+ze.tip]=1),ze=null,_t("tap")},quit(){jt(),location.href="../index.html#today"},wipe(){if(!Li){Li=1,me("set",1);return}x=Ks(),Pt=null,Object.keys(W.props).forEach(n=>W.prop(n,0)),W.wx="",x.last=Date.now(),ou(),Di(),ci(),W.view.pan=0,Ol();for(let n=0;n<6;n++)Ui(n);rr(),Bl="",Ae(),jt(),op()},start(){sn(""),x.seen.intro=1,x.tut===void 0&&(x.tut=0),jt()},home(){let n=x.pend||0;x.pend=0,sn(""),!x.seen.look&&x.tut>=ds.length&&setTimeout(()=>{or()&&!Pt&&rp()},900),n&&(ri(x,n),us(innerWidth/2,innerHeight/2,16),_t("step")),jt()}},op=()=>sn(`<div class="shade mid"><div class="cd" role="dialog" aria-modal="true"><div class="pic"><img src="${Fi("priya","h")}" alt=""></div><span class="nm">Priya, traffic desk</span><h3>So this is it. One van, one shed and a lot of mud.</h3><p class="why">Get lorries on the road, build the yard up, and keep it legal. It carries on earning when you put your phone down.</p><button class="btn wide" data-a="start">Show me how</button></div></div>`);function su(n){if(n<60&&!x.pend)return;let t=n<60?{v:1e-9,sec:n,park:0}:Ch(x,n);W.sched=[];for(let e=0;e<6;e++)Yf(e);x.con&&x.con.hold&&zl(),Tt&&Tt.bx&&(ci(1),W.prop("boxes",0),Il(x,0,6)),!(t.v<=0)&&(x.pend=(x.pend||0)+t.v,jt(),Di(),Pt=null,sn(`<div class="shade mid"><div class="cd hero" role="dialog" aria-modal="true"><h3>While you were away</h3><div class="n">${Kt(x.pend)}</div><p>${n<60?"You hadn't collected this yet":`${kx(t.sec)} of work, at a quieter pace without you`}${t.full?`. ${x.priya?"10 hours is the most they'll do without you.":"They stop after 2 hours. Priya can keep them going for 10."}`:"."}${t.park?` ${t.park===1?"One lorry":t.park+" lorries"} parked up when the inspection ran out. Mick would sort that.`:""}</p><button class="btn wide" data-a="home">Collect</button></div></div>`))}function Kx(){let n=ot("#cv"),t=null;n.addEventListener("pointerdown",o=>{lo(),t={x:o.clientX,y:o.clientY,p:W.view.pan,m:0};try{n.setPointerCapture(o.pointerId)}catch{}}),n.addEventListener("pointermove",o=>{if(!t)return;let a=o.clientY-t.y;!t.m&&Math.hypot(a,o.clientX-t.x)>9&&(t.m=1),t.m&&(W.drag=1,W.view.pan=t.p-a*W.upp/Math.sin(44*Math.PI/180))});let e=o=>{if(!t)return;let a=t.m;if(t=null,W.drag=0,a||o.type==="pointercancel")return;let l=Tt&&Tt.bx?W.boxNear(o.clientX,o.clientY):-1;if(l>=0){Wx(l);return}let c=W.hit(o.clientX,o.clientY);c<0&&(c=W.near(o.clientX,o.clientY)),c>=0&&Hf(c)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e),n.addEventListener("wheel",o=>{W.view.pan+=o.deltaY*W.upp,o.preventDefault()},{passive:!1});let i=0,s=0,r=()=>{clearTimeout(i),clearInterval(s),i=s=0};ot("#tags").addEventListener("pointerdown",o=>{let a=o.target.closest("[data-up]");if(lo(),!a)return;let l=+a.dataset.up;Dl=0,r(),x.r[l].l&&(i=setTimeout(()=>{s=setInterval(()=>{Dl=1,Gf(l,1)||r()},115)},380))}),["pointerup","pointercancel","blur"].forEach(o=>addEventListener(o,r)),document.addEventListener("click",o=>{lo();let a=o.target.closest("[data-up],[data-call],[data-ans],[data-a]");if(!a)return;let l=a.dataset;if(l.up!==void 0){if(Dl){Dl=0;return}Gf(+l.up)}else if(l.call!==void 0)Hf(+l.call);else if(l.ans!==void 0)Zx(+l.ans);else{let[c,h]=l.a.split(":");["team","yard","know","set","shut","start","jobs","pickj","pickn","swap","ocrs","qz","look"].includes(c)&&_t("tap"),fs[c]&&fs[c](h)}}),document.addEventListener("gesturestart",o=>o.preventDefault()),document.addEventListener("contextmenu",o=>o.preventDefault()),addEventListener("keydown",o=>{o.key==="Escape"&&Di()}),addEventListener("resize",()=>{ap(),ps>=0&&kl(ps)}),addEventListener("pagehide",jt),document.addEventListener("visibilitychange",()=>{document.hidden?(jt(),kf()):(lo(),ou())}),n.addEventListener("webglcontextlost",o=>{o.preventDefault(),jt(),setTimeout(()=>location.reload(),300)})}function ap(){let n=innerWidth,t=innerHeight,e=t<480&&n>t;W.pads.t=e?20:(ot("#hud").getBoundingClientRect().bottom||70)+8,W.pads.b=e?20:ot("#dock").getBoundingClientRect().height+14,W.size(n,t)}function lp(n){let t=Math.min(n,60);for(;t>0;){let e=Math.min(.2,t);xh(x,e,Vx),t-=e}if(x.con&&x.con.hold&&W.sched[x.con.i]&&(W.sched[x.con.i].t0+=n),W.step(Math.min(n,.1)+Math.max(0,n-.1)),Qf(),Tt&&!Pt)if((!Tt.bx||!Ne&&or())&&(Tt.t-=n),Tt.bx){let e=`Tap the boxes: ${Math.max(0,Math.ceil(Tt.t))}`,i=ot(".vis i");i&&i.textContent!==e&&(i.textContent=e),Tt.t<=0&&jf()}else(Tt.t<=0||Tt.con&&!(x.con&&x.con.hold)||Tt.tb&&!x.tb)&&ci();else if(!Tt&&!Pt&&x.con&&x.con.hold&&!ot("#over").firstChild)zl();else if(!Tt&&!Pt&&x.tb&&or())(x.tb.i<0||!x.r[x.tb.i].on)&&(x.tb.k!=="boxes"||!Ne)&&Kf();else if(!Tt&&!Pt&&!Ne&&or()&&x.seen.intro&&zh(x)){let e=Vh(x);e&&e.saved&&(ge({snow:"Snow, but the yard's gritted",bridge:"Low bridge missed",spill:"Diesel leak soaked up",theft:"Thieves gave up"}[e.k],`${si[e.saved].n} paid off`),_t("step")),jt()}else!Tt&&!Pt&&!x.con&&!(x.tut<ds.length)&&x.evT<=0&&x.seen.intro&&!ot("#over").firstChild&&tp()}function cp(n){qf&&requestAnimationFrame(cp);let t=Date.now(),e=Nl?(t-Nl)/1e3:0;Nl=t,e<0&&(e=0),e>60&&(su(e),e=0),ru(e),e&&e<.5&&hs[1]>=0&&(hs[0]+=e,hs[1]++,hs[1]>150&&(hs[0]/hs[1]>.034&&W.lower(),hs=[0,x.t<400?0:-1]))}function ru(n){lp(n),sp(n),W.look(n),W.draw(),tu(),ir+=(x.cash-ir)*Math.min(1,n*9),Math.abs(x.cash-ir)<Math.max(.5,x.cash*.002)&&(ir=x.cash);let t=Kt(ir),e=ot("#mn");if(e.textContent!==t&&(e.textContent=t),Zh+=n,Zh>.12||!n){Zh=0;for(let l=0;l<6;l++)Ui(l);Ae();let i=yl(x),s=i?Kt(i)+" a second":"Hire a driver to earn on its own",r=ot("#ps"),o=i?s:"";r.textContent!==o&&(r.textContent=o);let a=ot(".boost");if(x.boost>0){a||(a=Vn('<div class="boost"></div>'),ot("#bst").append(a));let l="Double money "+Math.ceil(x.boost)+" s";a.textContent!==l&&(a.textContent=l)}else a&&a.remove();if(!x.con&&(!x.bd||x.bdDay!==jh())&&Ph(x,jh())&&(_t("ping"),ge(x.n.con?"New contracts are in":"Your first contracts are in","Pick one of three"),lr()),Ne==="jobs"&&x.con){let l=ot("#cst");if(l){let c=ep();l.textContent!==c&&(l.textContent=c);let h=ot(".jb u");h&&(h.style.width=x.con.p/x.con.D*100+"%")}}else Ne==="jobs"&&ot("#bdt")&&(ot("#bdt").textContent=un(x.bdT));if(x.night&&!x.night.told&&Pi(x)&&(x.night.told=1,_t("ping"),ge(`${ee[x.night.dr].n} is back from ${x.night.to}`,"Collect it in Contracts"),lr()),Ne==="team"&&bn===null||Ne==="yard"){let l=x.r.map((c,h)=>x.cash>=ss[h]?1:0).join("")+["mick","priya"].map(c=>x.cash>=Ai[c].c?1:0).join("")+(In[x.tier+1]&&x.cash>=In[x.tier+1].c?1:0)+Object.keys(si).map(c=>x.cash>=ao(x,c)?1:0).join("");if(l!==fs.k){let c=fs.k;fs.k=l,c&&me(Ne,1)}}}Yh+=n,Yh>5&&(Yh=0,jt())}async function jx(){try{let n=await fetch("version.json?"+Date.now(),{cache:"no-store"}),t=n.ok&&(await n.json()).v,e=document.querySelector('script[src^="app.js"]').src.split("v=")[1];t&&e&&t!==e&&sessionStorage.getItem("tt_yv")!==t&&!Pt&&(sessionStorage.setItem("tt_yv",t),jt(),location.reload())}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||setTimeout(jx,500)});async function Qx(){try{await Promise.race([document.fonts.load("900 64px Rubik"),new Promise(e=>setTimeout(e,2500))])}catch{}x=zx();let n=!x;x||(x=Ks(),x.last=Date.now()),ou(),qh(!!x.snd);try{W=new ul(ot("#cv"))}catch{ot("#splash").innerHTML=`<div style="padding:24px;font-size:18px;font-weight:600">This phone can't show the 3D yard. Try another browser.</div>`;return}Jf(),rr(),W.site(Ci[x.site%3].sky),Ae();for(let e=0;e<6;e++)Ui(e);Ol(),ap(),W.look(0,1),Kx();let t=(Date.now()-x.last)/1e3;x.seen.intro?(x.tut===void 0&&(x.tut=x.r[0].d?99:x.n.sent?2:0),su(t),!x.seen.look&&x.tut>=ds.length&&or()&&(x.con&&x.con.hold||rp())):op(),x.con&&x.con.hold&&!Tt&&zl(),jt(),Nl=Date.now(),window.__yard={TRB:Ke,CARDS:vn,ask:cu,boxAt(){let e=W.props.boxes;return e?e.children.filter(i=>i.visible).map(i=>W.scr(i.position.x,.5,i.position.z)):[]},get card(){return Pt},get vis(){return Tt},scene:Qf,troubled:Kf,openTr:lu,coach:sp,LOOK_:sr,TU:ds,reset(){Pt=null,ps=-1,sn(""),Di(),ci(),Object.keys(W.props).forEach(e=>W.prop(e,0))},get s(){return x},set s(e){x=e},Y:W,G:$h,tock:ru,step:lp,world:Ol,visit:tp,open:me,back:su,report:ip,stop(){qf=!1},upd:Ui,A:fs},ru(0),requestAnimationFrame(()=>{ot("#splash").classList.add("go"),setTimeout(()=>ot("#splash")&&ot("#splash").remove(),600),requestAnimationFrame(cp)})}Qx();})();
