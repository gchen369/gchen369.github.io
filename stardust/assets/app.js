(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var tc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function nc(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var jr={},ic=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then},Fx={},Yt={};let za;const rc=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];Yt.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17};Yt.getSymbolTotalCodewords=function(e){return rc[e]};Yt.getBCHDigit=function(i){let e=0;for(;i!==0;)e++,i>>>=1;return e};Yt.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');za=e};Yt.isKanjiModeEnabled=function(){return typeof za<"u"};Yt.toSJIS=function(e){return za(e)};var Xs={};(function(i){i.L={bit:1},i.M={bit:0},i.Q={bit:3},i.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return i.L;case"m":case"medium":return i.M;case"q":case"quartile":return i.Q;case"h":case"high":return i.H;default:throw new Error("Unknown EC Level: "+t)}}i.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4},i.from=function(n,r){if(i.isValid(n))return n;try{return e(n)}catch{return r}}})(Xs);function yx(){this.buffer=[],this.length=0}yx.prototype={get:function(i){const e=Math.floor(i/8);return(this.buffer[e]>>>7-i%8&1)===1},put:function(i,e){for(let t=0;t<e;t++)this.putBit((i>>>e-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(i){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),i&&(this.buffer[e]|=128>>>this.length%8),this.length++}};var sc=yx;function Kr(i){if(!i||i<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=i,this.data=new Uint8Array(i*i),this.reservedBit=new Uint8Array(i*i)}Kr.prototype.set=function(i,e,t,n){const r=i*this.size+e;this.data[r]=t,n&&(this.reservedBit[r]=!0)};Kr.prototype.get=function(i,e){return this.data[i*this.size+e]};Kr.prototype.xor=function(i,e,t){this.data[i*this.size+e]^=t};Kr.prototype.isReserved=function(i,e){return this.reservedBit[i*this.size+e]};var oc=Kr,Mx={};(function(i){const e=Yt.getSymbolSize;i.getRowColCoords=function(n){if(n===1)return[];const r=Math.floor(n/7)+2,s=e(n),o=s===145?26:Math.ceil((s-13)/(2*r-2))*2,a=[s-7];for(let x=1;x<r-1;x++)a[x]=a[x-1]-o;return a.push(6),a.reverse()},i.getPositions=function(n){const r=[],s=i.getRowColCoords(n),o=s.length;for(let a=0;a<o;a++)for(let x=0;x<o;x++)a===0&&x===0||a===0&&x===o-1||a===o-1&&x===0||r.push([s[a],s[x]]);return r}})(Mx);var wx={};const ac=Yt.getSymbolSize,f0=7;wx.getPositions=function(e){const t=ac(e);return[[0,0],[t-f0,0],[0,t-f0]]};var Sx={};(function(i){i.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};i.isValid=function(r){return r!=null&&r!==""&&!isNaN(r)&&r>=0&&r<=7},i.from=function(r){return i.isValid(r)?parseInt(r,10):void 0},i.getPenaltyN1=function(r){const s=r.size;let o=0,a=0,x=0,d=null,l=null;for(let c=0;c<s;c++){a=x=0,d=l=null;for(let u=0;u<s;u++){let f=r.get(c,u);f===d?a++:(a>=5&&(o+=e.N1+(a-5)),d=f,a=1),f=r.get(u,c),f===l?x++:(x>=5&&(o+=e.N1+(x-5)),l=f,x=1)}a>=5&&(o+=e.N1+(a-5)),x>=5&&(o+=e.N1+(x-5))}return o},i.getPenaltyN2=function(r){const s=r.size;let o=0;for(let a=0;a<s-1;a++)for(let x=0;x<s-1;x++){const d=r.get(a,x)+r.get(a,x+1)+r.get(a+1,x)+r.get(a+1,x+1);(d===4||d===0)&&o++}return o*e.N2},i.getPenaltyN3=function(r){const s=r.size;let o=0,a=0,x=0;for(let d=0;d<s;d++){a=x=0;for(let l=0;l<s;l++)a=a<<1&2047|r.get(d,l),l>=10&&(a===1488||a===93)&&o++,x=x<<1&2047|r.get(l,d),l>=10&&(x===1488||x===93)&&o++}return o*e.N3},i.getPenaltyN4=function(r){let s=0;const o=r.data.length;for(let x=0;x<o;x++)s+=r.data[x];return Math.abs(Math.ceil(s*100/o/5)-10)*e.N4};function t(n,r,s){switch(n){case i.Patterns.PATTERN000:return(r+s)%2===0;case i.Patterns.PATTERN001:return r%2===0;case i.Patterns.PATTERN010:return s%3===0;case i.Patterns.PATTERN011:return(r+s)%3===0;case i.Patterns.PATTERN100:return(Math.floor(r/2)+Math.floor(s/3))%2===0;case i.Patterns.PATTERN101:return r*s%2+r*s%3===0;case i.Patterns.PATTERN110:return(r*s%2+r*s%3)%2===0;case i.Patterns.PATTERN111:return(r*s%3+(r+s)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}i.applyMask=function(r,s){const o=s.size;for(let a=0;a<o;a++)for(let x=0;x<o;x++)s.isReserved(x,a)||s.xor(x,a,t(r,x,a))},i.getBestMask=function(r,s){const o=Object.keys(i.Patterns).length;let a=0,x=1/0;for(let d=0;d<o;d++){s(d),i.applyMask(d,r);const l=i.getPenaltyN1(r)+i.getPenaltyN2(r)+i.getPenaltyN3(r)+i.getPenaltyN4(r);i.applyMask(d,r),l<x&&(x=l,a=d)}return a}})(Sx);var qs={};const Jn=Xs,rs=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],ss=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];qs.getBlocksCount=function(e,t){switch(t){case Jn.L:return rs[(e-1)*4+0];case Jn.M:return rs[(e-1)*4+1];case Jn.Q:return rs[(e-1)*4+2];case Jn.H:return rs[(e-1)*4+3];default:return}};qs.getTotalCodewordsCount=function(e,t){switch(t){case Jn.L:return ss[(e-1)*4+0];case Jn.M:return ss[(e-1)*4+1];case Jn.Q:return ss[(e-1)*4+2];case Jn.H:return ss[(e-1)*4+3];default:return}};var bx={},$s={};const Hr=new Uint8Array(512),zs=new Uint8Array(256);(function(){let e=1;for(let t=0;t<255;t++)Hr[t]=e,zs[e]=t,e<<=1,e&256&&(e^=285);for(let t=255;t<512;t++)Hr[t]=Hr[t-255]})();$s.log=function(e){if(e<1)throw new Error("log("+e+")");return zs[e]};$s.exp=function(e){return Hr[e]};$s.mul=function(e,t){return e===0||t===0?0:Hr[zs[e]+zs[t]]};(function(i){const e=$s;i.mul=function(n,r){const s=new Uint8Array(n.length+r.length-1);for(let o=0;o<n.length;o++)for(let a=0;a<r.length;a++)s[o+a]^=e.mul(n[o],r[a]);return s},i.mod=function(n,r){let s=new Uint8Array(n);for(;s.length-r.length>=0;){const o=s[0];for(let x=0;x<r.length;x++)s[x]^=e.mul(r[x],o);let a=0;for(;a<s.length&&s[a]===0;)a++;s=s.slice(a)}return s},i.generateECPolynomial=function(n){let r=new Uint8Array([1]);for(let s=0;s<n;s++)r=i.mul(r,new Uint8Array([1,e.exp(s)]));return r}})(bx);const Tx=bx;function Ha(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}Ha.prototype.initialize=function(e){this.degree=e,this.genPoly=Tx.generateECPolynomial(this.degree)};Ha.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");const t=new Uint8Array(e.length+this.degree);t.set(e);const n=Tx.mod(t,this.genPoly),r=this.degree-n.length;if(r>0){const s=new Uint8Array(this.degree);return s.set(n,r),s}return n};var xc=Ha,Px={},li={},Ga={};Ga.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40};var vn={};const Rx="[0-9]+",lc="[A-Z $%*+\\-./:]+";let Xr="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";Xr=Xr.replace(/u/g,"\\u");const cc="(?:(?![A-Z0-9 $%*+\\-./:]|"+Xr+`)(?:.|[\r
]))+`;vn.KANJI=new RegExp(Xr,"g");vn.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");vn.BYTE=new RegExp(cc,"g");vn.NUMERIC=new RegExp(Rx,"g");vn.ALPHANUMERIC=new RegExp(lc,"g");const dc=new RegExp("^"+Xr+"$"),uc=new RegExp("^"+Rx+"$"),fc=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");vn.testKanji=function(e){return dc.test(e)};vn.testNumeric=function(e){return uc.test(e)};vn.testAlphanumeric=function(e){return fc.test(e)};(function(i){const e=Ga,t=vn;i.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},i.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},i.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},i.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},i.MIXED={bit:-1},i.getCharCountIndicator=function(s,o){if(!s.ccBits)throw new Error("Invalid mode: "+s);if(!e.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?s.ccBits[0]:o<27?s.ccBits[1]:s.ccBits[2]},i.getBestModeForData=function(s){return t.testNumeric(s)?i.NUMERIC:t.testAlphanumeric(s)?i.ALPHANUMERIC:t.testKanji(s)?i.KANJI:i.BYTE},i.toString=function(s){if(s&&s.id)return s.id;throw new Error("Invalid mode")},i.isValid=function(s){return s&&s.bit&&s.ccBits};function n(r){if(typeof r!="string")throw new Error("Param is not a string");switch(r.toLowerCase()){case"numeric":return i.NUMERIC;case"alphanumeric":return i.ALPHANUMERIC;case"kanji":return i.KANJI;case"byte":return i.BYTE;default:throw new Error("Unknown mode: "+r)}}i.from=function(s,o){if(i.isValid(s))return s;try{return n(s)}catch{return o}}})(li);(function(i){const e=Yt,t=qs,n=Xs,r=li,s=Ga,o=7973,a=e.getBCHDigit(o);function x(u,f,m){for(let E=1;E<=40;E++)if(f<=i.getCapacity(E,m,u))return E}function d(u,f){return r.getCharCountIndicator(u,f)+4}function l(u,f){let m=0;return u.forEach(function(E){const p=d(E.mode,f);m+=p+E.getBitsLength()}),m}function c(u,f){for(let m=1;m<=40;m++)if(l(u,m)<=i.getCapacity(m,f,r.MIXED))return m}i.from=function(f,m){return s.isValid(f)?parseInt(f,10):m},i.getCapacity=function(f,m,E){if(!s.isValid(f))throw new Error("Invalid QR Code version");typeof E>"u"&&(E=r.BYTE);const p=e.getSymbolTotalCodewords(f),h=t.getTotalCodewordsCount(f,m),y=(p-h)*8;if(E===r.MIXED)return y;const A=y-d(E,f);switch(E){case r.NUMERIC:return Math.floor(A/10*3);case r.ALPHANUMERIC:return Math.floor(A/11*2);case r.KANJI:return Math.floor(A/13);case r.BYTE:default:return Math.floor(A/8)}},i.getBestVersionForData=function(f,m){let E;const p=n.from(m,n.M);if(Array.isArray(f)){if(f.length>1)return c(f,p);if(f.length===0)return 1;E=f[0]}else E=f;return x(E.mode,E.getLength(),p)},i.getEncodedBits=function(f){if(!s.isValid(f)||f<7)throw new Error("Invalid QR Code version");let m=f<<12;for(;e.getBCHDigit(m)-a>=0;)m^=o<<e.getBCHDigit(m)-a;return f<<12|m}})(Px);var Lx={};const Xo=Yt,kx=1335,hc=21522,h0=Xo.getBCHDigit(kx);Lx.getEncodedBits=function(e,t){const n=e.bit<<3|t;let r=n<<10;for(;Xo.getBCHDigit(r)-h0>=0;)r^=kx<<Xo.getBCHDigit(r)-h0;return(n<<10|r)^hc};var Ix={};const pc=li;function or(i){this.mode=pc.NUMERIC,this.data=i.toString()}or.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)};or.prototype.getLength=function(){return this.data.length};or.prototype.getBitsLength=function(){return or.getBitsLength(this.data.length)};or.prototype.write=function(e){let t,n,r;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),r=parseInt(n,10),e.put(r,10);const s=this.data.length-t;s>0&&(n=this.data.substr(t),r=parseInt(n,10),e.put(r,s*3+1))};var mc=or;const Ec=li,Js=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function ar(i){this.mode=Ec.ALPHANUMERIC,this.data=i}ar.getBitsLength=function(e){return 11*Math.floor(e/2)+6*(e%2)};ar.prototype.getLength=function(){return this.data.length};ar.prototype.getBitsLength=function(){return ar.getBitsLength(this.data.length)};ar.prototype.write=function(e){let t;for(t=0;t+2<=this.data.length;t+=2){let n=Js.indexOf(this.data[t])*45;n+=Js.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(Js.indexOf(this.data[t]),6)};var gc=ar;const Cc=li;function xr(i){this.mode=Cc.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}xr.getBitsLength=function(e){return e*8};xr.prototype.getLength=function(){return this.data.length};xr.prototype.getBitsLength=function(){return xr.getBitsLength(this.data.length)};xr.prototype.write=function(i){for(let e=0,t=this.data.length;e<t;e++)i.put(this.data[e],8)};var Ac=xr;const vc=li,Bc=Yt;function lr(i){this.mode=vc.KANJI,this.data=i}lr.getBitsLength=function(e){return e*13};lr.prototype.getLength=function(){return this.data.length};lr.prototype.getBitsLength=function(){return lr.getBitsLength(this.data.length)};lr.prototype.write=function(i){let e;for(e=0;e<this.data.length;e++){let t=Bc.toSJIS(this.data[e]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),i.put(t,13)}};var _c=lr,Ux={exports:{}};(function(i){var e={single_source_shortest_paths:function(t,n,r){var s={},o={};o[n]=0;var a=e.PriorityQueue.make();a.push(n,0);for(var x,d,l,c,u,f,m,E,p;!a.empty();){x=a.pop(),d=x.value,c=x.cost,u=t[d]||{};for(l in u)u.hasOwnProperty(l)&&(f=u[l],m=c+f,E=o[l],p=typeof o[l]>"u",(p||E>m)&&(o[l]=m,a.push(l,m),s[l]=d))}if(typeof r<"u"&&typeof o[r]>"u"){var h=["Could not find a path from ",n," to ",r,"."].join("");throw new Error(h)}return s},extract_shortest_path_from_predecessor_list:function(t,n){for(var r=[],s=n;s;)r.push(s),t[s],s=t[s];return r.reverse(),r},find_path:function(t,n,r){var s=e.single_source_shortest_paths(t,n,r);return e.extract_shortest_path_from_predecessor_list(s,r)},PriorityQueue:{make:function(t){var n=e.PriorityQueue,r={},s;t=t||{};for(s in n)n.hasOwnProperty(s)&&(r[s]=n[s]);return r.queue=[],r.sorter=t.sorter||n.default_sorter,r},default_sorter:function(t,n){return t.cost-n.cost},push:function(t,n){var r={value:t,cost:n};this.queue.push(r),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};i.exports=e})(Ux);var Dc=Ux.exports;(function(i){const e=li,t=mc,n=gc,r=Ac,s=_c,o=vn,a=Yt,x=Dc;function d(h){return unescape(encodeURIComponent(h)).length}function l(h,y,A){const g=[];let F;for(;(F=h.exec(A))!==null;)g.push({data:F[0],index:F.index,mode:y,length:F[0].length});return g}function c(h){const y=l(o.NUMERIC,e.NUMERIC,h),A=l(o.ALPHANUMERIC,e.ALPHANUMERIC,h);let g,F;return a.isKanjiModeEnabled()?(g=l(o.BYTE,e.BYTE,h),F=l(o.KANJI,e.KANJI,h)):(g=l(o.BYTE_KANJI,e.BYTE,h),F=[]),y.concat(A,g,F).sort(function(D,T){return D.index-T.index}).map(function(D){return{data:D.data,mode:D.mode,length:D.length}})}function u(h,y){switch(y){case e.NUMERIC:return t.getBitsLength(h);case e.ALPHANUMERIC:return n.getBitsLength(h);case e.KANJI:return s.getBitsLength(h);case e.BYTE:return r.getBitsLength(h)}}function f(h){return h.reduce(function(y,A){const g=y.length-1>=0?y[y.length-1]:null;return g&&g.mode===A.mode?(y[y.length-1].data+=A.data,y):(y.push(A),y)},[])}function m(h){const y=[];for(let A=0;A<h.length;A++){const g=h[A];switch(g.mode){case e.NUMERIC:y.push([g,{data:g.data,mode:e.ALPHANUMERIC,length:g.length},{data:g.data,mode:e.BYTE,length:g.length}]);break;case e.ALPHANUMERIC:y.push([g,{data:g.data,mode:e.BYTE,length:g.length}]);break;case e.KANJI:y.push([g,{data:g.data,mode:e.BYTE,length:d(g.data)}]);break;case e.BYTE:y.push([{data:g.data,mode:e.BYTE,length:d(g.data)}])}}return y}function E(h,y){const A={},g={start:{}};let F=["start"];for(let _=0;_<h.length;_++){const D=h[_],T=[];for(let v=0;v<D.length;v++){const B=D[v],P=""+_+v;T.push(P),A[P]={node:B,lastCount:0},g[P]={};for(let L=0;L<F.length;L++){const S=F[L];A[S]&&A[S].node.mode===B.mode?(g[S][P]=u(A[S].lastCount+B.length,B.mode)-u(A[S].lastCount,B.mode),A[S].lastCount+=B.length):(A[S]&&(A[S].lastCount=B.length),g[S][P]=u(B.length,B.mode)+4+e.getCharCountIndicator(B.mode,y))}}F=T}for(let _=0;_<F.length;_++)g[F[_]].end=0;return{map:g,table:A}}function p(h,y){let A;const g=e.getBestModeForData(h);if(A=e.from(y,g),A!==e.BYTE&&A.bit<g.bit)throw new Error('"'+h+'" cannot be encoded with mode '+e.toString(A)+`.
 Suggested mode is: `+e.toString(g));switch(A===e.KANJI&&!a.isKanjiModeEnabled()&&(A=e.BYTE),A){case e.NUMERIC:return new t(h);case e.ALPHANUMERIC:return new n(h);case e.KANJI:return new s(h);case e.BYTE:return new r(h)}}i.fromArray=function(y){return y.reduce(function(A,g){return typeof g=="string"?A.push(p(g,null)):g.data&&A.push(p(g.data,g.mode)),A},[])},i.fromString=function(y,A){const g=c(y,a.isKanjiModeEnabled()),F=m(g),_=E(F,A),D=x.find_path(_.map,"start","end"),T=[];for(let v=1;v<D.length-1;v++)T.push(_.table[D[v]].node);return i.fromArray(f(T))},i.rawSplit=function(y){return i.fromArray(c(y,a.isKanjiModeEnabled()))}})(Ix);const Ys=Yt,Qs=Xs,Fc=sc,yc=oc,Mc=Mx,wc=wx,qo=Sx,$o=qs,Sc=xc,Hs=Px,bc=Lx,Tc=li,eo=Ix;function Pc(i,e){const t=i.size,n=wc.getPositions(e);for(let r=0;r<n.length;r++){const s=n[r][0],o=n[r][1];for(let a=-1;a<=7;a++)if(!(s+a<=-1||t<=s+a))for(let x=-1;x<=7;x++)o+x<=-1||t<=o+x||(a>=0&&a<=6&&(x===0||x===6)||x>=0&&x<=6&&(a===0||a===6)||a>=2&&a<=4&&x>=2&&x<=4?i.set(s+a,o+x,!0,!0):i.set(s+a,o+x,!1,!0))}}function Rc(i){const e=i.size;for(let t=8;t<e-8;t++){const n=t%2===0;i.set(t,6,n,!0),i.set(6,t,n,!0)}}function Lc(i,e){const t=Mc.getPositions(e);for(let n=0;n<t.length;n++){const r=t[n][0],s=t[n][1];for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++)o===-2||o===2||a===-2||a===2||o===0&&a===0?i.set(r+o,s+a,!0,!0):i.set(r+o,s+a,!1,!0)}}function kc(i,e){const t=i.size,n=Hs.getEncodedBits(e);let r,s,o;for(let a=0;a<18;a++)r=Math.floor(a/3),s=a%3+t-8-3,o=(n>>a&1)===1,i.set(r,s,o,!0),i.set(s,r,o,!0)}function to(i,e,t){const n=i.size,r=bc.getEncodedBits(e,t);let s,o;for(s=0;s<15;s++)o=(r>>s&1)===1,s<6?i.set(s,8,o,!0):s<8?i.set(s+1,8,o,!0):i.set(n-15+s,8,o,!0),s<8?i.set(8,n-s-1,o,!0):s<9?i.set(8,15-s-1+1,o,!0):i.set(8,15-s-1,o,!0);i.set(n-8,8,1,!0)}function Ic(i,e){const t=i.size;let n=-1,r=t-1,s=7,o=0;for(let a=t-1;a>0;a-=2)for(a===6&&a--;;){for(let x=0;x<2;x++)if(!i.isReserved(r,a-x)){let d=!1;o<e.length&&(d=(e[o]>>>s&1)===1),i.set(r,a-x,d),s--,s===-1&&(o++,s=7)}if(r+=n,r<0||t<=r){r-=n,n=-n;break}}}function Uc(i,e,t){const n=new Fc;t.forEach(function(x){n.put(x.mode.bit,4),n.put(x.getLength(),Tc.getCharCountIndicator(x.mode,i)),x.write(n)});const r=Ys.getSymbolTotalCodewords(i),s=$o.getTotalCodewordsCount(i,e),o=(r-s)*8;for(n.getLengthInBits()+4<=o&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);const a=(o-n.getLengthInBits())/8;for(let x=0;x<a;x++)n.put(x%2?17:236,8);return Nc(n,i,e)}function Nc(i,e,t){const n=Ys.getSymbolTotalCodewords(e),r=$o.getTotalCodewordsCount(e,t),s=n-r,o=$o.getBlocksCount(e,t),a=n%o,x=o-a,d=Math.floor(n/o),l=Math.floor(s/o),c=l+1,u=d-l,f=new Sc(u);let m=0;const E=new Array(o),p=new Array(o);let h=0;const y=new Uint8Array(i.buffer);for(let D=0;D<o;D++){const T=D<x?l:c;E[D]=y.slice(m,m+T),p[D]=f.encode(E[D]),m+=T,h=Math.max(h,T)}const A=new Uint8Array(n);let g=0,F,_;for(F=0;F<h;F++)for(_=0;_<o;_++)F<E[_].length&&(A[g++]=E[_][F]);for(F=0;F<u;F++)for(_=0;_<o;_++)A[g++]=p[_][F];return A}function Oc(i,e,t,n){let r;if(Array.isArray(i))r=eo.fromArray(i);else if(typeof i=="string"){let d=e;if(!d){const l=eo.rawSplit(i);d=Hs.getBestVersionForData(l,t)}r=eo.fromString(i,d||40)}else throw new Error("Invalid data");const s=Hs.getBestVersionForData(r,t);if(!s)throw new Error("The amount of data is too big to be stored in a QR Code");if(!e)e=s;else if(e<s)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+s+`.
`);const o=Uc(e,t,r),a=Ys.getSymbolSize(e),x=new yc(a);return Pc(x,e),Rc(x),Lc(x,e),to(x,t,0),e>=7&&kc(x,e),Ic(x,o),isNaN(n)&&(n=qo.getBestMask(x,to.bind(null,x,t))),qo.applyMask(n,x),to(x,t,n),{modules:x,version:e,errorCorrectionLevel:t,maskPattern:n,segments:r}}Fx.create=function(e,t){if(typeof e>"u"||e==="")throw new Error("No input text");let n=Qs.M,r,s;return typeof t<"u"&&(n=Qs.from(t.errorCorrectionLevel,Qs.M),r=Hs.from(t.version),s=qo.from(t.maskPattern),t.toSJISFunc&&Ys.setToSJISFunction(t.toSJISFunc)),Oc(e,r,n,s)};var Nx={},Va={};(function(i){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let n=t.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+t);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(s){return[s,s]}))),n.length===6&&n.push("F","F");const r=parseInt(n.join(""),16);return{r:r>>24&255,g:r>>16&255,b:r>>8&255,a:r&255,hex:"#"+n.slice(0,6).join("")}}i.getOptions=function(n){n||(n={}),n.color||(n.color={});const r=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,s=n.width&&n.width>=21?n.width:void 0,o=n.scale||4;return{width:s,scale:s?4:o,margin:r,color:{dark:e(n.color.dark||"#000000ff"),light:e(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}},i.getScale=function(n,r){return r.width&&r.width>=n+r.margin*2?r.width/(n+r.margin*2):r.scale},i.getImageWidth=function(n,r){const s=i.getScale(n,r);return Math.floor((n+r.margin*2)*s)},i.qrToImageData=function(n,r,s){const o=r.modules.size,a=r.modules.data,x=i.getScale(o,s),d=Math.floor((o+s.margin*2)*x),l=s.margin*x,c=[s.color.light,s.color.dark];for(let u=0;u<d;u++)for(let f=0;f<d;f++){let m=(u*d+f)*4,E=s.color.light;if(u>=l&&f>=l&&u<d-l&&f<d-l){const p=Math.floor((u-l)/x),h=Math.floor((f-l)/x);E=c[a[p*o+h]?1:0]}n[m++]=E.r,n[m++]=E.g,n[m++]=E.b,n[m]=E.a}}})(Va);(function(i){const e=Va;function t(r,s,o){r.clearRect(0,0,s.width,s.height),s.style||(s.style={}),s.height=o,s.width=o,s.style.height=o+"px",s.style.width=o+"px"}function n(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}i.render=function(s,o,a){let x=a,d=o;typeof x>"u"&&(!o||!o.getContext)&&(x=o,o=void 0),o||(d=n()),x=e.getOptions(x);const l=e.getImageWidth(s.modules.size,x),c=d.getContext("2d"),u=c.createImageData(l,l);return e.qrToImageData(u.data,s,x),t(c,d,l),c.putImageData(u,0,0),d},i.renderToDataURL=function(s,o,a){let x=a;typeof x>"u"&&(!o||!o.getContext)&&(x=o,o=void 0),x||(x={});const d=i.render(s,o,x),l=x.type||"image/png",c=x.rendererOpts||{};return d.toDataURL(l,c.quality)}})(Nx);var Ox={};const zc=Va;function p0(i,e){const t=i.a/255,n=e+'="'+i.hex+'"';return t<1?n+" "+e+'-opacity="'+t.toFixed(2).slice(1)+'"':n}function no(i,e,t){let n=i+e;return typeof t<"u"&&(n+=" "+t),n}function Hc(i,e,t){let n="",r=0,s=!1,o=0;for(let a=0;a<i.length;a++){const x=Math.floor(a%e),d=Math.floor(a/e);!x&&!s&&(s=!0),i[a]?(o++,a>0&&x>0&&i[a-1]||(n+=s?no("M",x+t,.5+d+t):no("m",r,0),r=0,s=!1),x+1<e&&i[a+1]||(n+=no("h",o),o=0)):r++}return n}Ox.render=function(e,t,n){const r=zc.getOptions(t),s=e.modules.size,o=e.modules.data,a=s+r.margin*2,x=r.color.light.a?"<path "+p0(r.color.light,"fill")+' d="M0 0h'+a+"v"+a+'H0z"/>':"",d="<path "+p0(r.color.dark,"stroke")+' d="'+Hc(o,s,r.margin)+'"/>',l='viewBox="0 0 '+a+" "+a+'"',u='<svg xmlns="http://www.w3.org/2000/svg" '+(r.width?'width="'+r.width+'" height="'+r.width+'" ':"")+l+' shape-rendering="crispEdges">'+x+d+`</svg>
`;return typeof n=="function"&&n(null,u),u};const Gc=ic,Yo=Fx,zx=Nx,Vc=Ox;function Wa(i,e,t,n,r){const s=[].slice.call(arguments,1),o=s.length,a=typeof s[o-1]=="function";if(!a&&!Gc())throw new Error("Callback required as last argument");if(a){if(o<2)throw new Error("Too few arguments provided");o===2?(r=t,t=e,e=n=void 0):o===3&&(e.getContext&&typeof r>"u"?(r=n,n=void 0):(r=n,n=t,t=e,e=void 0))}else{if(o<1)throw new Error("Too few arguments provided");return o===1?(t=e,e=n=void 0):o===2&&!e.getContext&&(n=t,t=e,e=void 0),new Promise(function(x,d){try{const l=Yo.create(t,n);x(i(l,e,n))}catch(l){d(l)}})}try{const x=Yo.create(t,n);r(null,i(x,e,n))}catch(x){r(x)}}jr.create=Yo.create;jr.toCanvas=Wa.bind(null,zx.render);jr.toDataURL=Wa.bind(null,zx.renderToDataURL);jr.toString=Wa.bind(null,function(i,e,t){return Vc.render(i,t)});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xa="170",Wc=0,m0=1,Xc=2,Hx=1,qc=2,Tn=3,si=0,Ht=1,Pn=2,ti=0,tr=1,E0=2,g0=3,C0=4,$c=5,Ai=100,Yc=101,jc=102,Kc=103,Zc=104,Jc=200,Qc=201,ed=202,td=203,jo=204,Ko=205,nd=206,id=207,rd=208,sd=209,od=210,ad=211,xd=212,ld=213,cd=214,Zo=0,Jo=1,Qo=2,cr=3,ea=4,ta=5,na=6,ia=7,Gx=0,dd=1,ud=2,ni=0,fd=1,hd=2,pd=3,md=4,Ed=5,gd=6,Cd=7,Vx=300,dr=301,ur=302,ra=303,sa=304,js=306,Qn=1e3,_i=1001,oa=1002,dn=1003,Ad=1004,os=1005,gn=1006,io=1007,Di=1008,In=1009,Wx=1010,Xx=1011,qr=1012,qa=1013,Mi=1014,Rn=1015,Zr=1016,$a=1017,Ya=1018,fr=1020,qx=35902,$x=1021,Yx=1022,cn=1023,jx=1024,Kx=1025,nr=1026,hr=1027,Zx=1028,ja=1029,Jx=1030,Ka=1031,Za=1033,Ps=33776,Rs=33777,Ls=33778,ks=33779,aa=35840,xa=35841,la=35842,ca=35843,da=36196,ua=37492,fa=37496,ha=37808,pa=37809,ma=37810,Ea=37811,ga=37812,Ca=37813,Aa=37814,va=37815,Ba=37816,_a=37817,Da=37818,Fa=37819,ya=37820,Ma=37821,Is=36492,wa=36494,Sa=36495,Qx=36283,ba=36284,Ta=36285,Pa=36286,vd=3200,Bd=3201,_d=0,Dd=1,Zn="",yt="srgb",Er="srgb-linear",Ks="linear",at="srgb",Ri=7680,A0=519,Fd=512,yd=513,Md=514,el=515,wd=516,Sd=517,bd=518,Td=519,Ra=35044,v0="300 es",Ln=2e3,Gs=2001;class gr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ro=Math.PI/180,La=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function Pd(i,e){return(i%e+e)%e}function so(i,e,t){return(1-t)*i+t*e}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Je{constructor(e=0,t=0){Je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,n,r,s,o,a,x,d){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,x,d)}set(e,t,n,r,s,o,a,x,d){const l=this.elements;return l[0]=e,l[1]=r,l[2]=a,l[3]=t,l[4]=s,l[5]=x,l[6]=n,l[7]=o,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],x=n[6],d=n[1],l=n[4],c=n[7],u=n[2],f=n[5],m=n[8],E=r[0],p=r[3],h=r[6],y=r[1],A=r[4],g=r[7],F=r[2],_=r[5],D=r[8];return s[0]=o*E+a*y+x*F,s[3]=o*p+a*A+x*_,s[6]=o*h+a*g+x*D,s[1]=d*E+l*y+c*F,s[4]=d*p+l*A+c*_,s[7]=d*h+l*g+c*D,s[2]=u*E+f*y+m*F,s[5]=u*p+f*A+m*_,s[8]=u*h+f*g+m*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],d=e[7],l=e[8];return t*o*l-t*a*d-n*s*l+n*a*x+r*s*d-r*o*x}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],d=e[7],l=e[8],c=l*o-a*d,u=a*x-l*s,f=d*s-o*x,m=t*c+n*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/m;return e[0]=c*E,e[1]=(r*d-l*n)*E,e[2]=(a*n-r*o)*E,e[3]=u*E,e[4]=(l*t-r*x)*E,e[5]=(r*s-a*t)*E,e[6]=f*E,e[7]=(n*x-d*t)*E,e[8]=(o*t-n*s)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const x=Math.cos(s),d=Math.sin(s);return this.set(n*x,n*d,-n*(x*o+d*a)+o+e,-r*d,r*x,-r*(-d*o+x*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new qe;function tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){const i=$r("canvas");return i.style.display="block",i}const B0={};function Ur(i){i in B0||(B0[i]=!0,console.warn(i))}function Ld(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function kd(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Id(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=ir(i.r),i.g=ir(i.g),i.b=ir(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Ks:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const _0=[.64,.33,.3,.6,.15,.06],D0=[.2126,.7152,.0722],F0=[.3127,.329],y0=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),M0=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[Er]:{primaries:_0,whitePoint:F0,transfer:Ks,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:D0,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:_0,whitePoint:F0,transfer:at,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:D0,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});let Li;class Ud{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=$r("canvas")),Li.width=e.width,Li.height=e.height;const n=Li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$r("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=kn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nd=0;class nl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ao(r[o].image)):s.push(ao(r[o]))}else s=ao(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ud.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Od=0;class Pt extends gr{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=_i,r=_i,s=gn,o=Di,a=cn,x=In,d=Pt.DEFAULT_ANISOTROPY,l=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ii(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=x,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Vx;Pt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,r=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const x=e.elements,d=x[0],l=x[4],c=x[8],u=x[1],f=x[5],m=x[9],E=x[2],p=x[6],h=x[10];if(Math.abs(l-u)<.01&&Math.abs(c-E)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(c+E)<.1&&Math.abs(m+p)<.1&&Math.abs(d+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(d+1)/2,g=(f+1)/2,F=(h+1)/2,_=(l+u)/4,D=(c+E)/4,T=(m+p)/4;return A>g&&A>F?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=_/n,s=D/n):g>F?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=_/r,s=T/r):F<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),n=D/s,r=T/s),this.set(n,r,s,t),this}let y=Math.sqrt((p-m)*(p-m)+(c-E)*(c-E)+(u-l)*(u-l));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(c-E)/y,this.z=(u-l)/y,this.w=Math.acos((d+f+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zd extends gr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Pt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new nl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends zd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class il extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hd extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let x=n[r+0],d=n[r+1],l=n[r+2],c=n[r+3];const u=s[o+0],f=s[o+1],m=s[o+2],E=s[o+3];if(a===0){e[t+0]=x,e[t+1]=d,e[t+2]=l,e[t+3]=c;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=E;return}if(c!==E||x!==u||d!==f||l!==m){let p=1-a;const h=x*u+d*f+l*m+c*E,y=h>=0?1:-1,A=1-h*h;if(A>Number.EPSILON){const F=Math.sqrt(A),_=Math.atan2(F,h*y);p=Math.sin(p*_)/F,a=Math.sin(a*_)/F}const g=a*y;if(x=x*p+u*g,d=d*p+f*g,l=l*p+m*g,c=c*p+E*g,p===1-a){const F=1/Math.sqrt(x*x+d*d+l*l+c*c);x*=F,d*=F,l*=F,c*=F}}e[t]=x,e[t+1]=d,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],x=n[r+1],d=n[r+2],l=n[r+3],c=s[o],u=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+l*c+x*f-d*u,e[t+1]=x*m+l*u+d*c-a*f,e[t+2]=d*m+l*f+a*u-x*c,e[t+3]=l*m-a*c-x*u-d*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,x=Math.sin,d=a(n/2),l=a(r/2),c=a(s/2),u=x(n/2),f=x(r/2),m=x(s/2);switch(o){case"XYZ":this._x=u*l*c+d*f*m,this._y=d*f*c-u*l*m,this._z=d*l*m+u*f*c,this._w=d*l*c-u*f*m;break;case"YXZ":this._x=u*l*c+d*f*m,this._y=d*f*c-u*l*m,this._z=d*l*m-u*f*c,this._w=d*l*c+u*f*m;break;case"ZXY":this._x=u*l*c-d*f*m,this._y=d*f*c+u*l*m,this._z=d*l*m+u*f*c,this._w=d*l*c-u*f*m;break;case"ZYX":this._x=u*l*c-d*f*m,this._y=d*f*c+u*l*m,this._z=d*l*m-u*f*c,this._w=d*l*c+u*f*m;break;case"YZX":this._x=u*l*c+d*f*m,this._y=d*f*c+u*l*m,this._z=d*l*m-u*f*c,this._w=d*l*c-u*f*m;break;case"XZY":this._x=u*l*c-d*f*m,this._y=d*f*c-u*l*m,this._z=d*l*m+u*f*c,this._w=d*l*c+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],x=t[9],d=t[2],l=t[6],c=t[10],u=n+a+c;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-x)*f,this._y=(s-d)*f,this._z=(o-r)*f}else if(n>a&&n>c){const f=2*Math.sqrt(1+n-a-c);this._w=(l-x)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+d)/f}else if(a>c){const f=2*Math.sqrt(1+a-n-c);this._w=(s-d)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(x+l)/f}else{const f=2*Math.sqrt(1+c-n-a);this._w=(o-r)/f,this._x=(s+d)/f,this._y=(x+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,x=t._y,d=t._z,l=t._w;return this._x=n*l+o*a+r*d-s*x,this._y=r*l+o*x+s*a-n*d,this._z=s*l+o*d+n*x-r*a,this._w=o*l-n*a-r*x-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const x=1-a*a;if(x<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const d=Math.sqrt(x),l=Math.atan2(d,a),c=Math.sin((1-t)*l)/d,u=Math.sin(t*l)/d;return this._w=o*c+this._w*u,this._x=n*c+this._x*u,this._y=r*c+this._y*u,this._z=s*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,n=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(w0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(w0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,x=e.w,d=2*(o*r-a*n),l=2*(a*t-s*r),c=2*(s*n-o*t);return this.x=t+x*d+o*c-a*l,this.y=n+x*l+a*d-s*c,this.z=r+x*c+s*l-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,x=t.z;return this.x=r*x-s*a,this.y=s*o-n*x,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xo.copy(this).projectOnVector(e),this.sub(xo)}reflect(e){return this.sub(xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xo=new J,w0=new Jr;class Qr{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(s,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),as.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),as.copy(n.boundingBox)),as.applyMatrix4(e.matrixWorld),this.union(as)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),xs.subVectors(this.max,Fr),ki.subVectors(e.a,Fr),Ii.subVectors(e.b,Fr),Ui.subVectors(e.c,Fr),Gn.subVectors(Ii,ki),Vn.subVectors(Ui,Ii),di.subVectors(ki,Ui);let t=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-di.z,di.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,di.z,0,-di.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-di.y,di.x,0];return!lo(t,ki,Ii,Ui,xs)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,ki,Ii,Ui,xs))?!1:(ls.crossVectors(Gn,Vn),t=[ls.x,ls.y,ls.z],lo(t,ki,Ii,Ui,xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _n=[new J,new J,new J,new J,new J,new J,new J,new J],on=new J,as=new Qr,ki=new J,Ii=new J,Ui=new J,Gn=new J,Vn=new J,di=new J,Fr=new J,xs=new J,ls=new J,ui=new J;function lo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ui.fromArray(i,s);const a=r.x*Math.abs(ui.x)+r.y*Math.abs(ui.y)+r.z*Math.abs(ui.z),x=e.dot(ui),d=t.dot(ui),l=n.dot(ui);if(Math.max(-Math.max(x,d,l),Math.min(x,d,l))>a)return!1}return!0}const Gd=new Qr,yr=new J,co=new J;class Ja{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Gd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);const t=yr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(yr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(co)),this.expandByPoint(yr.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new J,uo=new J,cs=new J,Wn=new J,fo=new J,ds=new J,ho=new J;class rl{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uo.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(uo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(cs),a=Wn.dot(this.direction),x=-Wn.dot(cs),d=Wn.lengthSq(),l=Math.abs(1-o*o);let c,u,f,m;if(l>0)if(c=o*x-a,u=o*a-x,m=s*l,c>=0)if(u>=-m)if(u<=m){const E=1/l;c*=E,u*=E,f=c*(c+o*u+2*a)+u*(o*c+u+2*x)+d}else u=s,c=Math.max(0,-(o*u+a)),f=-c*c+u*(u+2*x)+d;else u=-s,c=Math.max(0,-(o*u+a)),f=-c*c+u*(u+2*x)+d;else u<=-m?(c=Math.max(0,-(-o*s+a)),u=c>0?-s:Math.min(Math.max(-s,-x),s),f=-c*c+u*(u+2*x)+d):u<=m?(c=0,u=Math.min(Math.max(-s,-x),s),f=u*(u+2*x)+d):(c=Math.max(0,-(o*s+a)),u=c>0?s:Math.min(Math.max(-s,-x),s),f=-c*c+u*(u+2*x)+d);else u=o>0?-s:s,c=Math.max(0,-(o*u+a)),f=-c*c+u*(u+2*x)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(uo).addScaledVector(cs,u),f}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);const n=Dn.dot(this.direction),r=Dn.dot(Dn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,x=n+o;return x<0?null:a<0?this.at(x,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,x;const d=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,u=this.origin;return d>=0?(n=(e.min.x-u.x)*d,r=(e.max.x-u.x)*d):(n=(e.max.x-u.x)*d,r=(e.min.x-u.x)*d),l>=0?(s=(e.min.y-u.y)*l,o=(e.max.y-u.y)*l):(s=(e.max.y-u.y)*l,o=(e.min.y-u.y)*l),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),c>=0?(a=(e.min.z-u.z)*c,x=(e.max.z-u.z)*c):(a=(e.max.z-u.z)*c,x=(e.min.z-u.z)*c),n>x||a>r)||((a>n||n!==n)&&(n=a),(x<r||r!==r)&&(r=x),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,r,s){fo.subVectors(t,e),ds.subVectors(n,e),ho.crossVectors(fo,ds);let o=this.direction.dot(ho),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,e);const x=a*this.direction.dot(ds.crossVectors(Wn,ds));if(x<0)return null;const d=a*this.direction.dot(fo.cross(Wn));if(d<0||x+d>o)return null;const l=-a*Wn.dot(ho);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,n,r,s,o,a,x,d,l,c,u,f,m,E,p){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,x,d,l,c,u,f,m,E,p)}set(e,t,n,r,s,o,a,x,d,l,c,u,f,m,E,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=x,h[2]=d,h[6]=l,h[10]=c,h[14]=u,h[3]=f,h[7]=m,h[11]=E,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ni.setFromMatrixColumn(e,0).length(),s=1/Ni.setFromMatrixColumn(e,1).length(),o=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),x=Math.cos(r),d=Math.sin(r),l=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){const u=o*l,f=o*c,m=a*l,E=a*c;t[0]=x*l,t[4]=-x*c,t[8]=d,t[1]=f+m*d,t[5]=u-E*d,t[9]=-a*x,t[2]=E-u*d,t[6]=m+f*d,t[10]=o*x}else if(e.order==="YXZ"){const u=x*l,f=x*c,m=d*l,E=d*c;t[0]=u+E*a,t[4]=m*a-f,t[8]=o*d,t[1]=o*c,t[5]=o*l,t[9]=-a,t[2]=f*a-m,t[6]=E+u*a,t[10]=o*x}else if(e.order==="ZXY"){const u=x*l,f=x*c,m=d*l,E=d*c;t[0]=u-E*a,t[4]=-o*c,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*l,t[9]=E-u*a,t[2]=-o*d,t[6]=a,t[10]=o*x}else if(e.order==="ZYX"){const u=o*l,f=o*c,m=a*l,E=a*c;t[0]=x*l,t[4]=m*d-f,t[8]=u*d+E,t[1]=x*c,t[5]=E*d+u,t[9]=f*d-m,t[2]=-d,t[6]=a*x,t[10]=o*x}else if(e.order==="YZX"){const u=o*x,f=o*d,m=a*x,E=a*d;t[0]=x*l,t[4]=E-u*c,t[8]=m*c+f,t[1]=c,t[5]=o*l,t[9]=-a*l,t[2]=-d*l,t[6]=f*c+m,t[10]=u-E*c}else if(e.order==="XZY"){const u=o*x,f=o*d,m=a*x,E=a*d;t[0]=x*l,t[4]=-c,t[8]=d*l,t[1]=u*c+E,t[5]=o*l,t[9]=f*c-m,t[2]=m*c-f,t[6]=a*l,t[10]=E*c+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Wd)}lookAt(e,t,n){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Xn.crossVectors(n,Wt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Xn.crossVectors(n,Wt)),Xn.normalize(),us.crossVectors(Wt,Xn),r[0]=Xn.x,r[4]=us.x,r[8]=Wt.x,r[1]=Xn.y,r[5]=us.y,r[9]=Wt.y,r[2]=Xn.z,r[6]=us.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],x=n[8],d=n[12],l=n[1],c=n[5],u=n[9],f=n[13],m=n[2],E=n[6],p=n[10],h=n[14],y=n[3],A=n[7],g=n[11],F=n[15],_=r[0],D=r[4],T=r[8],v=r[12],B=r[1],P=r[5],L=r[9],S=r[13],k=r[2],N=r[6],V=r[10],H=r[14],G=r[3],ae=r[7],Q=r[11],Z=r[15];return s[0]=o*_+a*B+x*k+d*G,s[4]=o*D+a*P+x*N+d*ae,s[8]=o*T+a*L+x*V+d*Q,s[12]=o*v+a*S+x*H+d*Z,s[1]=l*_+c*B+u*k+f*G,s[5]=l*D+c*P+u*N+f*ae,s[9]=l*T+c*L+u*V+f*Q,s[13]=l*v+c*S+u*H+f*Z,s[2]=m*_+E*B+p*k+h*G,s[6]=m*D+E*P+p*N+h*ae,s[10]=m*T+E*L+p*V+h*Q,s[14]=m*v+E*S+p*H+h*Z,s[3]=y*_+A*B+g*k+F*G,s[7]=y*D+A*P+g*N+F*ae,s[11]=y*T+A*L+g*V+F*Q,s[15]=y*v+A*S+g*H+F*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],x=e[9],d=e[13],l=e[2],c=e[6],u=e[10],f=e[14],m=e[3],E=e[7],p=e[11],h=e[15];return m*(+s*x*c-r*d*c-s*a*u+n*d*u+r*a*f-n*x*f)+E*(+t*x*f-t*d*u+s*o*u-r*o*f+r*d*l-s*x*l)+p*(+t*d*c-t*a*f-s*o*c+n*o*f+s*a*l-n*d*l)+h*(-r*a*l-t*x*c+t*a*u+r*o*c-n*o*u+n*x*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],d=e[7],l=e[8],c=e[9],u=e[10],f=e[11],m=e[12],E=e[13],p=e[14],h=e[15],y=c*p*d-E*u*d+E*x*f-a*p*f-c*x*h+a*u*h,A=m*u*d-l*p*d-m*x*f+o*p*f+l*x*h-o*u*h,g=l*E*d-m*c*d+m*a*f-o*E*f-l*a*h+o*c*h,F=m*c*x-l*E*x-m*a*u+o*E*u+l*a*p-o*c*p,_=t*y+n*A+r*g+s*F;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/_;return e[0]=y*D,e[1]=(E*u*s-c*p*s-E*r*f+n*p*f+c*r*h-n*u*h)*D,e[2]=(a*p*s-E*x*s+E*r*d-n*p*d-a*r*h+n*x*h)*D,e[3]=(c*x*s-a*u*s-c*r*d+n*u*d+a*r*f-n*x*f)*D,e[4]=A*D,e[5]=(l*p*s-m*u*s+m*r*f-t*p*f-l*r*h+t*u*h)*D,e[6]=(m*x*s-o*p*s-m*r*d+t*p*d+o*r*h-t*x*h)*D,e[7]=(o*u*s-l*x*s+l*r*d-t*u*d-o*r*f+t*x*f)*D,e[8]=g*D,e[9]=(m*c*s-l*E*s-m*n*f+t*E*f+l*n*h-t*c*h)*D,e[10]=(o*E*s-m*a*s+m*n*d-t*E*d-o*n*h+t*a*h)*D,e[11]=(l*a*s-o*c*s-l*n*d+t*c*d+o*n*f-t*a*f)*D,e[12]=F*D,e[13]=(l*E*r-m*c*r+m*n*u-t*E*u-l*n*p+t*c*p)*D,e[14]=(m*a*r-o*E*r-m*n*x+t*E*x+o*n*p-t*a*p)*D,e[15]=(o*c*r-l*a*r+l*n*x-t*c*x-o*n*u+t*a*u)*D,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,x=e.z,d=s*o,l=s*a;return this.set(d*o+n,d*a-r*x,d*x+r*a,0,d*a+r*x,l*a+n,l*x-r*o,0,d*x-r*a,l*x+r*o,s*x*x+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,x=t._w,d=s+s,l=o+o,c=a+a,u=s*d,f=s*l,m=s*c,E=o*l,p=o*c,h=a*c,y=x*d,A=x*l,g=x*c,F=n.x,_=n.y,D=n.z;return r[0]=(1-(E+h))*F,r[1]=(f+g)*F,r[2]=(m-A)*F,r[3]=0,r[4]=(f-g)*_,r[5]=(1-(u+h))*_,r[6]=(p+y)*_,r[7]=0,r[8]=(m+A)*D,r[9]=(p-y)*D,r[10]=(1-(u+E))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ni.set(r[0],r[1],r[2]).length();const o=Ni.set(r[4],r[5],r[6]).length(),a=Ni.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],an.copy(this);const d=1/s,l=1/o,c=1/a;return an.elements[0]*=d,an.elements[1]*=d,an.elements[2]*=d,an.elements[4]*=l,an.elements[5]*=l,an.elements[6]*=l,an.elements[8]*=c,an.elements[9]*=c,an.elements[10]*=c,t.setFromRotationMatrix(an),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ln){const x=this.elements,d=2*s/(t-e),l=2*s/(n-r),c=(t+e)/(t-e),u=(n+r)/(n-r);let f,m;if(a===Ln)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Gs)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return x[0]=d,x[4]=0,x[8]=c,x[12]=0,x[1]=0,x[5]=l,x[9]=u,x[13]=0,x[2]=0,x[6]=0,x[10]=f,x[14]=m,x[3]=0,x[7]=0,x[11]=-1,x[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ln){const x=this.elements,d=1/(t-e),l=1/(n-r),c=1/(o-s),u=(t+e)*d,f=(n+r)*l;let m,E;if(a===Ln)m=(o+s)*c,E=-2*c;else if(a===Gs)m=s*c,E=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return x[0]=2*d,x[4]=0,x[8]=0,x[12]=-u,x[1]=0,x[5]=2*l,x[9]=0,x[13]=-f,x[2]=0,x[6]=0,x[10]=E,x[14]=-m,x[3]=0,x[7]=0,x[11]=0,x[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new J,an=new mt,Vd=new J(0,0,0),Wd=new J(1,1,1),Xn=new J,us=new J,Wt=new J,S0=new mt,b0=new Jr;class Un{constructor(e=0,t=0,n=0,r=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],x=r[1],d=r[5],l=r[9],c=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(x,d)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(x,s));break;case"ZYX":this._y=Math.asin(-Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(x,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Ot(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-l,d),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return S0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return b0.setFromEuler(this),this.setFromQuaternion(b0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Qa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xd=0;const T0=new J,Oi=new Jr,Fn=new mt,fs=new J,Mr=new J,qd=new J,$d=new Jr,P0=new J(1,0,0),R0=new J(0,1,0),L0=new J(0,0,1),k0={type:"added"},Yd={type:"removed"},zi={type:"childadded",child:null},po={type:"childremoved",child:null};class Gt extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new J,t=new Un,n=new Jr,r=new J(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new qe}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(P0,e)}rotateY(e){return this.rotateOnAxis(R0,e)}rotateZ(e){return this.rotateOnAxis(L0,e)}translateOnAxis(e,t){return T0.copy(e).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(P0,e)}translateY(e){return this.translateOnAxis(R0,e)}translateZ(e){return this.translateOnAxis(L0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fs.copy(e):fs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Mr,fs,this.up):Fn.lookAt(fs,Mr,this.up),this.quaternion.setFromRotationMatrix(Fn),r&&(Fn.extractRotation(r.matrixWorld),Oi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(k0),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),po.child=e,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(k0),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,x){return a[x.uuid]===void 0&&(a[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const x=a.shapes;if(Array.isArray(x))for(let d=0,l=x.length;d<l;d++){const c=x[d];s(e.shapes,c)}else s(e.shapes,x)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let x=0,d=this.material.length;x<d;x++)a.push(s(e.materials,this.material[x]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const x=this.animations[a];r.animations.push(s(e.animations,x))}}if(t){const a=o(e.geometries),x=o(e.materials),d=o(e.textures),l=o(e.images),c=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),x.length>0&&(n.materials=x),d.length>0&&(n.textures=d),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){const x=[];for(const d in a){const l=a[d];delete l.metadata,x.push(l)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Gt.DEFAULT_UP=new J(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new J,yn=new J,mo=new J,Mn=new J,Hi=new J,Gi=new J,I0=new J,Eo=new J,go=new J,Co=new J,Ao=new gt,vo=new gt,Bo=new gt;class tn{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xn.subVectors(e,t),r.cross(xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){xn.subVectors(r,t),yn.subVectors(n,t),mo.subVectors(e,t);const o=xn.dot(xn),a=xn.dot(yn),x=xn.dot(mo),d=yn.dot(yn),l=yn.dot(mo),c=o*d-a*a;if(c===0)return s.set(0,0,0),null;const u=1/c,f=(d*x-a*l)*u,m=(o*l-a*x)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,r,s,o,a,x){return this.getBarycoord(e,t,n,r,Mn)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(s,Mn.x),x.addScaledVector(o,Mn.y),x.addScaledVector(a,Mn.z),x)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ao.setScalar(0),vo.setScalar(0),Bo.setScalar(0),Ao.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,n),Bo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ao,s.x),o.addScaledVector(vo,s.y),o.addScaledVector(Bo,s.z),o}static isFrontFacing(e,t,n,r){return xn.subVectors(n,t),yn.subVectors(e,t),xn.cross(yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),xn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return tn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Hi.subVectors(r,n),Gi.subVectors(s,n),Eo.subVectors(e,n);const x=Hi.dot(Eo),d=Gi.dot(Eo);if(x<=0&&d<=0)return t.copy(n);go.subVectors(e,r);const l=Hi.dot(go),c=Gi.dot(go);if(l>=0&&c<=l)return t.copy(r);const u=x*c-l*d;if(u<=0&&x>=0&&l<=0)return o=x/(x-l),t.copy(n).addScaledVector(Hi,o);Co.subVectors(e,s);const f=Hi.dot(Co),m=Gi.dot(Co);if(m>=0&&f<=m)return t.copy(s);const E=f*d-x*m;if(E<=0&&d>=0&&m<=0)return a=d/(d-m),t.copy(n).addScaledVector(Gi,a);const p=l*m-f*c;if(p<=0&&c-l>=0&&f-m>=0)return I0.subVectors(s,r),a=(c-l)/(c-l+(f-m)),t.copy(r).addScaledVector(I0,a);const h=1/(p+E+u);return o=E*h,a=u*h,t.copy(n).addScaledVector(Hi,o).addScaledVector(Gi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function _o(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ot{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=Pd(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=_o(o,s,e+1/3),this.g=_o(o,s,e),this.b=_o(o,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const n=sl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return et.fromWorkingColorSpace(St.copy(this),e),Math.round(Ot(St.r*255,0,255))*65536+Math.round(Ot(St.g*255,0,255))*256+Math.round(Ot(St.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(St.copy(this),t);const n=St.r,r=St.g,s=St.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let x,d;const l=(a+o)/2;if(a===o)x=0,d=0;else{const c=o-a;switch(d=l<=.5?c/(o+a):c/(2-o-a),o){case n:x=(r-s)/c+(r<s?6:0);break;case r:x=(s-n)/c+2;break;case s:x=(n-r)/c+4;break}x/=6}return e.h=x,e.s=d,e.l=l,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=yt){et.fromWorkingColorSpace(St.copy(this),e);const t=St.r,n=St.g,r=St.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(hs);const n=so(qn.h,hs.h,t),r=so(qn.s,hs.s,t),s=so(qn.l,hs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const St=new ot;ot.NAMES=sl;let jd=0;class es extends gr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ii(),this.name="",this.blending=tr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Ko,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const x=s[a];delete x.metadata,o.push(x)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ei extends es{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Gx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new J,ps=new Je;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(e),this.setXY(t,ps.x,ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ra&&(e.usage=this.usage),e}}class ol extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class al extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Cn extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Kd=0;const Zt=new mt,Do=new Gt,Vi=new J,Xt=new Qr,wr=new Qr,Ft=new J;class Nn extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tl(e)?al:ol)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Do.lookAt(e),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Cn(n,3))}else{for(let n=0,r=t.count;n<r;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(Xt.min,wr.min),Xt.expandByPoint(Ft),Ft.addVectors(Xt.max,wr.max),Xt.expandByPoint(Ft)):(Xt.expandByPoint(wr.min),Xt.expandByPoint(wr.max))}Xt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ft));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],x=this.morphTargetsRelative;for(let d=0,l=a.count;d<l;d++)Ft.fromBufferAttribute(a,d),x&&(Vi.fromBufferAttribute(e,d),Ft.add(Vi)),r=Math.max(r,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],x=[];for(let T=0;T<n.count;T++)a[T]=new J,x[T]=new J;const d=new J,l=new J,c=new J,u=new Je,f=new Je,m=new Je,E=new J,p=new J;function h(T,v,B){d.fromBufferAttribute(n,T),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,B),u.fromBufferAttribute(s,T),f.fromBufferAttribute(s,v),m.fromBufferAttribute(s,B),l.sub(d),c.sub(d),f.sub(u),m.sub(u);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(E.copy(l).multiplyScalar(m.y).addScaledVector(c,-f.y).multiplyScalar(P),p.copy(c).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(P),a[T].add(E),a[v].add(E),a[B].add(E),x[T].add(p),x[v].add(p),x[B].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,v=y.length;T<v;++T){const B=y[T],P=B.start,L=B.count;for(let S=P,k=P+L;S<k;S+=3)h(e.getX(S+0),e.getX(S+1),e.getX(S+2))}const A=new J,g=new J,F=new J,_=new J;function D(T){F.fromBufferAttribute(r,T),_.copy(F);const v=a[T];A.copy(v),A.sub(F.multiplyScalar(F.dot(v))).normalize(),g.crossVectors(_,v);const P=g.dot(x[T])<0?-1:1;o.setXYZW(T,A.x,A.y,A.z,P)}for(let T=0,v=y.length;T<v;++T){const B=y[T],P=B.start,L=B.count;for(let S=P,k=P+L;S<k;S+=3)D(e.getX(S+0)),D(e.getX(S+1)),D(e.getX(S+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new J,s=new J,o=new J,a=new J,x=new J,d=new J,l=new J,c=new J;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),E=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,E),o.fromBufferAttribute(t,p),l.subVectors(o,s),c.subVectors(r,s),l.cross(c),a.fromBufferAttribute(n,m),x.fromBufferAttribute(n,E),d.fromBufferAttribute(n,p),a.add(l),x.add(l),d.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(E,x.x,x.y,x.z),n.setXYZ(p,d.x,d.y,d.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),l.subVectors(o,s),c.subVectors(r,s),l.cross(c),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,x){const d=a.array,l=a.itemSize,c=a.normalized,u=new d.constructor(x.length*l);let f=0,m=0;for(let E=0,p=x.length;E<p;E++){a.isInterleavedBufferAttribute?f=x[E]*a.data.stride+a.offset:f=x[E]*l;for(let h=0;h<l;h++)u[m++]=d[f++]}return new un(u,l,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nn,n=this.index.array,r=this.attributes;for(const a in r){const x=r[a],d=e(x,n);t.setAttribute(a,d)}const s=this.morphAttributes;for(const a in s){const x=[],d=s[a];for(let l=0,c=d.length;l<c;l++){const u=d[l],f=e(u,n);x.push(f)}t.morphAttributes[a]=x}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,x=o.length;a<x;a++){const d=o[a];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const d in x)x[d]!==void 0&&(e[d]=x[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const x in n){const d=n[x];e.data.attributes[x]=d.toJSON(e.data)}const r={};let s=!1;for(const x in this.morphAttributes){const d=this.morphAttributes[x],l=[];for(let c=0,u=d.length;c<u;c++){const f=d[c];l.push(f.toJSON(e.data))}l.length>0&&(r[x]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const d in r){const l=r[d];this.setAttribute(d,l.clone(t))}const s=e.morphAttributes;for(const d in s){const l=[],c=s[d];for(let u=0,f=c.length;u<f;u++)l.push(c[u].clone(t));this.morphAttributes[d]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,l=o.length;d<l;d++){const c=o[d];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const U0=new mt,fi=new rl,ms=new Ja,N0=new J,Es=new J,gs=new J,Cs=new J,Fo=new J,As=new J,O0=new J,vs=new J;class It extends Gt{constructor(e=new Nn,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){As.set(0,0,0);for(let x=0,d=s.length;x<d;x++){const l=a[x],c=s[x];l!==0&&(Fo.fromBufferAttribute(c,e),o?As.addScaledVector(Fo,l):As.addScaledVector(Fo.sub(t),l))}t.add(As)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(s),fi.copy(e.ray).recast(e.near),!(ms.containsPoint(fi.origin)===!1&&(fi.intersectSphere(ms,N0)===null||fi.origin.distanceToSquared(N0)>(e.far-e.near)**2))&&(U0.copy(s).invert(),fi.copy(e.ray).applyMatrix4(U0),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,x=s.attributes.position,d=s.attributes.uv,l=s.attributes.uv1,c=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,E=u.length;m<E;m++){const p=u[m],h=o[p.materialIndex],y=Math.max(p.start,f.start),A=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let g=y,F=A;g<F;g+=3){const _=a.getX(g),D=a.getX(g+1),T=a.getX(g+2);r=Bs(this,h,e,n,d,l,c,_,D,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),E=Math.min(a.count,f.start+f.count);for(let p=m,h=E;p<h;p+=3){const y=a.getX(p),A=a.getX(p+1),g=a.getX(p+2);r=Bs(this,o,e,n,d,l,c,y,A,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(x!==void 0)if(Array.isArray(o))for(let m=0,E=u.length;m<E;m++){const p=u[m],h=o[p.materialIndex],y=Math.max(p.start,f.start),A=Math.min(x.count,Math.min(p.start+p.count,f.start+f.count));for(let g=y,F=A;g<F;g+=3){const _=g,D=g+1,T=g+2;r=Bs(this,h,e,n,d,l,c,_,D,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),E=Math.min(x.count,f.start+f.count);for(let p=m,h=E;p<h;p+=3){const y=p,A=p+1,g=p+2;r=Bs(this,o,e,n,d,l,c,y,A,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Zd(i,e,t,n,r,s,o,a){let x;if(e.side===Ht?x=n.intersectTriangle(o,s,r,!0,a):x=n.intersectTriangle(r,s,o,e.side===si,a),x===null)return null;vs.copy(a),vs.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(vs);return d<t.near||d>t.far?null:{distance:d,point:vs.clone(),object:i}}function Bs(i,e,t,n,r,s,o,a,x,d){i.getVertexPosition(a,Es),i.getVertexPosition(x,gs),i.getVertexPosition(d,Cs);const l=Zd(i,e,t,n,Es,gs,Cs,O0);if(l){const c=new J;tn.getBarycoord(O0,Es,gs,Cs,c),r&&(l.uv=tn.getInterpolatedAttribute(r,a,x,d,c,new Je)),s&&(l.uv1=tn.getInterpolatedAttribute(s,a,x,d,c,new Je)),o&&(l.normal=tn.getInterpolatedAttribute(o,a,x,d,c,new J),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const u={a,b:x,c:d,normal:new J,materialIndex:0};tn.getNormal(Es,gs,Cs,u.normal),l.face=u,l.barycoord=c}return l}class Cr extends Nn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const x=[],d=[],l=[],c=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(x),this.setAttribute("position",new Cn(d,3)),this.setAttribute("normal",new Cn(l,3)),this.setAttribute("uv",new Cn(c,2));function m(E,p,h,y,A,g,F,_,D,T,v){const B=g/D,P=F/T,L=g/2,S=F/2,k=_/2,N=D+1,V=T+1;let H=0,G=0;const ae=new J;for(let Q=0;Q<V;Q++){const Z=Q*P-S;for(let pe=0;pe<N;pe++){const Be=pe*B-L;ae[E]=Be*y,ae[p]=Z*A,ae[h]=k,d.push(ae.x,ae.y,ae.z),ae[E]=0,ae[p]=0,ae[h]=_>0?1:-1,l.push(ae.x,ae.y,ae.z),c.push(pe/D),c.push(1-Q/T),H+=1}}for(let Q=0;Q<T;Q++)for(let Z=0;Z<D;Z++){const pe=u+Z+N*Q,Be=u+Z+N*(Q+1),I=u+(Z+1)+N*(Q+1),$=u+(Z+1)+N*Q;x.push(pe,Be,$),x.push(Be,I,$),G+=6}a.addGroup(f,G,v),f+=G,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Lt(i){const e={};for(let t=0;t<i.length;t++){const n=pr(i[t]);for(const r in n)e[r]=n[r]}return e}function Jd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Qd={clone:pr,merge:Lt};var eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends es{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ll extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new J,z0=new Je,H0=new Je;class qt extends ll{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,z0,H0),t.subVectors(H0,z0)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const x=o.fullWidth,d=o.fullHeight;s+=o.offsetX*r/x,t-=o.offsetY*n/d,r*=o.width/x,n*=o.height/d}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Xi=1;class nu extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qt(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const s=new qt(Wi,Xi,e,t);s.layers=this.layers,this.add(s);const o=new qt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const a=new qt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const x=new qt(Wi,Xi,e,t);x.layers=this.layers,this.add(x);const d=new qt(Wi,Xi,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,x]=t;for(const d of t)this.remove(d);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,x,d,l]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,x),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=E,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(c,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class cl extends Pt{constructor(e,t,n,r,s,o,a,x,d,l){e=e!==void 0?e:[],t=t!==void 0?t:dr,super(e,t,n,r,s,o,a,x,d,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class iu extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cr(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:ti});s.uniforms.tEquirect.value=t;const o=new It(r,s),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=gn),new nu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const yo=new J,ru=new J,su=new qe;class gi{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=yo.subVectors(n,t).cross(ru.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(yo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||su.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new Ja,_s=new J;class dl{constructor(e=new gi,t=new gi,n=new gi,r=new gi,s=new gi,o=new gi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln){const n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],x=r[3],d=r[4],l=r[5],c=r[6],u=r[7],f=r[8],m=r[9],E=r[10],p=r[11],h=r[12],y=r[13],A=r[14],g=r[15];if(n[0].setComponents(x-s,u-d,p-f,g-h).normalize(),n[1].setComponents(x+s,u+d,p+f,g+h).normalize(),n[2].setComponents(x+o,u+l,p+m,g+y).normalize(),n[3].setComponents(x-o,u-l,p-m,g-y).normalize(),n[4].setComponents(x-a,u-c,p-E,g-A).normalize(),t===Ln)n[5].setComponents(x+a,u+c,p+E,g+A).normalize();else if(t===Gs)n[5].setComponents(a,c,E,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(_s.x=r.normal.x>0?e.max.x:e.min.x,_s.y=r.normal.y>0?e.max.y:e.min.y,_s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ul(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ou(i){const e=new WeakMap;function t(a,x){const d=a.array,l=a.usage,c=d.byteLength,u=i.createBuffer();i.bindBuffer(x,u),i.bufferData(x,d,l),a.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,x,d){const l=x.array,c=x.updateRanges;if(i.bindBuffer(d,a),c.length===0)i.bufferSubData(d,0,l);else{c.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<c.length;f++){const m=c[u],E=c[f];E.start<=m.start+m.count+1?m.count=Math.max(m.count,E.start+E.count-m.start):(++u,c[u]=E)}c.length=u+1;for(let f=0,m=c.length;f<m;f++){const E=c[f];i.bufferSubData(d,E.start*l.BYTES_PER_ELEMENT,l,E.start,E.count)}x.clearUpdateRanges()}x.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const x=e.get(a);x&&(i.deleteBuffer(x.buffer),e.delete(a))}function o(a,x){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=e.get(a);if(d===void 0)e.set(a,t(a,x));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,x),d.version=a.version}}return{get:r,remove:s,update:o}}class ri extends Nn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),x=Math.floor(r),d=a+1,l=x+1,c=e/a,u=t/x,f=[],m=[],E=[],p=[];for(let h=0;h<l;h++){const y=h*u-o;for(let A=0;A<d;A++){const g=A*c-s;m.push(g,-y,0),E.push(0,0,1),p.push(A/a),p.push(1-h/x)}}for(let h=0;h<x;h++)for(let y=0;y<a;y++){const A=y+d*h,g=y+d*(h+1),F=y+1+d*(h+1),_=y+1+d*h;f.push(A,g,_),f.push(g,F,_)}this.setIndex(f),this.setAttribute("position",new Cn(m,3)),this.setAttribute("normal",new Cn(E,3)),this.setAttribute("uv",new Cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.widthSegments,e.heightSegments)}}var au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xu=`#ifdef USE_ALPHAHASH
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
#endif`,lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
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
#endif`,hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pu=`#ifdef USE_BATCHING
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
#endif`,mu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Au=`#ifdef USE_IRIDESCENCE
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
#endif`,vu=`#ifdef USE_BUMPMAP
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bu=`#define PI 3.141592653589793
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
} // validated`,Tu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ou=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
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
#endif`,Wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$u=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yu=`#ifdef USE_GRADIENTMAP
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
}`,ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ju=`uniform bool receiveShadow;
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
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sf=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,af=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ef=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bf=`#ifdef USE_NORMALMAP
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
#endif`,Tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,If=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,th=`#ifdef USE_TRANSMISSION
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
#endif`,nh=`#ifdef USE_TRANSMISSION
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
#endif`,ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ah=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xh=`uniform sampler2D t2D;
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
}`,lh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ch=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fh=`#include <common>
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
}`,hh=`#if DEPTH_PACKING == 3200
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
}`,ph=`#define DISTANCE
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
}`,mh=`#define DISTANCE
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
}`,Eh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ch=`uniform float scale;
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
}`,Ah=`uniform vec3 diffuse;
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
}`,vh=`#include <common>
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
}`,Bh=`uniform vec3 diffuse;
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
}`,_h=`#define LAMBERT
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
}`,Dh=`#define LAMBERT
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
}`,Fh=`#define MATCAP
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
}`,yh=`#define MATCAP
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
}`,Mh=`#define NORMAL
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
}`,wh=`#define NORMAL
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
}`,Sh=`#define PHONG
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
}`,bh=`#define PHONG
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
}`,Th=`#define STANDARD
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
}`,Ph=`#define STANDARD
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
}`,Rh=`#define TOON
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
}`,Lh=`#define TOON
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
}`,kh=`uniform float size;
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
}`,Ih=`uniform vec3 diffuse;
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
}`,Uh=`#include <common>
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
}`,Nh=`uniform vec3 color;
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
}`,Oh=`uniform float rotation;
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
}`,zh=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:au,alphahash_pars_fragment:xu,alphamap_fragment:lu,alphamap_pars_fragment:cu,alphatest_fragment:du,alphatest_pars_fragment:uu,aomap_fragment:fu,aomap_pars_fragment:hu,batching_pars_vertex:pu,batching_vertex:mu,begin_vertex:Eu,beginnormal_vertex:gu,bsdfs:Cu,iridescence_fragment:Au,bumpmap_pars_fragment:vu,clipping_planes_fragment:Bu,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:Du,clipping_planes_vertex:Fu,color_fragment:yu,color_pars_fragment:Mu,color_pars_vertex:wu,color_vertex:Su,common:bu,cube_uv_reflection_fragment:Tu,defaultnormal_vertex:Pu,displacementmap_pars_vertex:Ru,displacementmap_vertex:Lu,emissivemap_fragment:ku,emissivemap_pars_fragment:Iu,colorspace_fragment:Uu,colorspace_pars_fragment:Nu,envmap_fragment:Ou,envmap_common_pars_fragment:zu,envmap_pars_fragment:Hu,envmap_pars_vertex:Gu,envmap_physical_pars_fragment:Qu,envmap_vertex:Vu,fog_vertex:Wu,fog_pars_vertex:Xu,fog_fragment:qu,fog_pars_fragment:$u,gradientmap_pars_fragment:Yu,lightmap_pars_fragment:ju,lights_lambert_fragment:Ku,lights_lambert_pars_fragment:Zu,lights_pars_begin:Ju,lights_toon_fragment:ef,lights_toon_pars_fragment:tf,lights_phong_fragment:nf,lights_phong_pars_fragment:rf,lights_physical_fragment:sf,lights_physical_pars_fragment:of,lights_fragment_begin:af,lights_fragment_maps:xf,lights_fragment_end:lf,logdepthbuf_fragment:cf,logdepthbuf_pars_fragment:df,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:ff,map_fragment:hf,map_pars_fragment:pf,map_particle_fragment:mf,map_particle_pars_fragment:Ef,metalnessmap_fragment:gf,metalnessmap_pars_fragment:Cf,morphinstance_vertex:Af,morphcolor_vertex:vf,morphnormal_vertex:Bf,morphtarget_pars_vertex:_f,morphtarget_vertex:Df,normal_fragment_begin:Ff,normal_fragment_maps:yf,normal_pars_fragment:Mf,normal_pars_vertex:wf,normal_vertex:Sf,normalmap_pars_fragment:bf,clearcoat_normal_fragment_begin:Tf,clearcoat_normal_fragment_maps:Pf,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Lf,opaque_fragment:kf,packing:If,premultiplied_alpha_fragment:Uf,project_vertex:Nf,dithering_fragment:Of,dithering_pars_fragment:zf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Wf,shadowmap_vertex:Xf,shadowmask_pars_fragment:qf,skinbase_vertex:$f,skinning_pars_vertex:Yf,skinning_vertex:jf,skinnormal_vertex:Kf,specularmap_fragment:Zf,specularmap_pars_fragment:Jf,tonemapping_fragment:Qf,tonemapping_pars_fragment:eh,transmission_fragment:th,transmission_pars_fragment:nh,uv_pars_fragment:ih,uv_pars_vertex:rh,uv_vertex:sh,worldpos_vertex:oh,background_vert:ah,background_frag:xh,backgroundCube_vert:lh,backgroundCube_frag:ch,cube_vert:dh,cube_frag:uh,depth_vert:fh,depth_frag:hh,distanceRGBA_vert:ph,distanceRGBA_frag:mh,equirect_vert:Eh,equirect_frag:gh,linedashed_vert:Ch,linedashed_frag:Ah,meshbasic_vert:vh,meshbasic_frag:Bh,meshlambert_vert:_h,meshlambert_frag:Dh,meshmatcap_vert:Fh,meshmatcap_frag:yh,meshnormal_vert:Mh,meshnormal_frag:wh,meshphong_vert:Sh,meshphong_frag:bh,meshphysical_vert:Th,meshphysical_frag:Ph,meshtoon_vert:Rh,meshtoon_frag:Lh,points_vert:kh,points_frag:Ih,shadow_vert:Uh,shadow_frag:Nh,sprite_vert:Oh,sprite_frag:zh},we={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},pn={basic:{uniforms:Lt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Lt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ot(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Lt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Lt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Lt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ot(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Lt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Lt([we.points,we.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Lt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Lt([we.common,we.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Lt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Lt([we.sprite,we.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Lt([we.common,we.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Lt([we.lights,we.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};pn.physical={uniforms:Lt([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Ds={r:0,b:0,g:0},pi=new Un,Hh=new mt;function Gh(i,e,t,n,r,s,o){const a=new ot(0);let x=s===!0?0:1,d,l,c=null,u=0,f=null;function m(y){let A=y.isScene===!0?y.background:null;return A&&A.isTexture&&(A=(y.backgroundBlurriness>0?t:e).get(A)),A}function E(y){let A=!1;const g=m(y);g===null?h(a,x):g&&g.isColor&&(h(g,1),A=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,A){const g=m(A);g&&(g.isCubeTexture||g.mapping===js)?(l===void 0&&(l=new It(new Cr(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:pr(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(F,_,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),pi.copy(A.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hh.makeRotationFromEuler(pi)),l.material.toneMapped=et.getTransfer(g.colorSpace)!==at,(c!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(d===void 0&&(d=new It(new ri(2,2),new oi({name:"BackgroundMaterial",uniforms:pr(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=g,d.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,d.material.toneMapped=et.getTransfer(g.colorSpace)!==at,g.matrixAutoUpdate===!0&&g.updateMatrix(),d.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,c=g,u=g.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function h(y,A){y.getRGB(Ds,xl(i)),n.buffers.color.setClear(Ds.r,Ds.g,Ds.b,A,o)}return{getClearColor:function(){return a},setClearColor:function(y,A=1){a.set(y),x=A,h(a,x)},getClearAlpha:function(){return x},setClearAlpha:function(y){x=y,h(a,x)},render:E,addToRenderList:p}}function Vh(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(B,P,L,S,k){let N=!1;const V=c(S,L,P);s!==V&&(s=V,d(s.object)),N=f(B,S,L,k),N&&m(B,S,L,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,g(B,P,L,S),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function x(){return i.createVertexArray()}function d(B){return i.bindVertexArray(B)}function l(B){return i.deleteVertexArray(B)}function c(B,P,L){const S=L.wireframe===!0;let k=n[B.id];k===void 0&&(k={},n[B.id]=k);let N=k[P.id];N===void 0&&(N={},k[P.id]=N);let V=N[S];return V===void 0&&(V=u(x()),N[S]=V),V}function u(B){const P=[],L=[],S=[];for(let k=0;k<t;k++)P[k]=0,L[k]=0,S[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:S,object:B,attributes:{},index:null}}function f(B,P,L,S){const k=s.attributes,N=P.attributes;let V=0;const H=L.getAttributes();for(const G in H)if(H[G].location>=0){const Q=k[G];let Z=N[G];if(Z===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor)),Q===void 0||Q.attribute!==Z||Z&&Q.data!==Z.data)return!0;V++}return s.attributesNum!==V||s.index!==S}function m(B,P,L,S){const k={},N=P.attributes;let V=0;const H=L.getAttributes();for(const G in H)if(H[G].location>=0){let Q=N[G];Q===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(Q=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(Q=B.instanceColor));const Z={};Z.attribute=Q,Q&&Q.data&&(Z.data=Q.data),k[G]=Z,V++}s.attributes=k,s.attributesNum=V,s.index=S}function E(){const B=s.newAttributes;for(let P=0,L=B.length;P<L;P++)B[P]=0}function p(B){h(B,0)}function h(B,P){const L=s.newAttributes,S=s.enabledAttributes,k=s.attributeDivisors;L[B]=1,S[B]===0&&(i.enableVertexAttribArray(B),S[B]=1),k[B]!==P&&(i.vertexAttribDivisor(B,P),k[B]=P)}function y(){const B=s.newAttributes,P=s.enabledAttributes;for(let L=0,S=P.length;L<S;L++)P[L]!==B[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function A(B,P,L,S,k,N,V){V===!0?i.vertexAttribIPointer(B,P,L,k,N):i.vertexAttribPointer(B,P,L,S,k,N)}function g(B,P,L,S){E();const k=S.attributes,N=L.getAttributes(),V=P.defaultAttributeValues;for(const H in N){const G=N[H];if(G.location>=0){let ae=k[H];if(ae===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor)),ae!==void 0){const Q=ae.normalized,Z=ae.itemSize,pe=e.get(ae);if(pe===void 0)continue;const Be=pe.buffer,I=pe.type,$=pe.bytesPerElement,ue=I===i.INT||I===i.UNSIGNED_INT||ae.gpuType===qa;if(ae.isInterleavedBufferAttribute){const re=ae.data,Ce=re.stride,De=ae.offset;if(re.isInstancedInterleavedBuffer){for(let O=0;O<G.locationSize;O++)h(G.location+O,re.meshPerAttribute);B.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let O=0;O<G.locationSize;O++)p(G.location+O);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let O=0;O<G.locationSize;O++)A(G.location+O,Z/G.locationSize,I,Q,Ce*$,(De+Z/G.locationSize*O)*$,ue)}else{if(ae.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)h(G.location+re,ae.meshPerAttribute);B.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let re=0;re<G.locationSize;re++)p(G.location+re);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let re=0;re<G.locationSize;re++)A(G.location+re,Z/G.locationSize,I,Q,Z*$,Z/G.locationSize*re*$,ue)}}else if(V!==void 0){const Q=V[H];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}y()}function F(){T();for(const B in n){const P=n[B];for(const L in P){const S=P[L];for(const k in S)l(S[k].object),delete S[k];delete P[L]}delete n[B]}}function _(B){if(n[B.id]===void 0)return;const P=n[B.id];for(const L in P){const S=P[L];for(const k in S)l(S[k].object),delete S[k];delete P[L]}delete n[B.id]}function D(B){for(const P in n){const L=n[P];if(L[B.id]===void 0)continue;const S=L[B.id];for(const k in S)l(S[k].object),delete S[k];delete L[B.id]}}function T(){v(),o=!0,s!==r&&(s=r,d(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:F,releaseStatesOfGeometry:_,releaseStatesOfProgram:D,initAttributes:E,enableAttribute:p,disableUnusedAttributes:y}}function Wh(i,e,t){let n;function r(d){n=d}function s(d,l){i.drawArrays(n,d,l),t.update(l,n,1)}function o(d,l,c){c!==0&&(i.drawArraysInstanced(n,d,l,c),t.update(l,n,c))}function a(d,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,l,0,c);let f=0;for(let m=0;m<c;m++)f+=l[m];t.update(f,n,1)}function x(d,l,c,u){if(c===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)o(d[m],l[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,d,0,l,0,u,0,c);let m=0;for(let E=0;E<c;E++)m+=l[E]*u[E];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=x}function Xh(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==cn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const T=D===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==In&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Rn&&!T)}function x(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const l=x(d);l!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",l,"instead."),d=l);const c=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=m>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:x,textureFormatReadable:o,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:c,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:E,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:g,vertexTextures:F,maxSamples:_}}function qh(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new gi,a=new qe,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){const f=c.length!==0||u||n!==0||r;return r=u,n=c.length,f},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,u){t=l(c,u,0)},this.setState=function(c,u,f){const m=c.clippingPlanes,E=c.clipIntersection,p=c.clipShadows,h=i.get(c);if(!r||m===null||m.length===0||s&&!p)s?l(null):d();else{const y=s?0:n,A=y*4;let g=h.clippingState||null;x.value=g,g=l(m,u,A,f);for(let F=0;F!==A;++F)g[F]=t[F];h.clippingState=g,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=y}};function d(){x.value!==t&&(x.value=t,x.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,u,f,m){const E=c!==null?c.length:0;let p=null;if(E!==0){if(p=x.value,m!==!0||p===null){const h=f+E*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let A=0,g=f;A!==E;++A,g+=4)o.copy(c[A]).applyMatrix4(y,a),o.normal.toArray(p,g),p[g+3]=o.constant}x.value=p,x.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,p}}function $h(i){let e=new WeakMap;function t(o,a){return a===ra?o.mapping=dr:a===sa&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ra||a===sa)if(e.has(o)){const x=e.get(o).texture;return t(x,o.mapping)}else{const x=o.image;if(x&&x.height>0){const d=new iu(x.height);return d.fromEquirectangularTexture(i,o),e.set(o,d),o.addEventListener("dispose",r),t(d.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const x=e.get(a);x!==void 0&&(e.delete(a),x.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class Yh extends ll{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,x=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,o=s+d*this.view.width,a-=l*this.view.offsetY,x=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,x,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const er=4,G0=[.125,.215,.35,.446,.526,.582],vi=20,Mo=new Yh,V0=new ot;let wo=null,So=0,bo=0,To=!1;const Ci=(1+Math.sqrt(5))/2,qi=1/Ci,W0=[new J(-Ci,qi,0),new J(Ci,qi,0),new J(-qi,0,Ci),new J(qi,0,Ci),new J(0,Ci,-qi),new J(0,Ci,qi),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class X0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){wo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),To=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wo,So,bo),this._renderer.xr.enabled=To,e.scissorTest=!1,Fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),To=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Zr,format:cn,colorSpace:Er,depthBuffer:!1},r=q0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=q0(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jh(s)),this._blurMaterial=Kh(s,e,t)}return r}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,Mo)}_sceneToCubeUV(e,t,n,r){const a=new qt(90,1,t,n),x=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,u=l.toneMapping;l.getClearColor(V0),l.toneMapping=ni,l.autoClear=!1;const f=new ei({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new It(new Cr,f);let E=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,E=!0):(f.color.copy(V0),E=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(a.up.set(0,x[h],0),a.lookAt(d[h],0,0)):y===1?(a.up.set(0,0,x[h]),a.lookAt(0,d[h],0)):(a.up.set(0,x[h],0),a.lookAt(0,0,d[h]));const A=this._cubeSize;Fs(r,y*A,h>2?A:0,A,A),l.setRenderTarget(r),E&&l.render(m,a),l.render(e,a)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=u,l.autoClear=c,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===dr||e.mapping===ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$0());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const x=this._cubeSize;Fs(t,0,0,3*x,2*x),n.setRenderTarget(t),n.render(o,Mo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=W0[(r-s-1)%W0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const x=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,c=new It(this._lodPlanes[r],d),u=d.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*vi-1),E=s/m,p=isFinite(s)?1+Math.floor(l*E):vi;p>vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vi}`);const h=[];let y=0;for(let D=0;D<vi;++D){const T=D/E,v=Math.exp(-T*T/2);h.push(v),D===0?y+=v:D<p&&(y+=2*v)}for(let D=0;D<h.length;D++)h[D]=h[D]/y;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:A}=this;u.dTheta.value=m,u.mipInt.value=A-n;const g=this._sizeLods[r],F=3*g*(r>A-er?r-A+er:0),_=4*(this._cubeSize-g);Fs(t,F,_,3*g,2*g),x.setRenderTarget(t),x.render(c,Mo)}}function jh(i){const e=[],t=[],n=[];let r=i;const s=i-er+1+G0.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let x=1/a;o>i-er?x=G0[o-i+er-1]:o===0&&(x=0),n.push(x);const d=1/(a-2),l=-d,c=1+d,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,m=6,E=3,p=2,h=1,y=new Float32Array(E*m*f),A=new Float32Array(p*m*f),g=new Float32Array(h*m*f);for(let _=0;_<f;_++){const D=_%3*2/3-1,T=_>2?0:-1,v=[D,T,0,D+2/3,T,0,D+2/3,T+1,0,D,T,0,D+2/3,T+1,0,D,T+1,0];y.set(v,E*m*_),A.set(u,p*m*_);const B=[_,_,_,_,_,_];g.set(B,h*m*_)}const F=new Nn;F.setAttribute("position",new un(y,E)),F.setAttribute("uv",new un(A,p)),F.setAttribute("faceIndex",new un(g,h)),e.push(F),r>er&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function q0(i,e,t){const n=new wi(i,e,t);return n.texture.mapping=js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Kh(i,e,t){const n=new Float32Array(vi),r=new J(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:e0(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function $0(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:e0(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Y0(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:e0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function e0(){return`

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
	`}function Zh(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const x=a.mapping,d=x===ra||x===sa,l=x===dr||x===ur;if(d||l){let c=e.get(a);const u=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new X0(i)),c=d?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const f=a.image;return d&&f&&f.height>0||l&&f&&r(f)?(t===null&&(t=new X0(i)),c=d?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",s),c.texture):null}}}return a}function r(a){let x=0;const d=6;for(let l=0;l<d;l++)a[l]!==void 0&&x++;return x===d}function s(a){const x=a.target;x.removeEventListener("dispose",s);const d=e.get(x);d!==void 0&&(e.delete(x),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jh(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Qh(i,e,t,n){const r={},s=new WeakMap;function o(c){const u=c.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const E=u.morphAttributes[m];for(let p=0,h=E.length;p<h;p++)e.remove(E[p])}u.removeEventListener("dispose",o),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(c,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function x(c){const u=c.attributes;for(const m in u)e.update(u[m],i.ARRAY_BUFFER);const f=c.morphAttributes;for(const m in f){const E=f[m];for(let p=0,h=E.length;p<h;p++)e.update(E[p],i.ARRAY_BUFFER)}}function d(c){const u=[],f=c.index,m=c.attributes.position;let E=0;if(f!==null){const y=f.array;E=f.version;for(let A=0,g=y.length;A<g;A+=3){const F=y[A+0],_=y[A+1],D=y[A+2];u.push(F,_,_,D,D,F)}}else if(m!==void 0){const y=m.array;E=m.version;for(let A=0,g=y.length/3-1;A<g;A+=3){const F=A+0,_=A+1,D=A+2;u.push(F,_,_,D,D,F)}}else return;const p=new(tl(u)?al:ol)(u,1);p.version=E;const h=s.get(c);h&&e.remove(h),s.set(c,p)}function l(c){const u=s.get(c);if(u){const f=c.index;f!==null&&u.version<f.version&&d(c)}else d(c);return s.get(c)}return{get:a,update:x,getWireframeAttribute:l}}function ep(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function x(u,f){i.drawElements(n,f,s,u*o),t.update(f,n,1)}function d(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,s,u*o,m),t.update(f,n,m))}function l(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let p=0;for(let h=0;h<m;h++)p+=f[h];t.update(p,n,1)}function c(u,f,m,E){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<u.length;h++)d(u[h]/o,f[h],E[h]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,E,0,m);let h=0;for(let y=0;y<m;y++)h+=f[y]*E[y];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=x,this.renderInstances=d,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function tp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function np(i,e,t){const n=new WeakMap,r=new gt;function s(o,a,x){const d=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=l!==void 0?l.length:0;let u=n.get(a);if(u===void 0||u.count!==c){let B=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",B)};var f=B;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let g=0;m===!0&&(g=1),E===!0&&(g=2),p===!0&&(g=3);let F=a.attributes.position.count*g,_=1;F>e.maxTextureSize&&(_=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const D=new Float32Array(F*_*4*c),T=new il(D,F,_,c);T.type=Rn,T.needsUpdate=!0;const v=g*4;for(let P=0;P<c;P++){const L=h[P],S=y[P],k=A[P],N=F*_*4*P;for(let V=0;V<L.count;V++){const H=V*v;m===!0&&(r.fromBufferAttribute(L,V),D[N+H+0]=r.x,D[N+H+1]=r.y,D[N+H+2]=r.z,D[N+H+3]=0),E===!0&&(r.fromBufferAttribute(S,V),D[N+H+4]=r.x,D[N+H+5]=r.y,D[N+H+6]=r.z,D[N+H+7]=0),p===!0&&(r.fromBufferAttribute(k,V),D[N+H+8]=r.x,D[N+H+9]=r.y,D[N+H+10]=r.z,D[N+H+11]=k.itemSize===4?r.w:1)}}u={count:c,texture:T,size:new Je(F,_)},n.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)x.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<d.length;p++)m+=d[p];const E=a.morphTargetsRelative?1:1-m;x.getUniforms().setValue(i,"morphTargetBaseInfluence",E),x.getUniforms().setValue(i,"morphTargetInfluences",d)}x.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),x.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function ip(i,e,t,n){let r=new WeakMap;function s(x){const d=n.render.frame,l=x.geometry,c=e.get(x,l);if(r.get(c)!==d&&(e.update(c),r.set(c,d)),x.isInstancedMesh&&(x.hasEventListener("dispose",a)===!1&&x.addEventListener("dispose",a),r.get(x)!==d&&(t.update(x.instanceMatrix,i.ARRAY_BUFFER),x.instanceColor!==null&&t.update(x.instanceColor,i.ARRAY_BUFFER),r.set(x,d))),x.isSkinnedMesh){const u=x.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return c}function o(){r=new WeakMap}function a(x){const d=x.target;d.removeEventListener("dispose",a),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}class fl extends Pt{constructor(e,t,n,r,s,o,a,x,d,l=nr){if(l!==nr&&l!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===nr&&(n=Mi),n===void 0&&l===hr&&(n=fr),super(null,r,s,o,a,x,l,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dn,this.minFilter=x!==void 0?x:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const hl=new Pt,j0=new fl(1,1),pl=new il,ml=new Hd,El=new cl,K0=[],Z0=[],J0=new Float32Array(16),Q0=new Float32Array(9),ex=new Float32Array(4);function Ar(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=K0[r];if(s===void 0&&(s=new Float32Array(r),K0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zs(i,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function ap(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function xp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(_t(t,n))return;ex.set(n),i.uniformMatrix2fv(this.addr,!1,ex),Dt(t,n)}}function lp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(_t(t,n))return;Q0.set(n),i.uniformMatrix3fv(this.addr,!1,Q0),Dt(t,n)}}function cp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(_t(t,n))return;J0.set(n),i.uniformMatrix4fv(this.addr,!1,J0),Dt(t,n)}}function dp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function up(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function pp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Cp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(j0.compareFunction=el,s=j0):s=hl,t.setTexture2D(e||s,r)}function Ap(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ml,r)}function vp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||El,r)}function Bp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||pl,r)}function _p(i){switch(i){case 5126:return rp;case 35664:return sp;case 35665:return op;case 35666:return ap;case 35674:return xp;case 35675:return lp;case 35676:return cp;case 5124:case 35670:return dp;case 35667:case 35671:return up;case 35668:case 35672:return fp;case 35669:case 35673:return hp;case 5125:return pp;case 36294:return mp;case 36295:return Ep;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return Bp}}function Dp(i,e){i.uniform1fv(this.addr,e)}function Fp(i,e){const t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function yp(i,e){const t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Mp(i,e){const t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function wp(i,e){const t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sp(i,e){const t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bp(i,e){const t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tp(i,e){i.uniform1iv(this.addr,e)}function Pp(i,e){i.uniform2iv(this.addr,e)}function Rp(i,e){i.uniform3iv(this.addr,e)}function Lp(i,e){i.uniform4iv(this.addr,e)}function kp(i,e){i.uniform1uiv(this.addr,e)}function Ip(i,e){i.uniform2uiv(this.addr,e)}function Up(i,e){i.uniform3uiv(this.addr,e)}function Np(i,e){i.uniform4uiv(this.addr,e)}function Op(i,e,t){const n=this.cache,r=e.length,s=Zs(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||hl,s[o])}function zp(i,e,t){const n=this.cache,r=e.length,s=Zs(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ml,s[o])}function Hp(i,e,t){const n=this.cache,r=e.length,s=Zs(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||El,s[o])}function Gp(i,e,t){const n=this.cache,r=e.length,s=Zs(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||pl,s[o])}function Vp(i){switch(i){case 5126:return Dp;case 35664:return Fp;case 35665:return yp;case 35666:return Mp;case 35674:return wp;case 35675:return Sp;case 35676:return bp;case 5124:case 35670:return Tp;case 35667:case 35671:return Pp;case 35668:case 35672:return Rp;case 35669:case 35673:return Lp;case 5125:return kp;case 36294:return Ip;case 36295:return Up;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Gp}}class Wp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_p(t.type)}}class Xp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vp(t.type)}}class qp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Po=/(\w+)(\])?(\[|\.)?/g;function tx(i,e){i.seq.push(e),i.map[e.id]=e}function $p(i,e,t){const n=i.name,r=n.length;for(Po.lastIndex=0;;){const s=Po.exec(n),o=Po.lastIndex;let a=s[1];const x=s[2]==="]",d=s[3];if(x&&(a=a|0),d===void 0||d==="["&&o+2===r){tx(t,d===void 0?new Wp(a,i,e):new Xp(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new qp(a),tx(t,c)),t=c}}}class Us{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);$p(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],x=n[a.id];x.needsUpdate!==!1&&a.setValue(e,x.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function nx(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Yp=37297;let jp=0;function Kp(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ix=new qe;function Zp(i){et._getMatrix(ix,et.workingColorSpace,i);const e=`mat3( ${ix.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Ks:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rx(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Kp(i.getShaderSource(e),o)}else return r}function Jp(i,e){const t=Zp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qp(i,e){let t;switch(e){case fd:t="Linear";break;case hd:t="Reinhard";break;case pd:t="Cineon";break;case md:t="ACESFilmic";break;case gd:t="AgX";break;case Cd:t="Neutral";break;case Ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ys=new J;function em(){et.getLuminanceCoefficients(ys);const i=ys.x.toFixed(4),e=ys.y.toFixed(4),t=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function nm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function im(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Nr(i){return i!==""}function sx(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ox(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(i){return i.replace(rm,om)}const sm=new Map;function om(i,e){let t=$e[e];if(t===void 0){const n=sm.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ka(t)}const am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ax(i){return i.replace(am,xm)}function xm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xx(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function lm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hx?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function cm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case ur:e="ENVMAP_TYPE_CUBE";break;case js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function um(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gx:e="ENVMAP_BLENDING_MULTIPLY";break;case dd:e="ENVMAP_BLENDING_MIX";break;case ud:e="ENVMAP_BLENDING_ADD";break}return e}function fm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function hm(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const x=lm(t),d=cm(t),l=dm(t),c=um(t),u=fm(t),f=tm(t),m=nm(s),E=r.createProgram();let p,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nr).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nr).join(`
`),h.length>0&&(h+=`
`)):(p=[xx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),h=[xx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?$e.tonemapping_pars_fragment:"",t.toneMapping!==ni?Qp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Jp("linearToOutputTexel",t.outputColorSpace),em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),o=ka(o),o=sx(o,t),o=ox(o,t),a=ka(a),a=sx(a,t),a=ox(a,t),o=ax(o),a=ax(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const A=y+p+o,g=y+h+a,F=nx(r,r.VERTEX_SHADER,A),_=nx(r,r.FRAGMENT_SHADER,g);r.attachShader(E,F),r.attachShader(E,_),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function D(P){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(E).trim(),S=r.getShaderInfoLog(F).trim(),k=r.getShaderInfoLog(_).trim();let N=!0,V=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,E,F,_);else{const H=rx(r,F,"vertex"),G=rx(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+H+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(S===""||k==="")&&(V=!1);V&&(P.diagnostics={runnable:N,programLog:L,vertexShader:{log:S,prefix:p},fragmentShader:{log:k,prefix:h}})}r.deleteShader(F),r.deleteShader(_),T=new Us(r,E),v=im(r,E)}let T;this.getUniforms=function(){return T===void 0&&D(this),T};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(E,Yp)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jp++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=F,this.fragmentShader=_,this}let pm=0;class mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Em(e),t.set(e,n)),n}}class Em{constructor(e){this.id=pm++,this.code=e,this.usedTimes=0}}function gm(i,e,t,n,r,s,o){const a=new Qa,x=new mm,d=new Set,l=[],c=r.logarithmicDepthBuffer,u=r.vertexTextures;let f=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(v){return d.add(v),v===0?"uv":`uv${v}`}function p(v,B,P,L,S){const k=L.fog,N=S.geometry,V=v.isMeshStandardMaterial?L.environment:null,H=(v.isMeshStandardMaterial?t:e).get(v.envMap||V),G=H&&H.mapping===js?H.image.height:null,ae=m[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=Q!==void 0?Q.length:0;let pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let Be,I,$,ue;if(ae){const ze=pn[ae];Be=ze.vertexShader,I=ze.fragmentShader}else Be=v.vertexShader,I=v.fragmentShader,x.update(v),$=x.getVertexShaderID(v),ue=x.getFragmentShaderID(v);const re=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),De=S.isInstancedMesh===!0,O=S.isBatchedMesh===!0,z=!!v.map,se=!!v.matcap,xe=!!H,M=!!v.aoMap,de=!!v.lightMap,q=!!v.bumpMap,ge=!!v.normalMap,Ae=!!v.displacementMap,Ee=!!v.emissiveMap,ne=!!v.metalnessMap,b=!!v.roughnessMap,C=v.anisotropy>0,W=v.clearcoat>0,ee=v.dispersion>0,oe=v.iridescence>0,U=v.sheen>0,ve=v.transmission>0,me=C&&!!v.anisotropyMap,Fe=W&&!!v.clearcoatMap,Ye=W&&!!v.clearcoatNormalMap,fe=W&&!!v.clearcoatRoughnessMap,Me=oe&&!!v.iridescenceMap,Ie=oe&&!!v.iridescenceThicknessMap,Ne=U&&!!v.sheenColorMap,be=U&&!!v.sheenRoughnessMap,Ve=!!v.specularMap,Oe=!!v.specularColorMap,Ke=!!v.specularIntensityMap,X=ve&&!!v.transmissionMap,ye=ve&&!!v.thicknessMap,R=!!v.gradientMap,j=!!v.alphaMap,le=v.alphaTest>0,ce=!!v.alphaHash,Se=!!v.extensions;let Ge=ni;v.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ge=i.toneMapping);const Ze={shaderID:ae,shaderType:v.type,shaderName:v.name,vertexShader:Be,fragmentShader:I,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:O,batchingColor:O&&S._colorsTexture!==null,instancing:De,instancingColor:De&&S.instanceColor!==null,instancingMorph:De&&S.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Er,alphaToCoverage:!!v.alphaToCoverage,map:z,matcap:se,envMap:xe,envMapMode:xe&&H.mapping,envMapCubeUVHeight:G,aoMap:M,lightMap:de,bumpMap:q,normalMap:ge,displacementMap:u&&Ae,emissiveMap:Ee,normalMapObjectSpace:ge&&v.normalMapType===Dd,normalMapTangentSpace:ge&&v.normalMapType===_d,metalnessMap:ne,roughnessMap:b,anisotropy:C,anisotropyMap:me,clearcoat:W,clearcoatMap:Fe,clearcoatNormalMap:Ye,clearcoatRoughnessMap:fe,dispersion:ee,iridescence:oe,iridescenceMap:Me,iridescenceThicknessMap:Ie,sheen:U,sheenColorMap:Ne,sheenRoughnessMap:be,specularMap:Ve,specularColorMap:Oe,specularIntensityMap:Ke,transmission:ve,transmissionMap:X,thicknessMap:ye,gradientMap:R,opaque:v.transparent===!1&&v.blending===tr&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:le,alphaHash:ce,combine:v.combine,mapUv:z&&E(v.map.channel),aoMapUv:M&&E(v.aoMap.channel),lightMapUv:de&&E(v.lightMap.channel),bumpMapUv:q&&E(v.bumpMap.channel),normalMapUv:ge&&E(v.normalMap.channel),displacementMapUv:Ae&&E(v.displacementMap.channel),emissiveMapUv:Ee&&E(v.emissiveMap.channel),metalnessMapUv:ne&&E(v.metalnessMap.channel),roughnessMapUv:b&&E(v.roughnessMap.channel),anisotropyMapUv:me&&E(v.anisotropyMap.channel),clearcoatMapUv:Fe&&E(v.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&E(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&E(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&E(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&E(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&E(v.sheenColorMap.channel),sheenRoughnessMapUv:be&&E(v.sheenRoughnessMap.channel),specularMapUv:Ve&&E(v.specularMap.channel),specularColorMapUv:Oe&&E(v.specularColorMap.channel),specularIntensityMapUv:Ke&&E(v.specularIntensityMap.channel),transmissionMapUv:X&&E(v.transmissionMap.channel),thicknessMapUv:ye&&E(v.thicknessMap.channel),alphaMapUv:j&&E(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ge||C),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!N.attributes.uv&&(z||j),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:Ce,skinning:S.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:pe,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:z&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===at,decodeVideoTextureEmissive:Ee&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===at,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pn,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||O)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ze.vertexUv1s=d.has(1),Ze.vertexUv2s=d.has(2),Ze.vertexUv3s=d.has(3),d.clear(),Ze}function h(v){const B=[];if(v.shaderID?B.push(v.shaderID):(B.push(v.customVertexShaderID),B.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)B.push(P),B.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(y(B,v),A(B,v),B.push(i.outputColorSpace)),B.push(v.customProgramCacheKey),B.join()}function y(v,B){v.push(B.precision),v.push(B.outputColorSpace),v.push(B.envMapMode),v.push(B.envMapCubeUVHeight),v.push(B.mapUv),v.push(B.alphaMapUv),v.push(B.lightMapUv),v.push(B.aoMapUv),v.push(B.bumpMapUv),v.push(B.normalMapUv),v.push(B.displacementMapUv),v.push(B.emissiveMapUv),v.push(B.metalnessMapUv),v.push(B.roughnessMapUv),v.push(B.anisotropyMapUv),v.push(B.clearcoatMapUv),v.push(B.clearcoatNormalMapUv),v.push(B.clearcoatRoughnessMapUv),v.push(B.iridescenceMapUv),v.push(B.iridescenceThicknessMapUv),v.push(B.sheenColorMapUv),v.push(B.sheenRoughnessMapUv),v.push(B.specularMapUv),v.push(B.specularColorMapUv),v.push(B.specularIntensityMapUv),v.push(B.transmissionMapUv),v.push(B.thicknessMapUv),v.push(B.combine),v.push(B.fogExp2),v.push(B.sizeAttenuation),v.push(B.morphTargetsCount),v.push(B.morphAttributeCount),v.push(B.numDirLights),v.push(B.numPointLights),v.push(B.numSpotLights),v.push(B.numSpotLightMaps),v.push(B.numHemiLights),v.push(B.numRectAreaLights),v.push(B.numDirLightShadows),v.push(B.numPointLightShadows),v.push(B.numSpotLightShadows),v.push(B.numSpotLightShadowsWithMaps),v.push(B.numLightProbes),v.push(B.shadowMapType),v.push(B.toneMapping),v.push(B.numClippingPlanes),v.push(B.numClipIntersection),v.push(B.depthPacking)}function A(v,B){a.disableAll(),B.supportsVertexTextures&&a.enable(0),B.instancing&&a.enable(1),B.instancingColor&&a.enable(2),B.instancingMorph&&a.enable(3),B.matcap&&a.enable(4),B.envMap&&a.enable(5),B.normalMapObjectSpace&&a.enable(6),B.normalMapTangentSpace&&a.enable(7),B.clearcoat&&a.enable(8),B.iridescence&&a.enable(9),B.alphaTest&&a.enable(10),B.vertexColors&&a.enable(11),B.vertexAlphas&&a.enable(12),B.vertexUv1s&&a.enable(13),B.vertexUv2s&&a.enable(14),B.vertexUv3s&&a.enable(15),B.vertexTangents&&a.enable(16),B.anisotropy&&a.enable(17),B.alphaHash&&a.enable(18),B.batching&&a.enable(19),B.dispersion&&a.enable(20),B.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),B.fog&&a.enable(0),B.useFog&&a.enable(1),B.flatShading&&a.enable(2),B.logarithmicDepthBuffer&&a.enable(3),B.reverseDepthBuffer&&a.enable(4),B.skinning&&a.enable(5),B.morphTargets&&a.enable(6),B.morphNormals&&a.enable(7),B.morphColors&&a.enable(8),B.premultipliedAlpha&&a.enable(9),B.shadowMapEnabled&&a.enable(10),B.doubleSided&&a.enable(11),B.flipSided&&a.enable(12),B.useDepthPacking&&a.enable(13),B.dithering&&a.enable(14),B.transmission&&a.enable(15),B.sheen&&a.enable(16),B.opaque&&a.enable(17),B.pointsUvs&&a.enable(18),B.decodeVideoTexture&&a.enable(19),B.decodeVideoTextureEmissive&&a.enable(20),B.alphaToCoverage&&a.enable(21),v.push(a.mask)}function g(v){const B=m[v.type];let P;if(B){const L=pn[B];P=Qd.clone(L.uniforms)}else P=v.uniforms;return P}function F(v,B){let P;for(let L=0,S=l.length;L<S;L++){const k=l[L];if(k.cacheKey===B){P=k,++P.usedTimes;break}}return P===void 0&&(P=new hm(i,B,v,s),l.push(P)),P}function _(v){if(--v.usedTimes===0){const B=l.indexOf(v);l[B]=l[l.length-1],l.pop(),v.destroy()}}function D(v){x.remove(v)}function T(){x.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:g,acquireProgram:F,releaseProgram:_,releaseShaderCache:D,programs:l,dispose:T}}function Cm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,x){i.get(o)[a]=x}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Am(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cx(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(c,u,f,m,E,p){let h=i[e];return h===void 0?(h={id:c.id,object:c,geometry:u,material:f,groupOrder:m,renderOrder:c.renderOrder,z:E,group:p},i[e]=h):(h.id=c.id,h.object=c,h.geometry=u,h.material=f,h.groupOrder=m,h.renderOrder=c.renderOrder,h.z=E,h.group=p),e++,h}function a(c,u,f,m,E,p){const h=o(c,u,f,m,E,p);f.transmission>0?n.push(h):f.transparent===!0?r.push(h):t.push(h)}function x(c,u,f,m,E,p){const h=o(c,u,f,m,E,p);f.transmission>0?n.unshift(h):f.transparent===!0?r.unshift(h):t.unshift(h)}function d(c,u){t.length>1&&t.sort(c||Am),n.length>1&&n.sort(u||lx),r.length>1&&r.sort(u||lx)}function l(){for(let c=e,u=i.length;c<u;c++){const f=i[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:x,finish:l,sort:d}}function vm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new cx,i.set(n,[o])):r>=s.length?(o=new cx,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new ot};break;case"SpotLight":t={position:new J,direction:new J,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function _m(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Dm=0;function Fm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ym(i){const e=new Bm,t=_m(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new J);const r=new J,s=new mt,o=new mt;function a(d){let l=0,c=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,m=0,E=0,p=0,h=0,y=0,A=0,g=0,F=0,_=0,D=0;d.sort(Fm);for(let v=0,B=d.length;v<B;v++){const P=d[v],L=P.color,S=P.intensity,k=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=L.r*S,c+=L.g*S,u+=L.b*S;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],S);D++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const H=P.shadow,G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=V,f++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(L).multiplyScalar(S),V.distance=k,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[E]=V;const H=P.shadow;if(P.map&&(n.spotLightMap[F]=P.map,F++,H.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[E]=H.matrix,P.castShadow){const G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[E]=G,n.spotShadowMap[E]=N,g++}E++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(L).multiplyScalar(S),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=V,p++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const H=P.shadow,G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=P.shadow.matrix,A++}n.point[m]=V,m++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(S),V.groundColor.copy(P.groundColor).multiplyScalar(S),n.hemi[h]=V,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==E||T.rectAreaLength!==p||T.hemiLength!==h||T.numDirectionalShadows!==y||T.numPointShadows!==A||T.numSpotShadows!==g||T.numSpotMaps!==F||T.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=E,n.rectArea.length=p,n.point.length=m,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=g+F-_,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=D,T.directionalLength=f,T.pointLength=m,T.spotLength=E,T.rectAreaLength=p,T.hemiLength=h,T.numDirectionalShadows=y,T.numPointShadows=A,T.numSpotShadows=g,T.numSpotMaps=F,T.numLightProbes=D,n.version=Dm++)}function x(d,l){let c=0,u=0,f=0,m=0,E=0;const p=l.matrixWorldInverse;for(let h=0,y=d.length;h<y;h++){const A=d[h];if(A.isDirectionalLight){const g=n.directional[c];g.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),c++}else if(A.isSpotLight){const g=n.spot[f];g.position.setFromMatrixPosition(A.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),f++}else if(A.isRectAreaLight){const g=n.rectArea[m];g.position.setFromMatrixPosition(A.matrixWorld),g.position.applyMatrix4(p),o.identity(),s.copy(A.matrixWorld),s.premultiply(p),o.extractRotation(s),g.halfWidth.set(A.width*.5,0,0),g.halfHeight.set(0,A.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(A.isPointLight){const g=n.point[u];g.position.setFromMatrixPosition(A.matrixWorld),g.position.applyMatrix4(p),u++}else if(A.isHemisphereLight){const g=n.hemi[E];g.direction.setFromMatrixPosition(A.matrixWorld),g.direction.transformDirection(p),E++}}}return{setup:a,setupView:x,state:n}}function dx(i){const e=new ym(i),t=[],n=[];function r(l){d.camera=l,t.length=0,n.length=0}function s(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function x(l){e.setupView(t,l)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:a,setupLightsView:x,pushLight:s,pushShadow:o}}function Mm(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new dx(i),e.set(r,[a])):s>=o.length?(a=new dx(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class wm extends es{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sm extends es{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tm=`uniform sampler2D shadow_pass;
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
}`;function Pm(i,e,t){let n=new dl;const r=new Je,s=new Je,o=new gt,a=new wm({depthPacking:Bd}),x=new Sm,d={},l=t.maxTextureSize,c={[si]:Ht,[Ht]:si,[Pn]:Pn},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:bm,fragmentShader:Tm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Nn;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new It(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hx;let h=this.type;this.render=function(_,D,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;const v=i.getRenderTarget(),B=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ti),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const S=h!==Tn&&this.type===Tn,k=h===Tn&&this.type!==Tn;for(let N=0,V=_.length;N<V;N++){const H=_[N],G=H.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ae=G.getFrameExtents();if(r.multiply(ae),s.copy(G.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/ae.x),r.x=s.x*ae.x,G.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/ae.y),r.y=s.y*ae.y,G.mapSize.y=s.y)),G.map===null||S===!0||k===!0){const Z=this.type!==Tn?{minFilter:dn,magFilter:dn}:{};G.map!==null&&G.map.dispose(),G.map=new wi(r.x,r.y,Z),G.map.texture.name=H.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const Q=G.getViewportCount();for(let Z=0;Z<Q;Z++){const pe=G.getViewport(Z);o.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),L.viewport(o),G.updateMatrices(H,Z),n=G.getFrustum(),g(D,T,G.camera,H,this.type)}G.isPointLightShadow!==!0&&this.type===Tn&&y(G,T),G.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(v,B,P)};function y(_,D){const T=e.update(E);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new wi(r.x,r.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(D,null,T,u,E,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(D,null,T,f,E,null)}function A(_,D,T,v){let B=null;const P=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)B=P;else if(B=T.isPointLight===!0?x:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const L=B.uuid,S=D.uuid;let k=d[L];k===void 0&&(k={},d[L]=k);let N=k[S];N===void 0&&(N=B.clone(),k[S]=N,D.addEventListener("dispose",F)),B=N}if(B.visible=D.visible,B.wireframe=D.wireframe,v===Tn?B.side=D.shadowSide!==null?D.shadowSide:D.side:B.side=D.shadowSide!==null?D.shadowSide:c[D.side],B.alphaMap=D.alphaMap,B.alphaTest=D.alphaTest,B.map=D.map,B.clipShadows=D.clipShadows,B.clippingPlanes=D.clippingPlanes,B.clipIntersection=D.clipIntersection,B.displacementMap=D.displacementMap,B.displacementScale=D.displacementScale,B.displacementBias=D.displacementBias,B.wireframeLinewidth=D.wireframeLinewidth,B.linewidth=D.linewidth,T.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const L=i.properties.get(B);L.light=T}return B}function g(_,D,T,v,B){if(_.visible===!1)return;if(_.layers.test(D.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&B===Tn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);const S=e.update(_),k=_.material;if(Array.isArray(k)){const N=S.groups;for(let V=0,H=N.length;V<H;V++){const G=N[V],ae=k[G.materialIndex];if(ae&&ae.visible){const Q=A(_,ae,v,B);_.onBeforeShadow(i,_,D,T,S,Q,G),i.renderBufferDirect(T,null,S,Q,_,G),_.onAfterShadow(i,_,D,T,S,Q,G)}}}else if(k.visible){const N=A(_,k,v,B);_.onBeforeShadow(i,_,D,T,S,N,null),i.renderBufferDirect(T,null,S,N,_,null),_.onAfterShadow(i,_,D,T,S,N,null)}}const L=_.children;for(let S=0,k=L.length;S<k;S++)g(L[S],D,T,v,B)}function F(_){_.target.removeEventListener("dispose",F);for(const T in d){const v=d[T],B=_.target.uuid;B in v&&(v[B].dispose(),delete v[B])}}}const Rm={[Zo]:Jo,[Qo]:na,[ea]:ia,[cr]:ta,[Jo]:Zo,[na]:Qo,[ia]:ea,[ta]:cr};function Lm(i,e){function t(){let X=!1;const ye=new gt;let R=null;const j=new gt(0,0,0,0);return{setMask:function(le){R!==le&&!X&&(i.colorMask(le,le,le,le),R=le)},setLocked:function(le){X=le},setClear:function(le,ce,Se,Ge,Ze){Ze===!0&&(le*=Ge,ce*=Ge,Se*=Ge),ye.set(le,ce,Se,Ge),j.equals(ye)===!1&&(i.clearColor(le,ce,Se,Ge),j.copy(ye))},reset:function(){X=!1,R=null,j.set(-1,0,0,0)}}}function n(){let X=!1,ye=!1,R=null,j=null,le=null;return{setReversed:function(ce){if(ye!==ce){const Se=e.get("EXT_clip_control");ye?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT);const Ge=le;le=null,this.setClear(Ge)}ye=ce},getReversed:function(){return ye},setTest:function(ce){ce?re(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(ce){R!==ce&&!X&&(i.depthMask(ce),R=ce)},setFunc:function(ce){if(ye&&(ce=Rm[ce]),j!==ce){switch(ce){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case ta:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ce}},setLocked:function(ce){X=ce},setClear:function(ce){le!==ce&&(ye&&(ce=1-ce),i.clearDepth(ce),le=ce)},reset:function(){X=!1,R=null,j=null,le=null,ye=!1}}}function r(){let X=!1,ye=null,R=null,j=null,le=null,ce=null,Se=null,Ge=null,Ze=null;return{setTest:function(ze){X||(ze?re(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ze){ye!==ze&&!X&&(i.stencilMask(ze),ye=ze)},setFunc:function(ze,Ut,jt){(R!==ze||j!==Ut||le!==jt)&&(i.stencilFunc(ze,Ut,jt),R=ze,j=Ut,le=jt)},setOp:function(ze,Ut,jt){(ce!==ze||Se!==Ut||Ge!==jt)&&(i.stencilOp(ze,Ut,jt),ce=ze,Se=Ut,Ge=jt)},setLocked:function(ze){X=ze},setClear:function(ze){Ze!==ze&&(i.clearStencil(ze),Ze=ze)},reset:function(){X=!1,ye=null,R=null,j=null,le=null,ce=null,Se=null,Ge=null,Ze=null}}}const s=new t,o=new n,a=new r,x=new WeakMap,d=new WeakMap;let l={},c={},u=new WeakMap,f=[],m=null,E=!1,p=null,h=null,y=null,A=null,g=null,F=null,_=null,D=new ot(0,0,0),T=0,v=!1,B=null,P=null,L=null,S=null,k=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,H=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=H>=2);let ae=null,Q={};const Z=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Be=new gt().fromArray(Z),I=new gt().fromArray(pe);function $(X,ye,R,j){const le=new Uint8Array(4),ce=i.createTexture();i.bindTexture(X,ce),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<R;Se++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(ye+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ce}const ue={};ue[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(cr),q(!1),ge(m0),re(i.CULL_FACE),M(ti);function re(X){l[X]!==!0&&(i.enable(X),l[X]=!0)}function Ce(X){l[X]!==!1&&(i.disable(X),l[X]=!1)}function De(X,ye){return c[X]!==ye?(i.bindFramebuffer(X,ye),c[X]=ye,X===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=ye),X===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function O(X,ye){let R=f,j=!1;if(X){R=u.get(ye),R===void 0&&(R=[],u.set(ye,R));const le=X.textures;if(R.length!==le.length||R[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Se=le.length;ce<Se;ce++)R[ce]=i.COLOR_ATTACHMENT0+ce;R.length=le.length,j=!0}}else R[0]!==i.BACK&&(R[0]=i.BACK,j=!0);j&&i.drawBuffers(R)}function z(X){return m!==X?(i.useProgram(X),m=X,!0):!1}const se={[Ai]:i.FUNC_ADD,[Yc]:i.FUNC_SUBTRACT,[jc]:i.FUNC_REVERSE_SUBTRACT};se[Kc]=i.MIN,se[Zc]=i.MAX;const xe={[Jc]:i.ZERO,[Qc]:i.ONE,[ed]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[ad]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function M(X,ye,R,j,le,ce,Se,Ge,Ze,ze){if(X===ti){E===!0&&(Ce(i.BLEND),E=!1);return}if(E===!1&&(re(i.BLEND),E=!0),X!==$c){if(X!==p||ze!==v){if((h!==Ai||g!==Ai)&&(i.blendEquation(i.FUNC_ADD),h=Ai,g=Ai),ze)switch(X){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case E0:i.blendFunc(i.ONE,i.ONE);break;case g0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case C0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case E0:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case g0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case C0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}y=null,A=null,F=null,_=null,D.set(0,0,0),T=0,p=X,v=ze}return}le=le||ye,ce=ce||R,Se=Se||j,(ye!==h||le!==g)&&(i.blendEquationSeparate(se[ye],se[le]),h=ye,g=le),(R!==y||j!==A||ce!==F||Se!==_)&&(i.blendFuncSeparate(xe[R],xe[j],xe[ce],xe[Se]),y=R,A=j,F=ce,_=Se),(Ge.equals(D)===!1||Ze!==T)&&(i.blendColor(Ge.r,Ge.g,Ge.b,Ze),D.copy(Ge),T=Ze),p=X,v=!1}function de(X,ye){X.side===Pn?Ce(i.CULL_FACE):re(i.CULL_FACE);let R=X.side===Ht;ye&&(R=!R),q(R),X.blending===tr&&X.transparent===!1?M(ti):M(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);const j=X.stencilWrite;a.setTest(j),j&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ee(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(X){B!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),B=X)}function ge(X){X!==Wc?(re(i.CULL_FACE),X!==P&&(X===m0?i.cullFace(i.BACK):X===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),P=X}function Ae(X){X!==L&&(V&&i.lineWidth(X),L=X)}function Ee(X,ye,R){X?(re(i.POLYGON_OFFSET_FILL),(S!==ye||k!==R)&&(i.polygonOffset(ye,R),S=ye,k=R)):Ce(i.POLYGON_OFFSET_FILL)}function ne(X){X?re(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function b(X){X===void 0&&(X=i.TEXTURE0+N-1),ae!==X&&(i.activeTexture(X),ae=X)}function C(X,ye,R){R===void 0&&(ae===null?R=i.TEXTURE0+N-1:R=ae);let j=Q[R];j===void 0&&(j={type:void 0,texture:void 0},Q[R]=j),(j.type!==X||j.texture!==ye)&&(ae!==R&&(i.activeTexture(R),ae=R),i.bindTexture(X,ye||ue[X]),j.type=X,j.texture=ye)}function W(){const X=Q[ae];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function U(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ye(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(X){Be.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Be.copy(X))}function be(X){I.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),I.copy(X))}function Ve(X,ye){let R=d.get(ye);R===void 0&&(R=new WeakMap,d.set(ye,R));let j=R.get(X);j===void 0&&(j=i.getUniformBlockIndex(ye,X.name),R.set(X,j))}function Oe(X,ye){const j=d.get(ye).get(X);x.get(ye)!==j&&(i.uniformBlockBinding(ye,j,X.__bindingPointIndex),x.set(ye,j))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ae=null,Q={},c={},u=new WeakMap,f=[],m=null,E=!1,p=null,h=null,y=null,A=null,g=null,F=null,_=null,D=new ot(0,0,0),T=0,v=!1,B=null,P=null,L=null,S=null,k=null,Be.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:Ce,bindFramebuffer:De,drawBuffers:O,useProgram:z,setBlending:M,setMaterial:de,setFlipSided:q,setCullFace:ge,setLineWidth:Ae,setPolygonOffset:Ee,setScissorTest:ne,activeTexture:b,bindTexture:C,unbindTexture:W,compressedTexImage2D:ee,compressedTexImage3D:oe,texImage2D:Me,texImage3D:Ie,updateUBOMapping:Ve,uniformBlockBinding:Oe,texStorage2D:Ye,texStorage3D:fe,texSubImage2D:U,texSubImage3D:ve,compressedTexSubImage2D:me,compressedTexSubImage3D:Fe,scissor:Ne,viewport:be,reset:Ke}}function ux(i,e,t,n){const r=km(n);switch(t){case $x:return i*e;case jx:return i*e;case Kx:return i*e*2;case Zx:return i*e/r.components*r.byteLength;case ja:return i*e/r.components*r.byteLength;case Jx:return i*e*2/r.components*r.byteLength;case Ka:return i*e*2/r.components*r.byteLength;case Yx:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case Za:return i*e*4/r.components*r.byteLength;case Ps:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ls:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xa:case ca:return Math.max(i,16)*Math.max(e,8)/4;case aa:case la:return Math.max(i,8)*Math.max(e,8)/2;case da:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Is:case wa:case Sa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qx:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(i){switch(i){case In:case Wx:return{byteLength:1,components:1};case qr:case Xx:case Zr:return{byteLength:2,components:1};case $a:case Ya:return{byteLength:2,components:4};case Mi:case qa:case Rn:return{byteLength:4,components:1};case qx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Im(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Je,l=new WeakMap;let c;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,C){return f?new OffscreenCanvas(b,C):$r("canvas")}function E(b,C,W){let ee=1;const oe=ne(b);if((oe.width>W||oe.height>W)&&(ee=W/Math.max(oe.width,oe.height)),ee<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const U=Math.floor(ee*oe.width),ve=Math.floor(ee*oe.height);c===void 0&&(c=m(U,ve));const me=C?m(U,ve):c;return me.width=U,me.height=ve,me.getContext("2d").drawImage(b,0,0,U,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+U+"x"+ve+")."),me}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),b;return b}function p(b){return b.generateMipmaps}function h(b){i.generateMipmap(b)}function y(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,C,W,ee,oe=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let U=C;if(C===i.RED&&(W===i.FLOAT&&(U=i.R32F),W===i.HALF_FLOAT&&(U=i.R16F),W===i.UNSIGNED_BYTE&&(U=i.R8)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(U=i.R8UI),W===i.UNSIGNED_SHORT&&(U=i.R16UI),W===i.UNSIGNED_INT&&(U=i.R32UI),W===i.BYTE&&(U=i.R8I),W===i.SHORT&&(U=i.R16I),W===i.INT&&(U=i.R32I)),C===i.RG&&(W===i.FLOAT&&(U=i.RG32F),W===i.HALF_FLOAT&&(U=i.RG16F),W===i.UNSIGNED_BYTE&&(U=i.RG8)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(U=i.RG8UI),W===i.UNSIGNED_SHORT&&(U=i.RG16UI),W===i.UNSIGNED_INT&&(U=i.RG32UI),W===i.BYTE&&(U=i.RG8I),W===i.SHORT&&(U=i.RG16I),W===i.INT&&(U=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(U=i.RGB8UI),W===i.UNSIGNED_SHORT&&(U=i.RGB16UI),W===i.UNSIGNED_INT&&(U=i.RGB32UI),W===i.BYTE&&(U=i.RGB8I),W===i.SHORT&&(U=i.RGB16I),W===i.INT&&(U=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),W===i.UNSIGNED_INT&&(U=i.RGBA32UI),W===i.BYTE&&(U=i.RGBA8I),W===i.SHORT&&(U=i.RGBA16I),W===i.INT&&(U=i.RGBA32I)),C===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),C===i.RGBA){const ve=oe?Ks:et.getTransfer(ee);W===i.FLOAT&&(U=i.RGBA32F),W===i.HALF_FLOAT&&(U=i.RGBA16F),W===i.UNSIGNED_BYTE&&(U=ve===at?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function g(b,C){let W;return b?C===null||C===Mi||C===fr?W=i.DEPTH24_STENCIL8:C===Rn?W=i.DEPTH32F_STENCIL8:C===qr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Mi||C===fr?W=i.DEPTH_COMPONENT24:C===Rn?W=i.DEPTH_COMPONENT32F:C===qr&&(W=i.DEPTH_COMPONENT16),W}function F(b,C){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==dn&&b.minFilter!==gn?Math.log2(Math.max(C.width,C.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?C.mipmaps.length:1}function _(b){const C=b.target;C.removeEventListener("dispose",_),T(C),C.isVideoTexture&&l.delete(C)}function D(b){const C=b.target;C.removeEventListener("dispose",D),B(C)}function T(b){const C=n.get(b);if(C.__webglInit===void 0)return;const W=b.source,ee=u.get(W);if(ee){const oe=ee[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&v(b),Object.keys(ee).length===0&&u.delete(W)}n.remove(b)}function v(b){const C=n.get(b);i.deleteTexture(C.__webglTexture);const W=b.source,ee=u.get(W);delete ee[C.__cacheKey],o.memory.textures--}function B(b){const C=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(C.__webglFramebuffer[ee]))for(let oe=0;oe<C.__webglFramebuffer[ee].length;oe++)i.deleteFramebuffer(C.__webglFramebuffer[ee][oe]);else i.deleteFramebuffer(C.__webglFramebuffer[ee]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ee])}else{if(Array.isArray(C.__webglFramebuffer))for(let ee=0;ee<C.__webglFramebuffer.length;ee++)i.deleteFramebuffer(C.__webglFramebuffer[ee]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ee=0;ee<C.__webglColorRenderbuffer.length;ee++)C.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ee]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const W=b.textures;for(let ee=0,oe=W.length;ee<oe;ee++){const U=n.get(W[ee]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),n.remove(W[ee])}n.remove(b)}let P=0;function L(){P=0}function S(){const b=P;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),P+=1,b}function k(b){const C=[];return C.push(b.wrapS),C.push(b.wrapT),C.push(b.wrapR||0),C.push(b.magFilter),C.push(b.minFilter),C.push(b.anisotropy),C.push(b.internalFormat),C.push(b.format),C.push(b.type),C.push(b.generateMipmaps),C.push(b.premultiplyAlpha),C.push(b.flipY),C.push(b.unpackAlignment),C.push(b.colorSpace),C.join()}function N(b,C){const W=n.get(b);if(b.isVideoTexture&&Ae(b),b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){const ee=b.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(W,b,C);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function V(b,C){const W=n.get(b);if(b.version>0&&W.__version!==b.version){I(W,b,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function H(b,C){const W=n.get(b);if(b.version>0&&W.__version!==b.version){I(W,b,C);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function G(b,C){const W=n.get(b);if(b.version>0&&W.__version!==b.version){$(W,b,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}const ae={[Qn]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},Q={[dn]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[os]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[io]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Z={[Fd]:i.NEVER,[Td]:i.ALWAYS,[yd]:i.LESS,[el]:i.LEQUAL,[Md]:i.EQUAL,[bd]:i.GEQUAL,[wd]:i.GREATER,[Sd]:i.NOTEQUAL};function pe(b,C){if(C.type===Rn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===gn||C.magFilter===io||C.magFilter===os||C.magFilter===Di||C.minFilter===gn||C.minFilter===io||C.minFilter===os||C.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ae[C.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ae[C.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ae[C.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Q[C.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Q[C.minFilter]),C.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Z[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===dn||C.minFilter!==os&&C.minFilter!==Di||C.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Be(b,C){let W=!1;b.__webglInit===void 0&&(b.__webglInit=!0,C.addEventListener("dispose",_));const ee=C.source;let oe=u.get(ee);oe===void 0&&(oe={},u.set(ee,oe));const U=k(C);if(U!==b.__cacheKey){oe[U]===void 0&&(oe[U]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[U].usedTimes++;const ve=oe[b.__cacheKey];ve!==void 0&&(oe[b.__cacheKey].usedTimes--,ve.usedTimes===0&&v(C)),b.__cacheKey=U,b.__webglTexture=oe[U].texture}return W}function I(b,C,W){let ee=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ee=i.TEXTURE_3D);const oe=Be(b,C),U=C.source;t.bindTexture(ee,b.__webglTexture,i.TEXTURE0+W);const ve=n.get(U);if(U.version!==ve.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);const me=et.getPrimaries(et.workingColorSpace),Fe=C.colorSpace===Zn?null:et.getPrimaries(C.colorSpace),Ye=C.colorSpace===Zn||me===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let fe=E(C.image,!1,r.maxTextureSize);fe=Ee(C,fe);const Me=s.convert(C.format,C.colorSpace),Ie=s.convert(C.type);let Ne=A(C.internalFormat,Me,Ie,C.colorSpace,C.isVideoTexture);pe(ee,C);let be;const Ve=C.mipmaps,Oe=C.isVideoTexture!==!0,Ke=ve.__version===void 0||oe===!0,X=U.dataReady,ye=F(C,fe);if(C.isDepthTexture)Ne=g(C.format===hr,C.type),Ke&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Ne,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ne,fe.width,fe.height,0,Me,Ie,null));else if(C.isDataTexture)if(Ve.length>0){Oe&&Ke&&t.texStorage2D(i.TEXTURE_2D,ye,Ne,Ve[0].width,Ve[0].height);for(let R=0,j=Ve.length;R<j;R++)be=Ve[R],Oe?X&&t.texSubImage2D(i.TEXTURE_2D,R,0,0,be.width,be.height,Me,Ie,be.data):t.texImage2D(i.TEXTURE_2D,R,Ne,be.width,be.height,0,Me,Ie,be.data);C.generateMipmaps=!1}else Oe?(Ke&&t.texStorage2D(i.TEXTURE_2D,ye,Ne,fe.width,fe.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Me,Ie,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,fe.width,fe.height,0,Me,Ie,fe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Oe&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ne,Ve[0].width,Ve[0].height,fe.depth);for(let R=0,j=Ve.length;R<j;R++)if(be=Ve[R],C.format!==cn)if(Me!==null)if(Oe){if(X)if(C.layerUpdates.size>0){const le=ux(be.width,be.height,C.format,C.type);for(const ce of C.layerUpdates){const Se=be.data.subarray(ce*le/be.data.BYTES_PER_ELEMENT,(ce+1)*le/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,ce,be.width,be.height,1,Me,Se)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,0,be.width,be.height,fe.depth,Me,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,R,Ne,be.width,be.height,fe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,0,be.width,be.height,fe.depth,Me,Ie,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,R,Ne,be.width,be.height,fe.depth,0,Me,Ie,be.data)}else{Oe&&Ke&&t.texStorage2D(i.TEXTURE_2D,ye,Ne,Ve[0].width,Ve[0].height);for(let R=0,j=Ve.length;R<j;R++)be=Ve[R],C.format!==cn?Me!==null?Oe?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,R,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(i.TEXTURE_2D,R,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?X&&t.texSubImage2D(i.TEXTURE_2D,R,0,0,be.width,be.height,Me,Ie,be.data):t.texImage2D(i.TEXTURE_2D,R,Ne,be.width,be.height,0,Me,Ie,be.data)}else if(C.isDataArrayTexture)if(Oe){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ne,fe.width,fe.height,fe.depth),X)if(C.layerUpdates.size>0){const R=ux(fe.width,fe.height,C.format,C.type);for(const j of C.layerUpdates){const le=fe.data.subarray(j*R/fe.data.BYTES_PER_ELEMENT,(j+1)*R/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,fe.width,fe.height,1,Me,Ie,le)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Me,Ie,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,fe.width,fe.height,fe.depth,0,Me,Ie,fe.data);else if(C.isData3DTexture)Oe?(Ke&&t.texStorage3D(i.TEXTURE_3D,ye,Ne,fe.width,fe.height,fe.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Me,Ie,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,fe.width,fe.height,fe.depth,0,Me,Ie,fe.data);else if(C.isFramebufferTexture){if(Ke)if(Oe)t.texStorage2D(i.TEXTURE_2D,ye,Ne,fe.width,fe.height);else{let R=fe.width,j=fe.height;for(let le=0;le<ye;le++)t.texImage2D(i.TEXTURE_2D,le,Ne,R,j,0,Me,Ie,null),R>>=1,j>>=1}}else if(Ve.length>0){if(Oe&&Ke){const R=ne(Ve[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ne,R.width,R.height)}for(let R=0,j=Ve.length;R<j;R++)be=Ve[R],Oe?X&&t.texSubImage2D(i.TEXTURE_2D,R,0,0,Me,Ie,be):t.texImage2D(i.TEXTURE_2D,R,Ne,Me,Ie,be);C.generateMipmaps=!1}else if(Oe){if(Ke){const R=ne(fe);t.texStorage2D(i.TEXTURE_2D,ye,Ne,R.width,R.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ie,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ne,Me,Ie,fe);p(C)&&h(ee),ve.__version=U.version,C.onUpdate&&C.onUpdate(C)}b.__version=C.version}function $(b,C,W){if(C.image.length!==6)return;const ee=Be(b,C),oe=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+W);const U=n.get(oe);if(oe.version!==U.__version||ee===!0){t.activeTexture(i.TEXTURE0+W);const ve=et.getPrimaries(et.workingColorSpace),me=C.colorSpace===Zn?null:et.getPrimaries(C.colorSpace),Fe=C.colorSpace===Zn||ve===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const Ye=C.isCompressedTexture||C.image[0].isCompressedTexture,fe=C.image[0]&&C.image[0].isDataTexture,Me=[];for(let j=0;j<6;j++)!Ye&&!fe?Me[j]=E(C.image[j],!0,r.maxCubemapSize):Me[j]=fe?C.image[j].image:C.image[j],Me[j]=Ee(C,Me[j]);const Ie=Me[0],Ne=s.convert(C.format,C.colorSpace),be=s.convert(C.type),Ve=A(C.internalFormat,Ne,be,C.colorSpace),Oe=C.isVideoTexture!==!0,Ke=U.__version===void 0||ee===!0,X=oe.dataReady;let ye=F(C,Ie);pe(i.TEXTURE_CUBE_MAP,C);let R;if(Ye){Oe&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ve,Ie.width,Ie.height);for(let j=0;j<6;j++){R=Me[j].mipmaps;for(let le=0;le<R.length;le++){const ce=R[le];C.format!==cn?Ne!==null?Oe?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,le,0,0,ce.width,ce.height,Ne,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,le,Ve,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,le,0,0,ce.width,ce.height,Ne,be,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,le,Ve,ce.width,ce.height,0,Ne,be,ce.data)}}}else{if(R=C.mipmaps,Oe&&Ke){R.length>0&&ye++;const j=ne(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ve,j.width,j.height)}for(let j=0;j<6;j++)if(fe){Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Me[j].width,Me[j].height,Ne,be,Me[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,Me[j].width,Me[j].height,0,Ne,be,Me[j].data);for(let le=0;le<R.length;le++){const Se=R[le].image[j].image;Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,le+1,0,0,Se.width,Se.height,Ne,be,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,le+1,Ve,Se.width,Se.height,0,Ne,be,Se.data)}}else{Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ne,be,Me[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,Ne,be,Me[j]);for(let le=0;le<R.length;le++){const ce=R[le];Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,le+1,0,0,Ne,be,ce.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,le+1,Ve,Ne,be,ce.image[j])}}}p(C)&&h(i.TEXTURE_CUBE_MAP),U.__version=oe.version,C.onUpdate&&C.onUpdate(C)}b.__version=C.version}function ue(b,C,W,ee,oe,U){const ve=s.convert(W.format,W.colorSpace),me=s.convert(W.type),Fe=A(W.internalFormat,ve,me,W.colorSpace),Ye=n.get(C),fe=n.get(W);if(fe.__renderTarget=C,!Ye.__hasExternalTextures){const Me=Math.max(1,C.width>>U),Ie=Math.max(1,C.height>>U);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,U,Fe,Me,Ie,C.depth,0,ve,me,null):t.texImage2D(oe,U,Fe,Me,Ie,0,ve,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ge(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,oe,fe.__webglTexture,0,q(C)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,oe,fe.__webglTexture,U),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(b,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,b),C.depthBuffer){const ee=C.depthTexture,oe=ee&&ee.isDepthTexture?ee.type:null,U=g(C.stencilBuffer,oe),ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=q(C);ge(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,U,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,U,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,b)}else{const ee=C.textures;for(let oe=0;oe<ee.length;oe++){const U=ee[oe],ve=s.convert(U.format,U.colorSpace),me=s.convert(U.type),Fe=A(U.internalFormat,ve,me,U.colorSpace),Ye=q(C);W&&ge(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Fe,C.width,C.height):ge(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye,Fe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(b,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(C.depthTexture);ee.__renderTarget=C,(!ee.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);const oe=ee.__webglTexture,U=q(C);if(C.depthTexture.format===nr)ge(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(C.depthTexture.format===hr)ge(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function De(b){const C=n.get(b),W=b.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==b.depthTexture){const ee=b.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ee){const oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ee.removeEventListener("dispose",oe)};ee.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=ee}if(b.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ce(C.__webglFramebuffer,b)}else if(W){C.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ee]),C.__webglDepthbuffer[ee]===void 0)C.__webglDepthbuffer[ee]=i.createRenderbuffer(),re(C.__webglDepthbuffer[ee],b,!1);else{const oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=C.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,U)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),re(C.__webglDepthbuffer,b,!1);else{const ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(b,C,W){const ee=n.get(b);C!==void 0&&ue(ee.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&De(b)}function z(b){const C=b.texture,W=n.get(b),ee=n.get(C);b.addEventListener("dispose",D);const oe=b.textures,U=b.isWebGLCubeRenderTarget===!0,ve=oe.length>1;if(ve||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=C.version,o.memory.textures++),U){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let Fe=0;Fe<C.mipmaps.length;Fe++)W.__webglFramebuffer[me][Fe]=i.createFramebuffer()}else W.__webglFramebuffer[me]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)W.__webglFramebuffer[me]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ve)for(let me=0,Fe=oe.length;me<Fe;me++){const Ye=n.get(oe[me]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&ge(b)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<oe.length;me++){const Fe=oe[me];W.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[me]);const Ye=s.convert(Fe.format,Fe.colorSpace),fe=s.convert(Fe.type),Me=A(Fe.internalFormat,Ye,fe,Fe.colorSpace,b.isXRRenderTarget===!0),Ie=q(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Me,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,W.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),re(W.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),pe(i.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0)for(let Fe=0;Fe<C.mipmaps.length;Fe++)ue(W.__webglFramebuffer[me][Fe],b,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe);else ue(W.__webglFramebuffer[me],b,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(C)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let me=0,Fe=oe.length;me<Fe;me++){const Ye=oe[me],fe=n.get(Ye);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),pe(i.TEXTURE_2D,Ye),ue(W.__webglFramebuffer,b,Ye,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),p(Ye)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(me=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ee.__webglTexture),pe(me,C),C.mipmaps&&C.mipmaps.length>0)for(let Fe=0;Fe<C.mipmaps.length;Fe++)ue(W.__webglFramebuffer[Fe],b,C,i.COLOR_ATTACHMENT0,me,Fe);else ue(W.__webglFramebuffer,b,C,i.COLOR_ATTACHMENT0,me,0);p(C)&&h(me),t.unbindTexture()}b.depthBuffer&&De(b)}function se(b){const C=b.textures;for(let W=0,ee=C.length;W<ee;W++){const oe=C[W];if(p(oe)){const U=y(b),ve=n.get(oe).__webglTexture;t.bindTexture(U,ve),h(U),t.unbindTexture()}}}const xe=[],M=[];function de(b){if(b.samples>0){if(ge(b)===!1){const C=b.textures,W=b.width,ee=b.height;let oe=i.COLOR_BUFFER_BIT;const U=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(b),me=C.length>1;if(me)for(let Fe=0;Fe<C.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Fe=0;Fe<C.length;Fe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Fe]);const Ye=n.get(C[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,W,ee,0,0,W,ee,oe,i.NEAREST),x===!0&&(xe.length=0,M.length=0,xe.push(i.COLOR_ATTACHMENT0+Fe),b.depthBuffer&&b.resolveDepthBuffer===!1&&(xe.push(U),M.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,M)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Fe=0;Fe<C.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Fe]);const Ye=n.get(C[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&x){const C=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function q(b){return Math.min(r.maxSamples,b.samples)}function ge(b){const C=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ae(b){const C=o.render.frame;l.get(b)!==C&&(l.set(b,C),b.update())}function Ee(b,C){const W=b.colorSpace,ee=b.format,oe=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||W!==Er&&W!==Zn&&(et.getTransfer(W)===at?(ee!==cn||oe!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function ne(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(d.width=b.naturalWidth||b.width,d.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(d.width=b.displayWidth,d.height=b.displayHeight):(d.width=b.width,d.height=b.height),d}this.allocateTextureUnit=S,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=G,this.rebindTextures=O,this.setupRenderTarget=z,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge}function Um(i,e){function t(n,r=Zn){let s;const o=et.getTransfer(r);if(n===In)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qx)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wx)return i.BYTE;if(n===Xx)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===$x)return i.ALPHA;if(n===Yx)return i.RGB;if(n===cn)return i.RGBA;if(n===jx)return i.LUMINANCE;if(n===Kx)return i.LUMINANCE_ALPHA;if(n===nr)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Zx)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Jx)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===Ps||n===Rs||n===Ls||n===ks)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===xa||n===la||n===ca)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===aa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===ua||n===fa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===da||n===ua)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ha||n===pa||n===ma||n===Ea||n===ga||n===Ca||n===Aa||n===va||n===Ba||n===_a||n===Da||n===Fa||n===ya||n===Ma)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ha)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ma)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Is||n===wa||n===Sa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Is)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qx||n===ba||n===Ta||n===Pa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Is)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Nm extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ms extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,x=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const E of e.hand.values()){const p=t.getJointPose(E,n),h=this._getHandJoint(d,E);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const l=d.joints["index-finger-tip"],c=d.joints["thumb-tip"],u=l.position.distanceTo(c.position),f=.02,m=.005;d.inputState.pinching&&u>f+m?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&u<=f-m&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(x.matrix.fromArray(s.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,s.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(s.linearVelocity)):x.hasLinearVelocity=!1,s.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(s.angularVelocity)):x.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return a!==null&&(a.visible=r!==null),x!==null&&(x.visible=s!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ms;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hm=`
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

}`;class Gm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:zm,fragmentShader:Hm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vm extends gr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",x=1,d=null,l=null,c=null,u=null,f=null,m=null;const E=new Gm,p=t.getContextAttributes();let h=null,y=null;const A=[],g=[],F=new Je;let _=null;const D=new qt;D.viewport=new gt;const T=new qt;T.viewport=new gt;const v=[D,T],B=new Nm;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let $=A[I];return $===void 0&&($=new Ro,A[I]=$),$.getTargetRaySpace()},this.getControllerGrip=function(I){let $=A[I];return $===void 0&&($=new Ro,A[I]=$),$.getGripSpace()},this.getHand=function(I){let $=A[I];return $===void 0&&($=new Ro,A[I]=$),$.getHandSpace()};function S(I){const $=g.indexOf(I.inputSource);if($===-1)return;const ue=A[$];ue!==void 0&&(ue.update(I.inputSource,I.frame,d||o),ue.dispatchEvent({type:I.type,data:I.inputSource}))}function k(){r.removeEventListener("select",S),r.removeEventListener("selectstart",S),r.removeEventListener("selectend",S),r.removeEventListener("squeeze",S),r.removeEventListener("squeezestart",S),r.removeEventListener("squeezeend",S),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",N);for(let I=0;I<A.length;I++){const $=g[I];$!==null&&(g[I]=null,A[I].disconnect($))}P=null,L=null,E.reset(),e.setRenderTarget(h),f=null,u=null,c=null,r=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){s=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(I){d=I},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",S),r.addEventListener("selectstart",S),r.addEventListener("selectend",S),r.addEventListener("squeeze",S),r.addEventListener("squeezestart",S),r.addEventListener("squeezeend",S),r.addEventListener("end",k),r.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(F),r.renderState.layers===void 0){const $={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wi(f.framebufferWidth,f.framebufferHeight,{format:cn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let $=null,ue=null,re=null;p.depth&&(re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=p.stencil?hr:nr,ue=p.stencil?fr:Mi);const Ce={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(Ce),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new wi(u.textureWidth,u.textureHeight,{format:cn,type:In,depthTexture:new fl(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(x),d=null,o=await r.requestReferenceSpace(a),Be.setContext(r),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function N(I){for(let $=0;$<I.removed.length;$++){const ue=I.removed[$],re=g.indexOf(ue);re>=0&&(g[re]=null,A[re].disconnect(ue))}for(let $=0;$<I.added.length;$++){const ue=I.added[$];let re=g.indexOf(ue);if(re===-1){for(let De=0;De<A.length;De++)if(De>=g.length){g.push(ue),re=De;break}else if(g[De]===null){g[De]=ue,re=De;break}if(re===-1)break}const Ce=A[re];Ce&&Ce.connect(ue)}}const V=new J,H=new J;function G(I,$,ue){V.setFromMatrixPosition($.matrixWorld),H.setFromMatrixPosition(ue.matrixWorld);const re=V.distanceTo(H),Ce=$.projectionMatrix.elements,De=ue.projectionMatrix.elements,O=Ce[14]/(Ce[10]-1),z=Ce[14]/(Ce[10]+1),se=(Ce[9]+1)/Ce[5],xe=(Ce[9]-1)/Ce[5],M=(Ce[8]-1)/Ce[0],de=(De[8]+1)/De[0],q=O*M,ge=O*de,Ae=re/(-M+de),Ee=Ae*-M;if($.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Ee),I.translateZ(Ae),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),Ce[10]===-1)I.projectionMatrix.copy($.projectionMatrix),I.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const ne=O+Ae,b=z+Ae,C=q-Ee,W=ge+(re-Ee),ee=se*z/b*ne,oe=xe*z/b*ne;I.projectionMatrix.makePerspective(C,W,ee,oe,ne,b),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function ae(I,$){$===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices($.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;let $=I.near,ue=I.far;E.texture!==null&&(E.depthNear>0&&($=E.depthNear),E.depthFar>0&&(ue=E.depthFar)),B.near=T.near=D.near=$,B.far=T.far=D.far=ue,(P!==B.near||L!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,L=B.far),D.layers.mask=I.layers.mask|2,T.layers.mask=I.layers.mask|4,B.layers.mask=D.layers.mask|T.layers.mask;const re=I.parent,Ce=B.cameras;ae(B,re);for(let De=0;De<Ce.length;De++)ae(Ce[De],re);Ce.length===2?G(B,D,T):B.projectionMatrix.copy(D.projectionMatrix),Q(I,B,re)};function Q(I,$,ue){ue===null?I.matrix.copy($.matrixWorld):(I.matrix.copy(ue.matrixWorld),I.matrix.invert(),I.matrix.multiply($.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy($.projectionMatrix),I.projectionMatrixInverse.copy($.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=La*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return x},this.setFoveation=function(I){x=I,u!==null&&(u.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(B)};let Z=null;function pe(I,$){if(l=$.getViewerPose(d||o),m=$,l!==null){const ue=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let re=!1;ue.length!==B.cameras.length&&(B.cameras.length=0,re=!0);for(let De=0;De<ue.length;De++){const O=ue[De];let z=null;if(f!==null)z=f.getViewport(O);else{const xe=c.getViewSubImage(u,O);z=xe.viewport,De===0&&(e.setRenderTargetTextures(y,xe.colorTexture,u.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(y))}let se=v[De];se===void 0&&(se=new qt,se.layers.enable(De),se.viewport=new gt,v[De]=se),se.matrix.fromArray(O.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(O.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(z.x,z.y,z.width,z.height),De===0&&(B.matrix.copy(se.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),re===!0&&B.cameras.push(se)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const De=c.getDepthInformation(ue[0]);De&&De.isValid&&De.texture&&E.init(e,De,r.renderState)}}for(let ue=0;ue<A.length;ue++){const re=g[ue],Ce=A[ue];re!==null&&Ce!==void 0&&Ce.update(re,$,d||o)}Z&&Z(I,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}const Be=new ul;Be.setAnimationLoop(pe),this.setAnimationLoop=function(I){Z=I},this.dispose=function(){}}}const mi=new Un,Wm=new mt;function Xm(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,xl(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,y,A,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),c(p,h)):h.isMeshPhongMaterial?(s(p,h),l(p,h)):h.isMeshStandardMaterial?(s(p,h),u(p,h),h.isMeshPhysicalMaterial&&f(p,h,g)):h.isMeshMatcapMaterial?(s(p,h),m(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),E(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?x(p,h,y,A):h.isSpriteMaterial?d(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Ht&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Ht&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const y=e.get(h),A=y.envMap,g=y.envMapRotation;A&&(p.envMap.value=A,mi.copy(g),mi.x*=-1,mi.y*=-1,mi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),p.envMapRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(mi)),p.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function x(p,h,y,A){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=A*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function c(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function u(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ht&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,h){h.matcap&&(p.matcap.value=h.matcap)}function E(p,h){const y=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function qm(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function x(y,A){const g=A.program;n.uniformBlockBinding(y,g)}function d(y,A){let g=r[y.id];g===void 0&&(m(y),g=l(y),r[y.id]=g,y.addEventListener("dispose",p));const F=A.program;n.updateUBOMapping(y,F);const _=e.render.frame;s[y.id]!==_&&(u(y),s[y.id]=_)}function l(y){const A=c();y.__bindingPointIndex=A;const g=i.createBuffer(),F=y.__size,_=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,F,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,g),g}function c(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const A=r[y.id],g=y.uniforms,F=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,D=g.length;_<D;_++){const T=Array.isArray(g[_])?g[_]:[g[_]];for(let v=0,B=T.length;v<B;v++){const P=T[v];if(f(P,_,v,F)===!0){const L=P.__offset,S=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let N=0;N<S.length;N++){const V=S[N],H=E(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,L+k,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,A,g,F){const _=y.value,D=A+"_"+g;if(F[D]===void 0)return typeof _=="number"||typeof _=="boolean"?F[D]=_:F[D]=_.clone(),!0;{const T=F[D];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return F[D]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function m(y){const A=y.uniforms;let g=0;const F=16;for(let D=0,T=A.length;D<T;D++){const v=Array.isArray(A[D])?A[D]:[A[D]];for(let B=0,P=v.length;B<P;B++){const L=v[B],S=Array.isArray(L.value)?L.value:[L.value];for(let k=0,N=S.length;k<N;k++){const V=S[k],H=E(V),G=g%F,ae=G%H.boundary,Q=G+ae;g+=ae,Q!==0&&F-Q<H.storage&&(g+=F-Q),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=g,g+=H.storage}}}const _=g%F;return _>0&&(g+=F-_),y.__size=g,y.__cache={},this}function E(y){const A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=48,A.storage=48):y.isMatrix4?(A.boundary=64,A.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),A}function p(y){const A=y.target;A.removeEventListener("dispose",p);const g=o.indexOf(A.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function h(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:x,update:d,dispose:h}}class gl{constructor(e={}){const{canvas:t=Rd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:d=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),E=new Int32Array(4);let p=null,h=null;const y=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=ni,this.toneMappingExposure=1;const g=this;let F=!1,_=0,D=0,T=null,v=-1,B=null;const P=new gt,L=new gt;let S=null;const k=new ot(0);let N=0,V=t.width,H=t.height,G=1,ae=null,Q=null;const Z=new gt(0,0,V,H),pe=new gt(0,0,V,H);let Be=!1;const I=new dl;let $=!1,ue=!1;const re=new mt,Ce=new mt,De=new J,O=new gt,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function xe(){return T===null?G:1}let M=n;function de(w,Y){return t.getContext(w,Y)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:x,preserveDrawingBuffer:d,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xa}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",ce,!1),M===null){const Y="webgl2";if(M=de(Y,w),M===null)throw de(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let q,ge,Ae,Ee,ne,b,C,W,ee,oe,U,ve,me,Fe,Ye,fe,Me,Ie,Ne,be,Ve,Oe,Ke,X;function ye(){q=new Jh(M),q.init(),Oe=new Um(M,q),ge=new Xh(M,q,e,Oe),Ae=new Lm(M,q),ge.reverseDepthBuffer&&u&&Ae.buffers.depth.setReversed(!0),Ee=new tp(M),ne=new Cm,b=new Im(M,q,Ae,ne,ge,Oe,Ee),C=new $h(g),W=new Zh(g),ee=new ou(M),Ke=new Vh(M,ee),oe=new Qh(M,ee,Ee,Ke),U=new ip(M,oe,ee,Ee),Ne=new np(M,ge,b),fe=new qh(ne),ve=new gm(g,C,W,q,ge,Ke,fe),me=new Xm(g,ne),Fe=new vm,Ye=new Mm(q),Ie=new Gh(g,C,W,Ae,U,f,x),Me=new Pm(g,U,ge),X=new qm(M,Ee,ge,Ae),be=new Wh(M,q,Ee),Ve=new ep(M,q,Ee),Ee.programs=ve.programs,g.capabilities=ge,g.extensions=q,g.properties=ne,g.renderLists=Fe,g.shadowMap=Me,g.state=Ae,g.info=Ee}ye();const R=new Vm(g,M);this.xr=R,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){const w=q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(V,H,!1))},this.getSize=function(w){return w.set(V,H)},this.setSize=function(w,Y,te=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,H=Y,t.width=Math.floor(w*G),t.height=Math.floor(Y*G),te===!0&&(t.style.width=w+"px",t.style.height=Y+"px"),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(V*G,H*G).floor()},this.setDrawingBufferSize=function(w,Y,te){V=w,H=Y,G=te,t.width=Math.floor(w*te),t.height=Math.floor(Y*te),this.setViewport(0,0,w,Y)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,Y,te,ie){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,Y,te,ie),Ae.viewport(P.copy(Z).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(pe)},this.setScissor=function(w,Y,te,ie){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,Y,te,ie),Ae.scissor(L.copy(pe).multiplyScalar(G).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(w){Ae.setScissorTest(Be=w)},this.setOpaqueSort=function(w){ae=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(w=!0,Y=!0,te=!0){let ie=0;if(w){let K=!1;if(T!==null){const _e=T.texture.format;K=_e===Za||_e===Ka||_e===ja}if(K){const _e=T.texture.type,Te=_e===In||_e===Mi||_e===qr||_e===fr||_e===$a||_e===Ya,Re=Ie.getClearColor(),Le=Ie.getClearAlpha(),We=Re.r,Xe=Re.g,ke=Re.b;Te?(m[0]=We,m[1]=Xe,m[2]=ke,m[3]=Le,M.clearBufferuiv(M.COLOR,0,m)):(E[0]=We,E[1]=Xe,E[2]=ke,E[3]=Le,M.clearBufferiv(M.COLOR,0,E))}else ie|=M.COLOR_BUFFER_BIT}Y&&(ie|=M.DEPTH_BUFFER_BIT),te&&(ie|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Fe.dispose(),Ye.dispose(),ne.dispose(),C.dispose(),W.dispose(),U.dispose(),Ke.dispose(),X.dispose(),ve.dispose(),R.dispose(),R.removeEventListener("sessionstart",Br),R.removeEventListener("sessionend",rn),Mt.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const w=Ee.autoReset,Y=Me.enabled,te=Me.autoUpdate,ie=Me.needsUpdate,K=Me.type;ye(),Ee.autoReset=w,Me.enabled=Y,Me.autoUpdate=te,Me.needsUpdate=ie,Me.type=K}function ce(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Se(w){const Y=w.target;Y.removeEventListener("dispose",Se),Ge(Y)}function Ge(w){Ze(w),ne.remove(w)}function Ze(w){const Y=ne.get(w).programs;Y!==void 0&&(Y.forEach(function(te){ve.releaseProgram(te)}),w.isShaderMaterial&&ve.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,te,ie,K,_e){Y===null&&(Y=z);const Te=K.isMesh&&K.matrixWorld.determinant()<0,Re=Jl(w,Y,te,ie,K);Ae.setMaterial(ie,Te);let Le=te.index,We=1;if(ie.wireframe===!0){if(Le=oe.getWireframeAttribute(te),Le===void 0)return;We=2}const Xe=te.drawRange,ke=te.attributes.position;let nt=Xe.start*We,ct=(Xe.start+Xe.count)*We;_e!==null&&(nt=Math.max(nt,_e.start*We),ct=Math.min(ct,(_e.start+_e.count)*We)),Le!==null?(nt=Math.max(nt,0),ct=Math.min(ct,Le.count)):ke!=null&&(nt=Math.max(nt,0),ct=Math.min(ct,ke.count));const dt=ct-nt;if(dt<0||dt===1/0)return;Ke.setup(K,ie,Re,te,Le);let Nt,it=be;if(Le!==null&&(Nt=ee.get(Le),it=Ve,it.setIndex(Nt)),K.isMesh)ie.wireframe===!0?(Ae.setLineWidth(ie.wireframeLinewidth*xe()),it.setMode(M.LINES)):it.setMode(M.TRIANGLES);else if(K.isLine){let Ue=ie.linewidth;Ue===void 0&&(Ue=1),Ae.setLineWidth(Ue*xe()),K.isLineSegments?it.setMode(M.LINES):K.isLineLoop?it.setMode(M.LINE_LOOP):it.setMode(M.LINE_STRIP)}else K.isPoints?it.setMode(M.POINTS):K.isSprite&&it.setMode(M.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)it.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))it.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ue=K._multiDrawStarts,Bn=K._multiDrawCounts,rt=K._multiDrawCount,sn=Le?ee.get(Le).bytesPerElement:1,Pi=ne.get(ie).currentProgram.getUniforms();for(let Vt=0;Vt<rt;Vt++)Pi.setValue(M,"_gl_DrawID",Vt),it.render(Ue[Vt]/sn,Bn[Vt])}else if(K.isInstancedMesh)it.renderInstances(nt,dt,K.count);else if(te.isInstancedBufferGeometry){const Ue=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Bn=Math.min(te.instanceCount,Ue);it.renderInstances(nt,dt,Bn)}else it.render(nt,dt)};function ze(w,Y,te){w.transparent===!0&&w.side===Pn&&w.forceSinglePass===!1?(w.side=Ht,w.needsUpdate=!0,Ti(w,Y,te),w.side=si,w.needsUpdate=!0,Ti(w,Y,te),w.side=Pn):Ti(w,Y,te)}this.compile=function(w,Y,te=null){te===null&&(te=w),h=Ye.get(te),h.init(Y),A.push(h),te.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(h.pushLight(K),K.castShadow&&h.pushShadow(K))}),w!==te&&w.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(h.pushLight(K),K.castShadow&&h.pushShadow(K))}),h.setupLights();const ie=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const _e=K.material;if(_e)if(Array.isArray(_e))for(let Te=0;Te<_e.length;Te++){const Re=_e[Te];ze(Re,te,K),ie.add(Re)}else ze(_e,te,K),ie.add(_e)}),A.pop(),h=null,ie},this.compileAsync=function(w,Y,te=null){const ie=this.compile(w,Y,te);return new Promise(K=>{function _e(){if(ie.forEach(function(Te){ne.get(Te).currentProgram.isReady()&&ie.delete(Te)}),ie.size===0){K(w);return}setTimeout(_e,10)}q.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ut=null;function jt(w){Ut&&Ut(w)}function Br(){Mt.stop()}function rn(){Mt.start()}const Mt=new ul;Mt.setAnimationLoop(jt),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(w){Ut=w,R.setAnimationLoop(w),w===null?Mt.stop():Mt.start()},R.addEventListener("sessionstart",Br),R.addEventListener("sessionend",rn),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(R.cameraAutoUpdate===!0&&R.updateCamera(Y),Y=R.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,Y,T),h=Ye.get(w,A.length),h.init(Y),A.push(h),Ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),I.setFromProjectionMatrix(Ce),ue=this.localClippingEnabled,$=fe.init(this.clippingPlanes,ue),p=Fe.get(w,y.length),p.init(),y.push(p),R.enabled===!0&&R.isPresenting===!0){const _e=g.xr.getDepthSensingMesh();_e!==null&&Pe(_e,Y,-1/0,g.sortObjects)}Pe(w,Y,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(ae,Q),se=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,se&&Ie.addToRenderList(p,w),this.info.render.frame++,$===!0&&fe.beginShadows();const te=h.state.shadowsArray;Me.render(te,w,Y),$===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=p.opaque,K=p.transmissive;if(h.setupLights(),Y.isArrayCamera){const _e=Y.cameras;if(K.length>0)for(let Te=0,Re=_e.length;Te<Re;Te++){const Le=_e[Te];On(ie,K,w,Le)}se&&Ie.render(w);for(let Te=0,Re=_e.length;Te<Re;Te++){const Le=_e[Te];ht(p,w,Le,Le.viewport)}}else K.length>0&&On(ie,K,w,Y),se&&Ie.render(w),ht(p,w,Y);T!==null&&(b.updateMultisampleRenderTarget(T),b.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(g,w,Y),Ke.resetDefaultState(),v=-1,B=null,A.pop(),A.length>0?(h=A[A.length-1],$===!0&&fe.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Pe(w,Y,te,ie){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||I.intersectsSprite(w)){ie&&O.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);const Te=U.update(w),Re=w.material;Re.visible&&p.push(w,Te,Re,te,O.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||I.intersectsObject(w))){const Te=U.update(w),Re=w.material;if(ie&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),O.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),O.copy(Te.boundingSphere.center)),O.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(Re)){const Le=Te.groups;for(let We=0,Xe=Le.length;We<Xe;We++){const ke=Le[We],nt=Re[ke.materialIndex];nt&&nt.visible&&p.push(w,Te,nt,te,O.z,ke)}}else Re.visible&&p.push(w,Te,Re,te,O.z,null)}}const _e=w.children;for(let Te=0,Re=_e.length;Te<Re;Te++)Pe(_e[Te],Y,te,ie)}function ht(w,Y,te,ie){const K=w.opaque,_e=w.transmissive,Te=w.transparent;h.setupLightsView(te),$===!0&&fe.setGlobalState(g.clippingPlanes,te),ie&&Ae.viewport(P.copy(ie)),K.length>0&&bi(K,Y,te),_e.length>0&&bi(_e,Y,te),Te.length>0&&bi(Te,Y,te),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function On(w,Y,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ie.id]===void 0&&(h.state.transmissionRenderTarget[ie.id]=new wi(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Zr:In,minFilter:Di,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const _e=h.state.transmissionRenderTarget[ie.id],Te=ie.viewport||P;_e.setSize(Te.z,Te.w);const Re=g.getRenderTarget();g.setRenderTarget(_e),g.getClearColor(k),N=g.getClearAlpha(),N<1&&g.setClearColor(16777215,.5),g.clear(),se&&Ie.render(te);const Le=g.toneMapping;g.toneMapping=ni;const We=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),h.setupLightsView(ie),$===!0&&fe.setGlobalState(g.clippingPlanes,ie),bi(w,te,ie),b.updateMultisampleRenderTarget(_e),b.updateRenderTargetMipmap(_e),q.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ke=0,nt=Y.length;ke<nt;ke++){const ct=Y[ke],dt=ct.object,Nt=ct.geometry,it=ct.material,Ue=ct.group;if(it.side===Pn&&dt.layers.test(ie.layers)){const Bn=it.side;it.side=Ht,it.needsUpdate=!0,is(dt,te,ie,Nt,it,Ue),it.side=Bn,it.needsUpdate=!0,Xe=!0}}Xe===!0&&(b.updateMultisampleRenderTarget(_e),b.updateRenderTargetMipmap(_e))}g.setRenderTarget(Re),g.setClearColor(k,N),We!==void 0&&(ie.viewport=We),g.toneMapping=Le}function bi(w,Y,te){const ie=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,_e=w.length;K<_e;K++){const Te=w[K],Re=Te.object,Le=Te.geometry,We=ie===null?Te.material:ie,Xe=Te.group;Re.layers.test(te.layers)&&is(Re,Y,te,Le,We,Xe)}}function is(w,Y,te,ie,K,_e){w.onBeforeRender(g,Y,te,ie,K,_e),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(g,Y,te,ie,w,_e),K.transparent===!0&&K.side===Pn&&K.forceSinglePass===!1?(K.side=Ht,K.needsUpdate=!0,g.renderBufferDirect(te,Y,ie,K,w,_e),K.side=si,K.needsUpdate=!0,g.renderBufferDirect(te,Y,ie,K,w,_e),K.side=Pn):g.renderBufferDirect(te,Y,ie,K,w,_e),w.onAfterRender(g,Y,te,ie,K,_e)}function Ti(w,Y,te){Y.isScene!==!0&&(Y=z);const ie=ne.get(w),K=h.state.lights,_e=h.state.shadowsArray,Te=K.state.version,Re=ve.getParameters(w,K.state,_e,Y,te),Le=ve.getProgramCacheKey(Re);let We=ie.programs;ie.environment=w.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(w.isMeshStandardMaterial?W:C).get(w.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",Se),We=new Map,ie.programs=We);let Xe=We.get(Le);if(Xe!==void 0){if(ie.currentProgram===Xe&&ie.lightsStateVersion===Te)return d0(w,Re),Xe}else Re.uniforms=ve.getUniforms(w),w.onBeforeCompile(Re,g),Xe=ve.acquireProgram(Re,Le),We.set(Le,Xe),ie.uniforms=Re.uniforms;const ke=ie.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=fe.uniform),d0(w,Re),ie.needsLights=ec(w),ie.lightsStateVersion=Te,ie.needsLights&&(ke.ambientLightColor.value=K.state.ambient,ke.lightProbe.value=K.state.probe,ke.directionalLights.value=K.state.directional,ke.directionalLightShadows.value=K.state.directionalShadow,ke.spotLights.value=K.state.spot,ke.spotLightShadows.value=K.state.spotShadow,ke.rectAreaLights.value=K.state.rectArea,ke.ltc_1.value=K.state.rectAreaLTC1,ke.ltc_2.value=K.state.rectAreaLTC2,ke.pointLights.value=K.state.point,ke.pointLightShadows.value=K.state.pointShadow,ke.hemisphereLights.value=K.state.hemi,ke.directionalShadowMap.value=K.state.directionalShadowMap,ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ke.spotShadowMap.value=K.state.spotShadowMap,ke.spotLightMatrix.value=K.state.spotLightMatrix,ke.spotLightMap.value=K.state.spotLightMap,ke.pointShadowMap.value=K.state.pointShadowMap,ke.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.currentProgram=Xe,ie.uniformsList=null,Xe}function c0(w){if(w.uniformsList===null){const Y=w.currentProgram.getUniforms();w.uniformsList=Us.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function d0(w,Y){const te=ne.get(w);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function Jl(w,Y,te,ie,K){Y.isScene!==!0&&(Y=z),b.resetTextureUnits();const _e=Y.fog,Te=ie.isMeshStandardMaterial?Y.environment:null,Re=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Er,Le=(ie.isMeshStandardMaterial?W:C).get(ie.envMap||Te),We=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Xe=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ke=!!te.morphAttributes.position,nt=!!te.morphAttributes.normal,ct=!!te.morphAttributes.color;let dt=ni;ie.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(dt=g.toneMapping);const Nt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,it=Nt!==void 0?Nt.length:0,Ue=ne.get(ie),Bn=h.state.lights;if($===!0&&(ue===!0||w!==B)){const Kt=w===B&&ie.id===v;fe.setState(ie,w,Kt)}let rt=!1;ie.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Bn.state.version||Ue.outputColorSpace!==Re||K.isBatchedMesh&&Ue.batching===!1||!K.isBatchedMesh&&Ue.batching===!0||K.isBatchedMesh&&Ue.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ue.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ue.instancing===!1||!K.isInstancedMesh&&Ue.instancing===!0||K.isSkinnedMesh&&Ue.skinning===!1||!K.isSkinnedMesh&&Ue.skinning===!0||K.isInstancedMesh&&Ue.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ue.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ue.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ue.instancingMorph===!1&&K.morphTexture!==null||Ue.envMap!==Le||ie.fog===!0&&Ue.fog!==_e||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==fe.numPlanes||Ue.numIntersection!==fe.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==Xe||Ue.morphTargets!==ke||Ue.morphNormals!==nt||Ue.morphColors!==ct||Ue.toneMapping!==dt||Ue.morphTargetsCount!==it)&&(rt=!0):(rt=!0,Ue.__version=ie.version);let sn=Ue.currentProgram;rt===!0&&(sn=Ti(ie,Y,K));let Pi=!1,Vt=!1,_r=!1;const ut=sn.getUniforms(),fn=Ue.uniforms;if(Ae.useProgram(sn.program)&&(Pi=!0,Vt=!0,_r=!0),ie.id!==v&&(v=ie.id,Vt=!0),Pi||B!==w){Ae.buffers.depth.getReversed()?(re.copy(w.projectionMatrix),kd(re),Id(re),ut.setValue(M,"projectionMatrix",re)):ut.setValue(M,"projectionMatrix",w.projectionMatrix),ut.setValue(M,"viewMatrix",w.matrixWorldInverse);const zn=ut.map.cameraPosition;zn!==void 0&&zn.setValue(M,De.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&ut.setValue(M,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&ut.setValue(M,"isOrthographic",w.isOrthographicCamera===!0),B!==w&&(B=w,Vt=!0,_r=!0)}if(K.isSkinnedMesh){ut.setOptional(M,K,"bindMatrix"),ut.setOptional(M,K,"bindMatrixInverse");const Kt=K.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),ut.setValue(M,"boneTexture",Kt.boneTexture,b))}K.isBatchedMesh&&(ut.setOptional(M,K,"batchingTexture"),ut.setValue(M,"batchingTexture",K._matricesTexture,b),ut.setOptional(M,K,"batchingIdTexture"),ut.setValue(M,"batchingIdTexture",K._indirectTexture,b),ut.setOptional(M,K,"batchingColorTexture"),K._colorsTexture!==null&&ut.setValue(M,"batchingColorTexture",K._colorsTexture,b));const Dr=te.morphAttributes;if((Dr.position!==void 0||Dr.normal!==void 0||Dr.color!==void 0)&&Ne.update(K,te,sn),(Vt||Ue.receiveShadow!==K.receiveShadow)&&(Ue.receiveShadow=K.receiveShadow,ut.setValue(M,"receiveShadow",K.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(fn.envMap.value=Le,fn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(fn.envMapIntensity.value=Y.environmentIntensity),Vt&&(ut.setValue(M,"toneMappingExposure",g.toneMappingExposure),Ue.needsLights&&Ql(fn,_r),_e&&ie.fog===!0&&me.refreshFogUniforms(fn,_e),me.refreshMaterialUniforms(fn,ie,G,H,h.state.transmissionRenderTarget[w.id]),Us.upload(M,c0(Ue),fn,b)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Us.upload(M,c0(Ue),fn,b),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&ut.setValue(M,"center",K.center),ut.setValue(M,"modelViewMatrix",K.modelViewMatrix),ut.setValue(M,"normalMatrix",K.normalMatrix),ut.setValue(M,"modelMatrix",K.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Kt=ie.uniformsGroups;for(let zn=0,Hn=Kt.length;zn<Hn;zn++){const u0=Kt[zn];X.update(u0,sn),X.bind(u0,sn)}}return sn}function Ql(w,Y){w.ambientLightColor.needsUpdate=Y,w.lightProbe.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function ec(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,Y,te){ne.get(w.texture).__webglTexture=Y,ne.get(w.depthTexture).__webglTexture=te;const ie=ne.get(w);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=te===void 0,ie.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Y){const te=ne.get(w);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(w,Y=0,te=0){T=w,_=Y,D=te;let ie=!0,K=null,_e=!1,Te=!1;if(w){const Le=ne.get(w);if(Le.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(M.FRAMEBUFFER,null),ie=!1;else if(Le.__webglFramebuffer===void 0)b.setupRenderTarget(w);else if(Le.__hasExternalTextures)b.rebindTextures(w,ne.get(w.texture).__webglTexture,ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ke=w.depthTexture;if(Le.__boundDepthTexture!==ke){if(ke!==null&&ne.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(w)}}const We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Te=!0);const Xe=ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[Y])?K=Xe[Y][te]:K=Xe[Y],_e=!0):w.samples>0&&b.useMultisampledRTT(w)===!1?K=ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[te]:K=Xe,P.copy(w.viewport),L.copy(w.scissor),S=w.scissorTest}else P.copy(Z).multiplyScalar(G).floor(),L.copy(pe).multiplyScalar(G).floor(),S=Be;if(Ae.bindFramebuffer(M.FRAMEBUFFER,K)&&ie&&Ae.drawBuffers(w,K),Ae.viewport(P),Ae.scissor(L),Ae.setScissorTest(S),_e){const Le=ne.get(w.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Le.__webglTexture,te)}else if(Te){const Le=ne.get(w.texture),We=Y||0;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,Le.__webglTexture,te||0,We)}v=-1},this.readRenderTargetPixels=function(w,Y,te,ie,K,_e,Te){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){Ae.bindFramebuffer(M.FRAMEBUFFER,Re);try{const Le=w.texture,We=Le.format,Xe=Le.type;if(!ge.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-ie&&te>=0&&te<=w.height-K&&M.readPixels(Y,te,ie,K,Oe.convert(We),Oe.convert(Xe),_e)}finally{const Le=T!==null?ne.get(T).__webglFramebuffer:null;Ae.bindFramebuffer(M.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,Y,te,ie,K,_e,Te){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){const Le=w.texture,We=Le.format,Xe=Le.type;if(!ge.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=w.width-ie&&te>=0&&te<=w.height-K){Ae.bindFramebuffer(M.FRAMEBUFFER,Re);const ke=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,ke),M.bufferData(M.PIXEL_PACK_BUFFER,_e.byteLength,M.STREAM_READ),M.readPixels(Y,te,ie,K,Oe.convert(We),Oe.convert(Xe),0);const nt=T!==null?ne.get(T).__webglFramebuffer:null;Ae.bindFramebuffer(M.FRAMEBUFFER,nt);const ct=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Ld(M,ct,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,ke),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,_e),M.deleteBuffer(ke),M.deleteSync(ct),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Y=null,te=0){w.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,w=arguments[1]);const ie=Math.pow(2,-te),K=Math.floor(w.image.width*ie),_e=Math.floor(w.image.height*ie),Te=Y!==null?Y.x:0,Re=Y!==null?Y.y:0;b.setTexture2D(w,0),M.copyTexSubImage2D(M.TEXTURE_2D,te,0,0,Te,Re,K,_e),Ae.unbindTexture()},this.copyTextureToTexture=function(w,Y,te=null,ie=null,K=0){w.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,w=arguments[1],Y=arguments[2],K=arguments[3]||0,te=null);let _e,Te,Re,Le,We,Xe,ke,nt,ct;const dt=w.isCompressedTexture?w.mipmaps[K]:w.image;te!==null?(_e=te.max.x-te.min.x,Te=te.max.y-te.min.y,Re=te.isBox3?te.max.z-te.min.z:1,Le=te.min.x,We=te.min.y,Xe=te.isBox3?te.min.z:0):(_e=dt.width,Te=dt.height,Re=dt.depth||1,Le=0,We=0,Xe=0),ie!==null?(ke=ie.x,nt=ie.y,ct=ie.z):(ke=0,nt=0,ct=0);const Nt=Oe.convert(Y.format),it=Oe.convert(Y.type);let Ue;Y.isData3DTexture?(b.setTexture3D(Y,0),Ue=M.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(b.setTexture2DArray(Y,0),Ue=M.TEXTURE_2D_ARRAY):(b.setTexture2D(Y,0),Ue=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,Y.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,Y.unpackAlignment);const Bn=M.getParameter(M.UNPACK_ROW_LENGTH),rt=M.getParameter(M.UNPACK_IMAGE_HEIGHT),sn=M.getParameter(M.UNPACK_SKIP_PIXELS),Pi=M.getParameter(M.UNPACK_SKIP_ROWS),Vt=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,dt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,dt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Le),M.pixelStorei(M.UNPACK_SKIP_ROWS,We),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Xe);const _r=w.isDataArrayTexture||w.isData3DTexture,ut=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const fn=ne.get(w),Dr=ne.get(Y),Kt=ne.get(fn.__renderTarget),zn=ne.get(Dr.__renderTarget);Ae.bindFramebuffer(M.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Ae.bindFramebuffer(M.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let Hn=0;Hn<Re;Hn++)_r&&M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ne.get(w).__webglTexture,K,Xe+Hn),w.isDepthTexture?(ut&&M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ne.get(Y).__webglTexture,K,ct+Hn),M.blitFramebuffer(Le,We,_e,Te,ke,nt,_e,Te,M.DEPTH_BUFFER_BIT,M.NEAREST)):ut?M.copyTexSubImage3D(Ue,K,ke,nt,ct+Hn,Le,We,_e,Te):M.copyTexSubImage2D(Ue,K,ke,nt,ct+Hn,Le,We,_e,Te);Ae.bindFramebuffer(M.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else ut?w.isDataTexture||w.isData3DTexture?M.texSubImage3D(Ue,K,ke,nt,ct,_e,Te,Re,Nt,it,dt.data):Y.isCompressedArrayTexture?M.compressedTexSubImage3D(Ue,K,ke,nt,ct,_e,Te,Re,Nt,dt.data):M.texSubImage3D(Ue,K,ke,nt,ct,_e,Te,Re,Nt,it,dt):w.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,K,ke,nt,_e,Te,Nt,it,dt.data):w.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,K,ke,nt,dt.width,dt.height,Nt,dt.data):M.texSubImage2D(M.TEXTURE_2D,K,ke,nt,_e,Te,Nt,it,dt);M.pixelStorei(M.UNPACK_ROW_LENGTH,Bn),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,rt),M.pixelStorei(M.UNPACK_SKIP_PIXELS,sn),M.pixelStorei(M.UNPACK_SKIP_ROWS,Pi),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Vt),K===0&&Y.generateMipmaps&&M.generateMipmap(Ue),Ae.unbindTexture()},this.copyTextureToTexture3D=function(w,Y,te=null,ie=null,K=0){return w.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ie=arguments[1]||null,w=arguments[2],Y=arguments[3],K=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Y,te,ie,K)},this.initRenderTarget=function(w){ne.get(w).__webglFramebuffer===void 0&&b.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?b.setTextureCube(w,0):w.isData3DTexture?b.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?b.setTexture2DArray(w,0):b.setTexture2D(w,0),Ae.unbindTexture()},this.resetState=function(){_=0,D=0,T=null,Ae.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Cl extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $m{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ra,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rt=new J;class Vs{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rr extends es{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $i;const Sr=new J,Yi=new J,ji=new J,Ki=new Je,br=new Je,Al=new mt,ws=new J,Tr=new J,Ss=new J,fx=new Je,Lo=new Je,hx=new Je;class Gr extends Gt{constructor(e=new rr){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new Nn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $m(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new Vs(n,3,0,!1)),$i.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=$i,this.material=e,this.center=new Je(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),Al.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-ji.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;bs(ws.set(-.5,-.5,0),ji,o,Yi,r,s),bs(Tr.set(.5,-.5,0),ji,o,Yi,r,s),bs(Ss.set(.5,.5,0),ji,o,Yi,r,s),fx.set(0,0),Lo.set(1,0),hx.set(1,1);let a=e.ray.intersectTriangle(ws,Tr,Ss,!1,Sr);if(a===null&&(bs(Tr.set(-.5,.5,0),ji,o,Yi,r,s),Lo.set(0,1),a=e.ray.intersectTriangle(ws,Ss,Tr,!1,Sr),a===null))return;const x=e.ray.origin.distanceTo(Sr);x<e.near||x>e.far||t.push({distance:x,point:Sr.clone(),uv:tn.getInterpolation(Sr,ws,Tr,Ss,fx,Lo,hx,new Je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function bs(i,e,t,n,r,s){Ki.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(br.x=s*Ki.x-r*Ki.y,br.y=r*Ki.x+s*Ki.y):br.copy(Ki),i.copy(e),i.x+=br.x,i.y+=br.y,i.applyMatrix4(Al)}class vl extends Pt{constructor(e,t,n,r,s,o,a,x,d){super(e,t,n,r,s,o,a,x,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class t0 extends Nn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],x=[],d=new J,l=new Je;o.push(0,0,0),a.push(0,0,1),x.push(.5,.5);for(let c=0,u=3;c<=t;c++,u+=3){const f=n+c/t*r;d.x=e*Math.cos(f),d.y=e*Math.sin(f),o.push(d.x,d.y,d.z),a.push(0,0,1),l.x=(o[u]/e+1)/2,l.y=(o[u+1]/e+1)/2,x.push(l.x,l.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new Cn(o,3)),this.setAttribute("normal",new Cn(a,3)),this.setAttribute("uv",new Cn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t0(e.radius,e.segments,e.thetaStart,e.thetaLength)}}const px={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ym{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,x;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){a++,s===!1&&r.onStart!==void 0&&r.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,r.onProgress!==void 0&&r.onProgress(l,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return x?x(l):l},this.setURLModifier=function(l){return x=l,this},this.addHandler=function(l,c){return d.push(l,c),this},this.removeHandler=function(l){const c=d.indexOf(l);return c!==-1&&d.splice(c,2),this},this.getHandler=function(l){for(let c=0,u=d.length;c<u;c+=2){const f=d[c],m=d[c+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null}}}const jm=new Ym;class n0{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}n0.DEFAULT_MATERIAL_NAME="__DEFAULT";class Km extends n0{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=px.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=$r("img");function x(){l(),px.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(c){l(),r&&r(c),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){a.removeEventListener("load",x,!1),a.removeEventListener("error",d,!1)}return a.addEventListener("load",x,!1),a.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Bl extends n0{constructor(e){super(e)}load(e,t,n,r){const s=new Pt,o=new Km(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}const mx=new mt;class Zm{constructor(e,t,n=0,r=1/0){this.ray=new rl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mx),this}intersectObject(e,t=!0,n=[]){return Ia(e,this,n,t),n.sort(Ex),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ia(e[r],this,n,t);return n.sort(Ex),n}}function Ex(i,e){return i.distance-e.distance}function Ia(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Ia(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);const Jm={被黏住的雲:"c-cloud",麻糬的搗杵:"c-mallet",閃亮的細毛:"c-hairs",五顆星球的細毛:"c-hairs",有牙印的扳手:"c-wrench",插在機器上的星髓:"c-battery",臉頰裡的糖果:"c-candy",管線上的細毛:"c-pipe",補好的圍巾:"c-scarf",用星髓加熱的烤箱:"c-oven",抖抖的腳印:"c-dogprints",避雷針上的細毛:"c-rod",井裡的大毛球:"puffboss",大毛球身上的細毛:"puffboss",天文台頂的燈:"c-lamp",井壁上的蝌蚪塗鴉:"c-doodle",飄飄的尾巴:"c-tail",被抱著的星髓:"c-nightlight",沒有重量的腳印:"c-ghostprints",六張通緝令:"c-posters",抖抖的鈴鐺:"c-bell"},_l="星塵號：海盜公會追緝令",ai={sys:{name:"",blip:0},guagua:{name:"呱呱",img:"guagua",blip:392},doudou:{name:"抖抖",img:"doudou",blip:880},boss:{name:"海盜王",img:"boss",blip:700},liuli:{name:"琉璃",img:"liuli",blip:660},wisp:{name:"琉璃",img:"wisp",blip:990},tux:{name:"琉璃",img:"tux",blip:740},mochi:{name:"麻糬",img:"mochi",blip:520},nuonuo:{name:"諾諾",img:"nuonuo",blip:600},changchang:{name:"腸腸",img:"changchang",blip:330},gugu:{name:"咕咕博士",img:"gugu",blip:220},piaopiao:{name:"飄飄",img:"piaopiao",blip:784},miaomiao:{name:"喵喵",img:"miaomiao",blip:294}},Qm=[{who:"sys",text:"嗶——嗶——星塵號收到一份委託。",fx:"static"},{who:"liuli",text:"喵～妳就是傳說中的傭兵萱寶嗎？我是星靈貓，琉璃！"},{who:"liuli",text:"大事不好了！「海盜公會」把六顆星球的「星髓」偷走了！"},{who:"liuli",text:"六名海盜，六張通緝令。拜託妳，把星髓一顆一顆拿回來！",fx:"flash"},{who:"guagua",text:"報告船長！我是領航員呱呱，妳的搭檔。上次妳讓我當了一次青蛙船長，這次換妳。"},{who:"guagua",text:"Aye aye, captain！航線我來畫，委託我們一起完成。"},{who:"doudou",text:"汪！（抖抖抖抖）",fx:"shake"},{who:"guagua",text:"這是抖抖，船上的警衛。拿回來的星髓，就放在她的袋子裡保管。"},{who:"guagua",text:"出發前，安全帽戴好。……好，上車。"},{who:"liuli",text:"我會一路幫妳們加油的！第一站，雲朵星，出發喵～"}],Bt=[{id:1,name:"雲朵星",color:"#c9b6e4",essence:"雲朵星髓",pirate:"mochi",charge:"偷走雲朵星的星髓",code:"CLOUD",short:"7K2M",x:22,y:78,hint:"{{HINT_1：往第一個地點的提示，例如「去我們上次野餐的那片草地」}}",arrive:[{who:"sys",text:"雲朵星。天空是灰色的，雲被吹得七零八落。"},{who:"liuli",text:"就是她！海盜麻糬！星髓在她手上喵！"},{who:"mochi",text:"不、不准過來！這顆星髓我還要用！",fx:"shake"},{who:"guagua",text:"等等，她拿星髓在黏雲？……那些毛茸茸的球是什麼？長得像蝙蝠，還在吃雲！"},{who:"guagua",text:"萱寶，先幫她把雲收回來。"}],gameTitle:"修好雲朵星",gameBrief:"麻糬雲被困在雲牆迷宮裡了。舉起手機，真的走幾步（或按住「走」），繞過雲牆找到牠們，對準圓圈按「敲」，把牠們敲回天上。蝙蝠毛球飛過來，也可以敲。",finds:["第一朵：軟軟的，還留著搗杵的印子。","第二朵：上面貼著 OK 繃。是麻糬小時候搗壞的那一朵。","第三朵：雲裡藏著一張紙條——「不准吃」。","第四朵：被毛球咬了一口，邊邊缺了一角。","第五朵：最後一朵。雲朵星的天空，又有雲了。"],after:[{who:"mochi",text:"……雲回來了。真的回來了。"},{who:"mochi",text:"我們家世世代代把雲搗成麻糬。我手太笨，才離家去當海盜。"},{who:"mochi",text:"可是家裡的雲開始散掉的時候，我還是回來了。"},{who:"mochi",text:"……要吃麻糬嗎？剛搗好的。"},{who:"guagua",text:"不吃，我在節食。"},{who:"mochi",text:"傭兵，他是不是每次都這樣講，然後吃掉三個？"},{who:"liuli",text:"好感人喵～那星髓可以還我們了嗎？"}],question:"麻糬為什麼要偷星髓？出示證據！",clues:[{icon:"☁️",name:"被黏住的雲",desc:"每一朵雲的邊邊，都用星髓的光黏著。",correct:!0,reply:"她不是想要星髓，她是想留住家裡的雲。現在雲回來了，星髓就不需要了。"},{icon:"🔨",name:"麻糬的搗杵",desc:"握柄上全是 OK 繃。",reply:"呱呱：「這只能證明她的手真的很笨……」"},{icon:"✨",name:"閃亮的細毛",desc:"會發光的細毛，沾在每一朵被吃掉的雲旁邊。",reply:"呱呱：「這個很奇怪，但不是她偷星髓的理由。先收好。」"}],cleared:[{who:"mochi",text:"哼。雲都回來了，我還留著它幹嘛。……拿去。"},{who:"mochi",text:"聽好了，這是我「給」妳的，不是被搶走的。"},{who:"sys",text:"獲得了【雲朵星髓】。抖抖把它收進袋子裡。",fx:"flash"},{who:"liuli",text:"好耶！第一顆！傭兵好厲害喵！"},{who:"liuli",text:"快快快，下一站，甜點星！"}],evidence:{icon:"✨",name:"閃亮的細毛",desc:"在雲朵星發現。毛球經過的地方都有。"}},{id:2,name:"甜點星",color:"#f3b7cb",essence:"甜點星髓",pirate:"nuonuo",charge:"偷走甜點星的星髓",code:"CANDY",short:"3HP8",x:70,y:66,hint:"{{HINT_2：往第二個地點的提示}}",arrive:[{who:"sys",text:"甜點星。巨大的糖果工廠一動也不動，滾輪停了。"},{who:"liuli",text:"海盜諾諾！星髓就插在那台機器上喵！"},{who:"nuonuo",text:"（嘴裡塞滿）唔唔唔！不能拔！拔了工廠就沒電了！"},{who:"guagua",text:"一群毛球從管線裡湧出來了！還長得像蛇、老虎跟熊？！諾諾要把滾輪重新轉起來——萱寶，用拉糖畫一道牆，幫他擋住！"}],gameTitle:"修好甜點星",gameBrief:"用手指畫一條拉糖線，擋住蛇球、虎球跟熊球，保護諾諾。先畫好，再放它們進來，不用急。",after:[{who:"nuonuo",text:"轉了！我做的引擎接上了，滾輪自己轉起來了！"},{who:"nuonuo",text:"我從小就在那個滾輪裡跑。整座工廠的電，都是我跑出來的。"},{who:"nuonuo",text:"我離開，是因為我想「做」引擎，不想「當」引擎。結果我一走，工廠就停了。"},{who:"nuonuo",text:"後面那兩隻是我的工人。一隻整天跑滾輪，一隻整天偷吃糖，睡覺還倒栽蔥。薪水都是圓球麥片。"},{who:"nuonuo",text:"滾輪停太久，底下積了一堆……那個。"},{who:"guagua",text:"大便就大便。這個我們家每天都在清，專業的。"},{who:"liuli",text:"那現在工廠好了，星髓——"}],question:"諾諾為什麼要偷星髓？出示證據！",clues:[{icon:"🔧",name:"有牙印的扳手",desc:"確實是諾諾咬過的。",reply:"這只能證明他修東西的時候很用力。"},{icon:"🔋",name:"插在機器上的星髓",desc:"被當成電池，接了十七條電線。",correct:!0,reply:"他把星髓當成工廠的電池。滾輪重新轉起來，就不需要了。"},{icon:"🍬",name:"臉頰裡的糖果",desc:"一共四十七顆。",reply:"諾諾：「這、這是我的私人庫存！」"}],cleared:[{who:"nuonuo",text:"工廠有電了，這個還妳們！（從機器上拔下來，順手擦了擦）"},{who:"sys",text:"獲得了【甜點星髓】。有一點黏黏的。",fx:"flash"},{who:"guagua",text:"管線上也沾著那種發亮的細毛……"},{who:"liuli",text:"第二顆！別管什麼毛了，下一個，閃電星喵！"}],evidence:{icon:"✨",name:"管線上的細毛",desc:"在甜點星發現。跟雲朵星的一樣。"}},{id:3,name:"閃電星",color:"#39a9a3",essence:"閃電星髓",pirate:"changchang",charge:"偷走閃電星的星髓",code:"THUNDER",short:"9TQ4",x:30,y:50,hint:"{{HINT_3：往第三個地點的提示}}",arrive:[{who:"sys",text:"閃電星。雷聲不斷，小鎮卻一盞燈也沒有。"},{who:"doudou",text:"汪……汪嗚！（一聽到雷聲，整隻躲到妳背後）",fx:"shake"},{who:"changchang",text:"啊，客人！要吃麵包嗎？欸？通緝？我？"},{who:"liuli",text:"星髓在他的烤箱裡發光喵！"},{who:"changchang",text:"暴風把我圍巾上的六塊彩色補丁吹走了。沒有補丁，它接不住閃電。"},{who:"guagua",text:"暴風雨快打到小鎮了！六塊補丁，六個顏色，就掉在附近——萱寶，把它們找出來！"}],gameTitle:"修好閃電星",gameBrief:"在附近找出六塊彩色的補丁。找到一塊，就把它貼近鏡頭，讓顏色填滿探測器的圈圈，它就會縫回圍巾上。",after:[{who:"changchang",text:"六塊都回來了！補好的圍巾，閃電就能接進鎮上了。"},{who:"changchang",text:"小鎮停電很久了。大家沒有燈，至少還有熱麵包。"},{who:"doudou",text:"汪！汪汪！（從妳背後衝出來，撲上去）",fx:"shake"},{who:"changchang",text:"抖抖？！是妳啊！以前打雷的時候，妳都躲在我的圍巾裡。"},{who:"guagua",text:"原來她是在這裡長大的。難怪這麼怕打雷。"},{who:"liuli",text:"敘舊等一下再敘喵。星髓、星髓！"}],question:"腸腸為什麼要偷星髓？出示證據！",clues:[{icon:"🧣",name:"補好的圍巾",desc:"用閃電星的羊毛織的，六塊彩色補丁還有一點電。",reply:"呱呱：「這是他弄丟的東西，不是他偷星髓的理由。」"},{icon:"🍞",name:"用星髓加熱的烤箱",desc:"裡面有一整盤麵包，要送給全鎮的。",correct:!0,reply:"他用星髓點烤箱，餵飽沒有電的小鎮。現在閃電接回來了，星髓就不需要了。"},{icon:"🐾",name:"抖抖的腳印",desc:"繞著腸腸轉了十二圈。",reply:"這只能證明抖抖很開心。"}],cleared:[{who:"changchang",text:"燈亮了耶！那烤箱用閃電就好啦。來，這個還妳們，再送一條麵包。"},{who:"guagua",text:"辛苦的寶寶。六塊補丁，一塊都沒漏。"},{who:"sys",text:"獲得了【閃電星髓】。摸起來麻麻的。",fx:"flash"},{who:"liuli",text:"第三顆！一半了！下一站，下雨星喵！"},{who:"guagua",text:"……下雨星？"}],evidence:{icon:"⚡",name:"避雷針上的細毛",desc:"在閃電星發現。又是一樣的毛。"}},{id:4,name:"下雨星",color:"#a9b5ee",essence:"下雨星髓",pirate:"gugu",charge:"偷走下雨星的星髓",code:"RAIN",short:"5WD1",x:74,y:38,hint:"{{HINT_4：往第四個地點的提示}}",arrive:[{who:"sys",text:"下雨星。一顆只在夕陽時分才看得見的雨之星。現在，一滴雨也沒有。"},{who:"gugu",text:"咕……呱呱，你長高了。"},{who:"guagua",text:"……博士。通緝令上的海盜，是你？"},{who:"liuli",text:"星髓在天文台頂上當燈用喵！傭兵，快去拿！"},{who:"guagua",text:"他是把我養大的人。這一顆，我不搶。",fx:"shake"},{who:"sys",text:"呱呱的訊號中斷了。",fx:"static"},{who:"gugu",text:"孩子，別慌。天文台底下的雨井被毛球堵死了，雨回不了家。我只好把星髓點成燈塔，想跟別的星星借雨。"},{who:"gugu",text:"井裡的栓，只有從外面才拔得動。讓抖抖下去，妳在上面幫她拔。"}],gameTitle:"修好下雨星",gameBrief:"點一下金色的栓，把它拔掉。水、岩漿、毒水都會照著自己的方式流。護送抖抖走到井底。",after:[{who:"gugu",text:"那孩子是跟著一場青蛙雨掉下來的，還是蝌蚪，摔進我的天文台。"},{who:"gugu",text:"他學星星，是為了找自己從哪裡來。"},{who:"liuli",text:"博士博士，雨回來了，燈塔用不到了喵？"}],question:"咕咕博士為什麼要偷星髓？出示證據！",clues:[{icon:"🪣",name:"井裡的大毛球",desc:"把泉眼堵死的大傢伙。身上黏著閃亮的細毛。",reply:"這是雨回不了家的原因，不是他拿星髓的用途。"},{icon:"💡",name:"天文台頂的燈",desc:"星髓被裝在燈罩裡，朝著天空一閃一閃。",correct:!0,reply:"他把星髓當成燈塔，想從別的星星借雨回來。現在泉眼通了，下雨星有自己的雨了。"},{icon:"🐸",name:"井壁上的蝌蚪塗鴉",desc:"歪歪扭扭的星座，旁邊寫著「我家」。",reply:"咕咕博士：「咕……這個不能當證據，這個是寶物。」"}],cleared:[{who:"sys",text:"下雨了。",fx:"flash"},{who:"guagua",text:"……開完會囉。"},{who:"guagua",text:"好啦，不是開會。我說不搶，是真的。可是走到一半，看到一個影子跟著妳，就追過去了。沒追上。"},{who:"guagua",text:"{{GEORGE_LINE_4：我以前一直在找自己從哪裡來。現在我只想知道妳要去哪裡。}}"},{who:"gugu",text:"咕。拿去吧。不是給委託人，是給這位傭兵。"},{who:"sys",text:"獲得了【下雨星髓】。"},{who:"liuli",text:"第四顆……還差兩顆。（她舔了舔嘴巴）"}],evidence:{icon:"🪣",name:"大毛球身上的細毛",desc:"在下雨星的井底發現。"}},{id:5,name:"小夜燈星",color:"#96557c",essence:"小夜燈星髓",pirate:"piaopiao",charge:"偷走小夜燈星的星髓",code:"EMBER",short:"2LX6",x:28,y:24,hint:"{{HINT_5：往餐廳的提示}}",arrive:[{who:"sys",text:"小夜燈星。這裡不是星球，是一顆熄滅的恆星留下的餘燼。"},{who:"liuli",text:"第五名海盜，幽靈小狐，飄飄！星髓被她抱在懷裡喵！"},{who:"piaopiao",text:"……（張開嘴，卻沒有聲音）"},{who:"sys",text:"飄飄轉身飄進一棟小屋。門，自己關上了。",fx:"shake"},{who:"guagua",text:"好暗。好像我們去過的那個夜間動物園。希望這裡也一樣，沒有獅子。"},{who:"guagua",text:"……這屋子在鬧鬼吧。萱寶，妳先請。我、我幫妳顧後面。"}],gameTitle:"小夜燈星的鬼屋",gameBrief:"點一點屋子裡的東西，四處找線索。把五盞小夜燈全部點亮，看看飄飄到底在守著什麼。",after:[{who:"piaopiao",text:"……（她看著重新發光的餘燼，尾巴尖亮了一下）"},{who:"guagua",text:"全家福上有三隻小狐。現在，只剩她一隻守在這裡。"},{who:"liuli",text:"餘燼亮了耶！那她抱著的那顆——"}],question:"飄飄為什麼要偷星髓？出示證據！",clues:[{icon:"🦊",name:"飄飄的尾巴",desc:"尾巴尖有一點點狐火。",reply:"呱呱：「那是她自己的光，很小，不夠照亮這裡。」"},{icon:"🕯️",name:"被抱著的星髓",desc:"她把星髓當成小夜燈，放在餘燼旁邊。",correct:!0,reply:"她只是不想讓家完全暗掉。現在餘燼自己亮了，小夜燈就不需要了。"},{icon:"✨",name:"五顆星球的細毛",desc:"每一顆星球都有。到底是誰的？",reply:"呱呱：「這個我也很在意……但它不是飄飄的理由。先收好。」"}],cleared:[{who:"piaopiao",text:"……（她把星髓輕輕放進妳的手心）"},{who:"sys",text:"獲得了【小夜燈星髓】。",fx:"flash"},{who:"liuli",text:"五顆！只剩最後一顆了喵！快，驚喜星！"},{who:"guagua",text:"（小聲）萱寶……那個腳印，妳有看到嗎？"}],evidence:{icon:"🐾",name:"沒有重量的腳印",desc:"在小夜燈星發現。旁邊有閃亮的細毛。"}},{id:6,name:"驚喜星",color:"#8f9bdc",essence:"驚喜星髓",pirate:"miaomiao",charge:"偷走驚喜星的星髓",code:"BLUE",short:"8RF3",x:68,y:12,hint:"（不用移動。這顆星球，會自己過來。）",arrive:[{who:"sys",text:"驚喜星。沒有人能飛到這裡——是它，飄到了妳面前。"},{who:"guagua",text:"上次去這麼難到的地方，我們轉了兩次機。這次它自己過來，省多了。"},{who:"liuli",text:"最後一名海盜！星髓就在牠肚子底下喵！"},{who:"miaomiao",text:"……喵。（打了一個很長的呵欠）這顆星太冷了。星髓一離開肚子，就會結冰。"},{who:"miaomiao",text:"我聽說了。妳們把五顆星球都修好了，天也暖了。那這顆，我不用孵了。"},{who:"miaomiao",text:"是「海盜王」叫我們把星髓挖出來的。說這樣就能救家。……我們沒人見過海盜王，只聽過聲音。"},{who:"miaomiao",text:"拿去。妳不用開口，我本來就要給妳。"},{who:"sys",text:"獲得了【驚喜星髓】。六顆星髓，都在抖抖的袋子裡了。",fx:"flash"}],gameTitle:"最終決戰",gameBrief:"按住螢幕拖動星塵號，子彈會自動發射。被碰到也沒關係——撐下去，海盜們會趕來幫忙！",after:[],question:"",clues:[],cleared:[],evidence:{icon:"📜",name:"六張通緝令",desc:"每一張的簽發人，都是琉璃。"}}],Ei={tips:["咕。點金色的栓把它拔掉。先讓水把岩漿澆成石頭，再拔粉紅色的栓放抖抖下去。","鯊魚球和章魚球會撲向抖抖。牠們長得像海裡的東西，其實是毛做的，一樣怕水，也怕燙。寶石藏在岩漿底下，要不要拿，妳決定。","下面那池是毒水。水可以把毒沖淡，可是水被岩漿擋住了。想想先拔哪一根。","地板中間有排水孔，一路通到井底。倒下去的東西，會落在井底那傢伙頭上。","就是牠堵住了泉眼！手邊能倒的全倒在牠頭上。抖抖先別下去。上一層那根栓，現在還拔得到。"],hurt:"抖抖嚇得跳回原位了。這一層重來一次。",later:"那一根在更下面。先顧好抖抖這一層。",flee:"小傢伙逃走了！",stuck:"咕，卡住了嗎？按右下角的「這層重來」。",retry:"↺ 這層重來",win:"泉水湧出來了。雨，找到回家的路了。"},wn={rooms:{hall:"玄關",parlour:"客廳",kitchen:"廚房",attic:"閣樓"},start:"屋子裡黑漆漆的。門在背後「喀」一聲鎖上了。",t:{mat:"門口的地墊，有一角鼓鼓的。掀開來……底下壓著一把小鑰匙。",matDone:"地墊。底下已經沒有東西了。",clock:"掛鐘停在 3 點 15 分。鐘擺偶爾抖一下，像是有人在憋氣。",portrait:["三隻小狐的全家福。","……剛才，牠們的眼睛是不是動了一下？","最小的那隻抱著一盞小夜燈。牠在看妳。"],stairsDark:"樓梯上面一片漆黑。抖抖咬住妳的褲管不肯走。先讓這裡亮一點吧。",lampCold:"一盞小夜燈，冷冷的。要是有火就好了。",lampLit:"小夜燈亮著。一顆火星飄了出來，往客廳的方向飛去。",lampOn:"暖暖的光。影子都縮回角落裡了。",lampDry:"這盞燈的油乾了。光有火柴，點不起來。",lampOiled:"加好油了。可是還沒有火。",ember:"壁爐裡有一顆熄掉的餘燼。摸起來，還有一點點溫。",drawerLocked:"抽屜鎖著。鎖孔很小。",drawerOpen:"鑰匙轉開了抽屜。裡面有一盒火柴，還有半頁日記：「那個聲音說，把星髓挖出來，家就不會暗。可是那個聲音……沒有腳步聲。」",drawerDone:"抽屜空了。那半頁日記的字跡抖得很厲害。",box:"音樂盒，上面有個跳舞的小人。轉了轉發條，沒有聲音。底下少了一顆小齒輪。",boxWind:"把小齒輪裝回去，發條轉了三圈。叮叮咚咚……樓上傳來「喀噠」一聲。",boxDone:"音樂盒還在輕輕地響。是一首搖籃曲。",chair:"搖椅自己晃了一下。椅墊上，有一小撮閃亮的細毛。跟前四顆星球的一模一樣。",chairDone:"搖椅還在晃。明明沒有風。",window:"窗外什麼都沒有。……應該吧。",windowShadow:"窗外有個影子一閃而過。牠有尾巴，卻沒有發出一點聲音。",cabinet:"櫥櫃上掛著一個三位數的鎖。鎖的背面刻著一個小小的時鐘。",cabinetOpen:"鎖開了。裡面有一小罐燈油。",cabinetDone:"櫥櫃空了。門板後面有一排爪痕，很舊了。",lockWrong:"鎖沒有開。",jar:"餅乾罐裡沒有餅乾，只有一顆小齒輪。誰會把這個藏在這裡？",jarDone:"空的餅乾罐。",flour:"灑了一地的麵粉上有一排貓腳印。很淺很淺，像是沒有重量的東西踩出來的。腳印走到牆邊，就不見了。",flourDone:"那排腳印還在。飄飄是狐狸，這不是她的。",wardrobe:"衣櫃在發抖。妳一靠近，它就安靜了。裡面有東西，可是它不想出來。",wardrobeDone:"衣櫃空了，門還開著一條縫。",bed:"小小的床。棉被掀開了一角，枕頭邊放著一張畫：三隻小狐，和一顆很亮的星星。",moon:"圓窗外面沒有月亮。這顆星星熄滅以後，天就一直是黑的。",lampB:"飄飄把懷裡的小夜燈遞到妳面前。這是最後一盞。",pwindow:"窗外的樹枝在晃。可是，沒有風。",painting:"一幅畫：月亮底下的小屋，窗戶是亮的。這顆星星，以前有月亮。",shelf:"架上兩個玻璃罐，一罐餅乾，一罐方糖。放了很久很久了。",pans:"平底鍋、湯勺、砧板，掛得整整齊齊。……砧板剛剛是不是晃了一下？",basket:"籃子裡是木炭，鐵罐裡是麵粉。麵粉罐的蓋子沒有蓋好。",beam:"屋樑上的蜘蛛網，連蜘蛛都搬走了。",toybox:"玩具箱。最上面是一隻布做的小狐，耳朵被抱到起毛球了。"},fox:[{who:"sys",text:"衣櫃的門開了一條縫。一條發著微光的尾巴，慢慢露了出來。"},{who:"piaopiao",text:"……（她抱著一盞小夜燈飄出來，耳朵壓得低低的）"},{who:"guagua",text:"鬧鬼的原來就是她。……不對，她是在躲。萱寶，她在躲誰？"},{who:"piaopiao",text:"……（她把懷裡那盞小夜燈，慢慢遞到妳面前）"}],hints:{key:"門口那塊地墊，是不是鼓鼓的？",matches:"那把鑰匙很小。客廳的抽屜，鎖孔也很小。",hall:"有火柴了。先把玄關的小夜燈點起來。",kitchen:"廚房桌上也有一盞燈。",atticA:"玄關亮了，抖抖敢上樓了。閣樓也有燈。",oil:"櫥櫃的鎖是三個數字，旁邊刻著時鐘。玄關的鐘停在幾點幾分？",parlour:"客廳壁爐上那盞燈，要先加油，再點火。",crank:"廚房桌上那個粉紅色的餅乾罐，搖起來有聲音。",box:"小齒輪找到了。客廳的音樂盒，轉轉看。",fox:"樓上的衣櫃安靜下來了。去看看。",lampB:"點一下飄飄，幫她把懷裡那盞燈點亮。"},hintBtn:"問呱呱",count:"小夜燈",end:"五顆火星鑽進壁爐。餘燼，自己亮起來了。"},ko=[{who:"liuli",text:"六顆。都從星球裡挖出來了，而且每一顆，都是自願交出來的。"},{who:"liuli",text:"謝謝妳，傭兵。星髓搶不走，只能被「給」。所以我需要海盜去挖，再需要妳去收。",fx:"shake"},{who:"miaomiao",text:"……這個聲音。"},{who:"liuli",text:"妳們不是一直想知道海盜王是誰嗎？是我呀，喵。",fx:"flash"},{who:"guagua",text:"萱寶，退後！"},{who:"liuli",text:"我沒有身體，拿不動星髓。可是，拿著星髓的小狗——我拿得動。"},{who:"doudou",text:"汪？",fx:"shake"},{who:"boss",text:"汪哈哈哈哈！六顆星髓的力量，都是海盜王的了！",fx:"flash"},{who:"mochi",text:"海盜公會，全員集合！這次，我們站在傭兵這邊！"}],Io={cameos:[{shot:"☁️",lines:["雲牆！誰准妳欺負我的船員！","再來一道雲牆！船長我還沒打夠！"]},{shot:"🍬",lines:["滾輪衝擊——！吃我的糖果彈！","工廠重新開工！糖果彈第二批！"]},{shot:"🍞",lines:["麵包出爐囉～小心燙喔！","閃電圍巾～啊，纏到自己了。"]},{shot:"⭐",lines:["咕。星雨，落下。","咕。孩子，站穩。"]},{shot:"🔥",lines:["……（狐火，飄過去）","……（把小夜燈舉得高高的）"]},{shot:"🐾",lines:["喵。懶懶一掌。……好累。","喵。再一掌。就一掌。"]}],question:"護盾擋住了所有攻擊！它是用什麼做的？出示證據！",clues:[{icon:"📜",name:"六張通緝令",desc:"每一張的簽發人，都是琉璃。",reply:"呱呱：「這證明她騙了我們，但打不破護盾。」"},{icon:"✨",name:"閃亮的細毛",desc:"五顆星球上都有。跟她身上掉下來的一模一樣。",correct:!0,reply:"護盾是用偷來的顏色做的——那些細毛，就是從她身上掉下來的！"},{icon:"🔔",name:"抖抖的鈴鐺",desc:"還在響。抖抖還在裡面。",reply:"抖抖：「汪！」……她聽得到，可是護盾還在。"}]},eE=[{who:"sys",text:"光芒散去。偷來的顏色，一片一片從她身上剝落。",fx:"flash"},{who:"doudou",text:"汪？（搖尾巴）"},{who:"wisp",text:"……不要看我。"},{who:"wisp",text:"我沒有身體。從來沒有。我以為有了六顆星髓的力量，就能做一個出來。"},{who:"wisp",text:"所以我放毛球去咬星球，再騙海盜把星髓挖出來……對不起。"},{who:"guagua",text:"那些毛球……全都是妳掉的毛。"},{who:"piaopiao",text:"……（飄飄飄到她身邊，看著妳）"},{who:"guagua",text:"飄飄說：沒有身體是什麼感覺，她知道。"},{who:"sys",text:"六顆星髓從袋子裡飄了出來，停在妳面前。"}],Uo={prompt:"要用六顆星髓的力量，給琉璃一個真正的身體嗎？",yes:"給她",no:"不給"},tE=[{who:"sys",text:"妳舉起袋子。六顆星髓，一起亮了起來。",fx:"flash"}],nE=[{who:"sys",text:"妳把袋子收了起來。"},{who:"miaomiao",text:"……喵。（喵喵打了個呵欠，一掌把袋子拍倒了）"},{who:"sys",text:"六顆星髓滾了出來，自己亮了。它們本來就不是誰的東西——要給誰，它們自己決定。",fx:"flash"}],iE=[{who:"sys",text:"光裡走出來一隻貓。黑色的背，白色的肚子，四隻白襪子。",fx:"flash"},{who:"tux",text:"……黑的，跟白的？我吃了那麼多顏色，結果是黑白的？"},{who:"tux",text:"（低頭看了看自己的爪子）……有重量。我有重量了。"},{who:"sys",text:"六顆星髓，各自飛回了自己的星球。",fx:"flash"},{who:"mochi",text:"（撕掉最後一張通緝令）海盜王是吧？降級。第七號船員，試用期。工作內容：把妳自己掉的毛掃乾淨。"}],kt={intro:[{who:"sys",text:"六顆星球，全部恢復了顏色。",fx:"flash"},{who:"guagua",text:"回船艙吧，船長。大家好像偷偷準備了什麼。"}],help:"拖曳畫面可以轉頭。點地板走過去，點船員跟他說話。",count:"和大家說說話",talks:{mochi:[{who:"mochi",text:"萱寶，生日快樂！船長的位子今天讓給妳坐。只有今天！"},{who:"mochi",text:"對了，公會還有最後一張通緝令。通緝：呱呱。罪名：已讀不回，還有，浪漫絕緣體。"},{who:"mochi",text:"這一張要不要撕，妳自己決定。哼。"}],nuonuo:[{who:"nuonuo",text:"生日快樂！臉頰裡的糖果分妳一半！"},{who:"nuonuo",text:"還有圓球麥片。我藏了一整罐，誰都不給，只給妳。"}],changchang:[{who:"changchang",text:"生日快樂～蛋糕出爐囉！"},{who:"changchang",text:"本來想做臘腸炒飯口味的，被全船投票否決了。好可惜喔。"}],gugu:[{who:"gugu",text:"咕。生日快樂，孩子。"},{who:"gugu",text:"我看了一輩子星星。今天最亮的那一顆，不在天上。"}],piaopiao:[{who:"piaopiao",text:"……（生日快樂）"},{who:"piaopiao",text:"……（她把小夜燈舉高了一點，讓妳的臉亮亮的）"}],miaomiao:[{who:"miaomiao",text:"喵。生日快樂。"},{who:"miaomiao",text:"禮物？我把全船最暖的那塊地板讓給妳了。……算了，人類不懂。"}],tux:[{who:"tux",text:"……生日快樂。喵。（蹭了一下妳的手）"},{who:"tux",text:"以後掉的毛，我自己掃。……大部分。哼。"}],doudou:[{who:"doudou",text:"汪汪汪！！",fx:"shake"},{who:"sys",text:"抖抖在妳腳邊轉了十二圈，然後一屁股坐在妳的鞋子上。"}]},guaguaEarly:[{who:"guagua",text:"先去跟大家打聲招呼。我在這裡等妳，不會已讀不回。"}],guaguaReady:"大家都說完了。呱呱好像有話要說。",guaguaFinal:[{who:"guagua",text:"報告船長。六顆星髓都回家了，委託完成。"},{who:"guagua",text:"可是我還欠妳一樣東西。妳以前說過，想夢到漂亮的東西，還有可愛的鼠寶。"},{who:"guagua",text:"鼠寶家裡有了。漂亮的東西……我想了很久。"},{who:"tux",text:"……等一下。喉嚨、喉嚨怪怪的——",fx:"shake"}],giftLast:[{who:"guagua",text:"{{LOVE_LINE：生日快樂，萱寶。}}"}],cake:"腸腸烤的生日蛋糕。蠟燭插得歪歪的，可是每一根都點著。",window:"窗外，六顆星球都亮著。"},rE=[...kt.intro,...Object.values(kt.talks).flat(),...kt.guaguaFinal],sE="呱呱有東西要親手交給妳。抬頭看看他吧。",i0={1:{title:"搗麻糬大賽",brief:"二對一！你們兩支杵搗同一個臼：一人一下，輪流點自己那邊的「搗！」。同時下去會撞在一起。比麻糬先搗滿二十下。",winTip:"搗完了！二比一，贏得漂亮。",at:0,before:[{who:"mochi",text:"等一下。海盜的規矩：東西不能白給。跟我比搗麻糬，贏了才拿得走！"},{who:"guagua",text:"她一個，我們兩個。萱寶，手機放中間，我們一起上。"}],win:[{who:"mochi",text:"……輸了。兩個人一起搗，是比較快啦。"}]},2:{title:"搶糖果",brief:"二對一！糖果冒出來就點掉。左邊萱寶顧，右邊呱呱顧。來不及點的，會被諾諾吃掉。",winTip:"搶贏了！諾諾的臉頰今天比較扁。",at:0,before:[{who:"nuonuo",text:"還妳們可以，先比一場！搶糖果，誰搶得多誰贏。先說好，我嘴巴很大。"},{who:"guagua",text:"我在節食，所以我只搶不吃。萱寶，上！"}],win:[{who:"nuonuo",text:"（嘴裡只塞了一半）唔……妳們兩個手好快。"}]},3:{title:"閃電快手",brief:"二對一！閃電一亮就拍自己那邊的按鈕，誰先拍到都算你們的。太早拍不算，重來就好。",winTip:"拍到了！比閃電還快。",at:0,before:[{who:"changchang",text:"要拿星髓呀？那先陪我玩一下嘛！閃電一亮就拍，看誰快。"},{who:"guagua",text:"他手上還拿著麵包耶。萱寶，這場穩了。"}],win:[{who:"changchang",text:"哎呀，我捨不得放下麵包，慢了一點。妳們贏啦！"}]},4:{title:"博士的星星考試",brief:"二對一！博士會照順序點亮星星，你們照順序點回來。左邊兩顆萱寶點，右邊兩顆呱呱點。點錯了就再看一次。",winTip:"三題全對！博士點了點頭。",at:4,before:[{who:"gugu",text:"咕。既然回來了，就考考你們兩個。我點星星，你們照順序點回來。"},{who:"guagua",text:"博士的考試……萱寶，左邊交給妳，右邊我來。"}],win:[{who:"gugu",text:"咕。及格。他一個人考的時候，從來沒及格過。"}]},5:{title:"小夜燈翻翻牌",brief:"二對一！輪流翻兩張牌，找到一樣的就得分。順序是萱寶、呱呱、飄飄。",winTip:"牌翻完了！飄飄的尾巴搖了一下。",at:0,before:[{who:"sys",text:"飄飄沒有馬上交出星髓。她飄到桌邊，把十二張小卡一張一張蓋好。"},{who:"guagua",text:"她想玩翻牌，贏了才給。連幽靈都懂海盜的規矩。"}],win:[{who:"piaopiao",text:"……（她輸了，尾巴尖卻亮了一下）"}]}};var Dl={exports:{}};(function(i,e){(function(n,r){i.exports=r()})(typeof self<"u"?self:tc,function(){return function(t){var n={};function r(s){if(n[s])return n[s].exports;var o=n[s]={i:s,l:!1,exports:{}};return t[s].call(o.exports,o,o.exports,r),o.l=!0,o.exports}return r.m=t,r.c=n,r.d=function(s,o,a){r.o(s,o)||Object.defineProperty(s,o,{configurable:!1,enumerable:!0,get:a})},r.n=function(s){var o=s&&s.__esModule?function(){return s.default}:function(){return s};return r.d(o,"a",o),o},r.o=function(s,o){return Object.prototype.hasOwnProperty.call(s,o)},r.p="",r(r.s=3)}([function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=function(){function o(a,x){this.width=x,this.height=a.length/x,this.data=a}return o.createEmpty=function(a,x){return new o(new Uint8ClampedArray(a*x),a)},o.prototype.get=function(a,x){return a<0||a>=this.width||x<0||x>=this.height?!1:!!this.data[x*this.width+a]},o.prototype.set=function(a,x,d){this.data[x*this.width+a]=d?1:0},o.prototype.setRegion=function(a,x,d,l,c){for(var u=x;u<x+l;u++)for(var f=a;f<a+d;f++)this.set(f,u,!!c)},o}();n.BitMatrix=s},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(2);function o(x,d){return x^d}n.addOrSubtractGF=o;var a=function(){function x(d,l,c){this.primitive=d,this.size=l,this.generatorBase=c,this.expTable=new Array(this.size),this.logTable=new Array(this.size);for(var u=1,f=0;f<this.size;f++)this.expTable[f]=u,u=u*2,u>=this.size&&(u=(u^this.primitive)&this.size-1);for(var f=0;f<this.size-1;f++)this.logTable[this.expTable[f]]=f;this.zero=new s.default(this,Uint8ClampedArray.from([0])),this.one=new s.default(this,Uint8ClampedArray.from([1]))}return x.prototype.multiply=function(d,l){return d===0||l===0?0:this.expTable[(this.logTable[d]+this.logTable[l])%(this.size-1)]},x.prototype.inverse=function(d){if(d===0)throw new Error("Can't invert 0");return this.expTable[this.size-this.logTable[d]-1]},x.prototype.buildMonomial=function(d,l){if(d<0)throw new Error("Invalid monomial degree less than 0");if(l===0)return this.zero;var c=new Uint8ClampedArray(d+1);return c[0]=l,new s.default(this,c)},x.prototype.log=function(d){if(d===0)throw new Error("Can't take log(0)");return this.logTable[d]},x.prototype.exp=function(d){return this.expTable[d]},x}();n.default=a},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(1),o=function(){function a(x,d){if(d.length===0)throw new Error("No coefficients.");this.field=x;var l=d.length;if(l>1&&d[0]===0){for(var c=1;c<l&&d[c]===0;)c++;if(c===l)this.coefficients=x.zero.coefficients;else{this.coefficients=new Uint8ClampedArray(l-c);for(var u=0;u<this.coefficients.length;u++)this.coefficients[u]=d[c+u]}}else this.coefficients=d}return a.prototype.degree=function(){return this.coefficients.length-1},a.prototype.isZero=function(){return this.coefficients[0]===0},a.prototype.getCoefficient=function(x){return this.coefficients[this.coefficients.length-1-x]},a.prototype.addOrSubtract=function(x){var d;if(this.isZero())return x;if(x.isZero())return this;var l=this.coefficients,c=x.coefficients;l.length>c.length&&(d=[c,l],l=d[0],c=d[1]);for(var u=new Uint8ClampedArray(c.length),f=c.length-l.length,m=0;m<f;m++)u[m]=c[m];for(var m=f;m<c.length;m++)u[m]=s.addOrSubtractGF(l[m-f],c[m]);return new a(this.field,u)},a.prototype.multiply=function(x){if(x===0)return this.field.zero;if(x===1)return this;for(var d=this.coefficients.length,l=new Uint8ClampedArray(d),c=0;c<d;c++)l[c]=this.field.multiply(this.coefficients[c],x);return new a(this.field,l)},a.prototype.multiplyPoly=function(x){if(this.isZero()||x.isZero())return this.field.zero;for(var d=this.coefficients,l=d.length,c=x.coefficients,u=c.length,f=new Uint8ClampedArray(l+u-1),m=0;m<l;m++)for(var E=d[m],p=0;p<u;p++)f[m+p]=s.addOrSubtractGF(f[m+p],this.field.multiply(E,c[p]));return new a(this.field,f)},a.prototype.multiplyByMonomial=function(x,d){if(x<0)throw new Error("Invalid degree less than 0");if(d===0)return this.field.zero;for(var l=this.coefficients.length,c=new Uint8ClampedArray(l+x),u=0;u<l;u++)c[u]=this.field.multiply(this.coefficients[u],d);return new a(this.field,c)},a.prototype.evaluateAt=function(x){var d=0;if(x===0)return this.getCoefficient(0);var l=this.coefficients.length;if(x===1)return this.coefficients.forEach(function(u){d=s.addOrSubtractGF(d,u)}),d;d=this.coefficients[0];for(var c=1;c<l;c++)d=s.addOrSubtractGF(this.field.multiply(x,d),this.coefficients[c]);return d},a}();n.default=o},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(4),o=r(5),a=r(11),x=r(12);function d(u){var f=x.locate(u);if(!f)return null;for(var m=0,E=f;m<E.length;m++){var p=E[m],h=a.extract(u,p),y=o.decode(h.matrix);if(y)return{binaryData:y.bytes,data:y.text,chunks:y.chunks,version:y.version,location:{topRightCorner:h.mappingFunction(p.dimension,0),topLeftCorner:h.mappingFunction(0,0),bottomRightCorner:h.mappingFunction(p.dimension,p.dimension),bottomLeftCorner:h.mappingFunction(0,p.dimension),topRightFinderPattern:p.topRight,topLeftFinderPattern:p.topLeft,bottomLeftFinderPattern:p.bottomLeft,bottomRightAlignmentPattern:p.alignmentPattern}}}return null}var l={inversionAttempts:"attemptBoth"};function c(u,f,m,E){E===void 0&&(E={});var p=l;Object.keys(p||{}).forEach(function(D){p[D]=E[D]||p[D]});var h=p.inversionAttempts==="attemptBoth"||p.inversionAttempts==="invertFirst",y=p.inversionAttempts==="onlyInvert"||p.inversionAttempts==="invertFirst",A=s.binarize(u,f,m,h),g=A.binarized,F=A.inverted,_=d(y?F:g);return!_&&(p.inversionAttempts==="attemptBoth"||p.inversionAttempts==="invertFirst")&&(_=d(y?g:F)),_}c.default=c,n.default=c},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0),o=8,a=24;function x(c,u,f){return c<u?u:c>f?f:c}var d=function(){function c(u,f){this.width=u,this.data=new Uint8ClampedArray(u*f)}return c.prototype.get=function(u,f){return this.data[f*this.width+u]},c.prototype.set=function(u,f,m){this.data[f*this.width+u]=m},c}();function l(c,u,f,m){if(c.length!==u*f*4)throw new Error("Malformed data passed to binarizer.");for(var E=new d(u,f),p=0;p<u;p++)for(var h=0;h<f;h++){var y=c[(h*u+p)*4+0],A=c[(h*u+p)*4+1],g=c[(h*u+p)*4+2];E.set(p,h,.2126*y+.7152*A+.0722*g)}for(var F=Math.ceil(u/o),_=Math.ceil(f/o),D=new d(F,_),T=0;T<_;T++)for(var v=0;v<F;v++){for(var B=0,P=1/0,L=0,h=0;h<o;h++)for(var p=0;p<o;p++){var S=E.get(v*o+p,T*o+h);B+=S,P=Math.min(P,S),L=Math.max(L,S)}var k=B/Math.pow(o,2);if(L-P<=a&&(k=P/2,T>0&&v>0)){var N=(D.get(v,T-1)+2*D.get(v-1,T)+D.get(v-1,T-1))/4;P<N&&(k=N)}D.set(v,T,k)}var V=s.BitMatrix.createEmpty(u,f),H=null;m&&(H=s.BitMatrix.createEmpty(u,f));for(var T=0;T<_;T++)for(var v=0;v<F;v++){for(var G=x(v,2,F-3),ae=x(T,2,_-3),B=0,Q=-2;Q<=2;Q++)for(var Z=-2;Z<=2;Z++)B+=D.get(G+Q,ae+Z);for(var pe=B/25,Q=0;Q<o;Q++)for(var Z=0;Z<o;Z++){var p=v*o+Q,h=T*o+Z,Be=E.get(p,h);V.set(p,h,Be<=pe),m&&H.set(p,h,!(Be<=pe))}}return m?{binarized:V,inverted:H}:{binarized:V}}n.binarize=l},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0),o=r(6),a=r(9),x=r(10);function d(g,F){for(var _=g^F,D=0;_;)D++,_&=_-1;return D}function l(g,F){return F<<1|g}var c=[{bits:21522,formatInfo:{errorCorrectionLevel:1,dataMask:0}},{bits:20773,formatInfo:{errorCorrectionLevel:1,dataMask:1}},{bits:24188,formatInfo:{errorCorrectionLevel:1,dataMask:2}},{bits:23371,formatInfo:{errorCorrectionLevel:1,dataMask:3}},{bits:17913,formatInfo:{errorCorrectionLevel:1,dataMask:4}},{bits:16590,formatInfo:{errorCorrectionLevel:1,dataMask:5}},{bits:20375,formatInfo:{errorCorrectionLevel:1,dataMask:6}},{bits:19104,formatInfo:{errorCorrectionLevel:1,dataMask:7}},{bits:30660,formatInfo:{errorCorrectionLevel:0,dataMask:0}},{bits:29427,formatInfo:{errorCorrectionLevel:0,dataMask:1}},{bits:32170,formatInfo:{errorCorrectionLevel:0,dataMask:2}},{bits:30877,formatInfo:{errorCorrectionLevel:0,dataMask:3}},{bits:26159,formatInfo:{errorCorrectionLevel:0,dataMask:4}},{bits:25368,formatInfo:{errorCorrectionLevel:0,dataMask:5}},{bits:27713,formatInfo:{errorCorrectionLevel:0,dataMask:6}},{bits:26998,formatInfo:{errorCorrectionLevel:0,dataMask:7}},{bits:5769,formatInfo:{errorCorrectionLevel:3,dataMask:0}},{bits:5054,formatInfo:{errorCorrectionLevel:3,dataMask:1}},{bits:7399,formatInfo:{errorCorrectionLevel:3,dataMask:2}},{bits:6608,formatInfo:{errorCorrectionLevel:3,dataMask:3}},{bits:1890,formatInfo:{errorCorrectionLevel:3,dataMask:4}},{bits:597,formatInfo:{errorCorrectionLevel:3,dataMask:5}},{bits:3340,formatInfo:{errorCorrectionLevel:3,dataMask:6}},{bits:2107,formatInfo:{errorCorrectionLevel:3,dataMask:7}},{bits:13663,formatInfo:{errorCorrectionLevel:2,dataMask:0}},{bits:12392,formatInfo:{errorCorrectionLevel:2,dataMask:1}},{bits:16177,formatInfo:{errorCorrectionLevel:2,dataMask:2}},{bits:14854,formatInfo:{errorCorrectionLevel:2,dataMask:3}},{bits:9396,formatInfo:{errorCorrectionLevel:2,dataMask:4}},{bits:8579,formatInfo:{errorCorrectionLevel:2,dataMask:5}},{bits:11994,formatInfo:{errorCorrectionLevel:2,dataMask:6}},{bits:11245,formatInfo:{errorCorrectionLevel:2,dataMask:7}}],u=[function(g){return(g.y+g.x)%2===0},function(g){return g.y%2===0},function(g){return g.x%3===0},function(g){return(g.y+g.x)%3===0},function(g){return(Math.floor(g.y/2)+Math.floor(g.x/3))%2===0},function(g){return g.x*g.y%2+g.x*g.y%3===0},function(g){return(g.y*g.x%2+g.y*g.x%3)%2===0},function(g){return((g.y+g.x)%2+g.y*g.x%3)%2===0}];function f(g){var F=17+4*g.versionNumber,_=s.BitMatrix.createEmpty(F,F);_.setRegion(0,0,9,9,!0),_.setRegion(F-8,0,8,9,!0),_.setRegion(0,F-8,9,8,!0);for(var D=0,T=g.alignmentPatternCenters;D<T.length;D++)for(var v=T[D],B=0,P=g.alignmentPatternCenters;B<P.length;B++){var L=P[B];v===6&&L===6||v===6&&L===F-7||v===F-7&&L===6||_.setRegion(v-2,L-2,5,5,!0)}return _.setRegion(6,9,1,F-17,!0),_.setRegion(9,6,F-17,1,!0),g.versionNumber>6&&(_.setRegion(F-11,0,3,6,!0),_.setRegion(0,F-11,6,3,!0)),_}function m(g,F,_){for(var D=u[_.dataMask],T=g.height,v=f(F),B=[],P=0,L=0,S=!0,k=T-1;k>0;k-=2){k===6&&k--;for(var N=0;N<T;N++)for(var V=S?T-1-N:N,H=0;H<2;H++){var G=k-H;if(!v.get(G,V)){L++;var ae=g.get(G,V);D({y:V,x:G})&&(ae=!ae),P=l(ae,P),L===8&&(B.push(P),L=0,P=0)}}S=!S}return B}function E(g){var F=g.height,_=Math.floor((F-17)/4);if(_<=6)return x.VERSIONS[_-1];for(var D=0,T=5;T>=0;T--)for(var v=F-9;v>=F-11;v--)D=l(g.get(v,T),D);for(var B=0,v=5;v>=0;v--)for(var T=F-9;T>=F-11;T--)B=l(g.get(v,T),B);for(var P=1/0,L,S=0,k=x.VERSIONS;S<k.length;S++){var N=k[S];if(N.infoBits===D||N.infoBits===B)return N;var V=d(D,N.infoBits);V<P&&(L=N,P=V),V=d(B,N.infoBits),V<P&&(L=N,P=V)}if(P<=3)return L}function p(g){for(var F=0,_=0;_<=8;_++)_!==6&&(F=l(g.get(_,8),F));for(var D=7;D>=0;D--)D!==6&&(F=l(g.get(8,D),F));for(var T=g.height,v=0,D=T-1;D>=T-7;D--)v=l(g.get(8,D),v);for(var _=T-8;_<T;_++)v=l(g.get(_,8),v);for(var B=1/0,P=null,L=0,S=c;L<S.length;L++){var k=S[L],N=k.bits,V=k.formatInfo;if(N===F||N===v)return V;var H=d(F,N);H<B&&(P=V,B=H),F!==v&&(H=d(v,N),H<B&&(P=V,B=H))}return B<=3?P:null}function h(g,F,_){var D=F.errorCorrectionLevels[_],T=[],v=0;if(D.ecBlocks.forEach(function(ae){for(var Q=0;Q<ae.numBlocks;Q++)T.push({numDataCodewords:ae.dataCodewordsPerBlock,codewords:[]}),v+=ae.dataCodewordsPerBlock+D.ecCodewordsPerBlock}),g.length<v)return null;g=g.slice(0,v);for(var B=D.ecBlocks[0].dataCodewordsPerBlock,P=0;P<B;P++)for(var L=0,S=T;L<S.length;L++){var k=S[L];k.codewords.push(g.shift())}if(D.ecBlocks.length>1)for(var N=D.ecBlocks[0].numBlocks,V=D.ecBlocks[1].numBlocks,P=0;P<V;P++)T[N+P].codewords.push(g.shift());for(;g.length>0;)for(var H=0,G=T;H<G.length;H++){var k=G[H];k.codewords.push(g.shift())}return T}function y(g){var F=E(g);if(!F)return null;var _=p(g);if(!_)return null;var D=m(g,F,_),T=h(D,F,_.errorCorrectionLevel);if(!T)return null;for(var v=T.reduce(function(H,G){return H+G.numDataCodewords},0),B=new Uint8ClampedArray(v),P=0,L=0,S=T;L<S.length;L++){var k=S[L],N=a.decode(k.codewords,k.codewords.length-k.numDataCodewords);if(!N)return null;for(var V=0;V<k.numDataCodewords;V++)B[P++]=N[V]}try{return o.decode(B,F.versionNumber)}catch{return null}}function A(g){if(g==null)return null;var F=y(g);if(F)return F;for(var _=0;_<g.width;_++)for(var D=_+1;D<g.height;D++)g.get(_,D)!==g.get(D,_)&&(g.set(_,D,!g.get(_,D)),g.set(D,_,!g.get(D,_)));return y(g)}n.decode=A},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(7),o=r(8),a;(function(E){E.Numeric="numeric",E.Alphanumeric="alphanumeric",E.Byte="byte",E.Kanji="kanji",E.ECI="eci"})(a=n.Mode||(n.Mode={}));var x;(function(E){E[E.Terminator=0]="Terminator",E[E.Numeric=1]="Numeric",E[E.Alphanumeric=2]="Alphanumeric",E[E.Byte=4]="Byte",E[E.Kanji=8]="Kanji",E[E.ECI=7]="ECI"})(x||(x={}));function d(E,p){for(var h=[],y="",A=[10,12,14][p],g=E.readBits(A);g>=3;){var F=E.readBits(10);if(F>=1e3)throw new Error("Invalid numeric value above 999");var _=Math.floor(F/100),D=Math.floor(F/10)%10,T=F%10;h.push(48+_,48+D,48+T),y+=_.toString()+D.toString()+T.toString(),g-=3}if(g===2){var F=E.readBits(7);if(F>=100)throw new Error("Invalid numeric value above 99");var _=Math.floor(F/10),D=F%10;h.push(48+_,48+D),y+=_.toString()+D.toString()}else if(g===1){var F=E.readBits(4);if(F>=10)throw new Error("Invalid numeric value above 9");h.push(48+F),y+=F.toString()}return{bytes:h,text:y}}var l=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function c(E,p){for(var h=[],y="",A=[9,11,13][p],g=E.readBits(A);g>=2;){var F=E.readBits(11),_=Math.floor(F/45),D=F%45;h.push(l[_].charCodeAt(0),l[D].charCodeAt(0)),y+=l[_]+l[D],g-=2}if(g===1){var _=E.readBits(6);h.push(l[_].charCodeAt(0)),y+=l[_]}return{bytes:h,text:y}}function u(E,p){for(var h=[],y="",A=[8,16,16][p],g=E.readBits(A),F=0;F<g;F++){var _=E.readBits(8);h.push(_)}try{y+=decodeURIComponent(h.map(function(D){return"%"+("0"+D.toString(16)).substr(-2)}).join(""))}catch{}return{bytes:h,text:y}}function f(E,p){for(var h=[],y="",A=[8,10,12][p],g=E.readBits(A),F=0;F<g;F++){var _=E.readBits(13),D=Math.floor(_/192)<<8|_%192;D<7936?D+=33088:D+=49472,h.push(D>>8,D&255),y+=String.fromCharCode(o.shiftJISTable[D])}return{bytes:h,text:y}}function m(E,p){for(var h,y,A,g,F=new s.BitStream(E),_=p<=9?0:p<=26?1:2,D={text:"",bytes:[],chunks:[],version:p};F.available()>=4;){var T=F.readBits(4);if(T===x.Terminator)return D;if(T===x.ECI)F.readBits(1)===0?D.chunks.push({type:a.ECI,assignmentNumber:F.readBits(7)}):F.readBits(1)===0?D.chunks.push({type:a.ECI,assignmentNumber:F.readBits(14)}):F.readBits(1)===0?D.chunks.push({type:a.ECI,assignmentNumber:F.readBits(21)}):D.chunks.push({type:a.ECI,assignmentNumber:-1});else if(T===x.Numeric){var v=d(F,_);D.text+=v.text,(h=D.bytes).push.apply(h,v.bytes),D.chunks.push({type:a.Numeric,text:v.text})}else if(T===x.Alphanumeric){var B=c(F,_);D.text+=B.text,(y=D.bytes).push.apply(y,B.bytes),D.chunks.push({type:a.Alphanumeric,text:B.text})}else if(T===x.Byte){var P=u(F,_);D.text+=P.text,(A=D.bytes).push.apply(A,P.bytes),D.chunks.push({type:a.Byte,bytes:P.bytes,text:P.text})}else if(T===x.Kanji){var L=f(F,_);D.text+=L.text,(g=D.bytes).push.apply(g,L.bytes),D.chunks.push({type:a.Kanji,bytes:L.bytes,text:L.text})}}if(F.available()===0||F.readBits(F.available())===0)return D}n.decode=m},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=function(){function o(a){this.byteOffset=0,this.bitOffset=0,this.bytes=a}return o.prototype.readBits=function(a){if(a<1||a>32||a>this.available())throw new Error("Cannot read "+a.toString()+" bits");var x=0;if(this.bitOffset>0){var d=8-this.bitOffset,l=a<d?a:d,c=d-l,u=255>>8-l<<c;x=(this.bytes[this.byteOffset]&u)>>c,a-=l,this.bitOffset+=l,this.bitOffset===8&&(this.bitOffset=0,this.byteOffset++)}if(a>0){for(;a>=8;)x=x<<8|this.bytes[this.byteOffset]&255,this.byteOffset++,a-=8;if(a>0){var c=8-a,u=255>>c<<c;x=x<<a|(this.bytes[this.byteOffset]&u)>>c,this.bitOffset+=a}}return x},o.prototype.available=function(){return 8*(this.bytes.length-this.byteOffset)-this.bitOffset},o}();n.BitStream=s},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0}),n.shiftJISTable={32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:165,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:8254,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:92,33120:12316,33121:8214,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:8722,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:162,33170:163,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:172,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081}},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(1),o=r(2);function a(c,u,f,m){var E;u.degree()<f.degree()&&(E=[f,u],u=E[0],f=E[1]);for(var p=u,h=f,y=c.zero,A=c.one;h.degree()>=m/2;){var g=p,F=y;if(p=h,y=A,p.isZero())return null;h=g;for(var _=c.zero,D=p.getCoefficient(p.degree()),T=c.inverse(D);h.degree()>=p.degree()&&!h.isZero();){var v=h.degree()-p.degree(),B=c.multiply(h.getCoefficient(h.degree()),T);_=_.addOrSubtract(c.buildMonomial(v,B)),h=h.addOrSubtract(p.multiplyByMonomial(v,B))}if(A=_.multiplyPoly(y).addOrSubtract(F),h.degree()>=p.degree())return null}var P=A.getCoefficient(0);if(P===0)return null;var L=c.inverse(P);return[A.multiply(L),h.multiply(L)]}function x(c,u){var f=u.degree();if(f===1)return[u.getCoefficient(1)];for(var m=new Array(f),E=0,p=1;p<c.size&&E<f;p++)u.evaluateAt(p)===0&&(m[E]=c.inverse(p),E++);return E!==f?null:m}function d(c,u,f){for(var m=f.length,E=new Array(m),p=0;p<m;p++){for(var h=c.inverse(f[p]),y=1,A=0;A<m;A++)p!==A&&(y=c.multiply(y,s.addOrSubtractGF(1,c.multiply(f[A],h))));E[p]=c.multiply(u.evaluateAt(h),c.inverse(y)),c.generatorBase!==0&&(E[p]=c.multiply(E[p],h))}return E}function l(c,u){var f=new Uint8ClampedArray(c.length);f.set(c);for(var m=new s.default(285,256,0),E=new o.default(m,f),p=new Uint8ClampedArray(u),h=!1,y=0;y<u;y++){var A=E.evaluateAt(m.exp(y+m.generatorBase));p[p.length-1-y]=A,A!==0&&(h=!0)}if(!h)return f;var g=new o.default(m,p),F=a(m,m.buildMonomial(u,1),g,u);if(F===null)return null;var _=x(m,F[0]);if(_==null)return null;for(var D=d(m,F[1],_),T=0;T<_.length;T++){var v=f.length-1-m.log(_[T]);if(v<0)return null;f[v]=s.addOrSubtractGF(f[v],D[T])}return f}n.decode=l},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0}),n.VERSIONS=[{infoBits:null,versionNumber:1,alignmentPatternCenters:[],errorCorrectionLevels:[{ecCodewordsPerBlock:7,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:13,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:13}]},{ecCodewordsPerBlock:17,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:2,alignmentPatternCenters:[6,18],errorCorrectionLevels:[{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:34}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:28}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]}]},{infoBits:null,versionNumber:3,alignmentPatternCenters:[6,22],errorCorrectionLevels:[{ecCodewordsPerBlock:15,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:55}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:13}]}]},{infoBits:null,versionNumber:4,alignmentPatternCenters:[6,26],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:80}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:32}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:5,alignmentPatternCenters:[6,30],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:43}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:11},{numBlocks:2,dataCodewordsPerBlock:12}]}]},{infoBits:null,versionNumber:6,alignmentPatternCenters:[6,34],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:27}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:31892,versionNumber:7,alignmentPatternCenters:[6,22,38],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:78}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:31}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:13},{numBlocks:1,dataCodewordsPerBlock:14}]}]},{infoBits:34236,versionNumber:8,alignmentPatternCenters:[6,24,42],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:97}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:38},{numBlocks:2,dataCodewordsPerBlock:39}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:18},{numBlocks:2,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:14},{numBlocks:2,dataCodewordsPerBlock:15}]}]},{infoBits:39577,versionNumber:9,alignmentPatternCenters:[6,26,46],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:12},{numBlocks:4,dataCodewordsPerBlock:13}]}]},{infoBits:42195,versionNumber:10,alignmentPatternCenters:[6,28,50],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68},{numBlocks:2,dataCodewordsPerBlock:69}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:43},{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]}]},{infoBits:48118,versionNumber:11,alignmentPatternCenters:[6,30,54],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:81}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:50},{numBlocks:4,dataCodewordsPerBlock:51}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:22},{numBlocks:4,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:12},{numBlocks:8,dataCodewordsPerBlock:13}]}]},{infoBits:51042,versionNumber:12,alignmentPatternCenters:[6,32,58],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:92},{numBlocks:2,dataCodewordsPerBlock:93}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:20},{numBlocks:6,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:55367,versionNumber:13,alignmentPatternCenters:[6,34,62],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:37},{numBlocks:1,dataCodewordsPerBlock:38}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:20},{numBlocks:4,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:11},{numBlocks:4,dataCodewordsPerBlock:12}]}]},{infoBits:58893,versionNumber:14,alignmentPatternCenters:[6,26,46,66],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:40},{numBlocks:5,dataCodewordsPerBlock:41}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:16},{numBlocks:5,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:5,dataCodewordsPerBlock:13}]}]},{infoBits:63784,versionNumber:15,alignmentPatternCenters:[6,26,48,70],errorCorrectionLevels:[{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:87},{numBlocks:1,dataCodewordsPerBlock:88}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:41},{numBlocks:5,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:7,dataCodewordsPerBlock:13}]}]},{infoBits:68472,versionNumber:16,alignmentPatternCenters:[6,26,50,74],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:98},{numBlocks:1,dataCodewordsPerBlock:99}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:70749,versionNumber:17,alignmentPatternCenters:[6,30,54,78],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:1,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22},{numBlocks:15,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:17,dataCodewordsPerBlock:15}]}]},{infoBits:76311,versionNumber:18,alignmentPatternCenters:[6,30,56,82],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:120},{numBlocks:1,dataCodewordsPerBlock:121}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:43},{numBlocks:4,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:1,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:19,dataCodewordsPerBlock:15}]}]},{infoBits:79154,versionNumber:19,alignmentPatternCenters:[6,30,58,86],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:113},{numBlocks:4,dataCodewordsPerBlock:114}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:44},{numBlocks:11,dataCodewordsPerBlock:45}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:21},{numBlocks:4,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:13},{numBlocks:16,dataCodewordsPerBlock:14}]}]},{infoBits:84390,versionNumber:20,alignmentPatternCenters:[6,34,62,90],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:41},{numBlocks:13,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:5,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:15},{numBlocks:10,dataCodewordsPerBlock:16}]}]},{infoBits:87683,versionNumber:21,alignmentPatternCenters:[6,28,50,72,94],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:116},{numBlocks:4,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:16},{numBlocks:6,dataCodewordsPerBlock:17}]}]},{infoBits:92361,versionNumber:22,alignmentPatternCenters:[6,26,50,74,98],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:111},{numBlocks:7,dataCodewordsPerBlock:112}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:13}]}]},{infoBits:96236,versionNumber:23,alignmentPatternCenters:[6,30,54,74,102],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:121},{numBlocks:5,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:47},{numBlocks:14,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:16,dataCodewordsPerBlock:15},{numBlocks:14,dataCodewordsPerBlock:16}]}]},{infoBits:102084,versionNumber:24,alignmentPatternCenters:[6,28,54,80,106],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:45},{numBlocks:14,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:30,dataCodewordsPerBlock:16},{numBlocks:2,dataCodewordsPerBlock:17}]}]},{infoBits:102881,versionNumber:25,alignmentPatternCenters:[6,32,58,84,110],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:106},{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:47},{numBlocks:13,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:110507,versionNumber:26,alignmentPatternCenters:[6,30,58,86,114],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:114},{numBlocks:2,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:46},{numBlocks:4,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:28,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:33,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]}]},{infoBits:110734,versionNumber:27,alignmentPatternCenters:[6,34,62,90,118],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:23},{numBlocks:26,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:117786,versionNumber:28,alignmentPatternCenters:[6,26,50,74,98,122],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:117},{numBlocks:10,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:45},{numBlocks:23,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:24},{numBlocks:31,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:31,dataCodewordsPerBlock:16}]}]},{infoBits:119615,versionNumber:29,alignmentPatternCenters:[6,30,54,78,102,126],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:116},{numBlocks:7,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:21,dataCodewordsPerBlock:45},{numBlocks:7,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:23},{numBlocks:37,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:26,dataCodewordsPerBlock:16}]}]},{infoBits:126325,versionNumber:30,alignmentPatternCenters:[6,26,52,78,104,130],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:115},{numBlocks:10,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:47},{numBlocks:10,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:25,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:25,dataCodewordsPerBlock:16}]}]},{infoBits:127568,versionNumber:31,alignmentPatternCenters:[6,30,56,82,108,134],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:3,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:46},{numBlocks:29,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:24},{numBlocks:1,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:133589,versionNumber:32,alignmentPatternCenters:[6,34,60,86,112,138],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:24},{numBlocks:35,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:35,dataCodewordsPerBlock:16}]}]},{infoBits:136944,versionNumber:33,alignmentPatternCenters:[6,30,58,86,114,142],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:21,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:24},{numBlocks:19,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:141498,versionNumber:34,alignmentPatternCenters:[6,34,62,90,118,146],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:6,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:44,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:59,dataCodewordsPerBlock:16},{numBlocks:1,dataCodewordsPerBlock:17}]}]},{infoBits:145311,versionNumber:35,alignmentPatternCenters:[6,30,54,78,102,126,150],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:121},{numBlocks:7,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:47},{numBlocks:26,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:39,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:41,dataCodewordsPerBlock:16}]}]},{infoBits:150283,versionNumber:36,alignmentPatternCenters:[6,24,50,76,102,128,154],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:121},{numBlocks:14,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:47},{numBlocks:34,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:46,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:64,dataCodewordsPerBlock:16}]}]},{infoBits:152622,versionNumber:37,alignmentPatternCenters:[6,28,54,80,106,132,158],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:46},{numBlocks:14,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:49,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:24,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:158308,versionNumber:38,alignmentPatternCenters:[6,32,58,84,110,136,162],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:122},{numBlocks:18,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:46},{numBlocks:32,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:48,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:15},{numBlocks:32,dataCodewordsPerBlock:16}]}]},{infoBits:161089,versionNumber:39,alignmentPatternCenters:[6,26,54,82,110,138,166],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:40,dataCodewordsPerBlock:47},{numBlocks:7,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:43,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:15},{numBlocks:67,dataCodewordsPerBlock:16}]}]},{infoBits:167017,versionNumber:40,alignmentPatternCenters:[6,30,58,86,114,142,170],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:118},{numBlocks:6,dataCodewordsPerBlock:119}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:18,dataCodewordsPerBlock:47},{numBlocks:31,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:24},{numBlocks:34,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:15},{numBlocks:61,dataCodewordsPerBlock:16}]}]}]},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0);function o(l,c,u,f){var m=l.x-c.x+u.x-f.x,E=l.y-c.y+u.y-f.y;if(m===0&&E===0)return{a11:c.x-l.x,a12:c.y-l.y,a13:0,a21:u.x-c.x,a22:u.y-c.y,a23:0,a31:l.x,a32:l.y,a33:1};var p=c.x-u.x,h=f.x-u.x,y=c.y-u.y,A=f.y-u.y,g=p*A-h*y,F=(m*A-h*E)/g,_=(p*E-m*y)/g;return{a11:c.x-l.x+F*c.x,a12:c.y-l.y+F*c.y,a13:F,a21:f.x-l.x+_*f.x,a22:f.y-l.y+_*f.y,a23:_,a31:l.x,a32:l.y,a33:1}}function a(l,c,u,f){var m=o(l,c,u,f);return{a11:m.a22*m.a33-m.a23*m.a32,a12:m.a13*m.a32-m.a12*m.a33,a13:m.a12*m.a23-m.a13*m.a22,a21:m.a23*m.a31-m.a21*m.a33,a22:m.a11*m.a33-m.a13*m.a31,a23:m.a13*m.a21-m.a11*m.a23,a31:m.a21*m.a32-m.a22*m.a31,a32:m.a12*m.a31-m.a11*m.a32,a33:m.a11*m.a22-m.a12*m.a21}}function x(l,c){return{a11:l.a11*c.a11+l.a21*c.a12+l.a31*c.a13,a12:l.a12*c.a11+l.a22*c.a12+l.a32*c.a13,a13:l.a13*c.a11+l.a23*c.a12+l.a33*c.a13,a21:l.a11*c.a21+l.a21*c.a22+l.a31*c.a23,a22:l.a12*c.a21+l.a22*c.a22+l.a32*c.a23,a23:l.a13*c.a21+l.a23*c.a22+l.a33*c.a23,a31:l.a11*c.a31+l.a21*c.a32+l.a31*c.a33,a32:l.a12*c.a31+l.a22*c.a32+l.a32*c.a33,a33:l.a13*c.a31+l.a23*c.a32+l.a33*c.a33}}function d(l,c){for(var u=a({x:3.5,y:3.5},{x:c.dimension-3.5,y:3.5},{x:c.dimension-6.5,y:c.dimension-6.5},{x:3.5,y:c.dimension-3.5}),f=o(c.topLeft,c.topRight,c.alignmentPattern,c.bottomLeft),m=x(f,u),E=s.BitMatrix.createEmpty(c.dimension,c.dimension),p=function(_,D){var T=m.a13*_+m.a23*D+m.a33;return{x:(m.a11*_+m.a21*D+m.a31)/T,y:(m.a12*_+m.a22*D+m.a32)/T}},h=0;h<c.dimension;h++)for(var y=0;y<c.dimension;y++){var A=y+.5,g=h+.5,F=p(A,g);E.set(y,h,l.get(Math.floor(F.x),Math.floor(F.y)))}return{matrix:E,mappingFunction:p}}n.extract=d},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=4,o=.5,a=1.5,x=function(A,g){return Math.sqrt(Math.pow(g.x-A.x,2)+Math.pow(g.y-A.y,2))};function d(A){return A.reduce(function(g,F){return g+F})}function l(A,g,F){var _,D,T,v,B=x(A,g),P=x(g,F),L=x(A,F),S,k,N;return P>=B&&P>=L?(_=[g,A,F],S=_[0],k=_[1],N=_[2]):L>=P&&L>=B?(D=[A,g,F],S=D[0],k=D[1],N=D[2]):(T=[A,F,g],S=T[0],k=T[1],N=T[2]),(N.x-k.x)*(S.y-k.y)-(N.y-k.y)*(S.x-k.x)<0&&(v=[N,S],S=v[0],N=v[1]),{bottomLeft:S,topLeft:k,topRight:N}}function c(A,g,F,_){var D=(d(f(A,F,_,5))/7+d(f(A,g,_,5))/7+d(f(F,A,_,5))/7+d(f(g,A,_,5))/7)/4;if(D<1)throw new Error("Invalid module size");var T=Math.round(x(A,g)/D),v=Math.round(x(A,F)/D),B=Math.floor((T+v)/2)+7;switch(B%4){case 0:B++;break;case 2:B--;break}return{dimension:B,moduleSize:D}}function u(A,g,F,_){var D=[{x:Math.floor(A.x),y:Math.floor(A.y)}],T=Math.abs(g.y-A.y)>Math.abs(g.x-A.x),v,B,P,L;T?(v=Math.floor(A.y),B=Math.floor(A.x),P=Math.floor(g.y),L=Math.floor(g.x)):(v=Math.floor(A.x),B=Math.floor(A.y),P=Math.floor(g.x),L=Math.floor(g.y));for(var S=Math.abs(P-v),k=Math.abs(L-B),N=Math.floor(-S/2),V=v<P?1:-1,H=B<L?1:-1,G=!0,ae=v,Q=B;ae!==P+V;ae+=V){var Z=T?Q:ae,pe=T?ae:Q;if(F.get(Z,pe)!==G&&(G=!G,D.push({x:Z,y:pe}),D.length===_+1))break;if(N+=k,N>0){if(Q===L)break;Q+=H,N-=S}}for(var Be=[],I=0;I<_;I++)D[I]&&D[I+1]?Be.push(x(D[I],D[I+1])):Be.push(0);return Be}function f(A,g,F,_){var D,T=g.y-A.y,v=g.x-A.x,B=u(A,g,F,Math.ceil(_/2)),P=u(A,{x:A.x-v,y:A.y-T},F,Math.ceil(_/2)),L=B.shift()+P.shift()-1;return(D=P.concat(L)).concat.apply(D,B)}function m(A,g){var F=d(A)/d(g),_=0;return g.forEach(function(D,T){_+=Math.pow(A[T]-D*F,2)}),{averageSize:F,error:_}}function E(A,g,F){try{var _=f(A,{x:-1,y:A.y},F,g.length),D=f(A,{x:A.x,y:-1},F,g.length),T={x:Math.max(0,A.x-A.y)-1,y:Math.max(0,A.y-A.x)-1},v=f(A,T,F,g.length),B={x:Math.min(F.width,A.x+A.y)+1,y:Math.min(F.height,A.y+A.x)+1},P=f(A,B,F,g.length),L=m(_,g),S=m(D,g),k=m(v,g),N=m(P,g),V=Math.sqrt(L.error*L.error+S.error*S.error+k.error*k.error+N.error*N.error),H=(L.averageSize+S.averageSize+k.averageSize+N.averageSize)/4,G=(Math.pow(L.averageSize-H,2)+Math.pow(S.averageSize-H,2)+Math.pow(k.averageSize-H,2)+Math.pow(N.averageSize-H,2))/H;return V+G}catch{return 1/0}}function p(A,g){for(var F=Math.round(g.x);A.get(F,Math.round(g.y));)F--;for(var _=Math.round(g.x);A.get(_,Math.round(g.y));)_++;for(var D=(F+_)/2,T=Math.round(g.y);A.get(Math.round(D),T);)T--;for(var v=Math.round(g.y);A.get(Math.round(D),v);)v++;var B=(T+v)/2;return{x:D,y:B}}function h(A){for(var g=[],F=[],_=[],D=[],T=function(Z){for(var pe=0,Be=!1,I=[0,0,0,0,0],$=function(re){var Ce=A.get(re,Z);if(Ce===Be)pe++;else{I=[I[1],I[2],I[3],I[4],pe],pe=1,Be=Ce;var De=d(I)/7,O=Math.abs(I[0]-De)<De&&Math.abs(I[1]-De)<De&&Math.abs(I[2]-3*De)<3*De&&Math.abs(I[3]-De)<De&&Math.abs(I[4]-De)<De&&!Ce,z=d(I.slice(-3))/3,se=Math.abs(I[2]-z)<z&&Math.abs(I[3]-z)<z&&Math.abs(I[4]-z)<z&&Ce;if(O){var xe=re-I[3]-I[4],M=xe-I[2],de={startX:M,endX:xe,y:Z},q=F.filter(function(Ee){return M>=Ee.bottom.startX&&M<=Ee.bottom.endX||xe>=Ee.bottom.startX&&M<=Ee.bottom.endX||M<=Ee.bottom.startX&&xe>=Ee.bottom.endX&&I[2]/(Ee.bottom.endX-Ee.bottom.startX)<a&&I[2]/(Ee.bottom.endX-Ee.bottom.startX)>o});q.length>0?q[0].bottom=de:F.push({top:de,bottom:de})}if(se){var ge=re-I[4],Ae=ge-I[3],de={startX:Ae,y:Z,endX:ge},q=D.filter(function(b){return Ae>=b.bottom.startX&&Ae<=b.bottom.endX||ge>=b.bottom.startX&&Ae<=b.bottom.endX||Ae<=b.bottom.startX&&ge>=b.bottom.endX&&I[2]/(b.bottom.endX-b.bottom.startX)<a&&I[2]/(b.bottom.endX-b.bottom.startX)>o});q.length>0?q[0].bottom=de:D.push({top:de,bottom:de})}}},ue=-1;ue<=A.width;ue++)$(ue);g.push.apply(g,F.filter(function(re){return re.bottom.y!==Z&&re.bottom.y-re.top.y>=2})),F=F.filter(function(re){return re.bottom.y===Z}),_.push.apply(_,D.filter(function(re){return re.bottom.y!==Z})),D=D.filter(function(re){return re.bottom.y===Z})},v=0;v<=A.height;v++)T(v);g.push.apply(g,F.filter(function(Z){return Z.bottom.y-Z.top.y>=2})),_.push.apply(_,D);var B=g.filter(function(Z){return Z.bottom.y-Z.top.y>=2}).map(function(Z){var pe=(Z.top.startX+Z.top.endX+Z.bottom.startX+Z.bottom.endX)/4,Be=(Z.top.y+Z.bottom.y+1)/2;if(A.get(Math.round(pe),Math.round(Be))){var I=[Z.top.endX-Z.top.startX,Z.bottom.endX-Z.bottom.startX,Z.bottom.y-Z.top.y+1],$=d(I)/I.length,ue=E({x:Math.round(pe),y:Math.round(Be)},[1,1,3,1,1],A);return{score:ue,x:pe,y:Be,size:$}}}).filter(function(Z){return!!Z}).sort(function(Z,pe){return Z.score-pe.score}).map(function(Z,pe,Be){if(pe>s)return null;var I=Be.filter(function(ue,re){return pe!==re}).map(function(ue){return{x:ue.x,y:ue.y,score:ue.score+Math.pow(ue.size-Z.size,2)/Z.size,size:ue.size}}).sort(function(ue,re){return ue.score-re.score});if(I.length<2)return null;var $=Z.score+I[0].score+I[1].score;return{points:[Z].concat(I.slice(0,2)),score:$}}).filter(function(Z){return!!Z}).sort(function(Z,pe){return Z.score-pe.score});if(B.length===0)return null;var P=l(B[0].points[0],B[0].points[1],B[0].points[2]),L=P.topRight,S=P.topLeft,k=P.bottomLeft,N=y(A,_,L,S,k),V=[];N&&V.push({alignmentPattern:{x:N.alignmentPattern.x,y:N.alignmentPattern.y},bottomLeft:{x:k.x,y:k.y},dimension:N.dimension,topLeft:{x:S.x,y:S.y},topRight:{x:L.x,y:L.y}});var H=p(A,L),G=p(A,S),ae=p(A,k),Q=y(A,_,H,G,ae);return Q&&V.push({alignmentPattern:{x:Q.alignmentPattern.x,y:Q.alignmentPattern.y},bottomLeft:{x:ae.x,y:ae.y},topLeft:{x:G.x,y:G.y},topRight:{x:H.x,y:H.y},dimension:Q.dimension}),V.length===0?null:V}n.locate=h;function y(A,g,F,_,D){var T,v,B;try{T=c(_,F,D,A),v=T.dimension,B=T.moduleSize}catch{return null}var P={x:F.x-_.x+D.x,y:F.y-_.y+D.y},L=(x(_,D)+x(_,F))/2/B,S=1-3/L,k={x:_.x+S*(P.x-_.x),y:_.y+S*(P.y-_.y)},N=g.map(function(H){var G=(H.top.startX+H.top.endX+H.bottom.startX+H.bottom.endX)/4,ae=(H.top.y+H.bottom.y+1)/2;if(A.get(Math.floor(G),Math.floor(ae))){var Q=[H.top.endX-H.top.startX,H.bottom.endX-H.bottom.startX,H.bottom.y-H.top.y+1];d(Q)/Q.length;var Z=E({x:Math.floor(G),y:Math.floor(ae)},[1,1,1],A),pe=Z+x({x:G,y:ae},k);return{x:G,y:ae,score:pe}}}).filter(function(H){return!!H}).sort(function(H,G){return H.score-G.score}),V=L>=15&&N.length?N[0]:k;return{alignmentPattern:V,dimension:v}}}]).default})})(Dl);var oE=Dl.exports;const aE=nc(oE),An=i=>document.querySelector(i);function Et(i,e="",t=""){const n=document.createElement(i);return e&&(n.className=e),t&&(n.innerHTML=t),n}const st=i=>new Promise(e=>setTimeout(e,i)),vr=()=>An("#layer"),je=i=>`./img/${i}.webp`,Fl="stardust-save-v1",r0=()=>({started:!1,planet:0,phase:"fly",cleared:[],finished:!1});let tt=r0();function xE(){try{const i=localStorage.getItem(Fl);i&&(tt={...r0(),...JSON.parse(i)})}catch{}}function zt(i={}){Object.assign(tt,i);try{localStorage.setItem(Fl,JSON.stringify(tt))}catch{}}function yl(){tt=r0(),zt()}let ft=null,xi=!1;function lE(i){xi=i,Sl()}function cE(){try{const i=window.AudioContext||window.webkitAudioContext;ft||(ft=new i),ft.resume();const e=navigator;e.audioSession&&(e.audioSession.type="playback")}catch{}}const Ml=.4,dE=2.5;let Bi=null,Vr="",wl=1,Pr=null;const Zi=new Map;function Sl(){ft&&Bi&&Bi.gain.setTargetAtTime(xi?0:Ml*wl,ft.currentTime,.25)}function uE(i){if(!Zi.has(i)){for(const e of[...Zi.keys()])Zi.size>=2&&e!==Vr&&Zi.delete(e);Zi.set(i,fetch(`./music/${i}.mp3`).then(e=>{if(!e.ok)throw new Error("no music");return e.arrayBuffer()}).then(e=>new Promise((t,n)=>ft.decodeAudioData(e,t,n))))}return Zi.get(i)}function nn(i,e=1){if(!ft||(wl=e,Bi||(Bi=ft.createGain(),Bi.gain.value=xi?0:Ml*e,Bi.connect(ft.destination)),Sl(),(i||"")===Vr)||(Vr=i||"",Pr==null||Pr(),Pr=null,!i))return;const t=i,n=ft,r=Bi;uE(i).then(s=>{if(Vr!==t)return;const o=n.createGain();o.connect(r);const a=new Set;let x=0,d=!1;const l=s.duration,c=Math.min(dE,l/4),u=(f,m)=>{if(d)return;const E=n.createBufferSource(),p=n.createGain();E.buffer=s,p.gain.setValueAtTime(0,f),p.gain.linearRampToValueAtTime(1,f+(m?1.2:c)),p.gain.setValueAtTime(1,f+l-c),p.gain.linearRampToValueAtTime(0,f+l),E.connect(p).connect(o),E.start(f),a.add(E),E.onended=()=>a.delete(E);const h=f+l-c;x=window.setTimeout(()=>u(h,!1),Math.max(0,(h-n.currentTime-4)*1e3))};u(n.currentTime+.05,!0),Pr=()=>{d=!0,clearTimeout(x);const f=n.currentTime;o.gain.setValueAtTime(o.gain.value,f),o.gain.linearRampToValueAtTime(0,f+1.2),setTimeout(()=>{a.forEach(m=>{try{m.stop()}catch{}}),o.disconnect()},1400)}}).catch(()=>{})}window.__music=()=>Vr;function bt(i,e,t="sine",n=.12,r,s=0){if(!ft||xi)return;const o=ft.currentTime+s,a=ft.createOscillator(),x=ft.createGain();a.type=t,a.frequency.setValueAtTime(i,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+e),x.gain.setValueAtTime(n,o),x.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(x).connect(ft.destination),a.start(o),a.stop(o+e+.02)}function Sn(i,e=.15,t=1800,n=0){if(!ft||xi)return;const r=ft.currentTime+n,s=ft.createBuffer(1,Math.max(1,Math.floor(ft.sampleRate*i)),ft.sampleRate),o=s.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1;const a=ft.createBufferSource();a.buffer=s;const x=ft.createBiquadFilter();x.type="bandpass",x.frequency.value=t;const d=ft.createGain();d.gain.setValueAtTime(e,r),d.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(x).connect(d).connect(ft.destination),a.start(r)}const he={tap:()=>bt(700,.06,"sine",.08),blip:i=>i&&bt(i,.04,"square",.03),chime:()=>[523,659,784,1047].forEach((i,e)=>bt(i,.35,"triangle",.1,void 0,e*.09)),wrong:()=>{bt(330,.15,"triangle",.08),bt(262,.25,"triangle",.08,void 0,.14)},slam:()=>{bt(120,.25,"sine",.3,50),Sn(.12,.2,400)},tear:()=>{Sn(.35,.2,3e3),Sn(.2,.15,5e3,.1)},static:()=>{Sn(.5,.12,2500),bt(900,.5,"sawtooth",.03,200)},whoosh:()=>{Sn(.6,.12,900),bt(200,.6,"sine",.06,900)},land:()=>{bt(900,.5,"sine",.06,150),Sn(.15,.2,300,.45)},beep:()=>bt(1200,.1,"square",.06),note:(i,e=0)=>bt(i,.6,"triangle",.09,void 0,e),hiss:()=>Sn(.25,.07,5e3),pop:()=>bt(300,.12,"sine",.12,700),pull:()=>{bt(500,.12,"square",.04,900),Sn(.08,.1,2500)},creak:()=>bt(170,.55,"sawtooth",.035,330),knock:()=>{bt(110,.12,"sine",.28,60),bt(110,.12,"sine",.28,60,.22)},splash:()=>Sn(.3,.1,1200)};let Rr=null;function fE(){return Rr||(Rr=Et("div","dlg hidden",`
    <div class="dlg-portrait"><img alt=""></div>
    <div class="dlg-box paper"><div class="dlg-name"></div><div class="dlg-text"></div><div class="dlg-next">▼</div></div>`),An("#app").appendChild(Rr),Rr)}const bl=i=>i.replace(/\{\{[^：:}]*[：:]?([^}]*)\}\}/g,"$1");function At(i){const e=fE(),t=e.querySelector(".dlg-portrait"),n=e.querySelector("img"),r=e.querySelector(".dlg-name"),s=e.querySelector(".dlg-text");return new Promise(o=>{if(!i.length)return o();let a=0,x=0,d="",l="";const c=()=>{const f=i[a],m=ai[f.who]||ai.sys,E=f.img||m.img;t.classList.toggle("hidden",!E),E&&l!==E?(n.src=je(E),t.classList.remove("in"),t.offsetWidth,t.classList.add("in")):E&&(t.classList.remove("nod"),t.offsetWidth,t.classList.add("nod")),l=E||"",t.dataset.who=E||"",r.textContent=m.name,r.classList.toggle("hidden",!m.name),e.classList.toggle("narration",f.who==="sys");const p=An("#app");p.classList.remove("fx-shake","fx-flash","fx-static"),p.offsetWidth,f.fx&&(p.classList.add("fx-"+f.fx),f.fx==="static"&&he.static(),f.fx==="shake"&&he.slam(),f.fx==="flash"&&he.chime()),d=bl(f.text),s.textContent="";let h=0;clearInterval(x),x=window.setInterval(()=>{h++,s.textContent=d.slice(0,h),h%2===0&&he.blip(m.blip),h>=d.length&&(clearInterval(x),x=0)},28)},u=()=>{if(x){clearInterval(x),x=0,s.textContent=d;return}he.tap(),a++,a>=i.length?(e.classList.add("hidden"),e.removeEventListener("click",u),o()):c()};e.classList.remove("hidden"),e.addEventListener("click",u),c()})}function Ua(i){const e=ai[i.pirate];return`<div class="poster" style="--c:${i.color}">
    <div class="poster-top">通緝</div>
    <div class="poster-img"><img src="${je(e.img)}" alt=""></div>
    <div class="poster-name">${e.name}</div>
    <div class="poster-charge">罪名：${i.charge}</div>
    <div class="poster-seal">琉璃<br>簽發</div>
  </div>`}async function hE(i){const e=Et("div","overlay poster-wrap",Ua(i)+'<div class="tap-hint">點一下繼續</div>');vr().appendChild(e),he.slam(),await new Promise(t=>e.addEventListener("click",()=>t(),{once:!0})),e.remove()}async function Na(i){const e=Et("div","overlay poster-wrap",`<div class="tear">${Ua(i)}${Ua(i)}</div><div class="stamp">歸還</div>`);vr().appendChild(e),await st(500),he.tear(),e.classList.add("torn"),await st(900),he.chime(),pE(e),await st(1500),e.remove()}function pE(i){const e=Bt.map(t=>t.color).concat("#f2b94a","#f6ecd8");for(let t=0;t<34;t++){const n=Et("i","bit"),r=Math.random()*Math.PI*2,s=120+Math.random()*220;n.style.cssText=`background:${e[t%e.length]};--x:${Math.cos(r)*s}px;--y:${Math.sin(r)*s-80}px;--r:${Math.random()*720-360}deg;animation-delay:${Math.random()*.15}s;width:${8+Math.random()*10}px;height:${6+Math.random()*8}px`,i.appendChild(n)}}function Tl(i){const e=Jm[i.name];return e?`<span class="clue-icon pic"><img src="${je(e)}" alt=""></span>`:`<span class="clue-icon">${i.icon}</span>`}function Pl(i,e){return new Promise(t=>{const n=Et("div","overlay ask",`<div class="ask-q">${i}</div><div class="ask-cards"></div><div class="ask-reply"></div>`),r=n.querySelector(".ask-cards"),s=n.querySelector(".ask-reply");e.forEach(o=>{const a=Et("button","clue paper",`${Tl(o)}<span class="clue-name">${o.name}</span><span class="clue-desc">${o.desc}</span>`);a.addEventListener("click",async()=>{s.textContent=o.reply,o.correct?(he.chime(),a.classList.add("right"),n.classList.add("locked"),await st(2200),n.remove(),t()):(he.wrong(),a.classList.add("tried"))}),r.appendChild(a)}),vr().appendChild(n)})}function Rl(i,e){return new Promise(t=>{const n=Et("div","overlay ask",`<div class="ask-q">${i}</div><div class="choice-row">${e.map((r,s)=>`<button class="big paper" data-i="${s}">${r}</button>`).join("")}</div>`);n.querySelectorAll("button").forEach(r=>r.addEventListener("click",()=>{he.chime(),n.remove(),t(Number(r.dataset.i))})),vr().appendChild(n)})}function mE(){const i=Bt.filter(t=>tt.cleared.includes(t.id)).map(t=>`<div class="ev paper">${Tl(t.evidence)}<div><b>${t.evidence.name}</b><br>${t.evidence.desc}</div></div>`).join(""),e=Et("div","overlay sheet",`<h2>證物夾</h2>${i||"<p>還沒有證物。</p>"}<button class="big paper">關閉</button>`);e.querySelector("button").addEventListener("click",()=>e.remove()),vr().appendChild(e)}function EE(i,e){return new Promise(t=>{var y;const n=Et("div","overlay scan",`
      <video playsinline muted></video><div class="scan-frame"></div>
      <div class="scan-msg">把降落信標放進框框裡</div>
      <div class="scan-bar"><input placeholder="或輸入代碼" maxlength="8" autocapitalize="characters" autocomplete="off"><button class="go">確定</button><button class="back">返回</button></div>`);vr().appendChild(n);const r=n.querySelector("video"),s=n.querySelector(".scan-frame"),o=n.querySelector(".scan-msg"),a=n.querySelector("input"),x=document.createElement("canvas"),d=x.getContext("2d",{willReadFrequently:!0});let l=null,c=0,u=!1;const f=A=>{u||(u=!0,cancelAnimationFrame(c),l==null||l.getTracks().forEach(g=>g.stop()),n.remove(),t(A))},m=A=>{const g=A.trim().toUpperCase();if(g==="GM00"){f(!1),e();return}if(g===`STARDUST:${i.code}`||g===i.short||g===i.code){he.beep(),f(!0);return}const F=Bt.find(_=>g===`STARDUST:${_.code}`||g===_.short);o.textContent=F?`這是「${F.name}」的信標，不是這裡喔。`:"讀不到這個代碼，再試一次。",he.wrong()};n.querySelector(".go").addEventListener("click",()=>m(a.value)),n.querySelector(".back").addEventListener("click",()=>f(!1));let E="",p=0;const h=()=>{if(!u){if(r.readyState>=2&&r.videoWidth){const A=r.videoWidth,g=r.videoHeight;p++;const F=r.getBoundingClientRect(),_=s.getBoundingClientRect(),D=Math.max(F.width/A,F.height/g)||1;let T=(A-F.width/D)/2+(_.left+_.width/2-F.left)/D,v=(g-F.height/D)/2+(_.top+_.height/2-F.top)/D,B=_.width/D*1.2;(p%3===0||!(B>40))&&(T=A/2,v=g/2,B=Math.max(A,g));const P=Math.max(0,T-B/2),L=Math.max(0,v-B/2),S=Math.min(A-P,B),k=Math.min(g-L,B),N=Math.min(1,480/Math.max(S,k));x.width=Math.round(S*N),x.height=Math.round(k*N),d.drawImage(r,P,L,S,k,0,0,x.width,x.height);const V=d.getImageData(0,0,x.width,x.height),H=aE(V.data,V.width,V.height,{inversionAttempts:"dontInvert"});H&&H.data&&H.data!==E&&(E=H.data,m(H.data),setTimeout(()=>E="",2500))}c=requestAnimationFrame(h)}};(y=navigator.mediaDevices)==null||y.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(A=>{if(u){A.getTracks().forEach(g=>g.stop());return}l=A,r.srcObject=A,r.play(),h()}).catch(()=>{o.textContent="相機打不開。請輸入信標卡上的代碼。",n.classList.add("nocam")}),navigator.mediaDevices||(o.textContent="相機打不開。請輸入信標卡上的代碼。",n.classList.add("nocam"))})}async function gE(){try{const i=window.DeviceMotionEvent,e=window.DeviceOrientationEvent,t=[i,e].filter(r=>r&&typeof r.requestPermission=="function").map(r=>r.requestPermission());return t.length?(await Promise.all(t)).every(r=>r==="granted"):!0}catch{return!1}}const s0=i=>`./video/${i}.mp4`,$t={liftoff:"00-liftoff",flyin:["01-flyin-cloud","02-flyin-candy","03-flyin-thunder","04-flyin-rain","05-flyin-ember","06-flyin-blue"],betrayal:"07-betrayal",body:"08-real-body",furballs:"09-furballs",zap:"10-zap",grin:"11-grin"},CE=.9;let Yn=null;function Ll(){return Yn||(Yn=document.createElement("video"),Yn.playsInline=!0,Yn.setAttribute("playsinline",""),Yn.setAttribute("webkit-playsinline",""),Yn.preload="auto",Yn.className="cut-video"),Yn}function AE(){const i=Ll();try{i.muted=!0,i.src=s0($t.liftoff);const e=i.play();e&&e.then(()=>{i.pause(),i.currentTime=0}).catch(()=>{})}catch{}}function Or(i){const e=document.createElement("link");e.rel="preload",e.as="video",e.href=s0(i),document.head.appendChild(e)}function yi(i){return new Promise(e=>{const t=Ll(),n=document.createElement("div");n.className="cutscene",n.innerHTML='<button class="cut-skip" type="button" aria-label="跳過影片">跳過 ›</button>',n.prepend(t),document.body.appendChild(n);let r=!1,s=!1;const o=()=>{if(!r){r=!0,clearTimeout(a),t.onended=t.onerror=t.onplaying=null;try{t.pause()}catch{}n.classList.add("out"),setTimeout(()=>{n.remove(),e()},260)}},a=setTimeout(()=>{s||o()},9e3);t.onplaying=()=>{s=!0,n.classList.add("on")},t.onended=o,t.onerror=o,n.querySelector(".cut-skip").addEventListener("click",d=>{d.stopPropagation(),o()}),t.src=s0(i),t.currentTime=0,t.muted=xi,t.volume=CE;const x=t.play();x&&x.catch(()=>{t.muted=!0;const d=t.play();d&&d.catch(o)}),window.__cut={name:i,skip:o,el:t}})}async function kl(){await At(kt.guaguaFinal),await yi($t.furballs),await yi($t.zap),await At(kt.giftLast),await yi($t.grin)}const jn=6.6,bn=4.4,Kn=6.6,gx=1.15,vE=[{id:"mochi",x:-2.45,z:.9,h:1.3},{id:"nuonuo",x:-2.2,z:-.9,h:1.15},{id:"changchang",x:-1.15,z:-2.2,h:1.35},{id:"guagua",x:.55,z:-1.55,h:1.3},{id:"gugu",x:1.6,z:-2.3,h:1.35},{id:"piaopiao",x:2.4,z:-1,h:1.15,float:!0},{id:"miaomiao",x:2.5,z:.7,h:1.05},{id:"tux",x:1.5,z:2.2,h:1.1},{id:"doudou",x:-.55,z:-.75,h:.72}],BE=[{key:"p-cake",x:-.35,z:-1.9,h:1.5,say:"cake"},{key:"p-balloons",x:-2.85,z:-2.75,h:2.5},{key:"p-balloons",x:2.85,z:2.6,h:2.3,flip:!0},{key:"p-gifts",x:-2.6,z:2.5,h:.95},{key:"p-crate",x:2.75,z:-2.75,h:.9}];function _E(i){return new Promise(async e=>{let t;i.className="screen party",i.innerHTML="";const n=Et("canvas","party-canvas");i.appendChild(n);try{t=new gl({canvas:n,antialias:!0,alpha:!1})}catch{return i.innerHTML="",e(!1)}t.setPixelRatio(Math.min(devicePixelRatio||1,2)),t.outputColorSpace=yt;const r=new Cl;r.background=new ot("#2b2560");const s=new qt(72,1,.05,40),o=new Bl,a=O=>{const z=o.load(je(O));return z.colorSpace=yt,z.anisotropy=4,z},x=(O,z,se,xe=!1)=>(xe&&(se.wrapS=Qn,se.repeat.x=-1,se.offset.x=1),new It(new ri(O,z),new ei({map:se}))),d=x(jn,bn,a("cabin-window"));d.position.set(0,bn/2,-Kn/2),d.name="window",r.add(d);const l=x(Kn,bn,a("cabin-side"));l.rotation.y=Math.PI/2,l.position.set(-jn/2,bn/2,0),r.add(l);const c=x(Kn,bn,a("cabin-side"),!0);c.rotation.y=-Math.PI/2,c.position.set(jn/2,bn/2,0),r.add(c);const u=x(jn,bn,a("cabin-side"),!0);u.rotation.y=Math.PI,u.position.set(0,bn/2,Kn/2),r.add(u);const f=a("cabin-floor");f.wrapS=f.wrapT=Qn,f.repeat.set(3,3);const m=new It(new ri(jn,Kn),new ei({map:f}));m.rotation.x=-Math.PI/2,m.name="floor",r.add(m);const E=a("cabin-floor");E.wrapS=E.wrapT=Qn,E.repeat.set(2,2);const p=new It(new ri(jn,Kn),new ei({map:E,color:"#b9a3dc"}));p.rotation.x=Math.PI/2,p.position.y=bn,r.add(p);const h=new ei({color:"#1a1440",transparent:!0,opacity:.28,depthWrite:!1}),y=(O,z,se,xe,M=!1,de=0)=>{const q=a(O);M&&(q.wrapS=Qn,q.repeat.x=-1,q.offset.x=1);const ge=new Gr(new rr({map:q,transparent:!0,alphaTest:.08}));ge.center.set(.5,0),ge.position.set(z,de,se),ge.scale.set(xe*.8,xe,1),o.load(je(O),Ee=>{const ne=Ee.image;ge.scale.set(xe*ne.width/ne.height,xe,1),Ae.scale.setScalar(Math.min(1.5,xe*ne.width/ne.height)*.42),Ee.dispose()});const Ae=new It(new t0(1,24),h);return Ae.rotation.x=-Math.PI/2,Ae.position.set(z,.012,se),Ae.scale.setScalar(xe*.35),r.add(Ae,ge),ge},A=(O,z)=>{const se=document.createElement("canvas");se.width=se.height=128;const xe=se.getContext("2d");xe.fillStyle=z,xe.beginPath(),xe.arc(64,60,46,0,7),xe.fill(),xe.beginPath(),xe.moveTo(44,96),xe.lineTo(64,124),xe.lineTo(84,96),xe.fill(),xe.fillStyle="#2b2560",xe.font="900 66px system-ui,sans-serif",xe.textAlign="center",xe.textBaseline="middle",xe.fillText(O,64,63);const M=new vl(se);M.colorSpace=yt;const de=new Gr(new rr({map:M,transparent:!0,depthTest:!1}));return de.scale.set(.34,.34,1),de.renderOrder=5,de},g=vE.map(O=>{const z=y(ai[O.id].img,O.x,O.z,O.h,!1,O.float?.25:0);z.name=O.id;const se=A(O.id==="guagua"?"…":"!",O.id==="guagua"?"#cfc6ee":"#ffd866");return se.position.set(O.x,O.h+(O.float?.25:0)+.28,O.z),r.add(se),{...O,sprite:z,mark:se,done:!1}}),F=BE.map(O=>{const z=y(O.key,O.x,O.z,O.h,!!O.flip);return z.name=O.say?"prop:"+O.say:"",z}),_=Et("div","party-hud",`<div class="party-count paper"></div><div class="party-help paper">${kt.help}</div>`);i.appendChild(_);const D=g.filter(O=>O.id!=="guagua"),T=()=>{const O=D.filter(z=>z.done).length;return _.querySelector(".party-count").textContent=O<D.length?`${kt.count} ${O}/${D.length}`:kt.guaguaReady,O};T();const v=new J(0,gx,2.35);let B=0,P=-.02,L=0,S=null,k=!1,N=!1,V=0,H=performance.now();const G=O=>(O.x=Math.max(-jn/2+.7,Math.min(jn/2-.7,O.x)),O.z=Math.max(-Kn/2+.9,Math.min(Kn/2-.7,O.z)),O),ae=(O,z)=>{let se=(z-O)%(Math.PI*2);return se>Math.PI&&(se-=Math.PI*2),se<-Math.PI&&(se+=Math.PI*2),se},Q=()=>{const O=i.clientWidth,z=i.clientHeight;t.setSize(O,z,!1),s.aspect=O/z,s.fov=O<z?78:60,s.updateProjectionMatrix()};Q(),addEventListener("resize",Q);const Z=O=>{var xe;const z=Math.min(.05,(O-H)/1e3);if(H=O,S){const M=S.to.clone().sub(v);M.y=0;const de=M.length();if(S.yaw!==null&&(B+=ae(B,S.yaw)*Math.min(1,z*6)),de<.04){const q=S;(q.yaw===null||Math.abs(ae(B,q.yaw))<.05)&&(S=null,L=0,(xe=q.then)==null||xe.call(q))}else v.add(M.normalize().multiplyScalar(Math.min(de,z*2.6))),L+=z*9}s.position.set(v.x,gx+Math.sin(L)*.025,v.z),s.rotation.set(P,B,0,"YXZ");const se=O/1e3;for(const M of g)M.mark.position.y=M.h+(M.float?.25:0)+.3+Math.sin(se*3+M.x)*.04,M.mark.visible=!M.done&&!k,M.float&&(M.sprite.position.y=.25+Math.sin(se*1.6)*.07);t.render(r,s)},pe=O=>{N||(Z(O),V=requestAnimationFrame(pe))};V=requestAnimationFrame(pe);const Be=(O,z)=>Math.atan2(-(O-v.x),-(z-v.z)),I=O=>{const z=G(new J(O.x,0,O.z).add(new J(v.x-O.x,0,v.z-O.z).setLength(1.45))),se=Math.atan2(-(O.x-z.x),-(O.z-z.z));k=!0,S={to:z,yaw:se,then:()=>$(O)}},$=async O=>{if(k=!0,_.classList.add("quiet"),O.id==="guagua"){if(T()<D.length){await At(kt.guaguaEarly),k=!1,_.classList.remove("quiet");return}return await kl(),ue()}if(await At(kt.talks[O.id]||[]),O.done||(O.done=!0,he.chime()),T()===D.length){const z=g.find(se=>se.id==="guagua");r.remove(z.mark),z.mark=A("♥","#ff9ec4"),z.mark.position.set(z.x,z.h+.3,z.z),r.add(z.mark)}k=!1,_.classList.remove("quiet")},ue=async()=>{N=!0,cancelAnimationFrame(V),removeEventListener("resize",Q),i.classList.add("fade-out"),await st(500),r.traverse(O=>{var z,se,xe,M,de,q,ge;(se=(z=O.geometry)==null?void 0:z.dispose)==null||se.call(z),(de=(M=(xe=O.material)==null?void 0:xe.map)==null?void 0:M.dispose)==null||de.call(M),(ge=(q=O.material)==null?void 0:q.dispose)==null||ge.call(q)}),t.dispose(),delete window.__party,e(!0)},re=new Zm;let Ce=null;n.addEventListener("pointerdown",O=>{k||(Ce={x:O.clientX,y:O.clientY,t:performance.now(),yaw:B,pitch:P,moved:!1},n.setPointerCapture(O.pointerId),_.classList.add("seen"))}),n.addEventListener("pointermove",O=>{if(!Ce||k)return;const z=O.clientX-Ce.x,se=O.clientY-Ce.y;Math.abs(z)+Math.abs(se)>9&&(Ce.moved=!0),Ce.moved&&(S=null,B=Ce.yaw+z*.0062,P=Math.max(-.5,Math.min(.55,Ce.pitch+se*.004)))});const De=(O,z)=>{const se=n.getBoundingClientRect();re.setFromCamera(new Je((O-se.left)/se.width*2-1,-((z-se.top)/se.height)*2+1),s);const xe=re.intersectObjects([...g.map(q=>q.sprite),...F.filter(q=>q.name),m,d],!1)[0];if(!xe)return;const M=xe.object.name,de=g.find(q=>q.id===M);if(de)return he.tap(),I(de);if(M.startsWith("prop:")||M==="window"){he.tap(),k=!0,_.classList.add("quiet"),At([{who:"sys",text:M==="window"?kt.window:kt[M.slice(5)]}]).then(()=>{k=!1,_.classList.remove("quiet")});return}if(M==="floor"){const q=G(xe.point.clone());S={to:q,yaw:Be(q.x,q.z)}}};n.addEventListener("pointerup",O=>{const z=Ce;Ce=null,!(!z||k)&&!z.moved&&performance.now()-z.t<500&&De(O.clientX,O.clientY)}),n.addEventListener("pointercancel",()=>{Ce=null}),window.__party={guests:()=>g.map(O=>({id:O.id,done:O.done})),busy:()=>k,go:O=>{const z=g.find(se=>se.id===O);z&&!k&&I(z)},look:(O,z=0)=>{B=O,P=z},at:(O,z)=>{v.x=O,v.z=z},stop:()=>{N=!0,cancelAnimationFrame(V)},frame:()=>Z(performance.now()),shot:()=>(Z(performance.now()),n.toDataURL("image/jpeg",.85))}})}const Il=(i,e="")=>`<img class="${e}" src="./img/${i}.webp" alt="" draggable="false">`,DE=()=>Il("cloud"),FE=()=>Il("puff"),Ul=()=>`<svg class="hills" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
  <path class="h1" d="M0 16 12 9 25 15 40 5 55 14 70 7 86 15 100 8V40H0z"/>
  <path class="h2" d="M0 24 15 17 30 25 48 15 63 24 80 17 100 25V40H0z"/>
  <path class="h3" d="M0 31 20 26 38 33 58 25 78 32 100 27V40H0z"/></svg>`,yE=()=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8h9l3 3h14v15H3z" fill="#f2b94a"/><path d="M3 13h26v13H3z" fill="#f6d68c"/></svg>',ME=i=>`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12h6l8-6v20l-8-6H5z" fill="#f6ecd8"/>${i?'<path d="M23 11q4 5 0 10M26 7q7 9 0 18" fill="none" stroke="#f6ecd8" stroke-width="2.5" stroke-linecap="round"/>':'<path d="M22 12l7 8M29 12l-7 8" stroke="#e58fb0" stroke-width="3" stroke-linecap="round"/>'}</svg>`,lt={arFovH:60,arFovV:80,arTapSize:120,arAssistAfter:20,arAssistSpeed:14,stepShake:1.3,mazeReach:2.9,mazeArrowAfter:15,mazeComeAfter:35,bonkAim:15,mazeAccel:14,mazeMaxSpeed:4,mazeFriction:3,mazeTiltFull:25,mazeDragHintAfter:30,mazeAssistAfter:45,mazeAssistAccel:7};window.TUNE=lt;const Ns=i=>((i+180)%360+360)%360-180,En=(i,e,t)=>Math.max(e,Math.min(t,i)),ts=i=>{const e=new Image;return e.src=je(i),e},Cx=["puff-snake","puff-tiger","puff-bear"].map(ts),wE=ts("bg-l2"),SE=ts("bg-l6"),No=ts("shot"),bE=[1,2,3,4,5,6].map(i=>ts("bullet"+i));function Nl(i,e,t,n,r){if(!e.complete||!e.naturalWidth)return;const s=Math.max(t/e.naturalWidth,n/e.naturalHeight),o=e.naturalWidth*s,a=e.naturalHeight*s;i.drawImage(e,(t-o)/2,(n-a)/2,o,a),r&&(i.fillStyle=`rgba(16,14,40,${r})`,i.fillRect(0,0,t,n))}function Si(i,e){return new Promise(t=>{i.className="screen space grey",i.style.setProperty("--c",e.color),i.innerHTML=`<img class="scene-bg s${e.id} grey" src="${je("scene"+e.id)}" alt=""><div class="scene-fade"></div><div class="flight">
      <h2>${e.gameTitle}</h2><p class="hint paper">${e.gameBrief}</p><button class="big paper" id="go">開始</button></div>`,i.querySelector("#go").addEventListener("click",()=>{he.tap(),t()})})}function ci(i,e){const t=Et("div","skip-corner");let n=0;t.addEventListener("click",()=>{++n>=5&&e()}),i.appendChild(t)}const TE=[[18,10],[92,26],[164,8],[-122,28],[-52,14]];function Ol(i,e,t){const n=Math.PI/180,r=i*n,s=e*n,o=t*n,a=Math.sin(r),x=Math.cos(r),d=Math.sin(s),l=Math.cos(s),c=Math.sin(o),u=Math.cos(o),f=-(u*a*d+x*c),m=-(a*c-x*u*d),E=-l*u;return{yaw:Math.atan2(f,m)/n,pitch:Math.asin(En(E,-1,1))/n}}async function PE(i,e){return await Si(i,e),new Promise(t=>{var Be;i.className="screen ar bonk",i.innerHTML=`<video playsinline muted></video><div class="ar-sky"></div><div class="ar-layer"></div>
      <div class="aim"></div>
      <div class="game-hud"><span class="count"></span><span class="tip">轉一圈找麻糬雲，對準圓圈後按「敲」</span></div>
      <div class="arrow a-left">◀</div><div class="arrow a-right">▶</div><div class="arrow a-up">▲</div><div class="arrow a-down">▼</div>
      <img class="hero" src="${je("hero-back")}" alt=""><button class="bonk-btn" id="bonk"><span>敲</span></button>
      <div class="toast"></div>`;const n=i.querySelector("video"),r=i.querySelector(".ar-layer"),s=i.querySelector(".count"),o=i.querySelector(".toast"),a=i.querySelector(".aim"),x=i.querySelector(".hero"),d=i.querySelector("#bonk"),l={l:i.querySelector(".a-left"),r:i.querySelector(".a-right"),u:i.querySelector(".a-up"),d:i.querySelector(".a-down")};new Image().src=je("hero-leap");const c=e.finds||[],u=TE.map(([I,$],ue)=>{const re=Et("div","cloud",DE());return re.style.width=re.style.height="150px",r.appendChild(re),{yaw:I,pitch:$,e:re,found:!1,ph:ue*1.7,sx:0,sy:0}}),f=Array.from({length:9},(I,$)=>{const ue=Et("div","puff",FE());return r.appendChild(ue),{yaw:-170+$*40,pitch:2+$*13%36,e:ue,ph:$}}),m=()=>{s.textContent=`麻糬雲 ${u.filter(I=>I.found).length} / ${u.length}`};m();let E=null,p=!1;(Be=navigator.mediaDevices)==null||Be.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(I=>{if(p){I.getTracks().forEach($=>$.stop());return}E=I,n.srcObject=I,n.play(),i.classList.add("has-cam")}).catch(()=>{});let h=null,y=0,A=8,g=0,F=0;const _=I=>{if(I.alpha==null||I.beta==null||I.gamma==null)return;const $=Ol(I.alpha,I.beta,I.gamma);h==null&&(h=$.yaw),y=y+Ns(Ns($.yaw-h)-y)*.18,A=A+(En($.pitch,-45,70)-A)*.18};window.addEventListener("deviceorientation",_);let D=0,T=0,v=!1;const B=I=>{I.target.closest("#bonk")||(v=!0,D=I.clientX,T=I.clientY)},P=I=>{if(!v)return;const $=i.getBoundingClientRect();g-=(I.clientX-D)/$.width*lt.arFovH,F=En(F+(I.clientY-T)/$.height*lt.arFovV,-50,50),D=I.clientX,T=I.clientY},L=()=>{v=!1};i.addEventListener("pointerdown",B),i.addEventListener("pointermove",P),window.addEventListener("pointerup",L);let S=0,k=performance.now(),N=performance.now(),V=null,H=!1,G=1,ae=1;const Q=I=>{if(p)return;const $=Math.min(.05,(I-N)/1e3);N=I;const ue=i.getBoundingClientRect();G=ue.width,ae=ue.height;const re=y+g,Ce=A+F,De=ae*.4,O=(M,de)=>({dx:Ns(M-re),dp:de-Ce});let z=null,se=1e9;V=null;for(const M of u){const{dx:de,dp:q}=O(M.yaw+Math.sin(I/2100+M.ph)*3,M.pitch+Math.cos(I/1700+M.ph)*2);if(M.sx=G/2+de/lt.arFovH*G,M.sy=De-q/lt.arFovV*ae,M.e.style.transform=`translate(${M.sx}px, ${M.sy}px) translate(-50%,-50%)`,!M.found){const ge=Math.hypot(de,q);ge<se&&(se=ge,z=M)}}z&&se<lt.bonkAim&&(V=z),a.classList.toggle("on",!!V),d.classList.toggle("ready",!!V),f.forEach(M=>{const{dx:de,dp:q}=O(M.yaw+Math.sin(I/1500+M.ph)*6,M.pitch+Math.cos(I/1100+M.ph)*4);M.e.style.transform=`translate(${G/2+de/lt.arFovH*G}px, ${De-q/lt.arFovV*ae}px)`});const xe={l:!1,r:!1,u:!1,d:!1};if(z&&!V){const{dx:M,dp:de}=O(z.yaw,z.pitch);if(Math.abs(M)>lt.arFovH/2-8?(xe.l=M<0,xe.r=M>0):Math.abs(de)>lt.arFovV/2-14&&(xe.u=de>0,xe.d=de<0),(I-k)/1e3>lt.arAssistAfter){const q=lt.arAssistSpeed*$,ge=Math.hypot(M,de)||1;ge>2&&(z.yaw-=M/ge*q,z.pitch-=de/ge*q)}}l.l.classList.toggle("on",xe.l),l.r.classList.toggle("on",xe.r),l.u.classList.toggle("on",xe.u),l.d.classList.toggle("on",xe.d),S=requestAnimationFrame(Q)};S=requestAnimationFrame(Q);const Z=async()=>{if(H||p)return;H=!0;const I=V,$=x.getBoundingClientRect(),ue=i.getBoundingClientRect();if(x.src=je("hero-leap"),he.whoosh(),I){I.found=!0,k=performance.now();const re=I.sx-($.left-ue.left+$.width/2),Ce=I.sy+30-($.top-ue.top+$.height*.35);x.style.transition="transform .26s cubic-bezier(.3,0,.7,1)",x.style.transform=`translate(${re}px, ${Ce}px) scale(.42)`,await st(260),he.slam(),he.pop(),I.e.classList.add("bonked");const De=Et("div","bonk-pop","咚！");De.style.left=I.sx+"px",De.style.top=I.sy+"px",i.appendChild(De),setTimeout(()=>De.remove(),700),i.classList.add("bonk-shake"),setTimeout(()=>i.classList.remove("bonk-shake"),260),await st(240),I.e.classList.add("found"),he.chime();const O=u.filter(z=>z.found).length;o.textContent=c[O-1]||"",o.classList.add("show"),setTimeout(()=>o.classList.remove("show"),2600),m(),x.style.transition="transform .3s ease-out",x.style.transform="",await st(300),x.src=je("hero-back"),H=!1,O===u.length&&pe()}else x.style.transition="transform .16s ease-out",x.style.transform="translateY(-46px) rotate(-6deg)",await st(170),x.style.transition="transform .2s ease-in",x.style.transform="",await st(210),x.src=je("hero-back"),H=!1};d.addEventListener("click",Z);const pe=async()=>{p||(await st(2200),p=!0,cancelAnimationFrame(S),window.removeEventListener("deviceorientation",_),window.removeEventListener("pointerup",L),i.removeEventListener("pointerdown",B),i.removeEventListener("pointermove",P),E==null||E.getTracks().forEach(I=>I.stop()),t())};ci(i,()=>{u.forEach(I=>I.found=!0),pe()}),window.__bonk={look:(I,$)=>{g=I-y,F=$-A},spots:()=>u.map(I=>[I.yaw,I.pitch,I.found]),locked:()=>!!V,hit:Z}})}Object.assign(lt,{drawPuffs:10,drawPuffSpeed:2,drawSeconds:8,drawEasyAfter:2,drawHintAfter:3,drawGiveUpAfter:5,drawSnap:.7});async function RE(i,e){return await Si(i,e),new Promise(t=>{const n=lt;i.className="screen draw",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="count"></span><span class="tip"></span></div>
      <div class="draw-btns hidden"><button class="big paper" id="release">放它們進來</button><button class="link" id="redo">重畫</button></div>`;const r=i.querySelector("canvas"),s=r.getContext("2d"),o=i.querySelector(".count"),a=i.querySelector(".tip"),x=i.querySelector(".draw-btns"),d=new Image;d.src=je("nuonuo");const l=9;let c=0,u=0,f=1,m=14;(()=>{const O=i.getBoundingClientRect();c=O.width,u=O.height;const z=Math.min(2,window.devicePixelRatio||1);r.width=c*z,r.height=u*z,r.style.width=c+"px",r.style.height=u+"px",s.setTransform(z,0,0,z,0,0),f=c/l,m=u/f})();const p=(O,z,se,xe,M,de=28)=>Array.from({length:de+1},(q,ge)=>{const Ae=xe+(M-xe)*ge/de;return{x:O+Math.cos(Ae)*se,y:z+Math.sin(Ae)*se}}),h=O=>{const z=m*.84,se={x:0,y:z,w:l,h:m-z};if(O===0){const M={x:l/2,y:z-.8};return{nuo:M,solids:[se],pipes:[{x:l/2,y:m*.16}],ink:6.5,hint:p(M.x,z,1.7,Math.PI,Math.PI*2)}}if(O===1){const M={x:l/2,y:z-.8},de=m*.56;return{nuo:M,solids:[se,{x:0,y:de,w:l*.3,h:z-de},{x:l*.7,y:de,w:l*.3,h:z-de}],pipes:[{x:l*.14,y:m*.16},{x:l*.86,y:m*.16}],ink:5,hint:[{x:l*.3,y:de+.5},{x:l*.7,y:de+.5}]}}const xe={x:l/2,y:m*.5};return{nuo:xe,solids:[{x:l/2-1.1,y:xe.y+.8,w:2.2,h:.35}],pipes:[{x:l*.12,y:m*.2},{x:l*.88,y:m*.2},{x:l/2,y:m*.9}],ink:12,hint:p(xe.x,xe.y,1.75,0,Math.PI*2,40)}};let y=0,A=h(0),g=0,F="draw",_=[],D=0,T=!1,v=0,B=!1,P=0,L=0,S=[];const k=(O,z,se=0)=>O.x>z.x-se&&O.x<z.x+z.w+se&&O.y>z.y-se&&O.y<z.y+z.h+se,N=O=>Math.hypot(O.x-A.nuo.x,O.y-A.nuo.y)>.95&&!A.solids.some(z=>k(O,z,-.05)),V=()=>{o.textContent=`拉糖牆 ${y+1} / 3`,a.textContent=F==="draw"?"用手指畫一條線，擋在諾諾和管線之間。不用急。":F==="ready"?"畫好了嗎？可以重畫。":F==="run"?"撐住！":F==="won"?"擋住了！":"差一點！再畫一次。",x.classList.toggle("hidden",F!=="ready")},H=O=>{const z=r.getBoundingClientRect();return{x:(O.clientX-z.left)/f,y:(O.clientY-z.top)/f}},G=O=>{if(F!=="draw"&&F!=="ready")return;const z=H(O);N(z)&&(F="draw",_=[z],D=0,T=!0,V())},ae=O=>{if(!T)return;const z=H(O),se=_[_.length-1],xe=Math.hypot(z.x-se.x,z.y-se.y);xe<.1||!N(z)||D+xe>A.ink||(_.push(z),D+=xe)},Q=(O,z)=>{const se=En(O.x,z.x,z.x+z.w),xe=En(O.y,z.y,z.y+z.h);if(se!==O.x||xe!==O.y)return{x:se,y:xe};const M=[O.x-z.x,z.x+z.w-O.x,O.y-z.y,z.y+z.h-O.y],de=Math.min(...M);return de===M[0]?{x:z.x,y:O.y}:de===M[1]?{x:z.x+z.w,y:O.y}:de===M[2]?{x:O.x,y:z.y}:{x:O.x,y:z.y+z.h}},Z=()=>{if(!T)return;if(T=!1,D<.8){_=[],D=0;return}const O=_[0],z=_[_.length-1];if(D>3&&Math.hypot(O.x-z.x,O.y-z.y)<1.1)_.push({...O});else for(const se of[0,1]){const xe=se?_[_.length-1]:_[0];let M=null,de=n.drawSnap;for(const q of A.solids){const ge=Q(xe,q),Ae=Math.hypot(ge.x-xe.x,ge.y-xe.y);Ae<de&&(de=Ae,M=ge)}M&&(se?_.push(M):_.unshift(M))}F="ready",he.tap(),V()};r.addEventListener("pointerdown",G),r.addEventListener("pointermove",ae),window.addEventListener("pointerup",Z);const pe=()=>{const O=g>=n.drawEasyAfter,z=Math.round(n.drawPuffs*(O?.6:1));S=Array.from({length:z},(se,xe)=>{const M=xe%A.pipes.length;return{x:A.pipes[M].x,y:A.pipes[M].y,vx:0,vy:0,at:xe*2.4/z,pipe:M,ph:xe*1.7,live:!1}}),F="run",v=performance.now(),he.whoosh(),V()};x.querySelector("#release").addEventListener("click",pe),x.querySelector("#redo").addEventListener("click",()=>{_=[],D=0,F="draw",V()});const Be=()=>{const O=[];for(let z=1;z<_.length;z++)O.push([_[z-1],_[z],.13]);for(const z of A.solids){const se=[{x:z.x,y:z.y},{x:z.x+z.w,y:z.y},{x:z.x+z.w,y:z.y+z.h},{x:z.x,y:z.y+z.h}];for(let xe=0;xe<4;xe++)O.push([se[xe],se[(xe+1)%4],.02])}return O},I=()=>{if(!B){if(y++,y>=3)return De();A=h(y),g=0,_=[],D=0,S=[],F="draw",V()}},$=()=>{F="lost",g++,he.wrong(),V(),setTimeout(()=>{if(!B){if(g>=n.drawGiveUpAfter){F="won",a.textContent="毛球累了，自己飄走了。",he.chime(),setTimeout(I,1600);return}S=[],_=[],D=0,F="draw",V(),g>=n.drawHintAfter&&(a.textContent="照著虛線畫畫看。")}},1300)},ue=.24;let re=performance.now();const Ce=O=>{if(B)return;const z=Math.min(.033,(O-re)/1e3);if(re=O,F==="run"){const q=(O-v)/1e3,ge=Be(),Ae=Math.max(...A.pipes.map(ne=>Math.hypot(ne.x-A.nuo.x,ne.y-A.nuo.y))),Ee=Math.max(n.drawPuffSpeed,Ae/2.5)*(g>=n.drawEasyAfter?.75:1);for(const ne of S){if(q<ne.at)continue;ne.live=!0;const b=A.nuo.x-ne.x,C=A.nuo.y-ne.y,W=Math.hypot(b,C)||1,ee=Math.sin(O/400+ne.ph)*.6,oe=(b/W-C/W*ee)*Ee,U=(C/W+b/W*ee)*Ee;ne.vx+=(oe-ne.vx)*.08,ne.vy+=(U-ne.vy)*.08,ne.x+=ne.vx*z,ne.y+=ne.vy*z;for(let ve=0;ve<2;ve++)for(const[me,Fe,Ye]of ge){const fe=Fe.x-me.x,Me=Fe.y-me.y,Ie=fe*fe+Me*Me||1e-6,Ne=En(((ne.x-me.x)*fe+(ne.y-me.y)*Me)/Ie,0,1),be=me.x+fe*Ne,Ve=me.y+Me*Ne;let Oe=ne.x-be,Ke=ne.y-Ve;const X=Math.hypot(Oe,Ke),ye=ue+Ye;if(X<ye){X<1e-4&&(Oe=-Me,Ke=fe);const R=Math.hypot(Oe,Ke)||1;Oe/=R,Ke/=R,ne.x=be+Oe*ye,ne.y=Ve+Ke*ye;const j=ne.vx*Oe+ne.vy*Ke;j<0&&(ne.vx-=j*Oe,ne.vy-=j*Ke)}}if(ne.x=En(ne.x,ue,l-ue),ne.y=En(ne.y,ue,m-ue),Math.hypot(ne.x-A.nuo.x,ne.y-A.nuo.y)<ue+.6){$();break}}F==="run"&&q>n.drawSeconds&&(F="won",he.chime(),V(),setTimeout(I,1500))}F==="won"&&(L+=z*6),s.fillStyle="#1b1a3c",s.fillRect(0,0,c,u),Nl(s,wE,c,u,.3);for(const q of A.solids)s.fillStyle="rgba(12,9,34,.35)",s.fillRect(q.x*f+3,q.y*f+5,q.w*f,q.h*f),s.fillStyle=y<2||q.h>1?"#f3b7cb":"#f6ecd8",s.fillRect(q.x*f,q.y*f,q.w*f,q.h*f),s.fillStyle="rgba(255,255,255,.35)",s.fillRect(q.x*f,q.y*f,q.w*f,5);for(const q of A.pipes)s.fillStyle="#56557a",s.beginPath(),s.arc(q.x*f,q.y*f,.62*f,0,7),s.fill(),s.fillStyle="#100f26",s.beginPath(),s.arc(q.x*f,q.y*f,.42*f,0,7),s.fill();s.save(),s.translate(A.nuo.x*f,A.nuo.y*f),s.rotate(L+y*2.1),s.strokeStyle="#f2b94a",s.lineWidth=.12*f,s.beginPath(),s.arc(0,0,.82*f,0,7),s.stroke();for(let q=0;q<6;q++)s.rotate(Math.PI/3),s.beginPath(),s.moveTo(0,0),s.lineTo(.82*f,0),s.lineWidth=.05*f,s.stroke();if(s.restore(),d.complete&&d.naturalWidth){const q=1.45*f,ge=q*(d.naturalWidth/d.naturalHeight);s.drawImage(d,A.nuo.x*f-ge/2,A.nuo.y*f-q/2,ge,q)}const se=q=>{s.beginPath(),q.forEach((ge,Ae)=>Ae?s.lineTo(ge.x*f,ge.y*f):s.moveTo(ge.x*f,ge.y*f))};g>=n.drawHintAfter&&(F==="draw"||F==="ready")&&(s.setLineDash([10,12]),s.strokeStyle="rgba(246,236,216,.6)",s.lineWidth=4,se(A.hint),s.stroke(),s.setLineDash([])),_.length>1&&(s.lineCap="round",s.lineJoin="round",s.strokeStyle="rgba(12,9,34,.4)",s.lineWidth=.3*f,s.save(),s.translate(2,4),se(_),s.stroke(),s.restore(),s.strokeStyle="#e58fb0",s.lineWidth=.28*f,se(_),s.stroke(),s.strokeStyle="#fbd6e3",s.lineWidth=.08*f,s.setLineDash([14,10]),se(_),s.stroke(),s.setLineDash([]));for(const q of S){if(!q.live)continue;const ge=q.x*f,Ae=q.y*f,Ee=ue*f,ne=Cx[Math.round(q.ph/1.7)%Cx.length];if(s.globalAlpha=F==="won"?.35:1,ne.complete&&ne.naturalWidth){const b=Ee*3.1,C=b*ne.naturalWidth/ne.naturalHeight;s.save(),s.translate(ge,Ae),q.vx>.01&&s.scale(-1,1),s.rotate(Math.sin(O/160+q.ph)*.08),s.drawImage(ne,-C/2,-b/2,C,b),s.restore()}else{s.fillStyle="#8b8a99";for(let b=0;b<5;b++){const C=b/5*6.28+q.ph;s.beginPath(),s.arc(ge+Math.cos(C)*Ee*.5,Ae+Math.sin(C)*Ee*.5,Ee*.7,0,7),s.fill()}}s.globalAlpha=1}const xe=c*.5,M=(c-xe)/2,de=88;if((F==="draw"||F==="ready")&&(s.fillStyle="rgba(246,236,216,.2)",s.fillRect(M,de,xe,10),s.fillStyle="#e58fb0",s.fillRect(M,de,xe*(1-D/A.ink),10)),F==="run"){const q=1-(O-v)/1e3/n.drawSeconds;s.fillStyle="rgba(246,236,216,.2)",s.fillRect(M,de,xe,10),s.fillStyle="#f2b94a",s.fillRect(M,de,xe*Math.max(0,q),10)}P=requestAnimationFrame(Ce)};V(),P=requestAnimationFrame(Ce);const De=()=>{B||(B=!0,cancelAnimationFrame(P),window.removeEventListener("pointerup",Z),t())};ci(i,De)})}Object.assign(lt,{scanRef:{blue:193,lime:60,orange:41,peach:14,pink:337},scanLime:.68,scanSatMin:.16,scanValMin:.3,scanShare:.6,scanSpread:22,scanReach:30,scanFillSeconds:1.3,scanHelpAfter:45,scanTorch:!0});const Jt=[{key:"blue",name:"藍色",c:"#1d8fd0"},{key:"green",name:"綠色",c:"#9fc63c"},{key:"yellow",name:"黃色",c:"#e8dc55"},{key:"orange",name:"橘色",c:"#f5a03c"},{key:"peach",name:"粉橘色",c:"#f59a86"},{key:"pink",name:"桃紅色",c:"#f0447c"}];function LE(i,e,t){i/=255,e/=255,t/=255;const n=Math.max(i,e,t),r=Math.min(i,e,t),s=n-r;let o=0;return s&&(n===i?o=(e-t)/s%6:n===e?o=(t-i)/s+2:o=(i-e)/s+4,o*=60,o<0&&(o+=360)),[o,n?s/n:0,n]}const zl=(i,e)=>{const t=Math.abs(i-e)%360;return t>180?360-t:t};function kE(i,e){let t=0,n=0,r=0,s=0,o=0,a=0,x=0,d=0;const l=[];for(let m=0;m<i.length;m+=16){const[E,p,h]=LE(i[m],i[m+1],i[m+2]);t++,s+=i[m],o+=i[m+1],a+=i[m+2],x+=p,d+=h,p>=e.scanSatMin&&h>=e.scanValMin&&(l.push(E),n+=Math.cos(E*Math.PI/180),r+=Math.sin(E*Math.PI/180))}let c=Math.atan2(r,n)*180/Math.PI;c<0&&(c+=360);const u=l.filter(m=>zl(m,c)<=e.scanSpread).length,f=t?u/t:0;return{hue:c,sat:x/t,val:d/t,share:f,rgb:[s/t|0,o/t|0,a/t|0],one:f>=e.scanShare}}function Hl(i,e,t,n){const r=n.scanRef,s=Object.keys(r).map(x=>({k:x,d:zl(i,r[x])})).sort((x,d)=>x.d-d.d)[0];if(s.d>n.scanReach)return null;if(s.k!=="lime")return s.k in t?"seen":s.k;const o=e>=n.scanLime?"green":"yellow",a=o==="green"?"yellow":"green";return o in t?a in t?"seen":a:o}async function Gl(i,e){var o,a;const t=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1});i.srcObject=t,await i.play().catch(()=>{});const n=t.getVideoTracks()[0],r=async x=>{try{return await n.applyConstraints({advanced:[{torch:x}]}),!0}catch{return!1}};let s=!1;if(e.scanTorch){const x=await r(!0),d=((o=n.getSettings)==null?void 0:o.call(n))||{},l=((a=n.getCapabilities)==null?void 0:a.call(n))||{};s=x&&(d.torch===!0||l.torch===!0||"torch"in l)}return{stream:t,torch:s,setTorch:r}}function Vl(i,e){if(!e.torch)return;const t=Et("button","torch-btn on");t.setAttribute("type","button"),t.setAttribute("aria-label","手電筒"),t.textContent="🔦";let n=!0;t.addEventListener("click",async()=>{const r=!n;await e.setTorch(r)&&(n=r,t.classList.toggle("on",n),he.tap())}),i.appendChild(t)}function Wl(i,e,t){if(i.readyState<2||!i.videoWidth)return null;const n=Math.min(i.videoWidth,i.videoHeight)*.26;return e.drawImage(i,(i.videoWidth-n)/2,(i.videoHeight-n)/2,n,n,0,0,48,48),kE(e.getImageData(0,0,48,48).data,t)}async function IE(i,e){return await Si(i,e),new Promise(t=>{const n=lt;i.className="screen ar scanlvl",i.innerHTML=`<video playsinline muted></video><div class="ar-sky storm"></div><div class="bolt"></div>
      <div class="game-hud"><span class="count">補丁 0 / ${Jt.length}</span><span class="tip">把補丁貼近鏡頭，讓顏色填滿圈圈</span></div>
      <div class="patches">${Jt.map(S=>`<i data-k="${S.key}" style="--c:${S.c}"></i>`).join("")}</div>
      <div class="reticle" style="background-image:url(${je("scan-ring")})"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="47.5" class="r-bg"/><circle cx="60" cy="60" r="47.5" class="r-fill" pathLength="100"/></svg><i class="swatch"></i></div>
      <button class="big paper found-btn hidden">幫我補一塊</button><div class="toast"></div>`;const r=i.querySelector("video"),s=i.querySelector(".tip"),o=i.querySelector(".count"),a=i.querySelector(".r-fill"),x=i.querySelector(".swatch"),d=i.querySelector(".found-btn"),l=i.querySelector(".toast"),c=i.querySelector(".reticle"),u=document.createElement("canvas");u.width=u.height=48;const f=u.getContext("2d",{willReadFrequently:!0}),m={};let E=null,p=!1,h=0,y=0,A=performance.now(),g=A,F=null,_=!1,D=0;const T=(S,k=1800)=>{l.textContent=S,l.classList.add("show"),setTimeout(()=>{l.textContent===S&&!p&&l.classList.remove("show")},k)},v=()=>{s.textContent="相機打不開。找到補丁後，按下面的按鈕。",d.classList.remove("hidden")};navigator.mediaDevices?Gl(r,n).then(S=>{if(p){S.stream.getTracks().forEach(k=>k.stop());return}E=S.stream,i.classList.add("has-cam"),Vl(i,S),S.torch||(s.textContent="把補丁貼近鏡頭，讓顏色填滿圈圈。別讓手機的影子蓋住它")}).catch(v):v();const B=(S,k)=>{var H;m[S]=k,g=performance.now(),h=0,F=null,_=!0,d.classList.add("hidden");const N=Jt.find(G=>G.key===S),V=Object.keys(m).length;if((H=i.querySelector(`.patches [data-k="${S}"]`))==null||H.classList.add("on"),o.textContent=`補丁 ${V} / ${Jt.length}`,he.chime(),i.classList.add("zap"),setTimeout(()=>{p||i.classList.remove("zap")},700),V>=Jt.length)return L();T(`${N.name}的補丁，縫回去了！還差 ${Jt.length-V} 塊。`)},P=()=>{if(p)return;const S=performance.now(),k=(S-A)/1e3;A=S;let N=null,V=0;const H=Wl(r,f,n);if(H&&H.one){V=H.hue,x.style.background=`rgb(${H.rgb.join(",")})`,x.style.opacity="1";const G=Hl(V,H.sat,m,n);G==="seen"?S-D>2600&&!_&&(D=S,T("這個顏色補過了，找別的顏色。",1500)):N=G}else x.style.opacity=".25",_=!1;_&&(N=null),N!==F&&(F=N,h=0),N&&(h=Math.min(1,h+k/n.scanFillSeconds),S-y>260&&(he.blip(900+h*600),y=S),a.style.stroke=Jt.find(G=>G.key===N).c),c.classList.toggle("hot",!!N),a.style.strokeDasharray=`${h*100} 100`,a.style.opacity=h>0?"1":"0",(S-g)/1e3>n.scanHelpAfter&&d.classList.remove("hidden"),N&&h>=1&&B(N,V),p||setTimeout(P,110)},L=async()=>{p||(p=!0,he.chime(),i.classList.add("zap","done"),l.textContent="六塊補丁都縫回去了！腸腸的圍巾，把閃電接住了。",l.classList.add("show"),d.classList.add("hidden"),await st(2800),E==null||E.getTracks().forEach(S=>S.stop()),t())};d.addEventListener("click",()=>{const S=Jt.find(k=>!(k.key in m));S&&B(S.key,-999)}),ci(i,L),P(),window.__scan={found:()=>({...m}),meter:()=>h,target:()=>F}})}function UE(i){const e=lt;i.className="screen ar scanlvl scantest",i.innerHTML=`<video playsinline muted></video>
    <div class="st-read paper"><b class="st-hue">—</b><span class="st-more">把一張便利貼貼近鏡頭</span></div>
    <div class="reticle" style="background-image:url(${je("scan-ring")})"><i class="swatch"></i></div>
    <div class="st-log"></div>
    <div class="st-keys">${Jt.map(u=>`<button type="button" data-k="${u.key}" style="--c:${u.c}">${u.name}</button>`).join("")}</div>`;const t=i.querySelector("video"),n=i.querySelector(".st-hue"),r=i.querySelector(".st-more"),s=i.querySelector(".swatch"),o=i.querySelector(".st-log"),a=document.createElement("canvas");a.width=a.height=48;const x=a.getContext("2d",{willReadFrequently:!0});let d="…",l=null;const c={};navigator.mediaDevices?Gl(t,e).then(u=>{d=u.torch?"可開關":"開不了",i.classList.add("has-cam"),Vl(i,u)}).catch(()=>{r.textContent="相機打不開（要允許相機權限）"}):r.textContent="這台手機打不開相機",setInterval(()=>{if(l=Wl(t,x,e),!l)return;const u=l.one?Hl(l.hue,l.sat,{},e):null,f=Jt.find(m=>m.key===u);n.textContent=l.one?`色相 ${Math.round(l.hue)}°`:"顏色不夠滿",r.textContent=`飽和 ${l.sat.toFixed(2)}　亮度 ${l.val.toFixed(2)}　填滿 ${Math.round(l.share*100)}%　手電筒：${d}　判定：${f?f.name:"無"}`,s.style.background=`rgb(${l.rgb.join(",")})`},200),i.querySelector(".st-keys").addEventListener("click",u=>{var E;const f=(E=u.target.closest("button"))==null?void 0:E.getAttribute("data-k");if(!f||!l)return;const m=Jt.find(p=>p.key===f);c[f]=`<span style="color:${m.c}">■</span> ${f} ${Math.round(l.hue)}° s${l.sat.toFixed(2)} v${l.val.toFixed(2)} ${Math.round(l.share*100)}%`,o.innerHTML=Jt.filter(p=>c[p.key]).map(p=>`<div>${c[p.key]}</div>`).join("")+`<div>torch ${d}</div>`,he.tap()})}Object.assign(lt,{compassTarget:245,compassTolerance:30,compassHold:1.2,compassButtonAfter:8,skyAssistAfter:20,skyTapRadius:56});Object.assign(lt,{bossSeconds:70,bossShotDamage:.15,bossBulletSpeed:90,bossSlowPerHit:.88,bossAssistEvery:4,bossAssistCooldown:9,bossAssistDamage:4});async function NE(i,e){return await Si(i,e),new Promise(t=>{const n=lt,r=Bt.map((Ee,ne)=>({key:Ee.pirate,name:ai[Ee.pirate].name,color:Ee.color,cameo:Io.cameos[ne],seen:0}));i.className="screen boss",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="tip">按住螢幕拖動星塵號。會自動發射。</span></div>
      <div class="cameo"><img alt=""><p class="paper"></p></div><div class="toast"></div>`;const s=i.querySelector("canvas"),o=s.getContext("2d"),a=i.querySelector(".toast"),x=i.querySelector(".tip"),d=i.querySelector(".cameo"),l=d.querySelector("img"),c=d.querySelector("p");r.forEach(Ee=>{new Image().src=je(Ee.key)});let u=0,f=0;(()=>{const Ee=i.getBoundingClientRect();u=Ee.width,f=Ee.height;const ne=Math.min(2,window.devicePixelRatio||1);s.width=u*ne,s.height=f*ne,s.style.width=u+"px",s.style.height=f+"px",o.setTransform(ne,0,0,ne,0,0)})();const E=new Image;E.src=je("boss");const p=new Image;p.src=je("ship");let h=[],y=[],A=100,g=1,F=1,_=0,D=0,T="#fff",v=0,B=!1,P=0;const L={x:u/2,y:f*.72};let S=null,k=-1;const N=()=>({x:u/2+Math.sin(v*.7)*u*.18,y:f*.2+Math.sin(v*1.3)*10}),V=Bt.map(Ee=>Ee.color),H=Ee=>{a.textContent=Ee,a.classList.add("show"),setTimeout(()=>a.classList.remove("show"),1700)},G=Ee=>{if(k!==-1)return;k=Ee.pointerId;const ne=s.getBoundingClientRect();S={x:Ee.clientX-ne.left,y:Ee.clientY-ne.top}},ae=Ee=>{if(Ee.pointerId!==k)return;const ne=s.getBoundingClientRect();S={x:Ee.clientX-ne.left,y:Ee.clientY-ne.top}},Q=Ee=>{Ee.pointerId===k&&(k=-1,S=null)};s.addEventListener("pointerdown",G),s.addEventListener("pointermove",ae),window.addEventListener("pointerup",Q),window.addEventListener("pointercancel",Q);let Z=[],pe=3,Be=0,I=!1,$=-1;const ue=async()=>{I=!0;let Ee=Be<r.length?Be:Math.floor(Math.random()*r.length);Be>=r.length&&Ee===$&&(Ee=(Ee+1)%r.length);const ne=r[Ee],b=Be%2===0;if($=Ee,Be++,l.src=je(ne.key),c.textContent=`${ne.name}：「${ne.cameo.lines[Math.min(ne.seen,ne.cameo.lines.length-1)]}」`,ne.seen++,d.style.setProperty("--c",ne.color),d.className="cameo "+(b?"left":"right"),d.offsetWidth,d.classList.add("in"),he.blip(600+Ee*80),await st(900),!B&&g!=="end"){const C=b?64:u-64,W=f-250,ee=N(),oe=Math.atan2(ee.y-W,ee.x-C);for(let U=-3;U<=3;U++)Z.push({x:C,y:W,vx:Math.cos(oe+U*.13)*430,vy:Math.sin(oe+U*.13)*430,ch:ne.cameo.shot,rot:Math.random()*6});D=.35,T=ne.color,he.whoosh(),he.chime()}await st(1300),d.classList.remove("in"),await st(350),I=!1},re=async()=>{g="shield",h=[],y=[],he.slam(),H("海盜王張開了一層護盾！"),await st(1500),await Pl(Io.question,Io.clues),g=2,D=1,T="#fff",he.tear(),H("護盾碎了！海盜們，一起上！"),x.textContent="躲進發光的那一排。海盜們會來幫忙！",pe=Math.min(pe,v+1.5)};let Ce=0,De=0,O=0,z=0,se=2,xe=2,M=0,de=0,q=performance.now();const ge=Ee=>{if(B)return;const ne=Math.min(.033,(Ee-q)/1e3);q=Ee;const b=g===1||g===2;b&&(v+=ne);const C=N(),W=n.bossBulletSpeed*F;if(b){if(A-=100/n.bossSeconds*ne,!I&&v>pe&&(pe=v+(Be+1<r.length?n.bossAssistEvery+.5:5+Math.random()*5),ue()),S&&(L.x+=(En(S.x,20,u-20)-L.x)*.35,L.y+=(En(S.y-78,f*.34,f-70)-L.y)*.35),Ee-de>170&&(y.push({x:L.x,y:L.y-24}),de=Ee),g===1){const U=Math.floor(v/6)%2;if(U===0&&v-Ce>1.7){Ce=v;const ve=Math.atan2(L.y-C.y,L.x-C.x)+(Math.random()-.5)*.6;for(let me=0;me<16;me++){const Fe=me/16*6.283;Math.abs(Ns((Fe-ve)*180/Math.PI))<34||h.push({x:C.x,y:C.y,vx:Math.cos(Fe),vy:Math.sin(Fe),c:V[me%6]})}}if(U===1&&v-De>2.2){De=v;const ve=Math.atan2(L.y-C.y,L.x-C.x);for(const me of[-.55,-.3,.3,.55])h.push({x:C.x,y:C.y,vx:Math.cos(ve+me),vy:Math.sin(ve+me),c:V[Math.abs(Math.round(me*10))%6]})}A<=50&&re()}else{if(Math.floor(v/7)%2===0){if(v-M>5&&(M=v,se=xe,xe=(se+1+Math.floor(Math.random()*4))%6),v-O>.55){O=v;for(let ve=0;ve<6;ve++)ve!==se&&!(v-M>3.6&&ve===xe)&&h.push({x:(ve+.5)*(u/6),y:f*.3,vx:0,vy:1.25,c:V[ve]})}}else if(v-z>.16){z=v;for(const ve of[0,Math.PI]){const me=v*1.4+ve;h.push({x:C.x,y:C.y,vx:Math.cos(me),vy:Math.sin(me),c:V[Math.floor(v*3)%6]})}}A<=0&&(g="end",h=[],D=1.6,T="#fff",he.chime(),he.tear(),H("顏色，全都散開了——"),setTimeout(Ae,2400))}for(const U of h)U.x+=U.vx*W*ne,U.y+=U.vy*W*ne;h=h.filter(U=>U.x>-30&&U.x<u+30&&U.y>-30&&U.y<f-40);for(const U of y)U.y-=560*ne;y=y.filter(U=>U.y<-20?!1:Math.abs(U.x-C.x)<70&&Math.abs(U.y-C.y)<70?(A-=n.bossShotDamage,!1):!0);for(const U of Z)U.x+=U.vx*ne,U.y+=U.vy*ne,U.rot+=ne*5;if(Z=Z.filter(U=>U.y>-40&&U.x>-40&&U.x<u+40&&!(Math.abs(U.x-C.x)<60&&Math.abs(U.y-C.y)<60)),Z.length&&(h=h.filter(U=>!Z.some(ve=>Math.hypot(ve.x-U.x,ve.y-U.y)<30))),_=Math.max(0,_-ne),_<=0){for(const U of h)if(Math.hypot(U.x-L.x,U.y-L.y)<14){_=1.4,F=Math.max(.5,F*n.bossSlowPerHit),he.wrong();break}}}o.fillStyle="#1b1a3c",o.fillRect(0,0,u,f),Nl(o,SE,u,f,.15);for(let U=0;U<40;U++)o.fillStyle="rgba(246,236,216,.5)",o.fillRect(U*97%u,(U*53+Ee/20)%f,2,2);if(g===2&&Math.floor(v/7)%2===0){const U=u/6;o.fillStyle="rgba(242,185,74,.18)",o.fillRect(se*U,f*.3,U,f),o.strokeStyle="rgba(242,185,74,.7)",o.lineWidth=3,o.setLineDash([8,8]),o.strokeRect(se*U+2,f*.3,U-4,f*.56),o.setLineDash([]),v-M>3.6&&(o.fillStyle=`rgba(242,185,74,${.1+.1*Math.sin(Ee/90)})`,o.fillRect(xe*U,f*.3,U,f))}if(E.complete&&E.naturalWidth&&g!=="end"){const ve=170*(E.naturalWidth/E.naturalHeight);o.drawImage(E,C.x-ve/2,C.y-170/2,ve,170)}g==="shield"&&(o.strokeStyle="#c9b6e4",o.lineWidth=8,o.setLineDash([18,10]),o.beginPath(),o.arc(C.x,C.y,104+Math.sin(Ee/150)*4,0,7),o.stroke(),o.setLineDash([]));for(const U of h){const ve=bE[Math.max(0,V.indexOf(U.c))];ve&&ve.complete&&ve.naturalWidth?o.drawImage(ve,U.x-15,U.y-15,30,30):(o.fillStyle=U.c,o.beginPath(),o.arc(U.x,U.y,11,0,7),o.fill(),o.fillStyle="#fffaf0",o.beginPath(),o.arc(U.x,U.y,5,0,7),o.fill())}if(Z.length){o.font='30px system-ui, "Apple Color Emoji", "Noto Color Emoji", sans-serif',o.textAlign="center",o.textBaseline="middle";for(const U of Z)o.save(),o.translate(U.x,U.y),o.rotate(Math.sin(U.rot)*.5),o.fillText(U.ch,0,0),o.restore()}for(const U of y)No.complete&&No.naturalWidth?o.drawImage(No,U.x-9,U.y-12,18,18):(o.fillStyle="#f2b94a",o.fillRect(U.x-2,U.y-8,4,14));_>0&&Math.floor(Ee/90)%2||(p.complete&&p.naturalWidth&&o.drawImage(p,L.x-32,L.y-26,64,46),o.fillStyle="#fff",o.beginPath(),o.arc(L.x,L.y,4,0,7),o.fill());const ee=u-40;o.fillStyle="rgba(246,236,216,.2)",o.fillRect(20,58,ee,12);const oe=o.createLinearGradient(20,0,20+ee,0);V.forEach((U,ve)=>oe.addColorStop(ve/5,U)),o.fillStyle=oe,o.fillRect(20,58,ee*Math.max(0,A)/100,12),D>0&&(o.fillStyle=T,o.globalAlpha=Math.min(.8,D*.8),o.fillRect(0,0,u,f),o.globalAlpha=1,D-=ne*2.2),P=requestAnimationFrame(ge)};P=requestAnimationFrame(ge);const Ae=()=>{B||(B=!0,cancelAnimationFrame(P),window.removeEventListener("pointerup",Q),window.removeEventListener("pointercancel",Q),t())};ci(i,Ae)})}const vt={mashGoal:20,mashPirateRate:.8,mashSwing:330,mashClash:300,grabGoal:14,grabLife:2400,grabEvery:750,zapRounds:3,zapPirateMs:1500,simonRounds:[3,4,5],pairs:6,piaoMax:2},mr=i=>Math.floor(Math.random()*i);function Xl(i,e){const t=i0[e.id],n=ai[e.pirate];return new Promise(r=>{i.className="screen duel",i.style.setProperty("--c",e.color),i.innerHTML=`<div class="du-top"><img class="du-foe" src="${je(n.img)}" alt=""><div class="du-score"><span class="du-t">萱寶＋呱呱 <b>0</b></span><span class="du-f"><b>0</b> ${n.name}</span></div><p class="du-tip"></p></div>
      <div class="du-field"></div>
      <div class="du-card paper"><h2>${t.title}</h2><p>${t.brief}</p><p class="du-who"><span class="du-l">← 左邊：萱寶</span><span class="du-r">右邊：呱呱 →</span></p><button class="big paper" id="du-go">開始</button></div>`;const s=i.querySelector(".du-field"),o=i.querySelector(".du-tip"),a=i.querySelector(".du-t b"),x=i.querySelector(".du-f b"),d=i.querySelector(".du-foe");let l=0,c=0,u=!1;const f=p=>{p.classList.remove("pop"),p.offsetWidth,p.classList.add("pop")},m={team:p=>{l+=p,a.textContent=String(l),f(a)},foe:p=>{c+=p,x.textContent=String(c),f(d)},tip:p=>{o.textContent=p},t:()=>l,f:()=>c,over:()=>u},E=async()=>{u||(u=!0,he.chime(),i.classList.add("won"),m.tip(t.winTip),await st(1900),r())};ci(i,E),window.__duel={win:E,score:()=>[l,c],id:e.id},i.querySelector("#du-go").addEventListener("click",()=>{he.tap(),i.querySelector(".du-card").remove(),WE[e.id](s,m,E)})})}function Ws(i,e,t=""){const n=Et("img","du-mini "+t);n.src=je(ai[e].img),i.appendChild(n),setTimeout(()=>n.remove(),700)}function OE(i,e,t){const n=je("c-mallet");i.innerHTML=`<div class="du-foepit"><img class="du-mal f" src="${n}" alt=""><div class="du-usu s"><i></i></div><span>麻糬自己搗</span></div>
    <div class="du-pit"><img class="du-mal l" src="${n}" alt=""><img class="du-mal r" src="${n}" alt=""><div class="du-usu"><i></i></div><b class="du-clash">鏘！</b></div>
    <div class="du-pads"><button class="du-pad l">搗！<small>萱寶</small></button><button class="du-pad r">搗！<small>呱呱</small></button></div>`;const r=i.querySelector(".du-pit"),s=r.querySelector(".du-usu i"),o=i.querySelector(".du-mal.f"),a=i.querySelector(".du-foepit .du-usu i"),x={l:-9999,r:-9999};let d=0,l=0;e.tip("一人一下，輪流搗！兩支杵同時下去會撞在一起。先搗滿 "+vt.mashGoal+" 下");const c=f=>{f.classList.remove("go","bump"),f.offsetWidth,f.classList.add("go")};i.querySelectorAll(".du-pad").forEach(f=>f.addEventListener("pointerdown",m=>{m.preventDefault();const E=performance.now();if(e.over()||E<d)return;const p=f.classList.contains("l")?"l":"r",h=p==="l"?"r":"l";if(E-x[p]<vt.mashSwing)return;const y=r.querySelector(".du-mal."+p);if(x[p]=E,E-x[h]<vt.mashClash){d=E+900,r.classList.remove("clash"),r.offsetWidth,r.classList.add("clash"),he.wrong(),r.querySelectorAll(".du-mal").forEach(A=>{A.classList.remove("go"),A.offsetWidth,A.classList.add("bump")}),e.tip("鏘！撞到了。一人一下，喊「嘿」「咻」輪流來");return}c(y),setTimeout(()=>{e.over()||performance.now()<d||(e.team(1),he.pop(),s.classList.remove("squish"),s.offsetWidth,s.classList.add("squish"),e.t()>=vt.mashGoal&&t())},170)}));const u=setInterval(()=>{if(e.over())return clearInterval(u);l+=vt.mashPirateRate/5;const f=Math.min(vt.mashGoal-3,e.t()+3);l>f&&(l=f),Math.floor(l)>e.f()?(e.foe(1),c(o),he.blip(180),a.classList.remove("squish"),a.offsetWidth,a.classList.add("squish")):Math.random()<.06&&(o.classList.remove("go"),o.classList.add("wipe"),setTimeout(()=>o.classList.remove("wipe"),600))},200)}function zE(i,e,t){i.innerHTML=`<div class="du-grid">${Array.from({length:12},()=>'<button class="du-cell"><span></span></button>').join("")}</div>`;const n=[...i.querySelectorAll(".du-cell")],r=["🍬","🍭","🍡","🍩","🧁"],s=(a,x)=>{a.firstElementChild.textContent=x};e.tip("糖果冒出來就點！左邊兩排萱寶顧，右邊兩排呱呱顧。慢了，諾諾會撲過來吃掉"),n.forEach(a=>a.addEventListener("pointerdown",x=>{x.preventDefault(),!(e.over()||!a.dataset.on)&&(delete a.dataset.on,s(a,"✨"),setTimeout(()=>{a.dataset.on||s(a,"")},250),e.team(1),he.pop(),e.t()>=vt.grabGoal&&t())}));const o=setInterval(()=>{if(e.over())return clearInterval(o);const a=n.filter(l=>!l.dataset.on);if(a.length<9)return;const x=a[mr(a.length)],d=String(Math.random());x.dataset.on=d,s(x,r[mr(r.length)]),setTimeout(()=>{if(x.dataset.on!==d||e.over())return;delete x.dataset.on;const l=e.f()<Math.min(vt.grabGoal-3,e.t());Ws(x,"nuonuo",l?"eat":"miss"),l?(s(x,""),e.foe(1),he.blip(300)):(s(x,"💨"),setTimeout(()=>{x.dataset.on||s(x,"")},500))},vt.grabLife)},vt.grabEvery)}function HE(i,e,t){i.innerHTML='<div class="du-foehand"><i>🍞</i><b>🐾</b><span>腸腸的手</span></div><div class="du-sky"><b class="du-sign">等閃電……</b></div><div class="du-pads"><button class="du-pad l">拍！<small>萱寶</small></button><button class="du-pad r">拍！<small>呱呱</small></button></div>';const n=i.querySelector(".du-sky"),r=i.querySelector(".du-sign"),s=i.querySelector(".du-foehand");let o=!1,a=0,x=0;const d=c=>{s.classList.remove("slap","late"),s.offsetWidth,s.classList.add("slap"),c&&s.classList.add("late")};e.tip("閃電一亮就拍！誰先拍到都算我們的。先拿 "+vt.zapRounds+" 分");const l=()=>{e.over()||(o=!1,n.classList.remove("flash"),s.classList.remove("slap","late"),r.textContent="等閃電……",a=window.setTimeout(()=>{o=!0,n.classList.add("flash"),r.textContent="拍！",he.slam(),x=window.setTimeout(()=>{!o||e.over()||(o=!1,d(!1),e.f()<vt.zapRounds-1&&e.foe(1),r.textContent="腸腸先拍到了！",setTimeout(l,1300))},e.f()>=vt.zapRounds-1?6e3:vt.zapPirateMs)},1400+mr(2400)))};i.querySelectorAll(".du-pad").forEach(c=>c.addEventListener("pointerdown",u=>{if(u.preventDefault(),!e.over()){if(!o){r.textContent==="等閃電……"&&(clearTimeout(a),r.textContent="太早了！再等一次",he.wrong(),setTimeout(l,1100));return}o=!1,clearTimeout(x),e.team(1),he.pop(),r.textContent=(c.classList.contains("l")?"萱寶":"呱呱")+"拍到了！",setTimeout(()=>d(!0),320),e.t()>=vt.zapRounds?t():setTimeout(l,1400)}})),l()}function GE(i,e,t){const n=["#f0447c","#e8dc55","#1d8fd0","#9fc63c"],r=[523,659,784,988];i.innerHTML=`<div class="du-stars">${n.map((f,m)=>`<button class="du-star ${m%2?"r":"l"}" style="--c:${f}">★</button>`).join("")}</div>`;const s=[...i.querySelectorAll(".du-star")];let o=[],a=0,x=!1,d=0;const l=f=>{s[f].classList.add("on"),he.note(r[f]),setTimeout(()=>s[f].classList.remove("on"),380)},c=async()=>{x=!1,e.tip("看好博士點的順序……"),await st(700);for(const f of o){if(e.over())return;l(f),Ws(s[f],"gugu","point"),await st(620)}a=0,x=!0,e.tip("換你們！左邊兩顆萱寶點，右邊兩顆呱呱點")},u=()=>{o=Array.from({length:vt.simonRounds[d]},()=>mr(4)),c()};s.forEach((f,m)=>f.addEventListener("pointerdown",E=>{if(E.preventDefault(),!(!x||e.over())){if(l(m),o[a]!==m){x=!1,he.wrong(),e.f()<vt.simonRounds.length-1&&e.foe(1),e.tip("咕。順序不對，再看一次"),setTimeout(c,1100);return}if(!(++a<o.length)){if(x=!1,e.team(1),d++,d>=vt.simonRounds.length)return t();e.tip("答對了！下一題更長"),setTimeout(u,1200)}}})),u()}function VE(i,e,t){const n=["🕯️","🌙","⭐","🦊","🔥","🗝️"].slice(0,vt.pairs),r=[...n,...n].sort(()=>Math.random()-.5);i.innerHTML=`<div class="du-cards">${r.map(m=>`<button class="du-cardb" data-f="${m}"><span>${m}</span></button>`).join("")}</div>`;const s=[...i.querySelectorAll(".du-cardb")],o=["萱寶","呱呱","飄飄"];let a=0,x=[],d=!1;const l=()=>s.filter(m=>!m.classList.contains("up")&&!m.classList.contains("gone")),c=()=>e.tip(a===2?"飄飄的回合……":`輪到${o[a]}：翻兩張，找一樣的`),u=async m=>{d=!0,await st(900);const[E,p]=x;if(x=[],E.dataset.f===p.dataset.f?(E.classList.add("gone"),p.classList.add("gone"),m===2?e.foe(1):e.team(1),he.pop()):(E.classList.remove("up"),p.classList.remove("up")),!l().length)return t();a=(a+1)%3,d=!1,c(),a===2&&f()},f=async()=>{d=!0,await st(800);const m=l(),E=m[mr(m.length)];let p=m.filter(y=>y!==E);if(e.f()>=vt.piaoMax||m.length<=2){const y=p.filter(A=>A.dataset.f!==E.dataset.f);y.length&&(p=y)}const h=p[mr(p.length)];Ws(E,"piaopiao","point"),E.classList.add("up"),he.tap(),await st(700),Ws(h,"piaopiao","point"),h.classList.add("up"),he.tap(),x=[E,h],u(2)};s.forEach(m=>m.addEventListener("pointerdown",E=>{E.preventDefault(),!(d||a===2||e.over()||m.classList.contains("up")||m.classList.contains("gone"))&&(m.classList.add("up"),he.tap(),x.push(m),x.length===2&&u(a))})),c()}const WE={1:OE,2:zE,3:HE,4:GE,5:VE},Qe=5,pt=2.4,XE=1.5,Ts=.75,Oo=.8,zo=.38,Wr=[4,2],qE=[[2,2],[4,0],[0,1],[1,4],[3,4]],Ho=i=>((i+180)%360+360)%360-180,Ji=(i,e,t)=>Math.max(e,Math.min(t,i)),Lr=i=>(i-Qe/2+.5)*pt,kr=i=>(i-Qe/2+.5)*pt;function $E(){let i=20261219;const e=()=>(i=i*1664525+1013904223>>>0)/4294967296,t=Array.from({length:Qe+1},()=>Array(Qe).fill(!0)),n=Array.from({length:Qe},()=>Array(Qe+1).fill(!0)),r=Array.from({length:Qe},()=>Array(Qe).fill(!1)),s=[Wr];for(r[Wr[0]][Wr[1]]=!0;s.length;){const[c,u]=s[s.length-1],f=[[c-1,u],[c+1,u],[c,u-1],[c,u+1]].filter(([p,h])=>p>=0&&h>=0&&p<Qe&&h<Qe&&!r[p][h]);if(!f.length){s.pop();continue}const[m,E]=f[Math.floor(e()*f.length)];m<c?t[c][u]=!1:m>c?t[m][u]=!1:E<u?n[c][u]=!1:n[c][E]=!1,r[m][E]=!0,s.push([m,E])}for(let c=0,u=0;c<6&&u<200;u++)if(e()<.5){const f=1+Math.floor(e()*(Qe-1)),m=Math.floor(e()*Qe);t[f][m]&&(t[f][m]=!1,c++)}else{const f=Math.floor(e()*Qe),m=1+Math.floor(e()*(Qe-1));n[f][m]&&(n[f][m]=!1,c++)}const o=(c,u,f,m)=>f>=0&&m>=0&&f<Qe&&m<Qe&&(f<c?!t[c][u]:f>c?!t[f][u]:m<u?!n[c][u]:!n[c][m]),a=[],x=-Qe*pt/2,d=-Qe*pt/2;for(let c=0;c<=Qe;c++)for(let u=0;u<Qe;u++)t[c][u]&&a.push({x1:x+u*pt,z1:d+c*pt,x2:x+(u+1)*pt,z2:d+c*pt});for(let c=0;c<Qe;c++)for(let u=0;u<=Qe;u++)n[c][u]&&a.push({x1:x+u*pt,z1:d+c*pt,x2:x+u*pt,z2:d+(c+1)*pt});return{segs:a,path:(c,u)=>{const f=new Map([[c.join(),null]]),m=[c];for(;m.length;){const[h,y]=m.shift();if(h===u[0]&&y===u[1])break;for(const[A,g]of[[h-1,y],[h+1,y],[h,y-1],[h,y+1]])o(h,y,A,g)&&!f.has([A,g].join())&&(f.set([A,g].join(),[h,y].join()),m.push([A,g]))}const E=[];let p=u.join();for(;p;)E.unshift(p.split(",").map(Number)),p=f.get(p);return E}}}async function YE(i,e){const t=document.createElement("canvas");return t.getContext("webgl2")||t.getContext("webgl")?(await Si(i,e),new Promise(n=>{var ye;i.className="screen ar bonk maze3d",i.innerHTML=`<video playsinline muted></video><div class="ar-sky"></div><canvas class="maze-gl"></canvas>
      <div class="aim"></div>
      <div class="game-hud"><span class="count"></span><span class="tip">走進雲牆迷宮，找到麻糬雲，對準圓圈按「敲」</span></div>
      <canvas class="minimap" width="220" height="220"></canvas>
      <div class="guide"><i>➤</i><b></b></div>
      <img class="hero" src="${je("hero-back")}" alt="">
      <button class="walk-btn" id="walk"><span>走</span></button><button class="bonk-btn" id="bonk"><span>敲</span></button>
      <div class="toast"></div>`;const r=R=>i.querySelector(R),s=r("video"),o=r(".maze-gl"),a=r(".minimap"),x=a.getContext("2d"),d=r(".count"),l=r(".tip"),c=r(".toast"),u=r(".aim"),f=r(".hero"),m=r("#bonk"),E=r("#walk"),p=r(".guide"),h=p.querySelector("i"),y=p.querySelector("b");new Image().src=je("hero-leap");const A=e.finds||[],{segs:g,path:F}=$E(),_=new gl({canvas:o,alpha:!0,antialias:!0});_.setPixelRatio(Math.min(devicePixelRatio||1,2)),_.setClearColor(0,0),_.outputColorSpace=yt;const D=new Cl,T=new qt(64,1,.05,60),v=new Bl,B=R=>{const j=v.load(je(R));return j.colorSpace=yt,j},P=(R,j,le)=>{const ce=document.createElement("canvas");ce.width=R,ce.height=j,le(ce.getContext("2d"));const Se=new vl(ce);return Se.colorSpace=yt,Se},L=P(256,256,R=>{R.clearRect(0,0,256,256),R.fillStyle="rgba(246,236,216,.10)",R.fillRect(0,0,256,256),R.strokeStyle="rgba(246,236,216,.75)",R.lineWidth=5,R.setLineDash([14,12]),R.strokeRect(2,2,252,252),R.fillStyle="rgba(246,236,216,.5)";for(const[j,le]of[[64,70],[180,120],[110,200]])R.beginPath(),R.arc(j,le,5,0,7),R.fill()});L.wrapS=L.wrapT=Qn,L.repeat.set(Qe,Qe);const S=new It(new ri(Qe*pt,Qe*pt),new ei({map:L,transparent:!0,depthWrite:!1}));S.rotation.x=-Math.PI/2,D.add(S);const k=P(256,128,R=>{const j=R.createLinearGradient(0,0,0,128);j.addColorStop(0,"#d9d3e6"),j.addColorStop(1,"#8e86a8"),R.fillStyle=j,R.fillRect(0,0,256,128);for(let le=0;le<26;le++)R.fillStyle=`rgba(${le%2?"255,255,255":"90,80,120"},.16)`,R.beginPath(),R.arc(le*53%256,le*37%128,16+le%5*5,0,7),R.fill()}),N=new ei({map:k,transparent:!0,opacity:.93}),V=B("puff");for(const R of g){const j=R.z1===R.z2,le=pt+.24,ce=new It(new Cr(j?le:.24,Oo,j?.24:le),N);ce.position.set((R.x1+R.x2)/2,Oo/2,(R.z1+R.z2)/2),D.add(ce);for(let Se=0;Se<2;Se++){const Ge=new Gr(new rr({map:V,transparent:!0,alphaTest:.05})),Ze=(Se+.5)/2;Ge.position.set(R.x1+(R.x2-R.x1)*Ze,Oo+.1,R.z1+(R.z2-R.z1)*Ze),Ge.scale.set(.62,.62,1),D.add(Ge)}}const H=B("cloud"),G=qE.map(([R,j],le)=>{const ce=new Gr(new rr({map:H,transparent:!0,alphaTest:.03}));return ce.scale.set(1.25,1.25,1),ce.position.set(Lr(j),1.55,kr(R)),D.add(ce),{sp:ce,x:Lr(j),z:kr(R),found:!1,ph:le*1.3,sx:0,sy:0,coming:!1}}),ae=[B("bat1"),B("bat2")],Q=[[1,1,0],[2,3,2.1],[3,1,4.2]].map(([R,j,le])=>{const ce=new Gr(new rr({map:ae[0],transparent:!0,alphaTest:.05}));return ce.scale.set(.8,.62,1),D.add(ce),{sp:ce,ox:Lr(j),oz:kr(R),ph:le,away:0,sx:0,sy:0,x:0,z:0}});let Z=null;const pe=()=>{d.textContent=`麻糬雲 ${G.filter(R=>R.found).length} / ${G.length}`};pe();let Be=null,I=!1;(ye=navigator.mediaDevices)==null||ye.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(R=>{if(I){R.getTracks().forEach(j=>j.stop());return}Be=R,s.srcObject=R,s.play(),i.classList.add("has-cam")}).catch(()=>{});const $={x:Lr(Wr[1]),z:kr(Wr[0])};let ue=null,re=0,Ce=0,De=0,O=0,z=0,se=!1,xe=0,M=0;const de=R=>{if(R.alpha==null||R.beta==null||R.gamma==null)return;const j=Ol(R.alpha,R.beta,R.gamma);ue==null&&(ue=j.yaw),re=re+Ho(Ho(j.yaw-ue)-re)*.18,Ce=Ce+(Ji(j.pitch,-50,60)-Ce)*.18};window.addEventListener("deviceorientation",de);let q=9.8,ge=!1,Ae=0;const Ee=R=>{const j=R.accelerationIncludingGravity;if(!j||j.x==null||j.y==null||j.z==null)return;const le=Math.hypot(j.x,j.y,j.z);q+=(le-q)*.08;const ce=le-q,Se=performance.now();!ge&&ce>lt.stepShake&&Se-Ae>320&&(ge=!0,Ae=Se,z=Math.min(z+Ts,Ts*3),M++),ge&&ce<.3&&(ge=!1)};window.addEventListener("devicemotion",Ee);let ne=0,b=0,C=!1;const W=R=>{R.target.closest("button")||(C=!0,ne=R.clientX,b=R.clientY)},ee=R=>{if(!C)return;const j=i.getBoundingClientRect();De-=(R.clientX-ne)/j.width*70,O=Ji(O+(R.clientY-b)/j.height*60,-50,50),ne=R.clientX,b=R.clientY},oe=()=>{C=!1,se=!1,E.classList.remove("on")};i.addEventListener("pointerdown",W),i.addEventListener("pointermove",ee),window.addEventListener("pointerup",oe),window.addEventListener("pointercancel",oe),E.addEventListener("pointerdown",R=>{R.preventDefault(),se=!0,E.classList.add("on")}),E.addEventListener("contextmenu",R=>R.preventDefault());const U=(R,j)=>{if(Math.abs(R)>Qe*pt/2-zo||Math.abs(j)>Qe*pt/2-zo)return!0;for(const le of g){const ce=le.x2-le.x1,Se=le.z2-le.z1,Ge=Ji(((R-le.x1)*ce+(j-le.z1)*Se)/(ce*ce+Se*Se),0,1);if(Math.hypot(R-(le.x1+ce*Ge),j-(le.z1+Se*Ge))<zo+.12)return!0}return!1},ve=(R,j)=>[Ji(Math.floor((j+Qe*pt/2)/pt),0,Qe-1),Ji(Math.floor((R+Qe*pt/2)/pt),0,Qe-1)];let me=0,Fe=performance.now(),Ye=performance.now(),fe=null,Me=!1,Ie=1,Ne=1;const be=()=>{const R=i.getBoundingClientRect();Ie=R.width,Ne=R.height,_.setSize(Ie,Ne,!1),T.aspect=Ie/Ne,T.updateProjectionMatrix()};be(),window.addEventListener("resize",be);const Ve=new J,Oe=R=>{if(I)return;const j=Math.min(.05,(R-Fe)/1e3);Fe=R;const le=re+De,ce=Ji(Ce+O,-60,60),Se=le*Math.PI/180;let Ge=0;if(se?Ge=1.7*j:z>0&&(Ge=Math.min(z,2.6*j),z-=Ge),Ge>0&&!Me){const Pe=Math.sin(Se)*Ge,ht=-Math.cos(Se)*Ge;U($.x+Pe,$.z+ht)?U($.x+Pe,$.z)?U($.x,$.z+ht)?R-xe>2500&&(xe=R,l.textContent="前面是雲牆，轉個方向繞過去",he.wrong()):$.z+=ht:$.x+=Pe:($.x+=Pe,$.z+=ht),f.classList.add("walking")}else f.classList.remove("walking");T.position.set($.x,XE+(Ge>0?Math.sin(R/90)*.03:0),$.z),T.rotation.set(ce*Math.PI/180,-Se,0,"YXZ");const Ze=(R-Ye)/1e3;let ze=null,Ut=1e9;fe=null;for(const Pe of G){if(Pe.found)continue;const ht=Math.hypot(Pe.x-$.x,Pe.z-$.z);ht<Ut&&(Ut=ht,ze=Pe)}if(ze&&Ze>lt.mazeComeAfter){ze.coming=!0;const Pe=$.x+Math.sin(Se)*1.7,ht=$.z-Math.cos(Se)*1.7;ze.x+=(Pe-ze.x)*Math.min(1,j*1.2),ze.z+=(ht-ze.z)*Math.min(1,j*1.2)}const jt=Ie/2,Br=Ne*.42;for(const Pe of G){if(Pe.found)continue;Pe.sp.position.set(Pe.x,1.55+Math.sin(R/900+Pe.ph)*.08,Pe.z),Ve.copy(Pe.sp.position).project(T),Pe.sx=(Ve.x*.5+.5)*Ie,Pe.sy=(-Ve.y*.5+.5)*Ne;const ht=Math.hypot(Pe.x-$.x,Pe.z-$.z);Ve.z<1&&ht<lt.mazeReach&&Math.hypot(Pe.sx-jt,Pe.sy-Br)<105&&(!fe||ht<Math.hypot(fe.x-$.x,fe.z-$.z))&&(fe=Pe)}Z=null;for(const Pe of Q){const ht=R/1700+Pe.ph;Pe.x=Pe.ox+Math.cos(ht)*1.9,Pe.z=Pe.oz+Math.sin(ht*1.3)*1.9,Pe.sp.visible=R>Pe.away,Pe.sp.position.set(Pe.x,1.75+Math.sin(R/260+Pe.ph)*.14,Pe.z);const On=Math.floor(R/170+Pe.ph)%2;Pe.sp.material.map=ae[On],Pe.sp.scale.set(On?.55:.9,On?.52:.5,1),!(!Pe.sp.visible||fe)&&(Ve.copy(Pe.sp.position).project(T),Pe.sx=(Ve.x*.5+.5)*Ie,Pe.sy=(-Ve.y*.5+.5)*Ne,Ve.z<1&&Math.hypot(Pe.x-$.x,Pe.z-$.z)<lt.mazeReach+.6&&Math.hypot(Pe.sx-jt,Pe.sy-Br)<105&&(Z=Pe))}if(u.classList.toggle("on",!!fe||!!Z),m.classList.toggle("ready",!!fe||!!Z),ze&&!fe&&Ze>lt.mazeArrowAfter){const Pe=F(ve($.x,$.z),ve(ze.x,ze.z)),ht=Pe.length>1?Pe[1]:null,On=ht?Lr(ht[1]):ze.x,bi=ht?kr(ht[0]):ze.z,is=Math.atan2(On-$.x,-(bi-$.z))*180/Math.PI,Ti=Ho(is-le);p.classList.add("on"),h.style.transform=`rotate(${Ti-90}deg)`,y.textContent=ze.coming?"麻糬雲自己飄過來了！":`往這邊，大約 ${Math.max(1,Math.round(Math.max(1,Pe.length-1)*pt/Ts))} 步`}else p.classList.remove("on");_.render(D,T);const rn=220/(Qe*pt+.6),Mt=110;x.clearRect(0,0,220,220),x.fillStyle="rgba(27,26,60,.72)",x.fillRect(0,0,220,220),x.strokeStyle="#d9d3e6",x.lineWidth=5,x.lineCap="round",x.beginPath();for(const Pe of g)x.moveTo(Mt+Pe.x1*rn,Mt+Pe.z1*rn),x.lineTo(Mt+Pe.x2*rn,Mt+Pe.z2*rn);x.stroke();for(const Pe of G)x.fillStyle=Pe.found?"rgba(246,236,216,.25)":"#fff",x.beginPath(),x.arc(Mt+Pe.x*rn,Mt+Pe.z*rn,Pe.found?5:8+Math.sin(R/300+Pe.ph)*1.5,0,7),x.fill();x.save(),x.translate(Mt+$.x*rn,Mt+$.z*rn),x.rotate(Se),x.fillStyle="#f2b94a",x.beginPath(),x.moveTo(0,-13),x.lineTo(9,9),x.lineTo(0,4),x.lineTo(-9,9),x.closePath(),x.fill(),x.restore(),me=requestAnimationFrame(Oe)};me=requestAnimationFrame(Oe);const Ke=async()=>{if(Me||I)return;Me=!0;const R=fe,j=f.getBoundingClientRect(),le=i.getBoundingClientRect();if(f.src=je("hero-leap"),he.whoosh(),R){R.found=!0,Ye=performance.now();const ce=R.sx-(j.left-le.left+j.width/2),Se=R.sy+30-(j.top-le.top+j.height*.35);f.style.transition="transform .26s cubic-bezier(.3,0,.7,1)",f.style.transform=`translate(${ce}px, ${Se}px) scale(.42)`,await st(260),he.slam(),he.pop(),R.sp.scale.set(1.7,.75,1);const Ge=Et("div","bonk-pop","咚！");Ge.style.left=R.sx+"px",Ge.style.top=R.sy+"px",i.appendChild(Ge),setTimeout(()=>Ge.remove(),700),await st(240),D.remove(R.sp),he.chime();const Ze=G.filter(ze=>ze.found).length;c.textContent=A[Ze-1]||"",c.classList.add("show"),setTimeout(()=>c.classList.remove("show"),2600),pe(),l.textContent=Ze<G.length?"看右上角的小地圖，白點就是麻糬雲":"全部敲回天上了！",f.style.transition="transform .3s ease-out",f.style.transform="",await st(300),f.src=je("hero-back"),Me=!1,Ze===G.length&&X()}else if(Z){const ce=Z,Se=ce.sx-(j.left-le.left+j.width/2),Ge=ce.sy+30-(j.top-le.top+j.height*.35);f.style.transition="transform .26s cubic-bezier(.3,0,.7,1)",f.style.transform=`translate(${Se}px, ${Ge}px) scale(.42)`,await st(260),he.slam(),ce.away=performance.now()+9e3,ce.sp.visible=!1;const Ze=Et("div","bonk-pop","噗！");Ze.style.left=ce.sx+"px",Ze.style.top=ce.sy+"px",i.appendChild(Ze),setTimeout(()=>Ze.remove(),700),l.textContent="毛蝙蝠被敲飛了！牠等一下還會飛回來。",f.style.transition="transform .3s ease-out",f.style.transform="",await st(300),f.src=je("hero-back"),Me=!1}else f.style.transition="transform .16s ease-out",f.style.transform="translateY(-46px) rotate(-6deg)",await st(170),f.style.transition="transform .2s ease-in",f.style.transform="",await st(210),f.src=je("hero-back"),Me=!1};m.addEventListener("click",Ke);const X=async()=>{I||(await st(2200),I=!0,cancelAnimationFrame(me),window.removeEventListener("deviceorientation",de),window.removeEventListener("devicemotion",Ee),window.removeEventListener("resize",be),window.removeEventListener("pointerup",oe),window.removeEventListener("pointercancel",oe),Be==null||Be.getTracks().forEach(R=>R.stop()),D.traverse(R=>{var j,le,ce,Se,Ge,Ze,ze;(le=(j=R.geometry)==null?void 0:j.dispose)==null||le.call(j),(Ge=(Se=(ce=R.material)==null?void 0:ce.map)==null?void 0:Se.dispose)==null||Ge.call(Se),(ze=(Ze=R.material)==null?void 0:Ze.dispose)==null||ze.call(Ze)}),_.dispose(),delete window.__bonk,n())};ci(i,()=>{G.forEach(R=>R.found=!0),X()}),window.__bonk={look:(R,j=0)=>{De=R-re,O=j-Ce},at:(R,j)=>{$.x=R,$.z=j},pos:()=>[$.x,$.z],step:(R=1)=>{z+=Ts*R},steps:()=>M,spots:()=>G.map(R=>[R.x,R.z,R.found]),locked:()=>!!fe,bats:()=>Q.map(R=>[R.x,R.z,R.sp.visible]),batLocked:()=>!!Z,hit:Ke,idle:R=>{Ye=performance.now()-R*1e3},guide:()=>p.classList.contains("on")?y.textContent:"",blocked:U}})):PE(i,e)}const sr=[60,490,920,1350,1780],Ax=[70,290,70,290,70],o0=430,en=2262,vx=5,Tt={x:210,y:2206,r:38},Qt={heroSpeed:70,monSpeed:26,bossHp:60,dmgWater:1,dmgPoison:1.5,dmgLava:2,dmgRock:20,rewindDelay:.9},jE=[["W0","T0"],["W1","T1"],["Wa","Lb","T2"],["B3","T3"],["L4","B4","P3"]];function Os(i,e){const t=sr[i]+o0;return i!==3?t:e>=224?t+10*(344-e)/120:e>=196?t+10:e>180?t+10*(e-180)/16:t}class KE{constructor(){this.segs=[],this.pins=[],this.ps=[],this.rocks=[],this.mons=[],this.hero={room:0,st:"ledge",x:Ax[0],y:sr[0],vy:0,dir:1,walking:!1},this.gems=0,this.bossHp=Qt.bossHp,this.won=!1,this.winT=0,this.hurtT=0,this.time=0,this.rewinds=0,this.ev=[],this.snap="";const e=(o,a,x,d)=>this.segs.push({x1:o,y1:a,x2:x,y2:d}),t=(o,a,x,d,l,c,u=!1)=>{const f=Math.hypot(l-x,c-d),m=(l-x)/f,E=(c-d)/f;this.pins.push({id:o,room:a,ax:x,ay:d,bx:l,by:c,hx:l+m*22,hy:c+E*22,pulled:!1,t:0,trap:u})},n=(o,a,x,d,l,c=5)=>{for(let u=0;u<l;u++)for(let f=0;f<x;f++){const m=a+f*(c*2+.5),E=d-u*(c*2+.5);this.ps.push({x:m,y:E,px:m,py:E,k:o,r:c,c:0})}},r=(o,a,x,d)=>{e(o,x,o,d),e(a,x,a,d)},s=(o,a,x)=>{e(o,x,o,x-14),e(a,x,a,x-14)};e(16,-260,16,en),e(344,-260,344,en),e(16,en-8,344,en-8),e(16,60,36,60),e(104,60,344,60),t("T0",0,30,60,110,60,!0),e(16,490,150,490),e(150,490,157,516),e(157,516,243,516),e(243,516,250,490),e(250,490,256,490),e(324,490,344,490),t("T1",1,330,490,250,490,!0),s(253,327,490),r(145,255,150,260),t("W0",0,261,260,139,260),n("water",152,9,251,4),n("lava",164,8,506,2),r(268,312,200,250),t("G0",0,262,250,318,250),n("gem",281,2,241,2,6),e(16,920,36,920),e(104,920,344,920),t("T2",2,30,920,110,920,!0),s(33,107,920),r(90,160,580,690),t("L1",1,165,690,84,690),n("gem",105,3,681,1,6),n("lava",98,6,668,4),r(170,236,580,690),t("W1",1,165,690,242,690),n("water",178,6,681,8),this.mons.push({room:1,x:125,alive:!0,kind:"shark"}),e(16,1350,150,1350),e(150,1350,157,1376),e(157,1376,243,1376),e(243,1376,250,1350),e(250,1350,256,1350),e(324,1350,344,1350),t("T3",3,330,1350,250,1350,!0),s(253,327,1350),r(160,240,990,1200),t("Wa",2,246,1090,154,1090),t("Lb",2,246,1200,154,1200),n("water",168,7,1081,7),n("lava",168,7,1191,3),n("poison",164,8,1366,2),r(286,330,1100,1150),t("G2",2,336,1150,280,1150),n("gem",299,2,1141,2,6),e(16,1780,36,1780),e(104,1780,180,1780),e(180,1780,196,1790),e(224,1790,344,1780),t("T4",4,30,1780,110,1780,!0),s(33,107,1780),r(97,143,1420,1520),t("B3",3,91,1520,149,1520),this.rocks.push({x:120,y:1494,vx:0,vy:0,r:17,spent:!1}),r(185,235,1430,1530),t("P3",3,179,1530,241,1530),n("poison",194,4,1521,7),this.mons.push({room:3,x:120,alive:!0,kind:"octo"}),e(16,2210,150,2210),e(150,2210,158,2244),e(158,2244,262,2244),e(262,2244,270,2210),e(270,2210,344,2210),r(150,196,1870,1970),t("B4",4,202,1970,144,1970),this.rocks.push({x:173,y:1944,vx:0,vy:0,r:17,spent:!1}),r(262,330,1870,1970),t("L4",4,336,1970,256,1970),n("lava",271,5,1961,6),e(344,2070,262,2110);for(let o=0;o<120;o++)this.physics(1/60);this.ev=[],this.save()}pull(e){const t=this.pins.find(n=>n.id===e);return!t||t.pulled?"gone":this.hurtT>0||this.won?"busy":t.room>this.hero.room?"later":t.trap&&this.hero.st!=="ledge"?"busy":(t.pulled=!0,t.trap&&(this.hero.st="fall",this.hero.vy=0),"")}retry(){this.won||this.restore()}hint(){for(const e of jE[this.hero.room])if(!this.pins.find(n=>n.id===e).pulled)return e;return null}stuck(){const e=this.hero;return this.won||e.room===4?!1:e.st==="floor"&&!e.walking&&this.pins.every(t=>t.room!==e.room||t.pulled)}save(){this.snap=JSON.stringify({ps:this.ps,pins:this.pins,rocks:this.rocks,mons:this.mons,hero:this.hero,gems:this.gems,bossHp:this.bossHp})}restore(){const e=JSON.parse(this.snap);this.ps=e.ps,this.pins=e.pins,this.rocks=e.rocks,this.mons=e.mons,this.hero=e.hero,this.gems=e.gems,this.bossHp=e.bossHp,this.hurtT=0}hurt(){this.hurtT>0||(this.hurtT=Qt.rewindDelay,this.rewinds++,this.ev.push({t:"hurt",x:this.hero.x,y:this.hero.y}))}step(e){if(this.hurtT>0){this.hurtT-=e,this.hurtT<=0&&this.restore();return}if(this.time+=e,this.physics(e),this.won){this.winT+=e,this.spring(e);return}this.logic(e)}active(){const e=this.segs.slice();for(const t of this.pins)t.t>=1||e.push({x1:t.ax+(t.bx-t.ax)*t.t,y1:t.ay+(t.by-t.ay)*t.t,x2:t.bx,y2:t.by});return e}physics(e){for(const x of this.pins)x.pulled&&x.t<1&&(x.t=Math.min(1,x.t+e/.22));const t=this.active(),n=3,r=e/n,s=1100*r*r,o=this.ps,a=t.map(x=>[Math.min(x.x1,x.x2)-12,Math.max(x.x1,x.x2)+12,Math.min(x.y1,x.y2)-12,Math.max(x.y1,x.y2)+12]);for(let x=0;x<n;x++){for(const l of o){const c=l.k==="lava"?.985:.998;let u=(l.x-l.px)*c,f=(l.y-l.py)*c+s;const m=Math.hypot(u,f);m>4&&(u*=4/m,f*=4/m),l.px=l.x,l.py=l.y,l.x+=u,l.y+=f,l.c>0&&(l.c-=r)}const d=new Map;for(let l=0;l<o.length;l++){const c=Math.floor(o[l].x/12)+Math.floor((o[l].y+600)/12)*64,u=d.get(c);u?u.push(l):d.set(c,[l])}for(let l=0;l<2;l++){for(let c=0;c<o.length;c++){const u=o[c];if(u.dead)continue;const f=Math.floor(u.x/12),m=Math.floor((u.y+600)/12);for(let E=-1;E<=1;E++)for(let p=-1;p<=1;p++){const h=d.get(f+p+(m+E)*64);if(h)for(const y of h){if(y<=c)continue;const A=o[y];if(A.dead)continue;const g=A.x-u.x,F=A.y-u.y,_=u.r+A.r,D=g*g+F*F;if(D>=_*_||(l===0&&this.react(u,A),u.dead||A.dead))continue;const T=Math.sqrt(D)||.01,v=_-T,B=g/T,P=D?F/T:-1,L=u.k==="stone"&&A.k!=="stone"?.2:A.k==="stone"&&u.k!=="stone"?.8:.5;u.x-=B*v*L,u.y-=P*v*L,A.x+=B*v*(1-L),A.y+=P*v*(1-L),u.k==="stone"&&A.k==="stone"&&(u.px+=(u.x-u.px)*.15,A.px+=(A.x-A.px)*.15)}}}for(const c of o)if(!c.dead)for(let u=0;u<t.length;u++){const f=a[u];if(!(c.x<f[0]||c.x>f[1]||c.y<f[2]||c.y>f[3])&&ZE(c,t[u],c.r+vx)){const m=c.k==="stone"||c.k==="gem"?.4:c.k==="lava"?.06:0;m&&(c.px+=(c.x-c.px)*m)}}}for(const l of this.rocks){l.vy=Math.min(600,l.vy+1100*r),l.x+=l.vx*r,l.y+=l.vy*r;for(const c of t){const u=ql(l.x,l.y,c),f=l.x-u.x,m=l.y-u.y,E=Math.hypot(f,m),p=l.r+vx;if(E>=p)continue;const h=E?f/E:0,y=E?m/E:-1;l.x=u.x+h*p,l.y=u.y+y*p;const A=l.vx*h+l.vy*y;A<0&&(A<-200&&this.ev.push({t:"thud",x:l.x,y:l.y}),l.vx-=A*h,l.vy-=A*y),l.vx*=.8,l.vy*=.98}for(const c of o){const u=c.x-l.x,f=c.y-l.y,m=l.r+c.r,E=u*u+f*f;if(E<m*m){const p=Math.sqrt(E)||.01;c.x=l.x+u/p*m,c.y=l.y+f/p*m}}}}o.some(x=>x.dead||x.y>en+40)&&(this.ps=o.filter(x=>!x.dead&&x.y<=en+40))}react(e,t){if(e.k==="lava"&&t.k!=="lava"){const n=e;e=t,t=n}if(t.k==="lava"){e.k==="water"?(t.k="stone",t.c=1,e.dead=!0,this.ev.push({t:"steam",x:t.x,y:t.y})):e.k==="stone"&&e.c>.25&&(t.k="stone",t.c=e.c-.25,this.ev.push({t:"steam",x:t.x,y:t.y}));return}e.k==="poison"&&t.k==="water"?(e.k="water",this.ev.push({t:"dilute",x:e.x,y:e.y})):t.k==="poison"&&e.k==="water"&&(t.k="water",this.ev.push({t:"dilute",x:t.x,y:t.y}))}logic(e){const t=this.hero,n=t.x,r=t.y-18,s=this.ps.filter(a=>a.k==="water");for(const a of this.ps){if(a.k!=="poison"&&a.k!=="lava")continue;const x=a.k==="poison"?23:17;for(const d of s)if(!(d.dead||Math.abs(d.x-a.x)>x||(d.x-a.x)**2+(d.y-a.y)**2>x*x)){a.k==="poison"?(a.k="water",this.ev.push({t:"dilute",x:a.x,y:a.y})):(a.k="stone",a.c=1,d.dead=!0,this.ev.push({t:"steam",x:a.x,y:a.y}));break}}const o=this.ps.filter(a=>a.k==="poison"||a.k==="lava");for(const a of o){if(a.k!=="poison"&&a.k!=="lava")continue;let x=0;for(const d of o)d!==a&&d.k===a.k&&Math.abs(d.x-a.x)<34&&(d.x-a.x)**2+(d.y-a.y)**2<34*34&&x++;a.i=x<3?(a.i||0)+e:0,(a.i||0)>1.2&&(this.ev.push({t:"steam",x:a.x,y:a.y}),a.k==="lava"?(a.k="stone",a.c=0):a.dead=!0)}for(const a of this.ps){const x=(a.x-n)**2+(a.y-r)**2;if(a.k==="gem")x<28*28&&(a.dead=!0,this.gems++,this.ev.push({t:"gem",x:a.x,y:a.y}));else if((a.k==="lava"||a.k==="poison")&&x<20*20)return this.hurt()}for(const a of this.mons){if(!a.alive)continue;const x=Os(a.room,a.x)-13;let d=0;for(const c of this.ps)c.k!=="stone"&&c.k!=="gem"&&(c.x-a.x)**2+(c.y-x)**2<19*19&&d++;const l=this.rocks.some(c=>Math.hypot(c.x-a.x,c.y-x)<c.r+14);if(d>=2||l){a.alive=!1,this.ev.push({t:"kill",x:a.x,y:x});continue}if(t.st==="floor"&&t.room===a.room&&(a.x+=Math.sign(t.x-a.x)*Qt.monSpeed*e,Math.abs(t.x-a.x)<26))return this.hurt()}if(this.bossHp>0){const a=Tt.r+6;for(const x of this.ps)x.k==="stone"||x.k==="gem"||x.dead||(x.x-Tt.x)**2+(x.y-Tt.y)**2<a*a&&(x.dead=!0,this.bossHp-=x.k==="lava"?Qt.dmgLava:x.k==="poison"?Qt.dmgPoison:Qt.dmgWater,this.ev.push({t:"boss",x:x.x,y:x.y}));for(const x of this.rocks){const d=x.x-Tt.x,l=x.y-Tt.y,c=Math.hypot(d,l),u=x.r+Tt.r;c>=u||(x.spent||(x.spent=!0,this.bossHp-=Qt.dmgRock,this.ev.push({t:"boss",x:x.x,y:x.y}),this.ev.push({t:"thud",x:x.x,y:x.y})),x.x=Tt.x+d/c*u,x.y=Tt.y+l/c*u,x.vx+=d/c*30)}if(this.bossHp<=0){this.bossHp=0,this.won=!0,this.ev.push({t:"win",x:Tt.x,y:Tt.y});return}if(t.st==="floor"&&t.room===4)return this.hurt()}if(t.walking=!1,t.st==="fall"){t.vy=Math.min(520,t.vy+1100*e),t.y+=t.vy*e;const a=Os(t.room,t.x);t.y>=a&&(t.y=a,t.st="floor",this.ev.push({t:"land",x:t.x,y:t.y}))}else if(t.st==="floor"&&t.room<4){const a=Ax[t.room+1],x=Math.min(t.x,a)-18,d=Math.max(t.x,a)+18,l=sr[t.room]+o0;let c=!this.mons.some(u=>u.alive&&u.room===t.room);if(c){for(const u of this.ps)if((u.k==="lava"||u.k==="poison")&&u.x>x&&u.x<d&&Math.abs(u.y-l)<46){c=!1;break}}c&&(t.walking=!0,t.dir=Math.sign(a-t.x)||1,t.x+=t.dir*Qt.heroSpeed*e,t.y=Os(t.room,t.x),(a-t.x)*t.dir<=0&&(t.x=a,t.room++,t.st="ledge",t.y=sr[t.room],t.walking=!1,this.ev.push({t:"room",x:t.x,y:t.y}),this.save()))}}spring(e){if(this.winT>3||this.ps.length>520)return;const t=Math.round(90*e);for(let n=0;n<t;n++){const r=180+Math.random()*60,s=2230;this.ps.push({x:r,y:s,px:r-(Math.random()-.5)*1.5,py:s+3.2+Math.random(),k:"water",r:5,c:0})}}}function ql(i,e,t){const n=t.x2-t.x1,r=t.y2-t.y1,s=n*n+r*r,o=s?Math.max(0,Math.min(1,((i-t.x1)*n+(e-t.y1)*r)/s)):0;return{x:t.x1+n*o,y:t.y1+r*o}}function ZE(i,e,t){const n=ql(i.x,i.y,e),r=i.x-n.x,s=i.y-n.y,o=r*r+s*s;if(o>=t*t)return!1;const a=Math.sqrt(o);return a<.001?(i.y=n.y-t,!0):(i.x=n.x+r/a*t,i.y=n.y+s/a*t,!0)}Object.assign(lt,{pinHintAfter:18,pinTapReach:30,dungeon:Qt});const JE={water:"#7fc4ee",lava:"#f08a3c",poison:"#9bd14b",stone:"#8b8a99",gem:"#f2b94a"};async function QE(i,e){return await Si(i,e),new Promise(t=>{const n=lt;i.className="screen pins",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="count"></span><span class="tip"></span></div>
      <button class="pd-retry paper">${Ei.retry}</button><div class="toast"></div>`;const r=i.querySelector("canvas"),s=r.getContext("2d"),o=i.querySelector(".count"),a=i.querySelector(".tip"),x=i.querySelector(".pd-retry"),d=i.querySelector(".toast"),l=new KE;window.__dungeon=l;const c=new Image;c.src=je("doudou");const u=new Image;u.src=je("gugu");const f={};for(const M of["puff","puffboss","boulder","gem","well","pin-gold","pin-pink","puff-shark","puff-octo"])f[M]=new Image,f[M].src=je(M==="well"?"bg-well":M);const m=M=>M.complete&&M.naturalWidth>0;let E=0,p=0,h=1,y=700;const A=()=>{const M=i.getBoundingClientRect();E=M.width,p=M.height,h=E/360,y=p/h;const de=Math.min(2,window.devicePixelRatio||1);r.width=E*de,r.height=p*de,r.style.width=E+"px",r.style.height=p+"px",s.setTransform(de,0,0,de,0,0)};A(),window.addEventListener("resize",A);const g=M=>Math.max(-230,Math.min(en-y+6,sr[M]-188));let F=g(0),_=0,D=0,T=performance.now(),v=0,B=0,P=0,L=!1,S=0,k=0,N=0,V=0;const H=[],G=(M,de=2600)=>{d.textContent=M,d.classList.add("show"),clearTimeout(k),k=window.setTimeout(()=>d.classList.remove("show"),de)},ae=()=>{o.textContent=`雨井 ${l.hero.room+1} / 5　💎 ${l.gems}`,a.textContent=Ei.tips[l.hero.room]};ae();let Q=!1,Z=0,pe=0,Be=0,I=!1;const $=M=>{Q=!0,I=!1,pe=M.clientX,Z=Be=M.clientY,D=performance.now()},ue=M=>{Q&&((Math.abs(M.clientY-Z)>10||Math.abs(M.clientX-pe)>10)&&(I=!0),I&&(_-=(M.clientY-Be)/h,_=Math.max(-230-g(l.hero.room),Math.min(en-y+6-g(l.hero.room),_))),Be=M.clientY,D=performance.now())},re=M=>{if(!Q||(Q=!1,D=performance.now(),I||L))return;const de=r.getBoundingClientRect(),q=(M.clientX-de.left)/h,ge=(M.clientY-de.top)/h+F;let Ae=null,Ee=n.pinTapReach;for(const b of l.pins){if(b.pulled)continue;const C=Math.min(Math.hypot(q-b.hx,ge-b.hy)-10,e9(q,ge,b.ax,b.ay,b.hx,b.hy));C<Ee&&(Ee=C,Ae=b)}if(!Ae)return;const ne=l.pull(Ae.id);ne===""?(he.pull(),T=performance.now()):ne==="later"&&(he.wrong(),G(Ei.later))};r.addEventListener("pointerdown",$),r.addEventListener("pointermove",ue),window.addEventListener("pointerup",re),x.addEventListener("click",()=>{he.tap(),l.retry(),T=performance.now(),x.classList.remove("glow")});const Ce=(M,de,q,ge,Ae=!1)=>{s.fillStyle="#8b8a99",s.beginPath();for(const[Ee,ne,b]of[[-.45,.1,.62],[.1,-.25,.7],[.5,.15,.55],[0,.3,.6]])s.moveTo(M+Ee*q+b*q,de+ne*q),s.arc(M+Ee*q,de+ne*q+Math.sin(ge*3+Ee*5)*q*.03,b*q,0,7);s.fill(),s.fillStyle="#2a2240",s.beginPath(),s.arc(M-q*.22,de-q*.05,q*.11,0,7),s.arc(M+q*.22,de-q*.05,q*.11,0,7),s.fill(),Ae&&(s.strokeStyle="#2a2240",s.lineWidth=q*.07,s.beginPath(),s.moveTo(M-q*.4,de-q*.32),s.lineTo(M-q*.1,de-q*.18),s.moveTo(M+q*.4,de-q*.32),s.lineTo(M+q*.1,de-q*.18),s.stroke())},De=M=>{const de=M/1e3,q=l.hero;s.fillStyle="#131230",s.fillRect(0,0,E,p),s.save(),s.scale(h,h),s.translate(0,-F);const ge=F-20,Ae=F+y+20;s.fillStyle="#1b1a3c",s.fillRect(0,-400,360,460),s.fillStyle="rgba(246,236,216,.6)";for(let C=0;C<26;C++)s.fillRect(C*97%360,-380+C*53%400,1.6,1.6);if(s.fillStyle="#252352",s.fillRect(16,60,328,en-60),m(f.well)){const C=328*f.well.naturalHeight/f.well.naturalWidth;s.save(),s.beginPath(),s.rect(16,60,328,en-60),s.clip();for(let W=60+Math.floor((ge-60)/C)*C;W<Math.min(Ae,en);W+=C)s.drawImage(f.well,16,W,328,C+.5);s.restore(),s.fillStyle="rgba(20,18,48,.3)",s.fillRect(16,60,328,en-60)}s.font='700 150px "LXGW WenKai TC", serif',s.textAlign="center",s.fillStyle="rgba(246,236,216,.045)",sr.forEach((C,W)=>{C+o0>ge&&C<Ae&&s.fillText(String(W+1),180,C+400)}),u.complete&&u.naturalWidth&&s.drawImage(u,236,-22,64,78);for(const C of["stone","water","poison","lava"]){s.fillStyle=JE[C],s.beginPath();for(const W of l.ps)W.k===C&&W.y>ge&&W.y<Ae&&(s.moveTo(W.x+W.r+1.4,W.y),s.arc(W.x,W.y,W.r+(C==="stone"?.4:1.4),0,7));s.fill()}s.fillStyle="#ffd98a";for(const C of l.ps)C.k==="lava"&&C.y>ge&&C.y<Ae&&Math.sin(de*5+C.x)>.3&&(s.beginPath(),s.arc(C.x,C.y-1,1.8,0,7),s.fill());s.fillStyle="rgba(42,34,64,.25)";for(const C of l.ps)C.k==="stone"&&C.y>ge&&C.y<Ae&&(s.beginPath(),s.arc(C.x+1.4,C.y+1.4,2,0,7),s.fill());for(const C of l.ps)C.k==="gem"&&C.y>ge&&C.y<Ae&&(m(f.gem)?s.drawImage(f.gem,C.x-9,C.y-9,18,18):(s.fillStyle="#f2b94a",s.beginPath(),s.moveTo(C.x,C.y-7.5),s.lineTo(C.x+6.5,C.y),s.lineTo(C.x,C.y+7.5),s.lineTo(C.x-6.5,C.y),s.fill()));for(const C of l.rocks)m(f.boulder)?s.drawImage(f.boulder,C.x-C.r-2,C.y-C.r-2,C.r*2+4,C.r*2+4):(s.fillStyle="#5f5e74",s.beginPath(),s.arc(C.x,C.y,C.r,0,7),s.fill());s.lineCap="round";for(const C of[0,1]){s.strokeStyle=C?"#f6ecd8":"rgba(12,9,34,.5)",s.lineWidth=10,s.beginPath();for(const W of l.segs){if(Math.max(W.y1,W.y2)<ge||Math.min(W.y1,W.y2)>Ae)continue;const ee=C?0:2.5;s.moveTo(W.x1+ee,W.y1+ee+.5),s.lineTo(W.x2+ee,W.y2+ee+.5)}s.stroke()}const Ee=l.won?null:(M-T)/1e3>n.pinHintAfter||B>0?l.hint():null;for(const C of l.pins){if(C.t>=1)continue;const W=Math.hypot(C.bx-C.ax,C.by-C.ay),ee=(C.bx-C.ax)/W,oe=(C.by-C.ay)/W,U=C.t*W;s.globalAlpha=1-C.t*.8,s.strokeStyle="#2a2240",s.lineWidth=9,s.beginPath(),s.moveTo(C.ax+ee*U,C.ay+oe*U),s.lineTo(C.hx+ee*U,C.hy+oe*U),s.stroke(),s.strokeStyle=C.trap?"#e58fb0":"#f2b94a",s.lineWidth=5.5,s.beginPath(),s.moveTo(C.ax+ee*U,C.ay+oe*U),s.lineTo(C.hx+ee*U,C.hy+oe*U),s.stroke(),s.strokeStyle="rgba(255,250,235,.55)",s.lineWidth=1.6,s.beginPath(),s.moveTo(C.ax+ee*U-oe*1.4,C.ay+oe*U+ee*1.4),s.lineTo(C.hx+ee*U-oe*1.4,C.hy+oe*U+ee*1.4),s.stroke();const ve=C.hx+ee*U,me=C.hy+oe*U,Fe=f[C.trap?"pin-pink":"pin-gold"];m(Fe)?(s.save(),s.translate(ve,me),s.rotate(Math.atan2(-oe,-ee)-Math.PI/2),s.shadowColor="rgba(20,14,50,.55)",s.shadowBlur=0,s.shadowOffsetY=2,s.drawImage(Fe,-13,-13,26,26*Fe.height/Fe.width),s.restore()):(s.strokeStyle="#2a2240",s.lineWidth=8,s.beginPath(),s.arc(ve,me,9,0,7),s.stroke(),s.strokeStyle=C.trap?"#e58fb0":"#f2b94a",s.lineWidth=4.5,s.beginPath(),s.arc(ve,me,9,0,7),s.stroke()),C.id===Ee&&(s.strokeStyle=`rgba(255,244,214,${.5+Math.sin(de*6)*.4})`,s.lineWidth=3,s.beginPath(),s.arc(ve,me,17+Math.sin(de*6)*3,0,7),s.stroke()),s.globalAlpha=1}for(const C of l.mons)if(C.alive){const W=Os(C.room,C.x)-5+Math.sin(de*4+C.x)*1.5,ee=f[C.kind?"puff-"+C.kind:"puff"];if(m(ee)){const oe=C.kind==="shark"?52:C.kind==="octo"?44:38,U=oe*ee.naturalHeight/ee.naturalWidth;s.drawImage(ee,C.x-oe/2,W-U,oe,U)}else Ce(C.x,W-14,17,de,!0)}if(l.bossHp>0){const C=.72+.28*(l.bossHp/Qt.bossHp),W=108*C,ee=W*.88,oe=2241+Math.sin(de*2)*2;m(f.puffboss)?s.drawImage(f.puffboss,Tt.x-W/2,oe-ee,W,ee):Ce(Tt.x,oe-ee/2,W/2.3,de,!0),s.fillStyle="#2a2240",s.fillRect(Tt.x-42,2118,84,11),s.fillStyle="#e58fb0",s.fillRect(Tt.x-40,2120,80*(l.bossHp/Qt.bossHp),7)}const ne=l.hurtT>0?Math.sin(de*60)*3:q.walking?0:Math.sin(de*22)*.7,b=q.walking?Math.abs(Math.sin(de*11))*4:0;c.complete&&c.naturalWidth?(s.save(),s.translate(q.x+ne,q.y-5-b),s.scale(q.dir<0?-1:1,1),s.drawImage(c,-20,-53,40,53),s.restore()):(s.fillStyle="#e8c9a0",s.beginPath(),s.arc(q.x+ne,q.y-22,16,0,7),s.fill());for(const C of H){const W=1-C.t/.8;if(!(W<=0))if(C.k==="steam")s.fillStyle=`rgba(246,236,216,${W*.5})`,s.beginPath(),s.arc(C.x,C.y-C.t*40,5+C.t*10,0,7),s.fill();else if(C.k==="spark")s.fillStyle=`rgba(242,185,74,${W})`,s.beginPath(),s.arc(C.x,C.y-C.t*50,4,0,7),s.fill();else{s.fillStyle=`rgba(139,138,153,${W})`;for(let ee=0;ee<6;ee++)s.beginPath(),s.arc(C.x+Math.cos(ee)*C.t*60,C.y+Math.sin(ee)*C.t*60-C.t*20,6*W+1,0,7),s.fill()}}s.restore(),l.hurtT>0&&(s.fillStyle=`rgba(229,143,176,${l.hurtT/Qt.rewindDelay*.35})`,s.fillRect(0,0,E,p))};let O=performance.now(),z=0;const se=M=>{if(L)return;for(z=Math.min(.1,z+(M-O)/1e3),O=M;z>=1/60;)l.step(1/60),z-=1/60;for(const q of l.ev)q.t==="steam"||q.t==="dilute"?(H.push({x:q.x,y:q.y,t:0,k:"steam"}),M-N>140&&(N=M,he.hiss())):q.t==="kill"?(H.push({x:q.x,y:q.y,t:0,k:"poof"}),he.pop(),G(Ei.flee,1600)):q.t==="hurt"?(he.wrong(),G(Ei.hurt)):q.t==="gem"?(H.push({x:q.x,y:q.y,t:0,k:"spark"}),he.blip(1200),ae()):q.t==="land"?he.land():q.t==="thud"?he.slam():q.t==="boss"?M-N>140&&(N=M,he.hiss(),H.push({x:q.x,y:q.y,t:0,k:"steam"})):q.t==="room"?he.chime():q.t==="win"&&(H.push({x:Tt.x,y:Tt.y,t:0,k:"poof"}),he.pop(),he.chime(),he.splash(),G(Ei.win,6e3),x.classList.add("hidden"),setTimeout(xe,4800));l.ev.length=0;for(const q of H)q.t+=1/60;for(;H.length&&H[0].t>.8;)H.shift();H.length>60&&H.splice(0,H.length-60),l.rewinds!==P&&(B+=l.rewinds-P,P=l.rewinds,T=M),l.hero.room!==v&&(v=l.hero.room,B=0,T=M,_=0,ae()),l.stuck()?V?M-V>6e3&&!x.classList.contains("glow")&&(x.classList.add("glow"),G(Ei.stuck,4e3)):V=M:V=0,!Q&&M-D>5e3&&(_*=.9);const de=g(l.hero.room)+_;F+=(de-F)*.12,De(M),S=requestAnimationFrame(se)};S=requestAnimationFrame(se);const xe=()=>{L||(L=!0,cancelAnimationFrame(S),clearTimeout(k),window.removeEventListener("pointerup",re),window.removeEventListener("resize",A),t())};ci(i,xe)})}function e9(i,e,t,n,r,s){const o=r-t,a=s-n,x=o*o+a*a,d=x?Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/x)):0;return Math.hypot(i-(t+o*d),e-(n+a*d))}const hn=[[0,1.4],[-1.05,3.5],[1.1,5.8],[-1.15,8.3],[1.2,11],[-.9,13.9],[.35,17.2]],Go={},Vo={},Qi=i=>{if(!Go[i]){const e=new Image;e.src=`./img/${i}.webp`,Go[i]=e}return Go[i]},zr=i=>i.complete&&i.naturalWidth>0;function t9(i){if(Vo[i])return Vo[i];const e=Qi(i);if(!zr(e))return null;const t=document.createElement("canvas");t.width=e.naturalWidth,t.height=e.naturalHeight;const n=t.getContext("2d");n.drawImage(e,0,0);try{const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o+=4){const a=(s[o]*.3+s[o+1]*.5+s[o+2]*.2)*.5;s[o]=a*.9+14,s[o+1]=a*.9+12,s[o+2]=a+34}n.putImageData(r,0,0)}catch{}return Vo[i]=t}function $l(i,e){const t=document.createElement("canvas");t.className="map3d",i.prepend(t);const n=t.getContext("2d");let r=0,s=0;const o=()=>{const v=i.getBoundingClientRect();r=v.width,s=v.height;const B=Math.min(2,window.devicePixelRatio||1);t.width=r*B,t.height=s*B,n.setTransform(B,0,0,B,0,0)};o(),window.addEventListener("resize",o),["sky","ship",...Bt.map(v=>"planet"+v.id)].forEach(Qi);const a=performance.now(),x=e.from??e.at;let d=0,l=0,c=0;const u=v=>{v.gamma!=null&&(d=Math.max(-1,Math.min(1,v.gamma/40)))};window.addEventListener("deviceorientation",u);const f=1.15;let m=400,E=280,p=0;const h=(v,B,P)=>{const L=P-p;return{x:r/2+(v-c)*m/L,y:E+(f-B)*m/L,s:m/L,rz:L}};let y=null,A=0,g=!1,F=0;t.addEventListener("pointerdown",v=>{g=!0,A=v.clientX,F=0}),t.addEventListener("pointermove",v=>{g&&(l=Math.max(-.8,Math.min(.8,l-(v.clientX-A)/260)),F+=Math.abs(v.clientX-A),A=v.clientX)}),t.addEventListener("pointerup",v=>{if(!g||(g=!1,F>12||!y||!e.onPick))return;const B=t.getBoundingClientRect();Math.hypot(v.clientX-B.left-y.x,v.clientY-B.top-y.y)<Math.max(48,y.r*1.25)&&e.onPick()});const _=v=>v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2,D=(v,B,P,L,S)=>{const k=Math.max(11,Math.min(17,15*L));n.font=`700 ${k}px "LXGW WenKai TC", serif`;const N=n.measureText(P).width+k*1.3;n.save(),n.translate(v,B),n.rotate(-.05),n.fillStyle="rgba(12,9,34,.45)",n.fillRect(-N/2+2,-k*.75+3,N,k*1.5),n.fillStyle=S?"#56557a":"#f6ecd8",n.fillRect(-N/2,-k*.75,N,k*1.5),n.fillStyle=S?"#b9b6d6":"#2a2240",n.textAlign="center",n.textBaseline="middle",n.fillText(P,0,1),n.restore()},T=v=>{if(!t.isConnected){window.removeEventListener("resize",o),window.removeEventListener("deviceorientation",u);return}const B=(v-a)/1e3,P=e.mode==="fly";m=r*1.05,E=s*(P?.3:.33);const L=P?1:_(Math.min(1,Math.max(0,(B-.35)/1.7))),S=hn[x],k=hn[e.at],N=S[0]+(k[0]-S[0])*L,V=S[1]+(k[1]-S[1])*L;p=P?B*2.2:V-2.9,c+=((P?Math.sin(B*.5)*.15:N*.35+d*.4+l)-c)*.08,n.fillStyle="#1b1a3c",n.fillRect(0,0,r,s);const H=Qi("sky");if(zr(H)){const Q=r/H.naturalWidth*H.naturalHeight,Z=-c*14;n.drawImage(H,Z-20,E-Q+2,r+40,Q)}const G=n.createLinearGradient(0,E,0,s);G.addColorStop(0,"#34307a"),G.addColorStop(.25,"#252260"),G.addColorStop(1,"#17163a"),n.fillStyle=G,n.fillRect(0,E,r,s-E),n.lineWidth=1.4;for(let Q=Math.ceil(p+.55);Q<p+26;Q++){const Z=h(0,0,Q);n.strokeStyle=`rgba(180,150,255,${Math.min(.85,3.2/Z.rz)})`,n.beginPath(),n.moveTo(0,Z.y),n.lineTo(r,Z.y),n.stroke()}for(let Q=Math.floor(c)-14;Q<c+15;Q++){const Z=h(Q,0,p+.5),pe=h(Q,0,p+26),Be=n.createLinearGradient(0,pe.y,0,Z.y);Be.addColorStop(0,"rgba(180,150,255,.1)"),Be.addColorStop(1,"rgba(180,150,255,.75)"),n.strokeStyle=Be,n.beginPath(),n.moveTo(Z.x,Z.y),n.lineTo(pe.x,pe.y),n.stroke()}if(n.fillStyle="rgba(190,160,255,.5)",n.fillRect(0,E-1,r,2),y=null,P){for(let I=0;I<26;I++){const $=((I*3.7+30-B*9)%30+30)%30+1,ue=I*53%21-10,re=1.4+I*31%9*.5,Ce={x:r/2+ue*m/$,y:E+(f-re)*m/$};n.strokeStyle=`rgba(246,236,216,${Math.min(.8,3/$)})`,n.lineWidth=Math.max(1,5/$),n.beginPath(),n.moveTo(Ce.x,Ce.y),n.lineTo(Ce.x+(Ce.x-r/2)*.06,Ce.y+(Ce.y-E)*.06),n.stroke()}const Q=Qi("planet"+(e.next||1)),Z=Math.min(r*.5,s*.26),pe=r/2-c*30,Be=E-Z*.12+Math.sin(B*1.2)*5;n.fillStyle="rgba(12,9,34,.4)",n.beginPath(),n.ellipse(r/2,E+26,Z*.42,Z*.07,0,0,7),n.fill(),zr(Q)&&n.drawImage(Q,pe-Z/2,Be-Z/2,Z,Z)}else{for(let Q=0;Q<hn.length-1;Q++)for(let Z=0;Z<16;Z++){const pe=Z/16,Be=h(hn[Q][0]+(hn[Q+1][0]-hn[Q][0])*pe,0,hn[Q][1]+(hn[Q+1][1]-hn[Q][1])*pe);Be.rz<.6||(n.fillStyle=Q<e.at?`rgba(242,185,74,${Math.min(.95,3/Be.rz)})`:`rgba(246,236,216,${Math.min(.7,2.2/Be.rz)})`,n.beginPath(),n.ellipse(Be.x,Be.y,Math.max(1.2,Be.s*.035),Math.max(.7,Be.s*.014),0,0,7),n.fill())}for(let Q=Bt.length-1;Q>=0;Q--){const Z=Bt[Q],[pe,Be]=hn[Q+1],I=Math.sin(B*1.3+Q*1.7)*.05,$=h(pe,.62+I,Be),ue=h(pe,0,Be);if($.rz<.9)continue;const re=1.12*$.s,Ce=e.cleared.includes(Z.id),De=e.next===Z.id,O=Math.min(1,($.rz-.9)/.6);n.globalAlpha=O,n.fillStyle="rgba(12,9,34,.45)",n.beginPath(),n.ellipse(ue.x,ue.y,re*.4,re*.1,0,0,7),n.fill(),De&&L>=1&&(n.strokeStyle=`rgba(255,244,214,${.55+Math.sin(B*5)*.35})`,n.lineWidth=3,n.beginPath(),n.arc($.x,$.y,re*.56+Math.sin(B*5)*4,0,7),n.stroke(),y={x:$.x,y:$.y,r:re/2});const z=Ce||De?Qi("planet"+Z.id):t9("planet"+Z.id);if(z&&(z instanceof HTMLCanvasElement||zr(z))&&n.drawImage(z,$.x-re/2,$.y-re/2,re,re),$.rz<11&&D($.x,$.y+re*.62,Ce||De?Z.name:"？？？",Math.min(1.1,$.s/80),!(Ce||De)),Ce){n.save(),n.translate($.x+re*.22,$.y-re*.28),n.rotate(-.25);const se=Math.max(10,re*.16);n.font=`700 ${se}px "LXGW WenKai TC", serif`,n.strokeStyle="#e58fb0",n.fillStyle="#e58fb0",n.lineWidth=2,n.strokeRect(-se*1.3,-se*.75,se*2.6,se*1.5),n.textAlign="center",n.textBaseline="middle",n.fillText("歸還",0,1),n.restore()}n.globalAlpha=1}}const ae=Qi("ship");if(zr(ae)){const Q=!P&&L>0&&L<1,Z=P?{x:r/2+Math.sin(B*.9)*10,y:E+(s-E)*.3+Math.sin(B*2.1)*4,s:m/2.1}:h(N+(Q?0:.5),.3+Math.sin(B*2.4)*.03,V-(Q?0:.25)),pe=.62*Z.s,Be=pe*ae.naturalHeight/ae.naturalWidth;n.fillStyle="rgba(12,9,34,.4)",n.beginPath(),n.ellipse(Z.x,Z.y+Be*.75,pe*.36,pe*.07,0,0,7),n.fill(),n.save(),n.translate(Z.x,Z.y),n.rotate(Q?(k[0]-S[0])*.1*Math.sin(L*Math.PI):Math.sin(B*1.1)*.04),n.drawImage(ae,-pe/2,-Be/2,pe,Be),n.restore()}window.__mapNext=y,requestAnimationFrame(T)};requestAnimationFrame(T)}const Ir={key:["🗝️","小鑰匙"],matches:["🔥","火柴"],oil:["🛢️","燈油"],crank:["⚙️","小齒輪"],hairs:["✨","閃亮的細毛"],paws:["🐾","沒有重量的腳印"]},n9="315",i9=[["beam",0,0,100,14],["moon",32,15,36.5,28.5],["wardrobe",1.5,28,33,42.5],["toybox",37.5,57,19,13],["lamp:atticA",41.5,45.5,12.5,12],["bed",61,42.5,38,29],["toHall",50,70,47,23.5]],Bx=[47.6,52.3],ln=[5,57,38];async function r9(i,e){return await Si(i,e),new Promise(t=>{const n={room:"hall",inv:[],lit:{},mat:!1,drawer:!1,cabinet:!1,jar:!1,oiled:!1,wound:!1,fox:!1,chair:!1,flour:!1,shadow:!1,portrait:0,over:!1};window.__ghost=n;const r=wn.t;i.className="screen ghost"+(location.search.includes("hots")?" debug-hots":""),i.innerHTML=`<div class="game-hud"><span class="count"></span></div>
      <div class="gs-stage"></div><div class="gs-nav"></div>
      <p class="gs-cap paper"></p>
      <div class="gs-bar"><div class="gs-inv"></div><button class="gs-hint paper">${wn.hintBtn}</button></div>
      <div class="gs-lock hidden"></div>`;const s=i.querySelector(".gs-stage"),o=i.querySelector(".gs-nav"),a=i.querySelector(".gs-cap"),x=i.querySelector(".gs-inv"),d=i.querySelector(".count"),l=i.querySelector(".gs-lock"),c=S=>n.inv.includes(S),u=S=>{c(S)||(n.inv.push(S),he.blip(1e3),setTimeout(()=>g(S),30))};let f=!1;const m=()=>Object.values(n.lit).filter(Boolean).length,E=S=>{a.textContent=S,a.classList.remove("pulse"),a.offsetWidth,a.classList.add("pulse")},p={hall:[["toAttic",27,17,45,57],["toParlour",0,24,17,52],["toKitchen",87,24.5,13,51],["portrait",17.5,22.5,17.5,20],["clock",67,18,20,27],["lamp:hall",72.5,46.5,14.5,12.5],["mat",19,74.5,62,11]],parlour:[["pwindow",41.5,12.5,39,35],["painting",10.5,16.5,26,22.5],["ember",1.5,52,38,23],["lamp:parlour",4.5,38,13,12],["drawer",40,55,28,20],["box",48,45.5,17,10],["chair",69,46,31,31]],kitchen:[["window",34.5,15,34,34],["cabinet",2,20,33,57.5],["shelf",73.5,16.5,20.5,10],["pans",70,31,27.5,13],["basket",54.5,65,36,12.5],["jar",63.5,45.5,15,11.5],["lamp:kitchen",79,43.5,13,13.5],["flour",16.5,79,56.5,14]],attic:i9},h={hall:["hall",79.7,52.5],parlour:["parlour",10.8,45.3],kitchen:["kitchen",85.3,51.6],atticA:["attic",Bx[0],Bx[1]],atticB:["attic",ln[0]+ln[2]*.4,ln[1]+ln[2]*.75*.58]};let y=[50,50];const A=()=>{const S=n.room,k=S==="attic"?!!(n.lit.atticA||n.lit.atticB):!!n.lit[S],N=Object.keys(h).filter(G=>n.lit[G]&&h[G][0]===S).map(G=>`<i class="gs-glow" style="left:${h[G][1]}%;top:${h[G][2]}%"></i>`).join(""),V=S==="parlour"?`<i class="gs-ember" style="left:20.9%;top:68%;--k:${m()}"></i>${n.wound?'<i class="gs-notes" style="left:57%;top:43%">♪ ♫</i>':""}`:S==="kitchen"?`<i class="gs-pane" style="left:41.7%;top:23.7%;width:19.2%;height:19%"><i class="gs-shadow ${f?"pass":""}"></i></i>`:S==="attic"&&n.fox?`<img class="gs-fox ${n.lit.atticB?"lit":""}" src="${je("piaopiao")}" alt="" style="left:${ln[0]}%;top:${ln[1]}%;width:${ln[2]}%">`:"",H=[...p[S],...S==="attic"&&n.fox?[["lamp:atticB",ln[0],ln[1],ln[2],ln[2]*.75]]:[]];s.innerHTML=`<div class="gs-room ${k?"lit":""} ${S==="attic"&&!n.wound?"rattle":""}"><img class="gs-bg" src="${je("room-"+S)}" alt="">${V}${N}
        ${H.map(([G,ae,Q,Z,pe])=>`<button class="gs-hot" data-h="${G}" style="left:${ae}%;top:${Q}%;width:${Z}%;height:${pe}%"></button>`).join("")}</div>`,o.innerHTML=n.room==="hall"?'<button data-go="parlour">◀ 客廳</button><button data-go="attic">▲ 閣樓</button><button data-go="kitchen">廚房 ▶</button>':'<button data-go="hall">回玄關</button>',x.innerHTML=n.inv.map(G=>`<span class="gs-item" data-i="${G}" title="${Ir[G][1]}">${Ir[G][0]}</span>`).join("")||'<span class="gs-empty">（口袋空空的）</span>',d.textContent=`${wn.rooms[n.room]}　${wn.count} ${m()} / 5`},g=S=>{const k=s.querySelector(".gs-room");if(!k)return;const N=document.createElement("i");N.className="gs-pop",N.textContent=Ir[S][0],N.style.left=y[0]+"%",N.style.top=y[1]+"%",k.appendChild(N),setTimeout(()=>N.remove(),1100)},F=S=>{if(S==="attic"&&!n.lit.hall)return he.wrong(),E(r.stairsDark);n.room=S,he.creak(),A(),E(`${wn.rooms[S]}。`),S==="attic"&&!n.wound&&setTimeout(()=>!n.over&&n.room==="attic"&&he.knock(),700),S==="kitchen"&&m()>0&&!n.shadow&&(n.shadow=!0,f=!0,A(),f=!1,setTimeout(()=>{!n.over&&n.room==="kitchen"&&E(r.windowShadow)},900))},_=S=>{if(n.lit[S])return E(r.lampOn);if(S==="parlour"&&!n.oiled)if(c("oil")){if(n.oiled=!0,n.inv=n.inv.filter(N=>N!=="oil"),he.blip(500),A(),!c("matches"))return E(r.lampOiled)}else return E(c("matches")?r.lampDry:r.lampCold);if(!c("matches"))return E(S==="parlour"?r.lampOiled:r.lampCold);if(n.lit[S]=!0,he.hiss(),he.note(660),he.note(880,.15),A(),m()>=5)return D();E(S==="atticB"?r.lampB:r.lampLit)},D=()=>{n.over=!0,E(wn.end),setTimeout(()=>{n.room="parlour",n.lit.parlour=!0,A(),s.classList.add("warm"),he.chime()},1400),setTimeout(L,5200)},T=async S=>{if(!n.over){if(he.tap(),S.startsWith("lamp:"))return _(S.slice(5));switch(S){case"toParlour":return F("parlour");case"toKitchen":return F("kitchen");case"toAttic":return F("attic");case"toHall":return F("hall");case"mat":return n.mat?E(r.matDone):(n.mat=!0,u("key"),A(),E(r.mat));case"clock":return E(r.clock);case"portrait":{const k=Math.min(n.portrait,r.portrait.length-1);return n.portrait++,A(),E(r.portrait[k])}case"ember":return E(`${r.ember}（火星 ${m()} / 5）`);case"drawer":return n.drawer?E(r.drawerDone):c("key")?(n.drawer=!0,n.inv=n.inv.filter(k=>k!=="key"),u("matches"),A(),E(r.drawerOpen)):(he.wrong(),E(r.drawerLocked));case"box":return n.wound?E(r.boxDone):c("crank")?(n.wound=!0,n.inv=n.inv.filter(k=>k!=="crank"),[659,784,880,784,659,523,587,659].forEach((k,N)=>he.note(k,N*.28)),A(),E(r.boxWind)):E(r.box);case"chair":return n.chair?E(r.chairDone):(n.chair=!0,u("hairs"),A(),E(r.chair));case"window":return E(n.shadow?r.windowShadow:r.window);case"cabinet":return n.cabinet?E(r.cabinetDone):(E(r.cabinet),v());case"jar":return n.jar?E(r.jarDone):(n.jar=!0,u("crank"),A(),E(r.jar));case"flour":return n.flour?E(r.flourDone):(n.flour=!0,u("paws"),A(),E(r.flour));case"wardrobe":return n.fox?E(r.wardrobeDone):n.wound?(n.fox=!0,he.creak(),A(),await At(wn.fox),E(r.lampB)):(he.knock(),E(r.wardrobe));case"bed":return E(r.bed);case"pwindow":return E(r.pwindow);case"painting":return E(r.painting);case"shelf":return E(r.shelf);case"pans":return E(r.pans);case"basket":return E(r.basket);case"beam":return E(r.beam);case"toybox":return E(r.toybox);case"moon":return E(r.moon)}}},v=()=>{const S=[0,0,0],k=()=>{l.innerHTML=`<div class="gs-lock-card paper"><p>${r.cabinet}</p><div class="gs-digits">${S.map((N,V)=>`<button data-d="${V}">${N}</button>`).join("")}</div>
        <div class="gs-lock-row"><button class="big paper" data-ok>開鎖</button><button class="link" data-x>先不開</button></div></div>`};k(),l.classList.remove("hidden"),l.onclick=N=>{const V=N.target.closest("button");if(V)if(V.dataset.d){const H=+V.dataset.d;S[H]=(S[H]+1)%10,he.tap(),k()}else"x"in V.dataset?l.classList.add("hidden"):S.join("")===n9?(l.classList.add("hidden"),n.cabinet=!0,u("oil"),he.chime(),A(),E(r.cabinetOpen)):(he.wrong(),l.querySelector(".gs-lock-card").classList.add("no"),setTimeout(()=>{var H;return(H=l.querySelector(".gs-lock-card"))==null?void 0:H.classList.remove("no")},400),E(r.lockWrong))}},B=()=>{const S=wn.hints,k=n.lit,N=n.mat?n.drawer?k.hall?k.kitchen?k.atticA?n.cabinet?k.parlour?n.jar?n.wound?n.fox?"lampB":"fox":"box":"crank":"parlour":"oil":"atticA":"kitchen":"hall":"matches":"key";E(`呱呱：「${S[N]}」`)};s.addEventListener("click",S=>{const k=S.target.closest(".gs-hot");k&&(y=[parseFloat(k.style.left)+parseFloat(k.style.width)/2,parseFloat(k.style.top)+parseFloat(k.style.height)/2],T(k.dataset.h))}),o.addEventListener("click",S=>{const k=S.target.closest("button");k&&!n.over&&(he.tap(),F(k.dataset.go))}),x.addEventListener("click",S=>{const k=S.target.closest(".gs-item");k&&E(`${Ir[k.dataset.i][0]} ${Ir[k.dataset.i][1]}`)}),i.querySelector(".gs-hint").addEventListener("click",()=>{he.tap(),n.over||B()});const P=window.setInterval(()=>{!n.over&&Math.random()<.5&&(Math.random()<.5?he.creak:he.knock)()},17e3);A(),E(wn.start);const L=()=>{n.done||(n.done=!0,n.over=!0,clearInterval(P),t())};ci(i,L)})}const s9=An("#app"),He=Et("div","screen"),a0=Et("div");a0.id="layer";s9.append(He,a0);document.title=_l;try{for(const[i,e]of[["Stardust Latin","display-latin"],["Stardust TC","display-tc"]]){const t=new FontFace(i,`url(./fonts/${e}.woff2)`,{weight:"100 900",display:"swap"});document.fonts.add(t),t.load().catch(()=>{})}}catch{}const Yr=()=>Bt[tt.planet],Fi=(i,e=!1)=>`<img class="scene-bg s${i.id} ${e?"grey":"bloom"}" src="${je("scene"+i.id)}" alt=""><div class="scene-fade"></div>`;function Yl(){He.classList.remove("enter"),He.offsetWidth,He.classList.add("enter")}const o9=[[12.5,61.5,14],[21,55,13],[34,52,12],[47,50,11],[59.5,47.2,10],[69.5,44,9]];function x0(){var t;He.className="screen title";const[i,e]=_l.split("：");He.innerHTML=`
    <div class="title-sky"><img class="title-bg" src="${je("title")}" alt="">
      ${o9.map(([n,r,s],o)=>`<img class="title-planet" style="left:${n}%;top:${r}%;width:${s}%;animation-delay:${-o*.7}s" src="${je("planet"+(o+1))}" alt="">`).join("")}
      <img class="title-ship2" src="${je("ship")}" alt=""></div>
    <h1 class="logo">${[...i].map((n,r)=>`<span style="--i:${r}">${n}</span>`).join("")}</h1>
    <div class="ribbon">${e}</div>
    <div class="title-foot"><p class="note">請打開聲音。接下來手機會詢問「動作與方向」，請按「允許」。</p>
    <button class="big paper" id="launch">${tt.started?"繼續任務":"啟動星塵號"}</button>
    ${tt.started?'<button class="restart" id="restart">從頭開始</button>':""}</div>`,He.style.setProperty("--c","#8f7fd0"),(t=document.getElementById("restart"))==null||t.addEventListener("click",async()=>{await Rl("確定要從頭開始嗎？<br>目前的進度會全部消失。",["取消","確定重來"])===1&&(nn(null),yl(),x0())}),An("#launch").addEventListener("click",async()=>{var r;cE(),AE();const n=gE();try{(r=navigator.wakeLock)==null||r.request("screen")}catch{}he.whoosh(),await n,tt.started||(He.className="screen space",He.style.setProperty("--c","#8f7fd0"),He.innerHTML=`<div class="stars"></div>${Ul()}`,await At(Qm),await yi($t.liftoff),zt({started:!0})),Oa()})}let _x=null,Wo=-1;function ns(){nn("map"),He.className="screen map",Yl();const i=Yr(),e=Wo>=0&&tt.cleared.length>Wo?tt.cleared.length-1:-1,t=Bt.map((s,o)=>`<span class="ess ${tt.cleared.includes(s.id)?"on":""} ${o===e?"new":""}" style="--c:${s.color}"><i class="gem"></i></span>`).join("");Wo=tt.cleared.length;const n=Math.min(tt.planet,Bt.length),r=_x??n;_x=n,He.innerHTML=`
    <div class="hud"><div class="essences">${t}</div><button class="icon" id="ev" aria-label="證物夾">${yE()}</button><button class="icon" id="mute" aria-label="聲音">${ME(!xi)}</button></div>
    <div class="map-msg paper">${i?`呱呱：「下一站，${i.name}。點一下發光的星球。」`:"任務完成。"}</div>`,$l(He,{mode:"map",cleared:tt.cleared,at:n,from:r,next:(i==null?void 0:i.id)??null,onPick:()=>{he.whoosh(),zt({phase:"fly"}),a9()}}),e>=0&&he.chime(),An("#ev").addEventListener("click",mE),An("#mute").addEventListener("click",()=>{lE(!xi),ns()})}function a9(){nn("map");const i=Yr();He.className="screen space",Yl(),He.innerHTML=`
    <div class="flight fly3d" style="--c:${i.color}">
      <h2>航向 ${i.name}</h2>
      <p class="hint paper">${/\{\{HINT/.test(i.hint)?"跟著領航員呱呱走，他知道路。":bl(i.hint)}</p>
      <button class="big paper" id="scan">掃描降落信標</button>
      <button class="link" id="back">回星圖</button>
    </div>`,$l(He,{mode:"fly",cleared:tt.cleared,at:Math.min(tt.planet,Bt.length),next:i.id}),Or($t.flyin[i.id-1]),An("#back").addEventListener("click",ns),An("#scan").addEventListener("click",async()=>{he.tap(),await EE(i,Kl)&&(he.land(),zt({phase:"arrive"}),await yi($t.flyin[i.id-1]),jl())})}function x9(i){return new Promise(e=>{He.className="screen space",He.innerHTML=`<div class="stars"></div><div class="flight" style="--c:${i.color}">
      <h2>${i.gameTitle}</h2><p class="hint">${i.gameBrief}</p>
      <p class="note">（小遊戲製作中）</p><button class="big paper" id="win">完成</button></div>`,An("#win").addEventListener("click",()=>{he.chime(),e()})})}async function jl(){const i=Yr();if(!i)return l0();if(nn("planets",i.id>=5?.7:1),He.className="screen space grey",He.style.setProperty("--c",i.color),He.innerHTML=Fi(i,tt.phase!=="after"),tt.phase==="arrive"&&(await hE(i),await At(i.arrive),zt({phase:"game"})),i.id===6)return l9(i);if(tt.phase==="game"&&(nn(i.id<=3?"action":i.id===4?"dungeon":"night",i.id===5?.7:1),await(i.id===1?YE(He,i):i.id===2?RE(He,i):i.id===3?IE(He,i):i.id===4?QE(He,i):i.id===5?r9(He,i):x9(i)),zt({phase:"after"})),tt.phase==="after"){nn("planets",i.id>=5?.7:1),He.className="screen space",He.style.setProperty("--c",i.color),He.innerHTML=Fi(i),await At(i.after),await Pl(i.question,i.clues);const e=i0[i.id];e&&e.at>0&&(await Na(i),await At(i.cleared.slice(0,e.at))),e&&(await At(e.before),nn("action",.8),await Xl(He,i),nn("planets",i.id>=5?.7:1),He.className="screen space",He.style.setProperty("--c",i.color),He.innerHTML=Fi(i),await At(e.win)),(!e||e.at===0)&&await Na(i),await At(i.cleared.slice(e?e.at:0)),zt({cleared:[...tt.cleared,i.id],planet:tt.planet+1,phase:"fly"})}ns()}async function l9(i){if(tt.phase!=="done"){if(tt.phase==="game"){He.className="screen space",He.innerHTML=Fi(i),nn("boss1",.7);const n=ko.findIndex(r=>r.who==="boss");Or($t.betrayal),await At(ko.slice(0,n)),await yi($t.betrayal),await At(ko.slice(n)),await NE(He,i),zt({phase:"after"}),He.className="screen space",He.innerHTML=Fi(i)}nn("planets",.6),await At(eE);const t=await Rl(Uo.prompt,[Uo.yes,Uo.no]);await At(t===0?tE:nE),await yi($t.body),await At(iE),await Na(i),zt({cleared:[...new Set([...tt.cleared,i.id])],phase:"done"})}He.className="screen space",He.innerHTML=Fi(i),nn("party",.8),Or($t.furballs),Or($t.zap),Or($t.grin),await At(kt.intro),await _E(He)||(He.className="screen space",He.innerHTML=Fi(i),await At(rE.slice(kt.intro.length,-kt.guaguaFinal.length)),await kl()),zt({planet:Bt.length,phase:"done",finished:!0}),l0()}function l0(){nn("party",.8),He.className="screen space gift",He.style.setProperty("--c","#8f7fd0"),He.innerHTML=`<div class="stars"></div><div class="gift-row">${Bt.map((i,e)=>`<img class="gift-star" src="${je("furball"+(e+1))}" alt="" style="animation-delay:${e*.25}s">`).join("")}</div>
    <p class="hint paper">${sE}</p>${Ul()}`,he.chime()}function Oa(){if(tt.finished)return l0();if(tt.phase==="fly")return ns();jl()}async function Kl(){const i=await Promise.all(Bt.map(async(n,r)=>`<div class="gm-row"><img src="${await jr.toDataURL(`STARDUST:${n.code}`,{margin:1,width:220})}" alt=""><div><b>${n.id}. ${n.name}</b> — ${ai[n.pirate].name}<br>代碼 <code>${n.short}</code><br>
      <button data-jump="${r}">跳到這裡</button></div></div>`)),e=Et("div","overlay sheet gm",`<h2>GM 面板</h2>
    <p>目前：第 ${tt.planet+1} 站，階段 ${tt.phase}</p>
    <button id="gm-reset">全部重來</button> <button id="gm-skip">跳過目前這一步</button> <button id="gm-party">跳到慶生派對</button> <button id="gm-close">關閉</button>
    ${i.join("")}`);a0.appendChild(e);const t=()=>e.remove();e.querySelector("#gm-close").addEventListener("click",t),e.querySelector("#gm-reset").addEventListener("click",()=>{yl(),t(),x0()}),e.querySelector("#gm-party").addEventListener("click",()=>{zt({started:!0,planet:Bt.length-1,phase:"done",finished:!1,cleared:Bt.map(n=>n.id)}),t(),Oa()}),e.querySelector("#gm-skip").addEventListener("click",()=>{const n=["fly","arrive","game","after"],r=n.indexOf(tt.phase);r>=0&&r<3?zt({phase:n[r+1]}):Yr()&&zt({cleared:[...new Set([...tt.cleared,Yr().id])],planet:tt.planet+1,phase:"fly"}),t(),Oa()}),e.querySelectorAll("[data-jump]").forEach(n=>n.addEventListener("click",()=>{const r=Number(n.dataset.jump);zt({started:!0,planet:r,phase:"fly",finished:!1,cleared:Bt.slice(0,r).map(s=>s.id)}),t(),ns()}))}xE();const Dx=Number(new URLSearchParams(location.search).get("duel"));if(new URLSearchParams(location.search).has("scan"))UE(He);else if(i0[Dx]){const i=()=>{Xl(He,Bt[Dx-1]).then(i)};i()}else x0();new URLSearchParams(location.search).has("gm")&&Kl();const Zl=document.createElement("style");Zl.textContent=`.stars{background-image:${Array.from({length:60},()=>`radial-gradient(${(Math.random()*1.6+.6).toFixed(1)}px ${(Math.random()*1.6+.6).toFixed(1)}px at ${(Math.random()*100).toFixed(1)}% ${(Math.random()*100).toFixed(1)}%, rgba(255,255,255,${(Math.random()*.6+.3).toFixed(2)}) 50%, transparent 51%)`).join(",")}}`;document.head.appendChild(Zl);
