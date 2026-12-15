(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Cc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Ac(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var yr={},vc=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then},tx={},Nt={};let fa;const Bc=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];Nt.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17};Nt.getSymbolTotalCodewords=function(e){return Bc[e]};Nt.getBCHDigit=function(i){let e=0;for(;i!==0;)e++,i>>>=1;return e};Nt.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');fa=e};Nt.isKanjiModeEnabled=function(){return typeof fa<"u"};Nt.toSJIS=function(e){return fa(e)};var vs={};(function(i){i.L={bit:1},i.M={bit:0},i.Q={bit:3},i.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return i.L;case"m":case"medium":return i.M;case"q":case"quartile":return i.Q;case"h":case"high":return i.H;default:throw new Error("Unknown EC Level: "+t)}}i.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4},i.from=function(n,r){if(i.isValid(n))return n;try{return e(n)}catch{return r}}})(vs);function nx(){this.buffer=[],this.length=0}nx.prototype={get:function(i){const e=Math.floor(i/8);return(this.buffer[e]>>>7-i%8&1)===1},put:function(i,e){for(let t=0;t<e;t++)this.putBit((i>>>e-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(i){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),i&&(this.buffer[e]|=128>>>this.length%8),this.length++}};var _c=nx;function Mr(i){if(!i||i<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=i,this.data=new Uint8Array(i*i),this.reservedBit=new Uint8Array(i*i)}Mr.prototype.set=function(i,e,t,n){const r=i*this.size+e;this.data[r]=t,n&&(this.reservedBit[r]=!0)};Mr.prototype.get=function(i,e){return this.data[i*this.size+e]};Mr.prototype.xor=function(i,e,t){this.data[i*this.size+e]^=t};Mr.prototype.isReserved=function(i,e){return this.reservedBit[i*this.size+e]};var Dc=Mr,ix={};(function(i){const e=Nt.getSymbolSize;i.getRowColCoords=function(n){if(n===1)return[];const r=Math.floor(n/7)+2,s=e(n),o=s===145?26:Math.ceil((s-13)/(2*r-2))*2,a=[s-7];for(let x=1;x<r-1;x++)a[x]=a[x-1]-o;return a.push(6),a.reverse()},i.getPositions=function(n){const r=[],s=i.getRowColCoords(n),o=s.length;for(let a=0;a<o;a++)for(let x=0;x<o;x++)a===0&&x===0||a===0&&x===o-1||a===o-1&&x===0||r.push([s[a],s[x]]);return r}})(ix);var rx={};const Fc=Nt.getSymbolSize,Wa=7;rx.getPositions=function(e){const t=Fc(e);return[[0,0],[t-Wa,0],[0,t-Wa]]};var sx={};(function(i){i.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};i.isValid=function(r){return r!=null&&r!==""&&!isNaN(r)&&r>=0&&r<=7},i.from=function(r){return i.isValid(r)?parseInt(r,10):void 0},i.getPenaltyN1=function(r){const s=r.size;let o=0,a=0,x=0,d=null,c=null;for(let l=0;l<s;l++){a=x=0,d=c=null;for(let u=0;u<s;u++){let f=r.get(l,u);f===d?a++:(a>=5&&(o+=e.N1+(a-5)),d=f,a=1),f=r.get(u,l),f===c?x++:(x>=5&&(o+=e.N1+(x-5)),c=f,x=1)}a>=5&&(o+=e.N1+(a-5)),x>=5&&(o+=e.N1+(x-5))}return o},i.getPenaltyN2=function(r){const s=r.size;let o=0;for(let a=0;a<s-1;a++)for(let x=0;x<s-1;x++){const d=r.get(a,x)+r.get(a,x+1)+r.get(a+1,x)+r.get(a+1,x+1);(d===4||d===0)&&o++}return o*e.N2},i.getPenaltyN3=function(r){const s=r.size;let o=0,a=0,x=0;for(let d=0;d<s;d++){a=x=0;for(let c=0;c<s;c++)a=a<<1&2047|r.get(d,c),c>=10&&(a===1488||a===93)&&o++,x=x<<1&2047|r.get(c,d),c>=10&&(x===1488||x===93)&&o++}return o*e.N3},i.getPenaltyN4=function(r){let s=0;const o=r.data.length;for(let x=0;x<o;x++)s+=r.data[x];return Math.abs(Math.ceil(s*100/o/5)-10)*e.N4};function t(n,r,s){switch(n){case i.Patterns.PATTERN000:return(r+s)%2===0;case i.Patterns.PATTERN001:return r%2===0;case i.Patterns.PATTERN010:return s%3===0;case i.Patterns.PATTERN011:return(r+s)%3===0;case i.Patterns.PATTERN100:return(Math.floor(r/2)+Math.floor(s/3))%2===0;case i.Patterns.PATTERN101:return r*s%2+r*s%3===0;case i.Patterns.PATTERN110:return(r*s%2+r*s%3)%2===0;case i.Patterns.PATTERN111:return(r*s%3+(r+s)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}i.applyMask=function(r,s){const o=s.size;for(let a=0;a<o;a++)for(let x=0;x<o;x++)s.isReserved(x,a)||s.xor(x,a,t(r,x,a))},i.getBestMask=function(r,s){const o=Object.keys(i.Patterns).length;let a=0,x=1/0;for(let d=0;d<o;d++){s(d),i.applyMask(d,r);const c=i.getPenaltyN1(r)+i.getPenaltyN2(r)+i.getPenaltyN3(r)+i.getPenaltyN4(r);i.applyMask(d,r),c<x&&(x=c,a=d)}return a}})(sx);var Bs={};const zn=vs,Ir=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Ur=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];Bs.getBlocksCount=function(e,t){switch(t){case zn.L:return Ir[(e-1)*4+0];case zn.M:return Ir[(e-1)*4+1];case zn.Q:return Ir[(e-1)*4+2];case zn.H:return Ir[(e-1)*4+3];default:return}};Bs.getTotalCodewordsCount=function(e,t){switch(t){case zn.L:return Ur[(e-1)*4+0];case zn.M:return Ur[(e-1)*4+1];case zn.Q:return Ur[(e-1)*4+2];case zn.H:return Ur[(e-1)*4+3];default:return}};var ox={},_s={};const Ar=new Uint8Array(512),ms=new Uint8Array(256);(function(){let e=1;for(let t=0;t<255;t++)Ar[t]=e,ms[e]=t,e<<=1,e&256&&(e^=285);for(let t=255;t<512;t++)Ar[t]=Ar[t-255]})();_s.log=function(e){if(e<1)throw new Error("log("+e+")");return ms[e]};_s.exp=function(e){return Ar[e]};_s.mul=function(e,t){return e===0||t===0?0:Ar[ms[e]+ms[t]]};(function(i){const e=_s;i.mul=function(n,r){const s=new Uint8Array(n.length+r.length-1);for(let o=0;o<n.length;o++)for(let a=0;a<r.length;a++)s[o+a]^=e.mul(n[o],r[a]);return s},i.mod=function(n,r){let s=new Uint8Array(n);for(;s.length-r.length>=0;){const o=s[0];for(let x=0;x<r.length;x++)s[x]^=e.mul(r[x],o);let a=0;for(;a<s.length&&s[a]===0;)a++;s=s.slice(a)}return s},i.generateECPolynomial=function(n){let r=new Uint8Array([1]);for(let s=0;s<n;s++)r=i.mul(r,new Uint8Array([1,e.exp(s)]));return r}})(ox);const ax=ox;function pa(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}pa.prototype.initialize=function(e){this.degree=e,this.genPoly=ax.generateECPolynomial(this.degree)};pa.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");const t=new Uint8Array(e.length+this.degree);t.set(e);const n=ax.mod(t,this.genPoly),r=this.degree-n.length;if(r>0){const s=new Uint8Array(this.degree);return s.set(n,r),s}return n};var yc=pa,xx={},$n={},Ea={};Ea.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40};var cn={};const cx="[0-9]+",Mc="[A-Z $%*+\\-./:]+";let Br="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";Br=Br.replace(/u/g,"\\u");const Sc="(?:(?![A-Z0-9 $%*+\\-./:]|"+Br+`)(?:.|[\r
]))+`;cn.KANJI=new RegExp(Br,"g");cn.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");cn.BYTE=new RegExp(Sc,"g");cn.NUMERIC=new RegExp(cx,"g");cn.ALPHANUMERIC=new RegExp(Mc,"g");const wc=new RegExp("^"+Br+"$"),bc=new RegExp("^"+cx+"$"),Tc=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");cn.testKanji=function(e){return wc.test(e)};cn.testNumeric=function(e){return bc.test(e)};cn.testAlphanumeric=function(e){return Tc.test(e)};(function(i){const e=Ea,t=cn;i.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},i.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},i.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},i.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},i.MIXED={bit:-1},i.getCharCountIndicator=function(s,o){if(!s.ccBits)throw new Error("Invalid mode: "+s);if(!e.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?s.ccBits[0]:o<27?s.ccBits[1]:s.ccBits[2]},i.getBestModeForData=function(s){return t.testNumeric(s)?i.NUMERIC:t.testAlphanumeric(s)?i.ALPHANUMERIC:t.testKanji(s)?i.KANJI:i.BYTE},i.toString=function(s){if(s&&s.id)return s.id;throw new Error("Invalid mode")},i.isValid=function(s){return s&&s.bit&&s.ccBits};function n(r){if(typeof r!="string")throw new Error("Param is not a string");switch(r.toLowerCase()){case"numeric":return i.NUMERIC;case"alphanumeric":return i.ALPHANUMERIC;case"kanji":return i.KANJI;case"byte":return i.BYTE;default:throw new Error("Unknown mode: "+r)}}i.from=function(s,o){if(i.isValid(s))return s;try{return n(s)}catch{return o}}})($n);(function(i){const e=Nt,t=Bs,n=vs,r=$n,s=Ea,o=7973,a=e.getBCHDigit(o);function x(u,f,E){for(let m=1;m<=40;m++)if(f<=i.getCapacity(m,E,u))return m}function d(u,f){return r.getCharCountIndicator(u,f)+4}function c(u,f){let E=0;return u.forEach(function(m){const p=d(m.mode,f);E+=p+m.getBitsLength()}),E}function l(u,f){for(let E=1;E<=40;E++)if(c(u,E)<=i.getCapacity(E,f,r.MIXED))return E}i.from=function(f,E){return s.isValid(f)?parseInt(f,10):E},i.getCapacity=function(f,E,m){if(!s.isValid(f))throw new Error("Invalid QR Code version");typeof m>"u"&&(m=r.BYTE);const p=e.getSymbolTotalCodewords(f),h=t.getTotalCodewordsCount(f,E),F=(p-h)*8;if(m===r.MIXED)return F;const C=F-d(m,f);switch(m){case r.NUMERIC:return Math.floor(C/10*3);case r.ALPHANUMERIC:return Math.floor(C/11*2);case r.KANJI:return Math.floor(C/13);case r.BYTE:default:return Math.floor(C/8)}},i.getBestVersionForData=function(f,E){let m;const p=n.from(E,n.M);if(Array.isArray(f)){if(f.length>1)return l(f,p);if(f.length===0)return 1;m=f[0]}else m=f;return x(m.mode,m.getLength(),p)},i.getEncodedBits=function(f){if(!s.isValid(f)||f<7)throw new Error("Invalid QR Code version");let E=f<<12;for(;e.getBCHDigit(E)-a>=0;)E^=o<<e.getBCHDigit(E)-a;return f<<12|E}})(xx);var lx={};const Co=Nt,dx=1335,Pc=21522,Xa=Co.getBCHDigit(dx);lx.getEncodedBits=function(e,t){const n=e.bit<<3|t;let r=n<<10;for(;Co.getBCHDigit(r)-Xa>=0;)r^=dx<<Co.getBCHDigit(r)-Xa;return(n<<10|r)^Pc};var ux={};const Rc=$n;function Vi(i){this.mode=Rc.NUMERIC,this.data=i.toString()}Vi.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)};Vi.prototype.getLength=function(){return this.data.length};Vi.prototype.getBitsLength=function(){return Vi.getBitsLength(this.data.length)};Vi.prototype.write=function(e){let t,n,r;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),r=parseInt(n,10),e.put(r,10);const s=this.data.length-t;s>0&&(n=this.data.substr(t),r=parseInt(n,10),e.put(r,s*3+1))};var Lc=Vi;const kc=$n,bs=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function Gi(i){this.mode=kc.ALPHANUMERIC,this.data=i}Gi.getBitsLength=function(e){return 11*Math.floor(e/2)+6*(e%2)};Gi.prototype.getLength=function(){return this.data.length};Gi.prototype.getBitsLength=function(){return Gi.getBitsLength(this.data.length)};Gi.prototype.write=function(e){let t;for(t=0;t+2<=this.data.length;t+=2){let n=bs.indexOf(this.data[t])*45;n+=bs.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(bs.indexOf(this.data[t]),6)};var Ic=Gi;const Uc=$n;function Wi(i){this.mode=Uc.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}Wi.getBitsLength=function(e){return e*8};Wi.prototype.getLength=function(){return this.data.length};Wi.prototype.getBitsLength=function(){return Wi.getBitsLength(this.data.length)};Wi.prototype.write=function(i){for(let e=0,t=this.data.length;e<t;e++)i.put(this.data[e],8)};var Nc=Wi;const Oc=$n,zc=Nt;function Xi(i){this.mode=Oc.KANJI,this.data=i}Xi.getBitsLength=function(e){return e*13};Xi.prototype.getLength=function(){return this.data.length};Xi.prototype.getBitsLength=function(){return Xi.getBitsLength(this.data.length)};Xi.prototype.write=function(i){let e;for(e=0;e<this.data.length;e++){let t=zc.toSJIS(this.data[e]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),i.put(t,13)}};var Hc=Xi,hx={exports:{}};(function(i){var e={single_source_shortest_paths:function(t,n,r){var s={},o={};o[n]=0;var a=e.PriorityQueue.make();a.push(n,0);for(var x,d,c,l,u,f,E,m,p;!a.empty();){x=a.pop(),d=x.value,l=x.cost,u=t[d]||{};for(c in u)u.hasOwnProperty(c)&&(f=u[c],E=l+f,m=o[c],p=typeof o[c]>"u",(p||m>E)&&(o[c]=E,a.push(c,E),s[c]=d))}if(typeof r<"u"&&typeof o[r]>"u"){var h=["Could not find a path from ",n," to ",r,"."].join("");throw new Error(h)}return s},extract_shortest_path_from_predecessor_list:function(t,n){for(var r=[],s=n;s;)r.push(s),t[s],s=t[s];return r.reverse(),r},find_path:function(t,n,r){var s=e.single_source_shortest_paths(t,n,r);return e.extract_shortest_path_from_predecessor_list(s,r)},PriorityQueue:{make:function(t){var n=e.PriorityQueue,r={},s;t=t||{};for(s in n)n.hasOwnProperty(s)&&(r[s]=n[s]);return r.queue=[],r.sorter=t.sorter||n.default_sorter,r},default_sorter:function(t,n){return t.cost-n.cost},push:function(t,n){var r={value:t,cost:n};this.queue.push(r),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};i.exports=e})(hx);var Vc=hx.exports;(function(i){const e=$n,t=Lc,n=Ic,r=Nc,s=Hc,o=cn,a=Nt,x=Vc;function d(h){return unescape(encodeURIComponent(h)).length}function c(h,F,C){const g=[];let y;for(;(y=h.exec(C))!==null;)g.push({data:y[0],index:y.index,mode:F,length:y[0].length});return g}function l(h){const F=c(o.NUMERIC,e.NUMERIC,h),C=c(o.ALPHANUMERIC,e.ALPHANUMERIC,h);let g,y;return a.isKanjiModeEnabled()?(g=c(o.BYTE,e.BYTE,h),y=c(o.KANJI,e.KANJI,h)):(g=c(o.BYTE_KANJI,e.BYTE,h),y=[]),F.concat(C,g,y).sort(function(_,T){return _.index-T.index}).map(function(_){return{data:_.data,mode:_.mode,length:_.length}})}function u(h,F){switch(F){case e.NUMERIC:return t.getBitsLength(h);case e.ALPHANUMERIC:return n.getBitsLength(h);case e.KANJI:return s.getBitsLength(h);case e.BYTE:return r.getBitsLength(h)}}function f(h){return h.reduce(function(F,C){const g=F.length-1>=0?F[F.length-1]:null;return g&&g.mode===C.mode?(F[F.length-1].data+=C.data,F):(F.push(C),F)},[])}function E(h){const F=[];for(let C=0;C<h.length;C++){const g=h[C];switch(g.mode){case e.NUMERIC:F.push([g,{data:g.data,mode:e.ALPHANUMERIC,length:g.length},{data:g.data,mode:e.BYTE,length:g.length}]);break;case e.ALPHANUMERIC:F.push([g,{data:g.data,mode:e.BYTE,length:g.length}]);break;case e.KANJI:F.push([g,{data:g.data,mode:e.BYTE,length:d(g.data)}]);break;case e.BYTE:F.push([{data:g.data,mode:e.BYTE,length:d(g.data)}])}}return F}function m(h,F){const C={},g={start:{}};let y=["start"];for(let D=0;D<h.length;D++){const _=h[D],T=[];for(let B=0;B<_.length;B++){const v=_[B],S=""+D+B;T.push(S),C[S]={node:v,lastCount:0},g[S]={};for(let k=0;k<y.length;k++){const P=y[k];C[P]&&C[P].node.mode===v.mode?(g[P][S]=u(C[P].lastCount+v.length,v.mode)-u(C[P].lastCount,v.mode),C[P].lastCount+=v.length):(C[P]&&(C[P].lastCount=v.length),g[P][S]=u(v.length,v.mode)+4+e.getCharCountIndicator(v.mode,F))}}y=T}for(let D=0;D<y.length;D++)g[y[D]].end=0;return{map:g,table:C}}function p(h,F){let C;const g=e.getBestModeForData(h);if(C=e.from(F,g),C!==e.BYTE&&C.bit<g.bit)throw new Error('"'+h+'" cannot be encoded with mode '+e.toString(C)+`.
 Suggested mode is: `+e.toString(g));switch(C===e.KANJI&&!a.isKanjiModeEnabled()&&(C=e.BYTE),C){case e.NUMERIC:return new t(h);case e.ALPHANUMERIC:return new n(h);case e.KANJI:return new s(h);case e.BYTE:return new r(h)}}i.fromArray=function(F){return F.reduce(function(C,g){return typeof g=="string"?C.push(p(g,null)):g.data&&C.push(p(g.data,g.mode)),C},[])},i.fromString=function(F,C){const g=l(F,a.isKanjiModeEnabled()),y=E(g),D=m(y,C),_=x.find_path(D.map,"start","end"),T=[];for(let B=1;B<_.length-1;B++)T.push(D.table[_[B]].node);return i.fromArray(f(T))},i.rawSplit=function(F){return i.fromArray(l(F,a.isKanjiModeEnabled()))}})(ux);const Ds=Nt,Ts=vs,Gc=_c,Wc=Dc,Xc=ix,qc=rx,Ao=sx,vo=Bs,$c=yc,gs=xx,Yc=lx,Kc=$n,Ps=ux;function jc(i,e){const t=i.size,n=qc.getPositions(e);for(let r=0;r<n.length;r++){const s=n[r][0],o=n[r][1];for(let a=-1;a<=7;a++)if(!(s+a<=-1||t<=s+a))for(let x=-1;x<=7;x++)o+x<=-1||t<=o+x||(a>=0&&a<=6&&(x===0||x===6)||x>=0&&x<=6&&(a===0||a===6)||a>=2&&a<=4&&x>=2&&x<=4?i.set(s+a,o+x,!0,!0):i.set(s+a,o+x,!1,!0))}}function Zc(i){const e=i.size;for(let t=8;t<e-8;t++){const n=t%2===0;i.set(t,6,n,!0),i.set(6,t,n,!0)}}function Jc(i,e){const t=Xc.getPositions(e);for(let n=0;n<t.length;n++){const r=t[n][0],s=t[n][1];for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++)o===-2||o===2||a===-2||a===2||o===0&&a===0?i.set(r+o,s+a,!0,!0):i.set(r+o,s+a,!1,!0)}}function Qc(i,e){const t=i.size,n=gs.getEncodedBits(e);let r,s,o;for(let a=0;a<18;a++)r=Math.floor(a/3),s=a%3+t-8-3,o=(n>>a&1)===1,i.set(r,s,o,!0),i.set(s,r,o,!0)}function Rs(i,e,t){const n=i.size,r=Yc.getEncodedBits(e,t);let s,o;for(s=0;s<15;s++)o=(r>>s&1)===1,s<6?i.set(s,8,o,!0):s<8?i.set(s+1,8,o,!0):i.set(n-15+s,8,o,!0),s<8?i.set(8,n-s-1,o,!0):s<9?i.set(8,15-s-1+1,o,!0):i.set(8,15-s-1,o,!0);i.set(n-8,8,1,!0)}function el(i,e){const t=i.size;let n=-1,r=t-1,s=7,o=0;for(let a=t-1;a>0;a-=2)for(a===6&&a--;;){for(let x=0;x<2;x++)if(!i.isReserved(r,a-x)){let d=!1;o<e.length&&(d=(e[o]>>>s&1)===1),i.set(r,a-x,d),s--,s===-1&&(o++,s=7)}if(r+=n,r<0||t<=r){r-=n,n=-n;break}}}function tl(i,e,t){const n=new Gc;t.forEach(function(x){n.put(x.mode.bit,4),n.put(x.getLength(),Kc.getCharCountIndicator(x.mode,i)),x.write(n)});const r=Ds.getSymbolTotalCodewords(i),s=vo.getTotalCodewordsCount(i,e),o=(r-s)*8;for(n.getLengthInBits()+4<=o&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);const a=(o-n.getLengthInBits())/8;for(let x=0;x<a;x++)n.put(x%2?17:236,8);return nl(n,i,e)}function nl(i,e,t){const n=Ds.getSymbolTotalCodewords(e),r=vo.getTotalCodewordsCount(e,t),s=n-r,o=vo.getBlocksCount(e,t),a=n%o,x=o-a,d=Math.floor(n/o),c=Math.floor(s/o),l=c+1,u=d-c,f=new $c(u);let E=0;const m=new Array(o),p=new Array(o);let h=0;const F=new Uint8Array(i.buffer);for(let _=0;_<o;_++){const T=_<x?c:l;m[_]=F.slice(E,E+T),p[_]=f.encode(m[_]),E+=T,h=Math.max(h,T)}const C=new Uint8Array(n);let g=0,y,D;for(y=0;y<h;y++)for(D=0;D<o;D++)y<m[D].length&&(C[g++]=m[D][y]);for(y=0;y<u;y++)for(D=0;D<o;D++)C[g++]=p[D][y];return C}function il(i,e,t,n){let r;if(Array.isArray(i))r=Ps.fromArray(i);else if(typeof i=="string"){let d=e;if(!d){const c=Ps.rawSplit(i);d=gs.getBestVersionForData(c,t)}r=Ps.fromString(i,d||40)}else throw new Error("Invalid data");const s=gs.getBestVersionForData(r,t);if(!s)throw new Error("The amount of data is too big to be stored in a QR Code");if(!e)e=s;else if(e<s)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+s+`.
`);const o=tl(e,t,r),a=Ds.getSymbolSize(e),x=new Wc(a);return jc(x,e),Zc(x),Jc(x,e),Rs(x,t,0),e>=7&&Qc(x,e),el(x,o),isNaN(n)&&(n=Ao.getBestMask(x,Rs.bind(null,x,t))),Ao.applyMask(n,x),Rs(x,t,n),{modules:x,version:e,errorCorrectionLevel:t,maskPattern:n,segments:r}}tx.create=function(e,t){if(typeof e>"u"||e==="")throw new Error("No input text");let n=Ts.M,r,s;return typeof t<"u"&&(n=Ts.from(t.errorCorrectionLevel,Ts.M),r=gs.from(t.version),s=Ao.from(t.maskPattern),t.toSJISFunc&&Ds.setToSJISFunction(t.toSJISFunc)),il(e,r,n,s)};var fx={},ma={};(function(i){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let n=t.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+t);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(s){return[s,s]}))),n.length===6&&n.push("F","F");const r=parseInt(n.join(""),16);return{r:r>>24&255,g:r>>16&255,b:r>>8&255,a:r&255,hex:"#"+n.slice(0,6).join("")}}i.getOptions=function(n){n||(n={}),n.color||(n.color={});const r=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,s=n.width&&n.width>=21?n.width:void 0,o=n.scale||4;return{width:s,scale:s?4:o,margin:r,color:{dark:e(n.color.dark||"#000000ff"),light:e(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}},i.getScale=function(n,r){return r.width&&r.width>=n+r.margin*2?r.width/(n+r.margin*2):r.scale},i.getImageWidth=function(n,r){const s=i.getScale(n,r);return Math.floor((n+r.margin*2)*s)},i.qrToImageData=function(n,r,s){const o=r.modules.size,a=r.modules.data,x=i.getScale(o,s),d=Math.floor((o+s.margin*2)*x),c=s.margin*x,l=[s.color.light,s.color.dark];for(let u=0;u<d;u++)for(let f=0;f<d;f++){let E=(u*d+f)*4,m=s.color.light;if(u>=c&&f>=c&&u<d-c&&f<d-c){const p=Math.floor((u-c)/x),h=Math.floor((f-c)/x);m=l[a[p*o+h]?1:0]}n[E++]=m.r,n[E++]=m.g,n[E++]=m.b,n[E]=m.a}}})(ma);(function(i){const e=ma;function t(r,s,o){r.clearRect(0,0,s.width,s.height),s.style||(s.style={}),s.height=o,s.width=o,s.style.height=o+"px",s.style.width=o+"px"}function n(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}i.render=function(s,o,a){let x=a,d=o;typeof x>"u"&&(!o||!o.getContext)&&(x=o,o=void 0),o||(d=n()),x=e.getOptions(x);const c=e.getImageWidth(s.modules.size,x),l=d.getContext("2d"),u=l.createImageData(c,c);return e.qrToImageData(u.data,s,x),t(l,d,c),l.putImageData(u,0,0),d},i.renderToDataURL=function(s,o,a){let x=a;typeof x>"u"&&(!o||!o.getContext)&&(x=o,o=void 0),x||(x={});const d=i.render(s,o,x),c=x.type||"image/png",l=x.rendererOpts||{};return d.toDataURL(c,l.quality)}})(fx);var px={};const rl=ma;function qa(i,e){const t=i.a/255,n=e+'="'+i.hex+'"';return t<1?n+" "+e+'-opacity="'+t.toFixed(2).slice(1)+'"':n}function Ls(i,e,t){let n=i+e;return typeof t<"u"&&(n+=" "+t),n}function sl(i,e,t){let n="",r=0,s=!1,o=0;for(let a=0;a<i.length;a++){const x=Math.floor(a%e),d=Math.floor(a/e);!x&&!s&&(s=!0),i[a]?(o++,a>0&&x>0&&i[a-1]||(n+=s?Ls("M",x+t,.5+d+t):Ls("m",r,0),r=0,s=!1),x+1<e&&i[a+1]||(n+=Ls("h",o),o=0)):r++}return n}px.render=function(e,t,n){const r=rl.getOptions(t),s=e.modules.size,o=e.modules.data,a=s+r.margin*2,x=r.color.light.a?"<path "+qa(r.color.light,"fill")+' d="M0 0h'+a+"v"+a+'H0z"/>':"",d="<path "+qa(r.color.dark,"stroke")+' d="'+sl(o,s,r.margin)+'"/>',c='viewBox="0 0 '+a+" "+a+'"',u='<svg xmlns="http://www.w3.org/2000/svg" '+(r.width?'width="'+r.width+'" height="'+r.width+'" ':"")+c+' shape-rendering="crispEdges">'+x+d+`</svg>
`;return typeof n=="function"&&n(null,u),u};const ol=vc,Bo=tx,Ex=fx,al=px;function ga(i,e,t,n,r){const s=[].slice.call(arguments,1),o=s.length,a=typeof s[o-1]=="function";if(!a&&!ol())throw new Error("Callback required as last argument");if(a){if(o<2)throw new Error("Too few arguments provided");o===2?(r=t,t=e,e=n=void 0):o===3&&(e.getContext&&typeof r>"u"?(r=n,n=void 0):(r=n,n=t,t=e,e=void 0))}else{if(o<1)throw new Error("Too few arguments provided");return o===1?(t=e,e=n=void 0):o===2&&!e.getContext&&(n=t,t=e,e=void 0),new Promise(function(x,d){try{const c=Bo.create(t,n);x(i(c,e,n))}catch(c){d(c)}})}try{const x=Bo.create(t,n);r(null,i(x,e,n))}catch(x){r(x)}}yr.create=Bo.create;yr.toCanvas=ga.bind(null,Ex.render);yr.toDataURL=ga.bind(null,Ex.renderToDataURL);yr.toString=ga.bind(null,function(i,e,t){return al.render(i,t)});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ca="170",xl=0,$a=1,cl=2,mx=1,ll=2,An=3,Xn=0,Tt=1,vn=2,Hn=0,Ni=1,Ya=2,Ka=3,ja=4,dl=5,ri=100,ul=101,hl=102,fl=103,pl=104,El=200,ml=201,gl=202,Cl=203,_o=204,Do=205,Al=206,vl=207,Bl=208,_l=209,Dl=210,Fl=211,yl=212,Ml=213,Sl=214,Fo=0,yo=1,Mo=2,qi=3,So=4,wo=5,bo=6,To=7,gx=0,wl=1,bl=2,Vn=0,Tl=1,Pl=2,Rl=3,Ll=4,kl=5,Il=6,Ul=7,Cx=300,$i=301,Yi=302,Po=303,Ro=304,Fs=306,ai=1e3,xi=1001,Lo=1002,Jt=1003,Nl=1004,Nr=1005,on=1006,ks=1007,ci=1008,yn=1009,Ax=1010,vx=1011,_r=1012,Aa=1013,di=1014,_n=1015,Sr=1016,va=1017,Ba=1018,Ki=1020,Bx=35902,_x=1021,Dx=1022,Zt=1023,Fx=1024,yx=1025,Oi=1026,ji=1027,Mx=1028,_a=1029,Sx=1030,Da=1031,Fa=1033,cs=33776,ls=33777,ds=33778,us=33779,ko=35840,Io=35841,Uo=35842,No=35843,Oo=36196,zo=37492,Ho=37496,Vo=37808,Go=37809,Wo=37810,Xo=37811,qo=37812,$o=37813,Yo=37814,Ko=37815,jo=37816,Zo=37817,Jo=37818,Qo=37819,ea=37820,ta=37821,hs=36492,na=36494,ia=36495,wx=36283,ra=36284,sa=36285,oa=36286,Ol=3200,zl=3201,Hl=0,Vl=1,On="",yt="srgb",Qi="srgb-linear",ys="linear",tt="srgb",pi=7680,Za=519,Gl=512,Wl=513,Xl=514,bx=515,ql=516,$l=517,Yl=518,Kl=519,aa=35044,Ja="300 es",Dn=2e3,Cs=2001;class er{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Is=Math.PI/180,xa=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function jl(i,e){return(i%e+e)%e}function Us(i,e,t){return(1-t)*i+t*e}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Xe{constructor(e=0,t=0){Xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,r,s,o,a,x,d){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,x,d)}set(e,t,n,r,s,o,a,x,d){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=x,c[6]=n,c[7]=o,c[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],x=n[6],d=n[1],c=n[4],l=n[7],u=n[2],f=n[5],E=n[8],m=r[0],p=r[3],h=r[6],F=r[1],C=r[4],g=r[7],y=r[2],D=r[5],_=r[8];return s[0]=o*m+a*F+x*y,s[3]=o*p+a*C+x*D,s[6]=o*h+a*g+x*_,s[1]=d*m+c*F+l*y,s[4]=d*p+c*C+l*D,s[7]=d*h+c*g+l*_,s[2]=u*m+f*F+E*y,s[5]=u*p+f*C+E*D,s[8]=u*h+f*g+E*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],d=e[7],c=e[8];return t*o*c-t*a*d-n*s*c+n*a*x+r*s*d-r*o*x}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],d=e[7],c=e[8],l=c*o-a*d,u=a*x-c*s,f=d*s-o*x,E=t*l+n*u+r*f;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/E;return e[0]=l*m,e[1]=(r*d-c*n)*m,e[2]=(a*n-r*o)*m,e[3]=u*m,e[4]=(c*t-r*x)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(n*x-d*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const x=Math.cos(s),d=Math.sin(s);return this.set(n*x,n*d,-n*(x*o+d*a)+o+e,-r*d,r*x,-r*(-d*o+x*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ns.makeScale(e,t)),this}rotate(e){return this.premultiply(Ns.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ns.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ns=new Ve;function Tx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zl(){const i=Dr("canvas");return i.style.display="block",i}const Qa={};function mr(i){i in Qa||(Qa[i]=!0,console.warn(i))}function Jl(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Ql(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ed(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ye={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?ys:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const e0=[.64,.33,.3,.6,.15,.06],t0=[.2126,.7152,.0722],n0=[.3127,.329],i0=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[Qi]:{primaries:e0,whitePoint:n0,transfer:ys,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:t0,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e0,whitePoint:n0,transfer:tt,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:t0,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});let Ei;class td{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=Dr("canvas")),Ei.width=e.width,Ei.height=e.height;const n=Ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nd=0;class Px{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Os(r[o].image)):s.push(Os(r[o]))}else s=Os(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Os(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?td.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let id=0;class _t extends er{constructor(e=_t.DEFAULT_IMAGE,t=_t.DEFAULT_MAPPING,n=xi,r=xi,s=on,o=ci,a=Zt,x=yn,d=_t.DEFAULT_ANISOTROPY,c=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Gn(),this.name="",this.source=new Px(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=x,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_t.DEFAULT_IMAGE=null;_t.DEFAULT_MAPPING=Cx;_t.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,r=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const x=e.elements,d=x[0],c=x[4],l=x[8],u=x[1],f=x[5],E=x[9],m=x[2],p=x[6],h=x[10];if(Math.abs(c-u)<.01&&Math.abs(l-m)<.01&&Math.abs(E-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(l+m)<.1&&Math.abs(E+p)<.1&&Math.abs(d+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(d+1)/2,g=(f+1)/2,y=(h+1)/2,D=(c+u)/4,_=(l+m)/4,T=(E+p)/4;return C>g&&C>y?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=D/n,s=_/n):g>y?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=D/r,s=T/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=_/s,r=T/s),this.set(n,r,s,t),this}let F=Math.sqrt((p-E)*(p-E)+(l-m)*(l-m)+(u-c)*(u-c));return Math.abs(F)<.001&&(F=1),this.x=(p-E)/F,this.y=(l-m)/F,this.z=(u-c)/F,this.w=Math.acos((d+f+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rd extends er{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new _t(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Px(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends rd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Rx extends _t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends _t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let x=n[r+0],d=n[r+1],c=n[r+2],l=n[r+3];const u=s[o+0],f=s[o+1],E=s[o+2],m=s[o+3];if(a===0){e[t+0]=x,e[t+1]=d,e[t+2]=c,e[t+3]=l;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=E,e[t+3]=m;return}if(l!==m||x!==u||d!==f||c!==E){let p=1-a;const h=x*u+d*f+c*E+l*m,F=h>=0?1:-1,C=1-h*h;if(C>Number.EPSILON){const y=Math.sqrt(C),D=Math.atan2(y,h*F);p=Math.sin(p*D)/y,a=Math.sin(a*D)/y}const g=a*F;if(x=x*p+u*g,d=d*p+f*g,c=c*p+E*g,l=l*p+m*g,p===1-a){const y=1/Math.sqrt(x*x+d*d+c*c+l*l);x*=y,d*=y,c*=y,l*=y}}e[t]=x,e[t+1]=d,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],x=n[r+1],d=n[r+2],c=n[r+3],l=s[o],u=s[o+1],f=s[o+2],E=s[o+3];return e[t]=a*E+c*l+x*f-d*u,e[t+1]=x*E+c*u+d*l-a*f,e[t+2]=d*E+c*f+a*u-x*l,e[t+3]=c*E-a*l-x*u-d*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,x=Math.sin,d=a(n/2),c=a(r/2),l=a(s/2),u=x(n/2),f=x(r/2),E=x(s/2);switch(o){case"XYZ":this._x=u*c*l+d*f*E,this._y=d*f*l-u*c*E,this._z=d*c*E+u*f*l,this._w=d*c*l-u*f*E;break;case"YXZ":this._x=u*c*l+d*f*E,this._y=d*f*l-u*c*E,this._z=d*c*E-u*f*l,this._w=d*c*l+u*f*E;break;case"ZXY":this._x=u*c*l-d*f*E,this._y=d*f*l+u*c*E,this._z=d*c*E+u*f*l,this._w=d*c*l-u*f*E;break;case"ZYX":this._x=u*c*l-d*f*E,this._y=d*f*l+u*c*E,this._z=d*c*E-u*f*l,this._w=d*c*l+u*f*E;break;case"YZX":this._x=u*c*l+d*f*E,this._y=d*f*l+u*c*E,this._z=d*c*E-u*f*l,this._w=d*c*l-u*f*E;break;case"XZY":this._x=u*c*l-d*f*E,this._y=d*f*l-u*c*E,this._z=d*c*E+u*f*l,this._w=d*c*l+u*f*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],x=t[9],d=t[2],c=t[6],l=t[10],u=n+a+l;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-x)*f,this._y=(s-d)*f,this._z=(o-r)*f}else if(n>a&&n>l){const f=2*Math.sqrt(1+n-a-l);this._w=(c-x)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+d)/f}else if(a>l){const f=2*Math.sqrt(1+a-n-l);this._w=(s-d)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(x+c)/f}else{const f=2*Math.sqrt(1+l-n-a);this._w=(o-r)/f,this._x=(s+d)/f,this._y=(x+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,x=t._y,d=t._z,c=t._w;return this._x=n*c+o*a+r*d-s*x,this._y=r*c+o*x+s*a-n*d,this._z=s*c+o*d+n*x-r*a,this._w=o*c-n*a-r*x-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const x=1-a*a;if(x<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const d=Math.sqrt(x),c=Math.atan2(d,a),l=Math.sin((1-t)*c)/d,u=Math.sin(t*c)/d;return this._w=o*l+this._w*u,this._x=n*l+this._x*u,this._y=r*l+this._y*u,this._z=s*l+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,n=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(s0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(s0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,x=e.w,d=2*(o*r-a*n),c=2*(a*t-s*r),l=2*(s*n-o*t);return this.x=t+x*d+o*l-a*c,this.y=n+x*c+a*d-s*l,this.z=r+x*l+s*c-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,x=t.z;return this.x=r*x-s*a,this.y=s*o-n*x,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zs.copy(this).projectOnVector(e),this.sub(zs)}reflect(e){return this.sub(zs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zs=new K,s0=new wr;class br{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$t):$t.fromBufferAttribute(s,o),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),zr.subVectors(this.max,ar),mi.subVectors(e.a,ar),gi.subVectors(e.b,ar),Ci.subVectors(e.c,ar),Tn.subVectors(gi,mi),Pn.subVectors(Ci,gi),Kn.subVectors(mi,Ci);let t=[0,-Tn.z,Tn.y,0,-Pn.z,Pn.y,0,-Kn.z,Kn.y,Tn.z,0,-Tn.x,Pn.z,0,-Pn.x,Kn.z,0,-Kn.x,-Tn.y,Tn.x,0,-Pn.y,Pn.x,0,-Kn.y,Kn.x,0];return!Hs(t,mi,gi,Ci,zr)||(t=[1,0,0,0,1,0,0,0,1],!Hs(t,mi,gi,Ci,zr))?!1:(Hr.crossVectors(Tn,Pn),t=[Hr.x,Hr.y,Hr.z],Hs(t,mi,gi,Ci,zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const un=[new K,new K,new K,new K,new K,new K,new K,new K],$t=new K,Or=new br,mi=new K,gi=new K,Ci=new K,Tn=new K,Pn=new K,Kn=new K,ar=new K,zr=new K,Hr=new K,jn=new K;function Hs(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){jn.fromArray(i,s);const a=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),x=e.dot(jn),d=t.dot(jn),c=n.dot(jn);if(Math.max(-Math.max(x,d,c),Math.min(x,d,c))>a)return!1}return!0}const od=new br,xr=new K,Vs=new K;class ya{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):od.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);const t=xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(xr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Vs)),this.expandByPoint(xr.copy(e.center).sub(Vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hn=new K,Gs=new K,Vr=new K,Rn=new K,Ws=new K,Gr=new K,Xs=new K;class Lx{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Gs.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Rn.copy(this.origin).sub(Gs);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Vr),a=Rn.dot(this.direction),x=-Rn.dot(Vr),d=Rn.lengthSq(),c=Math.abs(1-o*o);let l,u,f,E;if(c>0)if(l=o*x-a,u=o*a-x,E=s*c,l>=0)if(u>=-E)if(u<=E){const m=1/c;l*=m,u*=m,f=l*(l+o*u+2*a)+u*(o*l+u+2*x)+d}else u=s,l=Math.max(0,-(o*u+a)),f=-l*l+u*(u+2*x)+d;else u=-s,l=Math.max(0,-(o*u+a)),f=-l*l+u*(u+2*x)+d;else u<=-E?(l=Math.max(0,-(-o*s+a)),u=l>0?-s:Math.min(Math.max(-s,-x),s),f=-l*l+u*(u+2*x)+d):u<=E?(l=0,u=Math.min(Math.max(-s,-x),s),f=u*(u+2*x)+d):(l=Math.max(0,-(o*s+a)),u=l>0?s:Math.min(Math.max(-s,-x),s),f=-l*l+u*(u+2*x)+d);else u=o>0?-s:s,l=Math.max(0,-(o*u+a)),f=-l*l+u*(u+2*x)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(Gs).addScaledVector(Vr,u),f}intersectSphere(e,t){hn.subVectors(e.center,this.origin);const n=hn.dot(this.direction),r=hn.dot(hn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,x=n+o;return x<0?null:a<0?this.at(x,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,x;const d=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,u=this.origin;return d>=0?(n=(e.min.x-u.x)*d,r=(e.max.x-u.x)*d):(n=(e.max.x-u.x)*d,r=(e.min.x-u.x)*d),c>=0?(s=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(s=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),l>=0?(a=(e.min.z-u.z)*l,x=(e.max.z-u.z)*l):(a=(e.max.z-u.z)*l,x=(e.min.z-u.z)*l),n>x||a>r)||((a>n||n!==n)&&(n=a),(x<r||r!==r)&&(r=x),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,r,s){Ws.subVectors(t,e),Gr.subVectors(n,e),Xs.crossVectors(Ws,Gr);let o=this.direction.dot(Xs),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rn.subVectors(this.origin,e);const x=a*this.direction.dot(Gr.crossVectors(Rn,Gr));if(x<0)return null;const d=a*this.direction.dot(Ws.cross(Rn));if(d<0||x+d>o)return null;const c=-a*Rn.dot(Xs);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,n,r,s,o,a,x,d,c,l,u,f,E,m,p){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,x,d,c,l,u,f,E,m,p)}set(e,t,n,r,s,o,a,x,d,c,l,u,f,E,m,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=x,h[2]=d,h[6]=c,h[10]=l,h[14]=u,h[3]=f,h[7]=E,h[11]=m,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ai.setFromMatrixColumn(e,0).length(),s=1/Ai.setFromMatrixColumn(e,1).length(),o=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),x=Math.cos(r),d=Math.sin(r),c=Math.cos(s),l=Math.sin(s);if(e.order==="XYZ"){const u=o*c,f=o*l,E=a*c,m=a*l;t[0]=x*c,t[4]=-x*l,t[8]=d,t[1]=f+E*d,t[5]=u-m*d,t[9]=-a*x,t[2]=m-u*d,t[6]=E+f*d,t[10]=o*x}else if(e.order==="YXZ"){const u=x*c,f=x*l,E=d*c,m=d*l;t[0]=u+m*a,t[4]=E*a-f,t[8]=o*d,t[1]=o*l,t[5]=o*c,t[9]=-a,t[2]=f*a-E,t[6]=m+u*a,t[10]=o*x}else if(e.order==="ZXY"){const u=x*c,f=x*l,E=d*c,m=d*l;t[0]=u-m*a,t[4]=-o*l,t[8]=E+f*a,t[1]=f+E*a,t[5]=o*c,t[9]=m-u*a,t[2]=-o*d,t[6]=a,t[10]=o*x}else if(e.order==="ZYX"){const u=o*c,f=o*l,E=a*c,m=a*l;t[0]=x*c,t[4]=E*d-f,t[8]=u*d+m,t[1]=x*l,t[5]=m*d+u,t[9]=f*d-E,t[2]=-d,t[6]=a*x,t[10]=o*x}else if(e.order==="YZX"){const u=o*x,f=o*d,E=a*x,m=a*d;t[0]=x*c,t[4]=m-u*l,t[8]=E*l+f,t[1]=l,t[5]=o*c,t[9]=-a*c,t[2]=-d*c,t[6]=f*l+E,t[10]=u-m*l}else if(e.order==="XZY"){const u=o*x,f=o*d,E=a*x,m=a*d;t[0]=x*c,t[4]=-l,t[8]=d*c,t[1]=u*l+m,t[5]=o*c,t[9]=f*l-E,t[2]=E*l-f,t[6]=a*c,t[10]=m*l+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ad,e,xd)}lookAt(e,t,n){const r=this.elements;return Lt.subVectors(e,t),Lt.lengthSq()===0&&(Lt.z=1),Lt.normalize(),Ln.crossVectors(n,Lt),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Lt.x+=1e-4:Lt.z+=1e-4,Lt.normalize(),Ln.crossVectors(n,Lt)),Ln.normalize(),Wr.crossVectors(Lt,Ln),r[0]=Ln.x,r[4]=Wr.x,r[8]=Lt.x,r[1]=Ln.y,r[5]=Wr.y,r[9]=Lt.y,r[2]=Ln.z,r[6]=Wr.z,r[10]=Lt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],x=n[8],d=n[12],c=n[1],l=n[5],u=n[9],f=n[13],E=n[2],m=n[6],p=n[10],h=n[14],F=n[3],C=n[7],g=n[11],y=n[15],D=r[0],_=r[4],T=r[8],B=r[12],v=r[1],S=r[5],k=r[9],P=r[13],R=r[2],N=r[6],z=r[10],H=r[14],I=r[3],te=r[7],Y=r[11],$=r[15];return s[0]=o*D+a*v+x*R+d*I,s[4]=o*_+a*S+x*N+d*te,s[8]=o*T+a*k+x*z+d*Y,s[12]=o*B+a*P+x*H+d*$,s[1]=c*D+l*v+u*R+f*I,s[5]=c*_+l*S+u*N+f*te,s[9]=c*T+l*k+u*z+f*Y,s[13]=c*B+l*P+u*H+f*$,s[2]=E*D+m*v+p*R+h*I,s[6]=E*_+m*S+p*N+h*te,s[10]=E*T+m*k+p*z+h*Y,s[14]=E*B+m*P+p*H+h*$,s[3]=F*D+C*v+g*R+y*I,s[7]=F*_+C*S+g*N+y*te,s[11]=F*T+C*k+g*z+y*Y,s[15]=F*B+C*P+g*H+y*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],x=e[9],d=e[13],c=e[2],l=e[6],u=e[10],f=e[14],E=e[3],m=e[7],p=e[11],h=e[15];return E*(+s*x*l-r*d*l-s*a*u+n*d*u+r*a*f-n*x*f)+m*(+t*x*f-t*d*u+s*o*u-r*o*f+r*d*c-s*x*c)+p*(+t*d*l-t*a*f-s*o*l+n*o*f+s*a*c-n*d*c)+h*(-r*a*c-t*x*l+t*a*u+r*o*l-n*o*u+n*x*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],d=e[7],c=e[8],l=e[9],u=e[10],f=e[11],E=e[12],m=e[13],p=e[14],h=e[15],F=l*p*d-m*u*d+m*x*f-a*p*f-l*x*h+a*u*h,C=E*u*d-c*p*d-E*x*f+o*p*f+c*x*h-o*u*h,g=c*m*d-E*l*d+E*a*f-o*m*f-c*a*h+o*l*h,y=E*l*x-c*m*x-E*a*u+o*m*u+c*a*p-o*l*p,D=t*F+n*C+r*g+s*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/D;return e[0]=F*_,e[1]=(m*u*s-l*p*s-m*r*f+n*p*f+l*r*h-n*u*h)*_,e[2]=(a*p*s-m*x*s+m*r*d-n*p*d-a*r*h+n*x*h)*_,e[3]=(l*x*s-a*u*s-l*r*d+n*u*d+a*r*f-n*x*f)*_,e[4]=C*_,e[5]=(c*p*s-E*u*s+E*r*f-t*p*f-c*r*h+t*u*h)*_,e[6]=(E*x*s-o*p*s-E*r*d+t*p*d+o*r*h-t*x*h)*_,e[7]=(o*u*s-c*x*s+c*r*d-t*u*d-o*r*f+t*x*f)*_,e[8]=g*_,e[9]=(E*l*s-c*m*s-E*n*f+t*m*f+c*n*h-t*l*h)*_,e[10]=(o*m*s-E*a*s+E*n*d-t*m*d-o*n*h+t*a*h)*_,e[11]=(c*a*s-o*l*s-c*n*d+t*l*d+o*n*f-t*a*f)*_,e[12]=y*_,e[13]=(c*m*r-E*l*r+E*n*u-t*m*u-c*n*p+t*l*p)*_,e[14]=(E*a*r-o*m*r-E*n*x+t*m*x+o*n*p-t*a*p)*_,e[15]=(o*l*r-c*a*r+c*n*x-t*l*x-o*n*u+t*a*u)*_,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,x=e.z,d=s*o,c=s*a;return this.set(d*o+n,d*a-r*x,d*x+r*a,0,d*a+r*x,c*a+n,c*x-r*o,0,d*x-r*a,c*x+r*o,s*x*x+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,x=t._w,d=s+s,c=o+o,l=a+a,u=s*d,f=s*c,E=s*l,m=o*c,p=o*l,h=a*l,F=x*d,C=x*c,g=x*l,y=n.x,D=n.y,_=n.z;return r[0]=(1-(m+h))*y,r[1]=(f+g)*y,r[2]=(E-C)*y,r[3]=0,r[4]=(f-g)*D,r[5]=(1-(u+h))*D,r[6]=(p+F)*D,r[7]=0,r[8]=(E+C)*_,r[9]=(p-F)*_,r[10]=(1-(u+m))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ai.set(r[0],r[1],r[2]).length();const o=Ai.set(r[4],r[5],r[6]).length(),a=Ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yt.copy(this);const d=1/s,c=1/o,l=1/a;return Yt.elements[0]*=d,Yt.elements[1]*=d,Yt.elements[2]*=d,Yt.elements[4]*=c,Yt.elements[5]*=c,Yt.elements[6]*=c,Yt.elements[8]*=l,Yt.elements[9]*=l,Yt.elements[10]*=l,t.setFromRotationMatrix(Yt),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Dn){const x=this.elements,d=2*s/(t-e),c=2*s/(n-r),l=(t+e)/(t-e),u=(n+r)/(n-r);let f,E;if(a===Dn)f=-(o+s)/(o-s),E=-2*o*s/(o-s);else if(a===Cs)f=-o/(o-s),E=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return x[0]=d,x[4]=0,x[8]=l,x[12]=0,x[1]=0,x[5]=c,x[9]=u,x[13]=0,x[2]=0,x[6]=0,x[10]=f,x[14]=E,x[3]=0,x[7]=0,x[11]=-1,x[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Dn){const x=this.elements,d=1/(t-e),c=1/(n-r),l=1/(o-s),u=(t+e)*d,f=(n+r)*c;let E,m;if(a===Dn)E=(o+s)*l,m=-2*l;else if(a===Cs)E=s*l,m=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return x[0]=2*d,x[4]=0,x[8]=0,x[12]=-u,x[1]=0,x[5]=2*c,x[9]=0,x[13]=-f,x[2]=0,x[6]=0,x[10]=m,x[14]=-E,x[3]=0,x[7]=0,x[11]=0,x[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ai=new K,Yt=new lt,ad=new K(0,0,0),xd=new K(1,1,1),Ln=new K,Wr=new K,Lt=new K,o0=new lt,a0=new wr;class Mn{constructor(e=0,t=0,n=0,r=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],x=r[1],d=r[5],c=r[9],l=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(x,d)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-l,f),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(x,s));break;case"ZYX":this._y=Math.asin(-wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(x,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(wt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-c,d),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return o0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return a0.setFromEuler(this),this.setFromQuaternion(a0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cd=0;const x0=new K,vi=new wr,fn=new lt,Xr=new K,cr=new K,ld=new K,dd=new wr,c0=new K(1,0,0),l0=new K(0,1,0),d0=new K(0,0,1),u0={type:"added"},ud={type:"removed"},Bi={type:"childadded",child:null},qs={type:"childremoved",child:null};class Pt extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new K,t=new Mn,n=new wr,r=new K(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ve}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis(c0,e)}rotateY(e){return this.rotateOnAxis(l0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,t){return x0.copy(e).applyQuaternion(this.quaternion),this.position.add(x0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(c0,e)}translateY(e){return this.translateOnAxis(l0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xr.copy(e):Xr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(cr,Xr,this.up):fn.lookAt(Xr,cr,this.up),this.quaternion.setFromRotationMatrix(fn),r&&(fn.extractRotation(r.matrixWorld),vi.setFromRotationMatrix(fn),this.quaternion.premultiply(vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(u0),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ud),qs.child=e,this.dispatchEvent(qs),qs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(u0),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,x){return a[x.uuid]===void 0&&(a[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const x=a.shapes;if(Array.isArray(x))for(let d=0,c=x.length;d<c;d++){const l=x[d];s(e.shapes,l)}else s(e.shapes,x)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let x=0,d=this.material.length;x<d;x++)a.push(s(e.materials,this.material[x]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const x=this.animations[a];r.animations.push(s(e.animations,x))}}if(t){const a=o(e.geometries),x=o(e.materials),d=o(e.textures),c=o(e.images),l=o(e.shapes),u=o(e.skeletons),f=o(e.animations),E=o(e.nodes);a.length>0&&(n.geometries=a),x.length>0&&(n.materials=x),d.length>0&&(n.textures=d),c.length>0&&(n.images=c),l.length>0&&(n.shapes=l),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),E.length>0&&(n.nodes=E)}return n.object=r,n;function o(a){const x=[];for(const d in a){const c=a[d];delete c.metadata,x.push(c)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Pt.DEFAULT_UP=new K(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kt=new K,pn=new K,$s=new K,En=new K,_i=new K,Di=new K,h0=new K,Ys=new K,Ks=new K,js=new K,Zs=new dt,Js=new dt,Qs=new dt;class Wt{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kt.subVectors(r,t),pn.subVectors(n,t),$s.subVectors(e,t);const o=Kt.dot(Kt),a=Kt.dot(pn),x=Kt.dot($s),d=pn.dot(pn),c=pn.dot($s),l=o*d-a*a;if(l===0)return s.set(0,0,0),null;const u=1/l,f=(d*x-a*c)*u,E=(o*c-a*x)*u;return s.set(1-f-E,E,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,r,s,o,a,x){return this.getBarycoord(e,t,n,r,En)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(s,En.x),x.addScaledVector(o,En.y),x.addScaledVector(a,En.z),x)}static getInterpolatedAttribute(e,t,n,r,s,o){return Zs.setScalar(0),Js.setScalar(0),Qs.setScalar(0),Zs.fromBufferAttribute(e,t),Js.fromBufferAttribute(e,n),Qs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Zs,s.x),o.addScaledVector(Js,s.y),o.addScaledVector(Qs,s.z),o}static isFrontFacing(e,t,n,r){return Kt.subVectors(n,t),pn.subVectors(e,t),Kt.cross(pn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Kt.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Wt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Wt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;_i.subVectors(r,n),Di.subVectors(s,n),Ys.subVectors(e,n);const x=_i.dot(Ys),d=Di.dot(Ys);if(x<=0&&d<=0)return t.copy(n);Ks.subVectors(e,r);const c=_i.dot(Ks),l=Di.dot(Ks);if(c>=0&&l<=c)return t.copy(r);const u=x*l-c*d;if(u<=0&&x>=0&&c<=0)return o=x/(x-c),t.copy(n).addScaledVector(_i,o);js.subVectors(e,s);const f=_i.dot(js),E=Di.dot(js);if(E>=0&&f<=E)return t.copy(s);const m=f*d-x*E;if(m<=0&&d>=0&&E<=0)return a=d/(d-E),t.copy(n).addScaledVector(Di,a);const p=c*E-f*l;if(p<=0&&l-c>=0&&f-E>=0)return h0.subVectors(s,r),a=(l-c)/(l-c+(f-E)),t.copy(r).addScaledVector(h0,a);const h=1/(p+m+u);return o=m*h,a=u*h,t.copy(n).addScaledVector(_i,o).addScaledVector(Di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},qr={h:0,s:0,l:0};function eo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ye.workingColorSpace){if(e=jl(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=eo(o,s,e+1/3),this.g=eo(o,s,e),this.b=eo(o,s,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const n=kx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ye.fromWorkingColorSpace(At.copy(this),e),Math.round(wt(At.r*255,0,255))*65536+Math.round(wt(At.g*255,0,255))*256+Math.round(wt(At.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(At.copy(this),t);const n=At.r,r=At.g,s=At.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let x,d;const c=(a+o)/2;if(a===o)x=0,d=0;else{const l=o-a;switch(d=c<=.5?l/(o+a):l/(2-o-a),o){case n:x=(r-s)/l+(r<s?6:0);break;case r:x=(s-n)/l+2;break;case s:x=(n-r)/l+4;break}x/=6}return e.h=x,e.s=d,e.l=c,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=yt){Ye.fromWorkingColorSpace(At.copy(this),e);const t=At.r,n=At.g,r=At.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(qr);const n=Us(kn.h,qr.h,t),r=Us(kn.s,qr.s,t),s=Us(kn.l,qr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new Qe;Qe.NAMES=kx;let hd=0;class Tr extends er{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Gn(),this.name="",this.blending=Ni,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=Do,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==Do&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const x=s[a];delete x.metadata,o.push(x)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ki extends Tr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=gx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ut=new K,$r=new Xe;class Qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=aa,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==aa&&(e.usage=this.usage),e}}class Ix extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ux extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class an extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let fd=0;const zt=new lt,to=new Pt,Fi=new K,kt=new br,lr=new br,pt=new K;class Sn extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tx(e)?Ux:Ix)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,n){return zt.makeTranslation(e,t,n),this.applyMatrix4(zt),this}scale(e,t,n){return zt.makeScale(e,t,n),this.applyMatrix4(zt),this}lookAt(e){return to.lookAt(e),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new an(n,3))}else{for(let n=0,r=t.count;n<r;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];kt.setFromBufferAttribute(s),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ya);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(pt.addVectors(kt.min,lr.min),kt.expandByPoint(pt),pt.addVectors(kt.max,lr.max),kt.expandByPoint(pt)):(kt.expandByPoint(lr.min),kt.expandByPoint(lr.max))}kt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)pt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(pt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],x=this.morphTargetsRelative;for(let d=0,c=a.count;d<c;d++)pt.fromBufferAttribute(a,d),x&&(Fi.fromBufferAttribute(e,d),pt.add(Fi)),r=Math.max(r,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],x=[];for(let T=0;T<n.count;T++)a[T]=new K,x[T]=new K;const d=new K,c=new K,l=new K,u=new Xe,f=new Xe,E=new Xe,m=new K,p=new K;function h(T,B,v){d.fromBufferAttribute(n,T),c.fromBufferAttribute(n,B),l.fromBufferAttribute(n,v),u.fromBufferAttribute(s,T),f.fromBufferAttribute(s,B),E.fromBufferAttribute(s,v),c.sub(d),l.sub(d),f.sub(u),E.sub(u);const S=1/(f.x*E.y-E.x*f.y);isFinite(S)&&(m.copy(c).multiplyScalar(E.y).addScaledVector(l,-f.y).multiplyScalar(S),p.copy(l).multiplyScalar(f.x).addScaledVector(c,-E.x).multiplyScalar(S),a[T].add(m),a[B].add(m),a[v].add(m),x[T].add(p),x[B].add(p),x[v].add(p))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let T=0,B=F.length;T<B;++T){const v=F[T],S=v.start,k=v.count;for(let P=S,R=S+k;P<R;P+=3)h(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const C=new K,g=new K,y=new K,D=new K;function _(T){y.fromBufferAttribute(r,T),D.copy(y);const B=a[T];C.copy(B),C.sub(y.multiplyScalar(y.dot(B))).normalize(),g.crossVectors(D,B);const S=g.dot(x[T])<0?-1:1;o.setXYZW(T,C.x,C.y,C.z,S)}for(let T=0,B=F.length;T<B;++T){const v=F[T],S=v.start,k=v.count;for(let P=S,R=S+k;P<R;P+=3)_(e.getX(P+0)),_(e.getX(P+1)),_(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new K,s=new K,o=new K,a=new K,x=new K,d=new K,c=new K,l=new K;if(e)for(let u=0,f=e.count;u<f;u+=3){const E=e.getX(u+0),m=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,E),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),c.subVectors(o,s),l.subVectors(r,s),c.cross(l),a.fromBufferAttribute(n,E),x.fromBufferAttribute(n,m),d.fromBufferAttribute(n,p),a.add(c),x.add(c),d.add(c),n.setXYZ(E,a.x,a.y,a.z),n.setXYZ(m,x.x,x.y,x.z),n.setXYZ(p,d.x,d.y,d.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,s),l.subVectors(r,s),c.cross(l),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(a,x){const d=a.array,c=a.itemSize,l=a.normalized,u=new d.constructor(x.length*c);let f=0,E=0;for(let m=0,p=x.length;m<p;m++){a.isInterleavedBufferAttribute?f=x[m]*a.data.stride+a.offset:f=x[m]*c;for(let h=0;h<c;h++)u[E++]=d[f++]}return new Qt(u,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,n=this.index.array,r=this.attributes;for(const a in r){const x=r[a],d=e(x,n);t.setAttribute(a,d)}const s=this.morphAttributes;for(const a in s){const x=[],d=s[a];for(let c=0,l=d.length;c<l;c++){const u=d[c],f=e(u,n);x.push(f)}t.morphAttributes[a]=x}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,x=o.length;a<x;a++){const d=o[a];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const d in x)x[d]!==void 0&&(e[d]=x[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const x in n){const d=n[x];e.data.attributes[x]=d.toJSON(e.data)}const r={};let s=!1;for(const x in this.morphAttributes){const d=this.morphAttributes[x],c=[];for(let l=0,u=d.length;l<u;l++){const f=d[l];c.push(f.toJSON(e.data))}c.length>0&&(r[x]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const d in r){const c=r[d];this.setAttribute(d,c.clone(t))}const s=e.morphAttributes;for(const d in s){const c=[],l=s[d];for(let u=0,f=l.length;u<f;u++)c.push(l[u].clone(t));this.morphAttributes[d]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,c=o.length;d<c;d++){const l=o[d];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const f0=new lt,Zn=new Lx,Yr=new ya,p0=new K,Kr=new K,jr=new K,Zr=new K,no=new K,Jr=new K,E0=new K,Qr=new K;class Ut extends Pt{constructor(e=new Sn,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Jr.set(0,0,0);for(let x=0,d=s.length;x<d;x++){const c=a[x],l=s[x];c!==0&&(no.fromBufferAttribute(l,e),o?Jr.addScaledVector(no,c):Jr.addScaledVector(no.sub(t),c))}t.add(Jr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Zn.copy(e.ray).recast(e.near),!(Yr.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Yr,p0)===null||Zn.origin.distanceToSquared(p0)>(e.far-e.near)**2))&&(f0.copy(s).invert(),Zn.copy(e.ray).applyMatrix4(f0),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,x=s.attributes.position,d=s.attributes.uv,c=s.attributes.uv1,l=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let E=0,m=u.length;E<m;E++){const p=u[E],h=o[p.materialIndex],F=Math.max(p.start,f.start),C=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let g=F,y=C;g<y;g+=3){const D=a.getX(g),_=a.getX(g+1),T=a.getX(g+2);r=es(this,h,e,n,d,c,l,D,_,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const E=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let p=E,h=m;p<h;p+=3){const F=a.getX(p),C=a.getX(p+1),g=a.getX(p+2);r=es(this,o,e,n,d,c,l,F,C,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(x!==void 0)if(Array.isArray(o))for(let E=0,m=u.length;E<m;E++){const p=u[E],h=o[p.materialIndex],F=Math.max(p.start,f.start),C=Math.min(x.count,Math.min(p.start+p.count,f.start+f.count));for(let g=F,y=C;g<y;g+=3){const D=g,_=g+1,T=g+2;r=es(this,h,e,n,d,c,l,D,_,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const E=Math.max(0,f.start),m=Math.min(x.count,f.start+f.count);for(let p=E,h=m;p<h;p+=3){const F=p,C=p+1,g=p+2;r=es(this,o,e,n,d,c,l,F,C,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function pd(i,e,t,n,r,s,o,a){let x;if(e.side===Tt?x=n.intersectTriangle(o,s,r,!0,a):x=n.intersectTriangle(r,s,o,e.side===Xn,a),x===null)return null;Qr.copy(a),Qr.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Qr);return d<t.near||d>t.far?null:{distance:d,point:Qr.clone(),object:i}}function es(i,e,t,n,r,s,o,a,x,d){i.getVertexPosition(a,Kr),i.getVertexPosition(x,jr),i.getVertexPosition(d,Zr);const c=pd(i,e,t,n,Kr,jr,Zr,E0);if(c){const l=new K;Wt.getBarycoord(E0,Kr,jr,Zr,l),r&&(c.uv=Wt.getInterpolatedAttribute(r,a,x,d,l,new Xe)),s&&(c.uv1=Wt.getInterpolatedAttribute(s,a,x,d,l,new Xe)),o&&(c.normal=Wt.getInterpolatedAttribute(o,a,x,d,l,new K),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a,b:x,c:d,normal:new K,materialIndex:0};Wt.getNormal(Kr,jr,Zr,u.normal),c.face=u,c.barycoord=l}return c}class Pr extends Sn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const x=[],d=[],c=[],l=[];let u=0,f=0;E("z","y","x",-1,-1,n,t,e,o,s,0),E("z","y","x",1,-1,n,t,-e,o,s,1),E("x","z","y",1,1,e,n,t,r,o,2),E("x","z","y",1,-1,e,n,-t,r,o,3),E("x","y","z",1,-1,e,t,n,r,s,4),E("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(x),this.setAttribute("position",new an(d,3)),this.setAttribute("normal",new an(c,3)),this.setAttribute("uv",new an(l,2));function E(m,p,h,F,C,g,y,D,_,T,B){const v=g/_,S=y/T,k=g/2,P=y/2,R=D/2,N=_+1,z=T+1;let H=0,I=0;const te=new K;for(let Y=0;Y<z;Y++){const $=Y*S-P;for(let de=0;de<N;de++){const Ae=de*v-k;te[m]=Ae*F,te[p]=$*C,te[h]=R,d.push(te.x,te.y,te.z),te[m]=0,te[p]=0,te[h]=D>0?1:-1,c.push(te.x,te.y,te.z),l.push(de/_),l.push(1-Y/T),H+=1}}for(let Y=0;Y<T;Y++)for(let $=0;$<_;$++){const de=u+$+N*Y,Ae=u+$+N*(Y+1),G=u+($+1)+N*(Y+1),re=u+($+1)+N*Y;x.push(de,Ae,re),x.push(Ae,G,re),I+=6}a.addGroup(f,I,B),f+=I,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ft(i){const e={};for(let t=0;t<i.length;t++){const n=Zi(i[t]);for(const r in n)e[r]=n[r]}return e}function Ed(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nx(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const md={clone:Zi,merge:Ft};var gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends Tr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ox extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new K,m0=new Xe,g0=new Xe;class Vt extends Ox{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,m0,g0),t.subVectors(g0,m0)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const x=o.fullWidth,d=o.fullHeight;s+=o.offsetX*r/x,t-=o.offsetY*n/d,r*=o.width/x,n*=o.height/d}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const yi=-90,Mi=1;class Ad extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vt(yi,Mi,e,t);r.layers=this.layers,this.add(r);const s=new Vt(yi,Mi,e,t);s.layers=this.layers,this.add(s);const o=new Vt(yi,Mi,e,t);o.layers=this.layers,this.add(o);const a=new Vt(yi,Mi,e,t);a.layers=this.layers,this.add(a);const x=new Vt(yi,Mi,e,t);x.layers=this.layers,this.add(x);const d=new Vt(yi,Mi,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,x]=t;for(const d of t)this.remove(d);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,x,d,c]=this.children,l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,x),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(l,u,f),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class zx extends _t{constructor(e,t,n,r,s,o,a,x,d,c){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,n,r,s,o,a,x,d,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vd extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new zx(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pr(5,5,5),s=new qn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Hn});s.uniforms.tEquirect.value=t;const o=new Ut(r,s),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=on),new Ad(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const io=new K,Bd=new K,_d=new Ve;class ni{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=io.subVectors(n,t).cross(Bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(io),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_d.getNormalMatrix(e),r=this.coplanarPoint(io).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new ya,ts=new K;class Hx{constructor(e=new ni,t=new ni,n=new ni,r=new ni,s=new ni,o=new ni){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn){const n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],x=r[3],d=r[4],c=r[5],l=r[6],u=r[7],f=r[8],E=r[9],m=r[10],p=r[11],h=r[12],F=r[13],C=r[14],g=r[15];if(n[0].setComponents(x-s,u-d,p-f,g-h).normalize(),n[1].setComponents(x+s,u+d,p+f,g+h).normalize(),n[2].setComponents(x+o,u+c,p+E,g+F).normalize(),n[3].setComponents(x-o,u-c,p-E,g-F).normalize(),n[4].setComponents(x-a,u-l,p-m,g-C).normalize(),t===Dn)n[5].setComponents(x+a,u+l,p+m,g+C).normalize();else if(t===Cs)n[5].setComponents(a,l,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ts.x=r.normal.x>0?e.max.x:e.min.x,ts.y=r.normal.y>0?e.max.y:e.min.y,ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ts)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Vx(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Dd(i){const e=new WeakMap;function t(a,x){const d=a.array,c=a.usage,l=d.byteLength,u=i.createBuffer();i.bindBuffer(x,u),i.bufferData(x,d,c),a.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,x,d){const c=x.array,l=x.updateRanges;if(i.bindBuffer(d,a),l.length===0)i.bufferSubData(d,0,c);else{l.sort((f,E)=>f.start-E.start);let u=0;for(let f=1;f<l.length;f++){const E=l[u],m=l[f];m.start<=E.start+E.count+1?E.count=Math.max(E.count,m.start+m.count-E.start):(++u,l[u]=m)}l.length=u+1;for(let f=0,E=l.length;f<E;f++){const m=l[f];i.bufferSubData(d,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}x.clearUpdateRanges()}x.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const x=e.get(a);x&&(i.deleteBuffer(x.buffer),e.delete(a))}function o(a,x){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=e.get(a);if(d===void 0)e.set(a,t(a,x));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,x),d.version=a.version}}return{get:r,remove:s,update:o}}class li extends Sn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),x=Math.floor(r),d=a+1,c=x+1,l=e/a,u=t/x,f=[],E=[],m=[],p=[];for(let h=0;h<c;h++){const F=h*u-o;for(let C=0;C<d;C++){const g=C*l-s;E.push(g,-F,0),m.push(0,0,1),p.push(C/a),p.push(1-h/x)}}for(let h=0;h<x;h++)for(let F=0;F<a;F++){const C=F+d*h,g=F+d*(h+1),y=F+1+d*(h+1),D=F+1+d*h;f.push(C,g,D),f.push(g,y,D)}this.setIndex(f),this.setAttribute("position",new an(E,3)),this.setAttribute("normal",new an(m,3)),this.setAttribute("uv",new an(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.widthSegments,e.heightSegments)}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tu="gl_FragColor = linearToOutputTexel( gl_FragColor );",nu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iu=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ou=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,au=`#ifdef USE_ENVMAP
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
#endif`,xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,du=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uu=`#ifdef USE_GRADIENTMAP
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
}`,hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eu=`uniform bool receiveShadow;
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
#endif`,mu=`#ifdef USE_ENVMAP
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
#endif`,gu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Au=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bu=`PhysicalMaterial material;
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
#endif`,_u=`struct PhysicalMaterial {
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
}`,Du=`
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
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
#endif`,yu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Su=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ru=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lu=`#if defined( USE_POINTS_UV )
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
#endif`,ku=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ou=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zu=`#ifdef USE_MORPHTARGETS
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
#endif`,Hu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$u=`#ifdef USE_NORMALMAP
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
#endif`,Yu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ku=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ju=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,th=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ih=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ah=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ch=`float getShadowMask() {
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
}`,lh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dh=`#ifdef USE_SKINNING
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
#endif`,uh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hh=`#ifdef USE_SKINNING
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
#endif`,fh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ph=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gh=`#ifdef USE_TRANSMISSION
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
#endif`,Ch=`#ifdef USE_TRANSMISSION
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
#endif`,Ah=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_h=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fh=`uniform sampler2D t2D;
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
}`,yh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bh=`#include <common>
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
}`,Th=`#if DEPTH_PACKING == 3200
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
}`,Ph=`#define DISTANCE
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
}`,Rh=`#define DISTANCE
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
}`,Lh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ih=`uniform float scale;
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
}`,Uh=`uniform vec3 diffuse;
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
}`,Nh=`#include <common>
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
}`,Oh=`uniform vec3 diffuse;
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
}`,zh=`#define LAMBERT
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
}`,Hh=`#define LAMBERT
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
}`,Vh=`#define MATCAP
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
}`,Gh=`#define MATCAP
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
}`,Wh=`#define NORMAL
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
}`,Xh=`#define NORMAL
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
}`,qh=`#define PHONG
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
}`,$h=`#define PHONG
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
}`,Yh=`#define STANDARD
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
}`,Kh=`#define STANDARD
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
}`,jh=`#define TOON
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
}`,Zh=`#define TOON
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
}`,Jh=`uniform float size;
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
}`,Qh=`uniform vec3 diffuse;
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
}`,ef=`#include <common>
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
}`,nf=`uniform float rotation;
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
}`,rf=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Fd,alphahash_pars_fragment:yd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:wd,alphatest_pars_fragment:bd,aomap_fragment:Td,aomap_pars_fragment:Pd,batching_pars_vertex:Rd,batching_vertex:Ld,begin_vertex:kd,beginnormal_vertex:Id,bsdfs:Ud,iridescence_fragment:Nd,bumpmap_pars_fragment:Od,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:$d,common:Yd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:eu,colorspace_fragment:tu,colorspace_pars_fragment:nu,envmap_fragment:iu,envmap_common_pars_fragment:ru,envmap_pars_fragment:su,envmap_pars_vertex:ou,envmap_physical_pars_fragment:mu,envmap_vertex:au,fog_vertex:xu,fog_pars_vertex:cu,fog_fragment:lu,fog_pars_fragment:du,gradientmap_pars_fragment:uu,lightmap_pars_fragment:hu,lights_lambert_fragment:fu,lights_lambert_pars_fragment:pu,lights_pars_begin:Eu,lights_toon_fragment:gu,lights_toon_pars_fragment:Cu,lights_phong_fragment:Au,lights_phong_pars_fragment:vu,lights_physical_fragment:Bu,lights_physical_pars_fragment:_u,lights_fragment_begin:Du,lights_fragment_maps:Fu,lights_fragment_end:yu,logdepthbuf_fragment:Mu,logdepthbuf_pars_fragment:Su,logdepthbuf_pars_vertex:wu,logdepthbuf_vertex:bu,map_fragment:Tu,map_pars_fragment:Pu,map_particle_fragment:Ru,map_particle_pars_fragment:Lu,metalnessmap_fragment:ku,metalnessmap_pars_fragment:Iu,morphinstance_vertex:Uu,morphcolor_vertex:Nu,morphnormal_vertex:Ou,morphtarget_pars_vertex:zu,morphtarget_vertex:Hu,normal_fragment_begin:Vu,normal_fragment_maps:Gu,normal_pars_fragment:Wu,normal_pars_vertex:Xu,normal_vertex:qu,normalmap_pars_fragment:$u,clearcoat_normal_fragment_begin:Yu,clearcoat_normal_fragment_maps:Ku,clearcoat_pars_fragment:ju,iridescence_pars_fragment:Zu,opaque_fragment:Ju,packing:Qu,premultiplied_alpha_fragment:eh,project_vertex:th,dithering_fragment:nh,dithering_pars_fragment:ih,roughnessmap_fragment:rh,roughnessmap_pars_fragment:sh,shadowmap_pars_fragment:oh,shadowmap_pars_vertex:ah,shadowmap_vertex:xh,shadowmask_pars_fragment:ch,skinbase_vertex:lh,skinning_pars_vertex:dh,skinning_vertex:uh,skinnormal_vertex:hh,specularmap_fragment:fh,specularmap_pars_fragment:ph,tonemapping_fragment:Eh,tonemapping_pars_fragment:mh,transmission_fragment:gh,transmission_pars_fragment:Ch,uv_pars_fragment:Ah,uv_pars_vertex:vh,uv_vertex:Bh,worldpos_vertex:_h,background_vert:Dh,background_frag:Fh,backgroundCube_vert:yh,backgroundCube_frag:Mh,cube_vert:Sh,cube_frag:wh,depth_vert:bh,depth_frag:Th,distanceRGBA_vert:Ph,distanceRGBA_frag:Rh,equirect_vert:Lh,equirect_frag:kh,linedashed_vert:Ih,linedashed_frag:Uh,meshbasic_vert:Nh,meshbasic_frag:Oh,meshlambert_vert:zh,meshlambert_frag:Hh,meshmatcap_vert:Vh,meshmatcap_frag:Gh,meshnormal_vert:Wh,meshnormal_frag:Xh,meshphong_vert:qh,meshphong_frag:$h,meshphysical_vert:Yh,meshphysical_frag:Kh,meshtoon_vert:jh,meshtoon_frag:Zh,points_vert:Jh,points_frag:Qh,shadow_vert:ef,shadow_frag:tf,sprite_vert:nf,sprite_frag:rf},Be={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},rn={basic:{uniforms:Ft([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Ft([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Ft([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Ft([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Ft([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Ft([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Ft([Be.points,Be.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Ft([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Ft([Be.common,Be.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Ft([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Ft([Be.sprite,Be.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Ft([Be.common,Be.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Ft([Be.lights,Be.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};rn.physical={uniforms:Ft([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const ns={r:0,b:0,g:0},Qn=new Mn,sf=new lt;function of(i,e,t,n,r,s,o){const a=new Qe(0);let x=s===!0?0:1,d,c,l=null,u=0,f=null;function E(F){let C=F.isScene===!0?F.background:null;return C&&C.isTexture&&(C=(F.backgroundBlurriness>0?t:e).get(C)),C}function m(F){let C=!1;const g=E(F);g===null?h(a,x):g&&g.isColor&&(h(g,1),C=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(F,C){const g=E(C);g&&(g.isCubeTexture||g.mapping===Fs)?(c===void 0&&(c=new Ut(new Pr(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Zi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Qn.copy(C.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sf.makeRotationFromEuler(Qn)),c.material.toneMapped=Ye.getTransfer(g.colorSpace)!==tt,(l!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),F.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(d===void 0&&(d=new Ut(new li(2,2),new qn({name:"BackgroundMaterial",uniforms:Zi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=g,d.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,d.material.toneMapped=Ye.getTransfer(g.colorSpace)!==tt,g.matrixAutoUpdate===!0&&g.updateMatrix(),d.material.uniforms.uvTransform.value.copy(g.matrix),(l!==g||u!==g.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,l=g,u=g.version,f=i.toneMapping),d.layers.enableAll(),F.unshift(d,d.geometry,d.material,0,0,null))}function h(F,C){F.getRGB(ns,Nx(i)),n.buffers.color.setClear(ns.r,ns.g,ns.b,C,o)}return{getClearColor:function(){return a},setClearColor:function(F,C=1){a.set(F),x=C,h(a,x)},getClearAlpha:function(){return x},setClearAlpha:function(F){x=F,h(a,x)},render:m,addToRenderList:p}}function af(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(v,S,k,P,R){let N=!1;const z=l(P,k,S);s!==z&&(s=z,d(s.object)),N=f(v,P,k,R),N&&E(v,P,k,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,g(v,S,k,P),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function x(){return i.createVertexArray()}function d(v){return i.bindVertexArray(v)}function c(v){return i.deleteVertexArray(v)}function l(v,S,k){const P=k.wireframe===!0;let R=n[v.id];R===void 0&&(R={},n[v.id]=R);let N=R[S.id];N===void 0&&(N={},R[S.id]=N);let z=N[P];return z===void 0&&(z=u(x()),N[P]=z),z}function u(v){const S=[],k=[],P=[];for(let R=0;R<t;R++)S[R]=0,k[R]=0,P[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:k,attributeDivisors:P,object:v,attributes:{},index:null}}function f(v,S,k,P){const R=s.attributes,N=S.attributes;let z=0;const H=k.getAttributes();for(const I in H)if(H[I].location>=0){const Y=R[I];let $=N[I];if($===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;z++}return s.attributesNum!==z||s.index!==P}function E(v,S,k,P){const R={},N=S.attributes;let z=0;const H=k.getAttributes();for(const I in H)if(H[I].location>=0){let Y=N[I];Y===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor));const $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),R[I]=$,z++}s.attributes=R,s.attributesNum=z,s.index=P}function m(){const v=s.newAttributes;for(let S=0,k=v.length;S<k;S++)v[S]=0}function p(v){h(v,0)}function h(v,S){const k=s.newAttributes,P=s.enabledAttributes,R=s.attributeDivisors;k[v]=1,P[v]===0&&(i.enableVertexAttribArray(v),P[v]=1),R[v]!==S&&(i.vertexAttribDivisor(v,S),R[v]=S)}function F(){const v=s.newAttributes,S=s.enabledAttributes;for(let k=0,P=S.length;k<P;k++)S[k]!==v[k]&&(i.disableVertexAttribArray(k),S[k]=0)}function C(v,S,k,P,R,N,z){z===!0?i.vertexAttribIPointer(v,S,k,R,N):i.vertexAttribPointer(v,S,k,P,R,N)}function g(v,S,k,P){m();const R=P.attributes,N=k.getAttributes(),z=S.defaultAttributeValues;for(const H in N){const I=N[H];if(I.location>=0){let te=R[H];if(te===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),te!==void 0){const Y=te.normalized,$=te.itemSize,de=e.get(te);if(de===void 0)continue;const Ae=de.buffer,G=de.type,re=de.bytesPerElement,le=G===i.INT||G===i.UNSIGNED_INT||te.gpuType===Aa;if(te.isInterleavedBufferAttribute){const se=te.data,ue=se.stride,Ee=te.offset;if(se.isInstancedInterleavedBuffer){for(let U=0;U<I.locationSize;U++)h(I.location+U,se.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let U=0;U<I.locationSize;U++)p(I.location+U);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let U=0;U<I.locationSize;U++)C(I.location+U,$/I.locationSize,G,Y,ue*re,(Ee+$/I.locationSize*U)*re,le)}else{if(te.isInstancedBufferAttribute){for(let se=0;se<I.locationSize;se++)h(I.location+se,te.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let se=0;se<I.locationSize;se++)p(I.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let se=0;se<I.locationSize;se++)C(I.location+se,$/I.locationSize,G,Y,$*re,$/I.locationSize*se*re,le)}}else if(z!==void 0){const Y=z[H];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(I.location,Y);break;case 3:i.vertexAttrib3fv(I.location,Y);break;case 4:i.vertexAttrib4fv(I.location,Y);break;default:i.vertexAttrib1fv(I.location,Y)}}}}F()}function y(){T();for(const v in n){const S=n[v];for(const k in S){const P=S[k];for(const R in P)c(P[R].object),delete P[R];delete S[k]}delete n[v]}}function D(v){if(n[v.id]===void 0)return;const S=n[v.id];for(const k in S){const P=S[k];for(const R in P)c(P[R].object),delete P[R];delete S[k]}delete n[v.id]}function _(v){for(const S in n){const k=n[S];if(k[v.id]===void 0)continue;const P=k[v.id];for(const R in P)c(P[R].object),delete P[R];delete k[v.id]}}function T(){B(),o=!0,s!==r&&(s=r,d(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:B,dispose:y,releaseStatesOfGeometry:D,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:p,disableUnusedAttributes:F}}function xf(i,e,t){let n;function r(d){n=d}function s(d,c){i.drawArrays(n,d,c),t.update(c,n,1)}function o(d,c,l){l!==0&&(i.drawArraysInstanced(n,d,c,l),t.update(c,n,l))}function a(d,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,c,0,l);let f=0;for(let E=0;E<l;E++)f+=c[E];t.update(f,n,1)}function x(d,c,l,u){if(l===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let E=0;E<d.length;E++)o(d[E],c[E],u[E]);else{f.multiDrawArraysInstancedWEBGL(n,d,0,c,0,u,0,l);let E=0;for(let m=0;m<l;m++)E+=c[m]*u[m];t.update(E,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=x}function cf(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Zt&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const T=_===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==yn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==_n&&!T)}function x(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const c=x(d);c!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",c,"instead."),d=c);const l=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),F=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=E>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:x,textureFormatReadable:o,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:l,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:E,maxTextureSize:m,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:F,maxVaryings:C,maxFragmentUniforms:g,vertexTextures:y,maxSamples:D}}function lf(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new ni,a=new Ve,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const f=l.length!==0||u||n!==0||r;return r=u,n=l.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,u){t=c(l,u,0)},this.setState=function(l,u,f){const E=l.clippingPlanes,m=l.clipIntersection,p=l.clipShadows,h=i.get(l);if(!r||E===null||E.length===0||s&&!p)s?c(null):d();else{const F=s?0:n,C=F*4;let g=h.clippingState||null;x.value=g,g=c(E,u,C,f);for(let y=0;y!==C;++y)g[y]=t[y];h.clippingState=g,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=F}};function d(){x.value!==t&&(x.value=t,x.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(l,u,f,E){const m=l!==null?l.length:0;let p=null;if(m!==0){if(p=x.value,E!==!0||p===null){const h=f+m*4,F=u.matrixWorldInverse;a.getNormalMatrix(F),(p===null||p.length<h)&&(p=new Float32Array(h));for(let C=0,g=f;C!==m;++C,g+=4)o.copy(l[C]).applyMatrix4(F,a),o.normal.toArray(p,g),p[g+3]=o.constant}x.value=p,x.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}function df(i){let e=new WeakMap;function t(o,a){return a===Po?o.mapping=$i:a===Ro&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Po||a===Ro)if(e.has(o)){const x=e.get(o).texture;return t(x,o.mapping)}else{const x=o.image;if(x&&x.height>0){const d=new vd(x.height);return d.fromEquirectangularTexture(i,o),e.set(o,d),o.addEventListener("dispose",r),t(d.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const x=e.get(a);x!==void 0&&(e.delete(a),x.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class uf extends Ox{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,x=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,o=s+d*this.view.width,a-=c*this.view.offsetY,x=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,x,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ii=4,C0=[.125,.215,.35,.446,.526,.582],si=20,ro=new uf,A0=new Qe;let so=null,oo=0,ao=0,xo=!1;const ii=(1+Math.sqrt(5))/2,Si=1/ii,v0=[new K(-ii,Si,0),new K(ii,Si,0),new K(-Si,0,ii),new K(Si,0,ii),new K(0,ii,-Si),new K(0,ii,Si),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)];class B0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){so=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(so,oo,ao),this._renderer.xr.enabled=xo,e.scissorTest=!1,is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),so=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Sr,format:Zt,colorSpace:Qi,depthBuffer:!1},r=_0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_0(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hf(s)),this._blurMaterial=ff(s,e,t)}return r}_compileMaterial(e){const t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,ro)}_sceneToCubeUV(e,t,n,r){const a=new Vt(90,1,t,n),x=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(A0),c.toneMapping=Vn,c.autoClear=!1;const f=new ki({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),E=new Ut(new Pr,f);let m=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,m=!0):(f.color.copy(A0),m=!0);for(let h=0;h<6;h++){const F=h%3;F===0?(a.up.set(0,x[h],0),a.lookAt(d[h],0,0)):F===1?(a.up.set(0,0,x[h]),a.lookAt(0,d[h],0)):(a.up.set(0,x[h],0),a.lookAt(0,0,d[h]));const C=this._cubeSize;is(r,F*C,h>2?C:0,C,C),c.setRenderTarget(r),m&&c.render(E,a),c.render(e,a)}E.geometry.dispose(),E.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===$i||e.mapping===Yi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D0());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const x=this._cubeSize;is(t,0,0,3*x,2*x),n.setRenderTarget(t),n.render(o,ro)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=v0[(r-s-1)%v0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const x=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,l=new Ut(this._lodPlanes[r],d),u=d.uniforms,f=this._sizeLods[n]-1,E=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*si-1),m=s/E,p=isFinite(s)?1+Math.floor(c*m):si;p>si&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${si}`);const h=[];let F=0;for(let _=0;_<si;++_){const T=_/m,B=Math.exp(-T*T/2);h.push(B),_===0?F+=B:_<p&&(F+=2*B)}for(let _=0;_<h.length;_++)h[_]=h[_]/F;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:C}=this;u.dTheta.value=E,u.mipInt.value=C-n;const g=this._sizeLods[r],y=3*g*(r>C-Ii?r-C+Ii:0),D=4*(this._cubeSize-g);is(t,y,D,3*g,2*g),x.setRenderTarget(t),x.render(l,ro)}}function hf(i){const e=[],t=[],n=[];let r=i;const s=i-Ii+1+C0.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let x=1/a;o>i-Ii?x=C0[o-i+Ii-1]:o===0&&(x=0),n.push(x);const d=1/(a-2),c=-d,l=1+d,u=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,E=6,m=3,p=2,h=1,F=new Float32Array(m*E*f),C=new Float32Array(p*E*f),g=new Float32Array(h*E*f);for(let D=0;D<f;D++){const _=D%3*2/3-1,T=D>2?0:-1,B=[_,T,0,_+2/3,T,0,_+2/3,T+1,0,_,T,0,_+2/3,T+1,0,_,T+1,0];F.set(B,m*E*D),C.set(u,p*E*D);const v=[D,D,D,D,D,D];g.set(v,h*E*D)}const y=new Sn;y.setAttribute("position",new Qt(F,m)),y.setAttribute("uv",new Qt(C,p)),y.setAttribute("faceIndex",new Qt(g,h)),e.push(y),r>Ii&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _0(i,e,t){const n=new ui(i,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function is(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ff(i,e,t){const n=new Float32Array(si),r=new K(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function D0(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function F0(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Sa(){return`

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
	`}function pf(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const x=a.mapping,d=x===Po||x===Ro,c=x===$i||x===Yi;if(d||c){let l=e.get(a);const u=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new B0(i)),l=d?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const f=a.image;return d&&f&&f.height>0||c&&f&&r(f)?(t===null&&(t=new B0(i)),l=d?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",s),l.texture):null}}}return a}function r(a){let x=0;const d=6;for(let c=0;c<d;c++)a[c]!==void 0&&x++;return x===d}function s(a){const x=a.target;x.removeEventListener("dispose",s);const d=e.get(x);d!==void 0&&(e.delete(x),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ef(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function mf(i,e,t,n){const r={},s=new WeakMap;function o(l){const u=l.target;u.index!==null&&e.remove(u.index);for(const E in u.attributes)e.remove(u.attributes[E]);for(const E in u.morphAttributes){const m=u.morphAttributes[E];for(let p=0,h=m.length;p<h;p++)e.remove(m[p])}u.removeEventListener("dispose",o),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(l,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function x(l){const u=l.attributes;for(const E in u)e.update(u[E],i.ARRAY_BUFFER);const f=l.morphAttributes;for(const E in f){const m=f[E];for(let p=0,h=m.length;p<h;p++)e.update(m[p],i.ARRAY_BUFFER)}}function d(l){const u=[],f=l.index,E=l.attributes.position;let m=0;if(f!==null){const F=f.array;m=f.version;for(let C=0,g=F.length;C<g;C+=3){const y=F[C+0],D=F[C+1],_=F[C+2];u.push(y,D,D,_,_,y)}}else if(E!==void 0){const F=E.array;m=E.version;for(let C=0,g=F.length/3-1;C<g;C+=3){const y=C+0,D=C+1,_=C+2;u.push(y,D,D,_,_,y)}}else return;const p=new(Tx(u)?Ux:Ix)(u,1);p.version=m;const h=s.get(l);h&&e.remove(h),s.set(l,p)}function c(l){const u=s.get(l);if(u){const f=l.index;f!==null&&u.version<f.version&&d(l)}else d(l);return s.get(l)}return{get:a,update:x,getWireframeAttribute:c}}function gf(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function x(u,f){i.drawElements(n,f,s,u*o),t.update(f,n,1)}function d(u,f,E){E!==0&&(i.drawElementsInstanced(n,f,s,u*o,E),t.update(f,n,E))}function c(u,f,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,E);let p=0;for(let h=0;h<E;h++)p+=f[h];t.update(p,n,1)}function l(u,f,E,m){if(E===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<u.length;h++)d(u[h]/o,f[h],m[h]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,m,0,E);let h=0;for(let F=0;F<E;F++)h+=f[F]*m[F];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=x,this.renderInstances=d,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function Cf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Af(i,e,t){const n=new WeakMap,r=new dt;function s(o,a,x){const d=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=c!==void 0?c.length:0;let u=n.get(a);if(u===void 0||u.count!==l){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;u!==void 0&&u.texture.dispose();const E=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],F=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let g=0;E===!0&&(g=1),m===!0&&(g=2),p===!0&&(g=3);let y=a.attributes.position.count*g,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const _=new Float32Array(y*D*4*l),T=new Rx(_,y,D,l);T.type=_n,T.needsUpdate=!0;const B=g*4;for(let S=0;S<l;S++){const k=h[S],P=F[S],R=C[S],N=y*D*4*S;for(let z=0;z<k.count;z++){const H=z*B;E===!0&&(r.fromBufferAttribute(k,z),_[N+H+0]=r.x,_[N+H+1]=r.y,_[N+H+2]=r.z,_[N+H+3]=0),m===!0&&(r.fromBufferAttribute(P,z),_[N+H+4]=r.x,_[N+H+5]=r.y,_[N+H+6]=r.z,_[N+H+7]=0),p===!0&&(r.fromBufferAttribute(R,z),_[N+H+8]=r.x,_[N+H+9]=r.y,_[N+H+10]=r.z,_[N+H+11]=R.itemSize===4?r.w:1)}}u={count:l,texture:T,size:new Xe(y,D)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)x.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let E=0;for(let p=0;p<d.length;p++)E+=d[p];const m=a.morphTargetsRelative?1:1-E;x.getUniforms().setValue(i,"morphTargetBaseInfluence",m),x.getUniforms().setValue(i,"morphTargetInfluences",d)}x.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),x.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function vf(i,e,t,n){let r=new WeakMap;function s(x){const d=n.render.frame,c=x.geometry,l=e.get(x,c);if(r.get(l)!==d&&(e.update(l),r.set(l,d)),x.isInstancedMesh&&(x.hasEventListener("dispose",a)===!1&&x.addEventListener("dispose",a),r.get(x)!==d&&(t.update(x.instanceMatrix,i.ARRAY_BUFFER),x.instanceColor!==null&&t.update(x.instanceColor,i.ARRAY_BUFFER),r.set(x,d))),x.isSkinnedMesh){const u=x.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return l}function o(){r=new WeakMap}function a(x){const d=x.target;d.removeEventListener("dispose",a),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}class Gx extends _t{constructor(e,t,n,r,s,o,a,x,d,c=Oi){if(c!==Oi&&c!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Oi&&(n=di),n===void 0&&c===ji&&(n=Ki),super(null,r,s,o,a,x,c,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=x!==void 0?x:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Wx=new _t,y0=new Gx(1,1),Xx=new Rx,qx=new sd,$x=new zx,M0=[],S0=[],w0=new Float32Array(16),b0=new Float32Array(9),T0=new Float32Array(4);function tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=M0[r];if(s===void 0&&(s=new Float32Array(r),M0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ms(i,e){let t=S0[e];t===void 0&&(t=new Int32Array(e),S0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _f(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2fv(this.addr,e),ft(t,e)}}function Df(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ht(t,e))return;i.uniform3fv(this.addr,e),ft(t,e)}}function Ff(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4fv(this.addr,e),ft(t,e)}}function yf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ft(t,e)}else{if(ht(t,n))return;T0.set(n),i.uniformMatrix2fv(this.addr,!1,T0),ft(t,n)}}function Mf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ft(t,e)}else{if(ht(t,n))return;b0.set(n),i.uniformMatrix3fv(this.addr,!1,b0),ft(t,n)}}function Sf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ft(t,e)}else{if(ht(t,n))return;w0.set(n),i.uniformMatrix4fv(this.addr,!1,w0),ft(t,n)}}function wf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2iv(this.addr,e),ft(t,e)}}function Tf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;i.uniform3iv(this.addr,e),ft(t,e)}}function Pf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4iv(this.addr,e),ft(t,e)}}function Rf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2uiv(this.addr,e),ft(t,e)}}function kf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;i.uniform3uiv(this.addr,e),ft(t,e)}}function If(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4uiv(this.addr,e),ft(t,e)}}function Uf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(y0.compareFunction=bx,s=y0):s=Wx,t.setTexture2D(e||s,r)}function Nf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||qx,r)}function Of(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||$x,r)}function zf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Xx,r)}function Hf(i){switch(i){case 5126:return Bf;case 35664:return _f;case 35665:return Df;case 35666:return Ff;case 35674:return yf;case 35675:return Mf;case 35676:return Sf;case 5124:case 35670:return wf;case 35667:case 35671:return bf;case 35668:case 35672:return Tf;case 35669:case 35673:return Pf;case 5125:return Rf;case 36294:return Lf;case 36295:return kf;case 36296:return If;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return Nf;case 35680:case 36300:case 36308:case 36293:return Of;case 36289:case 36303:case 36311:case 36292:return zf}}function Vf(i,e){i.uniform1fv(this.addr,e)}function Gf(i,e){const t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Wf(i,e){const t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Xf(i,e){const t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function qf(i,e){const t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $f(i,e){const t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yf(i,e){const t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kf(i,e){i.uniform1iv(this.addr,e)}function jf(i,e){i.uniform2iv(this.addr,e)}function Zf(i,e){i.uniform3iv(this.addr,e)}function Jf(i,e){i.uniform4iv(this.addr,e)}function Qf(i,e){i.uniform1uiv(this.addr,e)}function ep(i,e){i.uniform2uiv(this.addr,e)}function tp(i,e){i.uniform3uiv(this.addr,e)}function np(i,e){i.uniform4uiv(this.addr,e)}function ip(i,e,t){const n=this.cache,r=e.length,s=Ms(t,r);ht(n,s)||(i.uniform1iv(this.addr,s),ft(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Wx,s[o])}function rp(i,e,t){const n=this.cache,r=e.length,s=Ms(t,r);ht(n,s)||(i.uniform1iv(this.addr,s),ft(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||qx,s[o])}function sp(i,e,t){const n=this.cache,r=e.length,s=Ms(t,r);ht(n,s)||(i.uniform1iv(this.addr,s),ft(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||$x,s[o])}function op(i,e,t){const n=this.cache,r=e.length,s=Ms(t,r);ht(n,s)||(i.uniform1iv(this.addr,s),ft(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Xx,s[o])}function ap(i){switch(i){case 5126:return Vf;case 35664:return Gf;case 35665:return Wf;case 35666:return Xf;case 35674:return qf;case 35675:return $f;case 35676:return Yf;case 5124:case 35670:return Kf;case 35667:case 35671:return jf;case 35668:case 35672:return Zf;case 35669:case 35673:return Jf;case 5125:return Qf;case 36294:return ep;case 36295:return tp;case 36296:return np;case 35678:case 36198:case 36298:case 36306:case 35682:return ip;case 35679:case 36299:case 36307:return rp;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return op}}class xp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hf(t.type)}}class cp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ap(t.type)}}class lp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const co=/(\w+)(\])?(\[|\.)?/g;function P0(i,e){i.seq.push(e),i.map[e.id]=e}function dp(i,e,t){const n=i.name,r=n.length;for(co.lastIndex=0;;){const s=co.exec(n),o=co.lastIndex;let a=s[1];const x=s[2]==="]",d=s[3];if(x&&(a=a|0),d===void 0||d==="["&&o+2===r){P0(t,d===void 0?new xp(a,i,e):new cp(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new lp(a),P0(t,l)),t=l}}}class fs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);dp(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],x=n[a.id];x.needsUpdate!==!1&&a.setValue(e,x.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function R0(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const up=37297;let hp=0;function fp(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const L0=new Ve;function pp(i){Ye._getMatrix(L0,Ye.workingColorSpace,i);const e=`mat3( ${L0.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case ys:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function k0(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fp(i.getShaderSource(e),o)}else return r}function Ep(i,e){const t=pp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mp(i,e){let t;switch(e){case Tl:t="Linear";break;case Pl:t="Reinhard";break;case Rl:t="Cineon";break;case Ll:t="ACESFilmic";break;case Il:t="AgX";break;case Ul:t="Neutral";break;case kl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const rs=new K;function gp(){Ye.getLuminanceCoefficients(rs);const i=rs.x.toFixed(4),e=rs.y.toFixed(4),t=rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Ap(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function gr(i){return i!==""}function I0(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function U0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ca(i){return i.replace(Bp,Dp)}const _p=new Map;function Dp(i,e){let t=Ge[e];if(t===void 0){const n=_p.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ca(t)}const Fp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N0(i){return i.replace(Fp,yp)}function yp(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function O0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Mp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mx?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function Sp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Yi:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:e="ENVMAP_MODE_REFRACTION";break}return e}function bp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gx:e="ENVMAP_BLENDING_MULTIPLY";break;case wl:e="ENVMAP_BLENDING_MIX";break;case bl:e="ENVMAP_BLENDING_ADD";break}return e}function Tp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Pp(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const x=Mp(t),d=Sp(t),c=wp(t),l=bp(t),u=Tp(t),f=Cp(t),E=Ap(s),m=r.createProgram();let p,h,F=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(gr).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(gr).join(`
`),h.length>0&&(h+=`
`)):(p=[O0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),h=[O0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Vn?mp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Ep("linearToOutputTexel",t.outputColorSpace),gp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),o=ca(o),o=I0(o,t),o=U0(o,t),a=ca(a),a=I0(a,t),a=U0(a,t),o=N0(o),a=N0(a),t.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const C=F+p+o,g=F+h+a,y=R0(r,r.VERTEX_SHADER,C),D=R0(r,r.FRAGMENT_SHADER,g);r.attachShader(m,y),r.attachShader(m,D),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function _(S){if(i.debug.checkShaderErrors){const k=r.getProgramInfoLog(m).trim(),P=r.getShaderInfoLog(y).trim(),R=r.getShaderInfoLog(D).trim();let N=!0,z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,y,D);else{const H=k0(r,y,"vertex"),I=k0(r,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+k+`
`+H+`
`+I)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(P===""||R==="")&&(z=!1);z&&(S.diagnostics={runnable:N,programLog:k,vertexShader:{log:P,prefix:p},fragmentShader:{log:R,prefix:h}})}r.deleteShader(y),r.deleteShader(D),T=new fs(r,m),B=vp(r,m)}let T;this.getUniforms=function(){return T===void 0&&_(this),T};let B;this.getAttributes=function(){return B===void 0&&_(this),B};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(m,up)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hp++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=D,this}let Rp=0;class Lp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kp(e),t.set(e,n)),n}}class kp{constructor(e){this.id=Rp++,this.code=e,this.usedTimes=0}}function Ip(i,e,t,n,r,s,o){const a=new Ma,x=new Lp,d=new Set,c=[],l=r.logarithmicDepthBuffer,u=r.vertexTextures;let f=r.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(B){return d.add(B),B===0?"uv":`uv${B}`}function p(B,v,S,k,P){const R=k.fog,N=P.geometry,z=B.isMeshStandardMaterial?k.environment:null,H=(B.isMeshStandardMaterial?t:e).get(B.envMap||z),I=H&&H.mapping===Fs?H.image.height:null,te=E[B.type];B.precision!==null&&(f=r.getMaxPrecision(B.precision),f!==B.precision&&console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",f,"instead."));const Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=Y!==void 0?Y.length:0;let de=0;N.morphAttributes.position!==void 0&&(de=1),N.morphAttributes.normal!==void 0&&(de=2),N.morphAttributes.color!==void 0&&(de=3);let Ae,G,re,le;if(te){const et=rn[te];Ae=et.vertexShader,G=et.fragmentShader}else Ae=B.vertexShader,G=B.fragmentShader,x.update(B),re=x.getVertexShaderID(B),le=x.getFragmentShaderID(B);const se=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ee=P.isInstancedMesh===!0,U=P.isBatchedMesh===!0,L=!!B.map,j=!!B.matcap,xe=!!H,w=!!B.aoMap,he=!!B.lightMap,q=!!B.bumpMap,me=!!B.normalMap,Z=!!B.displacementMap,pe=!!B.emissiveMap,ae=!!B.metalnessMap,b=!!B.roughnessMap,A=B.anisotropy>0,O=B.clearcoat>0,ee=B.dispersion>0,oe=B.iridescence>0,ne=B.sheen>0,be=B.transmission>0,Ce=A&&!!B.anisotropyMap,De=O&&!!B.clearcoatMap,qe=O&&!!B.clearcoatNormalMap,fe=O&&!!B.clearcoatRoughnessMap,Me=oe&&!!B.iridescenceMap,ke=oe&&!!B.iridescenceThicknessMap,Ie=ne&&!!B.sheenColorMap,we=ne&&!!B.sheenRoughnessMap,We=!!B.specularMap,Ue=!!B.specularColorMap,$e=!!B.specularIntensityMap,V=be&&!!B.transmissionMap,ve=be&&!!B.thicknessMap,ie=!!B.gradientMap,ce=!!B.alphaMap,Se=B.alphaTest>0,Fe=!!B.alphaHash,ze=!!B.extensions;let xt=Vn;B.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(xt=i.toneMapping);const gt={shaderID:te,shaderType:B.type,shaderName:B.name,vertexShader:Ae,fragmentShader:G,defines:B.defines,customVertexShaderID:re,customFragmentShaderID:le,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:f,batching:U,batchingColor:U&&P._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&P.instanceColor!==null,instancingMorph:Ee&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Qi,alphaToCoverage:!!B.alphaToCoverage,map:L,matcap:j,envMap:xe,envMapMode:xe&&H.mapping,envMapCubeUVHeight:I,aoMap:w,lightMap:he,bumpMap:q,normalMap:me,displacementMap:u&&Z,emissiveMap:pe,normalMapObjectSpace:me&&B.normalMapType===Vl,normalMapTangentSpace:me&&B.normalMapType===Hl,metalnessMap:ae,roughnessMap:b,anisotropy:A,anisotropyMap:Ce,clearcoat:O,clearcoatMap:De,clearcoatNormalMap:qe,clearcoatRoughnessMap:fe,dispersion:ee,iridescence:oe,iridescenceMap:Me,iridescenceThicknessMap:ke,sheen:ne,sheenColorMap:Ie,sheenRoughnessMap:we,specularMap:We,specularColorMap:Ue,specularIntensityMap:$e,transmission:be,transmissionMap:V,thicknessMap:ve,gradientMap:ie,opaque:B.transparent===!1&&B.blending===Ni&&B.alphaToCoverage===!1,alphaMap:ce,alphaTest:Se,alphaHash:Fe,combine:B.combine,mapUv:L&&m(B.map.channel),aoMapUv:w&&m(B.aoMap.channel),lightMapUv:he&&m(B.lightMap.channel),bumpMapUv:q&&m(B.bumpMap.channel),normalMapUv:me&&m(B.normalMap.channel),displacementMapUv:Z&&m(B.displacementMap.channel),emissiveMapUv:pe&&m(B.emissiveMap.channel),metalnessMapUv:ae&&m(B.metalnessMap.channel),roughnessMapUv:b&&m(B.roughnessMap.channel),anisotropyMapUv:Ce&&m(B.anisotropyMap.channel),clearcoatMapUv:De&&m(B.clearcoatMap.channel),clearcoatNormalMapUv:qe&&m(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&m(B.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&m(B.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&m(B.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&m(B.sheenColorMap.channel),sheenRoughnessMapUv:we&&m(B.sheenRoughnessMap.channel),specularMapUv:We&&m(B.specularMap.channel),specularColorMapUv:Ue&&m(B.specularColorMap.channel),specularIntensityMapUv:$e&&m(B.specularIntensityMap.channel),transmissionMapUv:V&&m(B.transmissionMap.channel),thicknessMapUv:ve&&m(B.thicknessMap.channel),alphaMapUv:ce&&m(B.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(me||A),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(L||ce),fog:!!R,useFog:B.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:de,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:B.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:L&&B.map.isVideoTexture===!0&&Ye.getTransfer(B.map.colorSpace)===tt,decodeVideoTextureEmissive:pe&&B.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(B.emissiveMap.colorSpace)===tt,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===vn,flipSided:B.side===Tt,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:ze&&B.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&B.extensions.multiDraw===!0||U)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return gt.vertexUv1s=d.has(1),gt.vertexUv2s=d.has(2),gt.vertexUv3s=d.has(3),d.clear(),gt}function h(B){const v=[];if(B.shaderID?v.push(B.shaderID):(v.push(B.customVertexShaderID),v.push(B.customFragmentShaderID)),B.defines!==void 0)for(const S in B.defines)v.push(S),v.push(B.defines[S]);return B.isRawShaderMaterial===!1&&(F(v,B),C(v,B),v.push(i.outputColorSpace)),v.push(B.customProgramCacheKey),v.join()}function F(B,v){B.push(v.precision),B.push(v.outputColorSpace),B.push(v.envMapMode),B.push(v.envMapCubeUVHeight),B.push(v.mapUv),B.push(v.alphaMapUv),B.push(v.lightMapUv),B.push(v.aoMapUv),B.push(v.bumpMapUv),B.push(v.normalMapUv),B.push(v.displacementMapUv),B.push(v.emissiveMapUv),B.push(v.metalnessMapUv),B.push(v.roughnessMapUv),B.push(v.anisotropyMapUv),B.push(v.clearcoatMapUv),B.push(v.clearcoatNormalMapUv),B.push(v.clearcoatRoughnessMapUv),B.push(v.iridescenceMapUv),B.push(v.iridescenceThicknessMapUv),B.push(v.sheenColorMapUv),B.push(v.sheenRoughnessMapUv),B.push(v.specularMapUv),B.push(v.specularColorMapUv),B.push(v.specularIntensityMapUv),B.push(v.transmissionMapUv),B.push(v.thicknessMapUv),B.push(v.combine),B.push(v.fogExp2),B.push(v.sizeAttenuation),B.push(v.morphTargetsCount),B.push(v.morphAttributeCount),B.push(v.numDirLights),B.push(v.numPointLights),B.push(v.numSpotLights),B.push(v.numSpotLightMaps),B.push(v.numHemiLights),B.push(v.numRectAreaLights),B.push(v.numDirLightShadows),B.push(v.numPointLightShadows),B.push(v.numSpotLightShadows),B.push(v.numSpotLightShadowsWithMaps),B.push(v.numLightProbes),B.push(v.shadowMapType),B.push(v.toneMapping),B.push(v.numClippingPlanes),B.push(v.numClipIntersection),B.push(v.depthPacking)}function C(B,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),B.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),B.push(a.mask)}function g(B){const v=E[B.type];let S;if(v){const k=rn[v];S=md.clone(k.uniforms)}else S=B.uniforms;return S}function y(B,v){let S;for(let k=0,P=c.length;k<P;k++){const R=c[k];if(R.cacheKey===v){S=R,++S.usedTimes;break}}return S===void 0&&(S=new Pp(i,v,B,s),c.push(S)),S}function D(B){if(--B.usedTimes===0){const v=c.indexOf(B);c[v]=c[c.length-1],c.pop(),B.destroy()}}function _(B){x.remove(B)}function T(){x.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:g,acquireProgram:y,releaseProgram:D,releaseShaderCache:_,programs:c,dispose:T}}function Up(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,x){i.get(o)[a]=x}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function z0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function H0(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(l,u,f,E,m,p){let h=i[e];return h===void 0?(h={id:l.id,object:l,geometry:u,material:f,groupOrder:E,renderOrder:l.renderOrder,z:m,group:p},i[e]=h):(h.id=l.id,h.object=l,h.geometry=u,h.material=f,h.groupOrder=E,h.renderOrder=l.renderOrder,h.z=m,h.group=p),e++,h}function a(l,u,f,E,m,p){const h=o(l,u,f,E,m,p);f.transmission>0?n.push(h):f.transparent===!0?r.push(h):t.push(h)}function x(l,u,f,E,m,p){const h=o(l,u,f,E,m,p);f.transmission>0?n.unshift(h):f.transparent===!0?r.unshift(h):t.unshift(h)}function d(l,u){t.length>1&&t.sort(l||Np),n.length>1&&n.sort(u||z0),r.length>1&&r.sort(u||z0)}function c(){for(let l=e,u=i.length;l<u;l++){const f=i[l];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:x,finish:c,sort:d}}function Op(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new H0,i.set(n,[o])):r>=s.length?(o=new H0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function zp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Qe};break;case"SpotLight":t={position:new K,direction:new K,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function Hp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Vp=0;function Gp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wp(i){const e=new zp,t=Hp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new K);const r=new K,s=new lt,o=new lt;function a(d){let c=0,l=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,E=0,m=0,p=0,h=0,F=0,C=0,g=0,y=0,D=0,_=0;d.sort(Gp);for(let B=0,v=d.length;B<v;B++){const S=d[B],k=S.color,P=S.intensity,R=S.distance,N=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)c+=k.r*P,l+=k.g*P,u+=k.b*P;else if(S.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(S.sh.coefficients[z],P);_++}else if(S.isDirectionalLight){const z=e.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const H=S.shadow,I=t.get(S);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=S.shadow.matrix,F++}n.directional[f]=z,f++}else if(S.isSpotLight){const z=e.get(S);z.position.setFromMatrixPosition(S.matrixWorld),z.color.copy(k).multiplyScalar(P),z.distance=R,z.coneCos=Math.cos(S.angle),z.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),z.decay=S.decay,n.spot[m]=z;const H=S.shadow;if(S.map&&(n.spotLightMap[y]=S.map,y++,H.updateMatrices(S),S.castShadow&&D++),n.spotLightMatrix[m]=H.matrix,S.castShadow){const I=t.get(S);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.spotShadow[m]=I,n.spotShadowMap[m]=N,g++}m++}else if(S.isRectAreaLight){const z=e.get(S);z.color.copy(k).multiplyScalar(P),z.halfWidth.set(S.width*.5,0,0),z.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=z,p++}else if(S.isPointLight){const z=e.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),z.distance=S.distance,z.decay=S.decay,S.castShadow){const H=S.shadow,I=t.get(S);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,I.shadowCameraNear=H.camera.near,I.shadowCameraFar=H.camera.far,n.pointShadow[E]=I,n.pointShadowMap[E]=N,n.pointShadowMatrix[E]=S.shadow.matrix,C++}n.point[E]=z,E++}else if(S.isHemisphereLight){const z=e.get(S);z.skyColor.copy(S.color).multiplyScalar(P),z.groundColor.copy(S.groundColor).multiplyScalar(P),n.hemi[h]=z,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==f||T.pointLength!==E||T.spotLength!==m||T.rectAreaLength!==p||T.hemiLength!==h||T.numDirectionalShadows!==F||T.numPointShadows!==C||T.numSpotShadows!==g||T.numSpotMaps!==y||T.numLightProbes!==_)&&(n.directional.length=f,n.spot.length=m,n.rectArea.length=p,n.point.length=E,n.hemi.length=h,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=F,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=g+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=_,T.directionalLength=f,T.pointLength=E,T.spotLength=m,T.rectAreaLength=p,T.hemiLength=h,T.numDirectionalShadows=F,T.numPointShadows=C,T.numSpotShadows=g,T.numSpotMaps=y,T.numLightProbes=_,n.version=Vp++)}function x(d,c){let l=0,u=0,f=0,E=0,m=0;const p=c.matrixWorldInverse;for(let h=0,F=d.length;h<F;h++){const C=d[h];if(C.isDirectionalLight){const g=n.directional[l];g.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),l++}else if(C.isSpotLight){const g=n.spot[f];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),f++}else if(C.isRectAreaLight){const g=n.rectArea[E];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(p),o.identity(),s.copy(C.matrixWorld),s.premultiply(p),o.extractRotation(s),g.halfWidth.set(C.width*.5,0,0),g.halfHeight.set(0,C.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),E++}else if(C.isPointLight){const g=n.point[u];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(p),u++}else if(C.isHemisphereLight){const g=n.hemi[m];g.direction.setFromMatrixPosition(C.matrixWorld),g.direction.transformDirection(p),m++}}}return{setup:a,setupView:x,state:n}}function V0(i){const e=new Wp(i),t=[],n=[];function r(c){d.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function x(c){e.setupView(t,c)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:a,setupLightsView:x,pushLight:s,pushShadow:o}}function Xp(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new V0(i),e.set(r,[a])):s>=o.length?(a=new V0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class qp extends Tr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ol,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $p extends Tr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Yp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kp=`uniform sampler2D shadow_pass;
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
}`;function jp(i,e,t){let n=new Hx;const r=new Xe,s=new Xe,o=new dt,a=new qp({depthPacking:zl}),x=new $p,d={},c=t.maxTextureSize,l={[Xn]:Tt,[Tt]:Xn,[vn]:vn},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Yp,fragmentShader:Kp}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const E=new Sn;E.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Ut(E,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mx;let h=this.type;this.render=function(D,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;const B=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Hn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const P=h!==An&&this.type===An,R=h===An&&this.type!==An;for(let N=0,z=D.length;N<z;N++){const H=D[N],I=H.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const te=I.getFrameExtents();if(r.multiply(te),s.copy(I.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/te.x),r.x=s.x*te.x,I.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/te.y),r.y=s.y*te.y,I.mapSize.y=s.y)),I.map===null||P===!0||R===!0){const $=this.type!==An?{minFilter:Jt,magFilter:Jt}:{};I.map!==null&&I.map.dispose(),I.map=new ui(r.x,r.y,$),I.map.texture.name=H.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const Y=I.getViewportCount();for(let $=0;$<Y;$++){const de=I.getViewport($);o.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),k.viewport(o),I.updateMatrices(H,$),n=I.getFrustum(),g(_,T,I.camera,H,this.type)}I.isPointLightShadow!==!0&&this.type===An&&F(I,T),I.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(B,v,S)};function F(D,_){const T=e.update(m);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ui(r.x,r.y)),u.uniforms.shadow_pass.value=D.map.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(_,null,T,u,m,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(_,null,T,f,m,null)}function C(D,_,T,B){let v=null;const S=T.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(S!==void 0)v=S;else if(v=T.isPointLight===!0?x:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){const k=v.uuid,P=_.uuid;let R=d[k];R===void 0&&(R={},d[k]=R);let N=R[P];N===void 0&&(N=v.clone(),R[P]=N,_.addEventListener("dispose",y)),v=N}if(v.visible=_.visible,v.wireframe=_.wireframe,B===An?v.side=_.shadowSide!==null?_.shadowSide:_.side:v.side=_.shadowSide!==null?_.shadowSide:l[_.side],v.alphaMap=_.alphaMap,v.alphaTest=_.alphaTest,v.map=_.map,v.clipShadows=_.clipShadows,v.clippingPlanes=_.clippingPlanes,v.clipIntersection=_.clipIntersection,v.displacementMap=_.displacementMap,v.displacementScale=_.displacementScale,v.displacementBias=_.displacementBias,v.wireframeLinewidth=_.wireframeLinewidth,v.linewidth=_.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=i.properties.get(v);k.light=T}return v}function g(D,_,T,B,v){if(D.visible===!1)return;if(D.layers.test(_.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&v===An)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,D.matrixWorld);const P=e.update(D),R=D.material;if(Array.isArray(R)){const N=P.groups;for(let z=0,H=N.length;z<H;z++){const I=N[z],te=R[I.materialIndex];if(te&&te.visible){const Y=C(D,te,B,v);D.onBeforeShadow(i,D,_,T,P,Y,I),i.renderBufferDirect(T,null,P,Y,D,I),D.onAfterShadow(i,D,_,T,P,Y,I)}}}else if(R.visible){const N=C(D,R,B,v);D.onBeforeShadow(i,D,_,T,P,N,null),i.renderBufferDirect(T,null,P,N,D,null),D.onAfterShadow(i,D,_,T,P,N,null)}}const k=D.children;for(let P=0,R=k.length;P<R;P++)g(k[P],_,T,B,v)}function y(D){D.target.removeEventListener("dispose",y);for(const T in d){const B=d[T],v=D.target.uuid;v in B&&(B[v].dispose(),delete B[v])}}}const Zp={[Fo]:yo,[Mo]:bo,[So]:To,[qi]:wo,[yo]:Fo,[bo]:Mo,[To]:So,[wo]:qi};function Jp(i,e){function t(){let V=!1;const ve=new dt;let ie=null;const ce=new dt(0,0,0,0);return{setMask:function(Se){ie!==Se&&!V&&(i.colorMask(Se,Se,Se,Se),ie=Se)},setLocked:function(Se){V=Se},setClear:function(Se,Fe,ze,xt,gt){gt===!0&&(Se*=xt,Fe*=xt,ze*=xt),ve.set(Se,Fe,ze,xt),ce.equals(ve)===!1&&(i.clearColor(Se,Fe,ze,xt),ce.copy(ve))},reset:function(){V=!1,ie=null,ce.set(-1,0,0,0)}}}function n(){let V=!1,ve=!1,ie=null,ce=null,Se=null;return{setReversed:function(Fe){if(ve!==Fe){const ze=e.get("EXT_clip_control");ve?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);const xt=Se;Se=null,this.setClear(xt)}ve=Fe},getReversed:function(){return ve},setTest:function(Fe){Fe?se(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Fe){ie!==Fe&&!V&&(i.depthMask(Fe),ie=Fe)},setFunc:function(Fe){if(ve&&(Fe=Zp[Fe]),ce!==Fe){switch(Fe){case Fo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Fe}},setLocked:function(Fe){V=Fe},setClear:function(Fe){Se!==Fe&&(ve&&(Fe=1-Fe),i.clearDepth(Fe),Se=Fe)},reset:function(){V=!1,ie=null,ce=null,Se=null,ve=!1}}}function r(){let V=!1,ve=null,ie=null,ce=null,Se=null,Fe=null,ze=null,xt=null,gt=null;return{setTest:function(et){V||(et?se(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(et){ve!==et&&!V&&(i.stencilMask(et),ve=et)},setFunc:function(et,Xt,ln){(ie!==et||ce!==Xt||Se!==ln)&&(i.stencilFunc(et,Xt,ln),ie=et,ce=Xt,Se=ln)},setOp:function(et,Xt,ln){(Fe!==et||ze!==Xt||xt!==ln)&&(i.stencilOp(et,Xt,ln),Fe=et,ze=Xt,xt=ln)},setLocked:function(et){V=et},setClear:function(et){gt!==et&&(i.clearStencil(et),gt=et)},reset:function(){V=!1,ve=null,ie=null,ce=null,Se=null,Fe=null,ze=null,xt=null,gt=null}}}const s=new t,o=new n,a=new r,x=new WeakMap,d=new WeakMap;let c={},l={},u=new WeakMap,f=[],E=null,m=!1,p=null,h=null,F=null,C=null,g=null,y=null,D=null,_=new Qe(0,0,0),T=0,B=!1,v=null,S=null,k=null,P=null,R=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(I)[1]),z=H>=1):I.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),z=H>=2);let te=null,Y={};const $=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Ae=new dt().fromArray($),G=new dt().fromArray(de);function re(V,ve,ie,ce){const Se=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(V,Fe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ie;ze++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ve+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Fe}const le={};le[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(qi),q(!1),me($a),se(i.CULL_FACE),w(Hn);function se(V){c[V]!==!0&&(i.enable(V),c[V]=!0)}function ue(V){c[V]!==!1&&(i.disable(V),c[V]=!1)}function Ee(V,ve){return l[V]!==ve?(i.bindFramebuffer(V,ve),l[V]=ve,V===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=ve),V===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function U(V,ve){let ie=f,ce=!1;if(V){ie=u.get(ve),ie===void 0&&(ie=[],u.set(ve,ie));const Se=V.textures;if(ie.length!==Se.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,ze=Se.length;Fe<ze;Fe++)ie[Fe]=i.COLOR_ATTACHMENT0+Fe;ie.length=Se.length,ce=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ie)}function L(V){return E!==V?(i.useProgram(V),E=V,!0):!1}const j={[ri]:i.FUNC_ADD,[ul]:i.FUNC_SUBTRACT,[hl]:i.FUNC_REVERSE_SUBTRACT};j[fl]=i.MIN,j[pl]=i.MAX;const xe={[El]:i.ZERO,[ml]:i.ONE,[gl]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[Dl]:i.SRC_ALPHA_SATURATE,[Bl]:i.DST_COLOR,[Al]:i.DST_ALPHA,[Cl]:i.ONE_MINUS_SRC_COLOR,[Do]:i.ONE_MINUS_SRC_ALPHA,[_l]:i.ONE_MINUS_DST_COLOR,[vl]:i.ONE_MINUS_DST_ALPHA,[Fl]:i.CONSTANT_COLOR,[yl]:i.ONE_MINUS_CONSTANT_COLOR,[Ml]:i.CONSTANT_ALPHA,[Sl]:i.ONE_MINUS_CONSTANT_ALPHA};function w(V,ve,ie,ce,Se,Fe,ze,xt,gt,et){if(V===Hn){m===!0&&(ue(i.BLEND),m=!1);return}if(m===!1&&(se(i.BLEND),m=!0),V!==dl){if(V!==p||et!==B){if((h!==ri||g!==ri)&&(i.blendEquation(i.FUNC_ADD),h=ri,g=ri),et)switch(V){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFunc(i.ONE,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ja:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}F=null,C=null,y=null,D=null,_.set(0,0,0),T=0,p=V,B=et}return}Se=Se||ve,Fe=Fe||ie,ze=ze||ce,(ve!==h||Se!==g)&&(i.blendEquationSeparate(j[ve],j[Se]),h=ve,g=Se),(ie!==F||ce!==C||Fe!==y||ze!==D)&&(i.blendFuncSeparate(xe[ie],xe[ce],xe[Fe],xe[ze]),F=ie,C=ce,y=Fe,D=ze),(xt.equals(_)===!1||gt!==T)&&(i.blendColor(xt.r,xt.g,xt.b,gt),_.copy(xt),T=gt),p=V,B=!1}function he(V,ve){V.side===vn?ue(i.CULL_FACE):se(i.CULL_FACE);let ie=V.side===Tt;ve&&(ie=!ie),q(ie),V.blending===Ni&&V.transparent===!1?w(Hn):w(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const ce=V.stencilWrite;a.setTest(ce),ce&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function me(V){V!==xl?(se(i.CULL_FACE),V!==S&&(V===$a?i.cullFace(i.BACK):V===cl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),S=V}function Z(V){V!==k&&(z&&i.lineWidth(V),k=V)}function pe(V,ve,ie){V?(se(i.POLYGON_OFFSET_FILL),(P!==ve||R!==ie)&&(i.polygonOffset(ve,ie),P=ve,R=ie)):ue(i.POLYGON_OFFSET_FILL)}function ae(V){V?se(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function b(V){V===void 0&&(V=i.TEXTURE0+N-1),te!==V&&(i.activeTexture(V),te=V)}function A(V,ve,ie){ie===void 0&&(te===null?ie=i.TEXTURE0+N-1:ie=te);let ce=Y[ie];ce===void 0&&(ce={type:void 0,texture:void 0},Y[ie]=ce),(ce.type!==V||ce.texture!==ve)&&(te!==ie&&(i.activeTexture(ie),te=ie),i.bindTexture(V,ve||le[V]),ce.type=V,ce.texture=ve)}function O(){const V=Y[te];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(V){Ae.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ae.copy(V))}function we(V){G.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),G.copy(V))}function We(V,ve){let ie=d.get(ve);ie===void 0&&(ie=new WeakMap,d.set(ve,ie));let ce=ie.get(V);ce===void 0&&(ce=i.getUniformBlockIndex(ve,V.name),ie.set(V,ce))}function Ue(V,ve){const ce=d.get(ve).get(V);x.get(ve)!==ce&&(i.uniformBlockBinding(ve,ce,V.__bindingPointIndex),x.set(ve,ce))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},te=null,Y={},l={},u=new WeakMap,f=[],E=null,m=!1,p=null,h=null,F=null,C=null,g=null,y=null,D=null,_=new Qe(0,0,0),T=0,B=!1,v=null,S=null,k=null,P=null,R=null,Ae.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:ue,bindFramebuffer:Ee,drawBuffers:U,useProgram:L,setBlending:w,setMaterial:he,setFlipSided:q,setCullFace:me,setLineWidth:Z,setPolygonOffset:pe,setScissorTest:ae,activeTexture:b,bindTexture:A,unbindTexture:O,compressedTexImage2D:ee,compressedTexImage3D:oe,texImage2D:Me,texImage3D:ke,updateUBOMapping:We,uniformBlockBinding:Ue,texStorage2D:qe,texStorage3D:fe,texSubImage2D:ne,texSubImage3D:be,compressedTexSubImage2D:Ce,compressedTexSubImage3D:De,scissor:Ie,viewport:we,reset:$e}}function G0(i,e,t,n){const r=Qp(n);switch(t){case _x:return i*e;case Fx:return i*e;case yx:return i*e*2;case Mx:return i*e/r.components*r.byteLength;case _a:return i*e/r.components*r.byteLength;case Sx:return i*e*2/r.components*r.byteLength;case Da:return i*e*2/r.components*r.byteLength;case Dx:return i*e*3/r.components*r.byteLength;case Zt:return i*e*4/r.components*r.byteLength;case Fa:return i*e*4/r.components*r.byteLength;case cs:case ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ds:case us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:case No:return Math.max(i,16)*Math.max(e,8)/4;case ko:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Oo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ea:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ta:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hs:case na:case ia:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wx:case ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sa:case oa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case yn:case Ax:return{byteLength:1,components:1};case _r:case vx:case Sr:return{byteLength:2,components:1};case va:case Ba:return{byteLength:2,components:4};case di:case Aa:case _n:return{byteLength:4,components:1};case Bx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function eE(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Xe,c=new WeakMap;let l;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(b,A){return f?new OffscreenCanvas(b,A):Dr("canvas")}function m(b,A,O){let ee=1;const oe=ae(b);if((oe.width>O||oe.height>O)&&(ee=O/Math.max(oe.width,oe.height)),ee<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ne=Math.floor(ee*oe.width),be=Math.floor(ee*oe.height);l===void 0&&(l=E(ne,be));const Ce=A?E(ne,be):l;return Ce.width=ne,Ce.height=be,Ce.getContext("2d").drawImage(b,0,0,ne,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ne+"x"+be+")."),Ce}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),b;return b}function p(b){return b.generateMipmaps}function h(b){i.generateMipmap(b)}function F(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(b,A,O,ee,oe=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ne=A;if(A===i.RED&&(O===i.FLOAT&&(ne=i.R32F),O===i.HALF_FLOAT&&(ne=i.R16F),O===i.UNSIGNED_BYTE&&(ne=i.R8)),A===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ne=i.R8UI),O===i.UNSIGNED_SHORT&&(ne=i.R16UI),O===i.UNSIGNED_INT&&(ne=i.R32UI),O===i.BYTE&&(ne=i.R8I),O===i.SHORT&&(ne=i.R16I),O===i.INT&&(ne=i.R32I)),A===i.RG&&(O===i.FLOAT&&(ne=i.RG32F),O===i.HALF_FLOAT&&(ne=i.RG16F),O===i.UNSIGNED_BYTE&&(ne=i.RG8)),A===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ne=i.RG8UI),O===i.UNSIGNED_SHORT&&(ne=i.RG16UI),O===i.UNSIGNED_INT&&(ne=i.RG32UI),O===i.BYTE&&(ne=i.RG8I),O===i.SHORT&&(ne=i.RG16I),O===i.INT&&(ne=i.RG32I)),A===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),O===i.UNSIGNED_INT&&(ne=i.RGB32UI),O===i.BYTE&&(ne=i.RGB8I),O===i.SHORT&&(ne=i.RGB16I),O===i.INT&&(ne=i.RGB32I)),A===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),O===i.UNSIGNED_INT&&(ne=i.RGBA32UI),O===i.BYTE&&(ne=i.RGBA8I),O===i.SHORT&&(ne=i.RGBA16I),O===i.INT&&(ne=i.RGBA32I)),A===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),A===i.RGBA){const be=oe?ys:Ye.getTransfer(ee);O===i.FLOAT&&(ne=i.RGBA32F),O===i.HALF_FLOAT&&(ne=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ne=be===tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(b,A){let O;return b?A===null||A===di||A===Ki?O=i.DEPTH24_STENCIL8:A===_n?O=i.DEPTH32F_STENCIL8:A===_r&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===di||A===Ki?O=i.DEPTH_COMPONENT24:A===_n?O=i.DEPTH_COMPONENT32F:A===_r&&(O=i.DEPTH_COMPONENT16),O}function y(b,A){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==Jt&&b.minFilter!==on?Math.log2(Math.max(A.width,A.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?A.mipmaps.length:1}function D(b){const A=b.target;A.removeEventListener("dispose",D),T(A),A.isVideoTexture&&c.delete(A)}function _(b){const A=b.target;A.removeEventListener("dispose",_),v(A)}function T(b){const A=n.get(b);if(A.__webglInit===void 0)return;const O=b.source,ee=u.get(O);if(ee){const oe=ee[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&B(b),Object.keys(ee).length===0&&u.delete(O)}n.remove(b)}function B(b){const A=n.get(b);i.deleteTexture(A.__webglTexture);const O=b.source,ee=u.get(O);delete ee[A.__cacheKey],o.memory.textures--}function v(b){const A=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let oe=0;oe<A.__webglFramebuffer[ee].length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[ee][oe]);else i.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const O=b.textures;for(let ee=0,oe=O.length;ee<oe;ee++){const ne=n.get(O[ee]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(O[ee])}n.remove(b)}let S=0;function k(){S=0}function P(){const b=S;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),S+=1,b}function R(b){const A=[];return A.push(b.wrapS),A.push(b.wrapT),A.push(b.wrapR||0),A.push(b.magFilter),A.push(b.minFilter),A.push(b.anisotropy),A.push(b.internalFormat),A.push(b.format),A.push(b.type),A.push(b.generateMipmaps),A.push(b.premultiplyAlpha),A.push(b.flipY),A.push(b.unpackAlignment),A.push(b.colorSpace),A.join()}function N(b,A){const O=n.get(b);if(b.isVideoTexture&&Z(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){const ee=b.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(O,b,A);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+A)}function z(b,A){const O=n.get(b);if(b.version>0&&O.__version!==b.version){G(O,b,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+A)}function H(b,A){const O=n.get(b);if(b.version>0&&O.__version!==b.version){G(O,b,A);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+A)}function I(b,A){const O=n.get(b);if(b.version>0&&O.__version!==b.version){re(O,b,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+A)}const te={[ai]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},Y={[Jt]:i.NEAREST,[Nl]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ks]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},$={[Gl]:i.NEVER,[Kl]:i.ALWAYS,[Wl]:i.LESS,[bx]:i.LEQUAL,[Xl]:i.EQUAL,[Yl]:i.GEQUAL,[ql]:i.GREATER,[$l]:i.NOTEQUAL};function de(b,A){if(A.type===_n&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===on||A.magFilter===ks||A.magFilter===Nr||A.magFilter===ci||A.minFilter===on||A.minFilter===ks||A.minFilter===Nr||A.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,te[A.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,te[A.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,te[A.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Y[A.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,$[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Jt||A.minFilter!==Nr&&A.minFilter!==ci||A.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(b,A){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,A.addEventListener("dispose",D));const ee=A.source;let oe=u.get(ee);oe===void 0&&(oe={},u.set(ee,oe));const ne=R(A);if(ne!==b.__cacheKey){oe[ne]===void 0&&(oe[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),oe[ne].usedTimes++;const be=oe[b.__cacheKey];be!==void 0&&(oe[b.__cacheKey].usedTimes--,be.usedTimes===0&&B(A)),b.__cacheKey=ne,b.__webglTexture=oe[ne].texture}return O}function G(b,A,O){let ee=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=i.TEXTURE_3D);const oe=Ae(b,A),ne=A.source;t.bindTexture(ee,b.__webglTexture,i.TEXTURE0+O);const be=n.get(ne);if(ne.version!==be.__version||oe===!0){t.activeTexture(i.TEXTURE0+O);const Ce=Ye.getPrimaries(Ye.workingColorSpace),De=A.colorSpace===On?null:Ye.getPrimaries(A.colorSpace),qe=A.colorSpace===On||Ce===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let fe=m(A.image,!1,r.maxTextureSize);fe=pe(A,fe);const Me=s.convert(A.format,A.colorSpace),ke=s.convert(A.type);let Ie=C(A.internalFormat,Me,ke,A.colorSpace,A.isVideoTexture);de(ee,A);let we;const We=A.mipmaps,Ue=A.isVideoTexture!==!0,$e=be.__version===void 0||oe===!0,V=ne.dataReady,ve=y(A,fe);if(A.isDepthTexture)Ie=g(A.format===ji,A.type),$e&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,Ie,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ie,fe.width,fe.height,0,Me,ke,null));else if(A.isDataTexture)if(We.length>0){Ue&&$e&&t.texStorage2D(i.TEXTURE_2D,ve,Ie,We[0].width,We[0].height);for(let ie=0,ce=We.length;ie<ce;ie++)we=We[ie],Ue?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,we.width,we.height,Me,ke,we.data):t.texImage2D(i.TEXTURE_2D,ie,Ie,we.width,we.height,0,Me,ke,we.data);A.generateMipmaps=!1}else Ue?($e&&t.texStorage2D(i.TEXTURE_2D,ve,Ie,fe.width,fe.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Me,ke,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Ie,fe.width,fe.height,0,Me,ke,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ue&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ie,We[0].width,We[0].height,fe.depth);for(let ie=0,ce=We.length;ie<ce;ie++)if(we=We[ie],A.format!==Zt)if(Me!==null)if(Ue){if(V)if(A.layerUpdates.size>0){const Se=G0(we.width,we.height,A.format,A.type);for(const Fe of A.layerUpdates){const ze=we.data.subarray(Fe*Se/we.data.BYTES_PER_ELEMENT,(Fe+1)*Se/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Fe,we.width,we.height,1,Me,ze)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,we.width,we.height,fe.depth,Me,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ie,we.width,we.height,fe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,we.width,we.height,fe.depth,Me,ke,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ie,we.width,we.height,fe.depth,0,Me,ke,we.data)}else{Ue&&$e&&t.texStorage2D(i.TEXTURE_2D,ve,Ie,We[0].width,We[0].height);for(let ie=0,ce=We.length;ie<ce;ie++)we=We[ie],A.format!==Zt?Me!==null?Ue?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,we.width,we.height,Me,we.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ie,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,we.width,we.height,Me,ke,we.data):t.texImage2D(i.TEXTURE_2D,ie,Ie,we.width,we.height,0,Me,ke,we.data)}else if(A.isDataArrayTexture)if(Ue){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ie,fe.width,fe.height,fe.depth),V)if(A.layerUpdates.size>0){const ie=G0(fe.width,fe.height,A.format,A.type);for(const ce of A.layerUpdates){const Se=fe.data.subarray(ce*ie/fe.data.BYTES_PER_ELEMENT,(ce+1)*ie/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,fe.width,fe.height,1,Me,ke,Se)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Me,ke,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,fe.width,fe.height,fe.depth,0,Me,ke,fe.data);else if(A.isData3DTexture)Ue?($e&&t.texStorage3D(i.TEXTURE_3D,ve,Ie,fe.width,fe.height,fe.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Me,ke,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,fe.width,fe.height,fe.depth,0,Me,ke,fe.data);else if(A.isFramebufferTexture){if($e)if(Ue)t.texStorage2D(i.TEXTURE_2D,ve,Ie,fe.width,fe.height);else{let ie=fe.width,ce=fe.height;for(let Se=0;Se<ve;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ie,ie,ce,0,Me,ke,null),ie>>=1,ce>>=1}}else if(We.length>0){if(Ue&&$e){const ie=ae(We[0]);t.texStorage2D(i.TEXTURE_2D,ve,Ie,ie.width,ie.height)}for(let ie=0,ce=We.length;ie<ce;ie++)we=We[ie],Ue?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Me,ke,we):t.texImage2D(i.TEXTURE_2D,ie,Ie,Me,ke,we);A.generateMipmaps=!1}else if(Ue){if($e){const ie=ae(fe);t.texStorage2D(i.TEXTURE_2D,ve,Ie,ie.width,ie.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ke,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ie,Me,ke,fe);p(A)&&h(ee),be.__version=ne.version,A.onUpdate&&A.onUpdate(A)}b.__version=A.version}function re(b,A,O){if(A.image.length!==6)return;const ee=Ae(b,A),oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);const ne=n.get(oe);if(oe.version!==ne.__version||ee===!0){t.activeTexture(i.TEXTURE0+O);const be=Ye.getPrimaries(Ye.workingColorSpace),Ce=A.colorSpace===On?null:Ye.getPrimaries(A.colorSpace),De=A.colorSpace===On||be===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const qe=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,Me=[];for(let ce=0;ce<6;ce++)!qe&&!fe?Me[ce]=m(A.image[ce],!0,r.maxCubemapSize):Me[ce]=fe?A.image[ce].image:A.image[ce],Me[ce]=pe(A,Me[ce]);const ke=Me[0],Ie=s.convert(A.format,A.colorSpace),we=s.convert(A.type),We=C(A.internalFormat,Ie,we,A.colorSpace),Ue=A.isVideoTexture!==!0,$e=ne.__version===void 0||ee===!0,V=oe.dataReady;let ve=y(A,ke);de(i.TEXTURE_CUBE_MAP,A);let ie;if(qe){Ue&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,We,ke.width,ke.height);for(let ce=0;ce<6;ce++){ie=Me[ce].mipmaps;for(let Se=0;Se<ie.length;Se++){const Fe=ie[Se];A.format!==Zt?Ie!==null?Ue?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,0,0,Fe.width,Fe.height,Ie,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,We,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,0,0,Fe.width,Fe.height,Ie,we,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se,We,Fe.width,Fe.height,0,Ie,we,Fe.data)}}}else{if(ie=A.mipmaps,Ue&&$e){ie.length>0&&ve++;const ce=ae(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,We,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(fe){Ue?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Me[ce].width,Me[ce].height,Ie,we,Me[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,We,Me[ce].width,Me[ce].height,0,Ie,we,Me[ce].data);for(let Se=0;Se<ie.length;Se++){const ze=ie[Se].image[ce].image;Ue?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,0,0,ze.width,ze.height,Ie,we,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,We,ze.width,ze.height,0,Ie,we,ze.data)}}else{Ue?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ie,we,Me[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,We,Ie,we,Me[ce]);for(let Se=0;Se<ie.length;Se++){const Fe=ie[Se];Ue?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,0,0,Ie,we,Fe.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Se+1,We,Ie,we,Fe.image[ce])}}}p(A)&&h(i.TEXTURE_CUBE_MAP),ne.__version=oe.version,A.onUpdate&&A.onUpdate(A)}b.__version=A.version}function le(b,A,O,ee,oe,ne){const be=s.convert(O.format,O.colorSpace),Ce=s.convert(O.type),De=C(O.internalFormat,be,Ce,O.colorSpace),qe=n.get(A),fe=n.get(O);if(fe.__renderTarget=A,!qe.__hasExternalTextures){const Me=Math.max(1,A.width>>ne),ke=Math.max(1,A.height>>ne);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ne,De,Me,ke,A.depth,0,be,Ce,null):t.texImage2D(oe,ne,De,Me,ke,0,be,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,oe,fe.__webglTexture,0,q(A)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,oe,fe.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(b,A,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),A.depthBuffer){const ee=A.depthTexture,oe=ee&&ee.isDepthTexture?ee.type:null,ne=g(A.stencilBuffer,oe),be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=q(A);me(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,ne,A.width,A.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,b)}else{const ee=A.textures;for(let oe=0;oe<ee.length;oe++){const ne=ee[oe],be=s.convert(ne.format,ne.colorSpace),Ce=s.convert(ne.type),De=C(ne.internalFormat,be,Ce,ne.colorSpace),qe=q(A);O&&me(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,De,A.width,A.height):me(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,De,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,De,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(b,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);const oe=ee.__webglTexture,ne=q(A);if(A.depthTexture.format===Oi)me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(A.depthTexture.format===ji)me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ee(b){const A=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==b.depthTexture){const ee=b.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){const oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",oe)};ee.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=ee}if(b.depthTexture&&!A.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");ue(A.__webglFramebuffer,b)}else if(O){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=i.createRenderbuffer(),se(A.__webglDepthbuffer[ee],b,!1);else{const oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),se(A.__webglDepthbuffer,b,!1);else{const ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function U(b,A,O){const ee=n.get(b);A!==void 0&&le(ee.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ee(b)}function L(b){const A=b.texture,O=n.get(b),ee=n.get(A);b.addEventListener("dispose",_);const oe=b.textures,ne=b.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=A.version,o.memory.textures++),ne){O.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(A.mipmaps&&A.mipmaps.length>0){O.__webglFramebuffer[Ce]=[];for(let De=0;De<A.mipmaps.length;De++)O.__webglFramebuffer[Ce][De]=i.createFramebuffer()}else O.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){O.__webglFramebuffer=[];for(let Ce=0;Ce<A.mipmaps.length;Ce++)O.__webglFramebuffer[Ce]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(be)for(let Ce=0,De=oe.length;Ce<De;Ce++){const qe=n.get(oe[Ce]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&me(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Ce=0;Ce<oe.length;Ce++){const De=oe[Ce];O.__webglColorRenderbuffer[Ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Ce]);const qe=s.convert(De.format,De.colorSpace),fe=s.convert(De.type),Me=C(De.internalFormat,qe,fe,De.colorSpace,b.isXRRenderTarget===!0),ke=q(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Me,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,O.__webglColorRenderbuffer[Ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),se(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),de(i.TEXTURE_CUBE_MAP,A);for(let Ce=0;Ce<6;Ce++)if(A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)le(O.__webglFramebuffer[Ce][De],b,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,De);else le(O.__webglFramebuffer[Ce],b,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);p(A)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let Ce=0,De=oe.length;Ce<De;Ce++){const qe=oe[Ce],fe=n.get(qe);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),de(i.TEXTURE_2D,qe),le(O.__webglFramebuffer,b,qe,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,0),p(qe)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Ce=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ee.__webglTexture),de(Ce,A),A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)le(O.__webglFramebuffer[De],b,A,i.COLOR_ATTACHMENT0,Ce,De);else le(O.__webglFramebuffer,b,A,i.COLOR_ATTACHMENT0,Ce,0);p(A)&&h(Ce),t.unbindTexture()}b.depthBuffer&&Ee(b)}function j(b){const A=b.textures;for(let O=0,ee=A.length;O<ee;O++){const oe=A[O];if(p(oe)){const ne=F(b),be=n.get(oe).__webglTexture;t.bindTexture(ne,be),h(ne),t.unbindTexture()}}}const xe=[],w=[];function he(b){if(b.samples>0){if(me(b)===!1){const A=b.textures,O=b.width,ee=b.height;let oe=i.COLOR_BUFFER_BIT;const ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(b),Ce=A.length>1;if(Ce)for(let De=0;De<A.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let De=0;De<A.length;De++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),Ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[De]);const qe=n.get(A[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,O,ee,0,0,O,ee,oe,i.NEAREST),x===!0&&(xe.length=0,w.length=0,xe.push(i.COLOR_ATTACHMENT0+De),b.depthBuffer&&b.resolveDepthBuffer===!1&&(xe.push(ne),w.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ce)for(let De=0;De<A.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,be.__webglColorRenderbuffer[De]);const qe=n.get(A[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&x){const A=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function q(b){return Math.min(r.maxSamples,b.samples)}function me(b){const A=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Z(b){const A=o.render.frame;c.get(b)!==A&&(c.set(b,A),b.update())}function pe(b,A){const O=b.colorSpace,ee=b.format,oe=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Qi&&O!==On&&(Ye.getTransfer(O)===tt?(ee!==Zt||oe!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),A}function ae(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(d.width=b.naturalWidth||b.width,d.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(d.width=b.displayWidth,d.height=b.displayHeight):(d.width=b.width,d.height=b.height),d}this.allocateTextureUnit=P,this.resetTextureUnits=k,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=I,this.rebindTextures=U,this.setupRenderTarget=L,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=le,this.useMultisampledRTT=me}function tE(i,e){function t(n,r=On){let s;const o=Ye.getTransfer(r);if(n===yn)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bx)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ax)return i.BYTE;if(n===vx)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===Aa)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===_x)return i.ALPHA;if(n===Dx)return i.RGB;if(n===Zt)return i.RGBA;if(n===Fx)return i.LUMINANCE;if(n===yx)return i.LUMINANCE_ALPHA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Mx)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===Sx)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===cs||n===ls||n===ds||n===us)if(o===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===cs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===cs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ds)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===us)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Io||n===Uo||n===No)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===zo||n===Ho)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Oo||n===zo)return o===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ho)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===$o||n===Yo||n===Ko||n===jo||n===Zo||n===Jo||n===Qo||n===ea||n===ta)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ko)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ea)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ta)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hs||n===na||n===ia)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===hs)return o===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===na)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ia)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wx||n===ra||n===sa||n===oa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===hs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ra)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class nE extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ss extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iE={type:"move"};class lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,x=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const m of e.hand.values()){const p=t.getJointPose(m,n),h=this._getHandJoint(d,m);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const c=d.joints["index-finger-tip"],l=d.joints["thumb-tip"],u=c.position.distanceTo(l.position),f=.02,E=.005;d.inputState.pinching&&u>f+E?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&u<=f-E&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(x.matrix.fromArray(s.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,s.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(s.linearVelocity)):x.hasLinearVelocity=!1,s.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(s.angularVelocity)):x.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iE)))}return a!==null&&(a.visible=r!==null),x!==null&&(x.visible=s!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ss;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sE=`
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

}`;class oE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new _t,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qn({vertexShader:rE,fragmentShader:sE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aE extends er{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",x=1,d=null,c=null,l=null,u=null,f=null,E=null;const m=new oE,p=t.getContextAttributes();let h=null,F=null;const C=[],g=[],y=new Xe;let D=null;const _=new Vt;_.viewport=new dt;const T=new Vt;T.viewport=new dt;const B=[_,T],v=new nE;let S=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let re=C[G];return re===void 0&&(re=new lo,C[G]=re),re.getTargetRaySpace()},this.getControllerGrip=function(G){let re=C[G];return re===void 0&&(re=new lo,C[G]=re),re.getGripSpace()},this.getHand=function(G){let re=C[G];return re===void 0&&(re=new lo,C[G]=re),re.getHandSpace()};function P(G){const re=g.indexOf(G.inputSource);if(re===-1)return;const le=C[re];le!==void 0&&(le.update(G.inputSource,G.frame,d||o),le.dispatchEvent({type:G.type,data:G.inputSource}))}function R(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",N);for(let G=0;G<C.length;G++){const re=g[G];re!==null&&(g[G]=null,C[G].disconnect(re))}S=null,k=null,m.reset(),e.setRenderTarget(h),f=null,u=null,l=null,r=null,F=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(G){d=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return l},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",R),r.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(y),r.renderState.layers===void 0){const re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),F=new ui(f.framebufferWidth,f.framebufferHeight,{format:Zt,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let re=null,le=null,se=null;p.depth&&(se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?ji:Oi,le=p.stencil?Ki:di);const ue={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};l=new XRWebGLBinding(r,t),u=l.createProjectionLayer(ue),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),F=new ui(u.textureWidth,u.textureHeight,{format:Zt,type:yn,depthTexture:new Gx(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(x),d=null,o=await r.requestReferenceSpace(a),Ae.setContext(r),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(G){for(let re=0;re<G.removed.length;re++){const le=G.removed[re],se=g.indexOf(le);se>=0&&(g[se]=null,C[se].disconnect(le))}for(let re=0;re<G.added.length;re++){const le=G.added[re];let se=g.indexOf(le);if(se===-1){for(let Ee=0;Ee<C.length;Ee++)if(Ee>=g.length){g.push(le),se=Ee;break}else if(g[Ee]===null){g[Ee]=le,se=Ee;break}if(se===-1)break}const ue=C[se];ue&&ue.connect(le)}}const z=new K,H=new K;function I(G,re,le){z.setFromMatrixPosition(re.matrixWorld),H.setFromMatrixPosition(le.matrixWorld);const se=z.distanceTo(H),ue=re.projectionMatrix.elements,Ee=le.projectionMatrix.elements,U=ue[14]/(ue[10]-1),L=ue[14]/(ue[10]+1),j=(ue[9]+1)/ue[5],xe=(ue[9]-1)/ue[5],w=(ue[8]-1)/ue[0],he=(Ee[8]+1)/Ee[0],q=U*w,me=U*he,Z=se/(-w+he),pe=Z*-w;if(re.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(pe),G.translateZ(Z),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ue[10]===-1)G.projectionMatrix.copy(re.projectionMatrix),G.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const ae=U+Z,b=L+Z,A=q-pe,O=me+(se-pe),ee=j*L/b*ae,oe=xe*L/b*ae;G.projectionMatrix.makePerspective(A,O,ee,oe,ae,b),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function te(G,re){re===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(re.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let re=G.near,le=G.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(le=m.depthFar)),v.near=T.near=_.near=re,v.far=T.far=_.far=le,(S!==v.near||k!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,k=v.far),_.layers.mask=G.layers.mask|2,T.layers.mask=G.layers.mask|4,v.layers.mask=_.layers.mask|T.layers.mask;const se=G.parent,ue=v.cameras;te(v,se);for(let Ee=0;Ee<ue.length;Ee++)te(ue[Ee],se);ue.length===2?I(v,_,T):v.projectionMatrix.copy(_.projectionMatrix),Y(G,v,se)};function Y(G,re,le){le===null?G.matrix.copy(re.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(re.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(re.projectionMatrix),G.projectionMatrixInverse.copy(re.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=xa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return x},this.setFoveation=function(G){x=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(v)};let $=null;function de(G,re){if(c=re.getViewerPose(d||o),E=re,c!==null){const le=c.views;f!==null&&(e.setRenderTargetFramebuffer(F,f.framebuffer),e.setRenderTarget(F));let se=!1;le.length!==v.cameras.length&&(v.cameras.length=0,se=!0);for(let Ee=0;Ee<le.length;Ee++){const U=le[Ee];let L=null;if(f!==null)L=f.getViewport(U);else{const xe=l.getViewSubImage(u,U);L=xe.viewport,Ee===0&&(e.setRenderTargetTextures(F,xe.colorTexture,u.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(F))}let j=B[Ee];j===void 0&&(j=new Vt,j.layers.enable(Ee),j.viewport=new dt,B[Ee]=j),j.matrix.fromArray(U.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(U.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(L.x,L.y,L.width,L.height),Ee===0&&(v.matrix.copy(j.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),se===!0&&v.cameras.push(j)}const ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")){const Ee=l.getDepthInformation(le[0]);Ee&&Ee.isValid&&Ee.texture&&m.init(e,Ee,r.renderState)}}for(let le=0;le<C.length;le++){const se=g[le],ue=C[le];se!==null&&ue!==void 0&&ue.update(se,re,d||o)}$&&$(G,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),E=null}const Ae=new Vx;Ae.setAnimationLoop(de),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}}const ei=new Mn,xE=new lt;function cE(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Nx(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,F,C,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),l(p,h)):h.isMeshPhongMaterial?(s(p,h),c(p,h)):h.isMeshStandardMaterial?(s(p,h),u(p,h),h.isMeshPhysicalMaterial&&f(p,h,g)):h.isMeshMatcapMaterial?(s(p,h),E(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),m(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?x(p,h,F,C):h.isSpriteMaterial?d(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Tt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Tt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const F=e.get(h),C=F.envMap,g=F.envMapRotation;C&&(p.envMap.value=C,ei.copy(g),ei.x*=-1,ei.y*=-1,ei.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),p.envMapRotation.value.setFromMatrix4(xE.makeRotationFromEuler(ei)),p.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function x(p,h,F,C){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*F,p.scale.value=C*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function l(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function u(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,F){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Tt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=F.texture,p.transmissionSamplerSize.value.set(F.width,F.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function E(p,h){h.matcap&&(p.matcap.value=h.matcap)}function m(p,h){const F=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(F.matrixWorld),p.nearDistance.value=F.shadow.camera.near,p.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function lE(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function x(F,C){const g=C.program;n.uniformBlockBinding(F,g)}function d(F,C){let g=r[F.id];g===void 0&&(E(F),g=c(F),r[F.id]=g,F.addEventListener("dispose",p));const y=C.program;n.updateUBOMapping(F,y);const D=e.render.frame;s[F.id]!==D&&(u(F),s[F.id]=D)}function c(F){const C=l();F.__bindingPointIndex=C;const g=i.createBuffer(),y=F.__size,D=F.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,g),g}function l(){for(let F=0;F<a;F++)if(o.indexOf(F)===-1)return o.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(F){const C=r[F.id],g=F.uniforms,y=F.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let D=0,_=g.length;D<_;D++){const T=Array.isArray(g[D])?g[D]:[g[D]];for(let B=0,v=T.length;B<v;B++){const S=T[B];if(f(S,D,B,y)===!0){const k=S.__offset,P=Array.isArray(S.value)?S.value:[S.value];let R=0;for(let N=0;N<P.length;N++){const z=P[N],H=m(z);typeof z=="number"||typeof z=="boolean"?(S.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,k+R,S.__data)):z.isMatrix3?(S.__data[0]=z.elements[0],S.__data[1]=z.elements[1],S.__data[2]=z.elements[2],S.__data[3]=0,S.__data[4]=z.elements[3],S.__data[5]=z.elements[4],S.__data[6]=z.elements[5],S.__data[7]=0,S.__data[8]=z.elements[6],S.__data[9]=z.elements[7],S.__data[10]=z.elements[8],S.__data[11]=0):(z.toArray(S.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(F,C,g,y){const D=F.value,_=C+"_"+g;if(y[_]===void 0)return typeof D=="number"||typeof D=="boolean"?y[_]=D:y[_]=D.clone(),!0;{const T=y[_];if(typeof D=="number"||typeof D=="boolean"){if(T!==D)return y[_]=D,!0}else if(T.equals(D)===!1)return T.copy(D),!0}return!1}function E(F){const C=F.uniforms;let g=0;const y=16;for(let _=0,T=C.length;_<T;_++){const B=Array.isArray(C[_])?C[_]:[C[_]];for(let v=0,S=B.length;v<S;v++){const k=B[v],P=Array.isArray(k.value)?k.value:[k.value];for(let R=0,N=P.length;R<N;R++){const z=P[R],H=m(z),I=g%y,te=I%H.boundary,Y=I+te;g+=te,Y!==0&&y-Y<H.storage&&(g+=y-Y),k.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=g,g+=H.storage}}}const D=g%y;return D>0&&(g+=y-D),F.__size=g,F.__cache={},this}function m(F){const C={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(C.boundary=4,C.storage=4):F.isVector2?(C.boundary=8,C.storage=8):F.isVector3||F.isColor?(C.boundary=16,C.storage=12):F.isVector4?(C.boundary=16,C.storage=16):F.isMatrix3?(C.boundary=48,C.storage=48):F.isMatrix4?(C.boundary=64,C.storage=64):F.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F),C}function p(F){const C=F.target;C.removeEventListener("dispose",p);const g=o.indexOf(C.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function h(){for(const F in r)i.deleteBuffer(r[F]);o=[],r={},s={}}return{bind:x,update:d,dispose:h}}class dE{constructor(e={}){const{canvas:t=Zl(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:d=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const E=new Uint32Array(4),m=new Int32Array(4);let p=null,h=null;const F=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=Vn,this.toneMappingExposure=1;const g=this;let y=!1,D=0,_=0,T=null,B=-1,v=null;const S=new dt,k=new dt;let P=null;const R=new Qe(0);let N=0,z=t.width,H=t.height,I=1,te=null,Y=null;const $=new dt(0,0,z,H),de=new dt(0,0,z,H);let Ae=!1;const G=new Hx;let re=!1,le=!1;const se=new lt,ue=new lt,Ee=new K,U=new dt,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function xe(){return T===null?I:1}let w=n;function he(M,W){return t.getContext(M,W)}try{const M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:x,preserveDrawingBuffer:d,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ca}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),w===null){const W="webgl2";if(w=he(W,M),w===null)throw he(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let q,me,Z,pe,ae,b,A,O,ee,oe,ne,be,Ce,De,qe,fe,Me,ke,Ie,we,We,Ue,$e,V;function ve(){q=new Ef(w),q.init(),Ue=new tE(w,q),me=new cf(w,q,e,Ue),Z=new Jp(w,q),me.reverseDepthBuffer&&u&&Z.buffers.depth.setReversed(!0),pe=new Cf(w),ae=new Up,b=new eE(w,q,Z,ae,me,Ue,pe),A=new df(g),O=new pf(g),ee=new Dd(w),$e=new af(w,ee),oe=new mf(w,ee,pe,$e),ne=new vf(w,oe,ee,pe),Ie=new Af(w,me,b),fe=new lf(ae),be=new Ip(g,A,O,q,me,$e,fe),Ce=new cE(g,ae),De=new Op,qe=new Xp(q),ke=new of(g,A,O,Z,ne,f,x),Me=new jp(g,ne,me),V=new lE(w,pe,me,Z),we=new xf(w,q,pe),We=new gf(w,q,pe),pe.programs=be.programs,g.capabilities=me,g.extensions=q,g.properties=ae,g.renderLists=De,g.shadowMap=Me,g.state=Z,g.info=pe}ve();const ie=new aE(g,w);this.xr=ie,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const M=q.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=q.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(M){M!==void 0&&(I=M,this.setSize(z,H,!1))},this.getSize=function(M){return M.set(z,H)},this.setSize=function(M,W,J=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=M,H=W,t.width=Math.floor(M*I),t.height=Math.floor(W*I),J===!0&&(t.style.width=M+"px",t.style.height=W+"px"),this.setViewport(0,0,M,W)},this.getDrawingBufferSize=function(M){return M.set(z*I,H*I).floor()},this.setDrawingBufferSize=function(M,W,J){z=M,H=W,I=J,t.width=Math.floor(M*J),t.height=Math.floor(W*J),this.setViewport(0,0,M,W)},this.getCurrentViewport=function(M){return M.copy(S)},this.getViewport=function(M){return M.copy($)},this.setViewport=function(M,W,J,Q){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,W,J,Q),Z.viewport(S.copy($).multiplyScalar(I).round())},this.getScissor=function(M){return M.copy(de)},this.setScissor=function(M,W,J,Q){M.isVector4?de.set(M.x,M.y,M.z,M.w):de.set(M,W,J,Q),Z.scissor(k.copy(de).multiplyScalar(I).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(M){Z.setScissorTest(Ae=M)},this.setOpaqueSort=function(M){te=M},this.setTransparentSort=function(M){Y=M},this.getClearColor=function(M){return M.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(M=!0,W=!0,J=!0){let Q=0;if(M){let X=!1;if(T!==null){const ge=T.texture.format;X=ge===Fa||ge===Da||ge===_a}if(X){const ge=T.texture.type,ye=ge===yn||ge===di||ge===_r||ge===Ki||ge===va||ge===Ba,Te=ke.getClearColor(),Pe=ke.getClearAlpha(),Ne=Te.r,He=Te.g,Re=Te.b;ye?(E[0]=Ne,E[1]=He,E[2]=Re,E[3]=Pe,w.clearBufferuiv(w.COLOR,0,E)):(m[0]=Ne,m[1]=He,m[2]=Re,m[3]=Pe,w.clearBufferiv(w.COLOR,0,m))}else Q|=w.COLOR_BUFFER_BIT}W&&(Q|=w.DEPTH_BUFFER_BIT),J&&(Q|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),De.dispose(),qe.dispose(),ae.dispose(),A.dispose(),O.dispose(),ne.dispose(),$e.dispose(),V.dispose(),be.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ia),ie.removeEventListener("sessionend",Ua),Yn.stop()};function ce(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const M=pe.autoReset,W=Me.enabled,J=Me.autoUpdate,Q=Me.needsUpdate,X=Me.type;ve(),pe.autoReset=M,Me.enabled=W,Me.autoUpdate=J,Me.needsUpdate=Q,Me.type=X}function Fe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ze(M){const W=M.target;W.removeEventListener("dispose",ze),xt(W)}function xt(M){gt(M),ae.remove(M)}function gt(M){const W=ae.get(M).programs;W!==void 0&&(W.forEach(function(J){be.releaseProgram(J)}),M.isShaderMaterial&&be.releaseShaderCache(M))}this.renderBufferDirect=function(M,W,J,Q,X,ge){W===null&&(W=L);const ye=X.isMesh&&X.matrixWorld.determinant()<0,Te=Ec(M,W,J,Q,X);Z.setMaterial(Q,ye);let Pe=J.index,Ne=1;if(Q.wireframe===!0){if(Pe=oe.getWireframeAttribute(J),Pe===void 0)return;Ne=2}const He=J.drawRange,Re=J.attributes.position;let je=He.start*Ne,it=(He.start+He.count)*Ne;ge!==null&&(je=Math.max(je,ge.start*Ne),it=Math.min(it,(ge.start+ge.count)*Ne)),Pe!==null?(je=Math.max(je,0),it=Math.min(it,Pe.count)):Re!=null&&(je=Math.max(je,0),it=Math.min(it,Re.count));const rt=it-je;if(rt<0||rt===1/0)return;$e.setup(X,Q,Te,J,Pe);let St,Ze=we;if(Pe!==null&&(St=ee.get(Pe),Ze=We,Ze.setIndex(St)),X.isMesh)Q.wireframe===!0?(Z.setLineWidth(Q.wireframeLinewidth*xe()),Ze.setMode(w.LINES)):Ze.setMode(w.TRIANGLES);else if(X.isLine){let Le=Q.linewidth;Le===void 0&&(Le=1),Z.setLineWidth(Le*xe()),X.isLineSegments?Ze.setMode(w.LINES):X.isLineLoop?Ze.setMode(w.LINE_LOOP):Ze.setMode(w.LINE_STRIP)}else X.isPoints?Ze.setMode(w.POINTS):X.isSprite&&Ze.setMode(w.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ze.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))Ze.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Le=X._multiDrawStarts,dn=X._multiDrawCounts,Je=X._multiDrawCount,qt=Pe?ee.get(Pe).bytesPerElement:1,fi=ae.get(Q).currentProgram.getUniforms();for(let Rt=0;Rt<Je;Rt++)fi.setValue(w,"_gl_DrawID",Rt),Ze.render(Le[Rt]/qt,dn[Rt])}else if(X.isInstancedMesh)Ze.renderInstances(je,rt,X.count);else if(J.isInstancedBufferGeometry){const Le=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,dn=Math.min(J.instanceCount,Le);Ze.renderInstances(je,rt,dn)}else Ze.render(je,rt)};function et(M,W,J){M.transparent===!0&&M.side===vn&&M.forceSinglePass===!1?(M.side=Tt,M.needsUpdate=!0,kr(M,W,J),M.side=Xn,M.needsUpdate=!0,kr(M,W,J),M.side=vn):kr(M,W,J)}this.compile=function(M,W,J=null){J===null&&(J=M),h=qe.get(J),h.init(W),C.push(h),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),M!==J&&M.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();const Q=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ge=X.material;if(ge)if(Array.isArray(ge))for(let ye=0;ye<ge.length;ye++){const Te=ge[ye];et(Te,J,X),Q.add(Te)}else et(ge,J,X),Q.add(ge)}),C.pop(),h=null,Q},this.compileAsync=function(M,W,J=null){const Q=this.compile(M,W,J);return new Promise(X=>{function ge(){if(Q.forEach(function(ye){ae.get(ye).currentProgram.isReady()&&Q.delete(ye)}),Q.size===0){X(M);return}setTimeout(ge,10)}q.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Xt=null;function ln(M){Xt&&Xt(M)}function Ia(){Yn.stop()}function Ua(){Yn.start()}const Yn=new Vx;Yn.setAnimationLoop(ln),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(M){Xt=M,ie.setAnimationLoop(M),M===null?Yn.stop():Yn.start()},ie.addEventListener("sessionstart",Ia),ie.addEventListener("sessionend",Ua),this.render=function(M,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(W),W=ie.getCamera()),M.isScene===!0&&M.onBeforeRender(g,M,W,T),h=qe.get(M,C.length),h.init(W),C.push(h),ue.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G.setFromProjectionMatrix(ue),le=this.localClippingEnabled,re=fe.init(this.clippingPlanes,le),p=De.get(M,F.length),p.init(),F.push(p),ie.enabled===!0&&ie.isPresenting===!0){const ge=g.xr.getDepthSensingMesh();ge!==null&&ws(ge,W,-1/0,g.sortObjects)}ws(M,W,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(te,Y),j=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,j&&ke.addToRenderList(p,M),this.info.render.frame++,re===!0&&fe.beginShadows();const J=h.state.shadowsArray;Me.render(J,M,W),re===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=p.opaque,X=p.transmissive;if(h.setupLights(),W.isArrayCamera){const ge=W.cameras;if(X.length>0)for(let ye=0,Te=ge.length;ye<Te;ye++){const Pe=ge[ye];Oa(Q,X,M,Pe)}j&&ke.render(M);for(let ye=0,Te=ge.length;ye<Te;ye++){const Pe=ge[ye];Na(p,M,Pe,Pe.viewport)}}else X.length>0&&Oa(Q,X,M,W),j&&ke.render(M),Na(p,M,W);T!==null&&(b.updateMultisampleRenderTarget(T),b.updateRenderTargetMipmap(T)),M.isScene===!0&&M.onAfterRender(g,M,W),$e.resetDefaultState(),B=-1,v=null,C.pop(),C.length>0?(h=C[C.length-1],re===!0&&fe.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,F.pop(),F.length>0?p=F[F.length-1]:p=null};function ws(M,W,J,Q){if(M.visible===!1)return;if(M.layers.test(W.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(W);else if(M.isLight)h.pushLight(M),M.castShadow&&h.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||G.intersectsSprite(M)){Q&&U.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ue);const ye=ne.update(M),Te=M.material;Te.visible&&p.push(M,ye,Te,J,U.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||G.intersectsObject(M))){const ye=ne.update(M),Te=M.material;if(Q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),U.copy(M.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),U.copy(ye.boundingSphere.center)),U.applyMatrix4(M.matrixWorld).applyMatrix4(ue)),Array.isArray(Te)){const Pe=ye.groups;for(let Ne=0,He=Pe.length;Ne<He;Ne++){const Re=Pe[Ne],je=Te[Re.materialIndex];je&&je.visible&&p.push(M,ye,je,J,U.z,Re)}}else Te.visible&&p.push(M,ye,Te,J,U.z,null)}}const ge=M.children;for(let ye=0,Te=ge.length;ye<Te;ye++)ws(ge[ye],W,J,Q)}function Na(M,W,J,Q){const X=M.opaque,ge=M.transmissive,ye=M.transparent;h.setupLightsView(J),re===!0&&fe.setGlobalState(g.clippingPlanes,J),Q&&Z.viewport(S.copy(Q)),X.length>0&&Lr(X,W,J),ge.length>0&&Lr(ge,W,J),ye.length>0&&Lr(ye,W,J),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Oa(M,W,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Q.id]===void 0&&(h.state.transmissionRenderTarget[Q.id]=new ui(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Sr:yn,minFilter:ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const ge=h.state.transmissionRenderTarget[Q.id],ye=Q.viewport||S;ge.setSize(ye.z,ye.w);const Te=g.getRenderTarget();g.setRenderTarget(ge),g.getClearColor(R),N=g.getClearAlpha(),N<1&&g.setClearColor(16777215,.5),g.clear(),j&&ke.render(J);const Pe=g.toneMapping;g.toneMapping=Vn;const Ne=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),h.setupLightsView(Q),re===!0&&fe.setGlobalState(g.clippingPlanes,Q),Lr(M,J,Q),b.updateMultisampleRenderTarget(ge),b.updateRenderTargetMipmap(ge),q.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Re=0,je=W.length;Re<je;Re++){const it=W[Re],rt=it.object,St=it.geometry,Ze=it.material,Le=it.group;if(Ze.side===vn&&rt.layers.test(Q.layers)){const dn=Ze.side;Ze.side=Tt,Ze.needsUpdate=!0,za(rt,J,Q,St,Ze,Le),Ze.side=dn,Ze.needsUpdate=!0,He=!0}}He===!0&&(b.updateMultisampleRenderTarget(ge),b.updateRenderTargetMipmap(ge))}g.setRenderTarget(Te),g.setClearColor(R,N),Ne!==void 0&&(Q.viewport=Ne),g.toneMapping=Pe}function Lr(M,W,J){const Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ge=M.length;X<ge;X++){const ye=M[X],Te=ye.object,Pe=ye.geometry,Ne=Q===null?ye.material:Q,He=ye.group;Te.layers.test(J.layers)&&za(Te,W,J,Pe,Ne,He)}}function za(M,W,J,Q,X,ge){M.onBeforeRender(g,W,J,Q,X,ge),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(g,W,J,Q,M,ge),X.transparent===!0&&X.side===vn&&X.forceSinglePass===!1?(X.side=Tt,X.needsUpdate=!0,g.renderBufferDirect(J,W,Q,X,M,ge),X.side=Xn,X.needsUpdate=!0,g.renderBufferDirect(J,W,Q,X,M,ge),X.side=vn):g.renderBufferDirect(J,W,Q,X,M,ge),M.onAfterRender(g,W,J,Q,X,ge)}function kr(M,W,J){W.isScene!==!0&&(W=L);const Q=ae.get(M),X=h.state.lights,ge=h.state.shadowsArray,ye=X.state.version,Te=be.getParameters(M,X.state,ge,W,J),Pe=be.getProgramCacheKey(Te);let Ne=Q.programs;Q.environment=M.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(M.isMeshStandardMaterial?O:A).get(M.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&M.envMap===null?W.environmentRotation:M.envMapRotation,Ne===void 0&&(M.addEventListener("dispose",ze),Ne=new Map,Q.programs=Ne);let He=Ne.get(Pe);if(He!==void 0){if(Q.currentProgram===He&&Q.lightsStateVersion===ye)return Va(M,Te),He}else Te.uniforms=be.getUniforms(M),M.onBeforeCompile(Te,g),He=be.acquireProgram(Te,Pe),Ne.set(Pe,He),Q.uniforms=Te.uniforms;const Re=Q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Re.clippingPlanes=fe.uniform),Va(M,Te),Q.needsLights=gc(M),Q.lightsStateVersion=ye,Q.needsLights&&(Re.ambientLightColor.value=X.state.ambient,Re.lightProbe.value=X.state.probe,Re.directionalLights.value=X.state.directional,Re.directionalLightShadows.value=X.state.directionalShadow,Re.spotLights.value=X.state.spot,Re.spotLightShadows.value=X.state.spotShadow,Re.rectAreaLights.value=X.state.rectArea,Re.ltc_1.value=X.state.rectAreaLTC1,Re.ltc_2.value=X.state.rectAreaLTC2,Re.pointLights.value=X.state.point,Re.pointLightShadows.value=X.state.pointShadow,Re.hemisphereLights.value=X.state.hemi,Re.directionalShadowMap.value=X.state.directionalShadowMap,Re.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Re.spotShadowMap.value=X.state.spotShadowMap,Re.spotLightMatrix.value=X.state.spotLightMatrix,Re.spotLightMap.value=X.state.spotLightMap,Re.pointShadowMap.value=X.state.pointShadowMap,Re.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=He,Q.uniformsList=null,He}function Ha(M){if(M.uniformsList===null){const W=M.currentProgram.getUniforms();M.uniformsList=fs.seqWithValue(W.seq,M.uniforms)}return M.uniformsList}function Va(M,W){const J=ae.get(M);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Ec(M,W,J,Q,X){W.isScene!==!0&&(W=L),b.resetTextureUnits();const ge=W.fog,ye=Q.isMeshStandardMaterial?W.environment:null,Te=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Qi,Pe=(Q.isMeshStandardMaterial?O:A).get(Q.envMap||ye),Ne=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,He=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Re=!!J.morphAttributes.position,je=!!J.morphAttributes.normal,it=!!J.morphAttributes.color;let rt=Vn;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(rt=g.toneMapping);const St=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ze=St!==void 0?St.length:0,Le=ae.get(Q),dn=h.state.lights;if(re===!0&&(le===!0||M!==v)){const Ot=M===v&&Q.id===B;fe.setState(Q,M,Ot)}let Je=!1;Q.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==dn.state.version||Le.outputColorSpace!==Te||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==Pe||Q.fog===!0&&Le.fog!==ge||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==fe.numPlanes||Le.numIntersection!==fe.numIntersection)||Le.vertexAlphas!==Ne||Le.vertexTangents!==He||Le.morphTargets!==Re||Le.morphNormals!==je||Le.morphColors!==it||Le.toneMapping!==rt||Le.morphTargetsCount!==Ze)&&(Je=!0):(Je=!0,Le.__version=Q.version);let qt=Le.currentProgram;Je===!0&&(qt=kr(Q,W,X));let fi=!1,Rt=!1,sr=!1;const st=qt.getUniforms(),tn=Le.uniforms;if(Z.useProgram(qt.program)&&(fi=!0,Rt=!0,sr=!0),Q.id!==B&&(B=Q.id,Rt=!0),fi||v!==M){Z.buffers.depth.getReversed()?(se.copy(M.projectionMatrix),Ql(se),ed(se),st.setValue(w,"projectionMatrix",se)):st.setValue(w,"projectionMatrix",M.projectionMatrix),st.setValue(w,"viewMatrix",M.matrixWorldInverse);const wn=st.map.cameraPosition;wn!==void 0&&wn.setValue(w,Ee.setFromMatrixPosition(M.matrixWorld)),me.logarithmicDepthBuffer&&st.setValue(w,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&st.setValue(w,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,Rt=!0,sr=!0)}if(X.isSkinnedMesh){st.setOptional(w,X,"bindMatrix"),st.setOptional(w,X,"bindMatrixInverse");const Ot=X.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),st.setValue(w,"boneTexture",Ot.boneTexture,b))}X.isBatchedMesh&&(st.setOptional(w,X,"batchingTexture"),st.setValue(w,"batchingTexture",X._matricesTexture,b),st.setOptional(w,X,"batchingIdTexture"),st.setValue(w,"batchingIdTexture",X._indirectTexture,b),st.setOptional(w,X,"batchingColorTexture"),X._colorsTexture!==null&&st.setValue(w,"batchingColorTexture",X._colorsTexture,b));const or=J.morphAttributes;if((or.position!==void 0||or.normal!==void 0||or.color!==void 0)&&Ie.update(X,J,qt),(Rt||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,st.setValue(w,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(tn.envMap.value=Pe,tn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(tn.envMapIntensity.value=W.environmentIntensity),Rt&&(st.setValue(w,"toneMappingExposure",g.toneMappingExposure),Le.needsLights&&mc(tn,sr),ge&&Q.fog===!0&&Ce.refreshFogUniforms(tn,ge),Ce.refreshMaterialUniforms(tn,Q,I,H,h.state.transmissionRenderTarget[M.id]),fs.upload(w,Ha(Le),tn,b)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(fs.upload(w,Ha(Le),tn,b),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&st.setValue(w,"center",X.center),st.setValue(w,"modelViewMatrix",X.modelViewMatrix),st.setValue(w,"normalMatrix",X.normalMatrix),st.setValue(w,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Ot=Q.uniformsGroups;for(let wn=0,bn=Ot.length;wn<bn;wn++){const Ga=Ot[wn];V.update(Ga,qt),V.bind(Ga,qt)}}return qt}function mc(M,W){M.ambientLightColor.needsUpdate=W,M.lightProbe.needsUpdate=W,M.directionalLights.needsUpdate=W,M.directionalLightShadows.needsUpdate=W,M.pointLights.needsUpdate=W,M.pointLightShadows.needsUpdate=W,M.spotLights.needsUpdate=W,M.spotLightShadows.needsUpdate=W,M.rectAreaLights.needsUpdate=W,M.hemisphereLights.needsUpdate=W}function gc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(M,W,J){ae.get(M.texture).__webglTexture=W,ae.get(M.depthTexture).__webglTexture=J;const Q=ae.get(M);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,W){const J=ae.get(M);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(M,W=0,J=0){T=M,D=W,_=J;let Q=!0,X=null,ge=!1,ye=!1;if(M){const Pe=ae.get(M);if(Pe.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(w.FRAMEBUFFER,null),Q=!1;else if(Pe.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(Pe.__hasExternalTextures)b.rebindTextures(M,ae.get(M.texture).__webglTexture,ae.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Re=M.depthTexture;if(Pe.__boundDepthTexture!==Re){if(Re!==null&&ae.has(Re)&&(M.width!==Re.image.width||M.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}const Ne=M.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ye=!0);const He=ae.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(He[W])?X=He[W][J]:X=He[W],ge=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?X=ae.get(M).__webglMultisampledFramebuffer:Array.isArray(He)?X=He[J]:X=He,S.copy(M.viewport),k.copy(M.scissor),P=M.scissorTest}else S.copy($).multiplyScalar(I).floor(),k.copy(de).multiplyScalar(I).floor(),P=Ae;if(Z.bindFramebuffer(w.FRAMEBUFFER,X)&&Q&&Z.drawBuffers(M,X),Z.viewport(S),Z.scissor(k),Z.setScissorTest(P),ge){const Pe=ae.get(M.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,J)}else if(ye){const Pe=ae.get(M.texture),Ne=W||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Pe.__webglTexture,J||0,Ne)}B=-1},this.readRenderTargetPixels=function(M,W,J,Q,X,ge,ye){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ae.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){Z.bindFramebuffer(w.FRAMEBUFFER,Te);try{const Pe=M.texture,Ne=Pe.format,He=Pe.type;if(!me.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=M.width-Q&&J>=0&&J<=M.height-X&&w.readPixels(W,J,Q,X,Ue.convert(Ne),Ue.convert(He),ge)}finally{const Pe=T!==null?ae.get(T).__webglFramebuffer:null;Z.bindFramebuffer(w.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(M,W,J,Q,X,ge,ye){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ae.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){const Pe=M.texture,Ne=Pe.format,He=Pe.type;if(!me.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=M.width-Q&&J>=0&&J<=M.height-X){Z.bindFramebuffer(w.FRAMEBUFFER,Te);const Re=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Re),w.bufferData(w.PIXEL_PACK_BUFFER,ge.byteLength,w.STREAM_READ),w.readPixels(W,J,Q,X,Ue.convert(Ne),Ue.convert(He),0);const je=T!==null?ae.get(T).__webglFramebuffer:null;Z.bindFramebuffer(w.FRAMEBUFFER,je);const it=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Jl(w,it,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Re),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ge),w.deleteBuffer(Re),w.deleteSync(it),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,W=null,J=0){M.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1]);const Q=Math.pow(2,-J),X=Math.floor(M.image.width*Q),ge=Math.floor(M.image.height*Q),ye=W!==null?W.x:0,Te=W!==null?W.y:0;b.setTexture2D(M,0),w.copyTexSubImage2D(w.TEXTURE_2D,J,0,0,ye,Te,X,ge),Z.unbindTexture()},this.copyTextureToTexture=function(M,W,J=null,Q=null,X=0){M.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,M=arguments[1],W=arguments[2],X=arguments[3]||0,J=null);let ge,ye,Te,Pe,Ne,He,Re,je,it;const rt=M.isCompressedTexture?M.mipmaps[X]:M.image;J!==null?(ge=J.max.x-J.min.x,ye=J.max.y-J.min.y,Te=J.isBox3?J.max.z-J.min.z:1,Pe=J.min.x,Ne=J.min.y,He=J.isBox3?J.min.z:0):(ge=rt.width,ye=rt.height,Te=rt.depth||1,Pe=0,Ne=0,He=0),Q!==null?(Re=Q.x,je=Q.y,it=Q.z):(Re=0,je=0,it=0);const St=Ue.convert(W.format),Ze=Ue.convert(W.type);let Le;W.isData3DTexture?(b.setTexture3D(W,0),Le=w.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(b.setTexture2DArray(W,0),Le=w.TEXTURE_2D_ARRAY):(b.setTexture2D(W,0),Le=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,W.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,W.unpackAlignment);const dn=w.getParameter(w.UNPACK_ROW_LENGTH),Je=w.getParameter(w.UNPACK_IMAGE_HEIGHT),qt=w.getParameter(w.UNPACK_SKIP_PIXELS),fi=w.getParameter(w.UNPACK_SKIP_ROWS),Rt=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,rt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,rt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Pe),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ne),w.pixelStorei(w.UNPACK_SKIP_IMAGES,He);const sr=M.isDataArrayTexture||M.isData3DTexture,st=W.isDataArrayTexture||W.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const tn=ae.get(M),or=ae.get(W),Ot=ae.get(tn.__renderTarget),wn=ae.get(or.__renderTarget);Z.bindFramebuffer(w.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let bn=0;bn<Te;bn++)sr&&w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ae.get(M).__webglTexture,X,He+bn),M.isDepthTexture?(st&&w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ae.get(W).__webglTexture,X,it+bn),w.blitFramebuffer(Pe,Ne,ge,ye,Re,je,ge,ye,w.DEPTH_BUFFER_BIT,w.NEAREST)):st?w.copyTexSubImage3D(Le,X,Re,je,it+bn,Pe,Ne,ge,ye):w.copyTexSubImage2D(Le,X,Re,je,it+bn,Pe,Ne,ge,ye);Z.bindFramebuffer(w.READ_FRAMEBUFFER,null),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else st?M.isDataTexture||M.isData3DTexture?w.texSubImage3D(Le,X,Re,je,it,ge,ye,Te,St,Ze,rt.data):W.isCompressedArrayTexture?w.compressedTexSubImage3D(Le,X,Re,je,it,ge,ye,Te,St,rt.data):w.texSubImage3D(Le,X,Re,je,it,ge,ye,Te,St,Ze,rt):M.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,X,Re,je,ge,ye,St,Ze,rt.data):M.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,X,Re,je,rt.width,rt.height,St,rt.data):w.texSubImage2D(w.TEXTURE_2D,X,Re,je,ge,ye,St,Ze,rt);w.pixelStorei(w.UNPACK_ROW_LENGTH,dn),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Je),w.pixelStorei(w.UNPACK_SKIP_PIXELS,qt),w.pixelStorei(w.UNPACK_SKIP_ROWS,fi),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Rt),X===0&&W.generateMipmaps&&w.generateMipmap(Le),Z.unbindTexture()},this.copyTextureToTexture3D=function(M,W,J=null,Q=null,X=0){return M.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,M=arguments[2],W=arguments[3],X=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,W,J,Q,X)},this.initRenderTarget=function(M){ae.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),Z.unbindTexture()},this.resetState=function(){D=0,_=0,T=null,Z.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}class uE extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=aa,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dt=new K;class As{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new As(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class la extends Tr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let wi;const dr=new K,bi=new K,Ti=new K,Pi=new Xe,ur=new Xe,Yx=new lt,os=new K,hr=new K,as=new K,W0=new Xe,uo=new Xe,X0=new Xe;class q0 extends Pt{constructor(e=new la){if(super(),this.isSprite=!0,this.type="Sprite",wi===void 0){wi=new Sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hE(t,5);wi.setIndex([0,1,2,0,2,3]),wi.setAttribute("position",new As(n,3,0,!1)),wi.setAttribute("uv",new As(n,2,3,!1))}this.geometry=wi,this.material=e,this.center=new Xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bi.setFromMatrixScale(this.matrixWorld),Yx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ti.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bi.multiplyScalar(-Ti.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;xs(os.set(-.5,-.5,0),Ti,o,bi,r,s),xs(hr.set(.5,-.5,0),Ti,o,bi,r,s),xs(as.set(.5,.5,0),Ti,o,bi,r,s),W0.set(0,0),uo.set(1,0),X0.set(1,1);let a=e.ray.intersectTriangle(os,hr,as,!1,dr);if(a===null&&(xs(hr.set(-.5,.5,0),Ti,o,bi,r,s),uo.set(0,1),a=e.ray.intersectTriangle(os,as,hr,!1,dr),a===null))return;const x=e.ray.origin.distanceTo(dr);x<e.near||x>e.far||t.push({distance:x,point:dr.clone(),uv:Wt.getInterpolation(dr,os,hr,as,W0,uo,X0,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function xs(i,e,t,n,r,s){Pi.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ur.x=s*Pi.x-r*Pi.y,ur.y=r*Pi.x+s*Pi.y):ur.copy(Pi),i.copy(e),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(Yx)}class fE extends _t{constructor(e,t,n,r,s,o,a,x,d){super(e,t,n,r,s,o,a,x,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wa extends Sn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],x=[],d=new K,c=new Xe;o.push(0,0,0),a.push(0,0,1),x.push(.5,.5);for(let l=0,u=3;l<=t;l++,u+=3){const f=n+l/t*r;d.x=e*Math.cos(f),d.y=e*Math.sin(f),o.push(d.x,d.y,d.z),a.push(0,0,1),c.x=(o[u]/e+1)/2,c.y=(o[u+1]/e+1)/2,x.push(c.x,c.y)}for(let l=1;l<=t;l++)s.push(l,l+1,0);this.setIndex(s),this.setAttribute("position",new an(o,3)),this.setAttribute("normal",new an(a,3)),this.setAttribute("uv",new an(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}const $0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class pE{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,x;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){a++,s===!1&&r.onStart!==void 0&&r.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return x?x(c):c},this.setURLModifier=function(c){return x=c,this},this.addHandler=function(c,l){return d.push(c,l),this},this.removeHandler=function(c){const l=d.indexOf(c);return l!==-1&&d.splice(l,2),this},this.getHandler=function(c){for(let l=0,u=d.length;l<u;l+=2){const f=d[l],E=d[l+1];if(f.global&&(f.lastIndex=0),f.test(c))return E}return null}}}const EE=new pE;class ba{constructor(e){this.manager=e!==void 0?e:EE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ba.DEFAULT_MATERIAL_NAME="__DEFAULT";class mE extends ba{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=$0.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=Dr("img");function x(){c(),$0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(l){c(),r&&r(l),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",x,!1),a.removeEventListener("error",d,!1)}return a.addEventListener("load",x,!1),a.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class gE extends ba{constructor(e){super(e)}load(e,t,n,r){const s=new _t,o=new mE(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}const Y0=new lt;class CE{constructor(e,t,n=0,r=1/0){this.ray=new Lx(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Y0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Y0),this}intersectObject(e,t=!0,n=[]){return da(e,this,n,t),n.sort(K0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)da(e[r],this,n,t);return n.sort(K0),n}}function K0(i,e){return i.distance-e.distance}function da(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)da(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ca}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ca);const AE={被黏住的雲:"c-cloud",麻糬的搗杵:"c-mallet",閃亮的細毛:"c-hairs",五顆星球的細毛:"c-hairs",有牙印的扳手:"c-wrench",插在機器上的星髓:"c-battery",臉頰裡的糖果:"c-candy",管線上的細毛:"c-pipe",青色的圍巾:"c-scarf",用星髓加熱的烤箱:"c-oven",抖抖的腳印:"c-dogprints",避雷針上的細毛:"c-rod",井裡的灰塵球:"puffboss",灰塵球身上的細毛:"puffboss",天文台頂的燈:"c-lamp",井壁上的蝌蚪塗鴉:"c-doodle",飄飄的尾巴:"c-tail",被抱著的星髓:"c-nightlight",沒有重量的腳印:"c-ghostprints",六張通緝令:"c-posters",抖抖的鈴鐺:"c-bell"},Kx="星塵號：海盜公會追緝令",Ji={sys:{name:"",blip:0},guagua:{name:"呱呱",img:"guagua",blip:392},doudou:{name:"抖抖",img:"doudou",blip:880},boss:{name:"海盜王",img:"boss",blip:700},liuli:{name:"琉璃",img:"liuli",blip:660},wisp:{name:"琉璃",img:"wisp",blip:990},tux:{name:"琉璃",img:"tux",blip:740},mochi:{name:"麻糬",img:"mochi",blip:520},nuonuo:{name:"諾諾",img:"nuonuo",blip:600},changchang:{name:"腸腸",img:"changchang",blip:330},gugu:{name:"咕咕博士",img:"gugu",blip:220},piaopiao:{name:"飄飄",img:"piaopiao",blip:784},miaomiao:{name:"喵喵",img:"miaomiao",blip:294}},vE=[{who:"sys",text:"嗶——嗶——星塵號收到一份委託。",fx:"static"},{who:"liuli",text:"喵～妳就是傳說中的傭兵萱寶嗎？我是星靈貓，琉璃！"},{who:"liuli",text:"大事不好了！「星塵海盜公會」把六顆星球的「星髓」偷走了！"},{who:"liuli",text:"六名海盜，六張通緝令。拜託妳，把星髓一顆一顆拿回來！",fx:"flash"},{who:"guagua",text:"報告船長！我是領航員呱呱，妳的搭檔。上次妳讓我當了一次青蛙船長，這次換妳。"},{who:"guagua",text:"Aye aye, captain！航線我來畫，委託我們一起完成。"},{who:"doudou",text:"汪！（抖抖抖抖）",fx:"shake"},{who:"guagua",text:"這是抖抖，船上的警衛。拿回來的星髓，就放在她的袋子裡保管。"},{who:"guagua",text:"出發前，安全帽戴好。……好，上車。"},{who:"liuli",text:"我會一路幫妳們加油的！第一站，雲朵星，出發喵～"}],Et=[{id:1,name:"雲朵星",color:"#c9b6e4",essence:"雲朵星髓",pirate:"mochi",charge:"偷走雲朵星的星髓",code:"CLOUD",short:"7K2M",x:22,y:78,hint:"{{HINT_1：往第一個地點的提示，例如「去我們上次野餐的那片草地」}}",arrive:[{who:"sys",text:"雲朵星。天空是灰色的，雲被吹得七零八落。"},{who:"liuli",text:"就是她！海盜麻糬！星髓在她手上喵！"},{who:"mochi",text:"不、不准過來！這顆星髓我還要用！",fx:"shake"},{who:"guagua",text:"等等，她拿星髓在黏雲？……那些灰色的毛球是什麼，灰塵球？它們在吃雲！"},{who:"guagua",text:"萱寶，先幫她把雲收回來。"}],gameTitle:"修好雲朵星",gameBrief:"舉起手機看看四周，找到五朵麻糬雲，點一下把它們收回來。",finds:["第一朵：軟軟的，還留著搗杵的印子。","第二朵：上面貼著 OK 繃。是麻糬小時候搗壞的那一朵。","第三朵：雲裡藏著一張紙條——「不准吃」。","第四朵：被灰塵球咬了一口，邊邊缺了一角。","第五朵：最後一朵。雲朵星的天空，又有雲了。"],after:[{who:"mochi",text:"……雲回來了。真的回來了。"},{who:"mochi",text:"我們家世世代代把雲搗成麻糬。我手太笨，才離家去當海盜。"},{who:"mochi",text:"可是家裡的雲開始散掉的時候，我還是回來了。"},{who:"mochi",text:"……要吃麻糬嗎？剛搗好的。"},{who:"guagua",text:"不吃，我在節食。"},{who:"mochi",text:"傭兵，他是不是每次都這樣講，然後吃掉三個？"},{who:"liuli",text:"好感人喵～那星髓可以還我們了嗎？"}],question:"麻糬為什麼要偷星髓？出示證據！",clues:[{icon:"☁️",name:"被黏住的雲",desc:"每一朵雲的邊邊，都用星髓的光黏著。",correct:!0,reply:"她不是想要星髓，她是想留住家裡的雲。現在雲回來了，星髓就不需要了。"},{icon:"🔨",name:"麻糬的搗杵",desc:"握柄上全是 OK 繃。",reply:"呱呱：「這只能證明她的手真的很笨……」"},{icon:"✨",name:"閃亮的細毛",desc:"會發光的細毛，沾在每一朵被吃掉的雲旁邊。",reply:"呱呱：「這個很奇怪，但不是她偷星髓的理由。先收好。」"}],cleared:[{who:"mochi",text:"哼。雲都回來了，我還留著它幹嘛。……拿去。"},{who:"mochi",text:"聽好了，這是我「給」妳的，不是被搶走的。"},{who:"sys",text:"獲得了【雲朵星髓】。抖抖把它收進袋子裡。",fx:"flash"},{who:"liuli",text:"好耶！第一顆！傭兵好厲害喵！"},{who:"liuli",text:"快快快，下一站，甜點星！"}],evidence:{icon:"✨",name:"閃亮的細毛",desc:"在雲朵星發現。灰塵球經過的地方都有。"}},{id:2,name:"甜點星",color:"#f3b7cb",essence:"甜點星髓",pirate:"nuonuo",charge:"偷走甜點星的星髓",code:"CANDY",short:"3HP8",x:70,y:66,hint:"{{HINT_2：往第二個地點的提示}}",arrive:[{who:"sys",text:"甜點星。巨大的糖果工廠一動也不動，滾輪停了。"},{who:"liuli",text:"海盜諾諾！星髓就插在那台機器上喵！"},{who:"nuonuo",text:"（嘴裡塞滿）唔唔唔！不能拔！拔了工廠就沒電了！"},{who:"guagua",text:"灰塵球從管線裡湧出來了！諾諾要把滾輪重新轉起來——萱寶，用拉糖畫一道牆，幫他擋住！"}],gameTitle:"修好甜點星",gameBrief:"用手指畫一條拉糖線，擋住灰塵球，保護諾諾。先畫好，再放它們進來，不用急。",after:[{who:"nuonuo",text:"轉了！滾輪自己轉起來了！"},{who:"nuonuo",text:"我從小就在那個滾輪裡跑。整座工廠的電，都是我跑出來的。"},{who:"nuonuo",text:"我離開，是因為我想「做」引擎，不想「當」引擎。結果我一走，工廠就停了。"},{who:"nuonuo",text:"後面那兩隻是我的工人。一隻整天跑滾輪，一隻整天偷吃糖，睡覺還倒栽蔥。薪水都是圓球麥片。"},{who:"nuonuo",text:"滾輪停太久，底下積了一堆……那個。"},{who:"guagua",text:"大便就大便。這個我們家每天都在清，專業的。"},{who:"liuli",text:"那現在工廠好了，星髓——"}],question:"諾諾為什麼要偷星髓？出示證據！",clues:[{icon:"🔧",name:"有牙印的扳手",desc:"確實是諾諾咬過的。",reply:"這只能證明他修東西的時候很用力。"},{icon:"🔋",name:"插在機器上的星髓",desc:"被當成電池，接了十七條電線。",correct:!0,reply:"他把星髓當成工廠的電池。滾輪重新轉起來，就不需要了。"},{icon:"🍬",name:"臉頰裡的糖果",desc:"一共四十七顆。",reply:"諾諾：「這、這是我的私人庫存！」"}],cleared:[{who:"nuonuo",text:"工廠有電了，這個還妳們！（從機器上拔下來，順手擦了擦）"},{who:"sys",text:"獲得了【甜點星髓】。有一點黏黏的。",fx:"flash"},{who:"guagua",text:"管線上也沾著那種發亮的細毛……"},{who:"liuli",text:"第二顆！別管什麼毛了，下一個，閃電星喵！"}],evidence:{icon:"✨",name:"管線上的細毛",desc:"在甜點星發現。跟雲朵星的一樣。"}},{id:3,name:"閃電星",color:"#39a9a3",essence:"閃電星髓",pirate:"changchang",charge:"偷走閃電星的星髓",code:"THUNDER",short:"9TQ4",x:30,y:50,hint:"{{HINT_3：往第三個地點的提示}}",arrive:[{who:"sys",text:"閃電星。雷聲不斷，小鎮卻一盞燈也沒有。"},{who:"doudou",text:"汪……汪嗚！（抖得比平常更厲害）",fx:"shake"},{who:"guagua",text:"抖抖是在這裡長大的。她就是被這裡的雷嚇到發抖的。"},{who:"changchang",text:"啊，客人！要吃麵包嗎？欸？通緝？我？"},{who:"liuli",text:"星髓在他的烤箱裡發光喵！"},{who:"guagua",text:"暴風雨要打到小鎮了！他的圍巾能接住閃電——萱寶，快把它找出來！"}],gameTitle:"修好閃電星",gameBrief:"打開雷電探測器，在附近找出青色的圍巾。",after:[{who:"changchang",text:"圍巾！我找它好久了。有了它，閃電就能接進鎮上了。"},{who:"changchang",text:"小鎮停電很久了。大家沒有燈，至少還有熱麵包。"},{who:"doudou",text:"汪！汪汪！（撲上去）",fx:"shake"},{who:"changchang",text:"抖抖？！是妳啊！以前打雷的時候，妳都躲在我的圍巾裡。"},{who:"liuli",text:"敘舊等一下再敘喵。星髓、星髓！"}],question:"腸腸為什麼要偷星髓？出示證據！",clues:[{icon:"🧣",name:"青色的圍巾",desc:"用閃電星的羊毛織的，還有一點電。",reply:"呱呱：「這是他弄丟的東西，不是他偷星髓的理由。」"},{icon:"🍞",name:"用星髓加熱的烤箱",desc:"裡面有一整盤麵包，要送給全鎮的。",correct:!0,reply:"他用星髓點烤箱，餵飽沒有電的小鎮。現在閃電接回來了，星髓就不需要了。"},{icon:"🐾",name:"抖抖的腳印",desc:"繞著腸腸轉了十二圈。",reply:"這只能證明抖抖很開心。"}],cleared:[{who:"changchang",text:"燈亮了耶！那烤箱用閃電就好啦。來，這個還妳們，再送一條麵包。"},{who:"guagua",text:"辛苦的寶寶。找圍巾找得好。"},{who:"sys",text:"獲得了【閃電星髓】。摸起來麻麻的。",fx:"flash"},{who:"liuli",text:"第三顆！一半了！下一站，下雨星喵！"},{who:"guagua",text:"……下雨星？"}],evidence:{icon:"⚡",name:"避雷針上的細毛",desc:"在閃電星發現。又是一樣的毛。"}},{id:4,name:"下雨星",color:"#a9b5ee",essence:"下雨星髓",pirate:"gugu",charge:"偷走下雨星的星髓",code:"RAIN",short:"5WD1",x:74,y:38,hint:"{{HINT_4：往第四個地點的提示}}",arrive:[{who:"sys",text:"下雨星。一顆只在夕陽時分才看得見的雨之星。現在，一滴雨也沒有。"},{who:"gugu",text:"咕……呱呱，你長高了。"},{who:"guagua",text:"……博士。通緝令上的海盜，是你？"},{who:"liuli",text:"星髓在天文台頂上當燈用喵！傭兵，快去拿！"},{who:"guagua",text:"他是把我養大的人。這一顆，我不搶。",fx:"shake"},{who:"sys",text:"呱呱的訊號中斷了。",fx:"static"},{who:"gugu",text:"孩子，別慌。雨不是不下，是回不了家。天文台底下的雨井，被灰塵球堵死了。"},{who:"gugu",text:"我只好把星髓點成燈塔，想從別的星星借一點雨。咕，一滴也沒借到。"},{who:"gugu",text:"井裡的栓，只有從外面才拔得動。讓抖抖下去，妳在上面幫她拔。井底的泉眼通了，雨就回來了。"},{who:"doudou",text:"汪！（尾巴夾得緊緊的，但還是跳進去了）"}],gameTitle:"修好下雨星",gameBrief:"點一下金色的栓，把它拔掉。水、岩漿、毒水都會照著自己的方式流。護送抖抖走到井底。",after:[{who:"gugu",text:"那孩子是跟著一場青蛙雨掉下來的，還是蝌蚪，摔進我的天文台。"},{who:"gugu",text:"他學星星，是為了找自己從哪裡來。"},{who:"liuli",text:"博士博士，雨回來了，燈塔用不到了喵？"}],question:"咕咕博士為什麼要偷星髓？出示證據！",clues:[{icon:"🪣",name:"井裡的灰塵球",desc:"把泉眼堵死的大傢伙。身上黏著閃亮的細毛。",reply:"這是雨回不了家的原因，不是他拿星髓的用途。"},{icon:"💡",name:"天文台頂的燈",desc:"星髓被裝在燈罩裡，朝著天空一閃一閃。",correct:!0,reply:"他把星髓當成燈塔，想從別的星星借雨回來。現在泉眼通了，下雨星有自己的雨了。"},{icon:"🐸",name:"井壁上的蝌蚪塗鴉",desc:"歪歪扭扭的星座，旁邊寫著「我家」。",reply:"咕咕博士：「咕……這個不能當證據，這個是寶物。」"}],cleared:[{who:"sys",text:"下雨了。",fx:"flash"},{who:"guagua",text:"……開完會囉。"},{who:"guagua",text:"好啦，不是開會。剛才有個影子一直跟在妳後面，我去追，沒追上。"},{who:"guagua",text:"{{GEORGE_LINE_4：我以前一直在找自己從哪裡來。現在我只想知道妳要去哪裡。}}"},{who:"gugu",text:"咕。拿去吧。不是給委託人，是給這位傭兵。"},{who:"sys",text:"獲得了【下雨星髓】。"},{who:"liuli",text:"第四顆……還差兩顆。（她舔了舔嘴巴）"}],evidence:{icon:"🪣",name:"灰塵球身上的細毛",desc:"在下雨星的井底發現。"}},{id:5,name:"小夜燈星",color:"#96557c",essence:"小夜燈星髓",pirate:"piaopiao",charge:"偷走小夜燈星的星髓",code:"EMBER",short:"2LX6",x:28,y:24,hint:"{{HINT_5：往餐廳的提示}}",arrive:[{who:"sys",text:"小夜燈星。這裡不是星球，是一顆熄滅的恆星留下的餘燼。"},{who:"liuli",text:"第五名海盜，幽靈小狐，飄飄！星髓被她抱在懷裡喵！"},{who:"piaopiao",text:"……（張開嘴，卻沒有聲音）"},{who:"sys",text:"飄飄轉身飄進一棟小屋。門，自己關上了。",fx:"shake"},{who:"guagua",text:"好暗。好像我們去過的那個夜間動物園。希望這裡也一樣，沒有獅子。"},{who:"guagua",text:"……這屋子在鬧鬼吧。萱寶，妳先請。我、我幫妳顧後面。"}],gameTitle:"小夜燈星的鬼屋",gameBrief:"點一點屋子裡的東西，四處找線索。把五盞小夜燈全部點亮，看看飄飄到底在守著什麼。",after:[{who:"piaopiao",text:"……（她看著重新發光的餘燼，尾巴尖亮了一下）"},{who:"guagua",text:"她是這顆星星上最後一隻小狐。星星熄滅之後，她就一直守在這裡。"},{who:"liuli",text:"餘燼亮了耶！那她抱著的那顆——"}],question:"飄飄為什麼要偷星髓？出示證據！",clues:[{icon:"🦊",name:"飄飄的尾巴",desc:"尾巴尖有一點點狐火。",reply:"呱呱：「那是她自己的光，很小，不夠照亮這裡。」"},{icon:"🕯️",name:"被抱著的星髓",desc:"她把星髓當成小夜燈，放在餘燼旁邊。",correct:!0,reply:"她只是不想讓家完全暗掉。現在餘燼自己亮了，小夜燈就不需要了。"},{icon:"✨",name:"五顆星球的細毛",desc:"每一顆星球都有。到底是誰的？",reply:"呱呱：「這個我也很在意……但它不是飄飄的理由。先收好。」"}],cleared:[{who:"piaopiao",text:"……（她把星髓輕輕放進妳的手心）"},{who:"sys",text:"獲得了【小夜燈星髓】。",fx:"flash"},{who:"liuli",text:"五顆！只剩最後一顆了喵！快，驚喜星！"},{who:"guagua",text:"（小聲）萱寶……那個腳印，妳有看到嗎？"}],evidence:{icon:"🐾",name:"沒有重量的腳印",desc:"在小夜燈星發現。旁邊有閃亮的細毛。"}},{id:6,name:"驚喜星",color:"#8f9bdc",essence:"驚喜星髓",pirate:"miaomiao",charge:"偷走驚喜星的星髓",code:"BLUE",short:"8RF3",x:68,y:12,hint:"（不用移動。這顆星球，會自己過來。）",arrive:[{who:"sys",text:"驚喜星。沒有人能飛到這裡——是它，飄到了妳面前。"},{who:"guagua",text:"到囉。這一趟轉了兩次機，因為這顆星比較少人來。"},{who:"miaomiao",text:"……喵。（打了一個很長的呵欠）"},{who:"liuli",text:"最後一名海盜！星髓就在牠肚子底下喵！"},{who:"miaomiao",text:"我聽說了。妳們把五顆星球都修好了。那這顆，我也不用孵了。"},{who:"miaomiao",text:"是「海盜王」叫我們把星髓挖出來的。說這樣就能救家。……我們沒人見過海盜王，只聽過聲音。"},{who:"miaomiao",text:"拿去。妳不用開口，我本來就要給妳。"},{who:"sys",text:"獲得了【驚喜星髓】。六顆星髓，都在抖抖的袋子裡了。",fx:"flash"}],gameTitle:"最終決戰",gameBrief:"按住螢幕拖動星塵號，子彈會自動發射。被碰到也沒關係——撐下去，海盜們會趕來幫忙！",after:[],question:"",clues:[],cleared:[],evidence:{icon:"📜",name:"六張通緝令",desc:"每一張的簽發人，都是琉璃。"}}],ti={tips:["咕。點金色的栓把它拔掉。先讓水把岩漿澆成石頭，再拔粉紅色的栓放抖抖下去。","灰塵球會撲向抖抖。牠們怕水，也怕燙。寶石藏在岩漿底下，要不要拿，妳決定。","下面那池是毒水。水可以把毒沖淡，可是水被岩漿擋住了。想想先拔哪一根。","地板中間有排水孔，一路通到井底。倒下去的東西，會落在井底那傢伙頭上。","就是牠堵住了泉眼！手邊能倒的全倒在牠頭上。抖抖先別下去。上一層那根栓，現在還拔得到。"],hurt:"抖抖嚇得跳回原位了。這一層重來一次。",later:"那一根在更下面。先顧好抖抖這一層。",flee:"小灰塵球逃走了！",stuck:"咕，卡住了嗎？按右下角的「這層重來」。",retry:"↺ 這層重來",win:"泉水湧出來了。雨，找到回家的路了。"},mn={rooms:{hall:"玄關",parlour:"客廳",kitchen:"廚房",attic:"閣樓"},start:"屋子裡黑漆漆的。門在背後「喀」一聲鎖上了。",t:{mat:"門口的地墊，有一角鼓鼓的。掀開來……底下壓著一把小鑰匙。",matDone:"地墊。底下已經沒有東西了。",clock:"掛鐘停在 3 點 15 分。鐘擺偶爾抖一下，像是有人在憋氣。",portrait:["三隻小狐的全家福。","……剛才，牠們的眼睛是不是動了一下？","最小的那隻抱著一盞小夜燈。牠在看妳。"],stairsDark:"樓梯上面一片漆黑。抖抖咬住妳的褲管不肯走。先讓這裡亮一點吧。",lampCold:"一盞小夜燈，冷冷的。要是有火就好了。",lampLit:"小夜燈亮著。一顆火星飄了出來，往客廳的方向飛去。",lampOn:"暖暖的光。影子都縮回角落裡了。",lampDry:"這盞燈的油乾了。光有火柴，點不起來。",lampOiled:"加好油了。可是還沒有火。",ember:"壁爐裡有一顆熄掉的餘燼。摸起來，還有一點點溫。",drawerLocked:"抽屜鎖著。鎖孔很小。",drawerOpen:"鑰匙轉開了抽屜。裡面有一盒火柴，還有半頁日記：「那個聲音說，把星髓挖出來，家就不會暗。可是那個聲音……沒有腳步聲。」",drawerDone:"抽屜空了。那半頁日記的字跡抖得很厲害。",box:"音樂盒，上面有個跳舞的小人。轉了轉發條，沒有聲音。底下少了一顆小齒輪。",boxWind:"把小齒輪裝回去，發條轉了三圈。叮叮咚咚……樓上傳來「喀噠」一聲。",boxDone:"音樂盒還在輕輕地響。是一首搖籃曲。",chair:"搖椅自己晃了一下。椅墊上，有一小撮閃亮的細毛。跟前四顆星球的一模一樣。",chairDone:"搖椅還在晃。明明沒有風。",window:"窗外什麼都沒有。……應該吧。",windowShadow:"窗外有個影子一閃而過。牠有尾巴，卻沒有發出一點聲音。",cabinet:"櫥櫃上掛著一個三位數的鎖。鎖的背面刻著一個小小的時鐘。",cabinetOpen:"鎖開了。裡面有一小罐燈油。",cabinetDone:"櫥櫃空了。門板後面有一排爪痕，很舊了。",lockWrong:"鎖沒有開。",jar:"餅乾罐裡沒有餅乾，只有一顆小齒輪。誰會把這個藏在這裡？",jarDone:"空的餅乾罐。",flour:"灑了一地的麵粉上有一排貓腳印。很淺很淺，像是沒有重量的東西踩出來的。腳印走到牆邊，就不見了。",flourDone:"那排腳印還在。飄飄是狐狸，這不是她的。",wardrobe:"衣櫃在發抖。妳一靠近，它就安靜了。裡面有東西，可是它不想出來。",wardrobeDone:"衣櫃空了，門還開著一條縫。",bed:"小小的床。棉被掀開了一角，枕頭邊放著一張畫：三隻小狐，和一顆很亮的星星。",moon:"圓窗外面沒有月亮。這顆星星熄滅以後，天就一直是黑的。",lampB:"飄飄把懷裡的小夜燈遞到妳面前。這是最後一盞。",pwindow:"窗外的樹枝在晃。可是，沒有風。",painting:"一幅畫：月亮底下的小屋，窗戶是亮的。這顆星星，以前有月亮。",shelf:"架上兩個玻璃罐，一罐餅乾，一罐方糖。放了很久很久了。",pans:"平底鍋、湯勺、砧板，掛得整整齊齊。……砧板剛剛是不是晃了一下？",basket:"籃子裡是木炭，鐵罐裡是麵粉。麵粉罐的蓋子沒有蓋好。",beam:"屋樑上的蜘蛛網，連蜘蛛都搬走了。",toybox:"玩具箱。最上面是一隻布做的小狐，耳朵被抱到起毛球了。"},fox:[{who:"sys",text:"衣櫃的門開了一條縫。一條發著微光的尾巴，慢慢露了出來。"},{who:"piaopiao",text:"……（她抱著一盞小夜燈飄出來，耳朵壓得低低的）"},{who:"guagua",text:"鬧鬼的原來就是她。……不對，她是在躲。萱寶，她在躲誰？"},{who:"piaopiao",text:"……（她把懷裡那盞小夜燈，慢慢遞到妳面前）"}],hints:{key:"門口那塊地墊，是不是鼓鼓的？",matches:"那把鑰匙很小。客廳的抽屜，鎖孔也很小。",hall:"有火柴了。先把玄關的小夜燈點起來。",kitchen:"廚房桌上也有一盞燈。",atticA:"玄關亮了，抖抖敢上樓了。閣樓也有燈。",oil:"櫥櫃的鎖是三個數字，旁邊刻著時鐘。玄關的鐘停在幾點幾分？",parlour:"客廳壁爐上那盞燈，要先加油，再點火。",crank:"廚房桌上那個粉紅色的餅乾罐，搖起來有聲音。",box:"小齒輪找到了。客廳的音樂盒，轉轉看。",fox:"樓上的衣櫃安靜下來了。去看看。",lampB:"點一下飄飄，幫她把懷裡那盞燈點亮。"},hintBtn:"問呱呱",count:"小夜燈",end:"五顆火星鑽進壁爐。餘燼，自己亮起來了。"},BE=[{who:"liuli",text:"六顆。都從星球裡挖出來了，而且每一顆，都是自願交出來的。"},{who:"liuli",text:"謝謝妳，傭兵。星髓搶不走，只能被「給」。所以我需要海盜去挖，再需要妳去收。",fx:"shake"},{who:"miaomiao",text:"……這個聲音。"},{who:"liuli",text:"妳們不是一直想知道海盜王是誰嗎？是我呀，喵。",fx:"flash"},{who:"guagua",text:"萱寶，退後！"},{who:"liuli",text:"我沒有身體，拿不動星髓。可是，拿著星髓的小狗——我拿得動。"},{who:"doudou",text:"汪？",fx:"shake"},{who:"boss",text:"汪哈哈哈哈！六顆星髓的力量，都是海盜王的了！",fx:"flash"},{who:"mochi",text:"星塵海盜公會，全員集合！這次，我們站在傭兵這邊！"}],ho={assists:["雲牆","滾輪衝擊","閃電圍巾","星雨","幽靈穿透","懶懶一掌"],question:"護盾擋住了所有攻擊！它是用什麼做的？出示證據！",clues:[{icon:"📜",name:"六張通緝令",desc:"每一張的簽發人，都是琉璃。",reply:"呱呱：「這證明她騙了我們，但打不破護盾。」"},{icon:"✨",name:"閃亮的細毛",desc:"五顆星球上都有。跟她身上掉下來的一模一樣。",correct:!0,reply:"護盾是用偷來的顏色做的——那些細毛，就是從她身上掉下來的！"},{icon:"🔔",name:"抖抖的鈴鐺",desc:"還在響。抖抖還在裡面。",reply:"抖抖：「汪！」……她聽得到，可是護盾還在。"}]},_E=[{who:"sys",text:"光芒散去。偷來的顏色，一片一片從她身上剝落。",fx:"flash"},{who:"doudou",text:"汪？（搖尾巴）"},{who:"wisp",text:"……不要看我。"},{who:"wisp",text:"我沒有身體。從來沒有。我以為有了六顆星髓的力量，就能做一個出來。"},{who:"wisp",text:"所以我放毛球去咬星球，再騙海盜把星髓挖出來……對不起。"},{who:"guagua",text:"那些灰塵球……原來是毛球。"},{who:"piaopiao",text:"……（飄飄飄到她身邊，看著妳）"},{who:"guagua",text:"飄飄說：沒有身體是什麼感覺，她知道。"},{who:"sys",text:"六顆星髓從袋子裡飄了出來，停在妳面前。"}],fo={prompt:"要用六顆星髓的力量，給琉璃一個真正的身體嗎？",yes:"給她",no:"不給"},DE=[{who:"sys",text:"妳舉起袋子。六顆星髓，一起亮了起來。",fx:"flash"}],FE=[{who:"sys",text:"妳把袋子收了起來。"},{who:"miaomiao",text:"……喵。（喵喵打了個呵欠，一掌把袋子拍倒了）"},{who:"sys",text:"六顆星髓滾了出來，自己亮了。它們本來就不是誰的東西——要給誰，它們自己決定。",fx:"flash"}],yE=[{who:"sys",text:"光裡走出來一隻貓。黑色的背，白色的肚子，四隻白襪子。",fx:"flash"},{who:"tux",text:"……黑的，跟白的？我吃了那麼多顏色，結果是黑白的？"},{who:"tux",text:"（低頭看了看自己的爪子）……有重量。我有重量了。"},{who:"tux",text:"咳、咳咳——咳！",fx:"shake",img:"tuxcough"},{who:"sys",text:"她咳出了六顆毛球。六種顏色，一顆星球一顆。"},{who:"tux",text:"……顏色還給你們。我不需要了。"},{who:"sys",text:"六顆星髓，各自飛回了自己的星球。留下來的，是六顆毛球。"},{who:"mochi",text:"（撕掉最後一張通緝令）海盜王是吧？降級。第七號船員，試用期。工作內容：把妳自己掉的毛掃乾淨。"},{who:"nuonuo",text:"等一下，這六顆毛球……顏色好漂亮。借我修一下！"},{who:"sys",text:"諾諾鎖緊，麻糬搗平，腸腸烘乾，咕咕博士排好位置，飄飄撒上一點微光。喵喵負責在旁邊看。"},{who:"sys",text:"六顆毛球，變成了六塊小小的顏色，整整齊齊排在一個盒子裡。",fx:"flash"}],It={intro:[{who:"sys",text:"六顆星球，全部恢復了顏色。",fx:"flash"},{who:"guagua",text:"回船艙吧，船長。大家好像偷偷準備了什麼。"}],help:"拖曳畫面可以轉頭。點地板走過去，點船員跟他說話。",count:"和大家說說話",talks:{mochi:[{who:"mochi",text:"萱寶，生日快樂！船長的位子今天讓給妳坐。只有今天！"},{who:"mochi",text:"對了，公會還有最後一張通緝令。通緝：呱呱。罪名：已讀不回，還有，浪漫絕緣體。"},{who:"mochi",text:"這一張要不要撕，妳自己決定。哼。"}],nuonuo:[{who:"nuonuo",text:"生日快樂！臉頰裡的糖果分妳一半！"},{who:"nuonuo",text:"還有圓球麥片。我藏了一整罐，誰都不給，只給妳。"}],changchang:[{who:"changchang",text:"生日快樂～蛋糕出爐囉！"},{who:"changchang",text:"本來想做臘腸炒飯口味的，被全船投票否決了。好可惜喔。"}],gugu:[{who:"gugu",text:"咕。生日快樂，孩子。"},{who:"gugu",text:"我看了一輩子星星。今天最亮的那一顆，不在天上。"}],piaopiao:[{who:"piaopiao",text:"……（生日快樂）"},{who:"piaopiao",text:"……（她把小夜燈舉高了一點，讓妳的臉亮亮的）"}],miaomiao:[{who:"miaomiao",text:"喵。生日快樂。"},{who:"miaomiao",text:"禮物？我把全船最暖的那塊地板讓給妳了。……算了，人類不懂。"}],tux:[{who:"tux",text:"……生日快樂。喵。（蹭了一下妳的手）"},{who:"tux",text:"以後掉的毛，我自己掃。……大部分。哼。"}],doudou:[{who:"doudou",text:"汪汪汪！！",fx:"shake"},{who:"sys",text:"抖抖在妳腳邊轉了十二圈，然後一屁股坐在妳的鞋子上。"}]},guaguaEarly:[{who:"guagua",text:"先去跟大家打聲招呼。我在這裡等妳，不會已讀不回。"}],guaguaReady:"大家都說完了。呱呱好像有話要說。",guaguaFinal:[{who:"guagua",text:"這六個顏色繞了一大圈，本來就是要送給妳的。"},{who:"guagua",text:"妳以前說過，想夢到漂亮的東西，還有可愛的鼠寶。"},{who:"guagua",text:"{{LOVE_LINE：這次不用夢了。——這個，給妳。生日快樂，萱寶。}}"}],cake:"腸腸烤的生日蛋糕。蠟燭插得歪歪的，可是每一根都點著。",window:"窗外，六顆星球都亮著。"},ME=[...It.intro,...Object.values(It.talks).flat(),...It.guaguaFinal],SE="呱呱有東西要親手交給妳。抬頭看看他吧。";var jx={exports:{}};(function(i,e){(function(n,r){i.exports=r()})(typeof self<"u"?self:Cc,function(){return function(t){var n={};function r(s){if(n[s])return n[s].exports;var o=n[s]={i:s,l:!1,exports:{}};return t[s].call(o.exports,o,o.exports,r),o.l=!0,o.exports}return r.m=t,r.c=n,r.d=function(s,o,a){r.o(s,o)||Object.defineProperty(s,o,{configurable:!1,enumerable:!0,get:a})},r.n=function(s){var o=s&&s.__esModule?function(){return s.default}:function(){return s};return r.d(o,"a",o),o},r.o=function(s,o){return Object.prototype.hasOwnProperty.call(s,o)},r.p="",r(r.s=3)}([function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=function(){function o(a,x){this.width=x,this.height=a.length/x,this.data=a}return o.createEmpty=function(a,x){return new o(new Uint8ClampedArray(a*x),a)},o.prototype.get=function(a,x){return a<0||a>=this.width||x<0||x>=this.height?!1:!!this.data[x*this.width+a]},o.prototype.set=function(a,x,d){this.data[x*this.width+a]=d?1:0},o.prototype.setRegion=function(a,x,d,c,l){for(var u=x;u<x+c;u++)for(var f=a;f<a+d;f++)this.set(f,u,!!l)},o}();n.BitMatrix=s},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(2);function o(x,d){return x^d}n.addOrSubtractGF=o;var a=function(){function x(d,c,l){this.primitive=d,this.size=c,this.generatorBase=l,this.expTable=new Array(this.size),this.logTable=new Array(this.size);for(var u=1,f=0;f<this.size;f++)this.expTable[f]=u,u=u*2,u>=this.size&&(u=(u^this.primitive)&this.size-1);for(var f=0;f<this.size-1;f++)this.logTable[this.expTable[f]]=f;this.zero=new s.default(this,Uint8ClampedArray.from([0])),this.one=new s.default(this,Uint8ClampedArray.from([1]))}return x.prototype.multiply=function(d,c){return d===0||c===0?0:this.expTable[(this.logTable[d]+this.logTable[c])%(this.size-1)]},x.prototype.inverse=function(d){if(d===0)throw new Error("Can't invert 0");return this.expTable[this.size-this.logTable[d]-1]},x.prototype.buildMonomial=function(d,c){if(d<0)throw new Error("Invalid monomial degree less than 0");if(c===0)return this.zero;var l=new Uint8ClampedArray(d+1);return l[0]=c,new s.default(this,l)},x.prototype.log=function(d){if(d===0)throw new Error("Can't take log(0)");return this.logTable[d]},x.prototype.exp=function(d){return this.expTable[d]},x}();n.default=a},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(1),o=function(){function a(x,d){if(d.length===0)throw new Error("No coefficients.");this.field=x;var c=d.length;if(c>1&&d[0]===0){for(var l=1;l<c&&d[l]===0;)l++;if(l===c)this.coefficients=x.zero.coefficients;else{this.coefficients=new Uint8ClampedArray(c-l);for(var u=0;u<this.coefficients.length;u++)this.coefficients[u]=d[l+u]}}else this.coefficients=d}return a.prototype.degree=function(){return this.coefficients.length-1},a.prototype.isZero=function(){return this.coefficients[0]===0},a.prototype.getCoefficient=function(x){return this.coefficients[this.coefficients.length-1-x]},a.prototype.addOrSubtract=function(x){var d;if(this.isZero())return x;if(x.isZero())return this;var c=this.coefficients,l=x.coefficients;c.length>l.length&&(d=[l,c],c=d[0],l=d[1]);for(var u=new Uint8ClampedArray(l.length),f=l.length-c.length,E=0;E<f;E++)u[E]=l[E];for(var E=f;E<l.length;E++)u[E]=s.addOrSubtractGF(c[E-f],l[E]);return new a(this.field,u)},a.prototype.multiply=function(x){if(x===0)return this.field.zero;if(x===1)return this;for(var d=this.coefficients.length,c=new Uint8ClampedArray(d),l=0;l<d;l++)c[l]=this.field.multiply(this.coefficients[l],x);return new a(this.field,c)},a.prototype.multiplyPoly=function(x){if(this.isZero()||x.isZero())return this.field.zero;for(var d=this.coefficients,c=d.length,l=x.coefficients,u=l.length,f=new Uint8ClampedArray(c+u-1),E=0;E<c;E++)for(var m=d[E],p=0;p<u;p++)f[E+p]=s.addOrSubtractGF(f[E+p],this.field.multiply(m,l[p]));return new a(this.field,f)},a.prototype.multiplyByMonomial=function(x,d){if(x<0)throw new Error("Invalid degree less than 0");if(d===0)return this.field.zero;for(var c=this.coefficients.length,l=new Uint8ClampedArray(c+x),u=0;u<c;u++)l[u]=this.field.multiply(this.coefficients[u],d);return new a(this.field,l)},a.prototype.evaluateAt=function(x){var d=0;if(x===0)return this.getCoefficient(0);var c=this.coefficients.length;if(x===1)return this.coefficients.forEach(function(u){d=s.addOrSubtractGF(d,u)}),d;d=this.coefficients[0];for(var l=1;l<c;l++)d=s.addOrSubtractGF(this.field.multiply(x,d),this.coefficients[l]);return d},a}();n.default=o},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(4),o=r(5),a=r(11),x=r(12);function d(u){var f=x.locate(u);if(!f)return null;for(var E=0,m=f;E<m.length;E++){var p=m[E],h=a.extract(u,p),F=o.decode(h.matrix);if(F)return{binaryData:F.bytes,data:F.text,chunks:F.chunks,version:F.version,location:{topRightCorner:h.mappingFunction(p.dimension,0),topLeftCorner:h.mappingFunction(0,0),bottomRightCorner:h.mappingFunction(p.dimension,p.dimension),bottomLeftCorner:h.mappingFunction(0,p.dimension),topRightFinderPattern:p.topRight,topLeftFinderPattern:p.topLeft,bottomLeftFinderPattern:p.bottomLeft,bottomRightAlignmentPattern:p.alignmentPattern}}}return null}var c={inversionAttempts:"attemptBoth"};function l(u,f,E,m){m===void 0&&(m={});var p=c;Object.keys(p||{}).forEach(function(_){p[_]=m[_]||p[_]});var h=p.inversionAttempts==="attemptBoth"||p.inversionAttempts==="invertFirst",F=p.inversionAttempts==="onlyInvert"||p.inversionAttempts==="invertFirst",C=s.binarize(u,f,E,h),g=C.binarized,y=C.inverted,D=d(F?y:g);return!D&&(p.inversionAttempts==="attemptBoth"||p.inversionAttempts==="invertFirst")&&(D=d(F?g:y)),D}l.default=l,n.default=l},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0),o=8,a=24;function x(l,u,f){return l<u?u:l>f?f:l}var d=function(){function l(u,f){this.width=u,this.data=new Uint8ClampedArray(u*f)}return l.prototype.get=function(u,f){return this.data[f*this.width+u]},l.prototype.set=function(u,f,E){this.data[f*this.width+u]=E},l}();function c(l,u,f,E){if(l.length!==u*f*4)throw new Error("Malformed data passed to binarizer.");for(var m=new d(u,f),p=0;p<u;p++)for(var h=0;h<f;h++){var F=l[(h*u+p)*4+0],C=l[(h*u+p)*4+1],g=l[(h*u+p)*4+2];m.set(p,h,.2126*F+.7152*C+.0722*g)}for(var y=Math.ceil(u/o),D=Math.ceil(f/o),_=new d(y,D),T=0;T<D;T++)for(var B=0;B<y;B++){for(var v=0,S=1/0,k=0,h=0;h<o;h++)for(var p=0;p<o;p++){var P=m.get(B*o+p,T*o+h);v+=P,S=Math.min(S,P),k=Math.max(k,P)}var R=v/Math.pow(o,2);if(k-S<=a&&(R=S/2,T>0&&B>0)){var N=(_.get(B,T-1)+2*_.get(B-1,T)+_.get(B-1,T-1))/4;S<N&&(R=N)}_.set(B,T,R)}var z=s.BitMatrix.createEmpty(u,f),H=null;E&&(H=s.BitMatrix.createEmpty(u,f));for(var T=0;T<D;T++)for(var B=0;B<y;B++){for(var I=x(B,2,y-3),te=x(T,2,D-3),v=0,Y=-2;Y<=2;Y++)for(var $=-2;$<=2;$++)v+=_.get(I+Y,te+$);for(var de=v/25,Y=0;Y<o;Y++)for(var $=0;$<o;$++){var p=B*o+Y,h=T*o+$,Ae=m.get(p,h);z.set(p,h,Ae<=de),E&&H.set(p,h,!(Ae<=de))}}return E?{binarized:z,inverted:H}:{binarized:z}}n.binarize=c},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0),o=r(6),a=r(9),x=r(10);function d(g,y){for(var D=g^y,_=0;D;)_++,D&=D-1;return _}function c(g,y){return y<<1|g}var l=[{bits:21522,formatInfo:{errorCorrectionLevel:1,dataMask:0}},{bits:20773,formatInfo:{errorCorrectionLevel:1,dataMask:1}},{bits:24188,formatInfo:{errorCorrectionLevel:1,dataMask:2}},{bits:23371,formatInfo:{errorCorrectionLevel:1,dataMask:3}},{bits:17913,formatInfo:{errorCorrectionLevel:1,dataMask:4}},{bits:16590,formatInfo:{errorCorrectionLevel:1,dataMask:5}},{bits:20375,formatInfo:{errorCorrectionLevel:1,dataMask:6}},{bits:19104,formatInfo:{errorCorrectionLevel:1,dataMask:7}},{bits:30660,formatInfo:{errorCorrectionLevel:0,dataMask:0}},{bits:29427,formatInfo:{errorCorrectionLevel:0,dataMask:1}},{bits:32170,formatInfo:{errorCorrectionLevel:0,dataMask:2}},{bits:30877,formatInfo:{errorCorrectionLevel:0,dataMask:3}},{bits:26159,formatInfo:{errorCorrectionLevel:0,dataMask:4}},{bits:25368,formatInfo:{errorCorrectionLevel:0,dataMask:5}},{bits:27713,formatInfo:{errorCorrectionLevel:0,dataMask:6}},{bits:26998,formatInfo:{errorCorrectionLevel:0,dataMask:7}},{bits:5769,formatInfo:{errorCorrectionLevel:3,dataMask:0}},{bits:5054,formatInfo:{errorCorrectionLevel:3,dataMask:1}},{bits:7399,formatInfo:{errorCorrectionLevel:3,dataMask:2}},{bits:6608,formatInfo:{errorCorrectionLevel:3,dataMask:3}},{bits:1890,formatInfo:{errorCorrectionLevel:3,dataMask:4}},{bits:597,formatInfo:{errorCorrectionLevel:3,dataMask:5}},{bits:3340,formatInfo:{errorCorrectionLevel:3,dataMask:6}},{bits:2107,formatInfo:{errorCorrectionLevel:3,dataMask:7}},{bits:13663,formatInfo:{errorCorrectionLevel:2,dataMask:0}},{bits:12392,formatInfo:{errorCorrectionLevel:2,dataMask:1}},{bits:16177,formatInfo:{errorCorrectionLevel:2,dataMask:2}},{bits:14854,formatInfo:{errorCorrectionLevel:2,dataMask:3}},{bits:9396,formatInfo:{errorCorrectionLevel:2,dataMask:4}},{bits:8579,formatInfo:{errorCorrectionLevel:2,dataMask:5}},{bits:11994,formatInfo:{errorCorrectionLevel:2,dataMask:6}},{bits:11245,formatInfo:{errorCorrectionLevel:2,dataMask:7}}],u=[function(g){return(g.y+g.x)%2===0},function(g){return g.y%2===0},function(g){return g.x%3===0},function(g){return(g.y+g.x)%3===0},function(g){return(Math.floor(g.y/2)+Math.floor(g.x/3))%2===0},function(g){return g.x*g.y%2+g.x*g.y%3===0},function(g){return(g.y*g.x%2+g.y*g.x%3)%2===0},function(g){return((g.y+g.x)%2+g.y*g.x%3)%2===0}];function f(g){var y=17+4*g.versionNumber,D=s.BitMatrix.createEmpty(y,y);D.setRegion(0,0,9,9,!0),D.setRegion(y-8,0,8,9,!0),D.setRegion(0,y-8,9,8,!0);for(var _=0,T=g.alignmentPatternCenters;_<T.length;_++)for(var B=T[_],v=0,S=g.alignmentPatternCenters;v<S.length;v++){var k=S[v];B===6&&k===6||B===6&&k===y-7||B===y-7&&k===6||D.setRegion(B-2,k-2,5,5,!0)}return D.setRegion(6,9,1,y-17,!0),D.setRegion(9,6,y-17,1,!0),g.versionNumber>6&&(D.setRegion(y-11,0,3,6,!0),D.setRegion(0,y-11,6,3,!0)),D}function E(g,y,D){for(var _=u[D.dataMask],T=g.height,B=f(y),v=[],S=0,k=0,P=!0,R=T-1;R>0;R-=2){R===6&&R--;for(var N=0;N<T;N++)for(var z=P?T-1-N:N,H=0;H<2;H++){var I=R-H;if(!B.get(I,z)){k++;var te=g.get(I,z);_({y:z,x:I})&&(te=!te),S=c(te,S),k===8&&(v.push(S),k=0,S=0)}}P=!P}return v}function m(g){var y=g.height,D=Math.floor((y-17)/4);if(D<=6)return x.VERSIONS[D-1];for(var _=0,T=5;T>=0;T--)for(var B=y-9;B>=y-11;B--)_=c(g.get(B,T),_);for(var v=0,B=5;B>=0;B--)for(var T=y-9;T>=y-11;T--)v=c(g.get(B,T),v);for(var S=1/0,k,P=0,R=x.VERSIONS;P<R.length;P++){var N=R[P];if(N.infoBits===_||N.infoBits===v)return N;var z=d(_,N.infoBits);z<S&&(k=N,S=z),z=d(v,N.infoBits),z<S&&(k=N,S=z)}if(S<=3)return k}function p(g){for(var y=0,D=0;D<=8;D++)D!==6&&(y=c(g.get(D,8),y));for(var _=7;_>=0;_--)_!==6&&(y=c(g.get(8,_),y));for(var T=g.height,B=0,_=T-1;_>=T-7;_--)B=c(g.get(8,_),B);for(var D=T-8;D<T;D++)B=c(g.get(D,8),B);for(var v=1/0,S=null,k=0,P=l;k<P.length;k++){var R=P[k],N=R.bits,z=R.formatInfo;if(N===y||N===B)return z;var H=d(y,N);H<v&&(S=z,v=H),y!==B&&(H=d(B,N),H<v&&(S=z,v=H))}return v<=3?S:null}function h(g,y,D){var _=y.errorCorrectionLevels[D],T=[],B=0;if(_.ecBlocks.forEach(function(te){for(var Y=0;Y<te.numBlocks;Y++)T.push({numDataCodewords:te.dataCodewordsPerBlock,codewords:[]}),B+=te.dataCodewordsPerBlock+_.ecCodewordsPerBlock}),g.length<B)return null;g=g.slice(0,B);for(var v=_.ecBlocks[0].dataCodewordsPerBlock,S=0;S<v;S++)for(var k=0,P=T;k<P.length;k++){var R=P[k];R.codewords.push(g.shift())}if(_.ecBlocks.length>1)for(var N=_.ecBlocks[0].numBlocks,z=_.ecBlocks[1].numBlocks,S=0;S<z;S++)T[N+S].codewords.push(g.shift());for(;g.length>0;)for(var H=0,I=T;H<I.length;H++){var R=I[H];R.codewords.push(g.shift())}return T}function F(g){var y=m(g);if(!y)return null;var D=p(g);if(!D)return null;var _=E(g,y,D),T=h(_,y,D.errorCorrectionLevel);if(!T)return null;for(var B=T.reduce(function(H,I){return H+I.numDataCodewords},0),v=new Uint8ClampedArray(B),S=0,k=0,P=T;k<P.length;k++){var R=P[k],N=a.decode(R.codewords,R.codewords.length-R.numDataCodewords);if(!N)return null;for(var z=0;z<R.numDataCodewords;z++)v[S++]=N[z]}try{return o.decode(v,y.versionNumber)}catch{return null}}function C(g){if(g==null)return null;var y=F(g);if(y)return y;for(var D=0;D<g.width;D++)for(var _=D+1;_<g.height;_++)g.get(D,_)!==g.get(_,D)&&(g.set(D,_,!g.get(D,_)),g.set(_,D,!g.get(_,D)));return F(g)}n.decode=C},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(7),o=r(8),a;(function(m){m.Numeric="numeric",m.Alphanumeric="alphanumeric",m.Byte="byte",m.Kanji="kanji",m.ECI="eci"})(a=n.Mode||(n.Mode={}));var x;(function(m){m[m.Terminator=0]="Terminator",m[m.Numeric=1]="Numeric",m[m.Alphanumeric=2]="Alphanumeric",m[m.Byte=4]="Byte",m[m.Kanji=8]="Kanji",m[m.ECI=7]="ECI"})(x||(x={}));function d(m,p){for(var h=[],F="",C=[10,12,14][p],g=m.readBits(C);g>=3;){var y=m.readBits(10);if(y>=1e3)throw new Error("Invalid numeric value above 999");var D=Math.floor(y/100),_=Math.floor(y/10)%10,T=y%10;h.push(48+D,48+_,48+T),F+=D.toString()+_.toString()+T.toString(),g-=3}if(g===2){var y=m.readBits(7);if(y>=100)throw new Error("Invalid numeric value above 99");var D=Math.floor(y/10),_=y%10;h.push(48+D,48+_),F+=D.toString()+_.toString()}else if(g===1){var y=m.readBits(4);if(y>=10)throw new Error("Invalid numeric value above 9");h.push(48+y),F+=y.toString()}return{bytes:h,text:F}}var c=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function l(m,p){for(var h=[],F="",C=[9,11,13][p],g=m.readBits(C);g>=2;){var y=m.readBits(11),D=Math.floor(y/45),_=y%45;h.push(c[D].charCodeAt(0),c[_].charCodeAt(0)),F+=c[D]+c[_],g-=2}if(g===1){var D=m.readBits(6);h.push(c[D].charCodeAt(0)),F+=c[D]}return{bytes:h,text:F}}function u(m,p){for(var h=[],F="",C=[8,16,16][p],g=m.readBits(C),y=0;y<g;y++){var D=m.readBits(8);h.push(D)}try{F+=decodeURIComponent(h.map(function(_){return"%"+("0"+_.toString(16)).substr(-2)}).join(""))}catch{}return{bytes:h,text:F}}function f(m,p){for(var h=[],F="",C=[8,10,12][p],g=m.readBits(C),y=0;y<g;y++){var D=m.readBits(13),_=Math.floor(D/192)<<8|D%192;_<7936?_+=33088:_+=49472,h.push(_>>8,_&255),F+=String.fromCharCode(o.shiftJISTable[_])}return{bytes:h,text:F}}function E(m,p){for(var h,F,C,g,y=new s.BitStream(m),D=p<=9?0:p<=26?1:2,_={text:"",bytes:[],chunks:[],version:p};y.available()>=4;){var T=y.readBits(4);if(T===x.Terminator)return _;if(T===x.ECI)y.readBits(1)===0?_.chunks.push({type:a.ECI,assignmentNumber:y.readBits(7)}):y.readBits(1)===0?_.chunks.push({type:a.ECI,assignmentNumber:y.readBits(14)}):y.readBits(1)===0?_.chunks.push({type:a.ECI,assignmentNumber:y.readBits(21)}):_.chunks.push({type:a.ECI,assignmentNumber:-1});else if(T===x.Numeric){var B=d(y,D);_.text+=B.text,(h=_.bytes).push.apply(h,B.bytes),_.chunks.push({type:a.Numeric,text:B.text})}else if(T===x.Alphanumeric){var v=l(y,D);_.text+=v.text,(F=_.bytes).push.apply(F,v.bytes),_.chunks.push({type:a.Alphanumeric,text:v.text})}else if(T===x.Byte){var S=u(y,D);_.text+=S.text,(C=_.bytes).push.apply(C,S.bytes),_.chunks.push({type:a.Byte,bytes:S.bytes,text:S.text})}else if(T===x.Kanji){var k=f(y,D);_.text+=k.text,(g=_.bytes).push.apply(g,k.bytes),_.chunks.push({type:a.Kanji,bytes:k.bytes,text:k.text})}}if(y.available()===0||y.readBits(y.available())===0)return _}n.decode=E},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=function(){function o(a){this.byteOffset=0,this.bitOffset=0,this.bytes=a}return o.prototype.readBits=function(a){if(a<1||a>32||a>this.available())throw new Error("Cannot read "+a.toString()+" bits");var x=0;if(this.bitOffset>0){var d=8-this.bitOffset,c=a<d?a:d,l=d-c,u=255>>8-c<<l;x=(this.bytes[this.byteOffset]&u)>>l,a-=c,this.bitOffset+=c,this.bitOffset===8&&(this.bitOffset=0,this.byteOffset++)}if(a>0){for(;a>=8;)x=x<<8|this.bytes[this.byteOffset]&255,this.byteOffset++,a-=8;if(a>0){var l=8-a,u=255>>l<<l;x=x<<a|(this.bytes[this.byteOffset]&u)>>l,this.bitOffset+=a}}return x},o.prototype.available=function(){return 8*(this.bytes.length-this.byteOffset)-this.bitOffset},o}();n.BitStream=s},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0}),n.shiftJISTable={32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:165,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:8254,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:92,33120:12316,33121:8214,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:8722,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:162,33170:163,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:172,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081}},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(1),o=r(2);function a(l,u,f,E){var m;u.degree()<f.degree()&&(m=[f,u],u=m[0],f=m[1]);for(var p=u,h=f,F=l.zero,C=l.one;h.degree()>=E/2;){var g=p,y=F;if(p=h,F=C,p.isZero())return null;h=g;for(var D=l.zero,_=p.getCoefficient(p.degree()),T=l.inverse(_);h.degree()>=p.degree()&&!h.isZero();){var B=h.degree()-p.degree(),v=l.multiply(h.getCoefficient(h.degree()),T);D=D.addOrSubtract(l.buildMonomial(B,v)),h=h.addOrSubtract(p.multiplyByMonomial(B,v))}if(C=D.multiplyPoly(F).addOrSubtract(y),h.degree()>=p.degree())return null}var S=C.getCoefficient(0);if(S===0)return null;var k=l.inverse(S);return[C.multiply(k),h.multiply(k)]}function x(l,u){var f=u.degree();if(f===1)return[u.getCoefficient(1)];for(var E=new Array(f),m=0,p=1;p<l.size&&m<f;p++)u.evaluateAt(p)===0&&(E[m]=l.inverse(p),m++);return m!==f?null:E}function d(l,u,f){for(var E=f.length,m=new Array(E),p=0;p<E;p++){for(var h=l.inverse(f[p]),F=1,C=0;C<E;C++)p!==C&&(F=l.multiply(F,s.addOrSubtractGF(1,l.multiply(f[C],h))));m[p]=l.multiply(u.evaluateAt(h),l.inverse(F)),l.generatorBase!==0&&(m[p]=l.multiply(m[p],h))}return m}function c(l,u){var f=new Uint8ClampedArray(l.length);f.set(l);for(var E=new s.default(285,256,0),m=new o.default(E,f),p=new Uint8ClampedArray(u),h=!1,F=0;F<u;F++){var C=m.evaluateAt(E.exp(F+E.generatorBase));p[p.length-1-F]=C,C!==0&&(h=!0)}if(!h)return f;var g=new o.default(E,p),y=a(E,E.buildMonomial(u,1),g,u);if(y===null)return null;var D=x(E,y[0]);if(D==null)return null;for(var _=d(E,y[1],D),T=0;T<D.length;T++){var B=f.length-1-E.log(D[T]);if(B<0)return null;f[B]=s.addOrSubtractGF(f[B],_[T])}return f}n.decode=c},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0}),n.VERSIONS=[{infoBits:null,versionNumber:1,alignmentPatternCenters:[],errorCorrectionLevels:[{ecCodewordsPerBlock:7,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:13,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:13}]},{ecCodewordsPerBlock:17,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:2,alignmentPatternCenters:[6,18],errorCorrectionLevels:[{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:34}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:28}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]}]},{infoBits:null,versionNumber:3,alignmentPatternCenters:[6,22],errorCorrectionLevels:[{ecCodewordsPerBlock:15,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:55}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:13}]}]},{infoBits:null,versionNumber:4,alignmentPatternCenters:[6,26],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:80}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:32}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:5,alignmentPatternCenters:[6,30],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:43}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:11},{numBlocks:2,dataCodewordsPerBlock:12}]}]},{infoBits:null,versionNumber:6,alignmentPatternCenters:[6,34],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:27}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:31892,versionNumber:7,alignmentPatternCenters:[6,22,38],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:78}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:31}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:13},{numBlocks:1,dataCodewordsPerBlock:14}]}]},{infoBits:34236,versionNumber:8,alignmentPatternCenters:[6,24,42],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:97}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:38},{numBlocks:2,dataCodewordsPerBlock:39}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:18},{numBlocks:2,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:14},{numBlocks:2,dataCodewordsPerBlock:15}]}]},{infoBits:39577,versionNumber:9,alignmentPatternCenters:[6,26,46],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:12},{numBlocks:4,dataCodewordsPerBlock:13}]}]},{infoBits:42195,versionNumber:10,alignmentPatternCenters:[6,28,50],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68},{numBlocks:2,dataCodewordsPerBlock:69}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:43},{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]}]},{infoBits:48118,versionNumber:11,alignmentPatternCenters:[6,30,54],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:81}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:50},{numBlocks:4,dataCodewordsPerBlock:51}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:22},{numBlocks:4,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:12},{numBlocks:8,dataCodewordsPerBlock:13}]}]},{infoBits:51042,versionNumber:12,alignmentPatternCenters:[6,32,58],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:92},{numBlocks:2,dataCodewordsPerBlock:93}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:20},{numBlocks:6,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:55367,versionNumber:13,alignmentPatternCenters:[6,34,62],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:37},{numBlocks:1,dataCodewordsPerBlock:38}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:20},{numBlocks:4,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:11},{numBlocks:4,dataCodewordsPerBlock:12}]}]},{infoBits:58893,versionNumber:14,alignmentPatternCenters:[6,26,46,66],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:40},{numBlocks:5,dataCodewordsPerBlock:41}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:16},{numBlocks:5,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:5,dataCodewordsPerBlock:13}]}]},{infoBits:63784,versionNumber:15,alignmentPatternCenters:[6,26,48,70],errorCorrectionLevels:[{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:87},{numBlocks:1,dataCodewordsPerBlock:88}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:41},{numBlocks:5,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:7,dataCodewordsPerBlock:13}]}]},{infoBits:68472,versionNumber:16,alignmentPatternCenters:[6,26,50,74],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:98},{numBlocks:1,dataCodewordsPerBlock:99}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:70749,versionNumber:17,alignmentPatternCenters:[6,30,54,78],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:1,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22},{numBlocks:15,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:17,dataCodewordsPerBlock:15}]}]},{infoBits:76311,versionNumber:18,alignmentPatternCenters:[6,30,56,82],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:120},{numBlocks:1,dataCodewordsPerBlock:121}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:43},{numBlocks:4,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:1,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:19,dataCodewordsPerBlock:15}]}]},{infoBits:79154,versionNumber:19,alignmentPatternCenters:[6,30,58,86],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:113},{numBlocks:4,dataCodewordsPerBlock:114}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:44},{numBlocks:11,dataCodewordsPerBlock:45}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:21},{numBlocks:4,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:13},{numBlocks:16,dataCodewordsPerBlock:14}]}]},{infoBits:84390,versionNumber:20,alignmentPatternCenters:[6,34,62,90],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:41},{numBlocks:13,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:5,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:15},{numBlocks:10,dataCodewordsPerBlock:16}]}]},{infoBits:87683,versionNumber:21,alignmentPatternCenters:[6,28,50,72,94],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:116},{numBlocks:4,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:16},{numBlocks:6,dataCodewordsPerBlock:17}]}]},{infoBits:92361,versionNumber:22,alignmentPatternCenters:[6,26,50,74,98],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:111},{numBlocks:7,dataCodewordsPerBlock:112}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:13}]}]},{infoBits:96236,versionNumber:23,alignmentPatternCenters:[6,30,54,74,102],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:121},{numBlocks:5,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:47},{numBlocks:14,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:16,dataCodewordsPerBlock:15},{numBlocks:14,dataCodewordsPerBlock:16}]}]},{infoBits:102084,versionNumber:24,alignmentPatternCenters:[6,28,54,80,106],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:45},{numBlocks:14,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:30,dataCodewordsPerBlock:16},{numBlocks:2,dataCodewordsPerBlock:17}]}]},{infoBits:102881,versionNumber:25,alignmentPatternCenters:[6,32,58,84,110],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:106},{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:47},{numBlocks:13,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:110507,versionNumber:26,alignmentPatternCenters:[6,30,58,86,114],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:114},{numBlocks:2,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:46},{numBlocks:4,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:28,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:33,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]}]},{infoBits:110734,versionNumber:27,alignmentPatternCenters:[6,34,62,90,118],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:23},{numBlocks:26,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:117786,versionNumber:28,alignmentPatternCenters:[6,26,50,74,98,122],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:117},{numBlocks:10,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:45},{numBlocks:23,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:24},{numBlocks:31,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:31,dataCodewordsPerBlock:16}]}]},{infoBits:119615,versionNumber:29,alignmentPatternCenters:[6,30,54,78,102,126],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:116},{numBlocks:7,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:21,dataCodewordsPerBlock:45},{numBlocks:7,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:23},{numBlocks:37,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:26,dataCodewordsPerBlock:16}]}]},{infoBits:126325,versionNumber:30,alignmentPatternCenters:[6,26,52,78,104,130],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:115},{numBlocks:10,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:47},{numBlocks:10,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:25,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:25,dataCodewordsPerBlock:16}]}]},{infoBits:127568,versionNumber:31,alignmentPatternCenters:[6,30,56,82,108,134],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:3,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:46},{numBlocks:29,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:24},{numBlocks:1,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:133589,versionNumber:32,alignmentPatternCenters:[6,34,60,86,112,138],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:24},{numBlocks:35,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:35,dataCodewordsPerBlock:16}]}]},{infoBits:136944,versionNumber:33,alignmentPatternCenters:[6,30,58,86,114,142],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:21,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:24},{numBlocks:19,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:141498,versionNumber:34,alignmentPatternCenters:[6,34,62,90,118,146],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:6,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:44,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:59,dataCodewordsPerBlock:16},{numBlocks:1,dataCodewordsPerBlock:17}]}]},{infoBits:145311,versionNumber:35,alignmentPatternCenters:[6,30,54,78,102,126,150],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:121},{numBlocks:7,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:47},{numBlocks:26,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:39,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:41,dataCodewordsPerBlock:16}]}]},{infoBits:150283,versionNumber:36,alignmentPatternCenters:[6,24,50,76,102,128,154],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:121},{numBlocks:14,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:47},{numBlocks:34,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:46,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:64,dataCodewordsPerBlock:16}]}]},{infoBits:152622,versionNumber:37,alignmentPatternCenters:[6,28,54,80,106,132,158],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:46},{numBlocks:14,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:49,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:24,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:158308,versionNumber:38,alignmentPatternCenters:[6,32,58,84,110,136,162],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:122},{numBlocks:18,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:46},{numBlocks:32,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:48,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:15},{numBlocks:32,dataCodewordsPerBlock:16}]}]},{infoBits:161089,versionNumber:39,alignmentPatternCenters:[6,26,54,82,110,138,166],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:40,dataCodewordsPerBlock:47},{numBlocks:7,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:43,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:15},{numBlocks:67,dataCodewordsPerBlock:16}]}]},{infoBits:167017,versionNumber:40,alignmentPatternCenters:[6,30,58,86,114,142,170],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:118},{numBlocks:6,dataCodewordsPerBlock:119}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:18,dataCodewordsPerBlock:47},{numBlocks:31,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:24},{numBlocks:34,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:15},{numBlocks:61,dataCodewordsPerBlock:16}]}]}]},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0);function o(c,l,u,f){var E=c.x-l.x+u.x-f.x,m=c.y-l.y+u.y-f.y;if(E===0&&m===0)return{a11:l.x-c.x,a12:l.y-c.y,a13:0,a21:u.x-l.x,a22:u.y-l.y,a23:0,a31:c.x,a32:c.y,a33:1};var p=l.x-u.x,h=f.x-u.x,F=l.y-u.y,C=f.y-u.y,g=p*C-h*F,y=(E*C-h*m)/g,D=(p*m-E*F)/g;return{a11:l.x-c.x+y*l.x,a12:l.y-c.y+y*l.y,a13:y,a21:f.x-c.x+D*f.x,a22:f.y-c.y+D*f.y,a23:D,a31:c.x,a32:c.y,a33:1}}function a(c,l,u,f){var E=o(c,l,u,f);return{a11:E.a22*E.a33-E.a23*E.a32,a12:E.a13*E.a32-E.a12*E.a33,a13:E.a12*E.a23-E.a13*E.a22,a21:E.a23*E.a31-E.a21*E.a33,a22:E.a11*E.a33-E.a13*E.a31,a23:E.a13*E.a21-E.a11*E.a23,a31:E.a21*E.a32-E.a22*E.a31,a32:E.a12*E.a31-E.a11*E.a32,a33:E.a11*E.a22-E.a12*E.a21}}function x(c,l){return{a11:c.a11*l.a11+c.a21*l.a12+c.a31*l.a13,a12:c.a12*l.a11+c.a22*l.a12+c.a32*l.a13,a13:c.a13*l.a11+c.a23*l.a12+c.a33*l.a13,a21:c.a11*l.a21+c.a21*l.a22+c.a31*l.a23,a22:c.a12*l.a21+c.a22*l.a22+c.a32*l.a23,a23:c.a13*l.a21+c.a23*l.a22+c.a33*l.a23,a31:c.a11*l.a31+c.a21*l.a32+c.a31*l.a33,a32:c.a12*l.a31+c.a22*l.a32+c.a32*l.a33,a33:c.a13*l.a31+c.a23*l.a32+c.a33*l.a33}}function d(c,l){for(var u=a({x:3.5,y:3.5},{x:l.dimension-3.5,y:3.5},{x:l.dimension-6.5,y:l.dimension-6.5},{x:3.5,y:l.dimension-3.5}),f=o(l.topLeft,l.topRight,l.alignmentPattern,l.bottomLeft),E=x(f,u),m=s.BitMatrix.createEmpty(l.dimension,l.dimension),p=function(D,_){var T=E.a13*D+E.a23*_+E.a33;return{x:(E.a11*D+E.a21*_+E.a31)/T,y:(E.a12*D+E.a22*_+E.a32)/T}},h=0;h<l.dimension;h++)for(var F=0;F<l.dimension;F++){var C=F+.5,g=h+.5,y=p(C,g);m.set(F,h,c.get(Math.floor(y.x),Math.floor(y.y)))}return{matrix:m,mappingFunction:p}}n.extract=d},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=4,o=.5,a=1.5,x=function(C,g){return Math.sqrt(Math.pow(g.x-C.x,2)+Math.pow(g.y-C.y,2))};function d(C){return C.reduce(function(g,y){return g+y})}function c(C,g,y){var D,_,T,B,v=x(C,g),S=x(g,y),k=x(C,y),P,R,N;return S>=v&&S>=k?(D=[g,C,y],P=D[0],R=D[1],N=D[2]):k>=S&&k>=v?(_=[C,g,y],P=_[0],R=_[1],N=_[2]):(T=[C,y,g],P=T[0],R=T[1],N=T[2]),(N.x-R.x)*(P.y-R.y)-(N.y-R.y)*(P.x-R.x)<0&&(B=[N,P],P=B[0],N=B[1]),{bottomLeft:P,topLeft:R,topRight:N}}function l(C,g,y,D){var _=(d(f(C,y,D,5))/7+d(f(C,g,D,5))/7+d(f(y,C,D,5))/7+d(f(g,C,D,5))/7)/4;if(_<1)throw new Error("Invalid module size");var T=Math.round(x(C,g)/_),B=Math.round(x(C,y)/_),v=Math.floor((T+B)/2)+7;switch(v%4){case 0:v++;break;case 2:v--;break}return{dimension:v,moduleSize:_}}function u(C,g,y,D){var _=[{x:Math.floor(C.x),y:Math.floor(C.y)}],T=Math.abs(g.y-C.y)>Math.abs(g.x-C.x),B,v,S,k;T?(B=Math.floor(C.y),v=Math.floor(C.x),S=Math.floor(g.y),k=Math.floor(g.x)):(B=Math.floor(C.x),v=Math.floor(C.y),S=Math.floor(g.x),k=Math.floor(g.y));for(var P=Math.abs(S-B),R=Math.abs(k-v),N=Math.floor(-P/2),z=B<S?1:-1,H=v<k?1:-1,I=!0,te=B,Y=v;te!==S+z;te+=z){var $=T?Y:te,de=T?te:Y;if(y.get($,de)!==I&&(I=!I,_.push({x:$,y:de}),_.length===D+1))break;if(N+=R,N>0){if(Y===k)break;Y+=H,N-=P}}for(var Ae=[],G=0;G<D;G++)_[G]&&_[G+1]?Ae.push(x(_[G],_[G+1])):Ae.push(0);return Ae}function f(C,g,y,D){var _,T=g.y-C.y,B=g.x-C.x,v=u(C,g,y,Math.ceil(D/2)),S=u(C,{x:C.x-B,y:C.y-T},y,Math.ceil(D/2)),k=v.shift()+S.shift()-1;return(_=S.concat(k)).concat.apply(_,v)}function E(C,g){var y=d(C)/d(g),D=0;return g.forEach(function(_,T){D+=Math.pow(C[T]-_*y,2)}),{averageSize:y,error:D}}function m(C,g,y){try{var D=f(C,{x:-1,y:C.y},y,g.length),_=f(C,{x:C.x,y:-1},y,g.length),T={x:Math.max(0,C.x-C.y)-1,y:Math.max(0,C.y-C.x)-1},B=f(C,T,y,g.length),v={x:Math.min(y.width,C.x+C.y)+1,y:Math.min(y.height,C.y+C.x)+1},S=f(C,v,y,g.length),k=E(D,g),P=E(_,g),R=E(B,g),N=E(S,g),z=Math.sqrt(k.error*k.error+P.error*P.error+R.error*R.error+N.error*N.error),H=(k.averageSize+P.averageSize+R.averageSize+N.averageSize)/4,I=(Math.pow(k.averageSize-H,2)+Math.pow(P.averageSize-H,2)+Math.pow(R.averageSize-H,2)+Math.pow(N.averageSize-H,2))/H;return z+I}catch{return 1/0}}function p(C,g){for(var y=Math.round(g.x);C.get(y,Math.round(g.y));)y--;for(var D=Math.round(g.x);C.get(D,Math.round(g.y));)D++;for(var _=(y+D)/2,T=Math.round(g.y);C.get(Math.round(_),T);)T--;for(var B=Math.round(g.y);C.get(Math.round(_),B);)B++;var v=(T+B)/2;return{x:_,y:v}}function h(C){for(var g=[],y=[],D=[],_=[],T=function($){for(var de=0,Ae=!1,G=[0,0,0,0,0],re=function(se){var ue=C.get(se,$);if(ue===Ae)de++;else{G=[G[1],G[2],G[3],G[4],de],de=1,Ae=ue;var Ee=d(G)/7,U=Math.abs(G[0]-Ee)<Ee&&Math.abs(G[1]-Ee)<Ee&&Math.abs(G[2]-3*Ee)<3*Ee&&Math.abs(G[3]-Ee)<Ee&&Math.abs(G[4]-Ee)<Ee&&!ue,L=d(G.slice(-3))/3,j=Math.abs(G[2]-L)<L&&Math.abs(G[3]-L)<L&&Math.abs(G[4]-L)<L&&ue;if(U){var xe=se-G[3]-G[4],w=xe-G[2],he={startX:w,endX:xe,y:$},q=y.filter(function(pe){return w>=pe.bottom.startX&&w<=pe.bottom.endX||xe>=pe.bottom.startX&&w<=pe.bottom.endX||w<=pe.bottom.startX&&xe>=pe.bottom.endX&&G[2]/(pe.bottom.endX-pe.bottom.startX)<a&&G[2]/(pe.bottom.endX-pe.bottom.startX)>o});q.length>0?q[0].bottom=he:y.push({top:he,bottom:he})}if(j){var me=se-G[4],Z=me-G[3],he={startX:Z,y:$,endX:me},q=_.filter(function(b){return Z>=b.bottom.startX&&Z<=b.bottom.endX||me>=b.bottom.startX&&Z<=b.bottom.endX||Z<=b.bottom.startX&&me>=b.bottom.endX&&G[2]/(b.bottom.endX-b.bottom.startX)<a&&G[2]/(b.bottom.endX-b.bottom.startX)>o});q.length>0?q[0].bottom=he:_.push({top:he,bottom:he})}}},le=-1;le<=C.width;le++)re(le);g.push.apply(g,y.filter(function(se){return se.bottom.y!==$&&se.bottom.y-se.top.y>=2})),y=y.filter(function(se){return se.bottom.y===$}),D.push.apply(D,_.filter(function(se){return se.bottom.y!==$})),_=_.filter(function(se){return se.bottom.y===$})},B=0;B<=C.height;B++)T(B);g.push.apply(g,y.filter(function($){return $.bottom.y-$.top.y>=2})),D.push.apply(D,_);var v=g.filter(function($){return $.bottom.y-$.top.y>=2}).map(function($){var de=($.top.startX+$.top.endX+$.bottom.startX+$.bottom.endX)/4,Ae=($.top.y+$.bottom.y+1)/2;if(C.get(Math.round(de),Math.round(Ae))){var G=[$.top.endX-$.top.startX,$.bottom.endX-$.bottom.startX,$.bottom.y-$.top.y+1],re=d(G)/G.length,le=m({x:Math.round(de),y:Math.round(Ae)},[1,1,3,1,1],C);return{score:le,x:de,y:Ae,size:re}}}).filter(function($){return!!$}).sort(function($,de){return $.score-de.score}).map(function($,de,Ae){if(de>s)return null;var G=Ae.filter(function(le,se){return de!==se}).map(function(le){return{x:le.x,y:le.y,score:le.score+Math.pow(le.size-$.size,2)/$.size,size:le.size}}).sort(function(le,se){return le.score-se.score});if(G.length<2)return null;var re=$.score+G[0].score+G[1].score;return{points:[$].concat(G.slice(0,2)),score:re}}).filter(function($){return!!$}).sort(function($,de){return $.score-de.score});if(v.length===0)return null;var S=c(v[0].points[0],v[0].points[1],v[0].points[2]),k=S.topRight,P=S.topLeft,R=S.bottomLeft,N=F(C,D,k,P,R),z=[];N&&z.push({alignmentPattern:{x:N.alignmentPattern.x,y:N.alignmentPattern.y},bottomLeft:{x:R.x,y:R.y},dimension:N.dimension,topLeft:{x:P.x,y:P.y},topRight:{x:k.x,y:k.y}});var H=p(C,k),I=p(C,P),te=p(C,R),Y=F(C,D,H,I,te);return Y&&z.push({alignmentPattern:{x:Y.alignmentPattern.x,y:Y.alignmentPattern.y},bottomLeft:{x:te.x,y:te.y},topLeft:{x:I.x,y:I.y},topRight:{x:H.x,y:H.y},dimension:Y.dimension}),z.length===0?null:z}n.locate=h;function F(C,g,y,D,_){var T,B,v;try{T=l(D,y,_,C),B=T.dimension,v=T.moduleSize}catch{return null}var S={x:y.x-D.x+_.x,y:y.y-D.y+_.y},k=(x(D,_)+x(D,y))/2/v,P=1-3/k,R={x:D.x+P*(S.x-D.x),y:D.y+P*(S.y-D.y)},N=g.map(function(H){var I=(H.top.startX+H.top.endX+H.bottom.startX+H.bottom.endX)/4,te=(H.top.y+H.bottom.y+1)/2;if(C.get(Math.floor(I),Math.floor(te))){var Y=[H.top.endX-H.top.startX,H.bottom.endX-H.bottom.startX,H.bottom.y-H.top.y+1];d(Y)/Y.length;var $=m({x:Math.floor(I),y:Math.floor(te)},[1,1,1],C),de=$+x({x:I,y:te},R);return{x:I,y:te,score:de}}}).filter(function(H){return!!H}).sort(function(H,I){return H.score-I.score}),z=k>=15&&N.length?N[0]:R;return{alignmentPattern:z,dimension:B}}}]).default})})(jx);var wE=jx.exports;const bE=Ac(wE),xn=i=>document.querySelector(i);function mt(i,e="",t=""){const n=document.createElement(i);return e&&(n.className=e),t&&(n.innerHTML=t),n}const Wn=i=>new Promise(e=>setTimeout(e,i)),nr=()=>xn("#layer"),at=i=>`./img/${i}.webp`,Zx="stardust-save-v1",Ta=()=>({started:!1,planet:0,phase:"fly",cleared:[],finished:!1});let Ke=Ta();function TE(){try{const i=localStorage.getItem(Zx);i&&(Ke={...Ta(),...JSON.parse(i)})}catch{}}function bt(i={}){Object.assign(Ke,i);try{localStorage.setItem(Zx,JSON.stringify(Ke))}catch{}}function Jx(){Ke=Ta(),bt()}let ot=null,hi=!1;function PE(i){hi=i,tc()}function RE(){try{const i=window.AudioContext||window.webkitAudioContext;ot||(ot=new i),ot.resume();const e=navigator;e.audioSession&&(e.audioSession.type="playback")}catch{}}const Qx=.4,LE=2.5;let oi=null,vr="",ec=1,fr=null;const Ri=new Map;function tc(){ot&&oi&&oi.gain.setTargetAtTime(hi?0:Qx*ec,ot.currentTime,.25)}function kE(i){if(!Ri.has(i)){for(const e of[...Ri.keys()])Ri.size>=2&&e!==vr&&Ri.delete(e);Ri.set(i,fetch(`./music/${i}.mp3`).then(e=>{if(!e.ok)throw new Error("no music");return e.arrayBuffer()}).then(e=>new Promise((t,n)=>ot.decodeAudioData(e,t,n))))}return Ri.get(i)}function en(i,e=1){if(!ot||(ec=e,oi||(oi=ot.createGain(),oi.gain.value=hi?0:Qx*e,oi.connect(ot.destination)),tc(),(i||"")===vr)||(vr=i||"",fr==null||fr(),fr=null,!i))return;const t=i,n=ot,r=oi;kE(i).then(s=>{if(vr!==t)return;const o=n.createGain();o.connect(r);const a=new Set;let x=0,d=!1;const c=s.duration,l=Math.min(LE,c/4),u=(f,E)=>{if(d)return;const m=n.createBufferSource(),p=n.createGain();m.buffer=s,p.gain.setValueAtTime(0,f),p.gain.linearRampToValueAtTime(1,f+(E?1.2:l)),p.gain.setValueAtTime(1,f+c-l),p.gain.linearRampToValueAtTime(0,f+c),m.connect(p).connect(o),m.start(f),a.add(m),m.onended=()=>a.delete(m);const h=f+c-l;x=window.setTimeout(()=>u(h,!1),Math.max(0,(h-n.currentTime-4)*1e3))};u(n.currentTime+.05,!0),fr=()=>{d=!0,clearTimeout(x);const f=n.currentTime;o.gain.setValueAtTime(o.gain.value,f),o.gain.linearRampToValueAtTime(0,f+1.2),setTimeout(()=>{a.forEach(E=>{try{E.stop()}catch{}}),o.disconnect()},1400)}}).catch(()=>{})}window.__music=()=>vr;function vt(i,e,t="sine",n=.12,r,s=0){if(!ot||hi)return;const o=ot.currentTime+s,a=ot.createOscillator(),x=ot.createGain();a.type=t,a.frequency.setValueAtTime(i,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+e),x.gain.setValueAtTime(n,o),x.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(x).connect(ot.destination),a.start(o),a.stop(o+e+.02)}function gn(i,e=.15,t=1800,n=0){if(!ot||hi)return;const r=ot.currentTime+n,s=ot.createBuffer(1,Math.max(1,Math.floor(ot.sampleRate*i)),ot.sampleRate),o=s.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=Math.random()*2-1;const a=ot.createBufferSource();a.buffer=s;const x=ot.createBiquadFilter();x.type="bandpass",x.frequency.value=t;const d=ot.createGain();d.gain.setValueAtTime(e,r),d.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(x).connect(d).connect(ot.destination),a.start(r)}const _e={tap:()=>vt(700,.06,"sine",.08),blip:i=>i&&vt(i,.04,"square",.03),chime:()=>[523,659,784,1047].forEach((i,e)=>vt(i,.35,"triangle",.1,void 0,e*.09)),wrong:()=>{vt(330,.15,"triangle",.08),vt(262,.25,"triangle",.08,void 0,.14)},slam:()=>{vt(120,.25,"sine",.3,50),gn(.12,.2,400)},tear:()=>{gn(.35,.2,3e3),gn(.2,.15,5e3,.1)},static:()=>{gn(.5,.12,2500),vt(900,.5,"sawtooth",.03,200)},whoosh:()=>{gn(.6,.12,900),vt(200,.6,"sine",.06,900)},land:()=>{vt(900,.5,"sine",.06,150),gn(.15,.2,300,.45)},beep:()=>vt(1200,.1,"square",.06),note:(i,e=0)=>vt(i,.6,"triangle",.09,void 0,e),hiss:()=>gn(.25,.07,5e3),pop:()=>vt(300,.12,"sine",.12,700),pull:()=>{vt(500,.12,"square",.04,900),gn(.08,.1,2500)},creak:()=>vt(170,.55,"sawtooth",.035,330),knock:()=>{vt(110,.12,"sine",.28,60),vt(110,.12,"sine",.28,60,.22)},splash:()=>gn(.3,.1,1200)};let pr=null;function IE(){return pr||(pr=mt("div","dlg hidden",`
    <div class="dlg-portrait"><img alt=""></div>
    <div class="dlg-box paper"><div class="dlg-name"></div><div class="dlg-text"></div><div class="dlg-next">▼</div></div>`),xn("#app").appendChild(pr),pr)}const nc=i=>i.replace(/\{\{[^：:}]*[：:]?([^}]*)\}\}/g,"$1");function Mt(i){const e=IE(),t=e.querySelector(".dlg-portrait"),n=e.querySelector("img"),r=e.querySelector(".dlg-name"),s=e.querySelector(".dlg-text");return new Promise(o=>{if(!i.length)return o();let a=0,x=0,d="",c="";const l=()=>{const f=i[a],E=Ji[f.who]||Ji.sys,m=f.img||E.img;t.classList.toggle("hidden",!m),m&&c!==m?(n.src=at(m),t.classList.remove("in"),t.offsetWidth,t.classList.add("in")):m&&(t.classList.remove("nod"),t.offsetWidth,t.classList.add("nod")),c=m||"",t.dataset.who=m||"",r.textContent=E.name,r.classList.toggle("hidden",!E.name),e.classList.toggle("narration",f.who==="sys");const p=xn("#app");p.classList.remove("fx-shake","fx-flash","fx-static"),p.offsetWidth,f.fx&&(p.classList.add("fx-"+f.fx),f.fx==="static"&&_e.static(),f.fx==="shake"&&_e.slam(),f.fx==="flash"&&_e.chime()),d=nc(f.text),s.textContent="";let h=0;clearInterval(x),x=window.setInterval(()=>{h++,s.textContent=d.slice(0,h),h%2===0&&_e.blip(E.blip),h>=d.length&&(clearInterval(x),x=0)},28)},u=()=>{if(x){clearInterval(x),x=0,s.textContent=d;return}_e.tap(),a++,a>=i.length?(e.classList.add("hidden"),e.removeEventListener("click",u),o()):l()};e.classList.remove("hidden"),e.addEventListener("click",u),l()})}function ua(i){const e=Ji[i.pirate];return`<div class="poster" style="--c:${i.color}">
    <div class="poster-top">通緝</div>
    <div class="poster-img"><img src="${at(e.img)}" alt=""></div>
    <div class="poster-name">${e.name}</div>
    <div class="poster-charge">罪名：${i.charge}</div>
    <div class="poster-seal">琉璃<br>簽發</div>
  </div>`}async function UE(i){const e=mt("div","overlay poster-wrap",ua(i)+'<div class="tap-hint">點一下繼續</div>');nr().appendChild(e),_e.slam(),await new Promise(t=>e.addEventListener("click",()=>t(),{once:!0})),e.remove()}async function ic(i){const e=mt("div","overlay poster-wrap",`<div class="tear">${ua(i)}${ua(i)}</div><div class="stamp">歸還</div>`);nr().appendChild(e),await Wn(500),_e.tear(),e.classList.add("torn"),await Wn(900),_e.chime(),NE(e),await Wn(1500),e.remove()}function NE(i){const e=Et.map(t=>t.color).concat("#f2b94a","#f6ecd8");for(let t=0;t<34;t++){const n=mt("i","bit"),r=Math.random()*Math.PI*2,s=120+Math.random()*220;n.style.cssText=`background:${e[t%e.length]};--x:${Math.cos(r)*s}px;--y:${Math.sin(r)*s-80}px;--r:${Math.random()*720-360}deg;animation-delay:${Math.random()*.15}s;width:${8+Math.random()*10}px;height:${6+Math.random()*8}px`,i.appendChild(n)}}function rc(i){const e=AE[i.name];return e?`<span class="clue-icon pic"><img src="${at(e)}" alt=""></span>`:`<span class="clue-icon">${i.icon}</span>`}function sc(i,e){return new Promise(t=>{const n=mt("div","overlay ask",`<div class="ask-q">${i}</div><div class="ask-cards"></div><div class="ask-reply"></div>`),r=n.querySelector(".ask-cards"),s=n.querySelector(".ask-reply");e.forEach(o=>{const a=mt("button","clue paper",`${rc(o)}<span class="clue-name">${o.name}</span><span class="clue-desc">${o.desc}</span>`);a.addEventListener("click",async()=>{s.textContent=o.reply,o.correct?(_e.chime(),a.classList.add("right"),n.classList.add("locked"),await Wn(2200),n.remove(),t()):(_e.wrong(),a.classList.add("tried"))}),r.appendChild(a)}),nr().appendChild(n)})}function oc(i,e){return new Promise(t=>{const n=mt("div","overlay ask",`<div class="ask-q">${i}</div><div class="choice-row">${e.map((r,s)=>`<button class="big paper" data-i="${s}">${r}</button>`).join("")}</div>`);n.querySelectorAll("button").forEach(r=>r.addEventListener("click",()=>{_e.chime(),n.remove(),t(Number(r.dataset.i))})),nr().appendChild(n)})}function OE(){const i=Et.filter(t=>Ke.cleared.includes(t.id)).map(t=>`<div class="ev paper">${rc(t.evidence)}<div><b>${t.evidence.name}</b><br>${t.evidence.desc}</div></div>`).join(""),e=mt("div","overlay sheet",`<h2>證物夾</h2>${i||"<p>還沒有證物。</p>"}<button class="big paper">關閉</button>`);e.querySelector("button").addEventListener("click",()=>e.remove()),nr().appendChild(e)}function zE(i,e){return new Promise(t=>{var p;const n=mt("div","overlay scan",`
      <video playsinline muted></video><div class="scan-frame"></div>
      <div class="scan-msg">把降落信標放進框框裡</div>
      <div class="scan-bar"><input placeholder="或輸入代碼" maxlength="8" autocapitalize="characters" autocomplete="off"><button class="go">確定</button><button class="back">返回</button></div>`);nr().appendChild(n);const r=n.querySelector("video"),s=n.querySelector(".scan-msg"),o=n.querySelector("input"),a=document.createElement("canvas"),x=a.getContext("2d",{willReadFrequently:!0});let d=null,c=0,l=!1;const u=h=>{l||(l=!0,cancelAnimationFrame(c),d==null||d.getTracks().forEach(F=>F.stop()),n.remove(),t(h))},f=h=>{const F=h.trim().toUpperCase();if(F==="GM00"){u(!1),e();return}if(F===`STARDUST:${i.code}`||F===i.short||F===i.code){_e.beep(),u(!0);return}const C=Et.find(g=>F===`STARDUST:${g.code}`||F===g.short);s.textContent=C?`這是「${C.name}」的信標，不是這裡喔。`:"讀不到這個代碼，再試一次。",_e.wrong()};n.querySelector(".go").addEventListener("click",()=>f(o.value)),n.querySelector(".back").addEventListener("click",()=>u(!1));let E="";const m=()=>{if(!l){if(r.readyState>=2&&r.videoWidth){const h=Math.min(1,480/r.videoWidth);a.width=r.videoWidth*h,a.height=r.videoHeight*h,x.drawImage(r,0,0,a.width,a.height);const F=x.getImageData(0,0,a.width,a.height),C=bE(F.data,F.width,F.height,{inversionAttempts:"dontInvert"});C&&C.data&&C.data!==E&&(E=C.data,f(C.data),setTimeout(()=>E="",2500))}c=requestAnimationFrame(m)}};(p=navigator.mediaDevices)==null||p.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(h=>{if(l){h.getTracks().forEach(F=>F.stop());return}d=h,r.srcObject=h,r.play(),m()}).catch(()=>{s.textContent="相機打不開。請輸入信標卡上的代碼。",n.classList.add("nocam")}),navigator.mediaDevices||(s.textContent="相機打不開。請輸入信標卡上的代碼。",n.classList.add("nocam"))})}async function HE(){try{const i=window.DeviceMotionEvent,e=window.DeviceOrientationEvent,t=[i,e].filter(r=>r&&typeof r.requestPermission=="function").map(r=>r.requestPermission());return t.length?(await Promise.all(t)).every(r=>r==="granted"):!0}catch{return!1}}const Un=6.6,Cn=4.4,Nn=6.6,j0=1.15,VE=[{id:"mochi",x:-2.45,z:.9,h:1.3},{id:"nuonuo",x:-2.2,z:-.9,h:1.15},{id:"changchang",x:-1.15,z:-2.2,h:1.35},{id:"guagua",x:.55,z:-1.55,h:1.3},{id:"gugu",x:1.6,z:-2.3,h:1.35},{id:"piaopiao",x:2.4,z:-1,h:1.15,float:!0},{id:"miaomiao",x:2.5,z:.7,h:1.05},{id:"tux",x:1.5,z:2.2,h:1.1},{id:"doudou",x:-.55,z:-.75,h:.72}],GE=[{key:"p-cake",x:-.35,z:-1.9,h:1.5,say:"cake"},{key:"p-balloons",x:-2.85,z:-2.75,h:2.5},{key:"p-balloons",x:2.85,z:2.6,h:2.3,flip:!0},{key:"p-gifts",x:-2.6,z:2.5,h:.95},{key:"p-crate",x:2.75,z:-2.75,h:.9}];function WE(i){return new Promise(async e=>{let t;i.className="screen party",i.innerHTML="";const n=mt("canvas","party-canvas");i.appendChild(n);try{t=new dE({canvas:n,antialias:!0,alpha:!1})}catch{return i.innerHTML="",e(!1)}t.setPixelRatio(Math.min(devicePixelRatio||1,2)),t.outputColorSpace=yt;const r=new uE;r.background=new Qe("#2b2560");const s=new Vt(72,1,.05,40),o=new gE,a=U=>{const L=o.load(at(U));return L.colorSpace=yt,L.anisotropy=4,L},x=(U,L,j,xe=!1)=>(xe&&(j.wrapS=ai,j.repeat.x=-1,j.offset.x=1),new Ut(new li(U,L),new ki({map:j}))),d=x(Un,Cn,a("cabin-window"));d.position.set(0,Cn/2,-Nn/2),d.name="window",r.add(d);const c=x(Nn,Cn,a("cabin-side"));c.rotation.y=Math.PI/2,c.position.set(-Un/2,Cn/2,0),r.add(c);const l=x(Nn,Cn,a("cabin-side"),!0);l.rotation.y=-Math.PI/2,l.position.set(Un/2,Cn/2,0),r.add(l);const u=x(Un,Cn,a("cabin-side"),!0);u.rotation.y=Math.PI,u.position.set(0,Cn/2,Nn/2),r.add(u);const f=a("cabin-floor");f.wrapS=f.wrapT=ai,f.repeat.set(3,3);const E=new Ut(new li(Un,Nn),new ki({map:f}));E.rotation.x=-Math.PI/2,E.name="floor",r.add(E);const m=a("cabin-floor");m.wrapS=m.wrapT=ai,m.repeat.set(2,2);const p=new Ut(new li(Un,Nn),new ki({map:m,color:"#b9a3dc"}));p.rotation.x=Math.PI/2,p.position.y=Cn,r.add(p);const h=new ki({color:"#1a1440",transparent:!0,opacity:.28,depthWrite:!1}),F=(U,L,j,xe,w=!1,he=0)=>{const q=a(U);w&&(q.wrapS=ai,q.repeat.x=-1,q.offset.x=1);const me=new q0(new la({map:q,transparent:!0,alphaTest:.08}));me.center.set(.5,0),me.position.set(L,he,j),me.scale.set(xe*.8,xe,1),o.load(at(U),pe=>{const ae=pe.image;me.scale.set(xe*ae.width/ae.height,xe,1),Z.scale.setScalar(Math.min(1.5,xe*ae.width/ae.height)*.42),pe.dispose()});const Z=new Ut(new wa(1,24),h);return Z.rotation.x=-Math.PI/2,Z.position.set(L,.012,j),Z.scale.setScalar(xe*.35),r.add(Z,me),me},C=(U,L)=>{const j=document.createElement("canvas");j.width=j.height=128;const xe=j.getContext("2d");xe.fillStyle=L,xe.beginPath(),xe.arc(64,60,46,0,7),xe.fill(),xe.beginPath(),xe.moveTo(44,96),xe.lineTo(64,124),xe.lineTo(84,96),xe.fill(),xe.fillStyle="#2b2560",xe.font="900 66px system-ui,sans-serif",xe.textAlign="center",xe.textBaseline="middle",xe.fillText(U,64,63);const w=new fE(j);w.colorSpace=yt;const he=new q0(new la({map:w,transparent:!0,depthTest:!1}));return he.scale.set(.34,.34,1),he.renderOrder=5,he},g=VE.map(U=>{const L=F(Ji[U.id].img,U.x,U.z,U.h,!1,U.float?.25:0);L.name=U.id;const j=C(U.id==="guagua"?"…":"!",U.id==="guagua"?"#cfc6ee":"#ffd866");return j.position.set(U.x,U.h+(U.float?.25:0)+.28,U.z),r.add(j),{...U,sprite:L,mark:j,done:!1}}),y=GE.map(U=>{const L=F(U.key,U.x,U.z,U.h,!!U.flip);return L.name=U.say?"prop:"+U.say:"",L}),D=mt("div","party-hud",`<div class="party-count paper"></div><div class="party-help paper">${It.help}</div>`);i.appendChild(D);const _=g.filter(U=>U.id!=="guagua"),T=()=>{const U=_.filter(L=>L.done).length;return D.querySelector(".party-count").textContent=U<_.length?`${It.count} ${U}/${_.length}`:It.guaguaReady,U};T();const B=new K(0,j0,2.35);let v=0,S=-.02,k=0,P=null,R=!1,N=!1,z=0,H=performance.now();const I=U=>(U.x=Math.max(-Un/2+.7,Math.min(Un/2-.7,U.x)),U.z=Math.max(-Nn/2+.9,Math.min(Nn/2-.7,U.z)),U),te=(U,L)=>{let j=(L-U)%(Math.PI*2);return j>Math.PI&&(j-=Math.PI*2),j<-Math.PI&&(j+=Math.PI*2),j},Y=()=>{const U=i.clientWidth,L=i.clientHeight;t.setSize(U,L,!1),s.aspect=U/L,s.fov=U<L?78:60,s.updateProjectionMatrix()};Y(),addEventListener("resize",Y);const $=U=>{var xe;const L=Math.min(.05,(U-H)/1e3);if(H=U,P){const w=P.to.clone().sub(B);w.y=0;const he=w.length();if(P.yaw!==null&&(v+=te(v,P.yaw)*Math.min(1,L*6)),he<.04){const q=P;(q.yaw===null||Math.abs(te(v,q.yaw))<.05)&&(P=null,k=0,(xe=q.then)==null||xe.call(q))}else B.add(w.normalize().multiplyScalar(Math.min(he,L*2.6))),k+=L*9}s.position.set(B.x,j0+Math.sin(k)*.025,B.z),s.rotation.set(S,v,0,"YXZ");const j=U/1e3;for(const w of g)w.mark.position.y=w.h+(w.float?.25:0)+.3+Math.sin(j*3+w.x)*.04,w.mark.visible=!w.done&&!R,w.float&&(w.sprite.position.y=.25+Math.sin(j*1.6)*.07);t.render(r,s)},de=U=>{N||($(U),z=requestAnimationFrame(de))};z=requestAnimationFrame(de);const Ae=(U,L)=>Math.atan2(-(U-B.x),-(L-B.z)),G=U=>{const L=I(new K(U.x,0,U.z).add(new K(B.x-U.x,0,B.z-U.z).setLength(1.45))),j=Math.atan2(-(U.x-L.x),-(U.z-L.z));R=!0,P={to:L,yaw:j,then:()=>re(U)}},re=async U=>{if(R=!0,D.classList.add("quiet"),U.id==="guagua"){if(T()<_.length){await Mt(It.guaguaEarly),R=!1,D.classList.remove("quiet");return}return await Mt(It.guaguaFinal),le()}if(await Mt(It.talks[U.id]||[]),U.done||(U.done=!0,_e.chime()),T()===_.length){const L=g.find(j=>j.id==="guagua");r.remove(L.mark),L.mark=C("♥","#ff9ec4"),L.mark.position.set(L.x,L.h+.3,L.z),r.add(L.mark)}R=!1,D.classList.remove("quiet")},le=async()=>{N=!0,cancelAnimationFrame(z),removeEventListener("resize",Y),i.classList.add("fade-out"),await Wn(500),r.traverse(U=>{var L,j,xe,w,he,q,me;(j=(L=U.geometry)==null?void 0:L.dispose)==null||j.call(L),(he=(w=(xe=U.material)==null?void 0:xe.map)==null?void 0:w.dispose)==null||he.call(w),(me=(q=U.material)==null?void 0:q.dispose)==null||me.call(q)}),t.dispose(),delete window.__party,e(!0)},se=new CE;let ue=null;n.addEventListener("pointerdown",U=>{R||(ue={x:U.clientX,y:U.clientY,t:performance.now(),yaw:v,pitch:S,moved:!1},n.setPointerCapture(U.pointerId),D.classList.add("seen"))}),n.addEventListener("pointermove",U=>{if(!ue||R)return;const L=U.clientX-ue.x,j=U.clientY-ue.y;Math.abs(L)+Math.abs(j)>9&&(ue.moved=!0),ue.moved&&(P=null,v=ue.yaw+L*.0062,S=Math.max(-.5,Math.min(.55,ue.pitch+j*.004)))});const Ee=(U,L)=>{const j=n.getBoundingClientRect();se.setFromCamera(new Xe((U-j.left)/j.width*2-1,-((L-j.top)/j.height)*2+1),s);const xe=se.intersectObjects([...g.map(q=>q.sprite),...y.filter(q=>q.name),E,d],!1)[0];if(!xe)return;const w=xe.object.name,he=g.find(q=>q.id===w);if(he)return _e.tap(),G(he);if(w.startsWith("prop:")||w==="window"){_e.tap(),R=!0,D.classList.add("quiet"),Mt([{who:"sys",text:w==="window"?It.window:It[w.slice(5)]}]).then(()=>{R=!1,D.classList.remove("quiet")});return}if(w==="floor"){const q=I(xe.point.clone());P={to:q,yaw:Ae(q.x,q.z)}}};n.addEventListener("pointerup",U=>{const L=ue;ue=null,!(!L||R)&&!L.moved&&performance.now()-L.t<500&&Ee(U.clientX,U.clientY)}),n.addEventListener("pointercancel",()=>{ue=null}),window.__party={guests:()=>g.map(U=>({id:U.id,done:U.done})),busy:()=>R,go:U=>{const L=g.find(j=>j.id===U);L&&!R&&G(L)},look:(U,L=0)=>{v=U,S=L},at:(U,L)=>{B.x=U,B.z=L},stop:()=>{N=!0,cancelAnimationFrame(z)},frame:()=>$(performance.now()),shot:()=>($(performance.now()),n.toDataURL("image/jpeg",.85))}})}const ac=(i,e="")=>`<img class="${e}" src="./img/${i}.webp" alt="" draggable="false">`,XE=()=>ac("cloud"),qE=()=>ac("puff"),xc=()=>`<svg class="hills" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
  <path class="h1" d="M0 16 12 9 25 15 40 5 55 14 70 7 86 15 100 8V40H0z"/>
  <path class="h2" d="M0 24 15 17 30 25 48 15 63 24 80 17 100 25V40H0z"/>
  <path class="h3" d="M0 31 20 26 38 33 58 25 78 32 100 27V40H0z"/></svg>`,$E=()=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8h9l3 3h14v15H3z" fill="#f2b94a"/><path d="M3 13h26v13H3z" fill="#f6d68c"/></svg>',YE=i=>`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12h6l8-6v20l-8-6H5z" fill="#f6ecd8"/>${i?'<path d="M23 11q4 5 0 10M26 7q7 9 0 18" fill="none" stroke="#f6ecd8" stroke-width="2.5" stroke-linecap="round"/>':'<path d="M22 12l7 8M29 12l-7 8" stroke="#e58fb0" stroke-width="3" stroke-linecap="round"/>'}</svg>`,ct={arFovH:60,arFovV:80,arTapSize:120,arAssistAfter:20,arAssistSpeed:14,mazeAccel:14,mazeMaxSpeed:4,mazeFriction:3,mazeTiltFull:25,mazeDragHintAfter:30,mazeAssistAfter:45,mazeAssistAccel:7};window.TUNE=ct;const ps=i=>((i+180)%360+360)%360-180,Bn=(i,e,t)=>Math.max(e,Math.min(t,i)),Ss=i=>{const e=new Image;return e.src=at(i),e},KE=Ss("bg-l2"),jE=Ss("bg-l6"),po=Ss("shot"),ZE=[1,2,3,4,5,6].map(i=>Ss("bullet"+i));function cc(i,e,t,n,r){if(!e.complete||!e.naturalWidth)return;const s=Math.max(t/e.naturalWidth,n/e.naturalHeight),o=e.naturalWidth*s,a=e.naturalHeight*s;i.drawImage(e,(t-o)/2,(n-a)/2,o,a),r&&(i.fillStyle=`rgba(16,14,40,${r})`,i.fillRect(0,0,t,n))}function ir(i,e){return new Promise(t=>{i.className="screen space grey",i.style.setProperty("--c",e.color),i.innerHTML=`<img class="scene-bg s${e.id} grey" src="${at("scene"+e.id)}" alt=""><div class="scene-fade"></div><div class="flight">
      <h2>${e.gameTitle}</h2><p class="hint paper">${e.gameBrief}</p><button class="big paper" id="go">開始</button></div>`,i.querySelector("#go").addEventListener("click",()=>{_e.tap(),t()})})}function rr(i,e){const t=mt("div","skip-corner");let n=0;t.addEventListener("click",()=>{++n>=5&&e()}),i.appendChild(t)}const JE=(i,e)=>QE(i,e,{spots:[[-55,10],[-25,28],[8,4],[36,34],[62,16]],art:XE,label:"麻糬雲",tip:"轉動身體看看四周，或用手指拖動畫面",puffs:!0});async function QE(i,e,t){return await ir(i,e),new Promise(n=>{var H;i.className="screen ar",i.innerHTML=`<video playsinline muted></video><div class="ar-sky ${t.sky||""}"></div><div class="ar-layer"></div>
      <div class="game-hud"><span class="count"></span><span class="tip">${t.tip}</span></div>
      <div class="arrow a-left">◀</div><div class="arrow a-right">▶</div><div class="arrow a-up">▲</div><div class="arrow a-down">▼</div>
      <div class="toast"></div>`;const r=i.querySelector("video"),s=i.querySelector(".ar-layer"),o=i.querySelector(".count"),a=i.querySelector(".toast"),x={l:i.querySelector(".a-left"),r:i.querySelector(".a-right"),u:i.querySelector(".a-up"),d:i.querySelector(".a-down")},d=e.finds||[],l=t.spots.map(([I,te])=>{const Y=mt("button","cloud",t.art());Y.style.width=Y.style.height=ct.arTapSize+"px",s.appendChild(Y);const $={yaw:I,pitch:te,e:Y,found:!1};return Y.addEventListener("click",()=>{if($.found)return;$.found=!0,Y.classList.add("found"),_e.chime(),P=performance.now();const de=l.filter(Ae=>Ae.found).length;a.textContent=d[de-1]||"",a.classList.add("show"),setTimeout(()=>a.classList.remove("show"),2600),f(),de===l.length&&z()}),$}),u=Array.from({length:t.puffs?7:0},(I,te)=>{const Y=mt("div","puff",qE());return s.appendChild(Y),{yaw:-80+te*27,pitch:5+te*13%35,e:Y,ph:te}}),f=()=>{o.textContent=`${t.label} ${l.filter(I=>I.found).length} / ${l.length}`};f();let E=null;(H=navigator.mediaDevices)==null||H.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(I=>{if(k){I.getTracks().forEach(te=>te.stop());return}E=I,r.srcObject=I,r.play(),i.classList.add("has-cam")}).catch(()=>{});let m=null,p=0,h=t.pitch0??12,F=0,C=0;const g=I=>{const te=I;let Y=null;typeof te.webkitCompassHeading=="number"?Y=te.webkitCompassHeading:I.alpha!=null&&(Y=360-I.alpha),!(Y==null||I.beta==null)&&(m==null&&(m=Y),p=p+ps(ps(Y-m)-p)*.2,h=h+(Bn(I.beta-90,-40,70)-h)*.2)};window.addEventListener("deviceorientation",g);let y=0,D=0,_=!1;const T=I=>{_=!0,y=I.clientX,D=I.clientY},B=I=>{if(!_)return;const te=i.getBoundingClientRect();F-=(I.clientX-y)/te.width*ct.arFovH,C=Bn(C+(I.clientY-D)/te.height*ct.arFovV,-50,50),y=I.clientX,D=I.clientY},v=()=>{_=!1};i.addEventListener("pointerdown",T),i.addEventListener("pointermove",B),window.addEventListener("pointerup",v);let S=0,k=!1,P=performance.now(),R=performance.now();const N=I=>{if(k)return;const te=Math.min(.05,(I-R)/1e3);R=I;const Y=i.getBoundingClientRect(),$=Y.width,de=Y.height,Ae=p+F,G=h+C,re=(Ee,U)=>({dx:ps(Ee-Ae),dp:U-G});let le=null,se=1e9;for(const Ee of l){const{dx:U,dp:L}=re(Ee.yaw,Ee.pitch);if(Ee.e.style.transform=`translate(${$/2+U/ct.arFovH*$}px, ${de/2-L/ct.arFovV*de}px) translate(-50%,-50%)`,!Ee.found){const j=Math.hypot(U,L);j<se&&(se=j,le=Ee)}}u.forEach(Ee=>{const{dx:U,dp:L}=re(Ee.yaw+Math.sin(I/1500+Ee.ph)*6,Ee.pitch+Math.cos(I/1100+Ee.ph)*4);Ee.e.style.transform=`translate(${$/2+U/ct.arFovH*$}px, ${de/2-L/ct.arFovV*de}px)`});let ue={l:!1,r:!1,u:!1,d:!1};if(le){const{dx:Ee,dp:U}=re(le.yaw,le.pitch);if((Math.abs(Ee)>ct.arFovH/2-8||Math.abs(U)>ct.arFovV/2-10)&&(Math.abs(Ee)>ct.arFovH/2-8?(ue.l=Ee<0,ue.r=Ee>0):(ue.u=U>0,ue.d=U<0)),(I-P)/1e3>ct.arAssistAfter){const j=ct.arAssistSpeed*te,xe=Math.hypot(Ee,U)||1;xe>2&&(le.yaw-=Ee/xe*j,le.pitch-=U/xe*j)}}x.l.classList.toggle("on",ue.l),x.r.classList.toggle("on",ue.r),x.u.classList.toggle("on",ue.u),x.d.classList.toggle("on",ue.d),S=requestAnimationFrame(N)};S=requestAnimationFrame(N);const z=async()=>{k||(await Wn(2200),k=!0,cancelAnimationFrame(S),window.removeEventListener("deviceorientation",g),window.removeEventListener("pointerup",v),i.removeEventListener("pointerdown",T),i.removeEventListener("pointermove",B),E==null||E.getTracks().forEach(I=>I.stop()),n())};rr(i,()=>{l.forEach(I=>I.found=!0),z()})})}Object.assign(ct,{drawPuffs:10,drawPuffSpeed:2,drawSeconds:8,drawEasyAfter:2,drawHintAfter:3,drawGiveUpAfter:5,drawSnap:.7});async function em(i,e){return await ir(i,e),new Promise(t=>{const n=ct;i.className="screen draw",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="count"></span><span class="tip"></span></div>
      <div class="draw-btns hidden"><button class="big paper" id="release">放它們進來</button><button class="link" id="redo">重畫</button></div>`;const r=i.querySelector("canvas"),s=r.getContext("2d"),o=i.querySelector(".count"),a=i.querySelector(".tip"),x=i.querySelector(".draw-btns"),d=new Image;d.src=at("nuonuo");const c=9;let l=0,u=0,f=1,E=14;(()=>{const U=i.getBoundingClientRect();l=U.width,u=U.height;const L=Math.min(2,window.devicePixelRatio||1);r.width=l*L,r.height=u*L,r.style.width=l+"px",r.style.height=u+"px",s.setTransform(L,0,0,L,0,0),f=l/c,E=u/f})();const p=(U,L,j,xe,w,he=28)=>Array.from({length:he+1},(q,me)=>{const Z=xe+(w-xe)*me/he;return{x:U+Math.cos(Z)*j,y:L+Math.sin(Z)*j}}),h=U=>{const L=E*.84,j={x:0,y:L,w:c,h:E-L};if(U===0){const w={x:c/2,y:L-.8};return{nuo:w,solids:[j],pipes:[{x:c/2,y:E*.16}],ink:6.5,hint:p(w.x,L,1.7,Math.PI,Math.PI*2)}}if(U===1){const w={x:c/2,y:L-.8},he=E*.56;return{nuo:w,solids:[j,{x:0,y:he,w:c*.3,h:L-he},{x:c*.7,y:he,w:c*.3,h:L-he}],pipes:[{x:c*.14,y:E*.16},{x:c*.86,y:E*.16}],ink:5,hint:[{x:c*.3,y:he+.5},{x:c*.7,y:he+.5}]}}const xe={x:c/2,y:E*.5};return{nuo:xe,solids:[{x:c/2-1.1,y:xe.y+.8,w:2.2,h:.35}],pipes:[{x:c*.12,y:E*.2},{x:c*.88,y:E*.2},{x:c/2,y:E*.9}],ink:12,hint:p(xe.x,xe.y,1.75,0,Math.PI*2,40)}};let F=0,C=h(0),g=0,y="draw",D=[],_=0,T=!1,B=0,v=!1,S=0,k=0,P=[];const R=(U,L,j=0)=>U.x>L.x-j&&U.x<L.x+L.w+j&&U.y>L.y-j&&U.y<L.y+L.h+j,N=U=>Math.hypot(U.x-C.nuo.x,U.y-C.nuo.y)>.95&&!C.solids.some(L=>R(U,L,-.05)),z=()=>{o.textContent=`拉糖牆 ${F+1} / 3`,a.textContent=y==="draw"?"用手指畫一條線，擋在諾諾和管線之間。不用急。":y==="ready"?"畫好了嗎？可以重畫。":y==="run"?"撐住！":y==="won"?"擋住了！":"差一點！再畫一次。",x.classList.toggle("hidden",y!=="ready")},H=U=>{const L=r.getBoundingClientRect();return{x:(U.clientX-L.left)/f,y:(U.clientY-L.top)/f}},I=U=>{if(y!=="draw"&&y!=="ready")return;const L=H(U);N(L)&&(y="draw",D=[L],_=0,T=!0,z())},te=U=>{if(!T)return;const L=H(U),j=D[D.length-1],xe=Math.hypot(L.x-j.x,L.y-j.y);xe<.1||!N(L)||_+xe>C.ink||(D.push(L),_+=xe)},Y=(U,L)=>{const j=Bn(U.x,L.x,L.x+L.w),xe=Bn(U.y,L.y,L.y+L.h);if(j!==U.x||xe!==U.y)return{x:j,y:xe};const w=[U.x-L.x,L.x+L.w-U.x,U.y-L.y,L.y+L.h-U.y],he=Math.min(...w);return he===w[0]?{x:L.x,y:U.y}:he===w[1]?{x:L.x+L.w,y:U.y}:he===w[2]?{x:U.x,y:L.y}:{x:U.x,y:L.y+L.h}},$=()=>{if(!T)return;if(T=!1,_<.8){D=[],_=0;return}const U=D[0],L=D[D.length-1];if(_>3&&Math.hypot(U.x-L.x,U.y-L.y)<1.1)D.push({...U});else for(const j of[0,1]){const xe=j?D[D.length-1]:D[0];let w=null,he=n.drawSnap;for(const q of C.solids){const me=Y(xe,q),Z=Math.hypot(me.x-xe.x,me.y-xe.y);Z<he&&(he=Z,w=me)}w&&(j?D.push(w):D.unshift(w))}y="ready",_e.tap(),z()};r.addEventListener("pointerdown",I),r.addEventListener("pointermove",te),window.addEventListener("pointerup",$);const de=()=>{const U=g>=n.drawEasyAfter,L=Math.round(n.drawPuffs*(U?.6:1));P=Array.from({length:L},(j,xe)=>{const w=xe%C.pipes.length;return{x:C.pipes[w].x,y:C.pipes[w].y,vx:0,vy:0,at:xe*2.4/L,pipe:w,ph:xe*1.7,live:!1}}),y="run",B=performance.now(),_e.whoosh(),z()};x.querySelector("#release").addEventListener("click",de),x.querySelector("#redo").addEventListener("click",()=>{D=[],_=0,y="draw",z()});const Ae=()=>{const U=[];for(let L=1;L<D.length;L++)U.push([D[L-1],D[L],.13]);for(const L of C.solids){const j=[{x:L.x,y:L.y},{x:L.x+L.w,y:L.y},{x:L.x+L.w,y:L.y+L.h},{x:L.x,y:L.y+L.h}];for(let xe=0;xe<4;xe++)U.push([j[xe],j[(xe+1)%4],.02])}return U},G=()=>{if(!v){if(F++,F>=3)return Ee();C=h(F),g=0,D=[],_=0,P=[],y="draw",z()}},re=()=>{y="lost",g++,_e.wrong(),z(),setTimeout(()=>{if(!v){if(g>=n.drawGiveUpAfter){y="won",a.textContent="灰塵球累了，自己飄走了。",_e.chime(),setTimeout(G,1600);return}P=[],D=[],_=0,y="draw",z(),g>=n.drawHintAfter&&(a.textContent="照著虛線畫畫看。")}},1300)},le=.24;let se=performance.now();const ue=U=>{if(v)return;const L=Math.min(.033,(U-se)/1e3);if(se=U,y==="run"){const q=(U-B)/1e3,me=Ae(),Z=Math.max(...C.pipes.map(ae=>Math.hypot(ae.x-C.nuo.x,ae.y-C.nuo.y))),pe=Math.max(n.drawPuffSpeed,Z/2.5)*(g>=n.drawEasyAfter?.75:1);for(const ae of P){if(q<ae.at)continue;ae.live=!0;const b=C.nuo.x-ae.x,A=C.nuo.y-ae.y,O=Math.hypot(b,A)||1,ee=Math.sin(U/400+ae.ph)*.6,oe=(b/O-A/O*ee)*pe,ne=(A/O+b/O*ee)*pe;ae.vx+=(oe-ae.vx)*.08,ae.vy+=(ne-ae.vy)*.08,ae.x+=ae.vx*L,ae.y+=ae.vy*L;for(let be=0;be<2;be++)for(const[Ce,De,qe]of me){const fe=De.x-Ce.x,Me=De.y-Ce.y,ke=fe*fe+Me*Me||1e-6,Ie=Bn(((ae.x-Ce.x)*fe+(ae.y-Ce.y)*Me)/ke,0,1),we=Ce.x+fe*Ie,We=Ce.y+Me*Ie;let Ue=ae.x-we,$e=ae.y-We;const V=Math.hypot(Ue,$e),ve=le+qe;if(V<ve){V<1e-4&&(Ue=-Me,$e=fe);const ie=Math.hypot(Ue,$e)||1;Ue/=ie,$e/=ie,ae.x=we+Ue*ve,ae.y=We+$e*ve;const ce=ae.vx*Ue+ae.vy*$e;ce<0&&(ae.vx-=ce*Ue,ae.vy-=ce*$e)}}if(ae.x=Bn(ae.x,le,c-le),ae.y=Bn(ae.y,le,E-le),Math.hypot(ae.x-C.nuo.x,ae.y-C.nuo.y)<le+.6){re();break}}y==="run"&&q>n.drawSeconds&&(y="won",_e.chime(),z(),setTimeout(G,1500))}y==="won"&&(k+=L*6),s.fillStyle="#1b1a3c",s.fillRect(0,0,l,u),cc(s,KE,l,u,.3);for(const q of C.solids)s.fillStyle="rgba(12,9,34,.35)",s.fillRect(q.x*f+3,q.y*f+5,q.w*f,q.h*f),s.fillStyle=F<2||q.h>1?"#f3b7cb":"#f6ecd8",s.fillRect(q.x*f,q.y*f,q.w*f,q.h*f),s.fillStyle="rgba(255,255,255,.35)",s.fillRect(q.x*f,q.y*f,q.w*f,5);for(const q of C.pipes)s.fillStyle="#56557a",s.beginPath(),s.arc(q.x*f,q.y*f,.62*f,0,7),s.fill(),s.fillStyle="#100f26",s.beginPath(),s.arc(q.x*f,q.y*f,.42*f,0,7),s.fill();s.save(),s.translate(C.nuo.x*f,C.nuo.y*f),s.rotate(k+F*2.1),s.strokeStyle="#f2b94a",s.lineWidth=.12*f,s.beginPath(),s.arc(0,0,.82*f,0,7),s.stroke();for(let q=0;q<6;q++)s.rotate(Math.PI/3),s.beginPath(),s.moveTo(0,0),s.lineTo(.82*f,0),s.lineWidth=.05*f,s.stroke();if(s.restore(),d.complete&&d.naturalWidth){const q=1.45*f,me=q*(d.naturalWidth/d.naturalHeight);s.drawImage(d,C.nuo.x*f-me/2,C.nuo.y*f-q/2,me,q)}const j=q=>{s.beginPath(),q.forEach((me,Z)=>Z?s.lineTo(me.x*f,me.y*f):s.moveTo(me.x*f,me.y*f))};g>=n.drawHintAfter&&(y==="draw"||y==="ready")&&(s.setLineDash([10,12]),s.strokeStyle="rgba(246,236,216,.6)",s.lineWidth=4,j(C.hint),s.stroke(),s.setLineDash([])),D.length>1&&(s.lineCap="round",s.lineJoin="round",s.strokeStyle="rgba(12,9,34,.4)",s.lineWidth=.3*f,s.save(),s.translate(2,4),j(D),s.stroke(),s.restore(),s.strokeStyle="#e58fb0",s.lineWidth=.28*f,j(D),s.stroke(),s.strokeStyle="#fbd6e3",s.lineWidth=.08*f,s.setLineDash([14,10]),j(D),s.stroke(),s.setLineDash([]));for(const q of P){if(!q.live)continue;const me=q.x*f,Z=q.y*f,pe=le*f;s.fillStyle=y==="won"?"rgba(139,138,153,.35)":"#8b8a99";for(let ae=0;ae<5;ae++){const b=ae/5*6.28+q.ph;s.beginPath(),s.arc(me+Math.cos(b)*pe*.5,Z+Math.sin(b)*pe*.5,pe*.7,0,7),s.fill()}s.fillStyle="#2a2240",s.beginPath(),s.arc(me-pe*.3,Z-pe*.1,pe*.16,0,7),s.arc(me+pe*.3,Z-pe*.1,pe*.16,0,7),s.fill()}const xe=l*.5,w=(l-xe)/2,he=88;if((y==="draw"||y==="ready")&&(s.fillStyle="rgba(246,236,216,.2)",s.fillRect(w,he,xe,10),s.fillStyle="#e58fb0",s.fillRect(w,he,xe*(1-_/C.ink),10)),y==="run"){const q=1-(U-B)/1e3/n.drawSeconds;s.fillStyle="rgba(246,236,216,.2)",s.fillRect(w,he,xe,10),s.fillStyle="#f2b94a",s.fillRect(w,he,xe*Math.max(0,q),10)}S=requestAnimationFrame(ue)};z(),S=requestAnimationFrame(ue);const Ee=()=>{v||(v=!0,cancelAnimationFrame(S),window.removeEventListener("pointerup",$),t())};rr(i,Ee)})}Object.assign(ct,{scanHueMin:150,scanHueMax:197,scanSatMin:.25,scanValMin:.2,scanShare:.4,scanFillSeconds:2.2,scanButtonAfter:35});function tm(i,e,t){i/=255,e/=255,t/=255;const n=Math.max(i,e,t),r=Math.min(i,e,t),s=n-r;let o=0;return s&&(n===i?o=(e-t)/s%6:n===e?o=(t-i)/s+2:o=(i-e)/s+4,o*=60,o<0&&(o+=360)),[o,n?s/n:0,n]}async function nm(i,e){return await ir(i,e),new Promise(t=>{const n=ct;i.className="screen ar scanlvl",i.innerHTML=`<video playsinline muted></video><div class="ar-sky storm"></div><div class="bolt"></div>
      <div class="game-hud"><span class="count">雷電探測器</span><span class="tip">把青色的東西放進圈圈裡</span></div>
      <div class="reticle" style="background-image:url(${at("scan-ring")})"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="47.5" class="r-bg"/><circle cx="60" cy="60" r="47.5" class="r-fill" pathLength="100"/></svg><i class="swatch"></i></div>
      <button class="big paper found-btn hidden">我找到圍巾了</button><div class="toast"></div>`;const r=i.querySelector("video"),s=i.querySelector(".tip"),o=i.querySelector(".r-fill"),a=i.querySelector(".swatch"),x=i.querySelector(".found-btn"),d=i.querySelector(".toast"),c=i.querySelector(".reticle"),l=document.createElement("canvas");l.width=l.height=48;const u=l.getContext("2d",{willReadFrequently:!0});let f=null,E=!1,m=0,p=0,h=performance.now();const F=h,C=()=>{s.textContent="相機打不開。找到青色的圍巾後，按下面的按鈕。",x.classList.remove("hidden")};navigator.mediaDevices?navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(D=>{if(E){D.getTracks().forEach(_=>_.stop());return}f=D,r.srcObject=D,r.play(),i.classList.add("has-cam")}).catch(C):C();const g=()=>{if(E)return;const D=performance.now(),_=(D-h)/1e3;h=D;let T=!1;if(r.readyState>=2&&r.videoWidth){const B=Math.min(r.videoWidth,r.videoHeight)*.22;u.drawImage(r,(r.videoWidth-B)/2,(r.videoHeight-B)/2,B,B,0,0,48,48);const v=u.getImageData(0,0,48,48).data;let S=0,k=0,P=0,R=0,N=0;for(let z=0;z<v.length;z+=16){const[H,I,te]=tm(v[z],v[z+1],v[z+2]);S++,P+=v[z],R+=v[z+1],N+=v[z+2],H>=n.scanHueMin&&H<=n.scanHueMax&&I>=n.scanSatMin&&te>=n.scanValMin&&k++}a.style.background=`rgb(${P/S|0},${R/S|0},${N/S|0})`,T=k/S>=n.scanShare}if(T&&(m=Math.min(1,m+_/n.scanFillSeconds),D-p>350&&(_e.blip(900+m*600),p=D)),c.classList.toggle("hot",T),i.classList.toggle("zap",T),o.style.strokeDasharray=`${m*100} 100`,o.style.opacity=m>0?"1":"0",(D-F)/1e3>n.scanButtonAfter&&x.classList.remove("hidden"),m>=1)return y();setTimeout(g,110)},y=async()=>{E||(E=!0,_e.chime(),i.classList.add("zap","done"),d.textContent="找到了！是腸腸的圍巾——閃電被它接住了。",d.classList.add("show"),x.classList.add("hidden"),await Wn(2600),f==null||f.getTracks().forEach(D=>D.stop()),t())};x.addEventListener("click",y),rr(i,y),g()})}Object.assign(ct,{compassTarget:245,compassTolerance:30,compassHold:1.2,compassButtonAfter:8,skyAssistAfter:20,skyTapRadius:56});Object.assign(ct,{bossSeconds:70,bossShotDamage:.3,bossBulletSpeed:90,bossSlowPerHit:.88,bossAssistEvery:4,bossAssistCooldown:9,bossAssistDamage:4});async function im(i,e){return await ir(i,e),new Promise(t=>{const n=ct,r=Et.map((L,j)=>({key:L.pirate,name:Ji[L.pirate].name,color:L.color,move:ho.assists[j],ready:0,here:!1}));i.className="screen boss",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="tip">按住螢幕拖動星塵號。會自動發射。</span></div>
      <div class="assists">${r.map((L,j)=>`<button class="assist" data-i="${j}" style="--c:${L.color}" disabled><img src="${at(L.key)}" alt="${L.name}"><i></i></button>`).join("")}</div><div class="toast"></div>`;const s=i.querySelector("canvas"),o=s.getContext("2d"),a=i.querySelector(".toast"),x=i.querySelector(".tip"),d=[...i.querySelectorAll(".assist")];let c=0,l=0;(()=>{const L=i.getBoundingClientRect();c=L.width,l=L.height;const j=Math.min(2,window.devicePixelRatio||1);s.width=c*j,s.height=l*j,s.style.width=c+"px",s.style.height=l+"px",o.setTransform(j,0,0,j,0,0)})();const f=new Image;f.src=at("boss");const E=new Image;E.src=at("ship");let m=[],p=[],h=100,F=1,C=1,g=0,y=0,D="#fff",_=0,T=!1,B=0;const v={x:c/2,y:l*.72};let S=null,k=-1;const P=()=>({x:c/2+Math.sin(_*.7)*c*.18,y:l*.2+Math.sin(_*1.3)*10}),R=Et.map(L=>L.color),N=L=>{a.textContent=L,a.classList.add("show"),setTimeout(()=>a.classList.remove("show"),1700)},z=L=>{if(k!==-1)return;k=L.pointerId;const j=s.getBoundingClientRect();S={x:L.clientX-j.left,y:L.clientY-j.top}},H=L=>{if(L.pointerId!==k)return;const j=s.getBoundingClientRect();S={x:L.clientX-j.left,y:L.clientY-j.top}},I=L=>{L.pointerId===k&&(k=-1,S=null)};s.addEventListener("pointerdown",z),s.addEventListener("pointermove",H),window.addEventListener("pointerup",I),window.addEventListener("pointercancel",I),d.forEach((L,j)=>L.addEventListener("click",()=>{const xe=r[j];!xe.here||_<xe.ready||F==="end"||(xe.ready=_+n.bossAssistCooldown,m=[],y=1,D=xe.color,_e.whoosh(),_e.chime(),N(`${xe.name}：「${xe.move}！」`),(F===1||F===2)&&(h-=n.bossAssistDamage))}));const te=async()=>{F="shield",m=[],p=[],_e.slam(),N("海盜王張開了一層護盾！"),await Wn(1500),await sc(ho.question,ho.clues),en("boss2",.7),F=2,y=1,D="#fff",_e.tear(),N("護盾碎了！海盜們，一起上！"),x.textContent="躲進發光的那一排。點下面的夥伴來幫忙！"};let Y=0,$=0,de=0,Ae=0,G=2,re=2,le=0,se=0,ue=performance.now();const Ee=L=>{if(T)return;const j=Math.min(.033,(L-ue)/1e3);ue=L;const xe=F===1||F===2;xe&&(_+=j);const w=P(),he=n.bossBulletSpeed*C;if(xe){if(h-=100/n.bossSeconds*j,r.forEach((Z,pe)=>{!Z.here&&_>3+pe*n.bossAssistEvery&&(Z.here=!0,d[pe].disabled=!1,d[pe].classList.add("in"),_e.blip(600+pe*80),N(`${Z.name}趕來幫忙了！`)),d[pe].classList.toggle("cool",Z.here&&_<Z.ready)}),S&&(v.x+=(Bn(S.x,20,c-20)-v.x)*.35,v.y+=(Bn(S.y-78,l*.34,l-150)-v.y)*.35),L-se>170&&(p.push({x:v.x,y:v.y-24}),se=L),F===1){const Z=Math.floor(_/6)%2;if(Z===0&&_-Y>1.7){Y=_;const pe=Math.atan2(v.y-w.y,v.x-w.x)+(Math.random()-.5)*.6;for(let ae=0;ae<16;ae++){const b=ae/16*6.283;Math.abs(ps((b-pe)*180/Math.PI))<34||m.push({x:w.x,y:w.y,vx:Math.cos(b),vy:Math.sin(b),c:R[ae%6]})}}if(Z===1&&_-$>2.2){$=_;const pe=Math.atan2(v.y-w.y,v.x-w.x);for(const ae of[-.55,-.3,.3,.55])m.push({x:w.x,y:w.y,vx:Math.cos(pe+ae),vy:Math.sin(pe+ae),c:R[Math.abs(Math.round(ae*10))%6]})}h<=50&&te()}else{if(Math.floor(_/7)%2===0){if(_-le>5&&(le=_,G=re,re=(G+1+Math.floor(Math.random()*4))%6),_-de>.55){de=_;for(let pe=0;pe<6;pe++)pe!==G&&!(_-le>3.6&&pe===re)&&m.push({x:(pe+.5)*(c/6),y:l*.3,vx:0,vy:1.25,c:R[pe]})}}else if(_-Ae>.16){Ae=_;for(const pe of[0,Math.PI]){const ae=_*1.4+pe;m.push({x:w.x,y:w.y,vx:Math.cos(ae),vy:Math.sin(ae),c:R[Math.floor(_*3)%6]})}}h<=0&&(F="end",m=[],y=1.6,D="#fff",_e.chime(),_e.tear(),N("顏色，全都散開了——"),setTimeout(U,2400))}for(const Z of m)Z.x+=Z.vx*he*j,Z.y+=Z.vy*he*j;m=m.filter(Z=>Z.x>-30&&Z.x<c+30&&Z.y>-30&&Z.y<l-110);for(const Z of p)Z.y-=560*j;if(p=p.filter(Z=>Z.y<-20?!1:Math.abs(Z.x-w.x)<70&&Math.abs(Z.y-w.y)<70?(h-=n.bossShotDamage,!1):!0),g=Math.max(0,g-j),g<=0){for(const Z of m)if(Math.hypot(Z.x-v.x,Z.y-v.y)<14){g=1.4,C=Math.max(.5,C*n.bossSlowPerHit),_e.wrong();break}}}o.fillStyle="#1b1a3c",o.fillRect(0,0,c,l),cc(o,jE,c,l,.15);for(let Z=0;Z<40;Z++)o.fillStyle="rgba(246,236,216,.5)",o.fillRect(Z*97%c,(Z*53+L/20)%l,2,2);if(F===2&&Math.floor(_/7)%2===0){const Z=c/6;o.fillStyle="rgba(242,185,74,.18)",o.fillRect(G*Z,l*.3,Z,l),o.strokeStyle="rgba(242,185,74,.7)",o.lineWidth=3,o.setLineDash([8,8]),o.strokeRect(G*Z+2,l*.3,Z-4,l*.56),o.setLineDash([]),_-le>3.6&&(o.fillStyle=`rgba(242,185,74,${.1+.1*Math.sin(L/90)})`,o.fillRect(re*Z,l*.3,Z,l))}if(f.complete&&f.naturalWidth&&F!=="end"){const pe=170*(f.naturalWidth/f.naturalHeight);o.drawImage(f,w.x-pe/2,w.y-170/2,pe,170)}F==="shield"&&(o.strokeStyle="#c9b6e4",o.lineWidth=8,o.setLineDash([18,10]),o.beginPath(),o.arc(w.x,w.y,104+Math.sin(L/150)*4,0,7),o.stroke(),o.setLineDash([]));for(const Z of m){const pe=ZE[Math.max(0,R.indexOf(Z.c))];pe&&pe.complete&&pe.naturalWidth?o.drawImage(pe,Z.x-15,Z.y-15,30,30):(o.fillStyle=Z.c,o.beginPath(),o.arc(Z.x,Z.y,11,0,7),o.fill(),o.fillStyle="#fffaf0",o.beginPath(),o.arc(Z.x,Z.y,5,0,7),o.fill())}for(const Z of p)po.complete&&po.naturalWidth?o.drawImage(po,Z.x-9,Z.y-12,18,18):(o.fillStyle="#f2b94a",o.fillRect(Z.x-2,Z.y-8,4,14));g>0&&Math.floor(L/90)%2||(E.complete&&E.naturalWidth&&o.drawImage(E,v.x-32,v.y-26,64,46),o.fillStyle="#fff",o.beginPath(),o.arc(v.x,v.y,4,0,7),o.fill());const q=c-40;o.fillStyle="rgba(246,236,216,.2)",o.fillRect(20,58,q,12);const me=o.createLinearGradient(20,0,20+q,0);R.forEach((Z,pe)=>me.addColorStop(pe/5,Z)),o.fillStyle=me,o.fillRect(20,58,q*Math.max(0,h)/100,12),y>0&&(o.fillStyle=D,o.globalAlpha=Math.min(.8,y*.8),o.fillRect(0,0,c,l),o.globalAlpha=1,y-=j*2.2),B=requestAnimationFrame(Ee)};B=requestAnimationFrame(Ee);const U=()=>{T||(T=!0,cancelAnimationFrame(B),window.removeEventListener("pointerup",I),window.removeEventListener("pointercancel",I),t())};rr(i,U)})}const Hi=[60,490,920,1350,1780],Z0=[70,290,70,290,70],Pa=430,Gt=2262,J0=5,Bt={x:210,y:2206,r:38},Ht={heroSpeed:70,monSpeed:26,bossHp:60,dmgWater:1,dmgPoison:1.5,dmgLava:2,dmgRock:20,rewindDelay:.9},rm=[["W0","T0"],["W1","T1"],["Wa","Lb","T2"],["B3","T3"],["L4","B4","P3"]];function Es(i,e){const t=Hi[i]+Pa;return i!==3?t:e>=224?t+10*(344-e)/120:e>=196?t+10:e>180?t+10*(e-180)/16:t}class sm{constructor(){this.segs=[],this.pins=[],this.ps=[],this.rocks=[],this.mons=[],this.hero={room:0,st:"ledge",x:Z0[0],y:Hi[0],vy:0,dir:1,walking:!1},this.gems=0,this.bossHp=Ht.bossHp,this.won=!1,this.winT=0,this.hurtT=0,this.time=0,this.rewinds=0,this.ev=[],this.snap="";const e=(o,a,x,d)=>this.segs.push({x1:o,y1:a,x2:x,y2:d}),t=(o,a,x,d,c,l,u=!1)=>{const f=Math.hypot(c-x,l-d),E=(c-x)/f,m=(l-d)/f;this.pins.push({id:o,room:a,ax:x,ay:d,bx:c,by:l,hx:c+E*22,hy:l+m*22,pulled:!1,t:0,trap:u})},n=(o,a,x,d,c,l=5)=>{for(let u=0;u<c;u++)for(let f=0;f<x;f++){const E=a+f*(l*2+.5),m=d-u*(l*2+.5);this.ps.push({x:E,y:m,px:E,py:m,k:o,r:l,c:0})}},r=(o,a,x,d)=>{e(o,x,o,d),e(a,x,a,d)},s=(o,a,x)=>{e(o,x,o,x-14),e(a,x,a,x-14)};e(16,-260,16,Gt),e(344,-260,344,Gt),e(16,Gt-8,344,Gt-8),e(16,60,36,60),e(104,60,344,60),t("T0",0,30,60,110,60,!0),e(16,490,150,490),e(150,490,157,516),e(157,516,243,516),e(243,516,250,490),e(250,490,256,490),e(324,490,344,490),t("T1",1,330,490,250,490,!0),s(253,327,490),r(145,255,150,260),t("W0",0,261,260,139,260),n("water",152,9,251,4),n("lava",164,8,506,2),r(268,312,200,250),t("G0",0,262,250,318,250),n("gem",281,2,241,2,6),e(16,920,36,920),e(104,920,344,920),t("T2",2,30,920,110,920,!0),s(33,107,920),r(90,160,580,690),t("L1",1,165,690,84,690),n("gem",105,3,681,1,6),n("lava",98,6,668,4),r(170,236,580,690),t("W1",1,165,690,242,690),n("water",178,6,681,8),this.mons.push({room:1,x:125,alive:!0}),e(16,1350,150,1350),e(150,1350,157,1376),e(157,1376,243,1376),e(243,1376,250,1350),e(250,1350,256,1350),e(324,1350,344,1350),t("T3",3,330,1350,250,1350,!0),s(253,327,1350),r(160,240,990,1200),t("Wa",2,246,1090,154,1090),t("Lb",2,246,1200,154,1200),n("water",168,7,1081,7),n("lava",168,7,1191,3),n("poison",164,8,1366,2),r(286,330,1100,1150),t("G2",2,336,1150,280,1150),n("gem",299,2,1141,2,6),e(16,1780,36,1780),e(104,1780,180,1780),e(180,1780,196,1790),e(224,1790,344,1780),t("T4",4,30,1780,110,1780,!0),s(33,107,1780),r(97,143,1420,1520),t("B3",3,91,1520,149,1520),this.rocks.push({x:120,y:1494,vx:0,vy:0,r:17,spent:!1}),r(185,235,1430,1530),t("P3",3,179,1530,241,1530),n("poison",194,4,1521,7),this.mons.push({room:3,x:120,alive:!0}),e(16,2210,150,2210),e(150,2210,158,2244),e(158,2244,262,2244),e(262,2244,270,2210),e(270,2210,344,2210),r(150,196,1870,1970),t("B4",4,202,1970,144,1970),this.rocks.push({x:173,y:1944,vx:0,vy:0,r:17,spent:!1}),r(262,330,1870,1970),t("L4",4,336,1970,256,1970),n("lava",271,5,1961,6),e(344,2070,262,2110);for(let o=0;o<120;o++)this.physics(1/60);this.ev=[],this.save()}pull(e){const t=this.pins.find(n=>n.id===e);return!t||t.pulled?"gone":this.hurtT>0||this.won?"busy":t.room>this.hero.room?"later":t.trap&&this.hero.st!=="ledge"?"busy":(t.pulled=!0,t.trap&&(this.hero.st="fall",this.hero.vy=0),"")}retry(){this.won||this.restore()}hint(){for(const e of rm[this.hero.room])if(!this.pins.find(n=>n.id===e).pulled)return e;return null}stuck(){const e=this.hero;return this.won||e.room===4?!1:e.st==="floor"&&!e.walking&&this.pins.every(t=>t.room!==e.room||t.pulled)}save(){this.snap=JSON.stringify({ps:this.ps,pins:this.pins,rocks:this.rocks,mons:this.mons,hero:this.hero,gems:this.gems,bossHp:this.bossHp})}restore(){const e=JSON.parse(this.snap);this.ps=e.ps,this.pins=e.pins,this.rocks=e.rocks,this.mons=e.mons,this.hero=e.hero,this.gems=e.gems,this.bossHp=e.bossHp,this.hurtT=0}hurt(){this.hurtT>0||(this.hurtT=Ht.rewindDelay,this.rewinds++,this.ev.push({t:"hurt",x:this.hero.x,y:this.hero.y}))}step(e){if(this.hurtT>0){this.hurtT-=e,this.hurtT<=0&&this.restore();return}if(this.time+=e,this.physics(e),this.won){this.winT+=e,this.spring(e);return}this.logic(e)}active(){const e=this.segs.slice();for(const t of this.pins)t.t>=1||e.push({x1:t.ax+(t.bx-t.ax)*t.t,y1:t.ay+(t.by-t.ay)*t.t,x2:t.bx,y2:t.by});return e}physics(e){for(const x of this.pins)x.pulled&&x.t<1&&(x.t=Math.min(1,x.t+e/.22));const t=this.active(),n=3,r=e/n,s=1100*r*r,o=this.ps,a=t.map(x=>[Math.min(x.x1,x.x2)-12,Math.max(x.x1,x.x2)+12,Math.min(x.y1,x.y2)-12,Math.max(x.y1,x.y2)+12]);for(let x=0;x<n;x++){for(const c of o){const l=c.k==="lava"?.985:.998;let u=(c.x-c.px)*l,f=(c.y-c.py)*l+s;const E=Math.hypot(u,f);E>4&&(u*=4/E,f*=4/E),c.px=c.x,c.py=c.y,c.x+=u,c.y+=f,c.c>0&&(c.c-=r)}const d=new Map;for(let c=0;c<o.length;c++){const l=Math.floor(o[c].x/12)+Math.floor((o[c].y+600)/12)*64,u=d.get(l);u?u.push(c):d.set(l,[c])}for(let c=0;c<2;c++){for(let l=0;l<o.length;l++){const u=o[l];if(u.dead)continue;const f=Math.floor(u.x/12),E=Math.floor((u.y+600)/12);for(let m=-1;m<=1;m++)for(let p=-1;p<=1;p++){const h=d.get(f+p+(E+m)*64);if(h)for(const F of h){if(F<=l)continue;const C=o[F];if(C.dead)continue;const g=C.x-u.x,y=C.y-u.y,D=u.r+C.r,_=g*g+y*y;if(_>=D*D||(c===0&&this.react(u,C),u.dead||C.dead))continue;const T=Math.sqrt(_)||.01,B=D-T,v=g/T,S=_?y/T:-1,k=u.k==="stone"&&C.k!=="stone"?.2:C.k==="stone"&&u.k!=="stone"?.8:.5;u.x-=v*B*k,u.y-=S*B*k,C.x+=v*B*(1-k),C.y+=S*B*(1-k),u.k==="stone"&&C.k==="stone"&&(u.px+=(u.x-u.px)*.15,C.px+=(C.x-C.px)*.15)}}}for(const l of o)if(!l.dead)for(let u=0;u<t.length;u++){const f=a[u];if(!(l.x<f[0]||l.x>f[1]||l.y<f[2]||l.y>f[3])&&om(l,t[u],l.r+J0)){const E=l.k==="stone"||l.k==="gem"?.4:l.k==="lava"?.06:0;E&&(l.px+=(l.x-l.px)*E)}}}for(const c of this.rocks){c.vy=Math.min(600,c.vy+1100*r),c.x+=c.vx*r,c.y+=c.vy*r;for(const l of t){const u=lc(c.x,c.y,l),f=c.x-u.x,E=c.y-u.y,m=Math.hypot(f,E),p=c.r+J0;if(m>=p)continue;const h=m?f/m:0,F=m?E/m:-1;c.x=u.x+h*p,c.y=u.y+F*p;const C=c.vx*h+c.vy*F;C<0&&(C<-200&&this.ev.push({t:"thud",x:c.x,y:c.y}),c.vx-=C*h,c.vy-=C*F),c.vx*=.8,c.vy*=.98}for(const l of o){const u=l.x-c.x,f=l.y-c.y,E=c.r+l.r,m=u*u+f*f;if(m<E*E){const p=Math.sqrt(m)||.01;l.x=c.x+u/p*E,l.y=c.y+f/p*E}}}}o.some(x=>x.dead||x.y>Gt+40)&&(this.ps=o.filter(x=>!x.dead&&x.y<=Gt+40))}react(e,t){if(e.k==="lava"&&t.k!=="lava"){const n=e;e=t,t=n}if(t.k==="lava"){e.k==="water"?(t.k="stone",t.c=1,e.dead=!0,this.ev.push({t:"steam",x:t.x,y:t.y})):e.k==="stone"&&e.c>.25&&(t.k="stone",t.c=e.c-.25,this.ev.push({t:"steam",x:t.x,y:t.y}));return}e.k==="poison"&&t.k==="water"?(e.k="water",this.ev.push({t:"dilute",x:e.x,y:e.y})):t.k==="poison"&&e.k==="water"&&(t.k="water",this.ev.push({t:"dilute",x:t.x,y:t.y}))}logic(e){const t=this.hero,n=t.x,r=t.y-18,s=this.ps.filter(a=>a.k==="water");for(const a of this.ps){if(a.k!=="poison"&&a.k!=="lava")continue;const x=a.k==="poison"?23:17;for(const d of s)if(!(d.dead||Math.abs(d.x-a.x)>x||(d.x-a.x)**2+(d.y-a.y)**2>x*x)){a.k==="poison"?(a.k="water",this.ev.push({t:"dilute",x:a.x,y:a.y})):(a.k="stone",a.c=1,d.dead=!0,this.ev.push({t:"steam",x:a.x,y:a.y}));break}}const o=this.ps.filter(a=>a.k==="poison"||a.k==="lava");for(const a of o){if(a.k!=="poison"&&a.k!=="lava")continue;let x=0;for(const d of o)d!==a&&d.k===a.k&&Math.abs(d.x-a.x)<34&&(d.x-a.x)**2+(d.y-a.y)**2<34*34&&x++;a.i=x<3?(a.i||0)+e:0,(a.i||0)>1.2&&(this.ev.push({t:"steam",x:a.x,y:a.y}),a.k==="lava"?(a.k="stone",a.c=0):a.dead=!0)}for(const a of this.ps){const x=(a.x-n)**2+(a.y-r)**2;if(a.k==="gem")x<28*28&&(a.dead=!0,this.gems++,this.ev.push({t:"gem",x:a.x,y:a.y}));else if((a.k==="lava"||a.k==="poison")&&x<20*20)return this.hurt()}for(const a of this.mons){if(!a.alive)continue;const x=Es(a.room,a.x)-13;let d=0;for(const l of this.ps)l.k!=="stone"&&l.k!=="gem"&&(l.x-a.x)**2+(l.y-x)**2<19*19&&d++;const c=this.rocks.some(l=>Math.hypot(l.x-a.x,l.y-x)<l.r+14);if(d>=2||c){a.alive=!1,this.ev.push({t:"kill",x:a.x,y:x});continue}if(t.st==="floor"&&t.room===a.room&&(a.x+=Math.sign(t.x-a.x)*Ht.monSpeed*e,Math.abs(t.x-a.x)<26))return this.hurt()}if(this.bossHp>0){const a=Bt.r+6;for(const x of this.ps)x.k==="stone"||x.k==="gem"||x.dead||(x.x-Bt.x)**2+(x.y-Bt.y)**2<a*a&&(x.dead=!0,this.bossHp-=x.k==="lava"?Ht.dmgLava:x.k==="poison"?Ht.dmgPoison:Ht.dmgWater,this.ev.push({t:"boss",x:x.x,y:x.y}));for(const x of this.rocks){const d=x.x-Bt.x,c=x.y-Bt.y,l=Math.hypot(d,c),u=x.r+Bt.r;l>=u||(x.spent||(x.spent=!0,this.bossHp-=Ht.dmgRock,this.ev.push({t:"boss",x:x.x,y:x.y}),this.ev.push({t:"thud",x:x.x,y:x.y})),x.x=Bt.x+d/l*u,x.y=Bt.y+c/l*u,x.vx+=d/l*30)}if(this.bossHp<=0){this.bossHp=0,this.won=!0,this.ev.push({t:"win",x:Bt.x,y:Bt.y});return}if(t.st==="floor"&&t.room===4)return this.hurt()}if(t.walking=!1,t.st==="fall"){t.vy=Math.min(520,t.vy+1100*e),t.y+=t.vy*e;const a=Es(t.room,t.x);t.y>=a&&(t.y=a,t.st="floor",this.ev.push({t:"land",x:t.x,y:t.y}))}else if(t.st==="floor"&&t.room<4){const a=Z0[t.room+1],x=Math.min(t.x,a)-18,d=Math.max(t.x,a)+18,c=Hi[t.room]+Pa;let l=!this.mons.some(u=>u.alive&&u.room===t.room);if(l){for(const u of this.ps)if((u.k==="lava"||u.k==="poison")&&u.x>x&&u.x<d&&Math.abs(u.y-c)<46){l=!1;break}}l&&(t.walking=!0,t.dir=Math.sign(a-t.x)||1,t.x+=t.dir*Ht.heroSpeed*e,t.y=Es(t.room,t.x),(a-t.x)*t.dir<=0&&(t.x=a,t.room++,t.st="ledge",t.y=Hi[t.room],t.walking=!1,this.ev.push({t:"room",x:t.x,y:t.y}),this.save()))}}spring(e){if(this.winT>3||this.ps.length>520)return;const t=Math.round(90*e);for(let n=0;n<t;n++){const r=180+Math.random()*60,s=2230;this.ps.push({x:r,y:s,px:r-(Math.random()-.5)*1.5,py:s+3.2+Math.random(),k:"water",r:5,c:0})}}}function lc(i,e,t){const n=t.x2-t.x1,r=t.y2-t.y1,s=n*n+r*r,o=s?Math.max(0,Math.min(1,((i-t.x1)*n+(e-t.y1)*r)/s)):0;return{x:t.x1+n*o,y:t.y1+r*o}}function om(i,e,t){const n=lc(i.x,i.y,e),r=i.x-n.x,s=i.y-n.y,o=r*r+s*s;if(o>=t*t)return!1;const a=Math.sqrt(o);return a<.001?(i.y=n.y-t,!0):(i.x=n.x+r/a*t,i.y=n.y+s/a*t,!0)}Object.assign(ct,{pinHintAfter:18,pinTapReach:30,dungeon:Ht});const am={water:"#7fc4ee",lava:"#f08a3c",poison:"#9bd14b",stone:"#8b8a99",gem:"#f2b94a"};async function xm(i,e){return await ir(i,e),new Promise(t=>{const n=ct;i.className="screen pins",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="count"></span><span class="tip"></span></div>
      <button class="pd-retry paper">${ti.retry}</button><div class="toast"></div>`;const r=i.querySelector("canvas"),s=r.getContext("2d"),o=i.querySelector(".count"),a=i.querySelector(".tip"),x=i.querySelector(".pd-retry"),d=i.querySelector(".toast"),c=new sm;window.__dungeon=c;const l=new Image;l.src=at("doudou");const u=new Image;u.src=at("gugu");const f={};for(const w of["puff","puffboss","boulder","gem","well","pin-gold","pin-pink"])f[w]=new Image,f[w].src=at(w==="well"?"bg-well":w);const E=w=>w.complete&&w.naturalWidth>0;let m=0,p=0,h=1,F=700;const C=()=>{const w=i.getBoundingClientRect();m=w.width,p=w.height,h=m/360,F=p/h;const he=Math.min(2,window.devicePixelRatio||1);r.width=m*he,r.height=p*he,r.style.width=m+"px",r.style.height=p+"px",s.setTransform(he,0,0,he,0,0)};C(),window.addEventListener("resize",C);const g=w=>Math.max(-230,Math.min(Gt-F+6,Hi[w]-188));let y=g(0),D=0,_=0,T=performance.now(),B=0,v=0,S=0,k=!1,P=0,R=0,N=0,z=0;const H=[],I=(w,he=2600)=>{d.textContent=w,d.classList.add("show"),clearTimeout(R),R=window.setTimeout(()=>d.classList.remove("show"),he)},te=()=>{o.textContent=`雨井 ${c.hero.room+1} / 5　💎 ${c.gems}`,a.textContent=ti.tips[c.hero.room]};te();let Y=!1,$=0,de=0,Ae=0,G=!1;const re=w=>{Y=!0,G=!1,de=w.clientX,$=Ae=w.clientY,_=performance.now()},le=w=>{Y&&((Math.abs(w.clientY-$)>10||Math.abs(w.clientX-de)>10)&&(G=!0),G&&(D-=(w.clientY-Ae)/h,D=Math.max(-230-g(c.hero.room),Math.min(Gt-F+6-g(c.hero.room),D))),Ae=w.clientY,_=performance.now())},se=w=>{if(!Y||(Y=!1,_=performance.now(),G||k))return;const he=r.getBoundingClientRect(),q=(w.clientX-he.left)/h,me=(w.clientY-he.top)/h+y;let Z=null,pe=n.pinTapReach;for(const b of c.pins){if(b.pulled)continue;const A=Math.min(Math.hypot(q-b.hx,me-b.hy)-10,cm(q,me,b.ax,b.ay,b.hx,b.hy));A<pe&&(pe=A,Z=b)}if(!Z)return;const ae=c.pull(Z.id);ae===""?(_e.pull(),T=performance.now()):ae==="later"&&(_e.wrong(),I(ti.later))};r.addEventListener("pointerdown",re),r.addEventListener("pointermove",le),window.addEventListener("pointerup",se),x.addEventListener("click",()=>{_e.tap(),c.retry(),T=performance.now(),x.classList.remove("glow")});const ue=(w,he,q,me,Z=!1)=>{s.fillStyle="#8b8a99",s.beginPath();for(const[pe,ae,b]of[[-.45,.1,.62],[.1,-.25,.7],[.5,.15,.55],[0,.3,.6]])s.moveTo(w+pe*q+b*q,he+ae*q),s.arc(w+pe*q,he+ae*q+Math.sin(me*3+pe*5)*q*.03,b*q,0,7);s.fill(),s.fillStyle="#2a2240",s.beginPath(),s.arc(w-q*.22,he-q*.05,q*.11,0,7),s.arc(w+q*.22,he-q*.05,q*.11,0,7),s.fill(),Z&&(s.strokeStyle="#2a2240",s.lineWidth=q*.07,s.beginPath(),s.moveTo(w-q*.4,he-q*.32),s.lineTo(w-q*.1,he-q*.18),s.moveTo(w+q*.4,he-q*.32),s.lineTo(w+q*.1,he-q*.18),s.stroke())},Ee=w=>{const he=w/1e3,q=c.hero;s.fillStyle="#131230",s.fillRect(0,0,m,p),s.save(),s.scale(h,h),s.translate(0,-y);const me=y-20,Z=y+F+20;s.fillStyle="#1b1a3c",s.fillRect(0,-400,360,460),s.fillStyle="rgba(246,236,216,.6)";for(let A=0;A<26;A++)s.fillRect(A*97%360,-380+A*53%400,1.6,1.6);if(s.fillStyle="#252352",s.fillRect(16,60,328,Gt-60),E(f.well)){const A=328*f.well.naturalHeight/f.well.naturalWidth;s.save(),s.beginPath(),s.rect(16,60,328,Gt-60),s.clip();for(let O=60+Math.floor((me-60)/A)*A;O<Math.min(Z,Gt);O+=A)s.drawImage(f.well,16,O,328,A+.5);s.restore(),s.fillStyle="rgba(20,18,48,.3)",s.fillRect(16,60,328,Gt-60)}s.font='700 150px "LXGW WenKai TC", serif',s.textAlign="center",s.fillStyle="rgba(246,236,216,.045)",Hi.forEach((A,O)=>{A+Pa>me&&A<Z&&s.fillText(String(O+1),180,A+400)}),u.complete&&u.naturalWidth&&s.drawImage(u,236,-22,64,78);for(const A of["stone","water","poison","lava"]){s.fillStyle=am[A],s.beginPath();for(const O of c.ps)O.k===A&&O.y>me&&O.y<Z&&(s.moveTo(O.x+O.r+1.4,O.y),s.arc(O.x,O.y,O.r+(A==="stone"?.4:1.4),0,7));s.fill()}s.fillStyle="#ffd98a";for(const A of c.ps)A.k==="lava"&&A.y>me&&A.y<Z&&Math.sin(he*5+A.x)>.3&&(s.beginPath(),s.arc(A.x,A.y-1,1.8,0,7),s.fill());s.fillStyle="rgba(42,34,64,.25)";for(const A of c.ps)A.k==="stone"&&A.y>me&&A.y<Z&&(s.beginPath(),s.arc(A.x+1.4,A.y+1.4,2,0,7),s.fill());for(const A of c.ps)A.k==="gem"&&A.y>me&&A.y<Z&&(E(f.gem)?s.drawImage(f.gem,A.x-9,A.y-9,18,18):(s.fillStyle="#f2b94a",s.beginPath(),s.moveTo(A.x,A.y-7.5),s.lineTo(A.x+6.5,A.y),s.lineTo(A.x,A.y+7.5),s.lineTo(A.x-6.5,A.y),s.fill()));for(const A of c.rocks)E(f.boulder)?s.drawImage(f.boulder,A.x-A.r-2,A.y-A.r-2,A.r*2+4,A.r*2+4):(s.fillStyle="#5f5e74",s.beginPath(),s.arc(A.x,A.y,A.r,0,7),s.fill());s.lineCap="round";for(const A of[0,1]){s.strokeStyle=A?"#f6ecd8":"rgba(12,9,34,.5)",s.lineWidth=10,s.beginPath();for(const O of c.segs){if(Math.max(O.y1,O.y2)<me||Math.min(O.y1,O.y2)>Z)continue;const ee=A?0:2.5;s.moveTo(O.x1+ee,O.y1+ee+.5),s.lineTo(O.x2+ee,O.y2+ee+.5)}s.stroke()}const pe=c.won?null:(w-T)/1e3>n.pinHintAfter||v>0?c.hint():null;for(const A of c.pins){if(A.t>=1)continue;const O=Math.hypot(A.bx-A.ax,A.by-A.ay),ee=(A.bx-A.ax)/O,oe=(A.by-A.ay)/O,ne=A.t*O;s.globalAlpha=1-A.t*.8,s.strokeStyle="#2a2240",s.lineWidth=9,s.beginPath(),s.moveTo(A.ax+ee*ne,A.ay+oe*ne),s.lineTo(A.hx+ee*ne,A.hy+oe*ne),s.stroke(),s.strokeStyle=A.trap?"#e58fb0":"#f2b94a",s.lineWidth=5.5,s.beginPath(),s.moveTo(A.ax+ee*ne,A.ay+oe*ne),s.lineTo(A.hx+ee*ne,A.hy+oe*ne),s.stroke(),s.strokeStyle="rgba(255,250,235,.55)",s.lineWidth=1.6,s.beginPath(),s.moveTo(A.ax+ee*ne-oe*1.4,A.ay+oe*ne+ee*1.4),s.lineTo(A.hx+ee*ne-oe*1.4,A.hy+oe*ne+ee*1.4),s.stroke();const be=A.hx+ee*ne,Ce=A.hy+oe*ne,De=f[A.trap?"pin-pink":"pin-gold"];E(De)?(s.save(),s.translate(be,Ce),s.rotate(Math.atan2(-oe,-ee)-Math.PI/2),s.shadowColor="rgba(20,14,50,.55)",s.shadowBlur=0,s.shadowOffsetY=2,s.drawImage(De,-13,-13,26,26*De.height/De.width),s.restore()):(s.strokeStyle="#2a2240",s.lineWidth=8,s.beginPath(),s.arc(be,Ce,9,0,7),s.stroke(),s.strokeStyle=A.trap?"#e58fb0":"#f2b94a",s.lineWidth=4.5,s.beginPath(),s.arc(be,Ce,9,0,7),s.stroke()),A.id===pe&&(s.strokeStyle=`rgba(255,244,214,${.5+Math.sin(he*6)*.4})`,s.lineWidth=3,s.beginPath(),s.arc(be,Ce,17+Math.sin(he*6)*3,0,7),s.stroke()),s.globalAlpha=1}for(const A of c.mons)if(A.alive){const O=Es(A.room,A.x)-5+Math.sin(he*4+A.x)*1.5;E(f.puff)?s.drawImage(f.puff,A.x-19,O-36,38,36):ue(A.x,O-14,17,he,!0)}if(c.bossHp>0){const A=.72+.28*(c.bossHp/Ht.bossHp),O=108*A,ee=O*.88,oe=2241+Math.sin(he*2)*2;E(f.puffboss)?s.drawImage(f.puffboss,Bt.x-O/2,oe-ee,O,ee):ue(Bt.x,oe-ee/2,O/2.3,he,!0),s.fillStyle="#2a2240",s.fillRect(Bt.x-42,2118,84,11),s.fillStyle="#e58fb0",s.fillRect(Bt.x-40,2120,80*(c.bossHp/Ht.bossHp),7)}const ae=c.hurtT>0?Math.sin(he*60)*3:q.walking?0:Math.sin(he*22)*.7,b=q.walking?Math.abs(Math.sin(he*11))*4:0;l.complete&&l.naturalWidth?(s.save(),s.translate(q.x+ae,q.y-5-b),s.scale(q.dir<0?-1:1,1),s.drawImage(l,-20,-53,40,53),s.restore()):(s.fillStyle="#e8c9a0",s.beginPath(),s.arc(q.x+ae,q.y-22,16,0,7),s.fill());for(const A of H){const O=1-A.t/.8;if(!(O<=0))if(A.k==="steam")s.fillStyle=`rgba(246,236,216,${O*.5})`,s.beginPath(),s.arc(A.x,A.y-A.t*40,5+A.t*10,0,7),s.fill();else if(A.k==="spark")s.fillStyle=`rgba(242,185,74,${O})`,s.beginPath(),s.arc(A.x,A.y-A.t*50,4,0,7),s.fill();else{s.fillStyle=`rgba(139,138,153,${O})`;for(let ee=0;ee<6;ee++)s.beginPath(),s.arc(A.x+Math.cos(ee)*A.t*60,A.y+Math.sin(ee)*A.t*60-A.t*20,6*O+1,0,7),s.fill()}}s.restore(),c.hurtT>0&&(s.fillStyle=`rgba(229,143,176,${c.hurtT/Ht.rewindDelay*.35})`,s.fillRect(0,0,m,p))};let U=performance.now(),L=0;const j=w=>{if(k)return;for(L=Math.min(.1,L+(w-U)/1e3),U=w;L>=1/60;)c.step(1/60),L-=1/60;for(const q of c.ev)q.t==="steam"||q.t==="dilute"?(H.push({x:q.x,y:q.y,t:0,k:"steam"}),w-N>140&&(N=w,_e.hiss())):q.t==="kill"?(H.push({x:q.x,y:q.y,t:0,k:"poof"}),_e.pop(),I(ti.flee,1600)):q.t==="hurt"?(_e.wrong(),I(ti.hurt)):q.t==="gem"?(H.push({x:q.x,y:q.y,t:0,k:"spark"}),_e.blip(1200),te()):q.t==="land"?_e.land():q.t==="thud"?_e.slam():q.t==="boss"?w-N>140&&(N=w,_e.hiss(),H.push({x:q.x,y:q.y,t:0,k:"steam"})):q.t==="room"?_e.chime():q.t==="win"&&(H.push({x:Bt.x,y:Bt.y,t:0,k:"poof"}),_e.pop(),_e.chime(),_e.splash(),I(ti.win,6e3),x.classList.add("hidden"),setTimeout(xe,4800));c.ev.length=0;for(const q of H)q.t+=1/60;for(;H.length&&H[0].t>.8;)H.shift();H.length>60&&H.splice(0,H.length-60),c.rewinds!==S&&(v+=c.rewinds-S,S=c.rewinds,T=w),c.hero.room!==B&&(B=c.hero.room,v=0,T=w,D=0,te()),c.stuck()?z?w-z>6e3&&!x.classList.contains("glow")&&(x.classList.add("glow"),I(ti.stuck,4e3)):z=w:z=0,!Y&&w-_>5e3&&(D*=.9);const he=g(c.hero.room)+D;y+=(he-y)*.12,Ee(w),P=requestAnimationFrame(j)};P=requestAnimationFrame(j);const xe=()=>{k||(k=!0,cancelAnimationFrame(P),clearTimeout(R),window.removeEventListener("pointerup",se),window.removeEventListener("resize",C),t())};rr(i,xe)})}function cm(i,e,t,n,r,s){const o=r-t,a=s-n,x=o*o+a*a,d=x?Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/x)):0;return Math.hypot(i-(t+o*d),e-(n+a*d))}const nn=[[0,1.4],[-1.05,3.5],[1.1,5.8],[-1.15,8.3],[1.2,11],[-.9,13.9],[.35,17.2]],Eo={},mo={},Li=i=>{if(!Eo[i]){const e=new Image;e.src=`./img/${i}.webp`,Eo[i]=e}return Eo[i]},Cr=i=>i.complete&&i.naturalWidth>0;function lm(i){if(mo[i])return mo[i];const e=Li(i);if(!Cr(e))return null;const t=document.createElement("canvas");t.width=e.naturalWidth,t.height=e.naturalHeight;const n=t.getContext("2d");n.drawImage(e,0,0);try{const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o+=4){const a=(s[o]*.3+s[o+1]*.5+s[o+2]*.2)*.5;s[o]=a*.9+14,s[o+1]=a*.9+12,s[o+2]=a+34}n.putImageData(r,0,0)}catch{}return mo[i]=t}function dc(i,e){const t=document.createElement("canvas");t.className="map3d",i.prepend(t);const n=t.getContext("2d");let r=0,s=0;const o=()=>{const B=i.getBoundingClientRect();r=B.width,s=B.height;const v=Math.min(2,window.devicePixelRatio||1);t.width=r*v,t.height=s*v,n.setTransform(v,0,0,v,0,0)};o(),window.addEventListener("resize",o),["sky","ship",...Et.map(B=>"planet"+B.id)].forEach(Li);const a=performance.now(),x=e.from??e.at;let d=0,c=0,l=0;const u=B=>{B.gamma!=null&&(d=Math.max(-1,Math.min(1,B.gamma/40)))};window.addEventListener("deviceorientation",u);const f=1.15;let E=400,m=280,p=0;const h=(B,v,S)=>{const k=S-p;return{x:r/2+(B-l)*E/k,y:m+(f-v)*E/k,s:E/k,rz:k}};let F=null,C=0,g=!1,y=0;t.addEventListener("pointerdown",B=>{g=!0,C=B.clientX,y=0}),t.addEventListener("pointermove",B=>{g&&(c=Math.max(-.8,Math.min(.8,c-(B.clientX-C)/260)),y+=Math.abs(B.clientX-C),C=B.clientX)}),t.addEventListener("pointerup",B=>{if(!g||(g=!1,y>12||!F||!e.onPick))return;const v=t.getBoundingClientRect();Math.hypot(B.clientX-v.left-F.x,B.clientY-v.top-F.y)<Math.max(48,F.r*1.25)&&e.onPick()});const D=B=>B<.5?2*B*B:1-Math.pow(-2*B+2,2)/2,_=(B,v,S,k,P)=>{const R=Math.max(11,Math.min(17,15*k));n.font=`700 ${R}px "LXGW WenKai TC", serif`;const N=n.measureText(S).width+R*1.3;n.save(),n.translate(B,v),n.rotate(-.05),n.fillStyle="rgba(12,9,34,.45)",n.fillRect(-N/2+2,-R*.75+3,N,R*1.5),n.fillStyle=P?"#56557a":"#f6ecd8",n.fillRect(-N/2,-R*.75,N,R*1.5),n.fillStyle=P?"#b9b6d6":"#2a2240",n.textAlign="center",n.textBaseline="middle",n.fillText(S,0,1),n.restore()},T=B=>{if(!t.isConnected){window.removeEventListener("resize",o),window.removeEventListener("deviceorientation",u);return}const v=(B-a)/1e3,S=e.mode==="fly";E=r*1.05,m=s*(S?.3:.33);const k=S?1:D(Math.min(1,Math.max(0,(v-.35)/1.7))),P=nn[x],R=nn[e.at],N=P[0]+(R[0]-P[0])*k,z=P[1]+(R[1]-P[1])*k;p=S?v*2.2:z-2.9,l+=((S?Math.sin(v*.5)*.15:N*.35+d*.4+c)-l)*.08,n.fillStyle="#1b1a3c",n.fillRect(0,0,r,s);const H=Li("sky");if(Cr(H)){const Y=r/H.naturalWidth*H.naturalHeight,$=-l*14;n.drawImage(H,$-20,m-Y+2,r+40,Y)}const I=n.createLinearGradient(0,m,0,s);I.addColorStop(0,"#34307a"),I.addColorStop(.25,"#252260"),I.addColorStop(1,"#17163a"),n.fillStyle=I,n.fillRect(0,m,r,s-m),n.lineWidth=1.4;for(let Y=Math.ceil(p+.55);Y<p+26;Y++){const $=h(0,0,Y);n.strokeStyle=`rgba(180,150,255,${Math.min(.85,3.2/$.rz)})`,n.beginPath(),n.moveTo(0,$.y),n.lineTo(r,$.y),n.stroke()}for(let Y=Math.floor(l)-14;Y<l+15;Y++){const $=h(Y,0,p+.5),de=h(Y,0,p+26),Ae=n.createLinearGradient(0,de.y,0,$.y);Ae.addColorStop(0,"rgba(180,150,255,.1)"),Ae.addColorStop(1,"rgba(180,150,255,.75)"),n.strokeStyle=Ae,n.beginPath(),n.moveTo($.x,$.y),n.lineTo(de.x,de.y),n.stroke()}if(n.fillStyle="rgba(190,160,255,.5)",n.fillRect(0,m-1,r,2),F=null,S){for(let G=0;G<26;G++){const re=((G*3.7+30-v*9)%30+30)%30+1,le=G*53%21-10,se=1.4+G*31%9*.5,ue={x:r/2+le*E/re,y:m+(f-se)*E/re};n.strokeStyle=`rgba(246,236,216,${Math.min(.8,3/re)})`,n.lineWidth=Math.max(1,5/re),n.beginPath(),n.moveTo(ue.x,ue.y),n.lineTo(ue.x+(ue.x-r/2)*.06,ue.y+(ue.y-m)*.06),n.stroke()}const Y=Li("planet"+(e.next||1)),$=Math.min(r*.5,s*.26),de=r/2-l*30,Ae=m-$*.12+Math.sin(v*1.2)*5;n.fillStyle="rgba(12,9,34,.4)",n.beginPath(),n.ellipse(r/2,m+26,$*.42,$*.07,0,0,7),n.fill(),Cr(Y)&&n.drawImage(Y,de-$/2,Ae-$/2,$,$)}else{for(let Y=0;Y<nn.length-1;Y++)for(let $=0;$<16;$++){const de=$/16,Ae=h(nn[Y][0]+(nn[Y+1][0]-nn[Y][0])*de,0,nn[Y][1]+(nn[Y+1][1]-nn[Y][1])*de);Ae.rz<.6||(n.fillStyle=Y<e.at?`rgba(242,185,74,${Math.min(.95,3/Ae.rz)})`:`rgba(246,236,216,${Math.min(.7,2.2/Ae.rz)})`,n.beginPath(),n.ellipse(Ae.x,Ae.y,Math.max(1.2,Ae.s*.035),Math.max(.7,Ae.s*.014),0,0,7),n.fill())}for(let Y=Et.length-1;Y>=0;Y--){const $=Et[Y],[de,Ae]=nn[Y+1],G=Math.sin(v*1.3+Y*1.7)*.05,re=h(de,.62+G,Ae),le=h(de,0,Ae);if(re.rz<.9)continue;const se=1.12*re.s,ue=e.cleared.includes($.id),Ee=e.next===$.id,U=Math.min(1,(re.rz-.9)/.6);n.globalAlpha=U,n.fillStyle="rgba(12,9,34,.45)",n.beginPath(),n.ellipse(le.x,le.y,se*.4,se*.1,0,0,7),n.fill(),Ee&&k>=1&&(n.strokeStyle=`rgba(255,244,214,${.55+Math.sin(v*5)*.35})`,n.lineWidth=3,n.beginPath(),n.arc(re.x,re.y,se*.56+Math.sin(v*5)*4,0,7),n.stroke(),F={x:re.x,y:re.y,r:se/2});const L=ue||Ee?Li("planet"+$.id):lm("planet"+$.id);if(L&&(L instanceof HTMLCanvasElement||Cr(L))&&n.drawImage(L,re.x-se/2,re.y-se/2,se,se),re.rz<11&&_(re.x,re.y+se*.62,ue||Ee?$.name:"？？？",Math.min(1.1,re.s/80),!(ue||Ee)),ue){n.save(),n.translate(re.x+se*.22,re.y-se*.28),n.rotate(-.25);const j=Math.max(10,se*.16);n.font=`700 ${j}px "LXGW WenKai TC", serif`,n.strokeStyle="#e58fb0",n.fillStyle="#e58fb0",n.lineWidth=2,n.strokeRect(-j*1.3,-j*.75,j*2.6,j*1.5),n.textAlign="center",n.textBaseline="middle",n.fillText("歸還",0,1),n.restore()}n.globalAlpha=1}}const te=Li("ship");if(Cr(te)){const Y=!S&&k>0&&k<1,$=S?{x:r/2+Math.sin(v*.9)*10,y:m+(s-m)*.3+Math.sin(v*2.1)*4,s:E/2.1}:h(N+(Y?0:.5),.3+Math.sin(v*2.4)*.03,z-(Y?0:.25)),de=.62*$.s,Ae=de*te.naturalHeight/te.naturalWidth;n.fillStyle="rgba(12,9,34,.4)",n.beginPath(),n.ellipse($.x,$.y+Ae*.75,de*.36,de*.07,0,0,7),n.fill(),n.save(),n.translate($.x,$.y),n.rotate(Y?(R[0]-P[0])*.1*Math.sin(k*Math.PI):Math.sin(v*1.1)*.04),n.drawImage(te,-de/2,-Ae/2,de,Ae),n.restore()}window.__mapNext=F,requestAnimationFrame(T)};requestAnimationFrame(T)}const Er={key:["🗝️","小鑰匙"],matches:["🔥","火柴"],oil:["🛢️","燈油"],crank:["⚙️","小齒輪"],hairs:["✨","閃亮的細毛"],paws:["🐾","沒有重量的腳印"]},dm="315",um=[["beam",0,0,100,14],["moon",32,15,36.5,28.5],["wardrobe",1.5,28,33,42.5],["toybox",37.5,57,19,13],["lamp:atticA",41.5,45.5,12.5,12],["bed",61,42.5,38,29],["toHall",50,70,47,23.5]],Q0=[47.6,52.3],jt=[5,57,38];async function hm(i,e){return await ir(i,e),new Promise(t=>{const n={room:"hall",inv:[],lit:{},mat:!1,drawer:!1,cabinet:!1,jar:!1,oiled:!1,wound:!1,fox:!1,chair:!1,flour:!1,shadow:!1,portrait:0,over:!1};window.__ghost=n;const r=mn.t;i.className="screen ghost"+(location.search.includes("hots")?" debug-hots":""),i.innerHTML=`<div class="game-hud"><span class="count"></span></div>
      <div class="gs-stage"></div><div class="gs-nav"></div>
      <p class="gs-cap paper"></p>
      <div class="gs-bar"><div class="gs-inv"></div><button class="gs-hint paper">${mn.hintBtn}</button></div>
      <div class="gs-lock hidden"></div>`;const s=i.querySelector(".gs-stage"),o=i.querySelector(".gs-nav"),a=i.querySelector(".gs-cap"),x=i.querySelector(".gs-inv"),d=i.querySelector(".count"),c=i.querySelector(".gs-lock"),l=P=>n.inv.includes(P),u=P=>{l(P)||(n.inv.push(P),_e.blip(1e3),setTimeout(()=>g(P),30))};let f=!1;const E=()=>Object.values(n.lit).filter(Boolean).length,m=P=>{a.textContent=P,a.classList.remove("pulse"),a.offsetWidth,a.classList.add("pulse")},p={hall:[["toAttic",27,17,45,57],["toParlour",0,24,17,52],["toKitchen",87,24.5,13,51],["portrait",17.5,22.5,17.5,20],["clock",67,18,20,27],["lamp:hall",72.5,46.5,14.5,12.5],["mat",19,74.5,62,11]],parlour:[["pwindow",41.5,12.5,39,35],["painting",10.5,16.5,26,22.5],["ember",1.5,52,38,23],["lamp:parlour",4.5,38,13,12],["drawer",40,55,28,20],["box",48,45.5,17,10],["chair",69,46,31,31]],kitchen:[["window",34.5,15,34,34],["cabinet",2,20,33,57.5],["shelf",73.5,16.5,20.5,10],["pans",70,31,27.5,13],["basket",54.5,65,36,12.5],["jar",63.5,45.5,15,11.5],["lamp:kitchen",79,43.5,13,13.5],["flour",16.5,79,56.5,14]],attic:um},h={hall:["hall",79.7,52.5],parlour:["parlour",10.8,45.3],kitchen:["kitchen",85.3,51.6],atticA:["attic",Q0[0],Q0[1]],atticB:["attic",jt[0]+jt[2]*.4,jt[1]+jt[2]*.75*.58]};let F=[50,50];const C=()=>{const P=n.room,R=P==="attic"?!!(n.lit.atticA||n.lit.atticB):!!n.lit[P],N=Object.keys(h).filter(I=>n.lit[I]&&h[I][0]===P).map(I=>`<i class="gs-glow" style="left:${h[I][1]}%;top:${h[I][2]}%"></i>`).join(""),z=P==="parlour"?`<i class="gs-ember" style="left:20.9%;top:68%;--k:${E()}"></i>${n.wound?'<i class="gs-notes" style="left:57%;top:43%">♪ ♫</i>':""}`:P==="kitchen"?`<i class="gs-pane" style="left:41.7%;top:23.7%;width:19.2%;height:19%"><i class="gs-shadow ${f?"pass":""}"></i></i>`:P==="attic"&&n.fox?`<img class="gs-fox ${n.lit.atticB?"lit":""}" src="${at("piaopiao")}" alt="" style="left:${jt[0]}%;top:${jt[1]}%;width:${jt[2]}%">`:"",H=[...p[P],...P==="attic"&&n.fox?[["lamp:atticB",jt[0],jt[1],jt[2],jt[2]*.75]]:[]];s.innerHTML=`<div class="gs-room ${R?"lit":""} ${P==="attic"&&!n.wound?"rattle":""}"><img class="gs-bg" src="${at("room-"+P)}" alt="">${z}${N}
        ${H.map(([I,te,Y,$,de])=>`<button class="gs-hot" data-h="${I}" style="left:${te}%;top:${Y}%;width:${$}%;height:${de}%"></button>`).join("")}</div>`,o.innerHTML=n.room==="hall"?'<button data-go="parlour">◀ 客廳</button><button data-go="attic">▲ 閣樓</button><button data-go="kitchen">廚房 ▶</button>':'<button data-go="hall">回玄關</button>',x.innerHTML=n.inv.map(I=>`<span class="gs-item" data-i="${I}" title="${Er[I][1]}">${Er[I][0]}</span>`).join("")||'<span class="gs-empty">（口袋空空的）</span>',d.textContent=`${mn.rooms[n.room]}　${mn.count} ${E()} / 5`},g=P=>{const R=s.querySelector(".gs-room");if(!R)return;const N=document.createElement("i");N.className="gs-pop",N.textContent=Er[P][0],N.style.left=F[0]+"%",N.style.top=F[1]+"%",R.appendChild(N),setTimeout(()=>N.remove(),1100)},y=P=>{if(P==="attic"&&!n.lit.hall)return _e.wrong(),m(r.stairsDark);n.room=P,_e.creak(),C(),m(`${mn.rooms[P]}。`),P==="attic"&&!n.wound&&setTimeout(()=>!n.over&&n.room==="attic"&&_e.knock(),700),P==="kitchen"&&E()>0&&!n.shadow&&(n.shadow=!0,f=!0,C(),f=!1,setTimeout(()=>{!n.over&&n.room==="kitchen"&&m(r.windowShadow)},900))},D=P=>{if(n.lit[P])return m(r.lampOn);if(P==="parlour"&&!n.oiled)if(l("oil")){if(n.oiled=!0,n.inv=n.inv.filter(N=>N!=="oil"),_e.blip(500),C(),!l("matches"))return m(r.lampOiled)}else return m(l("matches")?r.lampDry:r.lampCold);if(!l("matches"))return m(P==="parlour"?r.lampOiled:r.lampCold);if(n.lit[P]=!0,_e.hiss(),_e.note(660),_e.note(880,.15),C(),E()>=5)return _();m(P==="atticB"?r.lampB:r.lampLit)},_=()=>{n.over=!0,m(mn.end),setTimeout(()=>{n.room="parlour",n.lit.parlour=!0,C(),s.classList.add("warm"),_e.chime()},1400),setTimeout(k,5200)},T=async P=>{if(!n.over){if(_e.tap(),P.startsWith("lamp:"))return D(P.slice(5));switch(P){case"toParlour":return y("parlour");case"toKitchen":return y("kitchen");case"toAttic":return y("attic");case"toHall":return y("hall");case"mat":return n.mat?m(r.matDone):(n.mat=!0,u("key"),C(),m(r.mat));case"clock":return m(r.clock);case"portrait":{const R=Math.min(n.portrait,r.portrait.length-1);return n.portrait++,C(),m(r.portrait[R])}case"ember":return m(`${r.ember}（火星 ${E()} / 5）`);case"drawer":return n.drawer?m(r.drawerDone):l("key")?(n.drawer=!0,n.inv=n.inv.filter(R=>R!=="key"),u("matches"),C(),m(r.drawerOpen)):(_e.wrong(),m(r.drawerLocked));case"box":return n.wound?m(r.boxDone):l("crank")?(n.wound=!0,n.inv=n.inv.filter(R=>R!=="crank"),[659,784,880,784,659,523,587,659].forEach((R,N)=>_e.note(R,N*.28)),C(),m(r.boxWind)):m(r.box);case"chair":return n.chair?m(r.chairDone):(n.chair=!0,u("hairs"),C(),m(r.chair));case"window":return m(n.shadow?r.windowShadow:r.window);case"cabinet":return n.cabinet?m(r.cabinetDone):(m(r.cabinet),B());case"jar":return n.jar?m(r.jarDone):(n.jar=!0,u("crank"),C(),m(r.jar));case"flour":return n.flour?m(r.flourDone):(n.flour=!0,u("paws"),C(),m(r.flour));case"wardrobe":return n.fox?m(r.wardrobeDone):n.wound?(n.fox=!0,_e.creak(),C(),await Mt(mn.fox),m(r.lampB)):(_e.knock(),m(r.wardrobe));case"bed":return m(r.bed);case"pwindow":return m(r.pwindow);case"painting":return m(r.painting);case"shelf":return m(r.shelf);case"pans":return m(r.pans);case"basket":return m(r.basket);case"beam":return m(r.beam);case"toybox":return m(r.toybox);case"moon":return m(r.moon)}}},B=()=>{const P=[0,0,0],R=()=>{c.innerHTML=`<div class="gs-lock-card paper"><p>${r.cabinet}</p><div class="gs-digits">${P.map((N,z)=>`<button data-d="${z}">${N}</button>`).join("")}</div>
        <div class="gs-lock-row"><button class="big paper" data-ok>開鎖</button><button class="link" data-x>先不開</button></div></div>`};R(),c.classList.remove("hidden"),c.onclick=N=>{const z=N.target.closest("button");if(z)if(z.dataset.d){const H=+z.dataset.d;P[H]=(P[H]+1)%10,_e.tap(),R()}else"x"in z.dataset?c.classList.add("hidden"):P.join("")===dm?(c.classList.add("hidden"),n.cabinet=!0,u("oil"),_e.chime(),C(),m(r.cabinetOpen)):(_e.wrong(),c.querySelector(".gs-lock-card").classList.add("no"),setTimeout(()=>{var H;return(H=c.querySelector(".gs-lock-card"))==null?void 0:H.classList.remove("no")},400),m(r.lockWrong))}},v=()=>{const P=mn.hints,R=n.lit,N=n.mat?n.drawer?R.hall?R.kitchen?R.atticA?n.cabinet?R.parlour?n.jar?n.wound?n.fox?"lampB":"fox":"box":"crank":"parlour":"oil":"atticA":"kitchen":"hall":"matches":"key";m(`呱呱：「${P[N]}」`)};s.addEventListener("click",P=>{const R=P.target.closest(".gs-hot");R&&(F=[parseFloat(R.style.left)+parseFloat(R.style.width)/2,parseFloat(R.style.top)+parseFloat(R.style.height)/2],T(R.dataset.h))}),o.addEventListener("click",P=>{const R=P.target.closest("button");R&&!n.over&&(_e.tap(),y(R.dataset.go))}),x.addEventListener("click",P=>{const R=P.target.closest(".gs-item");R&&m(`${Er[R.dataset.i][0]} ${Er[R.dataset.i][1]}`)}),i.querySelector(".gs-hint").addEventListener("click",()=>{_e.tap(),n.over||v()});const S=window.setInterval(()=>{!n.over&&Math.random()<.5&&(Math.random()<.5?_e.creak:_e.knock)()},17e3);C(),m(mn.start);const k=()=>{n.done||(n.done=!0,n.over=!0,clearInterval(S),t())};rr(i,k)})}const fm=xn("#app"),Oe=mt("div","screen"),Ra=mt("div");Ra.id="layer";fm.append(Oe,Ra);document.title=Kx;try{for(const[i,e]of[["Stardust Latin","display-latin"],["Stardust TC","display-tc"]]){const t=new FontFace(i,`url(./fonts/${e}.woff2)`,{weight:"100 900",display:"swap"});document.fonts.add(t),t.load().catch(()=>{})}}catch{}const Fr=()=>Et[Ke.planet],Ui=(i,e=!1)=>`<img class="scene-bg s${i.id} ${e?"grey":"bloom"}" src="${at("scene"+i.id)}" alt=""><div class="scene-fade"></div>`;function uc(){Oe.classList.remove("enter"),Oe.offsetWidth,Oe.classList.add("enter")}const pm=[[12.5,61.5,14],[21,55,13],[34,52,12],[47,50,11],[59.5,47.2,10],[69.5,44,9]];function La(){var t;Oe.className="screen title";const[i,e]=Kx.split("：");Oe.innerHTML=`
    <div class="title-sky"><img class="title-bg" src="${at("title")}" alt="">
      ${pm.map(([n,r,s],o)=>`<img class="title-planet" style="left:${n}%;top:${r}%;width:${s}%;animation-delay:${-o*.7}s" src="${at("planet"+(o+1))}" alt="">`).join("")}
      <img class="title-ship2" src="${at("ship")}" alt=""></div>
    <h1 class="logo">${[...i].map((n,r)=>`<span style="--i:${r}">${n}</span>`).join("")}</h1>
    <div class="ribbon">${e}</div>
    <div class="title-foot"><p class="note">請打開聲音。接下來手機會詢問「動作與方向」，請按「允許」。</p>
    <button class="big paper" id="launch">${Ke.started?"繼續任務":"啟動星塵號"}</button>
    ${Ke.started?'<button class="restart" id="restart">從頭開始</button>':""}</div>`,Oe.style.setProperty("--c","#8f7fd0"),(t=document.getElementById("restart"))==null||t.addEventListener("click",async()=>{await oc("確定要從頭開始嗎？<br>目前的進度會全部消失。",["取消","確定重來"])===1&&(en(null),Jx(),La())}),xn("#launch").addEventListener("click",async()=>{var r;RE();const n=HE();try{(r=navigator.wakeLock)==null||r.request("screen")}catch{}_e.whoosh(),await n,Ke.started||(Oe.className="screen space",Oe.style.setProperty("--c","#8f7fd0"),Oe.innerHTML=`<div class="stars"></div>${xc()}`,await Mt(vE),bt({started:!0})),ha()})}let ex=null,go=-1;function Rr(){en("map"),Oe.className="screen map",uc();const i=Fr(),e=go>=0&&Ke.cleared.length>go?Ke.cleared.length-1:-1,t=Et.map((s,o)=>`<span class="ess ${Ke.cleared.includes(s.id)?"on":""} ${o===e?"new":""}" style="--c:${s.color}"><img src="${at("furball"+(o+1))}" alt=""></span>`).join("");go=Ke.cleared.length;const n=Math.min(Ke.planet,Et.length),r=ex??n;ex=n,Oe.innerHTML=`
    <div class="hud"><div class="essences">${t}</div><button class="icon" id="ev" aria-label="證物夾">${$E()}</button><button class="icon" id="mute" aria-label="聲音">${YE(!hi)}</button></div>
    <div class="map-msg paper">${i?`呱呱：「下一站，${i.name}。點一下發光的星球。」`:"任務完成。"}</div>`,dc(Oe,{mode:"map",cleared:Ke.cleared,at:n,from:r,next:(i==null?void 0:i.id)??null,onPick:()=>{_e.whoosh(),bt({phase:"fly"}),Em()}}),e>=0&&_e.chime(),xn("#ev").addEventListener("click",OE),xn("#mute").addEventListener("click",()=>{PE(!hi),Rr()})}function Em(){en("map");const i=Fr();Oe.className="screen space",uc(),Oe.innerHTML=`
    <div class="flight fly3d" style="--c:${i.color}">
      <h2>航向 ${i.name}</h2>
      <p class="hint paper">${/\{\{HINT/.test(i.hint)?"跟著領航員呱呱走，他知道路。":nc(i.hint)}</p>
      <button class="big paper" id="scan">掃描降落信標</button>
      <button class="link" id="back">回星圖</button>
    </div>`,dc(Oe,{mode:"fly",cleared:Ke.cleared,at:Math.min(Ke.planet,Et.length),next:i.id}),xn("#back").addEventListener("click",Rr),xn("#scan").addEventListener("click",async()=>{_e.tap(),await zE(i,fc)&&(_e.land(),bt({phase:"arrive"}),hc())})}function mm(i){return new Promise(e=>{Oe.className="screen space",Oe.innerHTML=`<div class="stars"></div><div class="flight" style="--c:${i.color}">
      <h2>${i.gameTitle}</h2><p class="hint">${i.gameBrief}</p>
      <p class="note">（小遊戲製作中）</p><button class="big paper" id="win">完成</button></div>`,xn("#win").addEventListener("click",()=>{_e.chime(),e()})})}async function hc(){const i=Fr();if(!i)return ka();if(en("planets",i.id>=5?.7:1),Oe.className="screen space grey",Oe.style.setProperty("--c",i.color),Oe.innerHTML=Ui(i,Ke.phase!=="after"),Ke.phase==="arrive"&&(await UE(i),await Mt(i.arrive),bt({phase:"game"})),i.id===6)return gm(i);Ke.phase==="game"&&(en(i.id<=3?"action":i.id===4?"dungeon":"night",i.id===5?.7:1),await(i.id===1?JE(Oe,i):i.id===2?em(Oe,i):i.id===3?nm(Oe,i):i.id===4?xm(Oe,i):i.id===5?hm(Oe,i):mm(i)),bt({phase:"after"})),Ke.phase==="after"&&(en("planets",i.id>=5?.7:1),Oe.className="screen space",Oe.style.setProperty("--c",i.color),Oe.innerHTML=Ui(i),await Mt(i.after),await sc(i.question,i.clues),await ic(i),await Mt(i.cleared),bt({cleared:[...Ke.cleared,i.id],planet:Ke.planet+1,phase:"fly"})),Rr()}async function gm(i){if(Ke.phase!=="done"){Ke.phase==="game"&&(Oe.className="screen space",Oe.innerHTML=Ui(i),en("boss1",.7),await Mt(BE),await im(Oe,i),bt({phase:"after"}),Oe.className="screen space",Oe.innerHTML=Ui(i)),en("planets",.6),await Mt(_E);const t=await oc(fo.prompt,[fo.yes,fo.no]);await Mt(t===0?DE:FE),await Mt(yE),await ic(i),bt({cleared:[...new Set([...Ke.cleared,i.id])],phase:"done"})}Oe.className="screen space",Oe.innerHTML=Ui(i),en("party",.8),await Mt(It.intro),await WE(Oe)||(Oe.className="screen space",Oe.innerHTML=Ui(i),await Mt(ME.slice(It.intro.length))),bt({planet:Et.length,phase:"done",finished:!0}),ka()}function ka(){en("party",.8),Oe.className="screen space gift",Oe.style.setProperty("--c","#8f7fd0"),Oe.innerHTML=`<div class="stars"></div><div class="gift-row">${Et.map((i,e)=>`<img class="gift-star" src="${at("furball"+(e+1))}" alt="" style="animation-delay:${e*.25}s">`).join("")}</div>
    <p class="hint paper">${SE}</p>${xc()}`,_e.chime()}function ha(){if(Ke.finished)return ka();if(Ke.phase==="fly")return Rr();hc()}async function fc(){const i=await Promise.all(Et.map(async(n,r)=>`<div class="gm-row"><img src="${await yr.toDataURL(`STARDUST:${n.code}`,{margin:1,width:220})}" alt=""><div><b>${n.id}. ${n.name}</b> — ${Ji[n.pirate].name}<br>代碼 <code>${n.short}</code><br>
      <button data-jump="${r}">跳到這裡</button></div></div>`)),e=mt("div","overlay sheet gm",`<h2>GM 面板</h2>
    <p>目前：第 ${Ke.planet+1} 站，階段 ${Ke.phase}</p>
    <button id="gm-reset">全部重來</button> <button id="gm-skip">跳過目前這一步</button> <button id="gm-party">跳到慶生派對</button> <button id="gm-close">關閉</button>
    ${i.join("")}`);Ra.appendChild(e);const t=()=>e.remove();e.querySelector("#gm-close").addEventListener("click",t),e.querySelector("#gm-reset").addEventListener("click",()=>{Jx(),t(),La()}),e.querySelector("#gm-party").addEventListener("click",()=>{bt({started:!0,planet:Et.length-1,phase:"done",finished:!1,cleared:Et.map(n=>n.id)}),t(),ha()}),e.querySelector("#gm-skip").addEventListener("click",()=>{const n=["fly","arrive","game","after"],r=n.indexOf(Ke.phase);r>=0&&r<3?bt({phase:n[r+1]}):Fr()&&bt({cleared:[...new Set([...Ke.cleared,Fr().id])],planet:Ke.planet+1,phase:"fly"}),t(),ha()}),e.querySelectorAll("[data-jump]").forEach(n=>n.addEventListener("click",()=>{const r=Number(n.dataset.jump);bt({started:!0,planet:r,phase:"fly",finished:!1,cleared:Et.slice(0,r).map(s=>s.id)}),t(),Rr()}))}TE();La();new URLSearchParams(location.search).has("gm")&&fc();const pc=document.createElement("style");pc.textContent=`.stars{background-image:${Array.from({length:60},()=>`radial-gradient(${(Math.random()*1.6+.6).toFixed(1)}px ${(Math.random()*1.6+.6).toFixed(1)}px at ${(Math.random()*100).toFixed(1)}% ${(Math.random()*100).toFixed(1)}%, rgba(255,255,255,${(Math.random()*.6+.3).toFixed(2)}) 50%, transparent 51%)`).join(",")}}`;document.head.appendChild(pc);
