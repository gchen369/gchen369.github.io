(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var nc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function ic(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var jr={},rc=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then},Dx={},Kt={};let Na;const sc=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];Kt.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17};Kt.getSymbolTotalCodewords=function(e){return sc[e]};Kt.getBCHDigit=function(i){let e=0;for(;i!==0;)e++,i>>>=1;return e};Kt.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');Na=e};Kt.isKanjiModeEnabled=function(){return typeof Na<"u"};Kt.toSJIS=function(e){return Na(e)};var Ws={};(function(i){i.L={bit:1},i.M={bit:0},i.Q={bit:3},i.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return i.L;case"m":case"medium":return i.M;case"q":case"quartile":return i.Q;case"h":case"high":return i.H;default:throw new Error("Unknown EC Level: "+t)}}i.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4},i.from=function(n,r){if(i.isValid(n))return n;try{return e(n)}catch{return r}}})(Ws);function Fx(){this.buffer=[],this.length=0}Fx.prototype={get:function(i){const e=Math.floor(i/8);return(this.buffer[e]>>>7-i%8&1)===1},put:function(i,e){for(let t=0;t<e;t++)this.putBit((i>>>e-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(i){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),i&&(this.buffer[e]|=128>>>this.length%8),this.length++}};var oc=Fx;function Kr(i){if(!i||i<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=i,this.data=new Uint8Array(i*i),this.reservedBit=new Uint8Array(i*i)}Kr.prototype.set=function(i,e,t,n){const r=i*this.size+e;this.data[r]=t,n&&(this.reservedBit[r]=!0)};Kr.prototype.get=function(i,e){return this.data[i*this.size+e]};Kr.prototype.xor=function(i,e,t){this.data[i*this.size+e]^=t};Kr.prototype.isReserved=function(i,e){return this.reservedBit[i*this.size+e]};var ac=Kr,Mx={};(function(i){const e=Kt.getSymbolSize;i.getRowColCoords=function(n){if(n===1)return[];const r=Math.floor(n/7)+2,s=e(n),o=s===145?26:Math.ceil((s-13)/(2*r-2))*2,a=[s-7];for(let x=1;x<r-1;x++)a[x]=a[x-1]-o;return a.push(6),a.reverse()},i.getPositions=function(n){const r=[],s=i.getRowColCoords(n),o=s.length;for(let a=0;a<o;a++)for(let x=0;x<o;x++)a===0&&x===0||a===0&&x===o-1||a===o-1&&x===0||r.push([s[a],s[x]]);return r}})(Mx);var wx={};const xc=Kt.getSymbolSize,u0=7;wx.getPositions=function(e){const t=xc(e);return[[0,0],[t-u0,0],[0,t-u0]]};var Sx={};(function(i){i.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};i.isValid=function(r){return r!=null&&r!==""&&!isNaN(r)&&r>=0&&r<=7},i.from=function(r){return i.isValid(r)?parseInt(r,10):void 0},i.getPenaltyN1=function(r){const s=r.size;let o=0,a=0,x=0,l=null,c=null;for(let d=0;d<s;d++){a=x=0,l=c=null;for(let u=0;u<s;u++){let h=r.get(d,u);h===l?a++:(a>=5&&(o+=e.N1+(a-5)),l=h,a=1),h=r.get(u,d),h===c?x++:(x>=5&&(o+=e.N1+(x-5)),c=h,x=1)}a>=5&&(o+=e.N1+(a-5)),x>=5&&(o+=e.N1+(x-5))}return o},i.getPenaltyN2=function(r){const s=r.size;let o=0;for(let a=0;a<s-1;a++)for(let x=0;x<s-1;x++){const l=r.get(a,x)+r.get(a,x+1)+r.get(a+1,x)+r.get(a+1,x+1);(l===4||l===0)&&o++}return o*e.N2},i.getPenaltyN3=function(r){const s=r.size;let o=0,a=0,x=0;for(let l=0;l<s;l++){a=x=0;for(let c=0;c<s;c++)a=a<<1&2047|r.get(l,c),c>=10&&(a===1488||a===93)&&o++,x=x<<1&2047|r.get(c,l),c>=10&&(x===1488||x===93)&&o++}return o*e.N3},i.getPenaltyN4=function(r){let s=0;const o=r.data.length;for(let x=0;x<o;x++)s+=r.data[x];return Math.abs(Math.ceil(s*100/o/5)-10)*e.N4};function t(n,r,s){switch(n){case i.Patterns.PATTERN000:return(r+s)%2===0;case i.Patterns.PATTERN001:return r%2===0;case i.Patterns.PATTERN010:return s%3===0;case i.Patterns.PATTERN011:return(r+s)%3===0;case i.Patterns.PATTERN100:return(Math.floor(r/2)+Math.floor(s/3))%2===0;case i.Patterns.PATTERN101:return r*s%2+r*s%3===0;case i.Patterns.PATTERN110:return(r*s%2+r*s%3)%2===0;case i.Patterns.PATTERN111:return(r*s%3+(r+s)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}i.applyMask=function(r,s){const o=s.size;for(let a=0;a<o;a++)for(let x=0;x<o;x++)s.isReserved(x,a)||s.xor(x,a,t(r,x,a))},i.getBestMask=function(r,s){const o=Object.keys(i.Patterns).length;let a=0,x=1/0;for(let l=0;l<o;l++){s(l),i.applyMask(l,r);const c=i.getPenaltyN1(r)+i.getPenaltyN2(r)+i.getPenaltyN3(r)+i.getPenaltyN4(r);i.applyMask(l,r),c<x&&(x=c,a=l)}return a}})(Sx);var Xs={};const Jn=Ws,rs=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],ss=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];Xs.getBlocksCount=function(e,t){switch(t){case Jn.L:return rs[(e-1)*4+0];case Jn.M:return rs[(e-1)*4+1];case Jn.Q:return rs[(e-1)*4+2];case Jn.H:return rs[(e-1)*4+3];default:return}};Xs.getTotalCodewordsCount=function(e,t){switch(t){case Jn.L:return ss[(e-1)*4+0];case Jn.M:return ss[(e-1)*4+1];case Jn.Q:return ss[(e-1)*4+2];case Jn.H:return ss[(e-1)*4+3];default:return}};var bx={},$s={};const Hr=new Uint8Array(512),zs=new Uint8Array(256);(function(){let e=1;for(let t=0;t<255;t++)Hr[t]=e,zs[e]=t,e<<=1,e&256&&(e^=285);for(let t=255;t<512;t++)Hr[t]=Hr[t-255]})();$s.log=function(e){if(e<1)throw new Error("log("+e+")");return zs[e]};$s.exp=function(e){return Hr[e]};$s.mul=function(e,t){return e===0||t===0?0:Hr[zs[e]+zs[t]]};(function(i){const e=$s;i.mul=function(n,r){const s=new Uint8Array(n.length+r.length-1);for(let o=0;o<n.length;o++)for(let a=0;a<r.length;a++)s[o+a]^=e.mul(n[o],r[a]);return s},i.mod=function(n,r){let s=new Uint8Array(n);for(;s.length-r.length>=0;){const o=s[0];for(let x=0;x<r.length;x++)s[x]^=e.mul(r[x],o);let a=0;for(;a<s.length&&s[a]===0;)a++;s=s.slice(a)}return s},i.generateECPolynomial=function(n){let r=new Uint8Array([1]);for(let s=0;s<n;s++)r=i.mul(r,new Uint8Array([1,e.exp(s)]));return r}})(bx);const Tx=bx;function Oa(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}Oa.prototype.initialize=function(e){this.degree=e,this.genPoly=Tx.generateECPolynomial(this.degree)};Oa.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");const t=new Uint8Array(e.length+this.degree);t.set(e);const n=Tx.mod(t,this.genPoly),r=this.degree-n.length;if(r>0){const s=new Uint8Array(this.degree);return s.set(n,r),s}return n};var lc=Oa,Px={},li={},za={};za.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40};var Bn={};const Rx="[0-9]+",cc="[A-Z $%*+\\-./:]+";let Xr="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";Xr=Xr.replace(/u/g,"\\u");const dc="(?:(?![A-Z0-9 $%*+\\-./:]|"+Xr+`)(?:.|[\r
]))+`;Bn.KANJI=new RegExp(Xr,"g");Bn.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Bn.BYTE=new RegExp(dc,"g");Bn.NUMERIC=new RegExp(Rx,"g");Bn.ALPHANUMERIC=new RegExp(cc,"g");const uc=new RegExp("^"+Xr+"$"),hc=new RegExp("^"+Rx+"$"),fc=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Bn.testKanji=function(e){return uc.test(e)};Bn.testNumeric=function(e){return hc.test(e)};Bn.testAlphanumeric=function(e){return fc.test(e)};(function(i){const e=za,t=Bn;i.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},i.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},i.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},i.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},i.MIXED={bit:-1},i.getCharCountIndicator=function(s,o){if(!s.ccBits)throw new Error("Invalid mode: "+s);if(!e.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?s.ccBits[0]:o<27?s.ccBits[1]:s.ccBits[2]},i.getBestModeForData=function(s){return t.testNumeric(s)?i.NUMERIC:t.testAlphanumeric(s)?i.ALPHANUMERIC:t.testKanji(s)?i.KANJI:i.BYTE},i.toString=function(s){if(s&&s.id)return s.id;throw new Error("Invalid mode")},i.isValid=function(s){return s&&s.bit&&s.ccBits};function n(r){if(typeof r!="string")throw new Error("Param is not a string");switch(r.toLowerCase()){case"numeric":return i.NUMERIC;case"alphanumeric":return i.ALPHANUMERIC;case"kanji":return i.KANJI;case"byte":return i.BYTE;default:throw new Error("Unknown mode: "+r)}}i.from=function(s,o){if(i.isValid(s))return s;try{return n(s)}catch{return o}}})(li);(function(i){const e=Kt,t=Xs,n=Ws,r=li,s=za,o=7973,a=e.getBCHDigit(o);function x(u,h,m){for(let E=1;E<=40;E++)if(h<=i.getCapacity(E,m,u))return E}function l(u,h){return r.getCharCountIndicator(u,h)+4}function c(u,h){let m=0;return u.forEach(function(E){const p=l(E.mode,h);m+=p+E.getBitsLength()}),m}function d(u,h){for(let m=1;m<=40;m++)if(c(u,m)<=i.getCapacity(m,h,r.MIXED))return m}i.from=function(h,m){return s.isValid(h)?parseInt(h,10):m},i.getCapacity=function(h,m,E){if(!s.isValid(h))throw new Error("Invalid QR Code version");typeof E>"u"&&(E=r.BYTE);const p=e.getSymbolTotalCodewords(h),f=t.getTotalCodewordsCount(h,m),F=(p-f)*8;if(E===r.MIXED)return F;const C=F-l(E,h);switch(E){case r.NUMERIC:return Math.floor(C/10*3);case r.ALPHANUMERIC:return Math.floor(C/11*2);case r.KANJI:return Math.floor(C/13);case r.BYTE:default:return Math.floor(C/8)}},i.getBestVersionForData=function(h,m){let E;const p=n.from(m,n.M);if(Array.isArray(h)){if(h.length>1)return d(h,p);if(h.length===0)return 1;E=h[0]}else E=h;return x(E.mode,E.getLength(),p)},i.getEncodedBits=function(h){if(!s.isValid(h)||h<7)throw new Error("Invalid QR Code version");let m=h<<12;for(;e.getBCHDigit(m)-a>=0;)m^=o<<e.getBCHDigit(m)-a;return h<<12|m}})(Px);var Lx={};const Vo=Kt,kx=1335,pc=21522,h0=Vo.getBCHDigit(kx);Lx.getEncodedBits=function(e,t){const n=e.bit<<3|t;let r=n<<10;for(;Vo.getBCHDigit(r)-h0>=0;)r^=kx<<Vo.getBCHDigit(r)-h0;return(n<<10|r)^pc};var Ix={};const mc=li;function ar(i){this.mode=mc.NUMERIC,this.data=i.toString()}ar.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)};ar.prototype.getLength=function(){return this.data.length};ar.prototype.getBitsLength=function(){return ar.getBitsLength(this.data.length)};ar.prototype.write=function(e){let t,n,r;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),r=parseInt(n,10),e.put(r,10);const s=this.data.length-t;s>0&&(n=this.data.substr(t),r=parseInt(n,10),e.put(r,s*3+1))};var Ec=ar;const gc=li,Zs=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function xr(i){this.mode=gc.ALPHANUMERIC,this.data=i}xr.getBitsLength=function(e){return 11*Math.floor(e/2)+6*(e%2)};xr.prototype.getLength=function(){return this.data.length};xr.prototype.getBitsLength=function(){return xr.getBitsLength(this.data.length)};xr.prototype.write=function(e){let t;for(t=0;t+2<=this.data.length;t+=2){let n=Zs.indexOf(this.data[t])*45;n+=Zs.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(Zs.indexOf(this.data[t]),6)};var Cc=xr;const Ac=li;function lr(i){this.mode=Ac.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}lr.getBitsLength=function(e){return e*8};lr.prototype.getLength=function(){return this.data.length};lr.prototype.getBitsLength=function(){return lr.getBitsLength(this.data.length)};lr.prototype.write=function(i){for(let e=0,t=this.data.length;e<t;e++)i.put(this.data[e],8)};var vc=lr;const Bc=li,_c=Kt;function cr(i){this.mode=Bc.KANJI,this.data=i}cr.getBitsLength=function(e){return e*13};cr.prototype.getLength=function(){return this.data.length};cr.prototype.getBitsLength=function(){return cr.getBitsLength(this.data.length)};cr.prototype.write=function(i){let e;for(e=0;e<this.data.length;e++){let t=_c.toSJIS(this.data[e]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),i.put(t,13)}};var yc=cr,Ux={exports:{}};(function(i){var e={single_source_shortest_paths:function(t,n,r){var s={},o={};o[n]=0;var a=e.PriorityQueue.make();a.push(n,0);for(var x,l,c,d,u,h,m,E,p;!a.empty();){x=a.pop(),l=x.value,d=x.cost,u=t[l]||{};for(c in u)u.hasOwnProperty(c)&&(h=u[c],m=d+h,E=o[c],p=typeof o[c]>"u",(p||E>m)&&(o[c]=m,a.push(c,m),s[c]=l))}if(typeof r<"u"&&typeof o[r]>"u"){var f=["Could not find a path from ",n," to ",r,"."].join("");throw new Error(f)}return s},extract_shortest_path_from_predecessor_list:function(t,n){for(var r=[],s=n;s;)r.push(s),t[s],s=t[s];return r.reverse(),r},find_path:function(t,n,r){var s=e.single_source_shortest_paths(t,n,r);return e.extract_shortest_path_from_predecessor_list(s,r)},PriorityQueue:{make:function(t){var n=e.PriorityQueue,r={},s;t=t||{};for(s in n)n.hasOwnProperty(s)&&(r[s]=n[s]);return r.queue=[],r.sorter=t.sorter||n.default_sorter,r},default_sorter:function(t,n){return t.cost-n.cost},push:function(t,n){var r={value:t,cost:n};this.queue.push(r),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};i.exports=e})(Ux);var Dc=Ux.exports;(function(i){const e=li,t=Ec,n=Cc,r=vc,s=yc,o=Bn,a=Kt,x=Dc;function l(f){return unescape(encodeURIComponent(f)).length}function c(f,F,C){const g=[];let M;for(;(M=f.exec(C))!==null;)g.push({data:M[0],index:M.index,mode:F,length:M[0].length});return g}function d(f){const F=c(o.NUMERIC,e.NUMERIC,f),C=c(o.ALPHANUMERIC,e.ALPHANUMERIC,f);let g,M;return a.isKanjiModeEnabled()?(g=c(o.BYTE,e.BYTE,f),M=c(o.KANJI,e.KANJI,f)):(g=c(o.BYTE_KANJI,e.BYTE,f),M=[]),F.concat(C,g,M).sort(function(D,T){return D.index-T.index}).map(function(D){return{data:D.data,mode:D.mode,length:D.length}})}function u(f,F){switch(F){case e.NUMERIC:return t.getBitsLength(f);case e.ALPHANUMERIC:return n.getBitsLength(f);case e.KANJI:return s.getBitsLength(f);case e.BYTE:return r.getBitsLength(f)}}function h(f){return f.reduce(function(F,C){const g=F.length-1>=0?F[F.length-1]:null;return g&&g.mode===C.mode?(F[F.length-1].data+=C.data,F):(F.push(C),F)},[])}function m(f){const F=[];for(let C=0;C<f.length;C++){const g=f[C];switch(g.mode){case e.NUMERIC:F.push([g,{data:g.data,mode:e.ALPHANUMERIC,length:g.length},{data:g.data,mode:e.BYTE,length:g.length}]);break;case e.ALPHANUMERIC:F.push([g,{data:g.data,mode:e.BYTE,length:g.length}]);break;case e.KANJI:F.push([g,{data:g.data,mode:e.BYTE,length:l(g.data)}]);break;case e.BYTE:F.push([{data:g.data,mode:e.BYTE,length:l(g.data)}])}}return F}function E(f,F){const C={},g={start:{}};let M=["start"];for(let y=0;y<f.length;y++){const D=f[y],T=[];for(let _=0;_<D.length;_++){const v=D[_],L=""+y+_;T.push(L),C[L]={node:v,lastCount:0},g[L]={};for(let I=0;I<M.length;I++){const w=M[I];C[w]&&C[w].node.mode===v.mode?(g[w][L]=u(C[w].lastCount+v.length,v.mode)-u(C[w].lastCount,v.mode),C[w].lastCount+=v.length):(C[w]&&(C[w].lastCount=v.length),g[w][L]=u(v.length,v.mode)+4+e.getCharCountIndicator(v.mode,F))}}M=T}for(let y=0;y<M.length;y++)g[M[y]].end=0;return{map:g,table:C}}function p(f,F){let C;const g=e.getBestModeForData(f);if(C=e.from(F,g),C!==e.BYTE&&C.bit<g.bit)throw new Error('"'+f+'" cannot be encoded with mode '+e.toString(C)+`.
 Suggested mode is: `+e.toString(g));switch(C===e.KANJI&&!a.isKanjiModeEnabled()&&(C=e.BYTE),C){case e.NUMERIC:return new t(f);case e.ALPHANUMERIC:return new n(f);case e.KANJI:return new s(f);case e.BYTE:return new r(f)}}i.fromArray=function(F){return F.reduce(function(C,g){return typeof g=="string"?C.push(p(g,null)):g.data&&C.push(p(g.data,g.mode)),C},[])},i.fromString=function(F,C){const g=d(F,a.isKanjiModeEnabled()),M=m(g),y=E(M,C),D=x.find_path(y.map,"start","end"),T=[];for(let _=1;_<D.length-1;_++)T.push(y.table[D[_]].node);return i.fromArray(h(T))},i.rawSplit=function(F){return i.fromArray(d(F,a.isKanjiModeEnabled()))}})(Ix);const qs=Kt,Js=Ws,Fc=oc,Mc=ac,wc=Mx,Sc=wx,Wo=Sx,Xo=Xs,bc=lc,Hs=Px,Tc=Lx,Pc=li,Qs=Ix;function Rc(i,e){const t=i.size,n=Sc.getPositions(e);for(let r=0;r<n.length;r++){const s=n[r][0],o=n[r][1];for(let a=-1;a<=7;a++)if(!(s+a<=-1||t<=s+a))for(let x=-1;x<=7;x++)o+x<=-1||t<=o+x||(a>=0&&a<=6&&(x===0||x===6)||x>=0&&x<=6&&(a===0||a===6)||a>=2&&a<=4&&x>=2&&x<=4?i.set(s+a,o+x,!0,!0):i.set(s+a,o+x,!1,!0))}}function Lc(i){const e=i.size;for(let t=8;t<e-8;t++){const n=t%2===0;i.set(t,6,n,!0),i.set(6,t,n,!0)}}function kc(i,e){const t=wc.getPositions(e);for(let n=0;n<t.length;n++){const r=t[n][0],s=t[n][1];for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++)o===-2||o===2||a===-2||a===2||o===0&&a===0?i.set(r+o,s+a,!0,!0):i.set(r+o,s+a,!1,!0)}}function Ic(i,e){const t=i.size,n=Hs.getEncodedBits(e);let r,s,o;for(let a=0;a<18;a++)r=Math.floor(a/3),s=a%3+t-8-3,o=(n>>a&1)===1,i.set(r,s,o,!0),i.set(s,r,o,!0)}function eo(i,e,t){const n=i.size,r=Tc.getEncodedBits(e,t);let s,o;for(s=0;s<15;s++)o=(r>>s&1)===1,s<6?i.set(s,8,o,!0):s<8?i.set(s+1,8,o,!0):i.set(n-15+s,8,o,!0),s<8?i.set(8,n-s-1,o,!0):s<9?i.set(8,15-s-1+1,o,!0):i.set(8,15-s-1,o,!0);i.set(n-8,8,1,!0)}function Uc(i,e){const t=i.size;let n=-1,r=t-1,s=7,o=0;for(let a=t-1;a>0;a-=2)for(a===6&&a--;;){for(let x=0;x<2;x++)if(!i.isReserved(r,a-x)){let l=!1;o<e.length&&(l=(e[o]>>>s&1)===1),i.set(r,a-x,l),s--,s===-1&&(o++,s=7)}if(r+=n,r<0||t<=r){r-=n,n=-n;break}}}function Nc(i,e,t){const n=new Fc;t.forEach(function(x){n.put(x.mode.bit,4),n.put(x.getLength(),Pc.getCharCountIndicator(x.mode,i)),x.write(n)});const r=qs.getSymbolTotalCodewords(i),s=Xo.getTotalCodewordsCount(i,e),o=(r-s)*8;for(n.getLengthInBits()+4<=o&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);const a=(o-n.getLengthInBits())/8;for(let x=0;x<a;x++)n.put(x%2?17:236,8);return Oc(n,i,e)}function Oc(i,e,t){const n=qs.getSymbolTotalCodewords(e),r=Xo.getTotalCodewordsCount(e,t),s=n-r,o=Xo.getBlocksCount(e,t),a=n%o,x=o-a,l=Math.floor(n/o),c=Math.floor(s/o),d=c+1,u=l-c,h=new bc(u);let m=0;const E=new Array(o),p=new Array(o);let f=0;const F=new Uint8Array(i.buffer);for(let D=0;D<o;D++){const T=D<x?c:d;E[D]=F.slice(m,m+T),p[D]=h.encode(E[D]),m+=T,f=Math.max(f,T)}const C=new Uint8Array(n);let g=0,M,y;for(M=0;M<f;M++)for(y=0;y<o;y++)M<E[y].length&&(C[g++]=E[y][M]);for(M=0;M<u;M++)for(y=0;y<o;y++)C[g++]=p[y][M];return C}function zc(i,e,t,n){let r;if(Array.isArray(i))r=Qs.fromArray(i);else if(typeof i=="string"){let l=e;if(!l){const c=Qs.rawSplit(i);l=Hs.getBestVersionForData(c,t)}r=Qs.fromString(i,l||40)}else throw new Error("Invalid data");const s=Hs.getBestVersionForData(r,t);if(!s)throw new Error("The amount of data is too big to be stored in a QR Code");if(!e)e=s;else if(e<s)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+s+`.
`);const o=Nc(e,t,r),a=qs.getSymbolSize(e),x=new Mc(a);return Rc(x,e),Lc(x),kc(x,e),eo(x,t,0),e>=7&&Ic(x,e),Uc(x,o),isNaN(n)&&(n=Wo.getBestMask(x,eo.bind(null,x,t))),Wo.applyMask(n,x),eo(x,t,n),{modules:x,version:e,errorCorrectionLevel:t,maskPattern:n,segments:r}}Dx.create=function(e,t){if(typeof e>"u"||e==="")throw new Error("No input text");let n=Js.M,r,s;return typeof t<"u"&&(n=Js.from(t.errorCorrectionLevel,Js.M),r=Hs.from(t.version),s=Wo.from(t.maskPattern),t.toSJISFunc&&qs.setToSJISFunction(t.toSJISFunc)),zc(e,r,n,s)};var Nx={},Ha={};(function(i){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let n=t.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+t);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(s){return[s,s]}))),n.length===6&&n.push("F","F");const r=parseInt(n.join(""),16);return{r:r>>24&255,g:r>>16&255,b:r>>8&255,a:r&255,hex:"#"+n.slice(0,6).join("")}}i.getOptions=function(n){n||(n={}),n.color||(n.color={});const r=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,s=n.width&&n.width>=21?n.width:void 0,o=n.scale||4;return{width:s,scale:s?4:o,margin:r,color:{dark:e(n.color.dark||"#000000ff"),light:e(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}},i.getScale=function(n,r){return r.width&&r.width>=n+r.margin*2?r.width/(n+r.margin*2):r.scale},i.getImageWidth=function(n,r){const s=i.getScale(n,r);return Math.floor((n+r.margin*2)*s)},i.qrToImageData=function(n,r,s){const o=r.modules.size,a=r.modules.data,x=i.getScale(o,s),l=Math.floor((o+s.margin*2)*x),c=s.margin*x,d=[s.color.light,s.color.dark];for(let u=0;u<l;u++)for(let h=0;h<l;h++){let m=(u*l+h)*4,E=s.color.light;if(u>=c&&h>=c&&u<l-c&&h<l-c){const p=Math.floor((u-c)/x),f=Math.floor((h-c)/x);E=d[a[p*o+f]?1:0]}n[m++]=E.r,n[m++]=E.g,n[m++]=E.b,n[m]=E.a}}})(Ha);(function(i){const e=Ha;function t(r,s,o){r.clearRect(0,0,s.width,s.height),s.style||(s.style={}),s.height=o,s.width=o,s.style.height=o+"px",s.style.width=o+"px"}function n(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}i.render=function(s,o,a){let x=a,l=o;typeof x>"u"&&(!o||!o.getContext)&&(x=o,o=void 0),o||(l=n()),x=e.getOptions(x);const c=e.getImageWidth(s.modules.size,x),d=l.getContext("2d"),u=d.createImageData(c,c);return e.qrToImageData(u.data,s,x),t(d,l,c),d.putImageData(u,0,0),l},i.renderToDataURL=function(s,o,a){let x=a;typeof x>"u"&&(!o||!o.getContext)&&(x=o,o=void 0),x||(x={});const l=i.render(s,o,x),c=x.type||"image/png",d=x.rendererOpts||{};return l.toDataURL(c,d.quality)}})(Nx);var Ox={};const Hc=Ha;function f0(i,e){const t=i.a/255,n=e+'="'+i.hex+'"';return t<1?n+" "+e+'-opacity="'+t.toFixed(2).slice(1)+'"':n}function to(i,e,t){let n=i+e;return typeof t<"u"&&(n+=" "+t),n}function Gc(i,e,t){let n="",r=0,s=!1,o=0;for(let a=0;a<i.length;a++){const x=Math.floor(a%e),l=Math.floor(a/e);!x&&!s&&(s=!0),i[a]?(o++,a>0&&x>0&&i[a-1]||(n+=s?to("M",x+t,.5+l+t):to("m",r,0),r=0,s=!1),x+1<e&&i[a+1]||(n+=to("h",o),o=0)):r++}return n}Ox.render=function(e,t,n){const r=Hc.getOptions(t),s=e.modules.size,o=e.modules.data,a=s+r.margin*2,x=r.color.light.a?"<path "+f0(r.color.light,"fill")+' d="M0 0h'+a+"v"+a+'H0z"/>':"",l="<path "+f0(r.color.dark,"stroke")+' d="'+Gc(o,s,r.margin)+'"/>',c='viewBox="0 0 '+a+" "+a+'"',u='<svg xmlns="http://www.w3.org/2000/svg" '+(r.width?'width="'+r.width+'" height="'+r.width+'" ':"")+c+' shape-rendering="crispEdges">'+x+l+`</svg>
`;return typeof n=="function"&&n(null,u),u};const Vc=rc,$o=Dx,zx=Nx,Wc=Ox;function Ga(i,e,t,n,r){const s=[].slice.call(arguments,1),o=s.length,a=typeof s[o-1]=="function";if(!a&&!Vc())throw new Error("Callback required as last argument");if(a){if(o<2)throw new Error("Too few arguments provided");o===2?(r=t,t=e,e=n=void 0):o===3&&(e.getContext&&typeof r>"u"?(r=n,n=void 0):(r=n,n=t,t=e,e=void 0))}else{if(o<1)throw new Error("Too few arguments provided");return o===1?(t=e,e=n=void 0):o===2&&!e.getContext&&(n=t,t=e,e=void 0),new Promise(function(x,l){try{const c=$o.create(t,n);x(i(c,e,n))}catch(c){l(c)}})}try{const x=$o.create(t,n);r(null,i(x,e,n))}catch(x){r(x)}}jr.create=$o.create;jr.toCanvas=Ga.bind(null,zx.render);jr.toDataURL=Ga.bind(null,zx.renderToDataURL);jr.toString=Ga.bind(null,function(i,e,t){return Wc.render(i,t)});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Va="170",Xc=0,p0=1,$c=2,Hx=1,qc=2,Tn=3,si=0,Gt=1,Pn=2,ti=0,nr=1,m0=2,E0=3,g0=4,Yc=5,Ai=100,jc=101,Kc=102,Zc=103,Jc=104,Qc=200,ed=201,td=202,nd=203,qo=204,Yo=205,id=206,rd=207,sd=208,od=209,ad=210,xd=211,ld=212,cd=213,dd=214,jo=0,Ko=1,Zo=2,dr=3,Jo=4,Qo=5,ea=6,ta=7,Gx=0,ud=1,hd=2,ni=0,fd=1,pd=2,md=3,Ed=4,gd=5,Cd=6,Ad=7,Vx=300,ur=301,hr=302,na=303,ia=304,Ys=306,Qn=1e3,_i=1001,ra=1002,un=1003,vd=1004,os=1005,Cn=1006,no=1007,yi=1008,In=1009,Wx=1010,Xx=1011,$r=1012,Wa=1013,Mi=1014,Rn=1015,Zr=1016,Xa=1017,$a=1018,fr=1020,$x=35902,qx=1021,Yx=1022,dn=1023,jx=1024,Kx=1025,ir=1026,pr=1027,Zx=1028,qa=1029,Jx=1030,Ya=1031,ja=1033,Ps=33776,Rs=33777,Ls=33778,ks=33779,sa=35840,oa=35841,aa=35842,xa=35843,la=36196,ca=37492,da=37496,ua=37808,ha=37809,fa=37810,pa=37811,ma=37812,Ea=37813,ga=37814,Ca=37815,Aa=37816,va=37817,Ba=37818,_a=37819,ya=37820,Da=37821,Is=36492,Fa=36494,Ma=36495,Qx=36283,wa=36284,Sa=36285,ba=36286,Bd=3200,_d=3201,yd=0,Dd=1,Zn="",Mt="srgb",Er="srgb-linear",js="linear",xt="srgb",Ri=7680,C0=519,Fd=512,Md=513,wd=514,el=515,Sd=516,bd=517,Td=518,Pd=519,Ta=35044,A0="300 es",Ln=2e3,Gs=2001;class gr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],io=Math.PI/180,Pa=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function Rd(i,e){return(i%e+e)%e}function ro(i,e,t){return(1-t)*i+t*e}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,t,n,r,s,o,a,x,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,x,l)}set(e,t,n,r,s,o,a,x,l){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=x,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],x=n[6],l=n[1],c=n[4],d=n[7],u=n[2],h=n[5],m=n[8],E=r[0],p=r[3],f=r[6],F=r[1],C=r[4],g=r[7],M=r[2],y=r[5],D=r[8];return s[0]=o*E+a*F+x*M,s[3]=o*p+a*C+x*y,s[6]=o*f+a*g+x*D,s[1]=l*E+c*F+d*M,s[4]=l*p+c*C+d*y,s[7]=l*f+c*g+d*D,s[2]=u*E+h*F+m*M,s[5]=u*p+h*C+m*y,s[8]=u*f+h*g+m*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*s*c+n*a*x+r*s*l-r*o*x}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],l=e[7],c=e[8],d=c*o-a*l,u=a*x-c*s,h=l*s-o*x,m=t*d+n*u+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/m;return e[0]=d*E,e[1]=(r*l-c*n)*E,e[2]=(a*n-r*o)*E,e[3]=u*E,e[4]=(c*t-r*x)*E,e[5]=(r*s-a*t)*E,e[6]=h*E,e[7]=(n*x-l*t)*E,e[8]=(o*t-n*s)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const x=Math.cos(s),l=Math.sin(s);return this.set(n*x,n*l,-n*(x*o+l*a)+o+e,-r*l,r*x,-r*(-l*o+x*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(so.makeScale(e,t)),this}rotate(e){return this.premultiply(so.makeRotation(-e)),this}translate(e,t){return this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const so=new je;function tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){const i=qr("canvas");return i.style.display="block",i}const v0={};function Ur(i){i in v0||(v0[i]=!0,console.warn(i))}function kd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Id(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ud(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tt={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xt&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?js:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const B0=[.64,.33,.3,.6,.15,.06],_0=[.2126,.7152,.0722],y0=[.3127,.329],D0=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F0=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[Er]:{primaries:B0,whitePoint:y0,transfer:js,toXYZ:D0,fromXYZ:F0,luminanceCoefficients:_0,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:B0,whitePoint:y0,transfer:xt,toXYZ:D0,fromXYZ:F0,luminanceCoefficients:_0,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});let Li;class Nd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=qr("canvas")),Li.width=e.width,Li.height=e.height;const n=Li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=kn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Od=0;class nl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(oo(r[o].image)):s.push(oo(r[o]))}else s=oo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zd=0;class Pt extends gr{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=_i,r=_i,s=Cn,o=yi,a=dn,x=In,l=Pt.DEFAULT_ANISOTROPY,c=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ii(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=x,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Vx;Pt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,n=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const x=e.elements,l=x[0],c=x[4],d=x[8],u=x[1],h=x[5],m=x[9],E=x[2],p=x[6],f=x[10];if(Math.abs(c-u)<.01&&Math.abs(d-E)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+E)<.1&&Math.abs(m+p)<.1&&Math.abs(l+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(l+1)/2,g=(h+1)/2,M=(f+1)/2,y=(c+u)/4,D=(d+E)/4,T=(m+p)/4;return C>g&&C>M?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=y/n,s=D/n):g>M?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=y/r,s=T/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=D/s,r=T/s),this.set(n,r,s,t),this}let F=Math.sqrt((p-m)*(p-m)+(d-E)*(d-E)+(u-c)*(u-c));return Math.abs(F)<.001&&(F=1),this.x=(p-m)/F,this.y=(d-E)/F,this.z=(u-c)/F,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hd extends gr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Pt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new nl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Hd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class il extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gd extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let x=n[r+0],l=n[r+1],c=n[r+2],d=n[r+3];const u=s[o+0],h=s[o+1],m=s[o+2],E=s[o+3];if(a===0){e[t+0]=x,e[t+1]=l,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=h,e[t+2]=m,e[t+3]=E;return}if(d!==E||x!==u||l!==h||c!==m){let p=1-a;const f=x*u+l*h+c*m+d*E,F=f>=0?1:-1,C=1-f*f;if(C>Number.EPSILON){const M=Math.sqrt(C),y=Math.atan2(M,f*F);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M}const g=a*F;if(x=x*p+u*g,l=l*p+h*g,c=c*p+m*g,d=d*p+E*g,p===1-a){const M=1/Math.sqrt(x*x+l*l+c*c+d*d);x*=M,l*=M,c*=M,d*=M}}e[t]=x,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],x=n[r+1],l=n[r+2],c=n[r+3],d=s[o],u=s[o+1],h=s[o+2],m=s[o+3];return e[t]=a*m+c*d+x*h-l*u,e[t+1]=x*m+c*u+l*d-a*h,e[t+2]=l*m+c*h+a*u-x*d,e[t+3]=c*m-a*d-x*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,x=Math.sin,l=a(n/2),c=a(r/2),d=a(s/2),u=x(n/2),h=x(r/2),m=x(s/2);switch(o){case"XYZ":this._x=u*c*d+l*h*m,this._y=l*h*d-u*c*m,this._z=l*c*m+u*h*d,this._w=l*c*d-u*h*m;break;case"YXZ":this._x=u*c*d+l*h*m,this._y=l*h*d-u*c*m,this._z=l*c*m-u*h*d,this._w=l*c*d+u*h*m;break;case"ZXY":this._x=u*c*d-l*h*m,this._y=l*h*d+u*c*m,this._z=l*c*m+u*h*d,this._w=l*c*d-u*h*m;break;case"ZYX":this._x=u*c*d-l*h*m,this._y=l*h*d+u*c*m,this._z=l*c*m-u*h*d,this._w=l*c*d+u*h*m;break;case"YZX":this._x=u*c*d+l*h*m,this._y=l*h*d+u*c*m,this._z=l*c*m-u*h*d,this._w=l*c*d-u*h*m;break;case"XZY":this._x=u*c*d-l*h*m,this._y=l*h*d-u*c*m,this._z=l*c*m+u*h*d,this._w=l*c*d+u*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],x=t[9],l=t[2],c=t[6],d=t[10],u=n+a+d;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(c-x)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(c-x)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(x+c)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(x+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,x=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+r*l-s*x,this._y=r*c+o*x+s*a-n*l,this._z=s*c+o*l+n*x-r*a,this._w=o*c-n*a-r*x-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const x=1-a*a;if(x<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const l=Math.sqrt(x),c=Math.atan2(l,a),d=Math.sin((1-t)*c)/l,u=Math.sin(t*c)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class re{constructor(e=0,t=0,n=0){re.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(M0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(M0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,x=e.w,l=2*(o*r-a*n),c=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+x*l+o*d-a*c,this.y=n+x*c+a*l-s*d,this.z=r+x*d+s*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,x=t.z;return this.x=r*x-s*a,this.y=s*o-n*x,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new re,M0=new Jr;class Qr{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),as.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),as.copy(n.boundingBox)),as.applyMatrix4(e.matrixWorld),this.union(as)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),xs.subVectors(this.max,Dr),ki.subVectors(e.a,Dr),Ii.subVectors(e.b,Dr),Ui.subVectors(e.c,Dr),Gn.subVectors(Ii,ki),Vn.subVectors(Ui,Ii),di.subVectors(ki,Ui);let t=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-di.z,di.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,di.z,0,-di.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-di.y,di.x,0];return!xo(t,ki,Ii,Ui,xs)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,ki,Ii,Ui,xs))?!1:(ls.crossVectors(Gn,Vn),t=[ls.x,ls.y,ls.z],xo(t,ki,Ii,Ui,xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const yn=[new re,new re,new re,new re,new re,new re,new re,new re],an=new re,as=new Qr,ki=new re,Ii=new re,Ui=new re,Gn=new re,Vn=new re,di=new re,Dr=new re,xs=new re,ls=new re,ui=new re;function xo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ui.fromArray(i,s);const a=r.x*Math.abs(ui.x)+r.y*Math.abs(ui.y)+r.z*Math.abs(ui.z),x=e.dot(ui),l=t.dot(ui),c=n.dot(ui);if(Math.max(-Math.max(x,l,c),Math.min(x,l,c))>a)return!1}return!0}const Vd=new Qr,Fr=new re,lo=new re;class Ka{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);const t=Fr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(lo)),this.expandByPoint(Fr.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new re,co=new re,cs=new re,Wn=new re,uo=new re,ds=new re,ho=new re;class rl{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){co.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(co);const s=e.distanceTo(t)*.5,o=-this.direction.dot(cs),a=Wn.dot(this.direction),x=-Wn.dot(cs),l=Wn.lengthSq(),c=Math.abs(1-o*o);let d,u,h,m;if(c>0)if(d=o*x-a,u=o*a-x,m=s*c,d>=0)if(u>=-m)if(u<=m){const E=1/c;d*=E,u*=E,h=d*(d+o*u+2*a)+u*(o*d+u+2*x)+l}else u=s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*x)+l;else u=-s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*x)+l;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-x),s),h=-d*d+u*(u+2*x)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-x),s),h=u*(u+2*x)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-x),s),h=-d*d+u*(u+2*x)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*x)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(co).addScaledVector(cs,u),h}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);const n=Dn.dot(this.direction),r=Dn.dot(Dn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,x=n+o;return x<0?null:a<0?this.at(x,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,x;const l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),c>=0?(s=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(s=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,x=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,x=(e.min.z-u.z)*d),n>x||a>r)||((a>n||n!==n)&&(n=a),(x<r||r!==r)&&(r=x),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,r,s){uo.subVectors(t,e),ds.subVectors(n,e),ho.crossVectors(uo,ds);let o=this.direction.dot(ho),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,e);const x=a*this.direction.dot(ds.crossVectors(Wn,ds));if(x<0)return null;const l=a*this.direction.dot(uo.cross(Wn));if(l<0||x+l>o)return null;const c=-a*Wn.dot(ho);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(e,t,n,r,s,o,a,x,l,c,d,u,h,m,E,p){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,x,l,c,d,u,h,m,E,p)}set(e,t,n,r,s,o,a,x,l,c,d,u,h,m,E,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=x,f[2]=l,f[6]=c,f[10]=d,f[14]=u,f[3]=h,f[7]=m,f[11]=E,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ni.setFromMatrixColumn(e,0).length(),s=1/Ni.setFromMatrixColumn(e,1).length(),o=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),x=Math.cos(r),l=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*c,h=o*d,m=a*c,E=a*d;t[0]=x*c,t[4]=-x*d,t[8]=l,t[1]=h+m*l,t[5]=u-E*l,t[9]=-a*x,t[2]=E-u*l,t[6]=m+h*l,t[10]=o*x}else if(e.order==="YXZ"){const u=x*c,h=x*d,m=l*c,E=l*d;t[0]=u+E*a,t[4]=m*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=h*a-m,t[6]=E+u*a,t[10]=o*x}else if(e.order==="ZXY"){const u=x*c,h=x*d,m=l*c,E=l*d;t[0]=u-E*a,t[4]=-o*d,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*c,t[9]=E-u*a,t[2]=-o*l,t[6]=a,t[10]=o*x}else if(e.order==="ZYX"){const u=o*c,h=o*d,m=a*c,E=a*d;t[0]=x*c,t[4]=m*l-h,t[8]=u*l+E,t[1]=x*d,t[5]=E*l+u,t[9]=h*l-m,t[2]=-l,t[6]=a*x,t[10]=o*x}else if(e.order==="YZX"){const u=o*x,h=o*l,m=a*x,E=a*l;t[0]=x*c,t[4]=E-u*d,t[8]=m*d+h,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*d+m,t[10]=u-E*d}else if(e.order==="XZY"){const u=o*x,h=o*l,m=a*x,E=a*l;t[0]=x*c,t[4]=-d,t[8]=l*c,t[1]=u*d+E,t[5]=o*c,t[9]=h*d-m,t[2]=m*d-h,t[6]=a*c,t[10]=E*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){const r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Xn.crossVectors(n,Xt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Xn.crossVectors(n,Xt)),Xn.normalize(),us.crossVectors(Xt,Xn),r[0]=Xn.x,r[4]=us.x,r[8]=Xt.x,r[1]=Xn.y,r[5]=us.y,r[9]=Xt.y,r[2]=Xn.z,r[6]=us.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],x=n[8],l=n[12],c=n[1],d=n[5],u=n[9],h=n[13],m=n[2],E=n[6],p=n[10],f=n[14],F=n[3],C=n[7],g=n[11],M=n[15],y=r[0],D=r[4],T=r[8],_=r[12],v=r[1],L=r[5],I=r[9],w=r[13],U=r[2],O=r[6],H=r[10],G=r[14],V=r[3],ue=r[7],ie=r[11],q=r[15];return s[0]=o*y+a*v+x*U+l*V,s[4]=o*D+a*L+x*O+l*ue,s[8]=o*T+a*I+x*H+l*ie,s[12]=o*_+a*w+x*G+l*q,s[1]=c*y+d*v+u*U+h*V,s[5]=c*D+d*L+u*O+h*ue,s[9]=c*T+d*I+u*H+h*ie,s[13]=c*_+d*w+u*G+h*q,s[2]=m*y+E*v+p*U+f*V,s[6]=m*D+E*L+p*O+f*ue,s[10]=m*T+E*I+p*H+f*ie,s[14]=m*_+E*w+p*G+f*q,s[3]=F*y+C*v+g*U+M*V,s[7]=F*D+C*L+g*O+M*ue,s[11]=F*T+C*I+g*H+M*ie,s[15]=F*_+C*w+g*G+M*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],x=e[9],l=e[13],c=e[2],d=e[6],u=e[10],h=e[14],m=e[3],E=e[7],p=e[11],f=e[15];return m*(+s*x*d-r*l*d-s*a*u+n*l*u+r*a*h-n*x*h)+E*(+t*x*h-t*l*u+s*o*u-r*o*h+r*l*c-s*x*c)+p*(+t*l*d-t*a*h-s*o*d+n*o*h+s*a*c-n*l*c)+f*(-r*a*c-t*x*d+t*a*u+r*o*d-n*o*u+n*x*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],x=e[6],l=e[7],c=e[8],d=e[9],u=e[10],h=e[11],m=e[12],E=e[13],p=e[14],f=e[15],F=d*p*l-E*u*l+E*x*h-a*p*h-d*x*f+a*u*f,C=m*u*l-c*p*l-m*x*h+o*p*h+c*x*f-o*u*f,g=c*E*l-m*d*l+m*a*h-o*E*h-c*a*f+o*d*f,M=m*d*x-c*E*x-m*a*u+o*E*u+c*a*p-o*d*p,y=t*F+n*C+r*g+s*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/y;return e[0]=F*D,e[1]=(E*u*s-d*p*s-E*r*h+n*p*h+d*r*f-n*u*f)*D,e[2]=(a*p*s-E*x*s+E*r*l-n*p*l-a*r*f+n*x*f)*D,e[3]=(d*x*s-a*u*s-d*r*l+n*u*l+a*r*h-n*x*h)*D,e[4]=C*D,e[5]=(c*p*s-m*u*s+m*r*h-t*p*h-c*r*f+t*u*f)*D,e[6]=(m*x*s-o*p*s-m*r*l+t*p*l+o*r*f-t*x*f)*D,e[7]=(o*u*s-c*x*s+c*r*l-t*u*l-o*r*h+t*x*h)*D,e[8]=g*D,e[9]=(m*d*s-c*E*s-m*n*h+t*E*h+c*n*f-t*d*f)*D,e[10]=(o*E*s-m*a*s+m*n*l-t*E*l-o*n*f+t*a*f)*D,e[11]=(c*a*s-o*d*s-c*n*l+t*d*l+o*n*h-t*a*h)*D,e[12]=M*D,e[13]=(c*E*r-m*d*r+m*n*u-t*E*u-c*n*p+t*d*p)*D,e[14]=(m*a*r-o*E*r-m*n*x+t*E*x+o*n*p-t*a*p)*D,e[15]=(o*d*r-c*a*r+c*n*x-t*d*x-o*n*u+t*a*u)*D,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,x=e.z,l=s*o,c=s*a;return this.set(l*o+n,l*a-r*x,l*x+r*a,0,l*a+r*x,c*a+n,c*x-r*o,0,l*x-r*a,c*x+r*o,s*x*x+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,x=t._w,l=s+s,c=o+o,d=a+a,u=s*l,h=s*c,m=s*d,E=o*c,p=o*d,f=a*d,F=x*l,C=x*c,g=x*d,M=n.x,y=n.y,D=n.z;return r[0]=(1-(E+f))*M,r[1]=(h+g)*M,r[2]=(m-C)*M,r[3]=0,r[4]=(h-g)*y,r[5]=(1-(u+f))*y,r[6]=(p+F)*y,r[7]=0,r[8]=(m+C)*D,r[9]=(p-F)*D,r[10]=(1-(u+E))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ni.set(r[0],r[1],r[2]).length();const o=Ni.set(r[4],r[5],r[6]).length(),a=Ni.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],xn.copy(this);const l=1/s,c=1/o,d=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=c,xn.elements[5]*=c,xn.elements[6]*=c,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ln){const x=this.elements,l=2*s/(t-e),c=2*s/(n-r),d=(t+e)/(t-e),u=(n+r)/(n-r);let h,m;if(a===Ln)h=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Gs)h=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return x[0]=l,x[4]=0,x[8]=d,x[12]=0,x[1]=0,x[5]=c,x[9]=u,x[13]=0,x[2]=0,x[6]=0,x[10]=h,x[14]=m,x[3]=0,x[7]=0,x[11]=-1,x[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ln){const x=this.elements,l=1/(t-e),c=1/(n-r),d=1/(o-s),u=(t+e)*l,h=(n+r)*c;let m,E;if(a===Ln)m=(o+s)*d,E=-2*d;else if(a===Gs)m=s*d,E=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return x[0]=2*l,x[4]=0,x[8]=0,x[12]=-u,x[1]=0,x[5]=2*c,x[9]=0,x[13]=-h,x[2]=0,x[6]=0,x[10]=E,x[14]=-m,x[3]=0,x[7]=0,x[11]=0,x[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new re,xn=new Ct,Wd=new re(0,0,0),Xd=new re(1,1,1),Xn=new re,us=new re,Xt=new re,w0=new Ct,S0=new Jr;class Un{constructor(e=0,t=0,n=0,r=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],x=r[1],l=r[5],c=r[9],d=r[2],u=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(x,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(x,s));break;case"ZYX":this._y=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(x,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ot(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return w0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return S0.setFromEuler(this),this.setFromQuaternion(S0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Za{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $d=0;const b0=new re,Oi=new Jr,Fn=new Ct,hs=new re,Mr=new re,qd=new re,Yd=new Jr,T0=new re(1,0,0),P0=new re(0,1,0),R0=new re(0,0,1),L0={type:"added"},jd={type:"removed"},zi={type:"childadded",child:null},fo={type:"childremoved",child:null};class Vt extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new re,t=new Un,n=new Jr,r=new re(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new je}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(T0,e)}rotateY(e){return this.rotateOnAxis(P0,e)}rotateZ(e){return this.rotateOnAxis(R0,e)}translateOnAxis(e,t){return b0.copy(e).applyQuaternion(this.quaternion),this.position.add(b0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(T0,e)}translateY(e){return this.translateOnAxis(P0,e)}translateZ(e){return this.translateOnAxis(R0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hs.copy(e):hs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Mr,hs,this.up):Fn.lookAt(hs,Mr,this.up),this.quaternion.setFromRotationMatrix(Fn),r&&(Fn.extractRotation(r.matrixWorld),Oi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(L0),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),fo.child=e,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(L0),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,x){return a[x.uuid]===void 0&&(a[x.uuid]=x.toJSON(e)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const x=a.shapes;if(Array.isArray(x))for(let l=0,c=x.length;l<c;l++){const d=x[l];s(e.shapes,d)}else s(e.shapes,x)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let x=0,l=this.material.length;x<l;x++)a.push(s(e.materials,this.material[x]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const x=this.animations[a];r.animations.push(s(e.animations,x))}}if(t){const a=o(e.geometries),x=o(e.materials),l=o(e.textures),c=o(e.images),d=o(e.shapes),u=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),x.length>0&&(n.materials=x),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){const x=[];for(const l in a){const c=a[l];delete c.metadata,x.push(c)}return x}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Vt.DEFAULT_UP=new re(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new re,Mn=new re,po=new re,wn=new re,Hi=new re,Gi=new re,k0=new re,mo=new re,Eo=new re,go=new re,Co=new At,Ao=new At,vo=new At;class rn{constructor(e=new re,t=new re,n=new re){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ln.subVectors(e,t),r.cross(ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ln.subVectors(r,t),Mn.subVectors(n,t),po.subVectors(e,t);const o=ln.dot(ln),a=ln.dot(Mn),x=ln.dot(po),l=Mn.dot(Mn),c=Mn.dot(po),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,h=(l*x-a*c)*u,m=(o*c-a*x)*u;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,r,s,o,a,x){return this.getBarycoord(e,t,n,r,wn)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(s,wn.x),x.addScaledVector(o,wn.y),x.addScaledVector(a,wn.z),x)}static getInterpolatedAttribute(e,t,n,r,s,o){return Co.setScalar(0),Ao.setScalar(0),vo.setScalar(0),Co.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,n),vo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Co,s.x),o.addScaledVector(Ao,s.y),o.addScaledVector(vo,s.z),o}static isFrontFacing(e,t,n,r){return ln.subVectors(n,t),Mn.subVectors(e,t),ln.cross(Mn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),ln.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return rn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Hi.subVectors(r,n),Gi.subVectors(s,n),mo.subVectors(e,n);const x=Hi.dot(mo),l=Gi.dot(mo);if(x<=0&&l<=0)return t.copy(n);Eo.subVectors(e,r);const c=Hi.dot(Eo),d=Gi.dot(Eo);if(c>=0&&d<=c)return t.copy(r);const u=x*d-c*l;if(u<=0&&x>=0&&c<=0)return o=x/(x-c),t.copy(n).addScaledVector(Hi,o);go.subVectors(e,s);const h=Hi.dot(go),m=Gi.dot(go);if(m>=0&&h<=m)return t.copy(s);const E=h*l-x*m;if(E<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Gi,a);const p=c*m-h*d;if(p<=0&&d-c>=0&&h-m>=0)return k0.subVectors(s,r),a=(d-c)/(d-c+(h-m)),t.copy(r).addScaledVector(k0,a);const f=1/(p+E+u);return o=E*f,a=u*f,t.copy(n).addScaledVector(Hi,o).addScaledVector(Gi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class at{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Rd(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Bo(o,s,e+1/3),this.g=Bo(o,s,e),this.b=Bo(o,s,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=Mt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){const n=sl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return tt.fromWorkingColorSpace(bt.copy(this),e),Math.round(Ot(bt.r*255,0,255))*65536+Math.round(Ot(bt.g*255,0,255))*256+Math.round(Ot(bt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(bt.copy(this),t);const n=bt.r,r=bt.g,s=bt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let x,l;const c=(a+o)/2;if(a===o)x=0,l=0;else{const d=o-a;switch(l=c<=.5?d/(o+a):d/(2-o-a),o){case n:x=(r-s)/d+(r<s?6:0);break;case r:x=(s-n)/d+2;break;case s:x=(n-r)/d+4;break}x/=6}return e.h=x,e.s=l,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Mt){tt.fromWorkingColorSpace(bt.copy(this),e);const t=bt.r,n=bt.g,r=bt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(fs);const n=ro($n.h,fs.h,t),r=ro($n.s,fs.s,t),s=ro($n.l,fs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bt=new at;at.NAMES=sl;let Kd=0;class es extends gr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ii(),this.name="",this.blending=nr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==C0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const x=s[a];delete x.metadata,o.push(x)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ei extends es{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Gx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new re,ps=new Qe;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(e),this.setXY(t,ps.x,ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ta&&(e.usage=this.usage),e}}class ol extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class al extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class An extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zd=0;const Qt=new Ct,_o=new Vt,Vi=new re,$t=new Qr,wr=new Qr,Ft=new re;class Nn extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tl(e)?al:ol)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new An(n,3))}else{for(let n=0,r=t.count;n<r;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ka);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors($t.min,wr.min),$t.expandByPoint(Ft),Ft.addVectors($t.max,wr.max),$t.expandByPoint(Ft)):($t.expandByPoint(wr.min),$t.expandByPoint(wr.max))}$t.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ft));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],x=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Ft.fromBufferAttribute(a,l),x&&(Vi.fromBufferAttribute(e,l),Ft.add(Vi)),r=Math.max(r,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],x=[];for(let T=0;T<n.count;T++)a[T]=new re,x[T]=new re;const l=new re,c=new re,d=new re,u=new Qe,h=new Qe,m=new Qe,E=new re,p=new re;function f(T,_,v){l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,_),d.fromBufferAttribute(n,v),u.fromBufferAttribute(s,T),h.fromBufferAttribute(s,_),m.fromBufferAttribute(s,v),c.sub(l),d.sub(l),h.sub(u),m.sub(u);const L=1/(h.x*m.y-m.x*h.y);isFinite(L)&&(E.copy(c).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(L),p.copy(d).multiplyScalar(h.x).addScaledVector(c,-m.x).multiplyScalar(L),a[T].add(E),a[_].add(E),a[v].add(E),x[T].add(p),x[_].add(p),x[v].add(p))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let T=0,_=F.length;T<_;++T){const v=F[T],L=v.start,I=v.count;for(let w=L,U=L+I;w<U;w+=3)f(e.getX(w+0),e.getX(w+1),e.getX(w+2))}const C=new re,g=new re,M=new re,y=new re;function D(T){M.fromBufferAttribute(r,T),y.copy(M);const _=a[T];C.copy(_),C.sub(M.multiplyScalar(M.dot(_))).normalize(),g.crossVectors(y,_);const L=g.dot(x[T])<0?-1:1;o.setXYZW(T,C.x,C.y,C.z,L)}for(let T=0,_=F.length;T<_;++T){const v=F[T],L=v.start,I=v.count;for(let w=L,U=L+I;w<U;w+=3)D(e.getX(w+0)),D(e.getX(w+1)),D(e.getX(w+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const r=new re,s=new re,o=new re,a=new re,x=new re,l=new re,c=new re,d=new re;if(e)for(let u=0,h=e.count;u<h;u+=3){const m=e.getX(u+0),E=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,E),o.fromBufferAttribute(t,p),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),a.fromBufferAttribute(n,m),x.fromBufferAttribute(n,E),l.fromBufferAttribute(n,p),a.add(c),x.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(E,x.x,x.y,x.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,x){const l=a.array,c=a.itemSize,d=a.normalized,u=new l.constructor(x.length*c);let h=0,m=0;for(let E=0,p=x.length;E<p;E++){a.isInterleavedBufferAttribute?h=x[E]*a.data.stride+a.offset:h=x[E]*c;for(let f=0;f<c;f++)u[m++]=l[h++]}return new hn(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nn,n=this.index.array,r=this.attributes;for(const a in r){const x=r[a],l=e(x,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const x=[],l=s[a];for(let c=0,d=l.length;c<d;c++){const u=l[c],h=e(u,n);x.push(h)}t.morphAttributes[a]=x}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,x=o.length;a<x;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const l in x)x[l]!==void 0&&(e[l]=x[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const x in n){const l=n[x];e.data.attributes[x]=l.toJSON(e.data)}const r={};let s=!1;for(const x in this.morphAttributes){const l=this.morphAttributes[x],c=[];for(let d=0,u=l.length;d<u;d++){const h=l[d];c.push(h.toJSON(e.data))}c.length>0&&(r[x]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const l in r){const c=r[l];this.setAttribute(l,c.clone(t))}const s=e.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,h=d.length;u<h;u++)c.push(d[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,c=o.length;l<c;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const x=e.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const I0=new Ct,hi=new rl,ms=new Ka,U0=new re,Es=new re,gs=new re,Cs=new re,yo=new re,As=new re,N0=new re,vs=new re;class It extends Vt{constructor(e=new Nn,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){As.set(0,0,0);for(let x=0,l=s.length;x<l;x++){const c=a[x],d=s[x];c!==0&&(yo.fromBufferAttribute(d,e),o?As.addScaledVector(yo,c):As.addScaledVector(yo.sub(t),c))}t.add(As)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(s),hi.copy(e.ray).recast(e.near),!(ms.containsPoint(hi.origin)===!1&&(hi.intersectSphere(ms,U0)===null||hi.origin.distanceToSquared(U0)>(e.far-e.near)**2))&&(I0.copy(s).invert(),hi.copy(e.ray).applyMatrix4(I0),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,x=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,u=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,E=u.length;m<E;m++){const p=u[m],f=o[p.materialIndex],F=Math.max(p.start,h.start),C=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let g=F,M=C;g<M;g+=3){const y=a.getX(g),D=a.getX(g+1),T=a.getX(g+2);r=Bs(this,f,e,n,l,c,d,y,D,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),E=Math.min(a.count,h.start+h.count);for(let p=m,f=E;p<f;p+=3){const F=a.getX(p),C=a.getX(p+1),g=a.getX(p+2);r=Bs(this,o,e,n,l,c,d,F,C,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(x!==void 0)if(Array.isArray(o))for(let m=0,E=u.length;m<E;m++){const p=u[m],f=o[p.materialIndex],F=Math.max(p.start,h.start),C=Math.min(x.count,Math.min(p.start+p.count,h.start+h.count));for(let g=F,M=C;g<M;g+=3){const y=g,D=g+1,T=g+2;r=Bs(this,f,e,n,l,c,d,y,D,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),E=Math.min(x.count,h.start+h.count);for(let p=m,f=E;p<f;p+=3){const F=p,C=p+1,g=p+2;r=Bs(this,o,e,n,l,c,d,F,C,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Jd(i,e,t,n,r,s,o,a){let x;if(e.side===Gt?x=n.intersectTriangle(o,s,r,!0,a):x=n.intersectTriangle(r,s,o,e.side===si,a),x===null)return null;vs.copy(a),vs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(vs);return l<t.near||l>t.far?null:{distance:l,point:vs.clone(),object:i}}function Bs(i,e,t,n,r,s,o,a,x,l){i.getVertexPosition(a,Es),i.getVertexPosition(x,gs),i.getVertexPosition(l,Cs);const c=Jd(i,e,t,n,Es,gs,Cs,N0);if(c){const d=new re;rn.getBarycoord(N0,Es,gs,Cs,d),r&&(c.uv=rn.getInterpolatedAttribute(r,a,x,l,d,new Qe)),s&&(c.uv1=rn.getInterpolatedAttribute(s,a,x,l,d,new Qe)),o&&(c.normal=rn.getInterpolatedAttribute(o,a,x,l,d,new re),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a,b:x,c:l,normal:new re,materialIndex:0};rn.getNormal(Es,gs,Cs,u.normal),c.face=u,c.barycoord=d}return c}class Cr extends Nn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const x=[],l=[],c=[],d=[];let u=0,h=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(x),this.setAttribute("position",new An(l,3)),this.setAttribute("normal",new An(c,3)),this.setAttribute("uv",new An(d,2));function m(E,p,f,F,C,g,M,y,D,T,_){const v=g/D,L=M/T,I=g/2,w=M/2,U=y/2,O=D+1,H=T+1;let G=0,V=0;const ue=new re;for(let ie=0;ie<H;ie++){const q=ie*L-w;for(let Be=0;Be<O;Be++){const we=Be*v-I;ue[E]=we*F,ue[p]=q*C,ue[f]=U,l.push(ue.x,ue.y,ue.z),ue[E]=0,ue[p]=0,ue[f]=y>0?1:-1,c.push(ue.x,ue.y,ue.z),d.push(Be/D),d.push(1-ie/T),G+=1}}for(let ie=0;ie<T;ie++)for(let q=0;q<D;q++){const Be=u+q+O*ie,we=u+q+O*(ie+1),N=u+(q+1)+O*(ie+1),j=u+(q+1)+O*ie;x.push(Be,we,j),x.push(we,N,j),V+=6}a.addGroup(h,V,_),h+=V,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Lt(i){const e={};for(let t=0;t<i.length;t++){const n=mr(i[t]);for(const r in n)e[r]=n[r]}return e}function Qd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const eu={clone:mr,merge:Lt};var tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends es{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=Qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ll extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new re,O0=new Qe,z0=new Qe;class Yt extends ll{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,O0,z0),t.subVectors(z0,O0)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(io*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const x=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/x,t-=o.offsetY*n/l,r*=o.width/x,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Xi=1;class iu extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yt(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const s=new Yt(Wi,Xi,e,t);s.layers=this.layers,this.add(s);const o=new Yt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const a=new Yt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const x=new Yt(Wi,Xi,e,t);x.layers=this.layers,this.add(x);const l=new Yt(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,x]=t;for(const l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,x,l,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,x),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=E,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(d,u,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class cl extends Pt{constructor(e,t,n,r,s,o,a,x,l,c){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,n,r,s,o,a,x,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ru extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cr(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:ti});s.uniforms.tEquirect.value=t;const o=new It(r,s),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=Cn),new iu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Do=new re,su=new re,ou=new je;class gi{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Do.subVectors(n,t).cross(su.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Do),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ou.getNormalMatrix(e),r=this.coplanarPoint(Do).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Ka,_s=new re;class dl{constructor(e=new gi,t=new gi,n=new gi,r=new gi,s=new gi,o=new gi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln){const n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],x=r[3],l=r[4],c=r[5],d=r[6],u=r[7],h=r[8],m=r[9],E=r[10],p=r[11],f=r[12],F=r[13],C=r[14],g=r[15];if(n[0].setComponents(x-s,u-l,p-h,g-f).normalize(),n[1].setComponents(x+s,u+l,p+h,g+f).normalize(),n[2].setComponents(x+o,u+c,p+m,g+F).normalize(),n[3].setComponents(x-o,u-c,p-m,g-F).normalize(),n[4].setComponents(x-a,u-d,p-E,g-C).normalize(),t===Ln)n[5].setComponents(x+a,u+d,p+E,g+C).normalize();else if(t===Gs)n[5].setComponents(a,d,E,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(_s.x=r.normal.x>0?e.max.x:e.min.x,_s.y=r.normal.y>0?e.max.y:e.min.y,_s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ul(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function au(i){const e=new WeakMap;function t(a,x){const l=a.array,c=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(x,u),i.bufferData(x,l,c),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,x,l){const c=x.array,d=x.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,c);else{d.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<d.length;h++){const m=d[u],E=d[h];E.start<=m.start+m.count+1?m.count=Math.max(m.count,E.start+E.count-m.start):(++u,d[u]=E)}d.length=u+1;for(let h=0,m=d.length;h<m;h++){const E=d[h];i.bufferSubData(l,E.start*c.BYTES_PER_ELEMENT,c,E.start,E.count)}x.clearUpdateRanges()}x.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const x=e.get(a);x&&(i.deleteBuffer(x.buffer),e.delete(a))}function o(a,x){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,x));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,x),l.version=a.version}}return{get:r,remove:s,update:o}}class ri extends Nn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),x=Math.floor(r),l=a+1,c=x+1,d=e/a,u=t/x,h=[],m=[],E=[],p=[];for(let f=0;f<c;f++){const F=f*u-o;for(let C=0;C<l;C++){const g=C*d-s;m.push(g,-F,0),E.push(0,0,1),p.push(C/a),p.push(1-f/x)}}for(let f=0;f<x;f++)for(let F=0;F<a;F++){const C=F+l*f,g=F+l*(f+1),M=F+1+l*(f+1),y=F+1+l*f;h.push(C,g,y),h.push(g,M,y)}this.setIndex(h),this.setAttribute("position",new An(m,3)),this.setAttribute("normal",new An(E,3)),this.setAttribute("uv",new An(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.widthSegments,e.heightSegments)}}var xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lu=`#ifdef USE_ALPHAHASH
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
#endif`,cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hu=`#ifdef USE_ALPHATEST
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
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Au=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vu=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tu=`#define PI 3.141592653589793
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
} // validated`,Pu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ru=`vec3 transformedNormal = objectNormal;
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
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ou=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ju=`#ifdef USE_GRADIENTMAP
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
}`,Ku=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qu=`uniform bool receiveShadow;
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
#endif`,eh=`#ifdef USE_ENVMAP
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
#endif`,th=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ih=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sh=`PhysicalMaterial material;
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
#endif`,oh=`struct PhysicalMaterial {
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
}`,ah=`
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
#endif`,xh=`#if defined( RE_IndirectDiffuse )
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
#endif`,lh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ch=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ph=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eh=`#if defined( USE_POINTS_UV )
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
#endif`,gh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ch=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ah=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_h=`#ifdef USE_MORPHTARGETS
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
#endif`,yh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bh=`#ifdef USE_NORMALMAP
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
#endif`,Th=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ph=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ih=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Oh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$h=`float getShadowMask() {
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
}`,qh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yh=`#ifdef USE_SKINNING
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
#endif`,jh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kh=`#ifdef USE_SKINNING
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
#endif`,Zh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ef=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tf=`#ifdef USE_TRANSMISSION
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
#endif`,nf=`#ifdef USE_TRANSMISSION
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
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,af=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lf=`uniform sampler2D t2D;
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
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,df=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`#include <common>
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
}`,pf=`#if DEPTH_PACKING == 3200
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
}`,mf=`#define DISTANCE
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
}`,Ef=`#define DISTANCE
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`uniform float scale;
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
}`,vf=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,_f=`uniform vec3 diffuse;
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
}`,yf=`#define LAMBERT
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
}`,Df=`#define LAMBERT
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
}`,Ff=`#define MATCAP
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
}`,Mf=`#define MATCAP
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
}`,wf=`#define NORMAL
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
}`,Sf=`#define NORMAL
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
}`,bf=`#define PHONG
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
}`,Tf=`#define PHONG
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
}`,Pf=`#define STANDARD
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
}`,Rf=`#define STANDARD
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
}`,Lf=`#define TOON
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
}`,kf=`#define TOON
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
}`,If=`uniform float size;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Of=`uniform vec3 color;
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
}`,zf=`uniform float rotation;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:xu,alphahash_pars_fragment:lu,alphamap_fragment:cu,alphamap_pars_fragment:du,alphatest_fragment:uu,alphatest_pars_fragment:hu,aomap_fragment:fu,aomap_pars_fragment:pu,batching_pars_vertex:mu,batching_vertex:Eu,begin_vertex:gu,beginnormal_vertex:Cu,bsdfs:Au,iridescence_fragment:vu,bumpmap_pars_fragment:Bu,clipping_planes_fragment:_u,clipping_planes_pars_fragment:yu,clipping_planes_pars_vertex:Du,clipping_planes_vertex:Fu,color_fragment:Mu,color_pars_fragment:wu,color_pars_vertex:Su,color_vertex:bu,common:Tu,cube_uv_reflection_fragment:Pu,defaultnormal_vertex:Ru,displacementmap_pars_vertex:Lu,displacementmap_vertex:ku,emissivemap_fragment:Iu,emissivemap_pars_fragment:Uu,colorspace_fragment:Nu,colorspace_pars_fragment:Ou,envmap_fragment:zu,envmap_common_pars_fragment:Hu,envmap_pars_fragment:Gu,envmap_pars_vertex:Vu,envmap_physical_pars_fragment:eh,envmap_vertex:Wu,fog_vertex:Xu,fog_pars_vertex:$u,fog_fragment:qu,fog_pars_fragment:Yu,gradientmap_pars_fragment:ju,lightmap_pars_fragment:Ku,lights_lambert_fragment:Zu,lights_lambert_pars_fragment:Ju,lights_pars_begin:Qu,lights_toon_fragment:th,lights_toon_pars_fragment:nh,lights_phong_fragment:ih,lights_phong_pars_fragment:rh,lights_physical_fragment:sh,lights_physical_pars_fragment:oh,lights_fragment_begin:ah,lights_fragment_maps:xh,lights_fragment_end:lh,logdepthbuf_fragment:ch,logdepthbuf_pars_fragment:dh,logdepthbuf_pars_vertex:uh,logdepthbuf_vertex:hh,map_fragment:fh,map_pars_fragment:ph,map_particle_fragment:mh,map_particle_pars_fragment:Eh,metalnessmap_fragment:gh,metalnessmap_pars_fragment:Ch,morphinstance_vertex:Ah,morphcolor_vertex:vh,morphnormal_vertex:Bh,morphtarget_pars_vertex:_h,morphtarget_vertex:yh,normal_fragment_begin:Dh,normal_fragment_maps:Fh,normal_pars_fragment:Mh,normal_pars_vertex:wh,normal_vertex:Sh,normalmap_pars_fragment:bh,clearcoat_normal_fragment_begin:Th,clearcoat_normal_fragment_maps:Ph,clearcoat_pars_fragment:Rh,iridescence_pars_fragment:Lh,opaque_fragment:kh,packing:Ih,premultiplied_alpha_fragment:Uh,project_vertex:Nh,dithering_fragment:Oh,dithering_pars_fragment:zh,roughnessmap_fragment:Hh,roughnessmap_pars_fragment:Gh,shadowmap_pars_fragment:Vh,shadowmap_pars_vertex:Wh,shadowmap_vertex:Xh,shadowmask_pars_fragment:$h,skinbase_vertex:qh,skinning_pars_vertex:Yh,skinning_vertex:jh,skinnormal_vertex:Kh,specularmap_fragment:Zh,specularmap_pars_fragment:Jh,tonemapping_fragment:Qh,tonemapping_pars_fragment:ef,transmission_fragment:tf,transmission_pars_fragment:nf,uv_pars_fragment:rf,uv_pars_vertex:sf,uv_vertex:of,worldpos_vertex:af,background_vert:xf,background_frag:lf,backgroundCube_vert:cf,backgroundCube_frag:df,cube_vert:uf,cube_frag:hf,depth_vert:ff,depth_frag:pf,distanceRGBA_vert:mf,distanceRGBA_frag:Ef,equirect_vert:gf,equirect_frag:Cf,linedashed_vert:Af,linedashed_frag:vf,meshbasic_vert:Bf,meshbasic_frag:_f,meshlambert_vert:yf,meshlambert_frag:Df,meshmatcap_vert:Ff,meshmatcap_frag:Mf,meshnormal_vert:wf,meshnormal_frag:Sf,meshphong_vert:bf,meshphong_frag:Tf,meshphysical_vert:Pf,meshphysical_frag:Rf,meshtoon_vert:Lf,meshtoon_frag:kf,points_vert:If,points_frag:Uf,shadow_vert:Nf,shadow_frag:Of,sprite_vert:zf,sprite_frag:Hf},Re={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},mn={basic:{uniforms:Lt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Lt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new at(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Lt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Lt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Lt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new at(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Lt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Lt([Re.points,Re.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Lt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Lt([Re.common,Re.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Lt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Lt([Re.sprite,Re.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Lt([Re.common,Re.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Lt([Re.lights,Re.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};mn.physical={uniforms:Lt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const ys={r:0,b:0,g:0},pi=new Un,Gf=new Ct;function Vf(i,e,t,n,r,s,o){const a=new at(0);let x=s===!0?0:1,l,c,d=null,u=0,h=null;function m(F){let C=F.isScene===!0?F.background:null;return C&&C.isTexture&&(C=(F.backgroundBlurriness>0?t:e).get(C)),C}function E(F){let C=!1;const g=m(F);g===null?f(a,x):g&&g.isColor&&(f(g,1),C=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(F,C){const g=m(C);g&&(g.isCubeTexture||g.mapping===Ys)?(c===void 0&&(c=new It(new Cr(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:mr(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,y,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),pi.copy(C.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(pi)),c.material.toneMapped=tt.getTransfer(g.colorSpace)!==xt,(d!==g||u!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=g,u=g.version,h=i.toneMapping),c.layers.enableAll(),F.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new It(new ri(2,2),new oi({name:"BackgroundMaterial",uniforms:mr(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=tt.getTransfer(g.colorSpace)!==xt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||u!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=g,u=g.version,h=i.toneMapping),l.layers.enableAll(),F.unshift(l,l.geometry,l.material,0,0,null))}function f(F,C){F.getRGB(ys,xl(i)),n.buffers.color.setClear(ys.r,ys.g,ys.b,C,o)}return{getClearColor:function(){return a},setClearColor:function(F,C=1){a.set(F),x=C,f(a,x)},getClearAlpha:function(){return x},setClearAlpha:function(F){x=F,f(a,x)},render:E,addToRenderList:p}}function Wf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(v,L,I,w,U){let O=!1;const H=d(w,I,L);s!==H&&(s=H,l(s.object)),O=h(v,w,I,U),O&&m(v,w,I,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,g(v,L,I,w),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function x(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function c(v){return i.deleteVertexArray(v)}function d(v,L,I){const w=I.wireframe===!0;let U=n[v.id];U===void 0&&(U={},n[v.id]=U);let O=U[L.id];O===void 0&&(O={},U[L.id]=O);let H=O[w];return H===void 0&&(H=u(x()),O[w]=H),H}function u(v){const L=[],I=[],w=[];for(let U=0;U<t;U++)L[U]=0,I[U]=0,w[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:w,object:v,attributes:{},index:null}}function h(v,L,I,w){const U=s.attributes,O=L.attributes;let H=0;const G=I.getAttributes();for(const V in G)if(G[V].location>=0){const ie=U[V];let q=O[V];if(q===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(q=v.instanceColor)),ie===void 0||ie.attribute!==q||q&&ie.data!==q.data)return!0;H++}return s.attributesNum!==H||s.index!==w}function m(v,L,I,w){const U={},O=L.attributes;let H=0;const G=I.getAttributes();for(const V in G)if(G[V].location>=0){let ie=O[V];ie===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor));const q={};q.attribute=ie,ie&&ie.data&&(q.data=ie.data),U[V]=q,H++}s.attributes=U,s.attributesNum=H,s.index=w}function E(){const v=s.newAttributes;for(let L=0,I=v.length;L<I;L++)v[L]=0}function p(v){f(v,0)}function f(v,L){const I=s.newAttributes,w=s.enabledAttributes,U=s.attributeDivisors;I[v]=1,w[v]===0&&(i.enableVertexAttribArray(v),w[v]=1),U[v]!==L&&(i.vertexAttribDivisor(v,L),U[v]=L)}function F(){const v=s.newAttributes,L=s.enabledAttributes;for(let I=0,w=L.length;I<w;I++)L[I]!==v[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function C(v,L,I,w,U,O,H){H===!0?i.vertexAttribIPointer(v,L,I,U,O):i.vertexAttribPointer(v,L,I,w,U,O)}function g(v,L,I,w){E();const U=w.attributes,O=I.getAttributes(),H=L.defaultAttributeValues;for(const G in O){const V=O[G];if(V.location>=0){let ue=U[G];if(ue===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor)),ue!==void 0){const ie=ue.normalized,q=ue.itemSize,Be=e.get(ue);if(Be===void 0)continue;const we=Be.buffer,N=Be.type,j=Be.bytesPerElement,Ce=N===i.INT||N===i.UNSIGNED_INT||ue.gpuType===Wa;if(ue.isInterleavedBufferAttribute){const de=ue.data,_e=de.stride,be=ue.offset;if(de.isInstancedInterleavedBuffer){for(let W=0;W<V.locationSize;W++)f(V.location+W,de.meshPerAttribute);v.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let W=0;W<V.locationSize;W++)p(V.location+W);i.bindBuffer(i.ARRAY_BUFFER,we);for(let W=0;W<V.locationSize;W++)C(V.location+W,q/V.locationSize,N,ie,_e*j,(be+q/V.locationSize*W)*j,Ce)}else{if(ue.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)f(V.location+de,ue.meshPerAttribute);v.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<V.locationSize;de++)p(V.location+de);i.bindBuffer(i.ARRAY_BUFFER,we);for(let de=0;de<V.locationSize;de++)C(V.location+de,q/V.locationSize,N,ie,q*j,q/V.locationSize*de*j,Ce)}}else if(H!==void 0){const ie=H[G];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(V.location,ie);break;case 3:i.vertexAttrib3fv(V.location,ie);break;case 4:i.vertexAttrib4fv(V.location,ie);break;default:i.vertexAttrib1fv(V.location,ie)}}}}F()}function M(){T();for(const v in n){const L=n[v];for(const I in L){const w=L[I];for(const U in w)c(w[U].object),delete w[U];delete L[I]}delete n[v]}}function y(v){if(n[v.id]===void 0)return;const L=n[v.id];for(const I in L){const w=L[I];for(const U in w)c(w[U].object),delete w[U];delete L[I]}delete n[v.id]}function D(v){for(const L in n){const I=n[L];if(I[v.id]===void 0)continue;const w=I[v.id];for(const U in w)c(w[U].object),delete w[U];delete I[v.id]}}function T(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:D,initAttributes:E,enableAttribute:p,disableUnusedAttributes:F}}function Xf(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let m=0;m<d;m++)h+=c[m];t.update(h,n,1)}function x(l,c,d,u){if(d===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],c[m],u[m]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,c,0,u,0,d);let m=0;for(let E=0;E<d;E++)m+=c[E]*u[E];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=x}function $f(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==dn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const T=D===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==In&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Rn&&!T)}function x(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=x(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),F=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:x,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:E,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:F,maxVaryings:C,maxFragmentUniforms:g,vertexTextures:M,maxSamples:y}}function qf(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new gi,a=new je,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const h=d.length!==0||u||n!==0||r;return r=u,n=d.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,h){const m=d.clippingPlanes,E=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!r||m===null||m.length===0||s&&!p)s?c(null):l();else{const F=s?0:n,C=F*4;let g=f.clippingState||null;x.value=g,g=c(m,u,C,h);for(let M=0;M!==C;++M)g[M]=t[M];f.clippingState=g,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=F}};function l(){x.value!==t&&(x.value=t,x.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,u,h,m){const E=d!==null?d.length:0;let p=null;if(E!==0){if(p=x.value,m!==!0||p===null){const f=h+E*4,F=u.matrixWorldInverse;a.getNormalMatrix(F),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,g=h;C!==E;++C,g+=4)o.copy(d[C]).applyMatrix4(F,a),o.normal.toArray(p,g),p[g+3]=o.constant}x.value=p,x.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,p}}function Yf(i){let e=new WeakMap;function t(o,a){return a===na?o.mapping=ur:a===ia&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===na||a===ia)if(e.has(o)){const x=e.get(o).texture;return t(x,o.mapping)}else{const x=o.image;if(x&&x.height>0){const l=new ru(x.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const x=e.get(a);x!==void 0&&(e.delete(a),x.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class jf extends ll{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,x=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=c*this.view.offsetY,x=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,x,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const er=4,H0=[.125,.215,.35,.446,.526,.582],vi=20,Fo=new jf,G0=new at;let Mo=null,wo=0,So=0,bo=!1;const Ci=(1+Math.sqrt(5))/2,$i=1/Ci,V0=[new re(-Ci,$i,0),new re(Ci,$i,0),new re(-$i,0,Ci),new re($i,0,Ci),new re(0,Ci,-$i),new re(0,Ci,$i),new re(-1,1,-1),new re(1,1,-1),new re(-1,1,1),new re(1,1,1)];class W0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Mo=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mo,wo,So),this._renderer.xr.enabled=bo,e.scissorTest=!1,Ds(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mo=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Zr,format:dn,colorSpace:Er,depthBuffer:!1},r=X0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=X0(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kf(s)),this._blurMaterial=Zf(s,e,t)}return r}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,Fo)}_sceneToCubeUV(e,t,n,r){const a=new Yt(90,1,t,n),x=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(G0),c.toneMapping=ni,c.autoClear=!1;const h=new ei({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new It(new Cr,h);let E=!1;const p=e.background;p?p.isColor&&(h.color.copy(p),e.background=null,E=!0):(h.color.copy(G0),E=!0);for(let f=0;f<6;f++){const F=f%3;F===0?(a.up.set(0,x[f],0),a.lookAt(l[f],0,0)):F===1?(a.up.set(0,0,x[f]),a.lookAt(0,l[f],0)):(a.up.set(0,x[f],0),a.lookAt(0,0,l[f]));const C=this._cubeSize;Ds(r,F*C,f>2?C:0,C,C),c.setRenderTarget(r),E&&c.render(m,a),c.render(e,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ur||e.mapping===hr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$0());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const x=this._cubeSize;Ds(t,0,0,3*x,2*x),n.setRenderTarget(t),n.render(o,Fo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=V0[(r-s-1)%V0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const x=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new It(this._lodPlanes[r],l),u=l.uniforms,h=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*vi-1),E=s/m,p=isFinite(s)?1+Math.floor(c*E):vi;p>vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vi}`);const f=[];let F=0;for(let D=0;D<vi;++D){const T=D/E,_=Math.exp(-T*T/2);f.push(_),D===0?F+=_:D<p&&(F+=2*_)}for(let D=0;D<f.length;D++)f[D]=f[D]/F;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:C}=this;u.dTheta.value=m,u.mipInt.value=C-n;const g=this._sizeLods[r],M=3*g*(r>C-er?r-C+er:0),y=4*(this._cubeSize-g);Ds(t,M,y,3*g,2*g),x.setRenderTarget(t),x.render(d,Fo)}}function Kf(i){const e=[],t=[],n=[];let r=i;const s=i-er+1+H0.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let x=1/a;o>i-er?x=H0[o-i+er-1]:o===0&&(x=0),n.push(x);const l=1/(a-2),c=-l,d=1+l,u=[c,c,d,c,d,d,c,c,d,d,c,d],h=6,m=6,E=3,p=2,f=1,F=new Float32Array(E*m*h),C=new Float32Array(p*m*h),g=new Float32Array(f*m*h);for(let y=0;y<h;y++){const D=y%3*2/3-1,T=y>2?0:-1,_=[D,T,0,D+2/3,T,0,D+2/3,T+1,0,D,T,0,D+2/3,T+1,0,D,T+1,0];F.set(_,E*m*y),C.set(u,p*m*y);const v=[y,y,y,y,y,y];g.set(v,f*m*y)}const M=new Nn;M.setAttribute("position",new hn(F,E)),M.setAttribute("uv",new hn(C,p)),M.setAttribute("faceIndex",new hn(g,f)),e.push(M),r>er&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function X0(i,e,t){const n=new wi(i,e,t);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ds(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Zf(i,e,t){const n=new Float32Array(vi),r=new re(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function $0(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function q0(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ja(){return`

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
	`}function Jf(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const x=a.mapping,l=x===na||x===ia,c=x===ur||x===hr;if(l||c){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new W0(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return l&&h&&h.height>0||c&&h&&r(h)?(t===null&&(t=new W0(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let x=0;const l=6;for(let c=0;c<l;c++)a[c]!==void 0&&x++;return x===l}function s(a){const x=a.target;x.removeEventListener("dispose",s);const l=e.get(x);l!==void 0&&(e.delete(x),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ep(i,e,t,n){const r={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const E=u.morphAttributes[m];for(let p=0,f=E.length;p<f;p++)e.remove(E[p])}u.removeEventListener("dispose",o),delete r[u.id];const h=s.get(u);h&&(e.remove(h),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function x(d){const u=d.attributes;for(const m in u)e.update(u[m],i.ARRAY_BUFFER);const h=d.morphAttributes;for(const m in h){const E=h[m];for(let p=0,f=E.length;p<f;p++)e.update(E[p],i.ARRAY_BUFFER)}}function l(d){const u=[],h=d.index,m=d.attributes.position;let E=0;if(h!==null){const F=h.array;E=h.version;for(let C=0,g=F.length;C<g;C+=3){const M=F[C+0],y=F[C+1],D=F[C+2];u.push(M,y,y,D,D,M)}}else if(m!==void 0){const F=m.array;E=m.version;for(let C=0,g=F.length/3-1;C<g;C+=3){const M=C+0,y=C+1,D=C+2;u.push(M,y,y,D,D,M)}}else return;const p=new(tl(u)?al:ol)(u,1);p.version=E;const f=s.get(d);f&&e.remove(f),s.set(d,p)}function c(d){const u=s.get(d);if(u){const h=d.index;h!==null&&u.version<h.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:x,getWireframeAttribute:c}}function tp(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function x(u,h){i.drawElements(n,h,s,u*o),t.update(h,n,1)}function l(u,h,m){m!==0&&(i.drawElementsInstanced(n,h,s,u*o,m),t.update(h,n,m))}function c(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,m);let p=0;for(let f=0;f<m;f++)p+=h[f];t.update(p,n,1)}function d(u,h,m,E){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)l(u[f]/o,h[f],E[f]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,s,u,0,E,0,m);let f=0;for(let F=0;F<m;F++)f+=h[F]*E[F];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=x,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function np(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ip(i,e,t){const n=new WeakMap,r=new At;function s(o,a,x){const l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var h=v;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],F=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let g=0;m===!0&&(g=1),E===!0&&(g=2),p===!0&&(g=3);let M=a.attributes.position.count*g,y=1;M>e.maxTextureSize&&(y=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const D=new Float32Array(M*y*4*d),T=new il(D,M,y,d);T.type=Rn,T.needsUpdate=!0;const _=g*4;for(let L=0;L<d;L++){const I=f[L],w=F[L],U=C[L],O=M*y*4*L;for(let H=0;H<I.count;H++){const G=H*_;m===!0&&(r.fromBufferAttribute(I,H),D[O+G+0]=r.x,D[O+G+1]=r.y,D[O+G+2]=r.z,D[O+G+3]=0),E===!0&&(r.fromBufferAttribute(w,H),D[O+G+4]=r.x,D[O+G+5]=r.y,D[O+G+6]=r.z,D[O+G+7]=0),p===!0&&(r.fromBufferAttribute(U,H),D[O+G+8]=r.x,D[O+G+9]=r.y,D[O+G+10]=r.z,D[O+G+11]=U.itemSize===4?r.w:1)}}u={count:d,texture:T,size:new Qe(M,y)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)x.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];const E=a.morphTargetsRelative?1:1-m;x.getUniforms().setValue(i,"morphTargetBaseInfluence",E),x.getUniforms().setValue(i,"morphTargetInfluences",l)}x.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),x.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function rp(i,e,t,n){let r=new WeakMap;function s(x){const l=n.render.frame,c=x.geometry,d=e.get(x,c);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),x.isInstancedMesh&&(x.hasEventListener("dispose",a)===!1&&x.addEventListener("dispose",a),r.get(x)!==l&&(t.update(x.instanceMatrix,i.ARRAY_BUFFER),x.instanceColor!==null&&t.update(x.instanceColor,i.ARRAY_BUFFER),r.set(x,l))),x.isSkinnedMesh){const u=x.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return d}function o(){r=new WeakMap}function a(x){const l=x.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}class hl extends Pt{constructor(e,t,n,r,s,o,a,x,l,c=ir){if(c!==ir&&c!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ir&&(n=Mi),n===void 0&&c===pr&&(n=fr),super(null,r,s,o,a,x,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:un,this.minFilter=x!==void 0?x:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const fl=new Pt,Y0=new hl(1,1),pl=new il,ml=new Gd,El=new cl,j0=[],K0=[],Z0=new Float32Array(16),J0=new Float32Array(9),Q0=new Float32Array(4);function Ar(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=j0[r];if(s===void 0&&(s=new Float32Array(r),j0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ks(i,e){let t=K0[e];t===void 0&&(t=new Int32Array(e),K0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function ap(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function xp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function lp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(yt(t,n))return;Q0.set(n),i.uniformMatrix2fv(this.addr,!1,Q0),Dt(t,n)}}function cp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(yt(t,n))return;J0.set(n),i.uniformMatrix3fv(this.addr,!1,J0),Dt(t,n)}}function dp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(yt(t,n))return;Z0.set(n),i.uniformMatrix4fv(this.addr,!1,Z0),Dt(t,n)}}function up(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function mp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Cp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Ap(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Y0.compareFunction=el,s=Y0):s=fl,t.setTexture2D(e||s,r)}function vp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ml,r)}function Bp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||El,r)}function _p(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||pl,r)}function yp(i){switch(i){case 5126:return sp;case 35664:return op;case 35665:return ap;case 35666:return xp;case 35674:return lp;case 35675:return cp;case 35676:return dp;case 5124:case 35670:return up;case 35667:case 35671:return hp;case 35668:case 35672:return fp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return Ep;case 36295:return gp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return _p}}function Dp(i,e){i.uniform1fv(this.addr,e)}function Fp(i,e){const t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Mp(i,e){const t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function wp(i,e){const t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Sp(i,e){const t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bp(i,e){const t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tp(i,e){const t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Pp(i,e){i.uniform1iv(this.addr,e)}function Rp(i,e){i.uniform2iv(this.addr,e)}function Lp(i,e){i.uniform3iv(this.addr,e)}function kp(i,e){i.uniform4iv(this.addr,e)}function Ip(i,e){i.uniform1uiv(this.addr,e)}function Up(i,e){i.uniform2uiv(this.addr,e)}function Np(i,e){i.uniform3uiv(this.addr,e)}function Op(i,e){i.uniform4uiv(this.addr,e)}function zp(i,e,t){const n=this.cache,r=e.length,s=Ks(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||fl,s[o])}function Hp(i,e,t){const n=this.cache,r=e.length,s=Ks(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ml,s[o])}function Gp(i,e,t){const n=this.cache,r=e.length,s=Ks(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||El,s[o])}function Vp(i,e,t){const n=this.cache,r=e.length,s=Ks(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||pl,s[o])}function Wp(i){switch(i){case 5126:return Dp;case 35664:return Fp;case 35665:return Mp;case 35666:return wp;case 35674:return Sp;case 35675:return bp;case 35676:return Tp;case 5124:case 35670:return Pp;case 35667:case 35671:return Rp;case 35668:case 35672:return Lp;case 35669:case 35673:return kp;case 5125:return Ip;case 36294:return Up;case 36295:return Np;case 36296:return Op;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return Hp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Vp}}class Xp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yp(t.type)}}class $p{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wp(t.type)}}class qp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function ex(i,e){i.seq.push(e),i.map[e.id]=e}function Yp(i,e,t){const n=i.name,r=n.length;for(To.lastIndex=0;;){const s=To.exec(n),o=To.lastIndex;let a=s[1];const x=s[2]==="]",l=s[3];if(x&&(a=a|0),l===void 0||l==="["&&o+2===r){ex(t,l===void 0?new Xp(a,i,e):new $p(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new qp(a),ex(t,d)),t=d}}}class Us{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Yp(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],x=n[a.id];x.needsUpdate!==!1&&a.setValue(e,x.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function tx(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const jp=37297;let Kp=0;function Zp(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const nx=new je;function Jp(i){tt._getMatrix(nx,tt.workingColorSpace,i);const e=`mat3( ${nx.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ix(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Zp(i.getShaderSource(e),o)}else return r}function Qp(i,e){const t=Jp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function em(i,e){let t;switch(e){case fd:t="Linear";break;case pd:t="Reinhard";break;case md:t="Cineon";break;case Ed:t="ACESFilmic";break;case Cd:t="AgX";break;case Ad:t="Neutral";break;case gd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fs=new re;function tm(){tt.getLuminanceCoefficients(Fs);const i=Fs.x.toFixed(4),e=Fs.y.toFixed(4),t=Fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function im(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Nr(i){return i!==""}function rx(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(i){return i.replace(sm,am)}const om=new Map;function am(i,e){let t=Ke[e];if(t===void 0){const n=om.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ra(t)}const xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(i){return i.replace(xm,lm)}function lm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ax(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function cm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hx?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function dm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ur:case hr:e="ENVMAP_TYPE_CUBE";break;case Ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function um(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hr:e="ENVMAP_MODE_REFRACTION";break}return e}function hm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gx:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case hd:e="ENVMAP_BLENDING_ADD";break}return e}function fm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function pm(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const x=cm(t),l=dm(t),c=um(t),d=hm(t),u=fm(t),h=nm(t),m=im(s),E=r.createProgram();let p,f,F=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nr).join(`
`),f.length>0&&(f+=`
`)):(p=[ax(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),f=[ax(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ni?em("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Qp("linearToOutputTexel",t.outputColorSpace),tm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Ra(o),o=rx(o,t),o=sx(o,t),a=Ra(a),a=rx(a,t),a=sx(a,t),o=ox(o),a=ox(a),t.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===A0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===A0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const C=F+p+o,g=F+f+a,M=tx(r,r.VERTEX_SHADER,C),y=tx(r,r.FRAGMENT_SHADER,g);r.attachShader(E,M),r.attachShader(E,y),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function D(L){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(E).trim(),w=r.getShaderInfoLog(M).trim(),U=r.getShaderInfoLog(y).trim();let O=!0,H=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,E,M,y);else{const G=ix(r,M,"vertex"),V=ix(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+G+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(w===""||U==="")&&(H=!1);H&&(L.diagnostics={runnable:O,programLog:I,vertexShader:{log:w,prefix:p},fragmentShader:{log:U,prefix:f}})}r.deleteShader(M),r.deleteShader(y),T=new Us(r,E),_=rm(r,E)}let T;this.getUniforms=function(){return T===void 0&&D(this),T};let _;this.getAttributes=function(){return _===void 0&&D(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(E,jp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kp++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=M,this.fragmentShader=y,this}let mm=0;class Em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gm(e),t.set(e,n)),n}}class gm{constructor(e){this.id=mm++,this.code=e,this.usedTimes=0}}function Cm(i,e,t,n,r,s,o){const a=new Za,x=new Em,l=new Set,c=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures;let h=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,v,L,I,w){const U=I.fog,O=w.geometry,H=_.isMeshStandardMaterial?I.environment:null,G=(_.isMeshStandardMaterial?t:e).get(_.envMap||H),V=G&&G.mapping===Ys?G.image.height:null,ue=m[_.type];_.precision!==null&&(h=r.getMaxPrecision(_.precision),h!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const ie=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,q=ie!==void 0?ie.length:0;let Be=0;O.morphAttributes.position!==void 0&&(Be=1),O.morphAttributes.normal!==void 0&&(Be=2),O.morphAttributes.color!==void 0&&(Be=3);let we,N,j,Ce;if(ue){const Xe=mn[ue];we=Xe.vertexShader,N=Xe.fragmentShader}else we=_.vertexShader,N=_.fragmentShader,x.update(_),j=x.getVertexShaderID(_),Ce=x.getFragmentShaderID(_);const de=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),be=w.isInstancedMesh===!0,W=w.isBatchedMesh===!0,X=!!_.map,fe=!!_.matcap,Ee=!!G,P=!!_.aoMap,Ae=!!_.lightMap,K=!!_.bumpMap,k=!!_.normalMap,Y=!!_.displacementMap,he=!!_.emissiveMap,te=!!_.metalnessMap,S=!!_.roughnessMap,A=_.anisotropy>0,z=_.clearcoat>0,J=_.dispersion>0,se=_.iridescence>0,ne=_.sheen>0,Te=_.transmission>0,ye=A&&!!_.anisotropyMap,Fe=z&&!!_.clearcoatMap,Ue=z&&!!_.clearcoatNormalMap,ve=z&&!!_.clearcoatRoughnessMap,oe=se&&!!_.iridescenceMap,le=se&&!!_.iridescenceThicknessMap,Le=ne&&!!_.sheenColorMap,me=ne&&!!_.sheenRoughnessMap,Me=!!_.specularMap,De=!!_.specularColorMap,Ge=!!_.specularIntensityMap,B=Te&&!!_.transmissionMap,Z=Te&&!!_.thicknessMap,b=!!_.gradientMap,$=!!_.alphaMap,ce=_.alphaTest>0,pe=!!_.alphaHash,Pe=!!_.extensions;let $e=ni;_.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&($e=i.toneMapping);const Je={shaderID:ue,shaderType:_.type,shaderName:_.name,vertexShader:we,fragmentShader:N,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:W,batchingColor:W&&w._colorsTexture!==null,instancing:be,instancingColor:be&&w.instanceColor!==null,instancingMorph:be&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Er,alphaToCoverage:!!_.alphaToCoverage,map:X,matcap:fe,envMap:Ee,envMapMode:Ee&&G.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:Ae,bumpMap:K,normalMap:k,displacementMap:u&&Y,emissiveMap:he,normalMapObjectSpace:k&&_.normalMapType===Dd,normalMapTangentSpace:k&&_.normalMapType===yd,metalnessMap:te,roughnessMap:S,anisotropy:A,anisotropyMap:ye,clearcoat:z,clearcoatMap:Fe,clearcoatNormalMap:Ue,clearcoatRoughnessMap:ve,dispersion:J,iridescence:se,iridescenceMap:oe,iridescenceThicknessMap:le,sheen:ne,sheenColorMap:Le,sheenRoughnessMap:me,specularMap:Me,specularColorMap:De,specularIntensityMap:Ge,transmission:Te,transmissionMap:B,thicknessMap:Z,gradientMap:b,opaque:_.transparent===!1&&_.blending===nr&&_.alphaToCoverage===!1,alphaMap:$,alphaTest:ce,alphaHash:pe,combine:_.combine,mapUv:X&&E(_.map.channel),aoMapUv:P&&E(_.aoMap.channel),lightMapUv:Ae&&E(_.lightMap.channel),bumpMapUv:K&&E(_.bumpMap.channel),normalMapUv:k&&E(_.normalMap.channel),displacementMapUv:Y&&E(_.displacementMap.channel),emissiveMapUv:he&&E(_.emissiveMap.channel),metalnessMapUv:te&&E(_.metalnessMap.channel),roughnessMapUv:S&&E(_.roughnessMap.channel),anisotropyMapUv:ye&&E(_.anisotropyMap.channel),clearcoatMapUv:Fe&&E(_.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&E(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&E(_.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&E(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&E(_.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&E(_.sheenColorMap.channel),sheenRoughnessMapUv:me&&E(_.sheenRoughnessMap.channel),specularMapUv:Me&&E(_.specularMap.channel),specularColorMapUv:De&&E(_.specularColorMap.channel),specularIntensityMapUv:Ge&&E(_.specularIntensityMap.channel),transmissionMapUv:B&&E(_.transmissionMap.channel),thicknessMapUv:Z&&E(_.thicknessMap.channel),alphaMapUv:$&&E(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(k||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!O.attributes.uv&&(X||$),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:_e,skinning:w.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Be,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:X&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function f(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)v.push(L),v.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(F(v,_),C(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function F(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function C(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function g(_){const v=m[_.type];let L;if(v){const I=mn[v];L=eu.clone(I.uniforms)}else L=_.uniforms;return L}function M(_,v){let L;for(let I=0,w=c.length;I<w;I++){const U=c[I];if(U.cacheKey===v){L=U,++L.usedTimes;break}}return L===void 0&&(L=new pm(i,v,_,s),c.push(L)),L}function y(_){if(--_.usedTimes===0){const v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),_.destroy()}}function D(_){x.remove(_)}function T(){x.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:g,acquireProgram:M,releaseProgram:y,releaseShaderCache:D,programs:c,dispose:T}}function Am(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,x){i.get(o)[a]=x}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function vm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lx(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,u,h,m,E,p){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:h,groupOrder:m,renderOrder:d.renderOrder,z:E,group:p},i[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=h,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=E,f.group=p),e++,f}function a(d,u,h,m,E,p){const f=o(d,u,h,m,E,p);h.transmission>0?n.push(f):h.transparent===!0?r.push(f):t.push(f)}function x(d,u,h,m,E,p){const f=o(d,u,h,m,E,p);h.transmission>0?n.unshift(f):h.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,u){t.length>1&&t.sort(d||vm),n.length>1&&n.sort(u||xx),r.length>1&&r.sort(u||xx)}function c(){for(let d=e,u=i.length;d<u;d++){const h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:x,finish:c,sort:l}}function Bm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new lx,i.set(n,[o])):r>=s.length?(o=new lx,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _m(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new re,color:new at};break;case"SpotLight":t={position:new re,direction:new re,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new re,halfWidth:new re,halfHeight:new re};break}return i[e.id]=t,t}}}function ym(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Dm=0;function Fm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mm(i){const e=new _m,t=ym(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new re);const r=new re,s=new Ct,o=new Ct;function a(l){let c=0,d=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let h=0,m=0,E=0,p=0,f=0,F=0,C=0,g=0,M=0,y=0,D=0;l.sort(Fm);for(let _=0,v=l.length;_<v;_++){const L=l[_],I=L.color,w=L.intensity,U=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=I.r*w,d+=I.g*w,u+=I.b*w;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],w);D++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,V=t.get(L);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[h]=V,n.directionalShadowMap[h]=O,n.directionalShadowMatrix[h]=L.shadow.matrix,F++}n.directional[h]=H,h++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(I).multiplyScalar(w),H.distance=U,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[E]=H;const G=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,G.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[E]=G.matrix,L.castShadow){const V=t.get(L);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[E]=V,n.spotShadowMap[E]=O,g++}E++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(I).multiplyScalar(w),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=H,p++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const G=L.shadow,V=t.get(L);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=L.shadow.matrix,C++}n.point[m]=H,m++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(w),H.groundColor.copy(L.groundColor).multiplyScalar(w),n.hemi[f]=H,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==h||T.pointLength!==m||T.spotLength!==E||T.rectAreaLength!==p||T.hemiLength!==f||T.numDirectionalShadows!==F||T.numPointShadows!==C||T.numSpotShadows!==g||T.numSpotMaps!==M||T.numLightProbes!==D)&&(n.directional.length=h,n.spot.length=E,n.rectArea.length=p,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=F,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=g+M-y,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=D,T.directionalLength=h,T.pointLength=m,T.spotLength=E,T.rectAreaLength=p,T.hemiLength=f,T.numDirectionalShadows=F,T.numPointShadows=C,T.numSpotShadows=g,T.numSpotMaps=M,T.numLightProbes=D,n.version=Dm++)}function x(l,c){let d=0,u=0,h=0,m=0,E=0;const p=c.matrixWorldInverse;for(let f=0,F=l.length;f<F;f++){const C=l[f];if(C.isDirectionalLight){const g=n.directional[d];g.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),d++}else if(C.isSpotLight){const g=n.spot[h];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),h++}else if(C.isRectAreaLight){const g=n.rectArea[m];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(p),o.identity(),s.copy(C.matrixWorld),s.premultiply(p),o.extractRotation(s),g.halfWidth.set(C.width*.5,0,0),g.halfHeight.set(0,C.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(C.isPointLight){const g=n.point[u];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(p),u++}else if(C.isHemisphereLight){const g=n.hemi[E];g.direction.setFromMatrixPosition(C.matrixWorld),g.direction.transformDirection(p),E++}}}return{setup:a,setupView:x,state:n}}function cx(i){const e=new Mm(i),t=[],n=[];function r(c){l.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function x(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:x,pushLight:s,pushShadow:o}}function wm(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new cx(i),e.set(r,[a])):s>=o.length?(a=new cx(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Sm extends es{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bm extends es{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pm=`uniform sampler2D shadow_pass;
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
}`;function Rm(i,e,t){let n=new dl;const r=new Qe,s=new Qe,o=new At,a=new Sm({depthPacking:_d}),x=new bm,l={},c=t.maxTextureSize,d={[si]:Gt,[Gt]:si,[Pn]:Pn},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Tm,fragmentShader:Pm}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const m=new Nn;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new It(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hx;let f=this.type;this.render=function(y,D,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const _=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ti),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const w=f!==Tn&&this.type===Tn,U=f===Tn&&this.type!==Tn;for(let O=0,H=y.length;O<H;O++){const G=y[O],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ue=V.getFrameExtents();if(r.multiply(ue),s.copy(V.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/ue.x),r.x=s.x*ue.x,V.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/ue.y),r.y=s.y*ue.y,V.mapSize.y=s.y)),V.map===null||w===!0||U===!0){const q=this.type!==Tn?{minFilter:un,magFilter:un}:{};V.map!==null&&V.map.dispose(),V.map=new wi(r.x,r.y,q),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ie=V.getViewportCount();for(let q=0;q<ie;q++){const Be=V.getViewport(q);o.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),I.viewport(o),V.updateMatrices(G,q),n=V.getFrustum(),g(D,T,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===Tn&&F(V,T),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(_,v,L)};function F(y,D){const T=e.update(E);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new wi(r.x,r.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(D,null,T,u,E,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(D,null,T,h,E,null)}function C(y,D,T,_){let v=null;const L=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)v=L;else if(v=T.isPointLight===!0?x:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const I=v.uuid,w=D.uuid;let U=l[I];U===void 0&&(U={},l[I]=U);let O=U[w];O===void 0&&(O=v.clone(),U[w]=O,D.addEventListener("dispose",M)),v=O}if(v.visible=D.visible,v.wireframe=D.wireframe,_===Tn?v.side=D.shadowSide!==null?D.shadowSide:D.side:v.side=D.shadowSide!==null?D.shadowSide:d[D.side],v.alphaMap=D.alphaMap,v.alphaTest=D.alphaTest,v.map=D.map,v.clipShadows=D.clipShadows,v.clippingPlanes=D.clippingPlanes,v.clipIntersection=D.clipIntersection,v.displacementMap=D.displacementMap,v.displacementScale=D.displacementScale,v.displacementBias=D.displacementBias,v.wireframeLinewidth=D.wireframeLinewidth,v.linewidth=D.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=i.properties.get(v);I.light=T}return v}function g(y,D,T,_,v){if(y.visible===!1)return;if(y.layers.test(D.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===Tn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);const w=e.update(y),U=y.material;if(Array.isArray(U)){const O=w.groups;for(let H=0,G=O.length;H<G;H++){const V=O[H],ue=U[V.materialIndex];if(ue&&ue.visible){const ie=C(y,ue,_,v);y.onBeforeShadow(i,y,D,T,w,ie,V),i.renderBufferDirect(T,null,w,ie,y,V),y.onAfterShadow(i,y,D,T,w,ie,V)}}}else if(U.visible){const O=C(y,U,_,v);y.onBeforeShadow(i,y,D,T,w,O,null),i.renderBufferDirect(T,null,w,O,y,null),y.onAfterShadow(i,y,D,T,w,O,null)}}const I=y.children;for(let w=0,U=I.length;w<U;w++)g(I[w],D,T,_,v)}function M(y){y.target.removeEventListener("dispose",M);for(const T in l){const _=l[T],v=y.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}const Lm={[jo]:Ko,[Zo]:ea,[Jo]:ta,[dr]:Qo,[Ko]:jo,[ea]:Zo,[ta]:Jo,[Qo]:dr};function km(i,e){function t(){let B=!1;const Z=new At;let b=null;const $=new At(0,0,0,0);return{setMask:function(ce){b!==ce&&!B&&(i.colorMask(ce,ce,ce,ce),b=ce)},setLocked:function(ce){B=ce},setClear:function(ce,pe,Pe,$e,Je){Je===!0&&(ce*=$e,pe*=$e,Pe*=$e),Z.set(ce,pe,Pe,$e),$.equals(Z)===!1&&(i.clearColor(ce,pe,Pe,$e),$.copy(Z))},reset:function(){B=!1,b=null,$.set(-1,0,0,0)}}}function n(){let B=!1,Z=!1,b=null,$=null,ce=null;return{setReversed:function(pe){if(Z!==pe){const Pe=e.get("EXT_clip_control");Z?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);const $e=ce;ce=null,this.setClear($e)}Z=pe},getReversed:function(){return Z},setTest:function(pe){pe?de(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(pe){b!==pe&&!B&&(i.depthMask(pe),b=pe)},setFunc:function(pe){if(Z&&(pe=Lm[pe]),$!==pe){switch(pe){case jo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=pe}},setLocked:function(pe){B=pe},setClear:function(pe){ce!==pe&&(Z&&(pe=1-pe),i.clearDepth(pe),ce=pe)},reset:function(){B=!1,b=null,$=null,ce=null,Z=!1}}}function r(){let B=!1,Z=null,b=null,$=null,ce=null,pe=null,Pe=null,$e=null,Je=null;return{setTest:function(Xe){B||(Xe?de(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Xe){Z!==Xe&&!B&&(i.stencilMask(Xe),Z=Xe)},setFunc:function(Xe,Ut,Zt){(b!==Xe||$!==Ut||ce!==Zt)&&(i.stencilFunc(Xe,Ut,Zt),b=Xe,$=Ut,ce=Zt)},setOp:function(Xe,Ut,Zt){(pe!==Xe||Pe!==Ut||$e!==Zt)&&(i.stencilOp(Xe,Ut,Zt),pe=Xe,Pe=Ut,$e=Zt)},setLocked:function(Xe){B=Xe},setClear:function(Xe){Je!==Xe&&(i.clearStencil(Xe),Je=Xe)},reset:function(){B=!1,Z=null,b=null,$=null,ce=null,pe=null,Pe=null,$e=null,Je=null}}}const s=new t,o=new n,a=new r,x=new WeakMap,l=new WeakMap;let c={},d={},u=new WeakMap,h=[],m=null,E=!1,p=null,f=null,F=null,C=null,g=null,M=null,y=null,D=new at(0,0,0),T=0,_=!1,v=null,L=null,I=null,w=null,U=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,G=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=G>=2);let ue=null,ie={};const q=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),we=new At().fromArray(q),N=new At().fromArray(Be);function j(B,Z,b,$){const ce=new Uint8Array(4),pe=i.createTexture();i.bindTexture(B,pe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<b;Pe++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Z+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return pe}const Ce={};Ce[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(dr),K(!1),k(p0),de(i.CULL_FACE),P(ti);function de(B){c[B]!==!0&&(i.enable(B),c[B]=!0)}function _e(B){c[B]!==!1&&(i.disable(B),c[B]=!1)}function be(B,Z){return d[B]!==Z?(i.bindFramebuffer(B,Z),d[B]=Z,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Z),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function W(B,Z){let b=h,$=!1;if(B){b=u.get(Z),b===void 0&&(b=[],u.set(Z,b));const ce=B.textures;if(b.length!==ce.length||b[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Pe=ce.length;pe<Pe;pe++)b[pe]=i.COLOR_ATTACHMENT0+pe;b.length=ce.length,$=!0}}else b[0]!==i.BACK&&(b[0]=i.BACK,$=!0);$&&i.drawBuffers(b)}function X(B){return m!==B?(i.useProgram(B),m=B,!0):!1}const fe={[Ai]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};fe[Zc]=i.MIN,fe[Jc]=i.MAX;const Ee={[Qc]:i.ZERO,[ed]:i.ONE,[td]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,Z,b,$,ce,pe,Pe,$e,Je,Xe){if(B===ti){E===!0&&(_e(i.BLEND),E=!1);return}if(E===!1&&(de(i.BLEND),E=!0),B!==Yc){if(B!==p||Xe!==_){if((f!==Ai||g!==Ai)&&(i.blendEquation(i.FUNC_ADD),f=Ai,g=Ai),Xe)switch(B){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case m0:i.blendFunc(i.ONE,i.ONE);break;case E0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case g0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case m0:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case E0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case g0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}F=null,C=null,M=null,y=null,D.set(0,0,0),T=0,p=B,_=Xe}return}ce=ce||Z,pe=pe||b,Pe=Pe||$,(Z!==f||ce!==g)&&(i.blendEquationSeparate(fe[Z],fe[ce]),f=Z,g=ce),(b!==F||$!==C||pe!==M||Pe!==y)&&(i.blendFuncSeparate(Ee[b],Ee[$],Ee[pe],Ee[Pe]),F=b,C=$,M=pe,y=Pe),($e.equals(D)===!1||Je!==T)&&(i.blendColor($e.r,$e.g,$e.b,Je),D.copy($e),T=Je),p=B,_=!1}function Ae(B,Z){B.side===Pn?_e(i.CULL_FACE):de(i.CULL_FACE);let b=B.side===Gt;Z&&(b=!b),K(b),B.blending===nr&&B.transparent===!1?P(ti):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const $=B.stencilWrite;a.setTest($),$&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),he(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(B){v!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),v=B)}function k(B){B!==Xc?(de(i.CULL_FACE),B!==L&&(B===p0?i.cullFace(i.BACK):B===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),L=B}function Y(B){B!==I&&(H&&i.lineWidth(B),I=B)}function he(B,Z,b){B?(de(i.POLYGON_OFFSET_FILL),(w!==Z||U!==b)&&(i.polygonOffset(Z,b),w=Z,U=b)):_e(i.POLYGON_OFFSET_FILL)}function te(B){B?de(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function S(B){B===void 0&&(B=i.TEXTURE0+O-1),ue!==B&&(i.activeTexture(B),ue=B)}function A(B,Z,b){b===void 0&&(ue===null?b=i.TEXTURE0+O-1:b=ue);let $=ie[b];$===void 0&&($={type:void 0,texture:void 0},ie[b]=$),($.type!==B||$.texture!==Z)&&(ue!==b&&(i.activeTexture(b),ue=b),i.bindTexture(B,Z||Ce[B]),$.type=B,$.texture=Z)}function z(){const B=ie[ue];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(B){we.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),we.copy(B))}function me(B){N.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),N.copy(B))}function Me(B,Z){let b=l.get(Z);b===void 0&&(b=new WeakMap,l.set(Z,b));let $=b.get(B);$===void 0&&($=i.getUniformBlockIndex(Z,B.name),b.set(B,$))}function De(B,Z){const $=l.get(Z).get(B);x.get(Z)!==$&&(i.uniformBlockBinding(Z,$,B.__bindingPointIndex),x.set(Z,$))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ue=null,ie={},d={},u=new WeakMap,h=[],m=null,E=!1,p=null,f=null,F=null,C=null,g=null,M=null,y=null,D=new at(0,0,0),T=0,_=!1,v=null,L=null,I=null,w=null,U=null,we.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:de,disable:_e,bindFramebuffer:be,drawBuffers:W,useProgram:X,setBlending:P,setMaterial:Ae,setFlipSided:K,setCullFace:k,setLineWidth:Y,setPolygonOffset:he,setScissorTest:te,activeTexture:S,bindTexture:A,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:se,texImage2D:oe,texImage3D:le,updateUBOMapping:Me,uniformBlockBinding:De,texStorage2D:Ue,texStorage3D:ve,texSubImage2D:ne,texSubImage3D:Te,compressedTexSubImage2D:ye,compressedTexSubImage3D:Fe,scissor:Le,viewport:me,reset:Ge}}function dx(i,e,t,n){const r=Im(n);switch(t){case qx:return i*e;case jx:return i*e;case Kx:return i*e*2;case Zx:return i*e/r.components*r.byteLength;case qa:return i*e/r.components*r.byteLength;case Jx:return i*e*2/r.components*r.byteLength;case Ya:return i*e*2/r.components*r.byteLength;case Yx:return i*e*3/r.components*r.byteLength;case dn:return i*e*4/r.components*r.byteLength;case ja:return i*e*4/r.components*r.byteLength;case Ps:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ls:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oa:case xa:return Math.max(i,16)*Math.max(e,8)/4;case sa:case aa:return Math.max(i,8)*Math.max(e,8)/2;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Is:case Fa:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qx:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Im(i){switch(i){case In:case Wx:return{byteLength:1,components:1};case $r:case Xx:case Zr:return{byteLength:2,components:1};case Xa:case $a:return{byteLength:2,components:4};case Mi:case Wa:case Rn:return{byteLength:4,components:1};case $x:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Um(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,c=new WeakMap;let d;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,A){return h?new OffscreenCanvas(S,A):qr("canvas")}function E(S,A,z){let J=1;const se=te(S);if((se.width>z||se.height>z)&&(J=z/Math.max(se.width,se.height)),J<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const ne=Math.floor(J*se.width),Te=Math.floor(J*se.height);d===void 0&&(d=m(ne,Te));const ye=A?m(ne,Te):d;return ye.width=ne,ye.height=Te,ye.getContext("2d").drawImage(S,0,0,ne,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ne+"x"+Te+")."),ye}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),S;return S}function p(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function F(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(S,A,z,J,se=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ne=A;if(A===i.RED&&(z===i.FLOAT&&(ne=i.R32F),z===i.HALF_FLOAT&&(ne=i.R16F),z===i.UNSIGNED_BYTE&&(ne=i.R8)),A===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ne=i.R8UI),z===i.UNSIGNED_SHORT&&(ne=i.R16UI),z===i.UNSIGNED_INT&&(ne=i.R32UI),z===i.BYTE&&(ne=i.R8I),z===i.SHORT&&(ne=i.R16I),z===i.INT&&(ne=i.R32I)),A===i.RG&&(z===i.FLOAT&&(ne=i.RG32F),z===i.HALF_FLOAT&&(ne=i.RG16F),z===i.UNSIGNED_BYTE&&(ne=i.RG8)),A===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ne=i.RG8UI),z===i.UNSIGNED_SHORT&&(ne=i.RG16UI),z===i.UNSIGNED_INT&&(ne=i.RG32UI),z===i.BYTE&&(ne=i.RG8I),z===i.SHORT&&(ne=i.RG16I),z===i.INT&&(ne=i.RG32I)),A===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),z===i.UNSIGNED_INT&&(ne=i.RGB32UI),z===i.BYTE&&(ne=i.RGB8I),z===i.SHORT&&(ne=i.RGB16I),z===i.INT&&(ne=i.RGB32I)),A===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),z===i.UNSIGNED_INT&&(ne=i.RGBA32UI),z===i.BYTE&&(ne=i.RGBA8I),z===i.SHORT&&(ne=i.RGBA16I),z===i.INT&&(ne=i.RGBA32I)),A===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),A===i.RGBA){const Te=se?js:tt.getTransfer(J);z===i.FLOAT&&(ne=i.RGBA32F),z===i.HALF_FLOAT&&(ne=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ne=Te===xt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(S,A){let z;return S?A===null||A===Mi||A===fr?z=i.DEPTH24_STENCIL8:A===Rn?z=i.DEPTH32F_STENCIL8:A===$r&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mi||A===fr?z=i.DEPTH_COMPONENT24:A===Rn?z=i.DEPTH_COMPONENT32F:A===$r&&(z=i.DEPTH_COMPONENT16),z}function M(S,A){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==un&&S.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?A.mipmaps.length:1}function y(S){const A=S.target;A.removeEventListener("dispose",y),T(A),A.isVideoTexture&&c.delete(A)}function D(S){const A=S.target;A.removeEventListener("dispose",D),v(A)}function T(S){const A=n.get(S);if(A.__webglInit===void 0)return;const z=S.source,J=u.get(z);if(J){const se=J[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&_(S),Object.keys(J).length===0&&u.delete(z)}n.remove(S)}function _(S){const A=n.get(S);i.deleteTexture(A.__webglTexture);const z=S.source,J=u.get(z);delete J[A.__cacheKey],o.memory.textures--}function v(S){const A=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let se=0;se<A.__webglFramebuffer[J].length;se++)i.deleteFramebuffer(A.__webglFramebuffer[J][se]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const z=S.textures;for(let J=0,se=z.length;J<se;J++){const ne=n.get(z[J]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(S)}let L=0;function I(){L=0}function w(){const S=L;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),L+=1,S}function U(S){const A=[];return A.push(S.wrapS),A.push(S.wrapT),A.push(S.wrapR||0),A.push(S.magFilter),A.push(S.minFilter),A.push(S.anisotropy),A.push(S.internalFormat),A.push(S.format),A.push(S.type),A.push(S.generateMipmaps),A.push(S.premultiplyAlpha),A.push(S.flipY),A.push(S.unpackAlignment),A.push(S.colorSpace),A.join()}function O(S,A){const z=n.get(S);if(S.isVideoTexture&&Y(S),S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){const J=S.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(z,S,A);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+A)}function H(S,A){const z=n.get(S);if(S.version>0&&z.__version!==S.version){N(z,S,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+A)}function G(S,A){const z=n.get(S);if(S.version>0&&z.__version!==S.version){N(z,S,A);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+A)}function V(S,A){const z=n.get(S);if(S.version>0&&z.__version!==S.version){j(z,S,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+A)}const ue={[Qn]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},ie={[un]:i.NEAREST,[vd]:i.NEAREST_MIPMAP_NEAREST,[os]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},q={[Fd]:i.NEVER,[Pd]:i.ALWAYS,[Md]:i.LESS,[el]:i.LEQUAL,[wd]:i.EQUAL,[Td]:i.GEQUAL,[Sd]:i.GREATER,[bd]:i.NOTEQUAL};function Be(S,A){if(A.type===Rn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===no||A.magFilter===os||A.magFilter===yi||A.minFilter===Cn||A.minFilter===no||A.minFilter===os||A.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,ue[A.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ue[A.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ue[A.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ie[A.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==os&&A.minFilter!==yi||A.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function we(S,A){let z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,A.addEventListener("dispose",y));const J=A.source;let se=u.get(J);se===void 0&&(se={},u.set(J,se));const ne=U(A);if(ne!==S.__cacheKey){se[ne]===void 0&&(se[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),se[ne].usedTimes++;const Te=se[S.__cacheKey];Te!==void 0&&(se[S.__cacheKey].usedTimes--,Te.usedTimes===0&&_(A)),S.__cacheKey=ne,S.__webglTexture=se[ne].texture}return z}function N(S,A,z){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);const se=we(S,A),ne=A.source;t.bindTexture(J,S.__webglTexture,i.TEXTURE0+z);const Te=n.get(ne);if(ne.version!==Te.__version||se===!0){t.activeTexture(i.TEXTURE0+z);const ye=tt.getPrimaries(tt.workingColorSpace),Fe=A.colorSpace===Zn?null:tt.getPrimaries(A.colorSpace),Ue=A.colorSpace===Zn||ye===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ve=E(A.image,!1,r.maxTextureSize);ve=he(A,ve);const oe=s.convert(A.format,A.colorSpace),le=s.convert(A.type);let Le=C(A.internalFormat,oe,le,A.colorSpace,A.isVideoTexture);Be(J,A);let me;const Me=A.mipmaps,De=A.isVideoTexture!==!0,Ge=Te.__version===void 0||se===!0,B=ne.dataReady,Z=M(A,ve);if(A.isDepthTexture)Le=g(A.format===pr,A.type),Ge&&(De?t.texStorage2D(i.TEXTURE_2D,1,Le,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Le,ve.width,ve.height,0,oe,le,null));else if(A.isDataTexture)if(Me.length>0){De&&Ge&&t.texStorage2D(i.TEXTURE_2D,Z,Le,Me[0].width,Me[0].height);for(let b=0,$=Me.length;b<$;b++)me=Me[b],De?B&&t.texSubImage2D(i.TEXTURE_2D,b,0,0,me.width,me.height,oe,le,me.data):t.texImage2D(i.TEXTURE_2D,b,Le,me.width,me.height,0,oe,le,me.data);A.generateMipmaps=!1}else De?(Ge&&t.texStorage2D(i.TEXTURE_2D,Z,Le,ve.width,ve.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,oe,le,ve.data)):t.texImage2D(i.TEXTURE_2D,0,Le,ve.width,ve.height,0,oe,le,ve.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){De&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Le,Me[0].width,Me[0].height,ve.depth);for(let b=0,$=Me.length;b<$;b++)if(me=Me[b],A.format!==dn)if(oe!==null)if(De){if(B)if(A.layerUpdates.size>0){const ce=dx(me.width,me.height,A.format,A.type);for(const pe of A.layerUpdates){const Pe=me.data.subarray(pe*ce/me.data.BYTES_PER_ELEMENT,(pe+1)*ce/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,b,0,0,pe,me.width,me.height,1,oe,Pe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,b,0,0,0,me.width,me.height,ve.depth,oe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,b,Le,me.width,me.height,ve.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,b,0,0,0,me.width,me.height,ve.depth,oe,le,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,b,Le,me.width,me.height,ve.depth,0,oe,le,me.data)}else{De&&Ge&&t.texStorage2D(i.TEXTURE_2D,Z,Le,Me[0].width,Me[0].height);for(let b=0,$=Me.length;b<$;b++)me=Me[b],A.format!==dn?oe!==null?De?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,b,0,0,me.width,me.height,oe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,b,Le,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?B&&t.texSubImage2D(i.TEXTURE_2D,b,0,0,me.width,me.height,oe,le,me.data):t.texImage2D(i.TEXTURE_2D,b,Le,me.width,me.height,0,oe,le,me.data)}else if(A.isDataArrayTexture)if(De){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Le,ve.width,ve.height,ve.depth),B)if(A.layerUpdates.size>0){const b=dx(ve.width,ve.height,A.format,A.type);for(const $ of A.layerUpdates){const ce=ve.data.subarray($*b/ve.data.BYTES_PER_ELEMENT,($+1)*b/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ve.width,ve.height,1,oe,le,ce)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,oe,le,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ve.width,ve.height,ve.depth,0,oe,le,ve.data);else if(A.isData3DTexture)De?(Ge&&t.texStorage3D(i.TEXTURE_3D,Z,Le,ve.width,ve.height,ve.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,oe,le,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ve.width,ve.height,ve.depth,0,oe,le,ve.data);else if(A.isFramebufferTexture){if(Ge)if(De)t.texStorage2D(i.TEXTURE_2D,Z,Le,ve.width,ve.height);else{let b=ve.width,$=ve.height;for(let ce=0;ce<Z;ce++)t.texImage2D(i.TEXTURE_2D,ce,Le,b,$,0,oe,le,null),b>>=1,$>>=1}}else if(Me.length>0){if(De&&Ge){const b=te(Me[0]);t.texStorage2D(i.TEXTURE_2D,Z,Le,b.width,b.height)}for(let b=0,$=Me.length;b<$;b++)me=Me[b],De?B&&t.texSubImage2D(i.TEXTURE_2D,b,0,0,oe,le,me):t.texImage2D(i.TEXTURE_2D,b,Le,oe,le,me);A.generateMipmaps=!1}else if(De){if(Ge){const b=te(ve);t.texStorage2D(i.TEXTURE_2D,Z,Le,b.width,b.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,le,ve)}else t.texImage2D(i.TEXTURE_2D,0,Le,oe,le,ve);p(A)&&f(J),Te.__version=ne.version,A.onUpdate&&A.onUpdate(A)}S.__version=A.version}function j(S,A,z){if(A.image.length!==6)return;const J=we(S,A),se=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+z);const ne=n.get(se);if(se.version!==ne.__version||J===!0){t.activeTexture(i.TEXTURE0+z);const Te=tt.getPrimaries(tt.workingColorSpace),ye=A.colorSpace===Zn?null:tt.getPrimaries(A.colorSpace),Fe=A.colorSpace===Zn||Te===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const Ue=A.isCompressedTexture||A.image[0].isCompressedTexture,ve=A.image[0]&&A.image[0].isDataTexture,oe=[];for(let $=0;$<6;$++)!Ue&&!ve?oe[$]=E(A.image[$],!0,r.maxCubemapSize):oe[$]=ve?A.image[$].image:A.image[$],oe[$]=he(A,oe[$]);const le=oe[0],Le=s.convert(A.format,A.colorSpace),me=s.convert(A.type),Me=C(A.internalFormat,Le,me,A.colorSpace),De=A.isVideoTexture!==!0,Ge=ne.__version===void 0||J===!0,B=se.dataReady;let Z=M(A,le);Be(i.TEXTURE_CUBE_MAP,A);let b;if(Ue){De&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,Me,le.width,le.height);for(let $=0;$<6;$++){b=oe[$].mipmaps;for(let ce=0;ce<b.length;ce++){const pe=b[ce];A.format!==dn?Le!==null?De?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,pe.width,pe.height,Le,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,Me,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,pe.width,pe.height,Le,me,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,Me,pe.width,pe.height,0,Le,me,pe.data)}}}else{if(b=A.mipmaps,De&&Ge){b.length>0&&Z++;const $=te(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,Me,$.width,$.height)}for(let $=0;$<6;$++)if(ve){De?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,oe[$].width,oe[$].height,Le,me,oe[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Me,oe[$].width,oe[$].height,0,Le,me,oe[$].data);for(let ce=0;ce<b.length;ce++){const Pe=b[ce].image[$].image;De?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Pe.width,Pe.height,Le,me,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,Me,Pe.width,Pe.height,0,Le,me,Pe.data)}}else{De?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Le,me,oe[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Me,Le,me,oe[$]);for(let ce=0;ce<b.length;ce++){const pe=b[ce];De?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Le,me,pe.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,Me,Le,me,pe.image[$])}}}p(A)&&f(i.TEXTURE_CUBE_MAP),ne.__version=se.version,A.onUpdate&&A.onUpdate(A)}S.__version=A.version}function Ce(S,A,z,J,se,ne){const Te=s.convert(z.format,z.colorSpace),ye=s.convert(z.type),Fe=C(z.internalFormat,Te,ye,z.colorSpace),Ue=n.get(A),ve=n.get(z);if(ve.__renderTarget=A,!Ue.__hasExternalTextures){const oe=Math.max(1,A.width>>ne),le=Math.max(1,A.height>>ne);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ne,Fe,oe,le,A.depth,0,Te,ye,null):t.texImage2D(se,ne,Fe,oe,le,0,Te,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),k(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,se,ve.__webglTexture,0,K(A)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,se,ve.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(S,A,z){if(i.bindRenderbuffer(i.RENDERBUFFER,S),A.depthBuffer){const J=A.depthTexture,se=J&&J.isDepthTexture?J.type:null,ne=g(A.stencilBuffer,se),Te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=K(A);k(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ne,A.width,A.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,S)}else{const J=A.textures;for(let se=0;se<J.length;se++){const ne=J[se],Te=s.convert(ne.format,ne.colorSpace),ye=s.convert(ne.type),Fe=C(ne.internalFormat,Te,ye,ne.colorSpace),Ue=K(A);z&&k(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Fe,A.width,A.height):k(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,Fe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(S,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);const se=J.__webglTexture,ne=K(A);if(A.depthTexture.format===ir)k(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(A.depthTexture.format===pr)k(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function be(S){const A=n.get(S),z=S.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==S.depthTexture){const J=S.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){const se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",se)};J.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=J}if(S.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");_e(A.__webglFramebuffer,S)}else if(z){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),de(A.__webglDepthbuffer[J],S,!1);else{const se=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),de(A.__webglDepthbuffer,S,!1);else{const J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(S,A,z){const J=n.get(S);A!==void 0&&Ce(J.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&be(S)}function X(S){const A=S.texture,z=n.get(S),J=n.get(A);S.addEventListener("dispose",D);const se=S.textures,ne=S.isWebGLCubeRenderTarget===!0,Te=se.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,o.memory.textures++),ne){z.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[ye]=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)z.__webglFramebuffer[ye][Fe]=i.createFramebuffer()}else z.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let ye=0;ye<A.mipmaps.length;ye++)z.__webglFramebuffer[ye]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ye=0,Fe=se.length;ye<Fe;ye++){const Ue=n.get(se[ye]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&k(S)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ye=0;ye<se.length;ye++){const Fe=se[ye];z.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ye]);const Ue=s.convert(Fe.format,Fe.colorSpace),ve=s.convert(Fe.type),oe=C(Fe.internalFormat,Ue,ve,Fe.colorSpace,S.isXRRenderTarget===!0),le=K(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,z.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),de(z.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Be(i.TEXTURE_CUBE_MAP,A);for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)Ce(z.__webglFramebuffer[ye][Fe],S,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Fe);else Ce(z.__webglFramebuffer[ye],S,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);p(A)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ye=0,Fe=se.length;ye<Fe;ye++){const Ue=se[ye],ve=n.get(Ue);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),Be(i.TEXTURE_2D,Ue),Ce(z.__webglFramebuffer,S,Ue,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),p(Ue)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ye=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,J.__webglTexture),Be(ye,A),A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)Ce(z.__webglFramebuffer[Fe],S,A,i.COLOR_ATTACHMENT0,ye,Fe);else Ce(z.__webglFramebuffer,S,A,i.COLOR_ATTACHMENT0,ye,0);p(A)&&f(ye),t.unbindTexture()}S.depthBuffer&&be(S)}function fe(S){const A=S.textures;for(let z=0,J=A.length;z<J;z++){const se=A[z];if(p(se)){const ne=F(S),Te=n.get(se).__webglTexture;t.bindTexture(ne,Te),f(ne),t.unbindTexture()}}}const Ee=[],P=[];function Ae(S){if(S.samples>0){if(k(S)===!1){const A=S.textures,z=S.width,J=S.height;let se=i.COLOR_BUFFER_BIT;const ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(S),ye=A.length>1;if(ye)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Fe]);const Ue=n.get(A[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,se,i.NEAREST),x===!0&&(Ee.length=0,P.length=0,Ee.push(i.COLOR_ATTACHMENT0+Fe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Ee.push(ne),P.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Fe]);const Ue=n.get(A[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&x){const A=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function K(S){return Math.min(r.maxSamples,S.samples)}function k(S){const A=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Y(S){const A=o.render.frame;c.get(S)!==A&&(c.set(S,A),S.update())}function he(S,A){const z=S.colorSpace,J=S.format,se=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||z!==Er&&z!==Zn&&(tt.getTransfer(z)===xt?(J!==dn||se!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function te(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=w,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=W,this.setupRenderTarget=X,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=k}function Nm(i,e){function t(n,r=Zn){let s;const o=tt.getTransfer(r);if(n===In)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$x)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wx)return i.BYTE;if(n===Xx)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===qx)return i.ALPHA;if(n===Yx)return i.RGB;if(n===dn)return i.RGBA;if(n===jx)return i.LUMINANCE;if(n===Kx)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===Zx)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===Jx)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===Ps||n===Rs||n===Ls||n===ks)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===oa||n===aa||n===xa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===da)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===la||n===ca)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===da)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===ha||n===fa||n===pa||n===ma||n===Ea||n===ga||n===Ca||n===Aa||n===va||n===Ba||n===_a||n===ya||n===Da)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ua)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ca)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ba)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_a)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Is||n===Fa||n===Ma)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Is)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qx||n===wa||n===Sa||n===ba)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Is)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Om extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ms extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zm={type:"move"};class Po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,x=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const E of e.hand.values()){const p=t.getJointPose(E,n),f=this._getHandJoint(l,E);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=c.position.distanceTo(d.position),h=.02,m=.005;l.inputState.pinching&&u>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else x!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(x.matrix.fromArray(s.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,s.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(s.linearVelocity)):x.hasLinearVelocity=!1,s.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(s.angularVelocity)):x.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return a!==null&&(a.visible=r!==null),x!==null&&(x.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ms;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gm=`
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

}`;class Vm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:Hm,fragmentShader:Gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wm extends gr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",x=1,l=null,c=null,d=null,u=null,h=null,m=null;const E=new Vm,p=t.getContextAttributes();let f=null,F=null;const C=[],g=[],M=new Qe;let y=null;const D=new Yt;D.viewport=new At;const T=new Yt;T.viewport=new At;const _=[D,T],v=new Om;let L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let j=C[N];return j===void 0&&(j=new Po,C[N]=j),j.getTargetRaySpace()},this.getControllerGrip=function(N){let j=C[N];return j===void 0&&(j=new Po,C[N]=j),j.getGripSpace()},this.getHand=function(N){let j=C[N];return j===void 0&&(j=new Po,C[N]=j),j.getHandSpace()};function w(N){const j=g.indexOf(N.inputSource);if(j===-1)return;const Ce=C[j];Ce!==void 0&&(Ce.update(N.inputSource,N.frame,l||o),Ce.dispatchEvent({type:N.type,data:N.inputSource}))}function U(){r.removeEventListener("select",w),r.removeEventListener("selectstart",w),r.removeEventListener("selectend",w),r.removeEventListener("squeeze",w),r.removeEventListener("squeezestart",w),r.removeEventListener("squeezeend",w),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",O);for(let N=0;N<C.length;N++){const j=g[N];j!==null&&(g[N]=null,C[N].disconnect(j))}L=null,I=null,E.reset(),e.setRenderTarget(f),h=null,u=null,d=null,r=null,F=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",w),r.addEventListener("selectstart",w),r.addEventListener("selectend",w),r.addEventListener("squeeze",w),r.addEventListener("squeezestart",w),r.addEventListener("squeezeend",w),r.addEventListener("end",U),r.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0){const j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),F=new wi(h.framebufferWidth,h.framebufferHeight,{format:dn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,Ce=null,de=null;p.depth&&(de=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=p.stencil?pr:ir,Ce=p.stencil?fr:Mi);const _e={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(_e),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),F=new wi(u.textureWidth,u.textureHeight,{format:dn,type:In,depthTexture:new hl(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(x),l=null,o=await r.requestReferenceSpace(a),we.setContext(r),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function O(N){for(let j=0;j<N.removed.length;j++){const Ce=N.removed[j],de=g.indexOf(Ce);de>=0&&(g[de]=null,C[de].disconnect(Ce))}for(let j=0;j<N.added.length;j++){const Ce=N.added[j];let de=g.indexOf(Ce);if(de===-1){for(let be=0;be<C.length;be++)if(be>=g.length){g.push(Ce),de=be;break}else if(g[be]===null){g[be]=Ce,de=be;break}if(de===-1)break}const _e=C[de];_e&&_e.connect(Ce)}}const H=new re,G=new re;function V(N,j,Ce){H.setFromMatrixPosition(j.matrixWorld),G.setFromMatrixPosition(Ce.matrixWorld);const de=H.distanceTo(G),_e=j.projectionMatrix.elements,be=Ce.projectionMatrix.elements,W=_e[14]/(_e[10]-1),X=_e[14]/(_e[10]+1),fe=(_e[9]+1)/_e[5],Ee=(_e[9]-1)/_e[5],P=(_e[8]-1)/_e[0],Ae=(be[8]+1)/be[0],K=W*P,k=W*Ae,Y=de/(-P+Ae),he=Y*-P;if(j.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(he),N.translateZ(Y),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),_e[10]===-1)N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const te=W+Y,S=X+Y,A=K-he,z=k+(de-he),J=fe*X/S*te,se=Ee*X/S*te;N.projectionMatrix.makePerspective(A,z,J,se,te,S),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ue(N,j){j===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(j.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let j=N.near,Ce=N.far;E.texture!==null&&(E.depthNear>0&&(j=E.depthNear),E.depthFar>0&&(Ce=E.depthFar)),v.near=T.near=D.near=j,v.far=T.far=D.far=Ce,(L!==v.near||I!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,I=v.far),D.layers.mask=N.layers.mask|2,T.layers.mask=N.layers.mask|4,v.layers.mask=D.layers.mask|T.layers.mask;const de=N.parent,_e=v.cameras;ue(v,de);for(let be=0;be<_e.length;be++)ue(_e[be],de);_e.length===2?V(v,D,T):v.projectionMatrix.copy(D.projectionMatrix),ie(N,v,de)};function ie(N,j,Ce){Ce===null?N.matrix.copy(j.matrixWorld):(N.matrix.copy(Ce.matrixWorld),N.matrix.invert(),N.matrix.multiply(j.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Pa*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&h===null))return x},this.setFoveation=function(N){x=N,u!==null&&(u.fixedFoveation=N),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=N)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(v)};let q=null;function Be(N,j){if(c=j.getViewerPose(l||o),m=j,c!==null){const Ce=c.views;h!==null&&(e.setRenderTargetFramebuffer(F,h.framebuffer),e.setRenderTarget(F));let de=!1;Ce.length!==v.cameras.length&&(v.cameras.length=0,de=!0);for(let be=0;be<Ce.length;be++){const W=Ce[be];let X=null;if(h!==null)X=h.getViewport(W);else{const Ee=d.getViewSubImage(u,W);X=Ee.viewport,be===0&&(e.setRenderTargetTextures(F,Ee.colorTexture,u.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(F))}let fe=_[be];fe===void 0&&(fe=new Yt,fe.layers.enable(be),fe.viewport=new At,_[be]=fe),fe.matrix.fromArray(W.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(W.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(X.x,X.y,X.width,X.height),be===0&&(v.matrix.copy(fe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),de===!0&&v.cameras.push(fe)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")){const be=d.getDepthInformation(Ce[0]);be&&be.isValid&&be.texture&&E.init(e,be,r.renderState)}}for(let Ce=0;Ce<C.length;Ce++){const de=g[Ce],_e=C[Ce];de!==null&&_e!==void 0&&_e.update(de,j,l||o)}q&&q(N,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}const we=new ul;we.setAnimationLoop(Be),this.setAnimationLoop=function(N){q=N},this.dispose=function(){}}}const mi=new Un,Xm=new Ct;function $m(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,xl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,F,C,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),d(p,f)):f.isMeshPhongMaterial?(s(p,f),c(p,f)):f.isMeshStandardMaterial?(s(p,f),u(p,f),f.isMeshPhysicalMaterial&&h(p,f,g)):f.isMeshMatcapMaterial?(s(p,f),m(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),E(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?x(p,f,F,C):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Gt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Gt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const F=e.get(f),C=F.envMap,g=F.envMapRotation;C&&(p.envMap.value=C,mi.copy(g),mi.x*=-1,mi.y*=-1,mi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),p.envMapRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(mi)),p.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function x(p,f,F,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*F,p.scale.value=C*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function h(p,f,F){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=F.texture,p.transmissionSamplerSize.value.set(F.width,F.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function E(p,f){const F=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(F.matrixWorld),p.nearDistance.value=F.shadow.camera.near,p.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function qm(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function x(F,C){const g=C.program;n.uniformBlockBinding(F,g)}function l(F,C){let g=r[F.id];g===void 0&&(m(F),g=c(F),r[F.id]=g,F.addEventListener("dispose",p));const M=C.program;n.updateUBOMapping(F,M);const y=e.render.frame;s[F.id]!==y&&(u(F),s[F.id]=y)}function c(F){const C=d();F.__bindingPointIndex=C;const g=i.createBuffer(),M=F.__size,y=F.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,M,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,g),g}function d(){for(let F=0;F<a;F++)if(o.indexOf(F)===-1)return o.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(F){const C=r[F.id],g=F.uniforms,M=F.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let y=0,D=g.length;y<D;y++){const T=Array.isArray(g[y])?g[y]:[g[y]];for(let _=0,v=T.length;_<v;_++){const L=T[_];if(h(L,y,_,M)===!0){const I=L.__offset,w=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let O=0;O<w.length;O++){const H=w[O],G=E(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,I+U,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(F,C,g,M){const y=F.value,D=C+"_"+g;if(M[D]===void 0)return typeof y=="number"||typeof y=="boolean"?M[D]=y:M[D]=y.clone(),!0;{const T=M[D];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[D]=y,!0}else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function m(F){const C=F.uniforms;let g=0;const M=16;for(let D=0,T=C.length;D<T;D++){const _=Array.isArray(C[D])?C[D]:[C[D]];for(let v=0,L=_.length;v<L;v++){const I=_[v],w=Array.isArray(I.value)?I.value:[I.value];for(let U=0,O=w.length;U<O;U++){const H=w[U],G=E(H),V=g%M,ue=V%G.boundary,ie=V+ue;g+=ue,ie!==0&&M-ie<G.storage&&(g+=M-ie),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=g,g+=G.storage}}}const y=g%M;return y>0&&(g+=M-y),F.__size=g,F.__cache={},this}function E(F){const C={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(C.boundary=4,C.storage=4):F.isVector2?(C.boundary=8,C.storage=8):F.isVector3||F.isColor?(C.boundary=16,C.storage=12):F.isVector4?(C.boundary=16,C.storage=16):F.isMatrix3?(C.boundary=48,C.storage=48):F.isMatrix4?(C.boundary=64,C.storage=64):F.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F),C}function p(F){const C=F.target;C.removeEventListener("dispose",p);const g=o.indexOf(C.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function f(){for(const F in r)i.deleteBuffer(r[F]);o=[],r={},s={}}return{bind:x,update:l,dispose:f}}class gl{constructor(e={}){const{canvas:t=Ld(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),E=new Int32Array(4);let p=null,f=null;const F=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=ni,this.toneMappingExposure=1;const g=this;let M=!1,y=0,D=0,T=null,_=-1,v=null;const L=new At,I=new At;let w=null;const U=new at(0);let O=0,H=t.width,G=t.height,V=1,ue=null,ie=null;const q=new At(0,0,H,G),Be=new At(0,0,H,G);let we=!1;const N=new dl;let j=!1,Ce=!1;const de=new Ct,_e=new Ct,be=new re,W=new At,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function Ee(){return T===null?V:1}let P=n;function Ae(R,Q){return t.getContext(R,Q)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:x,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Va}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){const Q="webgl2";if(P=Ae(Q,R),P===null)throw Ae(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let K,k,Y,he,te,S,A,z,J,se,ne,Te,ye,Fe,Ue,ve,oe,le,Le,me,Me,De,Ge,B;function Z(){K=new Qf(P),K.init(),De=new Nm(P,K),k=new $f(P,K,e,De),Y=new km(P,K),k.reverseDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),he=new np(P),te=new Am,S=new Um(P,K,Y,te,k,De,he),A=new Yf(g),z=new Jf(g),J=new au(P),Ge=new Wf(P,J),se=new ep(P,J,he,Ge),ne=new rp(P,se,J,he),Le=new ip(P,k,S),ve=new qf(te),Te=new Cm(g,A,z,K,k,Ge,ve),ye=new $m(g,te),Fe=new Bm,Ue=new wm(K),le=new Vf(g,A,z,Y,ne,h,x),oe=new Rm(g,ne,k),B=new qm(P,he,k,Y),me=new Xf(P,K,he),Me=new tp(P,K,he),he.programs=Te.programs,g.capabilities=k,g.extensions=K,g.properties=te,g.renderLists=Fe,g.shadowMap=oe,g.state=Y,g.info=he}Z();const b=new Wm(g,P);this.xr=b,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const R=K.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=K.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(H,G,!1))},this.getSize=function(R){return R.set(H,G)},this.setSize=function(R,Q,ae=!0){if(b.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,G=Q,t.width=Math.floor(R*V),t.height=Math.floor(Q*V),ae===!0&&(t.style.width=R+"px",t.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(H*V,G*V).floor()},this.setDrawingBufferSize=function(R,Q,ae){H=R,G=Q,V=ae,t.width=Math.floor(R*ae),t.height=Math.floor(Q*ae),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,Q,ae,xe){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,Q,ae,xe),Y.viewport(L.copy(q).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(Be)},this.setScissor=function(R,Q,ae,xe){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,Q,ae,xe),Y.scissor(I.copy(Be).multiplyScalar(V).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(R){Y.setScissorTest(we=R)},this.setOpaqueSort=function(R){ue=R},this.setTransparentSort=function(R){ie=R},this.getClearColor=function(R){return R.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(R=!0,Q=!0,ae=!0){let xe=0;if(R){let ee=!1;if(T!==null){const Se=T.texture.format;ee=Se===ja||Se===Ya||Se===qa}if(ee){const Se=T.texture.type,ke=Se===In||Se===Mi||Se===$r||Se===fr||Se===Xa||Se===$a,Oe=le.getClearColor(),ze=le.getClearAlpha(),qe=Oe.r,Ye=Oe.g,He=Oe.b;ke?(m[0]=qe,m[1]=Ye,m[2]=He,m[3]=ze,P.clearBufferuiv(P.COLOR,0,m)):(E[0]=qe,E[1]=Ye,E[2]=He,E[3]=ze,P.clearBufferiv(P.COLOR,0,E))}else xe|=P.COLOR_BUFFER_BIT}Q&&(xe|=P.DEPTH_BUFFER_BIT),ae&&(xe|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Fe.dispose(),Ue.dispose(),te.dispose(),A.dispose(),z.dispose(),ne.dispose(),Ge.dispose(),B.dispose(),Te.dispose(),b.dispose(),b.removeEventListener("sessionstart",Br),b.removeEventListener("sessionend",sn),wt.stop()};function $(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=he.autoReset,Q=oe.enabled,ae=oe.autoUpdate,xe=oe.needsUpdate,ee=oe.type;Z(),he.autoReset=R,oe.enabled=Q,oe.autoUpdate=ae,oe.needsUpdate=xe,oe.type=ee}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Pe(R){const Q=R.target;Q.removeEventListener("dispose",Pe),$e(Q)}function $e(R){Je(R),te.remove(R)}function Je(R){const Q=te.get(R).programs;Q!==void 0&&(Q.forEach(function(ae){Te.releaseProgram(ae)}),R.isShaderMaterial&&Te.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,ae,xe,ee,Se){Q===null&&(Q=X);const ke=ee.isMesh&&ee.matrixWorld.determinant()<0,Oe=Ql(R,Q,ae,xe,ee);Y.setMaterial(xe,ke);let ze=ae.index,qe=1;if(xe.wireframe===!0){if(ze=se.getWireframeAttribute(ae),ze===void 0)return;qe=2}const Ye=ae.drawRange,He=ae.attributes.position;let it=Ye.start*qe,ut=(Ye.start+Ye.count)*qe;Se!==null&&(it=Math.max(it,Se.start*qe),ut=Math.min(ut,(Se.start+Se.count)*qe)),ze!==null?(it=Math.max(it,0),ut=Math.min(ut,ze.count)):He!=null&&(it=Math.max(it,0),ut=Math.min(ut,He.count));const ht=ut-it;if(ht<0||ht===1/0)return;Ge.setup(ee,xe,Oe,ae,ze);let Nt,st=me;if(ze!==null&&(Nt=J.get(ze),st=Me,st.setIndex(Nt)),ee.isMesh)xe.wireframe===!0?(Y.setLineWidth(xe.wireframeLinewidth*Ee()),st.setMode(P.LINES)):st.setMode(P.TRIANGLES);else if(ee.isLine){let Ve=xe.linewidth;Ve===void 0&&(Ve=1),Y.setLineWidth(Ve*Ee()),ee.isLineSegments?st.setMode(P.LINES):ee.isLineLoop?st.setMode(P.LINE_LOOP):st.setMode(P.LINE_STRIP)}else ee.isPoints?st.setMode(P.POINTS):ee.isSprite&&st.setMode(P.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)st.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))st.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Ve=ee._multiDrawStarts,_n=ee._multiDrawCounts,ot=ee._multiDrawCount,on=ze?J.get(ze).bytesPerElement:1,Pi=te.get(xe).currentProgram.getUniforms();for(let Wt=0;Wt<ot;Wt++)Pi.setValue(P,"_gl_DrawID",Wt),st.render(Ve[Wt]/on,_n[Wt])}else if(ee.isInstancedMesh)st.renderInstances(it,ht,ee.count);else if(ae.isInstancedBufferGeometry){const Ve=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,_n=Math.min(ae.instanceCount,Ve);st.renderInstances(it,ht,_n)}else st.render(it,ht)};function Xe(R,Q,ae){R.transparent===!0&&R.side===Pn&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,Ti(R,Q,ae),R.side=si,R.needsUpdate=!0,Ti(R,Q,ae),R.side=Pn):Ti(R,Q,ae)}this.compile=function(R,Q,ae=null){ae===null&&(ae=R),f=Ue.get(ae),f.init(Q),C.push(f),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(f.pushLight(ee),ee.castShadow&&f.pushShadow(ee))}),R!==ae&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(f.pushLight(ee),ee.castShadow&&f.pushShadow(ee))}),f.setupLights();const xe=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Se=ee.material;if(Se)if(Array.isArray(Se))for(let ke=0;ke<Se.length;ke++){const Oe=Se[ke];Xe(Oe,ae,ee),xe.add(Oe)}else Xe(Se,ae,ee),xe.add(Se)}),C.pop(),f=null,xe},this.compileAsync=function(R,Q,ae=null){const xe=this.compile(R,Q,ae);return new Promise(ee=>{function Se(){if(xe.forEach(function(ke){te.get(ke).currentProgram.isReady()&&xe.delete(ke)}),xe.size===0){ee(R);return}setTimeout(Se,10)}K.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ut=null;function Zt(R){Ut&&Ut(R)}function Br(){wt.stop()}function sn(){wt.start()}const wt=new ul;wt.setAnimationLoop(Zt),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(R){Ut=R,b.setAnimationLoop(R),R===null?wt.stop():wt.start()},b.addEventListener("sessionstart",Br),b.addEventListener("sessionend",sn),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),b.enabled===!0&&b.isPresenting===!0&&(b.cameraAutoUpdate===!0&&b.updateCamera(Q),Q=b.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,Q,T),f=Ue.get(R,C.length),f.init(Q),C.push(f),_e.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),N.setFromProjectionMatrix(_e),Ce=this.localClippingEnabled,j=ve.init(this.clippingPlanes,Ce),p=Fe.get(R,F.length),p.init(),F.push(p),b.enabled===!0&&b.isPresenting===!0){const Se=g.xr.getDepthSensingMesh();Se!==null&&Ie(Se,Q,-1/0,g.sortObjects)}Ie(R,Q,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(ue,ie),fe=b.enabled===!1||b.isPresenting===!1||b.hasDepthSensing()===!1,fe&&le.addToRenderList(p,R),this.info.render.frame++,j===!0&&ve.beginShadows();const ae=f.state.shadowsArray;oe.render(ae,R,Q),j===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const xe=p.opaque,ee=p.transmissive;if(f.setupLights(),Q.isArrayCamera){const Se=Q.cameras;if(ee.length>0)for(let ke=0,Oe=Se.length;ke<Oe;ke++){const ze=Se[ke];On(xe,ee,R,ze)}fe&&le.render(R);for(let ke=0,Oe=Se.length;ke<Oe;ke++){const ze=Se[ke];Et(p,R,ze,ze.viewport)}}else ee.length>0&&On(xe,ee,R,Q),fe&&le.render(R),Et(p,R,Q);T!==null&&(S.updateMultisampleRenderTarget(T),S.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(g,R,Q),Ge.resetDefaultState(),_=-1,v=null,C.pop(),C.length>0?(f=C[C.length-1],j===!0&&ve.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,F.pop(),F.length>0?p=F[F.length-1]:p=null};function Ie(R,Q,ae,xe){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||N.intersectsSprite(R)){xe&&W.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);const ke=ne.update(R),Oe=R.material;Oe.visible&&p.push(R,ke,Oe,ae,W.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||N.intersectsObject(R))){const ke=ne.update(R),Oe=R.material;if(xe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),W.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),W.copy(ke.boundingSphere.center)),W.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(Oe)){const ze=ke.groups;for(let qe=0,Ye=ze.length;qe<Ye;qe++){const He=ze[qe],it=Oe[He.materialIndex];it&&it.visible&&p.push(R,ke,it,ae,W.z,He)}}else Oe.visible&&p.push(R,ke,Oe,ae,W.z,null)}}const Se=R.children;for(let ke=0,Oe=Se.length;ke<Oe;ke++)Ie(Se[ke],Q,ae,xe)}function Et(R,Q,ae,xe){const ee=R.opaque,Se=R.transmissive,ke=R.transparent;f.setupLightsView(ae),j===!0&&ve.setGlobalState(g.clippingPlanes,ae),xe&&Y.viewport(L.copy(xe)),ee.length>0&&bi(ee,Q,ae),Se.length>0&&bi(Se,Q,ae),ke.length>0&&bi(ke,Q,ae),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function On(R,Q,ae,xe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[xe.id]===void 0&&(f.state.transmissionRenderTarget[xe.id]=new wi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Zr:In,minFilter:yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const Se=f.state.transmissionRenderTarget[xe.id],ke=xe.viewport||L;Se.setSize(ke.z,ke.w);const Oe=g.getRenderTarget();g.setRenderTarget(Se),g.getClearColor(U),O=g.getClearAlpha(),O<1&&g.setClearColor(16777215,.5),g.clear(),fe&&le.render(ae);const ze=g.toneMapping;g.toneMapping=ni;const qe=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),f.setupLightsView(xe),j===!0&&ve.setGlobalState(g.clippingPlanes,xe),bi(R,ae,xe),S.updateMultisampleRenderTarget(Se),S.updateRenderTargetMipmap(Se),K.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let He=0,it=Q.length;He<it;He++){const ut=Q[He],ht=ut.object,Nt=ut.geometry,st=ut.material,Ve=ut.group;if(st.side===Pn&&ht.layers.test(xe.layers)){const _n=st.side;st.side=Gt,st.needsUpdate=!0,is(ht,ae,xe,Nt,st,Ve),st.side=_n,st.needsUpdate=!0,Ye=!0}}Ye===!0&&(S.updateMultisampleRenderTarget(Se),S.updateRenderTargetMipmap(Se))}g.setRenderTarget(Oe),g.setClearColor(U,O),qe!==void 0&&(xe.viewport=qe),g.toneMapping=ze}function bi(R,Q,ae){const xe=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,Se=R.length;ee<Se;ee++){const ke=R[ee],Oe=ke.object,ze=ke.geometry,qe=xe===null?ke.material:xe,Ye=ke.group;Oe.layers.test(ae.layers)&&is(Oe,Q,ae,ze,qe,Ye)}}function is(R,Q,ae,xe,ee,Se){R.onBeforeRender(g,Q,ae,xe,ee,Se),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(g,Q,ae,xe,R,Se),ee.transparent===!0&&ee.side===Pn&&ee.forceSinglePass===!1?(ee.side=Gt,ee.needsUpdate=!0,g.renderBufferDirect(ae,Q,xe,ee,R,Se),ee.side=si,ee.needsUpdate=!0,g.renderBufferDirect(ae,Q,xe,ee,R,Se),ee.side=Pn):g.renderBufferDirect(ae,Q,xe,ee,R,Se),R.onAfterRender(g,Q,ae,xe,ee,Se)}function Ti(R,Q,ae){Q.isScene!==!0&&(Q=X);const xe=te.get(R),ee=f.state.lights,Se=f.state.shadowsArray,ke=ee.state.version,Oe=Te.getParameters(R,ee.state,Se,Q,ae),ze=Te.getProgramCacheKey(Oe);let qe=xe.programs;xe.environment=R.isMeshStandardMaterial?Q.environment:null,xe.fog=Q.fog,xe.envMap=(R.isMeshStandardMaterial?z:A).get(R.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",Pe),qe=new Map,xe.programs=qe);let Ye=qe.get(ze);if(Ye!==void 0){if(xe.currentProgram===Ye&&xe.lightsStateVersion===ke)return c0(R,Oe),Ye}else Oe.uniforms=Te.getUniforms(R),R.onBeforeCompile(Oe,g),Ye=Te.acquireProgram(Oe,ze),qe.set(ze,Ye),xe.uniforms=Oe.uniforms;const He=xe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=ve.uniform),c0(R,Oe),xe.needsLights=tc(R),xe.lightsStateVersion=ke,xe.needsLights&&(He.ambientLightColor.value=ee.state.ambient,He.lightProbe.value=ee.state.probe,He.directionalLights.value=ee.state.directional,He.directionalLightShadows.value=ee.state.directionalShadow,He.spotLights.value=ee.state.spot,He.spotLightShadows.value=ee.state.spotShadow,He.rectAreaLights.value=ee.state.rectArea,He.ltc_1.value=ee.state.rectAreaLTC1,He.ltc_2.value=ee.state.rectAreaLTC2,He.pointLights.value=ee.state.point,He.pointLightShadows.value=ee.state.pointShadow,He.hemisphereLights.value=ee.state.hemi,He.directionalShadowMap.value=ee.state.directionalShadowMap,He.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,He.spotShadowMap.value=ee.state.spotShadowMap,He.spotLightMatrix.value=ee.state.spotLightMatrix,He.spotLightMap.value=ee.state.spotLightMap,He.pointShadowMap.value=ee.state.pointShadowMap,He.pointShadowMatrix.value=ee.state.pointShadowMatrix),xe.currentProgram=Ye,xe.uniformsList=null,Ye}function l0(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=Us.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function c0(R,Q){const ae=te.get(R);ae.outputColorSpace=Q.outputColorSpace,ae.batching=Q.batching,ae.batchingColor=Q.batchingColor,ae.instancing=Q.instancing,ae.instancingColor=Q.instancingColor,ae.instancingMorph=Q.instancingMorph,ae.skinning=Q.skinning,ae.morphTargets=Q.morphTargets,ae.morphNormals=Q.morphNormals,ae.morphColors=Q.morphColors,ae.morphTargetsCount=Q.morphTargetsCount,ae.numClippingPlanes=Q.numClippingPlanes,ae.numIntersection=Q.numClipIntersection,ae.vertexAlphas=Q.vertexAlphas,ae.vertexTangents=Q.vertexTangents,ae.toneMapping=Q.toneMapping}function Ql(R,Q,ae,xe,ee){Q.isScene!==!0&&(Q=X),S.resetTextureUnits();const Se=Q.fog,ke=xe.isMeshStandardMaterial?Q.environment:null,Oe=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Er,ze=(xe.isMeshStandardMaterial?z:A).get(xe.envMap||ke),qe=xe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ye=!!ae.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),He=!!ae.morphAttributes.position,it=!!ae.morphAttributes.normal,ut=!!ae.morphAttributes.color;let ht=ni;xe.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ht=g.toneMapping);const Nt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,st=Nt!==void 0?Nt.length:0,Ve=te.get(xe),_n=f.state.lights;if(j===!0&&(Ce===!0||R!==v)){const Jt=R===v&&xe.id===_;ve.setState(xe,R,Jt)}let ot=!1;xe.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==_n.state.version||Ve.outputColorSpace!==Oe||ee.isBatchedMesh&&Ve.batching===!1||!ee.isBatchedMesh&&Ve.batching===!0||ee.isBatchedMesh&&Ve.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Ve.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Ve.instancing===!1||!ee.isInstancedMesh&&Ve.instancing===!0||ee.isSkinnedMesh&&Ve.skinning===!1||!ee.isSkinnedMesh&&Ve.skinning===!0||ee.isInstancedMesh&&Ve.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ve.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ve.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ve.instancingMorph===!1&&ee.morphTexture!==null||Ve.envMap!==ze||xe.fog===!0&&Ve.fog!==Se||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ve.numPlanes||Ve.numIntersection!==ve.numIntersection)||Ve.vertexAlphas!==qe||Ve.vertexTangents!==Ye||Ve.morphTargets!==He||Ve.morphNormals!==it||Ve.morphColors!==ut||Ve.toneMapping!==ht||Ve.morphTargetsCount!==st)&&(ot=!0):(ot=!0,Ve.__version=xe.version);let on=Ve.currentProgram;ot===!0&&(on=Ti(xe,Q,ee));let Pi=!1,Wt=!1,_r=!1;const ft=on.getUniforms(),fn=Ve.uniforms;if(Y.useProgram(on.program)&&(Pi=!0,Wt=!0,_r=!0),xe.id!==_&&(_=xe.id,Wt=!0),Pi||v!==R){Y.buffers.depth.getReversed()?(de.copy(R.projectionMatrix),Id(de),Ud(de),ft.setValue(P,"projectionMatrix",de)):ft.setValue(P,"projectionMatrix",R.projectionMatrix),ft.setValue(P,"viewMatrix",R.matrixWorldInverse);const zn=ft.map.cameraPosition;zn!==void 0&&zn.setValue(P,be.setFromMatrixPosition(R.matrixWorld)),k.logarithmicDepthBuffer&&ft.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&ft.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Wt=!0,_r=!0)}if(ee.isSkinnedMesh){ft.setOptional(P,ee,"bindMatrix"),ft.setOptional(P,ee,"bindMatrixInverse");const Jt=ee.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),ft.setValue(P,"boneTexture",Jt.boneTexture,S))}ee.isBatchedMesh&&(ft.setOptional(P,ee,"batchingTexture"),ft.setValue(P,"batchingTexture",ee._matricesTexture,S),ft.setOptional(P,ee,"batchingIdTexture"),ft.setValue(P,"batchingIdTexture",ee._indirectTexture,S),ft.setOptional(P,ee,"batchingColorTexture"),ee._colorsTexture!==null&&ft.setValue(P,"batchingColorTexture",ee._colorsTexture,S));const yr=ae.morphAttributes;if((yr.position!==void 0||yr.normal!==void 0||yr.color!==void 0)&&Le.update(ee,ae,on),(Wt||Ve.receiveShadow!==ee.receiveShadow)&&(Ve.receiveShadow=ee.receiveShadow,ft.setValue(P,"receiveShadow",ee.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(fn.envMap.value=ze,fn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&Q.environment!==null&&(fn.envMapIntensity.value=Q.environmentIntensity),Wt&&(ft.setValue(P,"toneMappingExposure",g.toneMappingExposure),Ve.needsLights&&ec(fn,_r),Se&&xe.fog===!0&&ye.refreshFogUniforms(fn,Se),ye.refreshMaterialUniforms(fn,xe,V,G,f.state.transmissionRenderTarget[R.id]),Us.upload(P,l0(Ve),fn,S)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(Us.upload(P,l0(Ve),fn,S),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&ft.setValue(P,"center",ee.center),ft.setValue(P,"modelViewMatrix",ee.modelViewMatrix),ft.setValue(P,"normalMatrix",ee.normalMatrix),ft.setValue(P,"modelMatrix",ee.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){const Jt=xe.uniformsGroups;for(let zn=0,Hn=Jt.length;zn<Hn;zn++){const d0=Jt[zn];B.update(d0,on),B.bind(d0,on)}}return on}function ec(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function tc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Q,ae){te.get(R.texture).__webglTexture=Q,te.get(R.depthTexture).__webglTexture=ae;const xe=te.get(R);xe.__hasExternalTextures=!0,xe.__autoAllocateDepthBuffer=ae===void 0,xe.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Q){const ae=te.get(R);ae.__webglFramebuffer=Q,ae.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(R,Q=0,ae=0){T=R,y=Q,D=ae;let xe=!0,ee=null,Se=!1,ke=!1;if(R){const ze=te.get(R);if(ze.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(P.FRAMEBUFFER,null),xe=!1;else if(ze.__webglFramebuffer===void 0)S.setupRenderTarget(R);else if(ze.__hasExternalTextures)S.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const He=R.depthTexture;if(ze.__boundDepthTexture!==He){if(He!==null&&te.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(R)}}const qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ke=!0);const Ye=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[Q])?ee=Ye[Q][ae]:ee=Ye[Q],Se=!0):R.samples>0&&S.useMultisampledRTT(R)===!1?ee=te.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?ee=Ye[ae]:ee=Ye,L.copy(R.viewport),I.copy(R.scissor),w=R.scissorTest}else L.copy(q).multiplyScalar(V).floor(),I.copy(Be).multiplyScalar(V).floor(),w=we;if(Y.bindFramebuffer(P.FRAMEBUFFER,ee)&&xe&&Y.drawBuffers(R,ee),Y.viewport(L),Y.scissor(I),Y.setScissorTest(w),Se){const ze=te.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ze.__webglTexture,ae)}else if(ke){const ze=te.get(R.texture),qe=Q||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,ae||0,qe)}_=-1},this.readRenderTargetPixels=function(R,Q,ae,xe,ee,Se,ke){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke]),Oe){Y.bindFramebuffer(P.FRAMEBUFFER,Oe);try{const ze=R.texture,qe=ze.format,Ye=ze.type;if(!k.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-xe&&ae>=0&&ae<=R.height-ee&&P.readPixels(Q,ae,xe,ee,De.convert(qe),De.convert(Ye),Se)}finally{const ze=T!==null?te.get(T).__webglFramebuffer:null;Y.bindFramebuffer(P.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,Q,ae,xe,ee,Se,ke){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke]),Oe){const ze=R.texture,qe=ze.format,Ye=ze.type;if(!k.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=R.width-xe&&ae>=0&&ae<=R.height-ee){Y.bindFramebuffer(P.FRAMEBUFFER,Oe);const He=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.bufferData(P.PIXEL_PACK_BUFFER,Se.byteLength,P.STREAM_READ),P.readPixels(Q,ae,xe,ee,De.convert(qe),De.convert(Ye),0);const it=T!==null?te.get(T).__webglFramebuffer:null;Y.bindFramebuffer(P.FRAMEBUFFER,it);const ut=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kd(P,ut,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Se),P.deleteBuffer(He),P.deleteSync(ut),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Q=null,ae=0){R.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1]);const xe=Math.pow(2,-ae),ee=Math.floor(R.image.width*xe),Se=Math.floor(R.image.height*xe),ke=Q!==null?Q.x:0,Oe=Q!==null?Q.y:0;S.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,ae,0,0,ke,Oe,ee,Se),Y.unbindTexture()},this.copyTextureToTexture=function(R,Q,ae=null,xe=null,ee=0){R.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),xe=arguments[0]||null,R=arguments[1],Q=arguments[2],ee=arguments[3]||0,ae=null);let Se,ke,Oe,ze,qe,Ye,He,it,ut;const ht=R.isCompressedTexture?R.mipmaps[ee]:R.image;ae!==null?(Se=ae.max.x-ae.min.x,ke=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,ze=ae.min.x,qe=ae.min.y,Ye=ae.isBox3?ae.min.z:0):(Se=ht.width,ke=ht.height,Oe=ht.depth||1,ze=0,qe=0,Ye=0),xe!==null?(He=xe.x,it=xe.y,ut=xe.z):(He=0,it=0,ut=0);const Nt=De.convert(Q.format),st=De.convert(Q.type);let Ve;Q.isData3DTexture?(S.setTexture3D(Q,0),Ve=P.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(S.setTexture2DArray(Q,0),Ve=P.TEXTURE_2D_ARRAY):(S.setTexture2D(Q,0),Ve=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment);const _n=P.getParameter(P.UNPACK_ROW_LENGTH),ot=P.getParameter(P.UNPACK_IMAGE_HEIGHT),on=P.getParameter(P.UNPACK_SKIP_PIXELS),Pi=P.getParameter(P.UNPACK_SKIP_ROWS),Wt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ht.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ht.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ye);const _r=R.isDataArrayTexture||R.isData3DTexture,ft=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const fn=te.get(R),yr=te.get(Q),Jt=te.get(fn.__renderTarget),zn=te.get(yr.__renderTarget);Y.bindFramebuffer(P.READ_FRAMEBUFFER,Jt.__webglFramebuffer),Y.bindFramebuffer(P.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let Hn=0;Hn<Oe;Hn++)_r&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,te.get(R).__webglTexture,ee,Ye+Hn),R.isDepthTexture?(ft&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,te.get(Q).__webglTexture,ee,ut+Hn),P.blitFramebuffer(ze,qe,Se,ke,He,it,Se,ke,P.DEPTH_BUFFER_BIT,P.NEAREST)):ft?P.copyTexSubImage3D(Ve,ee,He,it,ut+Hn,ze,qe,Se,ke):P.copyTexSubImage2D(Ve,ee,He,it,ut+Hn,ze,qe,Se,ke);Y.bindFramebuffer(P.READ_FRAMEBUFFER,null),Y.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ft?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Ve,ee,He,it,ut,Se,ke,Oe,Nt,st,ht.data):Q.isCompressedArrayTexture?P.compressedTexSubImage3D(Ve,ee,He,it,ut,Se,ke,Oe,Nt,ht.data):P.texSubImage3D(Ve,ee,He,it,ut,Se,ke,Oe,Nt,st,ht):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ee,He,it,Se,ke,Nt,st,ht.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ee,He,it,ht.width,ht.height,Nt,ht.data):P.texSubImage2D(P.TEXTURE_2D,ee,He,it,Se,ke,Nt,st,ht);P.pixelStorei(P.UNPACK_ROW_LENGTH,_n),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ot),P.pixelStorei(P.UNPACK_SKIP_PIXELS,on),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt),ee===0&&Q.generateMipmaps&&P.generateMipmap(Ve),Y.unbindTexture()},this.copyTextureToTexture3D=function(R,Q,ae=null,xe=null,ee=0){return R.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,xe=arguments[1]||null,R=arguments[2],Q=arguments[3],ee=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Q,ae,xe,ee)},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&S.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?S.setTextureCube(R,0):R.isData3DTexture?S.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?S.setTexture2DArray(R,0):S.setTexture2D(R,0),Y.unbindTexture()},this.resetState=function(){y=0,D=0,T=null,Y.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class Cl extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ym{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ta,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rt=new re;class Vs{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sr extends es{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qi;const Sr=new re,Yi=new re,ji=new re,Ki=new Qe,br=new Qe,Al=new Ct,ws=new re,Tr=new re,Ss=new re,ux=new Qe,Ro=new Qe,hx=new Qe;class Gr extends Vt{constructor(e=new sr){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new Nn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ym(t,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new Vs(n,3,0,!1)),qi.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=qi,this.material=e,this.center=new Qe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),Al.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-ji.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;bs(ws.set(-.5,-.5,0),ji,o,Yi,r,s),bs(Tr.set(.5,-.5,0),ji,o,Yi,r,s),bs(Ss.set(.5,.5,0),ji,o,Yi,r,s),ux.set(0,0),Ro.set(1,0),hx.set(1,1);let a=e.ray.intersectTriangle(ws,Tr,Ss,!1,Sr);if(a===null&&(bs(Tr.set(-.5,.5,0),ji,o,Yi,r,s),Ro.set(0,1),a=e.ray.intersectTriangle(ws,Ss,Tr,!1,Sr),a===null))return;const x=e.ray.origin.distanceTo(Sr);x<e.near||x>e.far||t.push({distance:x,point:Sr.clone(),uv:rn.getInterpolation(Sr,ws,Tr,Ss,ux,Ro,hx,new Qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function bs(i,e,t,n,r,s){Ki.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(br.x=s*Ki.x-r*Ki.y,br.y=r*Ki.x+s*Ki.y):br.copy(Ki),i.copy(e),i.x+=br.x,i.y+=br.y,i.applyMatrix4(Al)}class vl extends Pt{constructor(e,t,n,r,s,o,a,x,l){super(e,t,n,r,s,o,a,x,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qa extends Nn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],x=[],l=new re,c=new Qe;o.push(0,0,0),a.push(0,0,1),x.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const h=n+d/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[u]/e+1)/2,c.y=(o[u+1]/e+1)/2,x.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new An(o,3)),this.setAttribute("normal",new An(a,3)),this.setAttribute("uv",new An(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}const fx={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class jm{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,x;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){a++,s===!1&&r.onStart!==void 0&&r.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return x?x(c):c},this.setURLModifier=function(c){return x=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){const d=l.indexOf(c);return d!==-1&&l.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=l.length;d<u;d+=2){const h=l[d],m=l[d+1];if(h.global&&(h.lastIndex=0),h.test(c))return m}return null}}}const Km=new jm;class e0{constructor(e){this.manager=e!==void 0?e:Km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}e0.DEFAULT_MATERIAL_NAME="__DEFAULT";class Zm extends e0{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=fx.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=qr("img");function x(){c(),fx.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(d){c(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",x,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",x,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Bl extends e0{constructor(e){super(e)}load(e,t,n,r){const s=new Pt,o=new Zm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}const px=new Ct;class Jm{constructor(e,t,n=0,r=1/0){this.ray=new rl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return px.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(px),this}intersectObject(e,t=!0,n=[]){return La(e,this,n,t),n.sort(mx),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)La(e[r],this,n,t);return n.sort(mx),n}}function mx(i,e){return i.distance-e.distance}function La(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)La(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);const Qm={被黏住的雲:"c-cloud",麻糬的搗杵:"c-mallet",閃亮的細毛:"c-hairs",五顆星球的細毛:"c-hairs",有牙印的扳手:"c-wrench",插在機器上的星髓:"c-battery",臉頰裡的糖果:"c-candy",管線上的細毛:"c-pipe",補好的圍巾:"c-scarf",用星髓加熱的烤箱:"c-oven",抖抖的腳印:"c-dogprints",避雷針上的細毛:"c-rod",井裡的大毛球:"puffboss",大毛球身上的細毛:"puffboss",天文台頂的燈:"c-lamp",井壁上的蝌蚪塗鴉:"c-doodle",飄飄的尾巴:"c-tail",被抱著的星髓:"c-nightlight",沒有重量的腳印:"c-ghostprints",六張通緝令:"c-posters",抖抖的鈴鐺:"c-bell"},_l="星塵號：海盜公會追緝令",ai={sys:{name:"",blip:0},guagua:{name:"呱呱",img:"guagua",blip:392},doudou:{name:"抖抖",img:"doudou",blip:880},boss:{name:"海盜王",img:"boss",blip:700},liuli:{name:"琉璃",img:"liuli",blip:660},wisp:{name:"琉璃",img:"wisp",blip:990},tux:{name:"琉璃",img:"tux",blip:740},mochi:{name:"麻糬",img:"mochi",blip:520},nuonuo:{name:"諾諾",img:"nuonuo",blip:600},changchang:{name:"腸腸",img:"changchang",blip:330},gugu:{name:"咕咕博士",img:"gugu",blip:220},piaopiao:{name:"飄飄",img:"piaopiao",blip:784},miaomiao:{name:"喵喵",img:"miaomiao",blip:294}},eE=[{who:"sys",text:"嗶——嗶——星塵號收到一份委託。",fx:"static"},{who:"liuli",text:"喵～妳就是傳說中的傭兵萱寶嗎？我是星靈貓，琉璃！"},{who:"liuli",text:"大事不好了！「海盜公會」把六顆星球的「星髓」偷走了！"},{who:"liuli",text:"六名海盜，六張通緝令。拜託妳，把星髓一顆一顆拿回來！",fx:"flash"},{who:"guagua",text:"報告船長！我是領航員呱呱，妳的搭檔。上次妳讓我當了一次青蛙船長，這次換妳。"},{who:"guagua",text:"Aye aye, captain！航線我來畫，委託我們一起完成。"},{who:"doudou",text:"汪！（抖抖抖抖）",fx:"shake"},{who:"guagua",text:"這是抖抖，船上的警衛。拿回來的星髓，就放在她的袋子裡保管。"},{who:"guagua",text:"出發前，安全帽戴好。……好，上車。"},{who:"liuli",text:"我會一路幫妳們加油的！第一站，雲朵星，出發喵～"}],_t=[{id:1,name:"雲朵星",color:"#c9b6e4",essence:"雲朵星髓",pirate:"mochi",charge:"偷走雲朵星的星髓",code:"CLOUD",short:"7K2M",x:22,y:78,hint:"{{HINT_1：往第一個地點的提示，例如「去我們上次野餐的那片草地」}}",arrive:[{who:"sys",text:"雲朵星。天空是灰色的，雲被吹得七零八落。"},{who:"liuli",text:"就是她！海盜麻糬！星髓在她手上喵！"},{who:"mochi",text:"不、不准過來！這顆星髓我還要用！",fx:"shake"},{who:"guagua",text:"等等，她拿星髓在黏雲？……那些毛茸茸的球是什麼？長得像蝙蝠，還在吃雲！"},{who:"guagua",text:"萱寶，先幫她把雲收回來。"}],gameTitle:"修好雲朵星",gameBrief:"麻糬雲被困在雲牆迷宮裡了。舉起手機，真的走幾步（或按住「走」），繞過雲牆找到牠們，對準圓圈按「敲」，把牠們敲回天上。蝙蝠毛球飛過來，也可以敲。",finds:["第一朵：軟軟的，還留著搗杵的印子。","第二朵：上面貼著 OK 繃。是麻糬小時候搗壞的那一朵。","第三朵：雲裡藏著一張紙條——「不准吃」。","第四朵：被毛球咬了一口，邊邊缺了一角。","第五朵：最後一朵。雲朵星的天空，又有雲了。"],after:[{who:"mochi",text:"……雲回來了。真的回來了。"},{who:"mochi",text:"我們家世世代代把雲搗成麻糬。我手太笨，才離家去當海盜。"},{who:"mochi",text:"可是家裡的雲開始散掉的時候，我還是回來了。"},{who:"mochi",text:"……要吃麻糬嗎？剛搗好的。"},{who:"guagua",text:"不吃，我在節食。"},{who:"mochi",text:"傭兵，他是不是每次都這樣講，然後吃掉三個？"},{who:"liuli",text:"好感人喵～那星髓可以還我們了嗎？"}],question:"麻糬為什麼要偷星髓？出示證據！",clues:[{icon:"☁️",name:"被黏住的雲",desc:"每一朵雲的邊邊，都用星髓的光黏著。",correct:!0,reply:"她不是想要星髓，她是想留住家裡的雲。現在雲回來了，星髓就不需要了。"},{icon:"🔨",name:"麻糬的搗杵",desc:"握柄上全是 OK 繃。",reply:"呱呱：「這只能證明她的手真的很笨……」"},{icon:"✨",name:"閃亮的細毛",desc:"會發光的細毛，沾在每一朵被吃掉的雲旁邊。",reply:"呱呱：「這個很奇怪，但不是她偷星髓的理由。先收好。」"}],cleared:[{who:"mochi",text:"哼。雲都回來了，我還留著它幹嘛。……拿去。"},{who:"mochi",text:"聽好了，這是我「給」妳的，不是被搶走的。"},{who:"sys",text:"獲得了【雲朵星髓】。抖抖把它收進袋子裡。",fx:"flash"},{who:"liuli",text:"好耶！第一顆！傭兵好厲害喵！"},{who:"liuli",text:"快快快，下一站，甜點星！"}],evidence:{icon:"✨",name:"閃亮的細毛",desc:"在雲朵星發現。毛球經過的地方都有。"}},{id:2,name:"甜點星",color:"#f3b7cb",essence:"甜點星髓",pirate:"nuonuo",charge:"偷走甜點星的星髓",code:"CANDY",short:"3HP8",x:70,y:66,hint:"{{HINT_2：往第二個地點的提示}}",arrive:[{who:"sys",text:"甜點星。巨大的糖果工廠一動也不動，滾輪停了。"},{who:"liuli",text:"海盜諾諾！星髓就插在那台機器上喵！"},{who:"nuonuo",text:"（嘴裡塞滿）唔唔唔！不能拔！拔了工廠就沒電了！"},{who:"guagua",text:"一群毛球從管線裡湧出來了！還長得像蛇、老虎跟熊？！諾諾要把滾輪重新轉起來——萱寶，用拉糖畫一道牆，幫他擋住！"}],gameTitle:"修好甜點星",gameBrief:"用手指畫一條拉糖線，擋住蛇球、虎球跟熊球，保護諾諾。先畫好，再放它們進來，不用急。",after:[{who:"nuonuo",text:"轉了！我做的引擎接上了，滾輪自己轉起來了！"},{who:"nuonuo",text:"我從小就在那個滾輪裡跑。整座工廠的電，都是我跑出來的。"},{who:"nuonuo",text:"我離開，是因為我想「做」引擎，不想「當」引擎。結果我一走，工廠就停了。"},{who:"nuonuo",text:"後面那兩隻是我的工人。一隻整天跑滾輪，一隻整天偷吃糖，睡覺還倒栽蔥。薪水都是圓球麥片。"},{who:"nuonuo",text:"滾輪停太久，底下積了一堆……那個。"},{who:"guagua",text:"大便就大便。這個我們家每天都在清，專業的。"},{who:"liuli",text:"那現在工廠好了，星髓——"}],question:"諾諾為什麼要偷星髓？出示證據！",clues:[{icon:"🔧",name:"有牙印的扳手",desc:"確實是諾諾咬過的。",reply:"這只能證明他修東西的時候很用力。"},{icon:"🔋",name:"插在機器上的星髓",desc:"被當成電池，接了十七條電線。",correct:!0,reply:"他把星髓當成工廠的電池。滾輪重新轉起來，就不需要了。"},{icon:"🍬",name:"臉頰裡的糖果",desc:"一共四十七顆。",reply:"諾諾：「這、這是我的私人庫存！」"}],cleared:[{who:"nuonuo",text:"工廠有電了，這個還妳們！（從機器上拔下來，順手擦了擦）"},{who:"sys",text:"獲得了【甜點星髓】。有一點黏黏的。",fx:"flash"},{who:"guagua",text:"管線上也沾著那種發亮的細毛……"},{who:"liuli",text:"第二顆！別管什麼毛了，下一個，閃電星喵！"}],evidence:{icon:"✨",name:"管線上的細毛",desc:"在甜點星發現。跟雲朵星的一樣。"}},{id:3,name:"閃電星",color:"#39a9a3",essence:"閃電星髓",pirate:"changchang",charge:"偷走閃電星的星髓",code:"THUNDER",short:"9TQ4",x:30,y:50,hint:"{{HINT_3：往第三個地點的提示}}",arrive:[{who:"sys",text:"閃電星。雷聲不斷，小鎮卻一盞燈也沒有。"},{who:"doudou",text:"汪……汪嗚！（一聽到雷聲，整隻躲到妳背後）",fx:"shake"},{who:"changchang",text:"啊，客人！要吃麵包嗎？欸？通緝？我？"},{who:"liuli",text:"星髓在他的烤箱裡發光喵！"},{who:"changchang",text:"暴風把我圍巾上的六塊彩色補丁吹走了。沒有補丁，它接不住閃電。"},{who:"guagua",text:"暴風雨快打到小鎮了！六塊補丁，六個顏色，就掉在附近——萱寶，把它們找出來！"}],gameTitle:"修好閃電星",gameBrief:"在附近找出六塊彩色的補丁。找到一塊，就把它貼近鏡頭，讓顏色填滿探測器的圈圈，它就會縫回圍巾上。",after:[{who:"changchang",text:"六塊都回來了！補好的圍巾，閃電就能接進鎮上了。"},{who:"changchang",text:"小鎮停電很久了。大家沒有燈，至少還有熱麵包。"},{who:"doudou",text:"汪！汪汪！（從妳背後衝出來，撲上去）",fx:"shake"},{who:"changchang",text:"抖抖？！是妳啊！以前打雷的時候，妳都躲在我的圍巾裡。"},{who:"guagua",text:"原來她是在這裡長大的。難怪這麼怕打雷。"},{who:"liuli",text:"敘舊等一下再敘喵。星髓、星髓！"}],question:"腸腸為什麼要偷星髓？出示證據！",clues:[{icon:"🧣",name:"補好的圍巾",desc:"用閃電星的羊毛織的，六塊彩色補丁還有一點電。",reply:"呱呱：「這是他弄丟的東西，不是他偷星髓的理由。」"},{icon:"🍞",name:"用星髓加熱的烤箱",desc:"裡面有一整盤麵包，要送給全鎮的。",correct:!0,reply:"他用星髓點烤箱，餵飽沒有電的小鎮。現在閃電接回來了，星髓就不需要了。"},{icon:"🐾",name:"抖抖的腳印",desc:"繞著腸腸轉了十二圈。",reply:"這只能證明抖抖很開心。"}],cleared:[{who:"changchang",text:"燈亮了耶！那烤箱用閃電就好啦。來，這個還妳們，再送一條麵包。"},{who:"guagua",text:"辛苦的寶寶。六塊補丁，一塊都沒漏。"},{who:"sys",text:"獲得了【閃電星髓】。摸起來麻麻的。",fx:"flash"},{who:"liuli",text:"第三顆！一半了！下一站，下雨星喵！"},{who:"guagua",text:"……下雨星？"}],evidence:{icon:"⚡",name:"避雷針上的細毛",desc:"在閃電星發現。又是一樣的毛。"}},{id:4,name:"下雨星",color:"#a9b5ee",essence:"下雨星髓",pirate:"gugu",charge:"偷走下雨星的星髓",code:"RAIN",short:"5WD1",x:74,y:38,hint:"{{HINT_4：往第四個地點的提示}}",arrive:[{who:"sys",text:"下雨星。一顆只在夕陽時分才看得見的雨之星。現在，一滴雨也沒有。"},{who:"gugu",text:"咕……呱呱，你長高了。"},{who:"guagua",text:"……博士。通緝令上的海盜，是你？"},{who:"liuli",text:"星髓在天文台頂上當燈用喵！傭兵，快去拿！"},{who:"guagua",text:"他是把我養大的人。這一顆，我不搶。",fx:"shake"},{who:"sys",text:"呱呱的訊號中斷了。",fx:"static"},{who:"gugu",text:"孩子，別慌。天文台底下的雨井被毛球堵死了，雨回不了家。我只好把星髓點成燈塔，想跟別的星星借雨。"},{who:"gugu",text:"井裡的栓，只有從外面才拔得動。讓抖抖下去，妳在上面幫她拔。"}],gameTitle:"修好下雨星",gameBrief:"點一下金色的栓，把它拔掉。水、岩漿、毒水都會照著自己的方式流。護送抖抖走到井底。",after:[{who:"gugu",text:"那孩子是跟著一場青蛙雨掉下來的，還是蝌蚪，摔進我的天文台。"},{who:"gugu",text:"他學星星，是為了找自己從哪裡來。"},{who:"liuli",text:"博士博士，雨回來了，燈塔用不到了喵？"}],question:"咕咕博士為什麼要偷星髓？出示證據！",clues:[{icon:"🪣",name:"井裡的大毛球",desc:"把泉眼堵死的大傢伙。身上黏著閃亮的細毛。",reply:"這是雨回不了家的原因，不是他拿星髓的用途。"},{icon:"💡",name:"天文台頂的燈",desc:"星髓被裝在燈罩裡，朝著天空一閃一閃。",correct:!0,reply:"他把星髓當成燈塔，想從別的星星借雨回來。現在泉眼通了，下雨星有自己的雨了。"},{icon:"🐸",name:"井壁上的蝌蚪塗鴉",desc:"歪歪扭扭的星座，旁邊寫著「我家」。",reply:"咕咕博士：「咕……這個不能當證據，這個是寶物。」"}],cleared:[{who:"sys",text:"下雨了。",fx:"flash"},{who:"guagua",text:"……開完會囉。"},{who:"guagua",text:"好啦，不是開會。我說不搶，是真的。可是走到一半，看到一個影子跟著妳，就追過去了。沒追上。"},{who:"guagua",text:"{{GEORGE_LINE_4：我以前一直在找自己從哪裡來。現在我只想知道妳要去哪裡。}}"},{who:"gugu",text:"咕。拿去吧。不是給委託人，是給這位傭兵。"},{who:"sys",text:"獲得了【下雨星髓】。"},{who:"liuli",text:"第四顆……還差兩顆。（她舔了舔嘴巴）"}],evidence:{icon:"🪣",name:"大毛球身上的細毛",desc:"在下雨星的井底發現。"}},{id:5,name:"小夜燈星",color:"#96557c",essence:"小夜燈星髓",pirate:"piaopiao",charge:"偷走小夜燈星的星髓",code:"EMBER",short:"2LX6",x:28,y:24,hint:"{{HINT_5：往餐廳的提示}}",arrive:[{who:"sys",text:"小夜燈星。這裡不是星球，是一顆熄滅的恆星留下的餘燼。"},{who:"liuli",text:"第五名海盜，幽靈小狐，飄飄！星髓被她抱在懷裡喵！"},{who:"piaopiao",text:"……（張開嘴，卻沒有聲音）"},{who:"sys",text:"飄飄轉身飄進一棟小屋。門，自己關上了。",fx:"shake"},{who:"guagua",text:"好暗。好像我們去過的那個夜間動物園。希望這裡也一樣，沒有獅子。"},{who:"guagua",text:"……這屋子在鬧鬼吧。萱寶，妳先請。我、我幫妳顧後面。"}],gameTitle:"小夜燈星的鬼屋",gameBrief:"點一點屋子裡的東西，四處找線索。把五盞小夜燈全部點亮，看看飄飄到底在守著什麼。",after:[{who:"piaopiao",text:"……（她看著重新發光的餘燼，尾巴尖亮了一下）"},{who:"guagua",text:"全家福上有三隻小狐。現在，只剩她一隻守在這裡。"},{who:"liuli",text:"餘燼亮了耶！那她抱著的那顆——"}],question:"飄飄為什麼要偷星髓？出示證據！",clues:[{icon:"🦊",name:"飄飄的尾巴",desc:"尾巴尖有一點點狐火。",reply:"呱呱：「那是她自己的光，很小，不夠照亮這裡。」"},{icon:"🕯️",name:"被抱著的星髓",desc:"她把星髓當成小夜燈，放在餘燼旁邊。",correct:!0,reply:"她只是不想讓家完全暗掉。現在餘燼自己亮了，小夜燈就不需要了。"},{icon:"✨",name:"五顆星球的細毛",desc:"每一顆星球都有。到底是誰的？",reply:"呱呱：「這個我也很在意……但它不是飄飄的理由。先收好。」"}],cleared:[{who:"piaopiao",text:"……（她把星髓輕輕放進妳的手心）"},{who:"sys",text:"獲得了【小夜燈星髓】。",fx:"flash"},{who:"liuli",text:"五顆！只剩最後一顆了喵！快，驚喜星！"},{who:"guagua",text:"（小聲）萱寶……那個腳印，妳有看到嗎？"}],evidence:{icon:"🐾",name:"沒有重量的腳印",desc:"在小夜燈星發現。旁邊有閃亮的細毛。"}},{id:6,name:"驚喜星",color:"#8f9bdc",essence:"驚喜星髓",pirate:"miaomiao",charge:"偷走驚喜星的星髓",code:"BLUE",short:"8RF3",x:68,y:12,hint:"（不用移動。這顆星球，會自己過來。）",arrive:[{who:"sys",text:"驚喜星。沒有人能飛到這裡——是它，飄到了妳面前。"},{who:"guagua",text:"上次去這麼難到的地方，我們轉了兩次機。這次它自己過來，省多了。"},{who:"liuli",text:"最後一名海盜！星髓就在牠肚子底下喵！"},{who:"miaomiao",text:"……喵。（打了一個很長的呵欠）這顆星太冷了。星髓一離開肚子，就會結冰。"},{who:"miaomiao",text:"我聽說了。妳們把五顆星球都修好了，天也暖了。那這顆，我不用孵了。"},{who:"miaomiao",text:"是「海盜王」叫我們把星髓挖出來的。說這樣就能救家。……我們沒人見過海盜王，只聽過聲音。"},{who:"miaomiao",text:"拿去。妳不用開口，我本來就要給妳。"},{who:"sys",text:"獲得了【驚喜星髓】。六顆星髓，都在抖抖的袋子裡了。",fx:"flash"}],gameTitle:"最終決戰",gameBrief:"按住螢幕拖動星塵號，子彈會自動發射。被碰到也沒關係——撐下去，海盜們會趕來幫忙！",after:[],question:"",clues:[],cleared:[],evidence:{icon:"📜",name:"六張通緝令",desc:"每一張的簽發人，都是琉璃。"}}],Ei={tips:["咕。點金色的栓把它拔掉。先讓水把岩漿澆成石頭，再拔粉紅色的栓放抖抖下去。","鯊魚球和章魚球會撲向抖抖。牠們長得像海裡的東西，其實是毛做的，一樣怕水，也怕燙。寶石藏在岩漿底下，要不要拿，妳決定。","下面那池是毒水。水可以把毒沖淡，可是水被岩漿擋住了。想想先拔哪一根。","地板中間有排水孔，一路通到井底。倒下去的東西，會落在井底那傢伙頭上。","就是牠堵住了泉眼！手邊能倒的全倒在牠頭上。抖抖先別下去。上一層那根栓，現在還拔得到。"],hurt:"抖抖嚇得跳回原位了。這一層重來一次。",later:"那一根在更下面。先顧好抖抖這一層。",flee:"小傢伙逃走了！",stuck:"咕，卡住了嗎？按右下角的「這層重來」。",retry:"↺ 這層重來",win:"泉水湧出來了。雨，找到回家的路了。"},Sn={rooms:{hall:"玄關",parlour:"客廳",kitchen:"廚房",attic:"閣樓"},start:"屋子裡黑漆漆的。門在背後「喀」一聲鎖上了。",t:{mat:"門口的地墊，有一角鼓鼓的。掀開來……底下壓著一把小鑰匙。",matDone:"地墊。底下已經沒有東西了。",clock:"掛鐘停在 3 點 15 分。鐘擺偶爾抖一下，像是有人在憋氣。",portrait:["三隻小狐的全家福。","……剛才，牠們的眼睛是不是動了一下？","最小的那隻抱著一盞小夜燈。牠在看妳。"],stairsDark:"樓梯上面一片漆黑。抖抖咬住妳的褲管不肯走。先讓這裡亮一點吧。",lampCold:"一盞小夜燈，冷冷的。要是有火就好了。",lampLit:"小夜燈亮著。一顆火星飄了出來，往客廳的方向飛去。",lampOn:"暖暖的光。影子都縮回角落裡了。",lampDry:"這盞燈的油乾了。光有火柴，點不起來。",lampOiled:"加好油了。可是還沒有火。",ember:"壁爐裡有一顆熄掉的餘燼。摸起來，還有一點點溫。",drawerLocked:"抽屜鎖著。鎖孔很小。",drawerOpen:"鑰匙轉開了抽屜。裡面有一盒火柴，還有半頁日記：「那個聲音說，把星髓挖出來，家就不會暗。可是那個聲音……沒有腳步聲。」",drawerDone:"抽屜空了。那半頁日記的字跡抖得很厲害。",box:"音樂盒，上面有個跳舞的小人。轉了轉發條，沒有聲音。底下少了一顆小齒輪。",boxWind:"把小齒輪裝回去，發條轉了三圈。叮叮咚咚……樓上傳來「喀噠」一聲。",boxDone:"音樂盒還在輕輕地響。是一首搖籃曲。",chair:"搖椅自己晃了一下。椅墊上，有一小撮閃亮的細毛。跟前四顆星球的一模一樣。",chairDone:"搖椅還在晃。明明沒有風。",window:"窗外什麼都沒有。……應該吧。",windowShadow:"窗外有個影子一閃而過。牠有尾巴，卻沒有發出一點聲音。",cabinet:"櫥櫃上掛著一個三位數的鎖。鎖的背面刻著一個小小的時鐘。",cabinetOpen:"鎖開了。裡面有一小罐燈油。",cabinetDone:"櫥櫃空了。門板後面有一排爪痕，很舊了。",lockWrong:"鎖沒有開。",jar:"餅乾罐裡沒有餅乾，只有一顆小齒輪。誰會把這個藏在這裡？",jarDone:"空的餅乾罐。",flour:"灑了一地的麵粉上有一排貓腳印。很淺很淺，像是沒有重量的東西踩出來的。腳印走到牆邊，就不見了。",flourDone:"那排腳印還在。飄飄是狐狸，這不是她的。",wardrobe:"衣櫃在發抖。妳一靠近，它就安靜了。裡面有東西，可是它不想出來。",wardrobeDone:"衣櫃空了，門還開著一條縫。",bed:"小小的床。棉被掀開了一角，枕頭邊放著一張畫：三隻小狐，和一顆很亮的星星。",moon:"圓窗外面沒有月亮。這顆星星熄滅以後，天就一直是黑的。",lampB:"飄飄把懷裡的小夜燈遞到妳面前。這是最後一盞。",pwindow:"窗外的樹枝在晃。可是，沒有風。",painting:"一幅畫：月亮底下的小屋，窗戶是亮的。這顆星星，以前有月亮。",shelf:"架上兩個玻璃罐，一罐餅乾，一罐方糖。放了很久很久了。",pans:"平底鍋、湯勺、砧板，掛得整整齊齊。……砧板剛剛是不是晃了一下？",basket:"籃子裡是木炭，鐵罐裡是麵粉。麵粉罐的蓋子沒有蓋好。",beam:"屋樑上的蜘蛛網，連蜘蛛都搬走了。",toybox:"玩具箱。最上面是一隻布做的小狐，耳朵被抱到起毛球了。"},fox:[{who:"sys",text:"衣櫃的門開了一條縫。一條發著微光的尾巴，慢慢露了出來。"},{who:"piaopiao",text:"……（她抱著一盞小夜燈飄出來，耳朵壓得低低的）"},{who:"guagua",text:"鬧鬼的原來就是她。……不對，她是在躲。萱寶，她在躲誰？"},{who:"piaopiao",text:"……（她把懷裡那盞小夜燈，慢慢遞到妳面前）"}],hints:{key:"門口那塊地墊，是不是鼓鼓的？",matches:"那把鑰匙很小。客廳的抽屜，鎖孔也很小。",hall:"有火柴了。先把玄關的小夜燈點起來。",kitchen:"廚房桌上也有一盞燈。",atticA:"玄關亮了，抖抖敢上樓了。閣樓也有燈。",oil:"櫥櫃的鎖是三個數字，旁邊刻著時鐘。玄關的鐘停在幾點幾分？",parlour:"客廳壁爐上那盞燈，要先加油，再點火。",crank:"廚房桌上那個粉紅色的餅乾罐，搖起來有聲音。",box:"小齒輪找到了。客廳的音樂盒，轉轉看。",fox:"樓上的衣櫃安靜下來了。去看看。",lampB:"點一下飄飄，幫她把懷裡那盞燈點亮。"},hintBtn:"問呱呱",count:"小夜燈",end:"五顆火星鑽進壁爐。餘燼，自己亮起來了。"},Lo=[{who:"liuli",text:"六顆。都從星球裡挖出來了，而且每一顆，都是自願交出來的。"},{who:"liuli",text:"謝謝妳，傭兵。星髓搶不走，只能被「給」。所以我需要海盜去挖，再需要妳去收。",fx:"shake"},{who:"miaomiao",text:"……這個聲音。"},{who:"liuli",text:"妳們不是一直想知道海盜王是誰嗎？是我呀，喵。",fx:"flash"},{who:"guagua",text:"萱寶，退後！"},{who:"liuli",text:"我沒有身體，拿不動星髓。可是，拿著星髓的小狗——我拿得動。"},{who:"doudou",text:"汪？",fx:"shake"},{who:"boss",text:"汪哈哈哈哈！六顆星髓的力量，都是海盜王的了！",fx:"flash"},{who:"mochi",text:"海盜公會，全員集合！這次，我們站在傭兵這邊！"}],ko={cameos:[{shot:"☁️",lines:["雲牆！誰准妳欺負我的船員！","再來一道雲牆！船長我還沒打夠！"]},{shot:"🍬",lines:["滾輪衝擊——！吃我的糖果彈！","工廠重新開工！糖果彈第二批！"]},{shot:"🍞",lines:["麵包出爐囉～小心燙喔！","閃電圍巾～啊，纏到自己了。"]},{shot:"⭐",lines:["咕。星雨，落下。","咕。孩子，站穩。"]},{shot:"🔥",lines:["……（狐火，飄過去）","……（把小夜燈舉得高高的）"]},{shot:"🐾",lines:["喵。懶懶一掌。……好累。","喵。再一掌。就一掌。"]}],question:"護盾擋住了所有攻擊！它是用什麼做的？出示證據！",clues:[{icon:"📜",name:"六張通緝令",desc:"每一張的簽發人，都是琉璃。",reply:"呱呱：「這證明她騙了我們，但打不破護盾。」"},{icon:"✨",name:"閃亮的細毛",desc:"五顆星球上都有。跟她身上掉下來的一模一樣。",correct:!0,reply:"護盾是用偷來的顏色做的——那些細毛，就是從她身上掉下來的！"},{icon:"🔔",name:"抖抖的鈴鐺",desc:"還在響。抖抖還在裡面。",reply:"抖抖：「汪！」……她聽得到，可是護盾還在。"}]},tE=[{who:"sys",text:"光芒散去。偷來的顏色，一片一片從她身上剝落。",fx:"flash"},{who:"doudou",text:"汪？（搖尾巴）"},{who:"wisp",text:"……不要看我。"},{who:"wisp",text:"我沒有身體。從來沒有。我以為有了六顆星髓的力量，就能做一個出來。"},{who:"wisp",text:"所以我放毛球去咬星球，再騙海盜把星髓挖出來……對不起。"},{who:"guagua",text:"那些毛球……全都是妳掉的毛。"},{who:"piaopiao",text:"……（飄飄飄到她身邊，看著妳）"},{who:"guagua",text:"飄飄說：沒有身體是什麼感覺，她知道。"},{who:"sys",text:"六顆星髓從袋子裡飄了出來，停在妳面前。"}],Io={prompt:"要用六顆星髓的力量，給琉璃一個真正的身體嗎？",yes:"給她",no:"不給"},nE=[{who:"sys",text:"妳舉起袋子。六顆星髓，一起亮了起來。",fx:"flash"}],iE=[{who:"sys",text:"妳把袋子收了起來。"},{who:"miaomiao",text:"……喵。（喵喵打了個呵欠，一掌把袋子拍倒了）"},{who:"sys",text:"六顆星髓滾了出來，自己亮了。它們本來就不是誰的東西——要給誰，它們自己決定。",fx:"flash"}],rE=[{who:"sys",text:"光裡走出來一隻貓。黑色的背，白色的肚子，四隻白襪子。",fx:"flash"},{who:"tux",text:"……黑的，跟白的？我吃了那麼多顏色，結果是黑白的？"},{who:"tux",text:"（低頭看了看自己的爪子）……有重量。我有重量了。"},{who:"sys",text:"六顆星髓，各自飛回了自己的星球。",fx:"flash"},{who:"mochi",text:"（撕掉最後一張通緝令）海盜王是吧？降級。第七號船員，試用期。工作內容：把妳自己掉的毛掃乾淨。"}],kt={intro:[{who:"sys",text:"六顆星球，全部恢復了顏色。",fx:"flash"},{who:"guagua",text:"回船艙吧，船長。大家好像偷偷準備了什麼。"}],help:"拖曳畫面可以轉頭。點地板走過去，點船員跟他說話。",count:"和大家說說話",talks:{mochi:[{who:"mochi",text:"萱寶，生日快樂！船長的位子今天讓給妳坐。只有今天！"},{who:"mochi",text:"對了，公會還有最後一張通緝令。通緝：呱呱。罪名：已讀不回，還有，浪漫絕緣體。"},{who:"mochi",text:"這一張要不要撕，妳自己決定。哼。"}],nuonuo:[{who:"nuonuo",text:"生日快樂！臉頰裡的糖果分妳一半！"},{who:"nuonuo",text:"還有圓球麥片。我藏了一整罐，誰都不給，只給妳。"}],changchang:[{who:"changchang",text:"生日快樂～蛋糕出爐囉！"},{who:"changchang",text:"本來想做臘腸炒飯口味的，被全船投票否決了。好可惜喔。"}],gugu:[{who:"gugu",text:"咕。生日快樂，孩子。"},{who:"gugu",text:"我看了一輩子星星。今天最亮的那一顆，不在天上。"}],piaopiao:[{who:"piaopiao",text:"……（生日快樂）"},{who:"piaopiao",text:"……（她把小夜燈舉高了一點，讓妳的臉亮亮的）"}],miaomiao:[{who:"miaomiao",text:"喵。生日快樂。"},{who:"miaomiao",text:"禮物？我把全船最暖的那塊地板讓給妳了。……算了，人類不懂。"}],tux:[{who:"tux",text:"……生日快樂。喵。（蹭了一下妳的手）"},{who:"tux",text:"以後掉的毛，我自己掃。……大部分。哼。"}],doudou:[{who:"doudou",text:"汪汪汪！！",fx:"shake"},{who:"sys",text:"抖抖在妳腳邊轉了十二圈，然後一屁股坐在妳的鞋子上。"}]},guaguaEarly:[{who:"guagua",text:"先去跟大家打聲招呼。我在這裡等妳，不會已讀不回。"}],guaguaReady:"大家都說完了。呱呱好像有話要說。",guaguaFinal:[{who:"guagua",text:"報告船長。六顆星髓都回家了，委託完成。"},{who:"guagua",text:"可是我還欠妳一樣東西。妳以前說過，想夢到漂亮的東西，還有可愛的鼠寶。"},{who:"guagua",text:"鼠寶家裡有了。漂亮的東西……我想了很久。"},{who:"tux",text:"……等一下。喉嚨、喉嚨怪怪的——",fx:"shake"}],giftLast:[{who:"guagua",text:"{{LOVE_LINE：生日快樂，萱寶。}}"}],cake:"腸腸烤的生日蛋糕。蠟燭插得歪歪的，可是每一根都點著。",window:"窗外，六顆星球都亮著。"},sE=[...kt.intro,...Object.values(kt.talks).flat(),...kt.guaguaFinal],oE="呱呱有東西要親手交給妳。抬頭看看他吧。",t0={1:{title:"搗麻糬大賽",brief:"二對一！你們兩支杵搗同一個臼：一人一下，輪流點自己那邊的「搗！」。同時下去會撞在一起。比麻糬先搗滿二十下。",winTip:"搗完了！二比一，贏得漂亮。",at:0,before:[{who:"mochi",text:"等一下。海盜的規矩：東西不能白給。跟我比搗麻糬，贏了才拿得走！"},{who:"guagua",text:"她一個，我們兩個。萱寶，手機放中間，我們一起上。"}],win:[{who:"mochi",text:"……輸了。兩個人一起搗，是比較快啦。"}]},2:{title:"搶糖果",brief:"二對一！糖果冒出來就點掉。諾諾會從上面跑下來搶，要比他快。左邊兩排萱寶顧，右邊兩排呱呱顧。",winTip:"搶贏了！諾諾的臉頰今天比較扁。",at:0,before:[{who:"nuonuo",text:"還妳們可以，先比一場！搶糖果，誰搶得多誰贏。先說好，我嘴巴很大。"},{who:"guagua",text:"我在節食，所以我只搶不吃。萱寶，上！"}],win:[{who:"nuonuo",text:"（嘴裡只塞了一半）唔……妳們兩個手好快。"}]},3:{title:"搶麵包",brief:"二對一！四個人圍著一條麵包。烏雲越長越大，閃電一打下來就按「搶！」。太早出手會跌倒，重來就好。",winTip:"麵包到手！比閃電還快。",at:0,before:[{who:"changchang",text:"要拿星髓呀？那先陪我玩一下嘛！大家圍一圈，閃電一打下來，看誰先搶到麵包。"},{who:"guagua",text:"他手上還拿著麵包耶。萱寶，這場穩了。"}],win:[{who:"changchang",text:"哎呀，我捨不得放下麵包，慢了一點。妳們贏啦！"}]},4:{title:"接雨大賽",brief:"二對一！手指按住自己那一半，左右拖水桶接雨。博士也會飛來飛去搶雨滴。先接滿十五滴。",winTip:"水桶滿了！博士的眼鏡全是水。",at:4,before:[{who:"gugu",text:"咕。雨剛回來，第一桶雨最甜。誰接得多，星髓就歸誰。"},{who:"guagua",text:"博士，你會飛，這樣不公平吧？……萱寶，左邊交給妳，右邊我來。"}],win:[{who:"gugu",text:"咕。兩個桶子，是比一個桶子裝得多。"}]},5:{title:"狐火乒乓",brief:"二對一！飄飄把狐火打過來，你們把它彈回去。按住自己那一半左右拖：左邊萱寶守，右邊呱呱守。漏接一球她得一分，先拿五分的贏。",winTip:"五比幾？反正贏了！飄飄的狐火都打歪了。",at:0,before:[{who:"sys",text:"飄飄沒有馬上交出星髓。她尾巴一甩，一團狐火朝妳們飛過來。"},{who:"guagua",text:"哇！……她是要打乒乓？贏了才給。連幽靈都懂海盜的規矩。萱寶，左邊交給妳！"}],win:[{who:"piaopiao",text:"……（她輸了，尾巴尖卻亮了一下。好久沒有人陪她玩了）"}]}};var yl={exports:{}};(function(i,e){(function(n,r){i.exports=r()})(typeof self<"u"?self:nc,function(){return function(t){var n={};function r(s){if(n[s])return n[s].exports;var o=n[s]={i:s,l:!1,exports:{}};return t[s].call(o.exports,o,o.exports,r),o.l=!0,o.exports}return r.m=t,r.c=n,r.d=function(s,o,a){r.o(s,o)||Object.defineProperty(s,o,{configurable:!1,enumerable:!0,get:a})},r.n=function(s){var o=s&&s.__esModule?function(){return s.default}:function(){return s};return r.d(o,"a",o),o},r.o=function(s,o){return Object.prototype.hasOwnProperty.call(s,o)},r.p="",r(r.s=3)}([function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=function(){function o(a,x){this.width=x,this.height=a.length/x,this.data=a}return o.createEmpty=function(a,x){return new o(new Uint8ClampedArray(a*x),a)},o.prototype.get=function(a,x){return a<0||a>=this.width||x<0||x>=this.height?!1:!!this.data[x*this.width+a]},o.prototype.set=function(a,x,l){this.data[x*this.width+a]=l?1:0},o.prototype.setRegion=function(a,x,l,c,d){for(var u=x;u<x+c;u++)for(var h=a;h<a+l;h++)this.set(h,u,!!d)},o}();n.BitMatrix=s},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(2);function o(x,l){return x^l}n.addOrSubtractGF=o;var a=function(){function x(l,c,d){this.primitive=l,this.size=c,this.generatorBase=d,this.expTable=new Array(this.size),this.logTable=new Array(this.size);for(var u=1,h=0;h<this.size;h++)this.expTable[h]=u,u=u*2,u>=this.size&&(u=(u^this.primitive)&this.size-1);for(var h=0;h<this.size-1;h++)this.logTable[this.expTable[h]]=h;this.zero=new s.default(this,Uint8ClampedArray.from([0])),this.one=new s.default(this,Uint8ClampedArray.from([1]))}return x.prototype.multiply=function(l,c){return l===0||c===0?0:this.expTable[(this.logTable[l]+this.logTable[c])%(this.size-1)]},x.prototype.inverse=function(l){if(l===0)throw new Error("Can't invert 0");return this.expTable[this.size-this.logTable[l]-1]},x.prototype.buildMonomial=function(l,c){if(l<0)throw new Error("Invalid monomial degree less than 0");if(c===0)return this.zero;var d=new Uint8ClampedArray(l+1);return d[0]=c,new s.default(this,d)},x.prototype.log=function(l){if(l===0)throw new Error("Can't take log(0)");return this.logTable[l]},x.prototype.exp=function(l){return this.expTable[l]},x}();n.default=a},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(1),o=function(){function a(x,l){if(l.length===0)throw new Error("No coefficients.");this.field=x;var c=l.length;if(c>1&&l[0]===0){for(var d=1;d<c&&l[d]===0;)d++;if(d===c)this.coefficients=x.zero.coefficients;else{this.coefficients=new Uint8ClampedArray(c-d);for(var u=0;u<this.coefficients.length;u++)this.coefficients[u]=l[d+u]}}else this.coefficients=l}return a.prototype.degree=function(){return this.coefficients.length-1},a.prototype.isZero=function(){return this.coefficients[0]===0},a.prototype.getCoefficient=function(x){return this.coefficients[this.coefficients.length-1-x]},a.prototype.addOrSubtract=function(x){var l;if(this.isZero())return x;if(x.isZero())return this;var c=this.coefficients,d=x.coefficients;c.length>d.length&&(l=[d,c],c=l[0],d=l[1]);for(var u=new Uint8ClampedArray(d.length),h=d.length-c.length,m=0;m<h;m++)u[m]=d[m];for(var m=h;m<d.length;m++)u[m]=s.addOrSubtractGF(c[m-h],d[m]);return new a(this.field,u)},a.prototype.multiply=function(x){if(x===0)return this.field.zero;if(x===1)return this;for(var l=this.coefficients.length,c=new Uint8ClampedArray(l),d=0;d<l;d++)c[d]=this.field.multiply(this.coefficients[d],x);return new a(this.field,c)},a.prototype.multiplyPoly=function(x){if(this.isZero()||x.isZero())return this.field.zero;for(var l=this.coefficients,c=l.length,d=x.coefficients,u=d.length,h=new Uint8ClampedArray(c+u-1),m=0;m<c;m++)for(var E=l[m],p=0;p<u;p++)h[m+p]=s.addOrSubtractGF(h[m+p],this.field.multiply(E,d[p]));return new a(this.field,h)},a.prototype.multiplyByMonomial=function(x,l){if(x<0)throw new Error("Invalid degree less than 0");if(l===0)return this.field.zero;for(var c=this.coefficients.length,d=new Uint8ClampedArray(c+x),u=0;u<c;u++)d[u]=this.field.multiply(this.coefficients[u],l);return new a(this.field,d)},a.prototype.evaluateAt=function(x){var l=0;if(x===0)return this.getCoefficient(0);var c=this.coefficients.length;if(x===1)return this.coefficients.forEach(function(u){l=s.addOrSubtractGF(l,u)}),l;l=this.coefficients[0];for(var d=1;d<c;d++)l=s.addOrSubtractGF(this.field.multiply(x,l),this.coefficients[d]);return l},a}();n.default=o},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(4),o=r(5),a=r(11),x=r(12);function l(u){var h=x.locate(u);if(!h)return null;for(var m=0,E=h;m<E.length;m++){var p=E[m],f=a.extract(u,p),F=o.decode(f.matrix);if(F)return{binaryData:F.bytes,data:F.text,chunks:F.chunks,version:F.version,location:{topRightCorner:f.mappingFunction(p.dimension,0),topLeftCorner:f.mappingFunction(0,0),bottomRightCorner:f.mappingFunction(p.dimension,p.dimension),bottomLeftCorner:f.mappingFunction(0,p.dimension),topRightFinderPattern:p.topRight,topLeftFinderPattern:p.topLeft,bottomLeftFinderPattern:p.bottomLeft,bottomRightAlignmentPattern:p.alignmentPattern}}}return null}var c={inversionAttempts:"attemptBoth"};function d(u,h,m,E){E===void 0&&(E={});var p=c;Object.keys(p||{}).forEach(function(D){p[D]=E[D]||p[D]});var f=p.inversionAttempts==="attemptBoth"||p.inversionAttempts==="invertFirst",F=p.inversionAttempts==="onlyInvert"||p.inversionAttempts==="invertFirst",C=s.binarize(u,h,m,f),g=C.binarized,M=C.inverted,y=l(F?M:g);return!y&&(p.inversionAttempts==="attemptBoth"||p.inversionAttempts==="invertFirst")&&(y=l(F?g:M)),y}d.default=d,n.default=d},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0),o=8,a=24;function x(d,u,h){return d<u?u:d>h?h:d}var l=function(){function d(u,h){this.width=u,this.data=new Uint8ClampedArray(u*h)}return d.prototype.get=function(u,h){return this.data[h*this.width+u]},d.prototype.set=function(u,h,m){this.data[h*this.width+u]=m},d}();function c(d,u,h,m){if(d.length!==u*h*4)throw new Error("Malformed data passed to binarizer.");for(var E=new l(u,h),p=0;p<u;p++)for(var f=0;f<h;f++){var F=d[(f*u+p)*4+0],C=d[(f*u+p)*4+1],g=d[(f*u+p)*4+2];E.set(p,f,.2126*F+.7152*C+.0722*g)}for(var M=Math.ceil(u/o),y=Math.ceil(h/o),D=new l(M,y),T=0;T<y;T++)for(var _=0;_<M;_++){for(var v=0,L=1/0,I=0,f=0;f<o;f++)for(var p=0;p<o;p++){var w=E.get(_*o+p,T*o+f);v+=w,L=Math.min(L,w),I=Math.max(I,w)}var U=v/Math.pow(o,2);if(I-L<=a&&(U=L/2,T>0&&_>0)){var O=(D.get(_,T-1)+2*D.get(_-1,T)+D.get(_-1,T-1))/4;L<O&&(U=O)}D.set(_,T,U)}var H=s.BitMatrix.createEmpty(u,h),G=null;m&&(G=s.BitMatrix.createEmpty(u,h));for(var T=0;T<y;T++)for(var _=0;_<M;_++){for(var V=x(_,2,M-3),ue=x(T,2,y-3),v=0,ie=-2;ie<=2;ie++)for(var q=-2;q<=2;q++)v+=D.get(V+ie,ue+q);for(var Be=v/25,ie=0;ie<o;ie++)for(var q=0;q<o;q++){var p=_*o+ie,f=T*o+q,we=E.get(p,f);H.set(p,f,we<=Be),m&&G.set(p,f,!(we<=Be))}}return m?{binarized:H,inverted:G}:{binarized:H}}n.binarize=c},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0),o=r(6),a=r(9),x=r(10);function l(g,M){for(var y=g^M,D=0;y;)D++,y&=y-1;return D}function c(g,M){return M<<1|g}var d=[{bits:21522,formatInfo:{errorCorrectionLevel:1,dataMask:0}},{bits:20773,formatInfo:{errorCorrectionLevel:1,dataMask:1}},{bits:24188,formatInfo:{errorCorrectionLevel:1,dataMask:2}},{bits:23371,formatInfo:{errorCorrectionLevel:1,dataMask:3}},{bits:17913,formatInfo:{errorCorrectionLevel:1,dataMask:4}},{bits:16590,formatInfo:{errorCorrectionLevel:1,dataMask:5}},{bits:20375,formatInfo:{errorCorrectionLevel:1,dataMask:6}},{bits:19104,formatInfo:{errorCorrectionLevel:1,dataMask:7}},{bits:30660,formatInfo:{errorCorrectionLevel:0,dataMask:0}},{bits:29427,formatInfo:{errorCorrectionLevel:0,dataMask:1}},{bits:32170,formatInfo:{errorCorrectionLevel:0,dataMask:2}},{bits:30877,formatInfo:{errorCorrectionLevel:0,dataMask:3}},{bits:26159,formatInfo:{errorCorrectionLevel:0,dataMask:4}},{bits:25368,formatInfo:{errorCorrectionLevel:0,dataMask:5}},{bits:27713,formatInfo:{errorCorrectionLevel:0,dataMask:6}},{bits:26998,formatInfo:{errorCorrectionLevel:0,dataMask:7}},{bits:5769,formatInfo:{errorCorrectionLevel:3,dataMask:0}},{bits:5054,formatInfo:{errorCorrectionLevel:3,dataMask:1}},{bits:7399,formatInfo:{errorCorrectionLevel:3,dataMask:2}},{bits:6608,formatInfo:{errorCorrectionLevel:3,dataMask:3}},{bits:1890,formatInfo:{errorCorrectionLevel:3,dataMask:4}},{bits:597,formatInfo:{errorCorrectionLevel:3,dataMask:5}},{bits:3340,formatInfo:{errorCorrectionLevel:3,dataMask:6}},{bits:2107,formatInfo:{errorCorrectionLevel:3,dataMask:7}},{bits:13663,formatInfo:{errorCorrectionLevel:2,dataMask:0}},{bits:12392,formatInfo:{errorCorrectionLevel:2,dataMask:1}},{bits:16177,formatInfo:{errorCorrectionLevel:2,dataMask:2}},{bits:14854,formatInfo:{errorCorrectionLevel:2,dataMask:3}},{bits:9396,formatInfo:{errorCorrectionLevel:2,dataMask:4}},{bits:8579,formatInfo:{errorCorrectionLevel:2,dataMask:5}},{bits:11994,formatInfo:{errorCorrectionLevel:2,dataMask:6}},{bits:11245,formatInfo:{errorCorrectionLevel:2,dataMask:7}}],u=[function(g){return(g.y+g.x)%2===0},function(g){return g.y%2===0},function(g){return g.x%3===0},function(g){return(g.y+g.x)%3===0},function(g){return(Math.floor(g.y/2)+Math.floor(g.x/3))%2===0},function(g){return g.x*g.y%2+g.x*g.y%3===0},function(g){return(g.y*g.x%2+g.y*g.x%3)%2===0},function(g){return((g.y+g.x)%2+g.y*g.x%3)%2===0}];function h(g){var M=17+4*g.versionNumber,y=s.BitMatrix.createEmpty(M,M);y.setRegion(0,0,9,9,!0),y.setRegion(M-8,0,8,9,!0),y.setRegion(0,M-8,9,8,!0);for(var D=0,T=g.alignmentPatternCenters;D<T.length;D++)for(var _=T[D],v=0,L=g.alignmentPatternCenters;v<L.length;v++){var I=L[v];_===6&&I===6||_===6&&I===M-7||_===M-7&&I===6||y.setRegion(_-2,I-2,5,5,!0)}return y.setRegion(6,9,1,M-17,!0),y.setRegion(9,6,M-17,1,!0),g.versionNumber>6&&(y.setRegion(M-11,0,3,6,!0),y.setRegion(0,M-11,6,3,!0)),y}function m(g,M,y){for(var D=u[y.dataMask],T=g.height,_=h(M),v=[],L=0,I=0,w=!0,U=T-1;U>0;U-=2){U===6&&U--;for(var O=0;O<T;O++)for(var H=w?T-1-O:O,G=0;G<2;G++){var V=U-G;if(!_.get(V,H)){I++;var ue=g.get(V,H);D({y:H,x:V})&&(ue=!ue),L=c(ue,L),I===8&&(v.push(L),I=0,L=0)}}w=!w}return v}function E(g){var M=g.height,y=Math.floor((M-17)/4);if(y<=6)return x.VERSIONS[y-1];for(var D=0,T=5;T>=0;T--)for(var _=M-9;_>=M-11;_--)D=c(g.get(_,T),D);for(var v=0,_=5;_>=0;_--)for(var T=M-9;T>=M-11;T--)v=c(g.get(_,T),v);for(var L=1/0,I,w=0,U=x.VERSIONS;w<U.length;w++){var O=U[w];if(O.infoBits===D||O.infoBits===v)return O;var H=l(D,O.infoBits);H<L&&(I=O,L=H),H=l(v,O.infoBits),H<L&&(I=O,L=H)}if(L<=3)return I}function p(g){for(var M=0,y=0;y<=8;y++)y!==6&&(M=c(g.get(y,8),M));for(var D=7;D>=0;D--)D!==6&&(M=c(g.get(8,D),M));for(var T=g.height,_=0,D=T-1;D>=T-7;D--)_=c(g.get(8,D),_);for(var y=T-8;y<T;y++)_=c(g.get(y,8),_);for(var v=1/0,L=null,I=0,w=d;I<w.length;I++){var U=w[I],O=U.bits,H=U.formatInfo;if(O===M||O===_)return H;var G=l(M,O);G<v&&(L=H,v=G),M!==_&&(G=l(_,O),G<v&&(L=H,v=G))}return v<=3?L:null}function f(g,M,y){var D=M.errorCorrectionLevels[y],T=[],_=0;if(D.ecBlocks.forEach(function(ue){for(var ie=0;ie<ue.numBlocks;ie++)T.push({numDataCodewords:ue.dataCodewordsPerBlock,codewords:[]}),_+=ue.dataCodewordsPerBlock+D.ecCodewordsPerBlock}),g.length<_)return null;g=g.slice(0,_);for(var v=D.ecBlocks[0].dataCodewordsPerBlock,L=0;L<v;L++)for(var I=0,w=T;I<w.length;I++){var U=w[I];U.codewords.push(g.shift())}if(D.ecBlocks.length>1)for(var O=D.ecBlocks[0].numBlocks,H=D.ecBlocks[1].numBlocks,L=0;L<H;L++)T[O+L].codewords.push(g.shift());for(;g.length>0;)for(var G=0,V=T;G<V.length;G++){var U=V[G];U.codewords.push(g.shift())}return T}function F(g){var M=E(g);if(!M)return null;var y=p(g);if(!y)return null;var D=m(g,M,y),T=f(D,M,y.errorCorrectionLevel);if(!T)return null;for(var _=T.reduce(function(G,V){return G+V.numDataCodewords},0),v=new Uint8ClampedArray(_),L=0,I=0,w=T;I<w.length;I++){var U=w[I],O=a.decode(U.codewords,U.codewords.length-U.numDataCodewords);if(!O)return null;for(var H=0;H<U.numDataCodewords;H++)v[L++]=O[H]}try{return o.decode(v,M.versionNumber)}catch{return null}}function C(g){if(g==null)return null;var M=F(g);if(M)return M;for(var y=0;y<g.width;y++)for(var D=y+1;D<g.height;D++)g.get(y,D)!==g.get(D,y)&&(g.set(y,D,!g.get(y,D)),g.set(D,y,!g.get(D,y)));return F(g)}n.decode=C},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(7),o=r(8),a;(function(E){E.Numeric="numeric",E.Alphanumeric="alphanumeric",E.Byte="byte",E.Kanji="kanji",E.ECI="eci"})(a=n.Mode||(n.Mode={}));var x;(function(E){E[E.Terminator=0]="Terminator",E[E.Numeric=1]="Numeric",E[E.Alphanumeric=2]="Alphanumeric",E[E.Byte=4]="Byte",E[E.Kanji=8]="Kanji",E[E.ECI=7]="ECI"})(x||(x={}));function l(E,p){for(var f=[],F="",C=[10,12,14][p],g=E.readBits(C);g>=3;){var M=E.readBits(10);if(M>=1e3)throw new Error("Invalid numeric value above 999");var y=Math.floor(M/100),D=Math.floor(M/10)%10,T=M%10;f.push(48+y,48+D,48+T),F+=y.toString()+D.toString()+T.toString(),g-=3}if(g===2){var M=E.readBits(7);if(M>=100)throw new Error("Invalid numeric value above 99");var y=Math.floor(M/10),D=M%10;f.push(48+y,48+D),F+=y.toString()+D.toString()}else if(g===1){var M=E.readBits(4);if(M>=10)throw new Error("Invalid numeric value above 9");f.push(48+M),F+=M.toString()}return{bytes:f,text:F}}var c=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function d(E,p){for(var f=[],F="",C=[9,11,13][p],g=E.readBits(C);g>=2;){var M=E.readBits(11),y=Math.floor(M/45),D=M%45;f.push(c[y].charCodeAt(0),c[D].charCodeAt(0)),F+=c[y]+c[D],g-=2}if(g===1){var y=E.readBits(6);f.push(c[y].charCodeAt(0)),F+=c[y]}return{bytes:f,text:F}}function u(E,p){for(var f=[],F="",C=[8,16,16][p],g=E.readBits(C),M=0;M<g;M++){var y=E.readBits(8);f.push(y)}try{F+=decodeURIComponent(f.map(function(D){return"%"+("0"+D.toString(16)).substr(-2)}).join(""))}catch{}return{bytes:f,text:F}}function h(E,p){for(var f=[],F="",C=[8,10,12][p],g=E.readBits(C),M=0;M<g;M++){var y=E.readBits(13),D=Math.floor(y/192)<<8|y%192;D<7936?D+=33088:D+=49472,f.push(D>>8,D&255),F+=String.fromCharCode(o.shiftJISTable[D])}return{bytes:f,text:F}}function m(E,p){for(var f,F,C,g,M=new s.BitStream(E),y=p<=9?0:p<=26?1:2,D={text:"",bytes:[],chunks:[],version:p};M.available()>=4;){var T=M.readBits(4);if(T===x.Terminator)return D;if(T===x.ECI)M.readBits(1)===0?D.chunks.push({type:a.ECI,assignmentNumber:M.readBits(7)}):M.readBits(1)===0?D.chunks.push({type:a.ECI,assignmentNumber:M.readBits(14)}):M.readBits(1)===0?D.chunks.push({type:a.ECI,assignmentNumber:M.readBits(21)}):D.chunks.push({type:a.ECI,assignmentNumber:-1});else if(T===x.Numeric){var _=l(M,y);D.text+=_.text,(f=D.bytes).push.apply(f,_.bytes),D.chunks.push({type:a.Numeric,text:_.text})}else if(T===x.Alphanumeric){var v=d(M,y);D.text+=v.text,(F=D.bytes).push.apply(F,v.bytes),D.chunks.push({type:a.Alphanumeric,text:v.text})}else if(T===x.Byte){var L=u(M,y);D.text+=L.text,(C=D.bytes).push.apply(C,L.bytes),D.chunks.push({type:a.Byte,bytes:L.bytes,text:L.text})}else if(T===x.Kanji){var I=h(M,y);D.text+=I.text,(g=D.bytes).push.apply(g,I.bytes),D.chunks.push({type:a.Kanji,bytes:I.bytes,text:I.text})}}if(M.available()===0||M.readBits(M.available())===0)return D}n.decode=m},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=function(){function o(a){this.byteOffset=0,this.bitOffset=0,this.bytes=a}return o.prototype.readBits=function(a){if(a<1||a>32||a>this.available())throw new Error("Cannot read "+a.toString()+" bits");var x=0;if(this.bitOffset>0){var l=8-this.bitOffset,c=a<l?a:l,d=l-c,u=255>>8-c<<d;x=(this.bytes[this.byteOffset]&u)>>d,a-=c,this.bitOffset+=c,this.bitOffset===8&&(this.bitOffset=0,this.byteOffset++)}if(a>0){for(;a>=8;)x=x<<8|this.bytes[this.byteOffset]&255,this.byteOffset++,a-=8;if(a>0){var d=8-a,u=255>>d<<d;x=x<<a|(this.bytes[this.byteOffset]&u)>>d,this.bitOffset+=a}}return x},o.prototype.available=function(){return 8*(this.bytes.length-this.byteOffset)-this.bitOffset},o}();n.BitStream=s},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0}),n.shiftJISTable={32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:165,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:8254,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:92,33120:12316,33121:8214,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:8722,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:162,33170:163,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:172,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081}},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(1),o=r(2);function a(d,u,h,m){var E;u.degree()<h.degree()&&(E=[h,u],u=E[0],h=E[1]);for(var p=u,f=h,F=d.zero,C=d.one;f.degree()>=m/2;){var g=p,M=F;if(p=f,F=C,p.isZero())return null;f=g;for(var y=d.zero,D=p.getCoefficient(p.degree()),T=d.inverse(D);f.degree()>=p.degree()&&!f.isZero();){var _=f.degree()-p.degree(),v=d.multiply(f.getCoefficient(f.degree()),T);y=y.addOrSubtract(d.buildMonomial(_,v)),f=f.addOrSubtract(p.multiplyByMonomial(_,v))}if(C=y.multiplyPoly(F).addOrSubtract(M),f.degree()>=p.degree())return null}var L=C.getCoefficient(0);if(L===0)return null;var I=d.inverse(L);return[C.multiply(I),f.multiply(I)]}function x(d,u){var h=u.degree();if(h===1)return[u.getCoefficient(1)];for(var m=new Array(h),E=0,p=1;p<d.size&&E<h;p++)u.evaluateAt(p)===0&&(m[E]=d.inverse(p),E++);return E!==h?null:m}function l(d,u,h){for(var m=h.length,E=new Array(m),p=0;p<m;p++){for(var f=d.inverse(h[p]),F=1,C=0;C<m;C++)p!==C&&(F=d.multiply(F,s.addOrSubtractGF(1,d.multiply(h[C],f))));E[p]=d.multiply(u.evaluateAt(f),d.inverse(F)),d.generatorBase!==0&&(E[p]=d.multiply(E[p],f))}return E}function c(d,u){var h=new Uint8ClampedArray(d.length);h.set(d);for(var m=new s.default(285,256,0),E=new o.default(m,h),p=new Uint8ClampedArray(u),f=!1,F=0;F<u;F++){var C=E.evaluateAt(m.exp(F+m.generatorBase));p[p.length-1-F]=C,C!==0&&(f=!0)}if(!f)return h;var g=new o.default(m,p),M=a(m,m.buildMonomial(u,1),g,u);if(M===null)return null;var y=x(m,M[0]);if(y==null)return null;for(var D=l(m,M[1],y),T=0;T<y.length;T++){var _=h.length-1-m.log(y[T]);if(_<0)return null;h[_]=s.addOrSubtractGF(h[_],D[T])}return h}n.decode=c},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0}),n.VERSIONS=[{infoBits:null,versionNumber:1,alignmentPatternCenters:[],errorCorrectionLevels:[{ecCodewordsPerBlock:7,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:13,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:13}]},{ecCodewordsPerBlock:17,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:2,alignmentPatternCenters:[6,18],errorCorrectionLevels:[{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:34}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:28}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]}]},{infoBits:null,versionNumber:3,alignmentPatternCenters:[6,22],errorCorrectionLevels:[{ecCodewordsPerBlock:15,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:55}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:13}]}]},{infoBits:null,versionNumber:4,alignmentPatternCenters:[6,26],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:80}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:32}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:5,alignmentPatternCenters:[6,30],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:43}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:11},{numBlocks:2,dataCodewordsPerBlock:12}]}]},{infoBits:null,versionNumber:6,alignmentPatternCenters:[6,34],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:27}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:31892,versionNumber:7,alignmentPatternCenters:[6,22,38],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:78}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:31}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:13},{numBlocks:1,dataCodewordsPerBlock:14}]}]},{infoBits:34236,versionNumber:8,alignmentPatternCenters:[6,24,42],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:97}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:38},{numBlocks:2,dataCodewordsPerBlock:39}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:18},{numBlocks:2,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:14},{numBlocks:2,dataCodewordsPerBlock:15}]}]},{infoBits:39577,versionNumber:9,alignmentPatternCenters:[6,26,46],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:12},{numBlocks:4,dataCodewordsPerBlock:13}]}]},{infoBits:42195,versionNumber:10,alignmentPatternCenters:[6,28,50],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68},{numBlocks:2,dataCodewordsPerBlock:69}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:43},{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]}]},{infoBits:48118,versionNumber:11,alignmentPatternCenters:[6,30,54],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:81}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:50},{numBlocks:4,dataCodewordsPerBlock:51}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:22},{numBlocks:4,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:12},{numBlocks:8,dataCodewordsPerBlock:13}]}]},{infoBits:51042,versionNumber:12,alignmentPatternCenters:[6,32,58],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:92},{numBlocks:2,dataCodewordsPerBlock:93}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:20},{numBlocks:6,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:55367,versionNumber:13,alignmentPatternCenters:[6,34,62],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:37},{numBlocks:1,dataCodewordsPerBlock:38}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:20},{numBlocks:4,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:11},{numBlocks:4,dataCodewordsPerBlock:12}]}]},{infoBits:58893,versionNumber:14,alignmentPatternCenters:[6,26,46,66],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:40},{numBlocks:5,dataCodewordsPerBlock:41}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:16},{numBlocks:5,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:5,dataCodewordsPerBlock:13}]}]},{infoBits:63784,versionNumber:15,alignmentPatternCenters:[6,26,48,70],errorCorrectionLevels:[{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:87},{numBlocks:1,dataCodewordsPerBlock:88}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:41},{numBlocks:5,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:7,dataCodewordsPerBlock:13}]}]},{infoBits:68472,versionNumber:16,alignmentPatternCenters:[6,26,50,74],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:98},{numBlocks:1,dataCodewordsPerBlock:99}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:70749,versionNumber:17,alignmentPatternCenters:[6,30,54,78],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:1,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22},{numBlocks:15,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:17,dataCodewordsPerBlock:15}]}]},{infoBits:76311,versionNumber:18,alignmentPatternCenters:[6,30,56,82],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:120},{numBlocks:1,dataCodewordsPerBlock:121}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:43},{numBlocks:4,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:1,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:19,dataCodewordsPerBlock:15}]}]},{infoBits:79154,versionNumber:19,alignmentPatternCenters:[6,30,58,86],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:113},{numBlocks:4,dataCodewordsPerBlock:114}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:44},{numBlocks:11,dataCodewordsPerBlock:45}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:21},{numBlocks:4,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:13},{numBlocks:16,dataCodewordsPerBlock:14}]}]},{infoBits:84390,versionNumber:20,alignmentPatternCenters:[6,34,62,90],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:41},{numBlocks:13,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:5,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:15},{numBlocks:10,dataCodewordsPerBlock:16}]}]},{infoBits:87683,versionNumber:21,alignmentPatternCenters:[6,28,50,72,94],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:116},{numBlocks:4,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:16},{numBlocks:6,dataCodewordsPerBlock:17}]}]},{infoBits:92361,versionNumber:22,alignmentPatternCenters:[6,26,50,74,98],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:111},{numBlocks:7,dataCodewordsPerBlock:112}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:13}]}]},{infoBits:96236,versionNumber:23,alignmentPatternCenters:[6,30,54,74,102],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:121},{numBlocks:5,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:47},{numBlocks:14,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:16,dataCodewordsPerBlock:15},{numBlocks:14,dataCodewordsPerBlock:16}]}]},{infoBits:102084,versionNumber:24,alignmentPatternCenters:[6,28,54,80,106],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:45},{numBlocks:14,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:30,dataCodewordsPerBlock:16},{numBlocks:2,dataCodewordsPerBlock:17}]}]},{infoBits:102881,versionNumber:25,alignmentPatternCenters:[6,32,58,84,110],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:106},{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:47},{numBlocks:13,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:110507,versionNumber:26,alignmentPatternCenters:[6,30,58,86,114],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:114},{numBlocks:2,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:46},{numBlocks:4,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:28,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:33,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]}]},{infoBits:110734,versionNumber:27,alignmentPatternCenters:[6,34,62,90,118],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:23},{numBlocks:26,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:117786,versionNumber:28,alignmentPatternCenters:[6,26,50,74,98,122],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:117},{numBlocks:10,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:45},{numBlocks:23,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:24},{numBlocks:31,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:31,dataCodewordsPerBlock:16}]}]},{infoBits:119615,versionNumber:29,alignmentPatternCenters:[6,30,54,78,102,126],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:116},{numBlocks:7,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:21,dataCodewordsPerBlock:45},{numBlocks:7,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:23},{numBlocks:37,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:26,dataCodewordsPerBlock:16}]}]},{infoBits:126325,versionNumber:30,alignmentPatternCenters:[6,26,52,78,104,130],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:115},{numBlocks:10,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:47},{numBlocks:10,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:25,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:25,dataCodewordsPerBlock:16}]}]},{infoBits:127568,versionNumber:31,alignmentPatternCenters:[6,30,56,82,108,134],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:3,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:46},{numBlocks:29,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:24},{numBlocks:1,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:133589,versionNumber:32,alignmentPatternCenters:[6,34,60,86,112,138],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:24},{numBlocks:35,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:35,dataCodewordsPerBlock:16}]}]},{infoBits:136944,versionNumber:33,alignmentPatternCenters:[6,30,58,86,114,142],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:21,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:24},{numBlocks:19,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:141498,versionNumber:34,alignmentPatternCenters:[6,34,62,90,118,146],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:6,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:44,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:59,dataCodewordsPerBlock:16},{numBlocks:1,dataCodewordsPerBlock:17}]}]},{infoBits:145311,versionNumber:35,alignmentPatternCenters:[6,30,54,78,102,126,150],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:121},{numBlocks:7,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:47},{numBlocks:26,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:39,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:41,dataCodewordsPerBlock:16}]}]},{infoBits:150283,versionNumber:36,alignmentPatternCenters:[6,24,50,76,102,128,154],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:121},{numBlocks:14,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:47},{numBlocks:34,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:46,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:64,dataCodewordsPerBlock:16}]}]},{infoBits:152622,versionNumber:37,alignmentPatternCenters:[6,28,54,80,106,132,158],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:46},{numBlocks:14,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:49,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:24,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:158308,versionNumber:38,alignmentPatternCenters:[6,32,58,84,110,136,162],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:122},{numBlocks:18,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:46},{numBlocks:32,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:48,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:15},{numBlocks:32,dataCodewordsPerBlock:16}]}]},{infoBits:161089,versionNumber:39,alignmentPatternCenters:[6,26,54,82,110,138,166],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:40,dataCodewordsPerBlock:47},{numBlocks:7,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:43,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:15},{numBlocks:67,dataCodewordsPerBlock:16}]}]},{infoBits:167017,versionNumber:40,alignmentPatternCenters:[6,30,58,86,114,142,170],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:118},{numBlocks:6,dataCodewordsPerBlock:119}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:18,dataCodewordsPerBlock:47},{numBlocks:31,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:24},{numBlocks:34,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:15},{numBlocks:61,dataCodewordsPerBlock:16}]}]}]},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=r(0);function o(c,d,u,h){var m=c.x-d.x+u.x-h.x,E=c.y-d.y+u.y-h.y;if(m===0&&E===0)return{a11:d.x-c.x,a12:d.y-c.y,a13:0,a21:u.x-d.x,a22:u.y-d.y,a23:0,a31:c.x,a32:c.y,a33:1};var p=d.x-u.x,f=h.x-u.x,F=d.y-u.y,C=h.y-u.y,g=p*C-f*F,M=(m*C-f*E)/g,y=(p*E-m*F)/g;return{a11:d.x-c.x+M*d.x,a12:d.y-c.y+M*d.y,a13:M,a21:h.x-c.x+y*h.x,a22:h.y-c.y+y*h.y,a23:y,a31:c.x,a32:c.y,a33:1}}function a(c,d,u,h){var m=o(c,d,u,h);return{a11:m.a22*m.a33-m.a23*m.a32,a12:m.a13*m.a32-m.a12*m.a33,a13:m.a12*m.a23-m.a13*m.a22,a21:m.a23*m.a31-m.a21*m.a33,a22:m.a11*m.a33-m.a13*m.a31,a23:m.a13*m.a21-m.a11*m.a23,a31:m.a21*m.a32-m.a22*m.a31,a32:m.a12*m.a31-m.a11*m.a32,a33:m.a11*m.a22-m.a12*m.a21}}function x(c,d){return{a11:c.a11*d.a11+c.a21*d.a12+c.a31*d.a13,a12:c.a12*d.a11+c.a22*d.a12+c.a32*d.a13,a13:c.a13*d.a11+c.a23*d.a12+c.a33*d.a13,a21:c.a11*d.a21+c.a21*d.a22+c.a31*d.a23,a22:c.a12*d.a21+c.a22*d.a22+c.a32*d.a23,a23:c.a13*d.a21+c.a23*d.a22+c.a33*d.a23,a31:c.a11*d.a31+c.a21*d.a32+c.a31*d.a33,a32:c.a12*d.a31+c.a22*d.a32+c.a32*d.a33,a33:c.a13*d.a31+c.a23*d.a32+c.a33*d.a33}}function l(c,d){for(var u=a({x:3.5,y:3.5},{x:d.dimension-3.5,y:3.5},{x:d.dimension-6.5,y:d.dimension-6.5},{x:3.5,y:d.dimension-3.5}),h=o(d.topLeft,d.topRight,d.alignmentPattern,d.bottomLeft),m=x(h,u),E=s.BitMatrix.createEmpty(d.dimension,d.dimension),p=function(y,D){var T=m.a13*y+m.a23*D+m.a33;return{x:(m.a11*y+m.a21*D+m.a31)/T,y:(m.a12*y+m.a22*D+m.a32)/T}},f=0;f<d.dimension;f++)for(var F=0;F<d.dimension;F++){var C=F+.5,g=f+.5,M=p(C,g);E.set(F,f,c.get(Math.floor(M.x),Math.floor(M.y)))}return{matrix:E,mappingFunction:p}}n.extract=l},function(t,n,r){Object.defineProperty(n,"__esModule",{value:!0});var s=4,o=.5,a=1.5,x=function(C,g){return Math.sqrt(Math.pow(g.x-C.x,2)+Math.pow(g.y-C.y,2))};function l(C){return C.reduce(function(g,M){return g+M})}function c(C,g,M){var y,D,T,_,v=x(C,g),L=x(g,M),I=x(C,M),w,U,O;return L>=v&&L>=I?(y=[g,C,M],w=y[0],U=y[1],O=y[2]):I>=L&&I>=v?(D=[C,g,M],w=D[0],U=D[1],O=D[2]):(T=[C,M,g],w=T[0],U=T[1],O=T[2]),(O.x-U.x)*(w.y-U.y)-(O.y-U.y)*(w.x-U.x)<0&&(_=[O,w],w=_[0],O=_[1]),{bottomLeft:w,topLeft:U,topRight:O}}function d(C,g,M,y){var D=(l(h(C,M,y,5))/7+l(h(C,g,y,5))/7+l(h(M,C,y,5))/7+l(h(g,C,y,5))/7)/4;if(D<1)throw new Error("Invalid module size");var T=Math.round(x(C,g)/D),_=Math.round(x(C,M)/D),v=Math.floor((T+_)/2)+7;switch(v%4){case 0:v++;break;case 2:v--;break}return{dimension:v,moduleSize:D}}function u(C,g,M,y){var D=[{x:Math.floor(C.x),y:Math.floor(C.y)}],T=Math.abs(g.y-C.y)>Math.abs(g.x-C.x),_,v,L,I;T?(_=Math.floor(C.y),v=Math.floor(C.x),L=Math.floor(g.y),I=Math.floor(g.x)):(_=Math.floor(C.x),v=Math.floor(C.y),L=Math.floor(g.x),I=Math.floor(g.y));for(var w=Math.abs(L-_),U=Math.abs(I-v),O=Math.floor(-w/2),H=_<L?1:-1,G=v<I?1:-1,V=!0,ue=_,ie=v;ue!==L+H;ue+=H){var q=T?ie:ue,Be=T?ue:ie;if(M.get(q,Be)!==V&&(V=!V,D.push({x:q,y:Be}),D.length===y+1))break;if(O+=U,O>0){if(ie===I)break;ie+=G,O-=w}}for(var we=[],N=0;N<y;N++)D[N]&&D[N+1]?we.push(x(D[N],D[N+1])):we.push(0);return we}function h(C,g,M,y){var D,T=g.y-C.y,_=g.x-C.x,v=u(C,g,M,Math.ceil(y/2)),L=u(C,{x:C.x-_,y:C.y-T},M,Math.ceil(y/2)),I=v.shift()+L.shift()-1;return(D=L.concat(I)).concat.apply(D,v)}function m(C,g){var M=l(C)/l(g),y=0;return g.forEach(function(D,T){y+=Math.pow(C[T]-D*M,2)}),{averageSize:M,error:y}}function E(C,g,M){try{var y=h(C,{x:-1,y:C.y},M,g.length),D=h(C,{x:C.x,y:-1},M,g.length),T={x:Math.max(0,C.x-C.y)-1,y:Math.max(0,C.y-C.x)-1},_=h(C,T,M,g.length),v={x:Math.min(M.width,C.x+C.y)+1,y:Math.min(M.height,C.y+C.x)+1},L=h(C,v,M,g.length),I=m(y,g),w=m(D,g),U=m(_,g),O=m(L,g),H=Math.sqrt(I.error*I.error+w.error*w.error+U.error*U.error+O.error*O.error),G=(I.averageSize+w.averageSize+U.averageSize+O.averageSize)/4,V=(Math.pow(I.averageSize-G,2)+Math.pow(w.averageSize-G,2)+Math.pow(U.averageSize-G,2)+Math.pow(O.averageSize-G,2))/G;return H+V}catch{return 1/0}}function p(C,g){for(var M=Math.round(g.x);C.get(M,Math.round(g.y));)M--;for(var y=Math.round(g.x);C.get(y,Math.round(g.y));)y++;for(var D=(M+y)/2,T=Math.round(g.y);C.get(Math.round(D),T);)T--;for(var _=Math.round(g.y);C.get(Math.round(D),_);)_++;var v=(T+_)/2;return{x:D,y:v}}function f(C){for(var g=[],M=[],y=[],D=[],T=function(q){for(var Be=0,we=!1,N=[0,0,0,0,0],j=function(de){var _e=C.get(de,q);if(_e===we)Be++;else{N=[N[1],N[2],N[3],N[4],Be],Be=1,we=_e;var be=l(N)/7,W=Math.abs(N[0]-be)<be&&Math.abs(N[1]-be)<be&&Math.abs(N[2]-3*be)<3*be&&Math.abs(N[3]-be)<be&&Math.abs(N[4]-be)<be&&!_e,X=l(N.slice(-3))/3,fe=Math.abs(N[2]-X)<X&&Math.abs(N[3]-X)<X&&Math.abs(N[4]-X)<X&&_e;if(W){var Ee=de-N[3]-N[4],P=Ee-N[2],Ae={startX:P,endX:Ee,y:q},K=M.filter(function(he){return P>=he.bottom.startX&&P<=he.bottom.endX||Ee>=he.bottom.startX&&P<=he.bottom.endX||P<=he.bottom.startX&&Ee>=he.bottom.endX&&N[2]/(he.bottom.endX-he.bottom.startX)<a&&N[2]/(he.bottom.endX-he.bottom.startX)>o});K.length>0?K[0].bottom=Ae:M.push({top:Ae,bottom:Ae})}if(fe){var k=de-N[4],Y=k-N[3],Ae={startX:Y,y:q,endX:k},K=D.filter(function(S){return Y>=S.bottom.startX&&Y<=S.bottom.endX||k>=S.bottom.startX&&Y<=S.bottom.endX||Y<=S.bottom.startX&&k>=S.bottom.endX&&N[2]/(S.bottom.endX-S.bottom.startX)<a&&N[2]/(S.bottom.endX-S.bottom.startX)>o});K.length>0?K[0].bottom=Ae:D.push({top:Ae,bottom:Ae})}}},Ce=-1;Ce<=C.width;Ce++)j(Ce);g.push.apply(g,M.filter(function(de){return de.bottom.y!==q&&de.bottom.y-de.top.y>=2})),M=M.filter(function(de){return de.bottom.y===q}),y.push.apply(y,D.filter(function(de){return de.bottom.y!==q})),D=D.filter(function(de){return de.bottom.y===q})},_=0;_<=C.height;_++)T(_);g.push.apply(g,M.filter(function(q){return q.bottom.y-q.top.y>=2})),y.push.apply(y,D);var v=g.filter(function(q){return q.bottom.y-q.top.y>=2}).map(function(q){var Be=(q.top.startX+q.top.endX+q.bottom.startX+q.bottom.endX)/4,we=(q.top.y+q.bottom.y+1)/2;if(C.get(Math.round(Be),Math.round(we))){var N=[q.top.endX-q.top.startX,q.bottom.endX-q.bottom.startX,q.bottom.y-q.top.y+1],j=l(N)/N.length,Ce=E({x:Math.round(Be),y:Math.round(we)},[1,1,3,1,1],C);return{score:Ce,x:Be,y:we,size:j}}}).filter(function(q){return!!q}).sort(function(q,Be){return q.score-Be.score}).map(function(q,Be,we){if(Be>s)return null;var N=we.filter(function(Ce,de){return Be!==de}).map(function(Ce){return{x:Ce.x,y:Ce.y,score:Ce.score+Math.pow(Ce.size-q.size,2)/q.size,size:Ce.size}}).sort(function(Ce,de){return Ce.score-de.score});if(N.length<2)return null;var j=q.score+N[0].score+N[1].score;return{points:[q].concat(N.slice(0,2)),score:j}}).filter(function(q){return!!q}).sort(function(q,Be){return q.score-Be.score});if(v.length===0)return null;var L=c(v[0].points[0],v[0].points[1],v[0].points[2]),I=L.topRight,w=L.topLeft,U=L.bottomLeft,O=F(C,y,I,w,U),H=[];O&&H.push({alignmentPattern:{x:O.alignmentPattern.x,y:O.alignmentPattern.y},bottomLeft:{x:U.x,y:U.y},dimension:O.dimension,topLeft:{x:w.x,y:w.y},topRight:{x:I.x,y:I.y}});var G=p(C,I),V=p(C,w),ue=p(C,U),ie=F(C,y,G,V,ue);return ie&&H.push({alignmentPattern:{x:ie.alignmentPattern.x,y:ie.alignmentPattern.y},bottomLeft:{x:ue.x,y:ue.y},topLeft:{x:V.x,y:V.y},topRight:{x:G.x,y:G.y},dimension:ie.dimension}),H.length===0?null:H}n.locate=f;function F(C,g,M,y,D){var T,_,v;try{T=d(y,M,D,C),_=T.dimension,v=T.moduleSize}catch{return null}var L={x:M.x-y.x+D.x,y:M.y-y.y+D.y},I=(x(y,D)+x(y,M))/2/v,w=1-3/I,U={x:y.x+w*(L.x-y.x),y:y.y+w*(L.y-y.y)},O=g.map(function(G){var V=(G.top.startX+G.top.endX+G.bottom.startX+G.bottom.endX)/4,ue=(G.top.y+G.bottom.y+1)/2;if(C.get(Math.floor(V),Math.floor(ue))){var ie=[G.top.endX-G.top.startX,G.bottom.endX-G.bottom.startX,G.bottom.y-G.top.y+1];l(ie)/ie.length;var q=E({x:Math.floor(V),y:Math.floor(ue)},[1,1,1],C),Be=q+x({x:V,y:ue},U);return{x:V,y:ue,score:Be}}}).filter(function(G){return!!G}).sort(function(G,V){return G.score-V.score}),H=I>=15&&O.length?O[0]:U;return{alignmentPattern:H,dimension:_}}}]).default})})(yl);var aE=yl.exports;const xE=ic(aE),vn=i=>document.querySelector(i);function dt(i,e="",t=""){const n=document.createElement(i);return e&&(n.className=e),t&&(n.innerHTML=t),n}const Ze=i=>new Promise(e=>setTimeout(e,i)),vr=()=>vn("#layer"),Ne=i=>`./img/${i}.webp`,Dl="stardust-save-v1",n0=()=>({started:!1,planet:0,phase:"fly",cleared:[],finished:!1});let nt=n0();function lE(){try{const i=localStorage.getItem(Dl);i&&(nt={...n0(),...JSON.parse(i)})}catch{}}function Ht(i={}){Object.assign(nt,i);try{localStorage.setItem(Dl,JSON.stringify(nt))}catch{}}function Fl(){nt=n0(),Ht()}let mt=null,xi=!1;function cE(i){xi=i,bl()}function Ml(){try{const i=window.AudioContext||window.webkitAudioContext;mt||(mt=new i),mt.resume();const e=navigator;e.audioSession&&(e.audioSession.type="playback")}catch{}}const wl=.4,dE=2.5;let Bi=null,Vr="",Sl=1,Pr=null;const Zi=new Map;function bl(){mt&&Bi&&Bi.gain.setTargetAtTime(xi?0:wl*Sl,mt.currentTime,.25)}function uE(i){if(!Zi.has(i)){for(const e of[...Zi.keys()])Zi.size>=2&&e!==Vr&&Zi.delete(e);Zi.set(i,fetch(`./music/${i}.mp3`).then(e=>{if(!e.ok)throw new Error("no music");return e.arrayBuffer()}).then(e=>new Promise((t,n)=>mt.decodeAudioData(e,t,n))))}return Zi.get(i)}function zt(i,e=1){if(!mt||(Sl=e,Bi||(Bi=mt.createGain(),Bi.gain.value=xi?0:wl*e,Bi.connect(mt.destination)),bl(),(i||"")===Vr)||(Vr=i||"",Pr==null||Pr(),Pr=null,!i))return;const t=i,n=mt,r=Bi;uE(i).then(s=>{if(Vr!==t)return;const o=n.createGain();o.connect(r);const a=new Set;let x=0,l=!1;const c=s.duration,d=Math.min(dE,c/4),u=(h,m)=>{if(l)return;const E=n.createBufferSource(),p=n.createGain();E.buffer=s,p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(1,h+(m?1.2:d)),p.gain.setValueAtTime(1,h+c-d),p.gain.linearRampToValueAtTime(0,h+c),E.connect(p).connect(o),E.start(h),a.add(E),E.onended=()=>a.delete(E);const f=h+c-d;x=window.setTimeout(()=>u(f,!1),Math.max(0,(f-n.currentTime-4)*1e3))};u(n.currentTime+.05,!0),Pr=()=>{l=!0,clearTimeout(x);const h=n.currentTime;o.gain.setValueAtTime(o.gain.value,h),o.gain.linearRampToValueAtTime(0,h+1.2),setTimeout(()=>{a.forEach(m=>{try{m.stop()}catch{}}),o.disconnect()},1400)}}).catch(()=>{})}window.__music=()=>Vr;function pt(i,e,t="sine",n=.12,r,s=0){if(!mt||xi)return;const o=mt.currentTime+s,a=mt.createOscillator(),x=mt.createGain();a.type=t,a.frequency.setValueAtTime(i,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+e),x.gain.setValueAtTime(n,o),x.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(x).connect(mt.destination),a.start(o),a.stop(o+e+.02)}function qt(i,e=.15,t=1800,n=0){if(!mt||xi)return;const r=mt.currentTime+n,s=mt.createBuffer(1,Math.max(1,Math.floor(mt.sampleRate*i)),mt.sampleRate),o=s.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=Math.random()*2-1;const a=mt.createBufferSource();a.buffer=s;const x=mt.createBiquadFilter();x.type="bandpass",x.frequency.value=t;const l=mt.createGain();l.gain.setValueAtTime(e,r),l.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(x).connect(l).connect(mt.destination),a.start(r)}const ge={tap:()=>pt(700,.06,"sine",.08),blip:i=>i&&pt(i,.04,"square",.03),chime:()=>[523,659,784,1047].forEach((i,e)=>pt(i,.35,"triangle",.1,void 0,e*.09)),wrong:()=>{pt(330,.15,"triangle",.08),pt(262,.25,"triangle",.08,void 0,.14)},slam:()=>{pt(120,.25,"sine",.3,50),qt(.12,.2,400)},tear:()=>{qt(.35,.2,3e3),qt(.2,.15,5e3,.1)},static:()=>{qt(.5,.12,2500),pt(900,.5,"sawtooth",.03,200)},whoosh:()=>{qt(.6,.12,900),pt(200,.6,"sine",.06,900)},land:()=>{pt(900,.5,"sine",.06,150),qt(.15,.2,300,.45)},beep:()=>pt(1200,.1,"square",.06),note:(i,e=0)=>pt(i,.6,"triangle",.09,void 0,e),hiss:()=>qt(.25,.07,5e3),pop:()=>pt(300,.12,"sine",.12,700),pull:()=>{pt(500,.12,"square",.04,900),qt(.08,.1,2500)},creak:()=>pt(170,.55,"sawtooth",.035,330),knock:()=>{pt(110,.12,"sine",.28,60),pt(110,.12,"sine",.28,60,.22)},splash:()=>qt(.3,.1,1200),swish:()=>{qt(.16,.16,2600),pt(900,.14,"sine",.05,2400)},clang:()=>{[2093,3136,4186,5274].forEach((i,e)=>pt(i*(1+Math.random()*.01),.5-e*.08,"triangle",.1-e*.015)),qt(.05,.25,7e3)},dizzy:()=>{[0,.16,.32,.48].forEach((i,e)=>pt(e%2?620:780,.14,"sine",.07,e%2?780:620,i))},stab:()=>{pt(160,.3,"sine",.32,45),qt(.1,.3,1500),pt(1800,.12,"square",.05,500)},step:()=>qt(.04,.05,500),fanfare:()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>pt(i,e===6?.7:.16,"triangle",.11,void 0,.35+e*.13)),ready:()=>pt(660,.18,"triangle",.1),go:()=>{pt(990,.35,"triangle",.12),pt(1320,.35,"triangle",.08)}};let Rr=null;function hE(){return Rr||(Rr=dt("div","dlg hidden",`
    <div class="dlg-portrait"><img alt=""></div>
    <div class="dlg-box paper"><div class="dlg-name"></div><div class="dlg-text"></div><div class="dlg-next">▼</div></div>`),vn("#app").appendChild(Rr),Rr)}const Tl=i=>i.replace(/\{\{[^：:}]*[：:]?([^}]*)\}\}/g,"$1");function Bt(i){const e=hE(),t=e.querySelector(".dlg-portrait"),n=e.querySelector("img"),r=e.querySelector(".dlg-name"),s=e.querySelector(".dlg-text");return new Promise(o=>{if(!i.length)return o();let a=0,x=0,l="",c="";const d=()=>{const h=i[a],m=ai[h.who]||ai.sys,E=h.img||m.img;t.classList.toggle("hidden",!E),E&&c!==E?(n.src=Ne(E),t.classList.remove("in"),t.offsetWidth,t.classList.add("in")):E&&(t.classList.remove("nod"),t.offsetWidth,t.classList.add("nod")),c=E||"",t.dataset.who=E||"",r.textContent=m.name,r.classList.toggle("hidden",!m.name),e.classList.toggle("narration",h.who==="sys");const p=vn("#app");p.classList.remove("fx-shake","fx-flash","fx-static"),p.offsetWidth,h.fx&&(p.classList.add("fx-"+h.fx),h.fx==="static"&&ge.static(),h.fx==="shake"&&ge.slam(),h.fx==="flash"&&ge.chime()),l=Tl(h.text),s.textContent="";let f=0;clearInterval(x),x=window.setInterval(()=>{f++,s.textContent=l.slice(0,f),f%2===0&&ge.blip(m.blip),f>=l.length&&(clearInterval(x),x=0)},28)},u=()=>{if(x){clearInterval(x),x=0,s.textContent=l;return}ge.tap(),a++,a>=i.length?(e.classList.add("hidden"),e.removeEventListener("click",u),o()):d()};e.classList.remove("hidden"),e.addEventListener("click",u),d()})}function ka(i){const e=ai[i.pirate];return`<div class="poster" style="--c:${i.color}">
    <div class="poster-top">通緝</div>
    <div class="poster-img"><img src="${Ne(e.img)}" alt=""></div>
    <div class="poster-name">${e.name}</div>
    <div class="poster-charge">罪名：${i.charge}</div>
    <div class="poster-seal">琉璃<br>簽發</div>
  </div>`}async function fE(i){const e=dt("div","overlay poster-wrap",ka(i)+'<div class="tap-hint">點一下繼續</div>');vr().appendChild(e),ge.slam(),await new Promise(t=>e.addEventListener("click",()=>t(),{once:!0})),e.remove()}async function Ia(i){const e=dt("div","overlay poster-wrap",`<div class="tear">${ka(i)}${ka(i)}</div><div class="stamp">歸還</div>`);vr().appendChild(e),await Ze(500),ge.tear(),e.classList.add("torn"),await Ze(900),ge.chime(),pE(e),await Ze(1500),e.remove()}function pE(i){const e=_t.map(t=>t.color).concat("#f2b94a","#f6ecd8");for(let t=0;t<34;t++){const n=dt("i","bit"),r=Math.random()*Math.PI*2,s=120+Math.random()*220;n.style.cssText=`background:${e[t%e.length]};--x:${Math.cos(r)*s}px;--y:${Math.sin(r)*s-80}px;--r:${Math.random()*720-360}deg;animation-delay:${Math.random()*.15}s;width:${8+Math.random()*10}px;height:${6+Math.random()*8}px`,i.appendChild(n)}}function Pl(i){const e=Qm[i.name];return e?`<span class="clue-icon pic"><img src="${Ne(e)}" alt=""></span>`:`<span class="clue-icon">${i.icon}</span>`}function Rl(i,e){return new Promise(t=>{const n=dt("div","overlay ask",`<div class="ask-q">${i}</div><div class="ask-cards"></div><div class="ask-reply"></div>`),r=n.querySelector(".ask-cards"),s=n.querySelector(".ask-reply");e.forEach(o=>{const a=dt("button","clue paper",`${Pl(o)}<span class="clue-name">${o.name}</span><span class="clue-desc">${o.desc}</span>`);a.addEventListener("click",async()=>{s.textContent=o.reply,o.correct?(ge.chime(),a.classList.add("right"),n.classList.add("locked"),await Ze(2200),n.remove(),t()):(ge.wrong(),a.classList.add("tried"))}),r.appendChild(a)}),vr().appendChild(n)})}function Ll(i,e){return new Promise(t=>{const n=dt("div","overlay ask",`<div class="ask-q">${i}</div><div class="choice-row">${e.map((r,s)=>`<button class="big paper" data-i="${s}">${r}</button>`).join("")}</div>`);n.querySelectorAll("button").forEach(r=>r.addEventListener("click",()=>{ge.chime(),n.remove(),t(Number(r.dataset.i))})),vr().appendChild(n)})}function mE(){const i=_t.filter(t=>nt.cleared.includes(t.id)).map(t=>`<div class="ev paper">${Pl(t.evidence)}<div><b>${t.evidence.name}</b><br>${t.evidence.desc}</div></div>`).join(""),e=dt("div","overlay sheet",`<h2>證物夾</h2>${i||"<p>還沒有證物。</p>"}<button class="big paper">關閉</button>`);e.querySelector("button").addEventListener("click",()=>e.remove()),vr().appendChild(e)}function EE(i,e){return new Promise(t=>{var F;const n=dt("div","overlay scan",`
      <video playsinline muted></video><div class="scan-frame"></div>
      <div class="scan-msg">把降落信標放進框框裡</div>
      <div class="scan-bar"><input placeholder="或輸入代碼" maxlength="8" autocapitalize="characters" autocomplete="off"><button class="go">確定</button><button class="back">返回</button></div>`);vr().appendChild(n);const r=n.querySelector("video"),s=n.querySelector(".scan-frame"),o=n.querySelector(".scan-msg"),a=n.querySelector("input"),x=document.createElement("canvas"),l=x.getContext("2d",{willReadFrequently:!0});let c=null,d=0,u=!1;const h=C=>{u||(u=!0,cancelAnimationFrame(d),c==null||c.getTracks().forEach(g=>g.stop()),n.remove(),t(C))},m=C=>{const g=C.trim().toUpperCase();if(g==="GM00"){h(!1),e();return}if(g===`STARDUST:${i.code}`||g===i.short||g===i.code){ge.beep(),h(!0);return}const M=_t.find(y=>g===`STARDUST:${y.code}`||g===y.short);o.textContent=M?`這是「${M.name}」的信標，不是這裡喔。`:"讀不到這個代碼，再試一次。",ge.wrong()};n.querySelector(".go").addEventListener("click",()=>m(a.value)),n.querySelector(".back").addEventListener("click",()=>h(!1));let E="",p=0;const f=()=>{if(!u){if(r.readyState>=2&&r.videoWidth){const C=r.videoWidth,g=r.videoHeight;p++;const M=r.getBoundingClientRect(),y=s.getBoundingClientRect(),D=Math.max(M.width/C,M.height/g)||1;let T=(C-M.width/D)/2+(y.left+y.width/2-M.left)/D,_=(g-M.height/D)/2+(y.top+y.height/2-M.top)/D,v=y.width/D*1.2;(p%3===0||!(v>40))&&(T=C/2,_=g/2,v=Math.max(C,g));const L=Math.max(0,T-v/2),I=Math.max(0,_-v/2),w=Math.min(C-L,v),U=Math.min(g-I,v),O=Math.min(1,480/Math.max(w,U));x.width=Math.round(w*O),x.height=Math.round(U*O),l.drawImage(r,L,I,w,U,0,0,x.width,x.height);const H=l.getImageData(0,0,x.width,x.height),G=xE(H.data,H.width,H.height,{inversionAttempts:"dontInvert"});G&&G.data&&G.data!==E&&(E=G.data,m(G.data),setTimeout(()=>E="",2500))}d=requestAnimationFrame(f)}};(F=navigator.mediaDevices)==null||F.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(C=>{if(u){C.getTracks().forEach(g=>g.stop());return}c=C,r.srcObject=C,r.play(),f()}).catch(()=>{o.textContent="相機打不開。請輸入信標卡上的代碼。",n.classList.add("nocam")}),navigator.mediaDevices||(o.textContent="相機打不開。請輸入信標卡上的代碼。",n.classList.add("nocam"))})}async function gE(){try{const i=window.DeviceMotionEvent,e=window.DeviceOrientationEvent,t=[i,e].filter(r=>r&&typeof r.requestPermission=="function").map(r=>r.requestPermission());return t.length?(await Promise.all(t)).every(r=>r==="granted"):!0}catch{return!1}}const i0=i=>`./video/${i}.mp4`,jt={liftoff:"00-liftoff",flyin:["01-flyin-cloud","02-flyin-candy","03-flyin-thunder","04-flyin-rain","05-flyin-ember","06-flyin-blue"],betrayal:"07-betrayal",body:"08-real-body",furballs:"09-furballs",zap:"10-zap",grin:"11-grin"},CE=.9;let Yn=null;function kl(){return Yn||(Yn=document.createElement("video"),Yn.playsInline=!0,Yn.setAttribute("playsinline",""),Yn.setAttribute("webkit-playsinline",""),Yn.preload="auto",Yn.className="cut-video"),Yn}function AE(){const i=kl();try{i.muted=!0,i.src=i0(jt.liftoff);const e=i.play();e&&e.then(()=>{i.pause(),i.currentTime=0}).catch(()=>{})}catch{}}function Or(i){const e=document.createElement("link");e.rel="preload",e.as="video",e.href=i0(i),document.head.appendChild(e)}function Fi(i){return new Promise(e=>{const t=kl(),n=document.createElement("div");n.className="cutscene",n.innerHTML='<button class="cut-skip" type="button" aria-label="跳過影片">跳過 ›</button>',n.prepend(t),document.body.appendChild(n);let r=!1,s=!1;const o=()=>{if(!r){r=!0,clearTimeout(a),t.onended=t.onerror=t.onplaying=null;try{t.pause()}catch{}n.classList.add("out"),setTimeout(()=>{n.remove(),e()},260)}},a=setTimeout(()=>{s||o()},9e3);t.onplaying=()=>{s=!0,n.classList.add("on")},t.onended=o,t.onerror=o,n.querySelector(".cut-skip").addEventListener("click",l=>{l.stopPropagation(),o()}),t.src=i0(i),t.currentTime=0,t.muted=xi,t.volume=CE;const x=t.play();x&&x.catch(()=>{t.muted=!0;const l=t.play();l&&l.catch(o)}),window.__cut={name:i,skip:o,el:t}})}async function Il(){await Bt(kt.guaguaFinal),await Fi(jt.furballs),await Fi(jt.zap),await Bt(kt.giftLast),await Fi(jt.grin)}const jn=6.6,bn=4.4,Kn=6.6,Ex=1.15,vE=[{id:"mochi",x:-2.45,z:.9,h:1.3},{id:"nuonuo",x:-2.2,z:-.9,h:1.15},{id:"changchang",x:-1.15,z:-2.2,h:1.35},{id:"guagua",x:.55,z:-1.55,h:1.3},{id:"gugu",x:1.6,z:-2.3,h:1.35},{id:"piaopiao",x:2.4,z:-1,h:1.15,float:!0},{id:"miaomiao",x:2.5,z:.7,h:1.05},{id:"tux",x:1.5,z:2.2,h:1.1},{id:"doudou",x:-.55,z:-.75,h:.72}],BE=[{key:"p-cake",x:-.35,z:-1.9,h:1.5,say:"cake"},{key:"p-balloons",x:-2.85,z:-2.75,h:2.5},{key:"p-balloons",x:2.85,z:2.6,h:2.3,flip:!0},{key:"p-gifts",x:-2.6,z:2.5,h:.95},{key:"p-crate",x:2.75,z:-2.75,h:.9}];function _E(i){return new Promise(async e=>{let t;i.className="screen party",i.innerHTML="";const n=dt("canvas","party-canvas");i.appendChild(n);try{t=new gl({canvas:n,antialias:!0,alpha:!1})}catch{return i.innerHTML="",e(!1)}t.setPixelRatio(Math.min(devicePixelRatio||1,2)),t.outputColorSpace=Mt;const r=new Cl;r.background=new at("#2b2560");const s=new Yt(72,1,.05,40),o=new Bl,a=W=>{const X=o.load(Ne(W));return X.colorSpace=Mt,X.anisotropy=4,X},x=(W,X,fe,Ee=!1)=>(Ee&&(fe.wrapS=Qn,fe.repeat.x=-1,fe.offset.x=1),new It(new ri(W,X),new ei({map:fe}))),l=x(jn,bn,a("cabin-window"));l.position.set(0,bn/2,-Kn/2),l.name="window",r.add(l);const c=x(Kn,bn,a("cabin-side"));c.rotation.y=Math.PI/2,c.position.set(-jn/2,bn/2,0),r.add(c);const d=x(Kn,bn,a("cabin-side"),!0);d.rotation.y=-Math.PI/2,d.position.set(jn/2,bn/2,0),r.add(d);const u=x(jn,bn,a("cabin-side"),!0);u.rotation.y=Math.PI,u.position.set(0,bn/2,Kn/2),r.add(u);const h=a("cabin-floor");h.wrapS=h.wrapT=Qn,h.repeat.set(3,3);const m=new It(new ri(jn,Kn),new ei({map:h}));m.rotation.x=-Math.PI/2,m.name="floor",r.add(m);const E=a("cabin-floor");E.wrapS=E.wrapT=Qn,E.repeat.set(2,2);const p=new It(new ri(jn,Kn),new ei({map:E,color:"#b9a3dc"}));p.rotation.x=Math.PI/2,p.position.y=bn,r.add(p);const f=new ei({color:"#1a1440",transparent:!0,opacity:.28,depthWrite:!1}),F=(W,X,fe,Ee,P=!1,Ae=0)=>{const K=a(W);P&&(K.wrapS=Qn,K.repeat.x=-1,K.offset.x=1);const k=new Gr(new sr({map:K,transparent:!0,alphaTest:.08}));k.center.set(.5,0),k.position.set(X,Ae,fe),k.scale.set(Ee*.8,Ee,1),o.load(Ne(W),he=>{const te=he.image;k.scale.set(Ee*te.width/te.height,Ee,1),Y.scale.setScalar(Math.min(1.5,Ee*te.width/te.height)*.42),he.dispose()});const Y=new It(new Qa(1,24),f);return Y.rotation.x=-Math.PI/2,Y.position.set(X,.012,fe),Y.scale.setScalar(Ee*.35),r.add(Y,k),k},C=(W,X)=>{const fe=document.createElement("canvas");fe.width=fe.height=128;const Ee=fe.getContext("2d");Ee.fillStyle=X,Ee.beginPath(),Ee.arc(64,60,46,0,7),Ee.fill(),Ee.beginPath(),Ee.moveTo(44,96),Ee.lineTo(64,124),Ee.lineTo(84,96),Ee.fill(),Ee.fillStyle="#2b2560",Ee.font="900 66px system-ui,sans-serif",Ee.textAlign="center",Ee.textBaseline="middle",Ee.fillText(W,64,63);const P=new vl(fe);P.colorSpace=Mt;const Ae=new Gr(new sr({map:P,transparent:!0,depthTest:!1}));return Ae.scale.set(.34,.34,1),Ae.renderOrder=5,Ae},g=vE.map(W=>{const X=F(ai[W.id].img,W.x,W.z,W.h,!1,W.float?.25:0);X.name=W.id;const fe=C(W.id==="guagua"?"…":"!",W.id==="guagua"?"#cfc6ee":"#ffd866");return fe.position.set(W.x,W.h+(W.float?.25:0)+.28,W.z),r.add(fe),{...W,sprite:X,mark:fe,done:!1}}),M=BE.map(W=>{const X=F(W.key,W.x,W.z,W.h,!!W.flip);return X.name=W.say?"prop:"+W.say:"",X}),y=dt("div","party-hud",`<div class="party-count paper"></div><div class="party-help paper">${kt.help}</div>`);i.appendChild(y);const D=g.filter(W=>W.id!=="guagua"),T=()=>{const W=D.filter(X=>X.done).length;return y.querySelector(".party-count").textContent=W<D.length?`${kt.count} ${W}/${D.length}`:kt.guaguaReady,W};T();const _=new re(0,Ex,2.35);let v=0,L=-.02,I=0,w=null,U=!1,O=!1,H=0,G=performance.now();const V=W=>(W.x=Math.max(-jn/2+.7,Math.min(jn/2-.7,W.x)),W.z=Math.max(-Kn/2+.9,Math.min(Kn/2-.7,W.z)),W),ue=(W,X)=>{let fe=(X-W)%(Math.PI*2);return fe>Math.PI&&(fe-=Math.PI*2),fe<-Math.PI&&(fe+=Math.PI*2),fe},ie=()=>{const W=i.clientWidth,X=i.clientHeight;t.setSize(W,X,!1),s.aspect=W/X,s.fov=W<X?78:60,s.updateProjectionMatrix()};ie(),addEventListener("resize",ie);const q=W=>{var Ee;const X=Math.min(.05,(W-G)/1e3);if(G=W,w){const P=w.to.clone().sub(_);P.y=0;const Ae=P.length();if(w.yaw!==null&&(v+=ue(v,w.yaw)*Math.min(1,X*6)),Ae<.04){const K=w;(K.yaw===null||Math.abs(ue(v,K.yaw))<.05)&&(w=null,I=0,(Ee=K.then)==null||Ee.call(K))}else _.add(P.normalize().multiplyScalar(Math.min(Ae,X*2.6))),I+=X*9}s.position.set(_.x,Ex+Math.sin(I)*.025,_.z),s.rotation.set(L,v,0,"YXZ");const fe=W/1e3;for(const P of g)P.mark.position.y=P.h+(P.float?.25:0)+.3+Math.sin(fe*3+P.x)*.04,P.mark.visible=!P.done&&!U,P.float&&(P.sprite.position.y=.25+Math.sin(fe*1.6)*.07);t.render(r,s)},Be=W=>{O||(q(W),H=requestAnimationFrame(Be))};H=requestAnimationFrame(Be);const we=(W,X)=>Math.atan2(-(W-_.x),-(X-_.z)),N=W=>{const X=V(new re(W.x,0,W.z).add(new re(_.x-W.x,0,_.z-W.z).setLength(1.45))),fe=Math.atan2(-(W.x-X.x),-(W.z-X.z));U=!0,w={to:X,yaw:fe,then:()=>j(W)}},j=async W=>{if(U=!0,y.classList.add("quiet"),W.id==="guagua"){if(T()<D.length){await Bt(kt.guaguaEarly),U=!1,y.classList.remove("quiet");return}return await Il(),Ce()}if(await Bt(kt.talks[W.id]||[]),W.done||(W.done=!0,ge.chime()),T()===D.length){const X=g.find(fe=>fe.id==="guagua");r.remove(X.mark),X.mark=C("♥","#ff9ec4"),X.mark.position.set(X.x,X.h+.3,X.z),r.add(X.mark)}U=!1,y.classList.remove("quiet")},Ce=async()=>{O=!0,cancelAnimationFrame(H),removeEventListener("resize",ie),i.classList.add("fade-out"),await Ze(500),r.traverse(W=>{var X,fe,Ee,P,Ae,K,k;(fe=(X=W.geometry)==null?void 0:X.dispose)==null||fe.call(X),(Ae=(P=(Ee=W.material)==null?void 0:Ee.map)==null?void 0:P.dispose)==null||Ae.call(P),(k=(K=W.material)==null?void 0:K.dispose)==null||k.call(K)}),t.dispose(),delete window.__party,e(!0)},de=new Jm;let _e=null;n.addEventListener("pointerdown",W=>{U||(_e={x:W.clientX,y:W.clientY,t:performance.now(),yaw:v,pitch:L,moved:!1},n.setPointerCapture(W.pointerId),y.classList.add("seen"))}),n.addEventListener("pointermove",W=>{if(!_e||U)return;const X=W.clientX-_e.x,fe=W.clientY-_e.y;Math.abs(X)+Math.abs(fe)>9&&(_e.moved=!0),_e.moved&&(w=null,v=_e.yaw+X*.0062,L=Math.max(-.5,Math.min(.55,_e.pitch+fe*.004)))});const be=(W,X)=>{const fe=n.getBoundingClientRect();de.setFromCamera(new Qe((W-fe.left)/fe.width*2-1,-((X-fe.top)/fe.height)*2+1),s);const Ee=de.intersectObjects([...g.map(K=>K.sprite),...M.filter(K=>K.name),m,l],!1)[0];if(!Ee)return;const P=Ee.object.name,Ae=g.find(K=>K.id===P);if(Ae)return ge.tap(),N(Ae);if(P.startsWith("prop:")||P==="window"){ge.tap(),U=!0,y.classList.add("quiet"),Bt([{who:"sys",text:P==="window"?kt.window:kt[P.slice(5)]}]).then(()=>{U=!1,y.classList.remove("quiet")});return}if(P==="floor"){const K=V(Ee.point.clone());w={to:K,yaw:we(K.x,K.z)}}};n.addEventListener("pointerup",W=>{const X=_e;_e=null,!(!X||U)&&!X.moved&&performance.now()-X.t<500&&be(W.clientX,W.clientY)}),n.addEventListener("pointercancel",()=>{_e=null}),window.__party={guests:()=>g.map(W=>({id:W.id,done:W.done})),busy:()=>U,go:W=>{const X=g.find(fe=>fe.id===W);X&&!U&&N(X)},look:(W,X=0)=>{v=W,L=X},at:(W,X)=>{_.x=W,_.z=X},stop:()=>{O=!0,cancelAnimationFrame(H)},frame:()=>q(performance.now()),shot:()=>(q(performance.now()),n.toDataURL("image/jpeg",.85))}})}const Ul=(i,e="")=>`<img class="${e}" src="./img/${i}.webp" alt="" draggable="false">`,yE=()=>Ul("cloud"),DE=()=>Ul("puff"),Nl=()=>`<svg class="hills" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
  <path class="h1" d="M0 16 12 9 25 15 40 5 55 14 70 7 86 15 100 8V40H0z"/>
  <path class="h2" d="M0 24 15 17 30 25 48 15 63 24 80 17 100 25V40H0z"/>
  <path class="h3" d="M0 31 20 26 38 33 58 25 78 32 100 27V40H0z"/></svg>`,FE=()=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8h9l3 3h14v15H3z" fill="#f2b94a"/><path d="M3 13h26v13H3z" fill="#f6d68c"/></svg>',ME=i=>`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12h6l8-6v20l-8-6H5z" fill="#f6ecd8"/>${i?'<path d="M23 11q4 5 0 10M26 7q7 9 0 18" fill="none" stroke="#f6ecd8" stroke-width="2.5" stroke-linecap="round"/>':'<path d="M22 12l7 8M29 12l-7 8" stroke="#e58fb0" stroke-width="3" stroke-linecap="round"/>'}</svg>`,ct={arFovH:60,arFovV:80,arTapSize:120,arAssistAfter:20,arAssistSpeed:14,stepShake:1.3,mazeReach:2.9,mazeArrowAfter:15,mazeComeAfter:35,bonkAim:15,mazeAccel:14,mazeMaxSpeed:4,mazeFriction:3,mazeTiltFull:25,mazeDragHintAfter:30,mazeAssistAfter:45,mazeAssistAccel:7};window.TUNE=ct;const Ns=i=>((i+180)%360+360)%360-180,gn=(i,e,t)=>Math.max(e,Math.min(t,i)),ts=i=>{const e=new Image;return e.src=Ne(i),e},gx=["puff-snake","puff-tiger","puff-bear"].map(ts),wE=ts("bg-l2"),SE=ts("bg-l6");ts("shot");[1,2,3,4,5,6].map(i=>ts("bullet"+i));function Ol(i,e,t,n,r){if(!e.complete||!e.naturalWidth)return;const s=Math.max(t/e.naturalWidth,n/e.naturalHeight),o=e.naturalWidth*s,a=e.naturalHeight*s;i.drawImage(e,(t-o)/2,(n-a)/2,o,a),r&&(i.fillStyle=`rgba(16,14,40,${r})`,i.fillRect(0,0,t,n))}function Si(i,e){return new Promise(t=>{i.className="screen space grey",i.style.setProperty("--c",e.color),i.innerHTML=`<img class="scene-bg s${e.id} grey" src="${Ne("scene"+e.id)}" alt=""><div class="scene-fade"></div><div class="flight">
      <h2>${e.gameTitle}</h2><p class="hint paper">${e.gameBrief}</p><button class="big paper" id="go">開始</button></div>`,i.querySelector("#go").addEventListener("click",()=>{ge.tap(),t()})})}function ci(i,e){const t=dt("div","skip-corner");let n=0;t.addEventListener("click",()=>{++n>=5&&e()}),i.appendChild(t)}const bE=[[18,10],[92,26],[164,8],[-122,28],[-52,14]];function zl(i,e,t){const n=Math.PI/180,r=i*n,s=e*n,o=t*n,a=Math.sin(r),x=Math.cos(r),l=Math.sin(s),c=Math.cos(s),d=Math.sin(o),u=Math.cos(o),h=-(u*a*l+x*d),m=-(a*d-x*u*l),E=-c*u;return{yaw:Math.atan2(h,m)/n,pitch:Math.asin(gn(E,-1,1))/n}}async function TE(i,e){return await Si(i,e),new Promise(t=>{var we;i.className="screen ar bonk",i.innerHTML=`<video playsinline muted></video><div class="ar-sky"></div><div class="ar-layer"></div>
      <div class="aim"></div>
      <div class="game-hud"><span class="count"></span><span class="tip">轉一圈找麻糬雲，對準圓圈後按「敲」</span></div>
      <div class="arrow a-left">◀</div><div class="arrow a-right">▶</div><div class="arrow a-up">▲</div><div class="arrow a-down">▼</div>
      <img class="hero" src="${Ne("hero-back")}" alt=""><button class="bonk-btn" id="bonk"><span>敲</span></button>
      <div class="toast"></div>`;const n=i.querySelector("video"),r=i.querySelector(".ar-layer"),s=i.querySelector(".count"),o=i.querySelector(".toast"),a=i.querySelector(".aim"),x=i.querySelector(".hero"),l=i.querySelector("#bonk"),c={l:i.querySelector(".a-left"),r:i.querySelector(".a-right"),u:i.querySelector(".a-up"),d:i.querySelector(".a-down")};new Image().src=Ne("hero-leap");const d=e.finds||[],u=bE.map(([N,j],Ce)=>{const de=dt("div","cloud",yE());return de.style.width=de.style.height="150px",r.appendChild(de),{yaw:N,pitch:j,e:de,found:!1,ph:Ce*1.7,sx:0,sy:0}}),h=Array.from({length:9},(N,j)=>{const Ce=dt("div","puff",DE());return r.appendChild(Ce),{yaw:-170+j*40,pitch:2+j*13%36,e:Ce,ph:j}}),m=()=>{s.textContent=`麻糬雲 ${u.filter(N=>N.found).length} / ${u.length}`};m();let E=null,p=!1;(we=navigator.mediaDevices)==null||we.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(N=>{if(p){N.getTracks().forEach(j=>j.stop());return}E=N,n.srcObject=N,n.play(),i.classList.add("has-cam")}).catch(()=>{});let f=null,F=0,C=8,g=0,M=0;const y=N=>{if(N.alpha==null||N.beta==null||N.gamma==null)return;const j=zl(N.alpha,N.beta,N.gamma);f==null&&(f=j.yaw),F=F+Ns(Ns(j.yaw-f)-F)*.18,C=C+(gn(j.pitch,-45,70)-C)*.18};window.addEventListener("deviceorientation",y);let D=0,T=0,_=!1;const v=N=>{N.target.closest("#bonk")||(_=!0,D=N.clientX,T=N.clientY)},L=N=>{if(!_)return;const j=i.getBoundingClientRect();g-=(N.clientX-D)/j.width*ct.arFovH,M=gn(M+(N.clientY-T)/j.height*ct.arFovV,-50,50),D=N.clientX,T=N.clientY},I=()=>{_=!1};i.addEventListener("pointerdown",v),i.addEventListener("pointermove",L),window.addEventListener("pointerup",I);let w=0,U=performance.now(),O=performance.now(),H=null,G=!1,V=1,ue=1;const ie=N=>{if(p)return;const j=Math.min(.05,(N-O)/1e3);O=N;const Ce=i.getBoundingClientRect();V=Ce.width,ue=Ce.height;const de=F+g,_e=C+M,be=ue*.4,W=(P,Ae)=>({dx:Ns(P-de),dp:Ae-_e});let X=null,fe=1e9;H=null;for(const P of u){const{dx:Ae,dp:K}=W(P.yaw+Math.sin(N/2100+P.ph)*3,P.pitch+Math.cos(N/1700+P.ph)*2);if(P.sx=V/2+Ae/ct.arFovH*V,P.sy=be-K/ct.arFovV*ue,P.e.style.transform=`translate(${P.sx}px, ${P.sy}px) translate(-50%,-50%)`,!P.found){const k=Math.hypot(Ae,K);k<fe&&(fe=k,X=P)}}X&&fe<ct.bonkAim&&(H=X),a.classList.toggle("on",!!H),l.classList.toggle("ready",!!H),h.forEach(P=>{const{dx:Ae,dp:K}=W(P.yaw+Math.sin(N/1500+P.ph)*6,P.pitch+Math.cos(N/1100+P.ph)*4);P.e.style.transform=`translate(${V/2+Ae/ct.arFovH*V}px, ${be-K/ct.arFovV*ue}px)`});const Ee={l:!1,r:!1,u:!1,d:!1};if(X&&!H){const{dx:P,dp:Ae}=W(X.yaw,X.pitch);if(Math.abs(P)>ct.arFovH/2-8?(Ee.l=P<0,Ee.r=P>0):Math.abs(Ae)>ct.arFovV/2-14&&(Ee.u=Ae>0,Ee.d=Ae<0),(N-U)/1e3>ct.arAssistAfter){const K=ct.arAssistSpeed*j,k=Math.hypot(P,Ae)||1;k>2&&(X.yaw-=P/k*K,X.pitch-=Ae/k*K)}}c.l.classList.toggle("on",Ee.l),c.r.classList.toggle("on",Ee.r),c.u.classList.toggle("on",Ee.u),c.d.classList.toggle("on",Ee.d),w=requestAnimationFrame(ie)};w=requestAnimationFrame(ie);const q=async()=>{if(G||p)return;G=!0;const N=H,j=x.getBoundingClientRect(),Ce=i.getBoundingClientRect();if(x.src=Ne("hero-leap"),ge.whoosh(),N){N.found=!0,U=performance.now();const de=N.sx-(j.left-Ce.left+j.width/2),_e=N.sy+30-(j.top-Ce.top+j.height*.35);x.style.transition="transform .26s cubic-bezier(.3,0,.7,1)",x.style.transform=`translate(${de}px, ${_e}px) scale(.42)`,await Ze(260),ge.slam(),ge.pop(),N.e.classList.add("bonked");const be=dt("div","bonk-pop","咚！");be.style.left=N.sx+"px",be.style.top=N.sy+"px",i.appendChild(be),setTimeout(()=>be.remove(),700),i.classList.add("bonk-shake"),setTimeout(()=>i.classList.remove("bonk-shake"),260),await Ze(240),N.e.classList.add("found"),ge.chime();const W=u.filter(X=>X.found).length;o.textContent=d[W-1]||"",o.classList.add("show"),setTimeout(()=>o.classList.remove("show"),2600),m(),x.style.transition="transform .3s ease-out",x.style.transform="",await Ze(300),x.src=Ne("hero-back"),G=!1,W===u.length&&Be()}else x.style.transition="transform .16s ease-out",x.style.transform="translateY(-46px) rotate(-6deg)",await Ze(170),x.style.transition="transform .2s ease-in",x.style.transform="",await Ze(210),x.src=Ne("hero-back"),G=!1};l.addEventListener("click",q);const Be=async()=>{p||(await Ze(2200),p=!0,cancelAnimationFrame(w),window.removeEventListener("deviceorientation",y),window.removeEventListener("pointerup",I),i.removeEventListener("pointerdown",v),i.removeEventListener("pointermove",L),E==null||E.getTracks().forEach(N=>N.stop()),t())};ci(i,()=>{u.forEach(N=>N.found=!0),Be()}),window.__bonk={look:(N,j)=>{g=N-F,M=j-C},spots:()=>u.map(N=>[N.yaw,N.pitch,N.found]),locked:()=>!!H,hit:q}})}Object.assign(ct,{drawPuffs:10,drawPuffSpeed:2,drawSeconds:8,drawEasyAfter:2,drawHintAfter:3,drawGiveUpAfter:5,drawSnap:.7});async function PE(i,e){return await Si(i,e),new Promise(t=>{const n=ct;i.className="screen draw",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="count"></span><span class="tip"></span></div>
      <div class="draw-btns hidden"><button class="big paper" id="release">放它們進來</button><button class="link" id="redo">重畫</button></div>`;const r=i.querySelector("canvas"),s=r.getContext("2d"),o=i.querySelector(".count"),a=i.querySelector(".tip"),x=i.querySelector(".draw-btns"),l=new Image;l.src=Ne("nuonuo");const c=9;let d=0,u=0,h=1,m=14;(()=>{const W=i.getBoundingClientRect();d=W.width,u=W.height;const X=Math.min(2,window.devicePixelRatio||1);r.width=d*X,r.height=u*X,r.style.width=d+"px",r.style.height=u+"px",s.setTransform(X,0,0,X,0,0),h=d/c,m=u/h})();const p=(W,X,fe,Ee,P,Ae=28)=>Array.from({length:Ae+1},(K,k)=>{const Y=Ee+(P-Ee)*k/Ae;return{x:W+Math.cos(Y)*fe,y:X+Math.sin(Y)*fe}}),f=W=>{const X=m*.84,fe={x:0,y:X,w:c,h:m-X};if(W===0){const P={x:c/2,y:X-.8};return{nuo:P,solids:[fe],pipes:[{x:c/2,y:m*.16}],ink:6.5,hint:p(P.x,X,1.7,Math.PI,Math.PI*2)}}if(W===1){const P={x:c/2,y:X-.8},Ae=m*.56;return{nuo:P,solids:[fe,{x:0,y:Ae,w:c*.3,h:X-Ae},{x:c*.7,y:Ae,w:c*.3,h:X-Ae}],pipes:[{x:c*.14,y:m*.16},{x:c*.86,y:m*.16}],ink:5,hint:[{x:c*.3,y:Ae+.5},{x:c*.7,y:Ae+.5}]}}const Ee={x:c/2,y:m*.5};return{nuo:Ee,solids:[{x:c/2-1.1,y:Ee.y+.8,w:2.2,h:.35}],pipes:[{x:c*.12,y:m*.2},{x:c*.88,y:m*.2},{x:c/2,y:m*.9}],ink:12,hint:p(Ee.x,Ee.y,1.75,0,Math.PI*2,40)}};let F=0,C=f(0),g=0,M="draw",y=[],D=0,T=!1,_=0,v=!1,L=0,I=0,w=[];const U=(W,X,fe=0)=>W.x>X.x-fe&&W.x<X.x+X.w+fe&&W.y>X.y-fe&&W.y<X.y+X.h+fe,O=W=>Math.hypot(W.x-C.nuo.x,W.y-C.nuo.y)>.95&&!C.solids.some(X=>U(W,X,-.05)),H=()=>{o.textContent=`拉糖牆 ${F+1} / 3`,a.textContent=M==="draw"?"用手指畫一條線，擋在諾諾和管線之間。不用急。":M==="ready"?"畫好了嗎？可以重畫。":M==="run"?"撐住！":M==="won"?"擋住了！":"差一點！再畫一次。",x.classList.toggle("hidden",M!=="ready")},G=W=>{const X=r.getBoundingClientRect();return{x:(W.clientX-X.left)/h,y:(W.clientY-X.top)/h}},V=W=>{if(M!=="draw"&&M!=="ready")return;const X=G(W);O(X)&&(M="draw",y=[X],D=0,T=!0,H())},ue=W=>{if(!T)return;const X=G(W),fe=y[y.length-1],Ee=Math.hypot(X.x-fe.x,X.y-fe.y);Ee<.1||!O(X)||D+Ee>C.ink||(y.push(X),D+=Ee)},ie=(W,X)=>{const fe=gn(W.x,X.x,X.x+X.w),Ee=gn(W.y,X.y,X.y+X.h);if(fe!==W.x||Ee!==W.y)return{x:fe,y:Ee};const P=[W.x-X.x,X.x+X.w-W.x,W.y-X.y,X.y+X.h-W.y],Ae=Math.min(...P);return Ae===P[0]?{x:X.x,y:W.y}:Ae===P[1]?{x:X.x+X.w,y:W.y}:Ae===P[2]?{x:W.x,y:X.y}:{x:W.x,y:X.y+X.h}},q=()=>{if(!T)return;if(T=!1,D<.8){y=[],D=0;return}const W=y[0],X=y[y.length-1];if(D>3&&Math.hypot(W.x-X.x,W.y-X.y)<1.1)y.push({...W});else for(const fe of[0,1]){const Ee=fe?y[y.length-1]:y[0];let P=null,Ae=n.drawSnap;for(const K of C.solids){const k=ie(Ee,K),Y=Math.hypot(k.x-Ee.x,k.y-Ee.y);Y<Ae&&(Ae=Y,P=k)}P&&(fe?y.push(P):y.unshift(P))}M="ready",ge.tap(),H()};r.addEventListener("pointerdown",V),r.addEventListener("pointermove",ue),window.addEventListener("pointerup",q);const Be=()=>{const W=g>=n.drawEasyAfter,X=Math.round(n.drawPuffs*(W?.6:1));w=Array.from({length:X},(fe,Ee)=>{const P=Ee%C.pipes.length;return{x:C.pipes[P].x,y:C.pipes[P].y,vx:0,vy:0,at:Ee*2.4/X,pipe:P,ph:Ee*1.7,live:!1}}),M="run",_=performance.now(),ge.whoosh(),H()};x.querySelector("#release").addEventListener("click",Be),x.querySelector("#redo").addEventListener("click",()=>{y=[],D=0,M="draw",H()});const we=()=>{const W=[];for(let X=1;X<y.length;X++)W.push([y[X-1],y[X],.13]);for(const X of C.solids){const fe=[{x:X.x,y:X.y},{x:X.x+X.w,y:X.y},{x:X.x+X.w,y:X.y+X.h},{x:X.x,y:X.y+X.h}];for(let Ee=0;Ee<4;Ee++)W.push([fe[Ee],fe[(Ee+1)%4],.02])}return W},N=()=>{if(!v){if(F++,F>=3)return be();C=f(F),g=0,y=[],D=0,w=[],M="draw",H()}},j=()=>{M="lost",g++,ge.wrong(),H(),setTimeout(()=>{if(!v){if(g>=n.drawGiveUpAfter){M="won",a.textContent="毛球累了，自己飄走了。",ge.chime(),setTimeout(N,1600);return}w=[],y=[],D=0,M="draw",H(),g>=n.drawHintAfter&&(a.textContent="照著虛線畫畫看。")}},1300)},Ce=.24;let de=performance.now();const _e=W=>{if(v)return;const X=Math.min(.033,(W-de)/1e3);if(de=W,M==="run"){const K=(W-_)/1e3,k=we(),Y=Math.max(...C.pipes.map(te=>Math.hypot(te.x-C.nuo.x,te.y-C.nuo.y))),he=Math.max(n.drawPuffSpeed,Y/2.5)*(g>=n.drawEasyAfter?.75:1);for(const te of w){if(K<te.at)continue;te.live=!0;const S=C.nuo.x-te.x,A=C.nuo.y-te.y,z=Math.hypot(S,A)||1,J=Math.sin(W/400+te.ph)*.6,se=(S/z-A/z*J)*he,ne=(A/z+S/z*J)*he;te.vx+=(se-te.vx)*.08,te.vy+=(ne-te.vy)*.08,te.x+=te.vx*X,te.y+=te.vy*X;for(let Te=0;Te<2;Te++)for(const[ye,Fe,Ue]of k){const ve=Fe.x-ye.x,oe=Fe.y-ye.y,le=ve*ve+oe*oe||1e-6,Le=gn(((te.x-ye.x)*ve+(te.y-ye.y)*oe)/le,0,1),me=ye.x+ve*Le,Me=ye.y+oe*Le;let De=te.x-me,Ge=te.y-Me;const B=Math.hypot(De,Ge),Z=Ce+Ue;if(B<Z){B<1e-4&&(De=-oe,Ge=ve);const b=Math.hypot(De,Ge)||1;De/=b,Ge/=b,te.x=me+De*Z,te.y=Me+Ge*Z;const $=te.vx*De+te.vy*Ge;$<0&&(te.vx-=$*De,te.vy-=$*Ge)}}if(te.x=gn(te.x,Ce,c-Ce),te.y=gn(te.y,Ce,m-Ce),Math.hypot(te.x-C.nuo.x,te.y-C.nuo.y)<Ce+.6){j();break}}M==="run"&&K>n.drawSeconds&&(M="won",ge.chime(),H(),setTimeout(N,1500))}M==="won"&&(I+=X*6),s.fillStyle="#1b1a3c",s.fillRect(0,0,d,u),Ol(s,wE,d,u,.3);for(const K of C.solids)s.fillStyle="rgba(12,9,34,.35)",s.fillRect(K.x*h+3,K.y*h+5,K.w*h,K.h*h),s.fillStyle=F<2||K.h>1?"#f3b7cb":"#f6ecd8",s.fillRect(K.x*h,K.y*h,K.w*h,K.h*h),s.fillStyle="rgba(255,255,255,.35)",s.fillRect(K.x*h,K.y*h,K.w*h,5);for(const K of C.pipes)s.fillStyle="#56557a",s.beginPath(),s.arc(K.x*h,K.y*h,.62*h,0,7),s.fill(),s.fillStyle="#100f26",s.beginPath(),s.arc(K.x*h,K.y*h,.42*h,0,7),s.fill();s.save(),s.translate(C.nuo.x*h,C.nuo.y*h),s.rotate(I+F*2.1),s.strokeStyle="#f2b94a",s.lineWidth=.12*h,s.beginPath(),s.arc(0,0,.82*h,0,7),s.stroke();for(let K=0;K<6;K++)s.rotate(Math.PI/3),s.beginPath(),s.moveTo(0,0),s.lineTo(.82*h,0),s.lineWidth=.05*h,s.stroke();if(s.restore(),l.complete&&l.naturalWidth){const K=1.45*h,k=K*(l.naturalWidth/l.naturalHeight);s.drawImage(l,C.nuo.x*h-k/2,C.nuo.y*h-K/2,k,K)}const fe=K=>{s.beginPath(),K.forEach((k,Y)=>Y?s.lineTo(k.x*h,k.y*h):s.moveTo(k.x*h,k.y*h))};g>=n.drawHintAfter&&(M==="draw"||M==="ready")&&(s.setLineDash([10,12]),s.strokeStyle="rgba(246,236,216,.6)",s.lineWidth=4,fe(C.hint),s.stroke(),s.setLineDash([])),y.length>1&&(s.lineCap="round",s.lineJoin="round",s.strokeStyle="rgba(12,9,34,.4)",s.lineWidth=.3*h,s.save(),s.translate(2,4),fe(y),s.stroke(),s.restore(),s.strokeStyle="#e58fb0",s.lineWidth=.28*h,fe(y),s.stroke(),s.strokeStyle="#fbd6e3",s.lineWidth=.08*h,s.setLineDash([14,10]),fe(y),s.stroke(),s.setLineDash([]));for(const K of w){if(!K.live)continue;const k=K.x*h,Y=K.y*h,he=Ce*h,te=gx[Math.round(K.ph/1.7)%gx.length];if(s.globalAlpha=M==="won"?.35:1,te.complete&&te.naturalWidth){const S=he*3.1,A=S*te.naturalWidth/te.naturalHeight;s.save(),s.translate(k,Y),K.vx>.01&&s.scale(-1,1),s.rotate(Math.sin(W/160+K.ph)*.08),s.drawImage(te,-A/2,-S/2,A,S),s.restore()}else{s.fillStyle="#8b8a99";for(let S=0;S<5;S++){const A=S/5*6.28+K.ph;s.beginPath(),s.arc(k+Math.cos(A)*he*.5,Y+Math.sin(A)*he*.5,he*.7,0,7),s.fill()}}s.globalAlpha=1}const Ee=d*.5,P=(d-Ee)/2,Ae=88;if((M==="draw"||M==="ready")&&(s.fillStyle="rgba(246,236,216,.2)",s.fillRect(P,Ae,Ee,10),s.fillStyle="#e58fb0",s.fillRect(P,Ae,Ee*(1-D/C.ink),10)),M==="run"){const K=1-(W-_)/1e3/n.drawSeconds;s.fillStyle="rgba(246,236,216,.2)",s.fillRect(P,Ae,Ee,10),s.fillStyle="#f2b94a",s.fillRect(P,Ae,Ee*Math.max(0,K),10)}L=requestAnimationFrame(_e)};H(),L=requestAnimationFrame(_e);const be=()=>{v||(v=!0,cancelAnimationFrame(L),window.removeEventListener("pointerup",q),t())};ci(i,be)})}Object.assign(ct,{scanRef:{blue:193,lime:60,orange:41,peach:14,pink:337},scanLime:.68,scanSatMin:.16,scanValMin:.3,scanShare:.6,scanSpread:22,scanReach:30,scanFillSeconds:1.3,scanHelpAfter:45,scanTorch:!0});const en=[{key:"blue",name:"藍色",c:"#1d8fd0"},{key:"green",name:"綠色",c:"#9fc63c"},{key:"yellow",name:"黃色",c:"#e8dc55"},{key:"orange",name:"橘色",c:"#f5a03c"},{key:"peach",name:"粉橘色",c:"#f59a86"},{key:"pink",name:"桃紅色",c:"#f0447c"}];function RE(i,e,t){i/=255,e/=255,t/=255;const n=Math.max(i,e,t),r=Math.min(i,e,t),s=n-r;let o=0;return s&&(n===i?o=(e-t)/s%6:n===e?o=(t-i)/s+2:o=(i-e)/s+4,o*=60,o<0&&(o+=360)),[o,n?s/n:0,n]}const Hl=(i,e)=>{const t=Math.abs(i-e)%360;return t>180?360-t:t};function LE(i,e){let t=0,n=0,r=0,s=0,o=0,a=0,x=0,l=0;const c=[];for(let m=0;m<i.length;m+=16){const[E,p,f]=RE(i[m],i[m+1],i[m+2]);t++,s+=i[m],o+=i[m+1],a+=i[m+2],x+=p,l+=f,p>=e.scanSatMin&&f>=e.scanValMin&&(c.push(E),n+=Math.cos(E*Math.PI/180),r+=Math.sin(E*Math.PI/180))}let d=Math.atan2(r,n)*180/Math.PI;d<0&&(d+=360);const u=c.filter(m=>Hl(m,d)<=e.scanSpread).length,h=t?u/t:0;return{hue:d,sat:x/t,val:l/t,share:h,rgb:[s/t|0,o/t|0,a/t|0],one:h>=e.scanShare}}function Gl(i,e,t,n){const r=n.scanRef,s=Object.keys(r).map(x=>({k:x,d:Hl(i,r[x])})).sort((x,l)=>x.d-l.d)[0];if(s.d>n.scanReach)return null;if(s.k!=="lime")return s.k in t?"seen":s.k;const o=e>=n.scanLime?"green":"yellow",a=o==="green"?"yellow":"green";return o in t?a in t?"seen":a:o}async function Vl(i,e){var o,a;const t=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1});i.srcObject=t,await i.play().catch(()=>{});const n=t.getVideoTracks()[0],r=async x=>{try{return await n.applyConstraints({advanced:[{torch:x}]}),!0}catch{return!1}};let s=!1;if(e.scanTorch){const x=await r(!0),l=((o=n.getSettings)==null?void 0:o.call(n))||{},c=((a=n.getCapabilities)==null?void 0:a.call(n))||{};s=x&&(l.torch===!0||c.torch===!0||"torch"in c)}return{stream:t,torch:s,setTorch:r}}function Wl(i,e){if(!e.torch)return;const t=dt("button","torch-btn on");t.setAttribute("type","button"),t.setAttribute("aria-label","手電筒"),t.textContent="🔦";let n=!0;t.addEventListener("click",async()=>{const r=!n;await e.setTorch(r)&&(n=r,t.classList.toggle("on",n),ge.tap())}),i.appendChild(t)}function Xl(i,e,t){if(i.readyState<2||!i.videoWidth)return null;const n=Math.min(i.videoWidth,i.videoHeight)*.26;return e.drawImage(i,(i.videoWidth-n)/2,(i.videoHeight-n)/2,n,n,0,0,48,48),LE(e.getImageData(0,0,48,48).data,t)}async function kE(i,e){return await Si(i,e),new Promise(t=>{const n=ct;i.className="screen ar scanlvl",i.innerHTML=`<video playsinline muted></video><div class="ar-sky storm"></div><div class="bolt"></div>
      <div class="game-hud"><span class="count">補丁 0 / ${en.length}</span><span class="tip">把補丁貼近鏡頭，讓顏色填滿圈圈</span></div>
      <div class="patches">${en.map(w=>`<i data-k="${w.key}" style="--c:${w.c}"></i>`).join("")}</div>
      <div class="reticle" style="background-image:url(${Ne("scan-ring")})"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="47.5" class="r-bg"/><circle cx="60" cy="60" r="47.5" class="r-fill" pathLength="100"/></svg><i class="swatch"></i></div>
      <button class="big paper found-btn hidden">幫我補一塊</button><div class="toast"></div>`;const r=i.querySelector("video"),s=i.querySelector(".tip"),o=i.querySelector(".count"),a=i.querySelector(".r-fill"),x=i.querySelector(".swatch"),l=i.querySelector(".found-btn"),c=i.querySelector(".toast"),d=i.querySelector(".reticle"),u=document.createElement("canvas");u.width=u.height=48;const h=u.getContext("2d",{willReadFrequently:!0}),m={};let E=null,p=!1,f=0,F=0,C=performance.now(),g=C,M=null,y=!1,D=0;const T=(w,U=1800)=>{c.textContent=w,c.classList.add("show"),setTimeout(()=>{c.textContent===w&&!p&&c.classList.remove("show")},U)},_=()=>{s.textContent="相機打不開。找到補丁後，按下面的按鈕。",l.classList.remove("hidden")};navigator.mediaDevices?Vl(r,n).then(w=>{if(p){w.stream.getTracks().forEach(U=>U.stop());return}E=w.stream,i.classList.add("has-cam"),Wl(i,w),w.torch||(s.textContent="把補丁貼近鏡頭，讓顏色填滿圈圈。別讓手機的影子蓋住它")}).catch(_):_();const v=(w,U)=>{var G;m[w]=U,g=performance.now(),f=0,M=null,y=!0,l.classList.add("hidden");const O=en.find(V=>V.key===w),H=Object.keys(m).length;if((G=i.querySelector(`.patches [data-k="${w}"]`))==null||G.classList.add("on"),o.textContent=`補丁 ${H} / ${en.length}`,ge.chime(),i.classList.add("zap"),setTimeout(()=>{p||i.classList.remove("zap")},700),H>=en.length)return I();T(`${O.name}的補丁，縫回去了！還差 ${en.length-H} 塊。`)},L=()=>{if(p)return;const w=performance.now(),U=(w-C)/1e3;C=w;let O=null,H=0;const G=Xl(r,h,n);if(G&&G.one){H=G.hue,x.style.background=`rgb(${G.rgb.join(",")})`,x.style.opacity="1";const V=Gl(H,G.sat,m,n);V==="seen"?w-D>2600&&!y&&(D=w,T("這個顏色補過了，找別的顏色。",1500)):O=V}else x.style.opacity=".25",y=!1;y&&(O=null),O!==M&&(M=O,f=0),O&&(f=Math.min(1,f+U/n.scanFillSeconds),w-F>260&&(ge.blip(900+f*600),F=w),a.style.stroke=en.find(V=>V.key===O).c),d.classList.toggle("hot",!!O),a.style.strokeDasharray=`${f*100} 100`,a.style.opacity=f>0?"1":"0",(w-g)/1e3>n.scanHelpAfter&&l.classList.remove("hidden"),O&&f>=1&&v(O,H),p||setTimeout(L,110)},I=async()=>{p||(p=!0,ge.chime(),i.classList.add("zap","done"),c.textContent="六塊補丁都縫回去了！腸腸的圍巾，把閃電接住了。",c.classList.add("show"),l.classList.add("hidden"),await Ze(2800),E==null||E.getTracks().forEach(w=>w.stop()),t())};l.addEventListener("click",()=>{const w=en.find(U=>!(U.key in m));w&&v(w.key,-999)}),ci(i,I),L(),window.__scan={found:()=>({...m}),meter:()=>f,target:()=>M}})}function IE(i){const e=ct;i.className="screen ar scanlvl scantest",i.innerHTML=`<video playsinline muted></video>
    <div class="st-read paper"><b class="st-hue">—</b><span class="st-more">把一張便利貼貼近鏡頭</span></div>
    <div class="reticle" style="background-image:url(${Ne("scan-ring")})"><i class="swatch"></i></div>
    <div class="st-log"></div>
    <div class="st-keys">${en.map(u=>`<button type="button" data-k="${u.key}" style="--c:${u.c}">${u.name}</button>`).join("")}</div>`;const t=i.querySelector("video"),n=i.querySelector(".st-hue"),r=i.querySelector(".st-more"),s=i.querySelector(".swatch"),o=i.querySelector(".st-log"),a=document.createElement("canvas");a.width=a.height=48;const x=a.getContext("2d",{willReadFrequently:!0});let l="…",c=null;const d={};navigator.mediaDevices?Vl(t,e).then(u=>{l=u.torch?"可開關":"開不了",i.classList.add("has-cam"),Wl(i,u)}).catch(()=>{r.textContent="相機打不開（要允許相機權限）"}):r.textContent="這台手機打不開相機",setInterval(()=>{if(c=Xl(t,x,e),!c)return;const u=c.one?Gl(c.hue,c.sat,{},e):null,h=en.find(m=>m.key===u);n.textContent=c.one?`色相 ${Math.round(c.hue)}°`:"顏色不夠滿",r.textContent=`飽和 ${c.sat.toFixed(2)}　亮度 ${c.val.toFixed(2)}　填滿 ${Math.round(c.share*100)}%　手電筒：${l}　判定：${h?h.name:"無"}`,s.style.background=`rgb(${c.rgb.join(",")})`},200),i.querySelector(".st-keys").addEventListener("click",u=>{var E;const h=(E=u.target.closest("button"))==null?void 0:E.getAttribute("data-k");if(!h||!c)return;const m=en.find(p=>p.key===h);d[h]=`<span style="color:${m.c}">■</span> ${h} ${Math.round(c.hue)}° s${c.sat.toFixed(2)} v${c.val.toFixed(2)} ${Math.round(c.share*100)}%`,o.innerHTML=en.filter(p=>d[p.key]).map(p=>`<div>${d[p.key]}</div>`).join("")+`<div>torch ${l}</div>`,ge.tap()})}Object.assign(ct,{compassTarget:245,compassTolerance:30,compassHold:1.2,compassButtonAfter:8,skyAssistAfter:20,skyTapRadius:56});Object.assign(ct,{bossSeconds:70,bossShotDamage:.1,bossBulletSpeed:90,bossSlowPerHit:.88,bossAssistEvery:4,bossAssistCooldown:9,bossAssistDamage:4});async function UE(i,e){return await Si(i,e),zt("boss1",.7),new Promise(t=>{const n=ct,r=_t.map((oe,le)=>({key:oe.pirate,name:ai[oe.pirate].name,color:oe.color,cameo:ko.cameos[le],seen:0}));i.className="screen boss",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="tip">按住螢幕拖動星塵號。會自動發射。</span></div>
      <div class="cameo"><img alt=""><p class="paper"></p></div><div class="toast"></div>`;const s=i.querySelector("canvas"),o=s.getContext("2d"),a=i.querySelector(".toast"),x=i.querySelector(".tip"),l=i.querySelector(".cameo"),c=l.querySelector("img"),d=l.querySelector("p");r.forEach(oe=>{new Image().src=Ne(oe.key)});let u=0,h=0;(()=>{const oe=i.getBoundingClientRect();u=oe.width,h=oe.height;const le=Math.min(2,window.devicePixelRatio||1);s.width=u*le,s.height=h*le,s.style.width=u+"px",s.style.height=h+"px",o.setTransform(le,0,0,le,0,0)})();const E=new Image;E.src=Ne("boss");const p=new Image;p.src=Ne("ship");const f=(oe,le=26)=>{const Le=document.createElement("canvas");Le.width=Le.height=le*2;const me=Le.getContext("2d"),Me=me.createRadialGradient(le,le,0,le,le,le);return Me.addColorStop(0,"#fff"),Me.addColorStop(.22,oe),Me.addColorStop(.5,oe+"66"),Me.addColorStop(1,oe+"00"),me.fillStyle=Me,me.fillRect(0,0,le*2,le*2),Le},F={},C=oe=>F[oe]||(F[oe]=f(oe));let g=[];const M=(oe,le,Le,me=6,Me=160)=>{for(let De=0;De<me;De++){const Ge=Math.random()*6.283,B=Me*(.3+Math.random());g.push({x:oe,y:le,vx:Math.cos(Ge)*B,vy:Math.sin(Ge)*B,life:0,max:.35+Math.random()*.35,c:Le,r:5+Math.random()*7})}};let y=0,D=!1,T=0,_=0,v=0,L=!1,I=null,w=[],U=[],O=100,H=1,G=1,V=0,ue=0,ie="#fff",q=0,Be=!1,we=0;const N={x:u/2,y:h*.72};let j=null,Ce=-1;const de=()=>({x:u/2+Math.sin(q*.7)*u*.18,y:h*.2+Math.sin(q*1.3)*10}),_e=_t.map(oe=>oe.color),be=oe=>{a.textContent=oe,a.classList.add("show"),setTimeout(()=>a.classList.remove("show"),1700)},W=oe=>{if(Ce!==-1)return;Ce=oe.pointerId;const le=s.getBoundingClientRect();j={x:oe.clientX-le.left,y:oe.clientY-le.top}},X=oe=>{if(oe.pointerId!==Ce)return;const le=s.getBoundingClientRect();j={x:oe.clientX-le.left,y:oe.clientY-le.top}},fe=oe=>{oe.pointerId===Ce&&(Ce=-1,j=null)};s.addEventListener("pointerdown",W),s.addEventListener("pointermove",X),window.addEventListener("pointerup",fe),window.addEventListener("pointercancel",fe);let Ee=[],P=3,Ae=0,K=!1,k=-1;const Y=()=>!Be&&(H===1||H===2),he=async()=>{K=!0,D=!0;let oe=Ae<r.length?Ae:Math.floor(Math.random()*r.length);Ae>=r.length&&oe===k&&(oe=(oe+1)%r.length);const le=r[oe],Le=Ae%2===0;if(k=oe,Ae++,y=.001,ge.static(),await Ze(1100),Y()){const me=de();y=0,T=.5,ue=.45,ie=le.color,ge.slam();const Me=De=>({x:me.x,y:me.y,vx:0,vy:0,c:le.color,doom:!0,...De});if(oe===0)for(let De=0;De<36;De++)w.push(Me({mode:"ring",a:De/12*6.283+Math.floor(De/12)*.17,r:h*.62+Math.floor(De/12)*46,c:De%2?"#c9b6e4":"#8f86b8"}));else if(oe===1)for(const De of[-1,1])for(let Ge=0;Ge<15;Ge++)for(let B=0;B<2;B++)w.push(Me({mode:"cage",dir:De,x:De<0?-20-B*30:u+20+B*30,y:h*.3+Ge*(h*.6/14),c:(Ge+B)%2?"#f3b7cb":"#fff0c2"}));else if(oe===2)for(let De=0;De<20;De++)w.push(Me({mode:"home",vx:Math.cos(De*.314)*260,vy:Math.sin(De*.314)*260,c:De%2?"#39a9a3":"#fff7a8"}));else if(oe===3){_=Math.max(80,(N.y-me.y-120)/1.9);for(let De=0;De<5;De++)for(let Ge=0;Ge<14;Ge++)w.push(Me({mode:"fall",x:(Ge+(De%2?.5:0))*(u/12)+De*14,y:me.y+60-De*34,c:Ge%3?"#a9b5ee":"#e6ecff"}))}else if(oe===4){L=!0;for(let De=0;De<16;De++)w.push(Me({mode:"ring",a:De/16*6.283,r:h*.5,c:De%2?"#ff7ab8":"#96557c"}))}else w.push(Me({mode:"orb",r:30,c:"#8f9bdc"}))}if(y=0,await Ze(500),c.src=Ne(le.key),d.textContent=`${le.name}：「${le.cameo.lines[Math.min(le.seen,le.cameo.lines.length-1)]}」`,le.seen++,l.style.setProperty("--c",le.color),l.className="cameo "+(Le?"left":"right"),l.offsetWidth,l.classList.add("in"),ge.blip(600+oe*80),await Ze(950),Y()){const me=Le?64:u-64,Me=h-250,De=de(),Ge=Math.atan2(De.y-Me,De.x-me);for(let Z=-4;Z<=4;Z++)Ee.push({x:me,y:Me,vx:Math.cos(Ge+Z*.11)*(380+Math.abs(Z)*22),vy:Math.sin(Ge+Z*.11)*(380+Math.abs(Z)*22),ch:le.cameo.shot,rot:Math.random()*6,c:le.color});const B=Z=>({kind:"circle",x:N.x,y:N.y,r:0,v:900,c:le.color,t:0,...Z});I=B(oe===0?{icon:"🔨"}:oe===1?{kind:"bandx",x:-80,v:u/.55,icon:"wheel"}:oe===2?{kind:"chain",x:me,y:Me,pts:w.filter(Z=>Z.doom).sort((Z,b)=>Math.hypot(Z.x-me,Z.y-Me)-Math.hypot(b.x-me,b.y-Me)).map(Z=>({x:Z.x,y:Z.y}))}:oe===3?{kind:"bandy",y:-60,v:h/.6,icon:"⭐"}:oe===4?{x:me,y:Me,v:1100,icon:"🕯️"}:{kind:"bandx",x:u+80,v:-u/.45,icon:"🐾"}),L=!1,ue=.3,ie=le.color,ge.whoosh(),ge.chime(),M(me,Me,le.color,18,260)}else w=w.filter(me=>!me.doom),L=!1;await Ze(1200),l.classList.remove("in"),w=w.filter(me=>!me.doom),L=!1,D=!1,await Ze(350),K=!1,P=q+(Ae<r.length?2:4+Math.random()*4)},te=async()=>{H="shield",w=[],U=[],ge.slam(),be("海盜王張開了一層護盾！"),await Ze(1500),await Rl(ko.question,ko.clues),H=2,ue=1,ie="#fff",ge.tear(),be("護盾碎了！海盜們，一起上！"),x.textContent="躲進發光的那一排。海盜們會來幫忙！",P=Math.min(P,q+1.5)};let S=0,A=0,z=0,J=0,se=2,ne=2,Te=0,ye=0,Fe=performance.now();const Ue=oe=>{if(Be)return;const le=Math.min(.033,(oe-Fe)/1e3);Fe=oe;const Le=H===1||H===2;Le&&(q+=le);const me=de(),Me=n.bossBulletSpeed*G;if(Le){if(O-=100/n.bossSeconds*le,!K&&q>P&&(P=q+99,he()),j&&(N.x+=(gn(j.x,20,u-20)-N.x)*.35,N.y+=(gn(j.y-78,h*.34,h-70)-N.y)*.35),oe-ye>170&&(U.push({x:N.x,y:N.y-24}),ye=oe),H===1){const B=Math.floor(q/6)%2;if(!D&&B===0&&q-S>1.7){S=q;const Z=Math.atan2(N.y-me.y,N.x-me.x)+(Math.random()-.5)*.6;for(let b=0;b<16;b++){const $=b/16*6.283;Math.abs(Ns(($-Z)*180/Math.PI))<34||w.push({x:me.x,y:me.y,vx:Math.cos($),vy:Math.sin($),c:_e[b%6]})}}if(!D&&B===1&&q-A>2.2){A=q;const Z=Math.atan2(N.y-me.y,N.x-me.x);for(const b of[-.55,-.3,.3,.55])w.push({x:me.x,y:me.y,vx:Math.cos(Z+b),vy:Math.sin(Z+b),c:_e[Math.abs(Math.round(b*10))%6]})}O<=50&&te()}else{const B=Math.floor(q/7)%2;if(!D){if(B===0){if(q-Te>5&&(Te=q,se=ne,ne=(se+1+Math.floor(Math.random()*4))%6),q-z>.55){z=q;for(let Z=0;Z<6;Z++)Z!==se&&!(q-Te>3.6&&Z===ne)&&w.push({x:(Z+.5)*(u/6),y:h*.3,vx:0,vy:1.25,c:_e[Z]})}}else if(q-J>.16){J=q;for(const Z of[0,Math.PI]){const b=q*1.4+Z;w.push({x:me.x,y:me.y,vx:Math.cos(b),vy:Math.sin(b),c:_e[Math.floor(q*3)%6]})}}}O<=0&&(H="end",w=[],ue=1.6,ie="#fff",ge.chime(),ge.tear(),be("顏色，全都散開了——"),setTimeout(ve,2400))}for(const B of w){if(!B.doom){B.x+=B.vx*Me*le,B.y+=B.vy*Me*le;continue}if(B.mode==="ring")B.r=Math.max(96,B.r-h*.26*le),B.a+=.7*le,B.x=N.x+Math.cos(B.a)*B.r,B.y=N.y+Math.sin(B.a)*B.r;else if(B.mode==="cage"){const Z=N.x+B.dir*78;B.x=B.dir<0?Math.min(Z,B.x+u/2.4*le):Math.max(Z,B.x-u/2.4*le),B.y+=Math.sin(q*5+B.y)*8*le}else if(B.mode==="home"){const Z=N.x-B.x,b=N.y-B.y,$=Math.hypot(Z,b)||1;$>84&&(B.vx+=Z/$*620*le,B.vy+=b/$*620*le);const ce=Math.hypot(B.vx,B.vy),pe=$>84?300:40;ce>pe&&(B.vx*=pe/ce,B.vy*=pe/ce),B.x+=B.vx*le,B.y+=B.vy*le}else B.mode==="orb"?(B.r=Math.min(u*.46,B.r+u*.3*le),B.y=Math.min(N.y-B.r-70,B.y+h*.14*le),B.x+=(u/2-B.x)*le):(B.y+=_*le,B.x-=26*le)}if(v+=((L?.86:0)-v)*Math.min(1,le*5),I){const B=I;B.t+=le;const Z=b=>(M(b.x,b.y,Math.random()<.5?B.c:b.c,b.mode==="orb"?60:3,b.mode==="orb"?420:130),!1);if(B.kind==="circle")B.r+=B.v*le,w=w.filter(b=>!b.doom||Math.hypot(b.x-B.x,b.y-B.y)>B.r||Z(b)),B.r>h*1.3&&(I=null);else if(B.kind==="bandx")B.x+=B.v*le,w=w.filter(b=>!b.doom||(B.v>0?b.x>B.x:b.x<B.x)||Z(b)),(B.x<-120||B.x>u+120)&&(I=null);else if(B.kind==="bandy")B.y+=B.v*le,w=w.filter(b=>!b.doom||b.y>B.y||Z(b)),B.y>h+80&&(I=null);else{const b=Math.floor(B.t/.035),$=B.pts;w=w.filter(ce=>{if(!ce.doom)return!0;const pe=$.findIndex(Pe=>Math.hypot(Pe.x-ce.x,Pe.y-ce.y)<60);return(pe<0?B.t<.5:pe>=b)||Z(ce)}),B.t>$.length*.035+.35&&(w=w.filter(ce=>!ce.doom),I=null)}}for(const B of U)B.y-=560*le;U=U.filter(B=>B.y<-20?!1:Math.abs(B.x-me.x)<70&&Math.abs(B.y-me.y)<70?(O-=n.bossShotDamage,M(B.x,B.y,"#ffe9a8",3,110),!1):!0);for(const B of Ee)B.x+=B.vx*le,B.y+=B.vy*le,B.rot+=le*5;if(Ee=Ee.filter(B=>Math.abs(B.x-me.x)<60&&Math.abs(B.y-me.y)<60?(M(B.x,B.y,B.c,7,200),!1):B.y>-40&&B.x>-40&&B.x<u+40),Ee.length&&(w=w.filter(B=>!Ee.some(Z=>Math.hypot(Z.x-B.x,Z.y-B.y)<30))),V=Math.max(0,V-le),V<=0){for(const B of w)if(!B.doom&&Math.hypot(B.x-N.x,B.y-N.y)<14){V=1.4,G=Math.max(.5,G*n.bossSlowPerHit),ge.wrong();break}}}for(const B of g)B.life+=le,B.x+=B.vx*le,B.y+=B.vy*le,B.vx*=.94,B.vy*=.94;g=g.filter(B=>B.life<B.max),g.length>260&&g.splice(0,g.length-260),y>0&&(y=Math.min(1,y+le/1.1)),T=Math.max(0,T-le),o.save(),T>0&&o.translate((Math.random()-.5)*14*T,(Math.random()-.5)*14*T),o.fillStyle="#14122e",o.fillRect(-10,-10,u+20,h+20),Ol(o,SE,u,h,.15);for(let B=0;B<46;B++){const Z=.4+B%5*.3;o.fillStyle=`rgba(246,236,216,${.25+Z*.3})`,o.fillRect(B*97%u,(B*53+oe/14*Z)%h,1+Z,1+Z*2.2)}if(H===2&&!D&&Math.floor(q/7)%2===0){const B=u/6;o.fillStyle="rgba(242,185,74,.18)",o.fillRect(se*B,h*.3,B,h),o.strokeStyle="rgba(242,185,74,.7)",o.lineWidth=3,o.setLineDash([8,8]),o.strokeRect(se*B+2,h*.3,B-4,h*.56),o.setLineDash([]),q-Te>3.6&&(o.fillStyle=`rgba(242,185,74,${.1+.1*Math.sin(oe/90)})`,o.fillRect(ne*B,h*.3,B,h))}if(o.globalCompositeOperation="lighter",H!=="end"){const B=96-y*26+Math.sin(oe/300)*4;for(let Z=0;Z<6;Z++){const b=oe/900+Z*1.047,$=60+y*70;o.globalAlpha=.5+y*.5,o.drawImage(C(_e[Z]),me.x+Math.cos(b)*B-$/2,me.y+Math.sin(b)*B*.8-$/2,$,$)}if(y>0){o.globalAlpha=y;const Z=120+y*260;o.drawImage(C("#b98cff"),me.x-Z/2,me.y-Z/2,Z,Z);for(let b=0;b<10;b++){const $=b*.628+oe/200,ce=(1-(oe/500+b/10)%1)*190;o.drawImage(C(_e[b%6]),me.x+Math.cos($)*ce-9,me.y+Math.sin($)*ce-9,18,18)}}o.globalAlpha=1}if(o.globalCompositeOperation="source-over",E.complete&&E.naturalWidth&&H!=="end"){const B=170*(1+y*.08),Z=B*(E.naturalWidth/E.naturalHeight);o.drawImage(E,me.x-Z/2,me.y-B/2,Z,B)}H==="shield"&&(o.strokeStyle="#c9b6e4",o.lineWidth=8,o.setLineDash([18,10]),o.beginPath(),o.arc(me.x,me.y,104+Math.sin(oe/150)*4,0,7),o.stroke(),o.setLineDash([])),o.globalCompositeOperation="lighter";for(const B of w){const Z=C(B.c),b=B.doom?0:B.vx*16,$=B.doom?12:B.vy*16;o.globalAlpha=.28,o.drawImage(Z,B.x-b*1.2-15,B.y-$*1.2-15,30,30),o.globalAlpha=.5,o.drawImage(Z,B.x-b*.6-18,B.y-$*.6-18,36,36),o.globalAlpha=1;const ce=B.mode==="orb"?B.r*2.6:B.doom?46+Math.sin(oe/90+B.x)*6:44;if(o.drawImage(Z,B.x-ce/2,B.y-ce/2,ce,ce),B.mode==="orb"){o.globalAlpha=.6;for(let pe=0;pe<8;pe++){const Pe=oe/500+pe*.785;o.drawImage(C(_e[pe%6]),B.x+Math.cos(Pe)*B.r-16,B.y+Math.sin(Pe)*B.r-16,32,32)}o.globalAlpha=1}}for(const B of U)o.globalAlpha=.9,o.drawImage(C("#ffd76a"),B.x-9,B.y-22,18,44);for(const B of Ee){const Z=C(B.c);o.globalAlpha=.35,o.drawImage(Z,B.x-B.vx*.05-20,B.y-B.vy*.05-20,40,40),o.globalAlpha=1,o.drawImage(Z,B.x-30,B.y-30,60,60)}for(const B of g){const Z=1-B.life/B.max;o.globalAlpha=Z;const b=B.r*(.6+Z);o.drawImage(C(B.c),B.x-b,B.y-b,b*2,b*2)}if(I){const B=I;if(o.globalAlpha=.9,B.kind==="circle")for(const[Z,b]of[[26,B.c],[8,"#ffffff"]])o.strokeStyle=b,o.lineWidth=Z,o.beginPath(),o.arc(B.x,B.y,Math.max(1,B.r),0,7),o.stroke();else if(B.kind==="bandx"){const Z=B.v>0?B.x-150:B.x-40,b=o.createLinearGradient(Z,0,Z+190,0);(B.v>0?[[0,B.c+"00"],[.6,B.c],[.78,"#ffffff"],[1,B.c+"00"]]:[[0,B.c+"00"],[.22,"#ffffff"],[.4,B.c],[1,B.c+"00"]]).forEach(([ce,pe])=>b.addColorStop(ce,pe)),o.fillStyle=b,o.fillRect(Z,h*.12,190,h)}else if(B.kind==="bandy"){const Z=o.createLinearGradient(0,B.y-150,0,B.y+40);Z.addColorStop(0,B.c+"00"),Z.addColorStop(.6,B.c),Z.addColorStop(.8,"#ffffff"),Z.addColorStop(1,B.c+"00"),o.fillStyle=Z,o.fillRect(0,B.y-150,u,190)}else{const Z=B.pts,b=Math.min(Z.length,Math.floor(B.t/.035)+1);o.strokeStyle="#fff7a8",o.lineWidth=4,o.shadowColor=B.c,o.shadowBlur=18,o.beginPath(),o.moveTo(B.x,B.y);for(let $=Math.max(0,b-7);$<b;$++){const ce=Z[$],pe=$?Z[$-1]:B;o.lineTo((ce.x+pe.x)/2+(Math.random()-.5)*30,(ce.y+pe.y)/2+(Math.random()-.5)*30),o.lineTo(ce.x,ce.y)}o.stroke(),o.shadowBlur=0}o.globalAlpha=1}if(o.globalAlpha=1,o.globalCompositeOperation="source-over",Ee.length){o.font='26px system-ui, "Apple Color Emoji", "Noto Color Emoji", sans-serif',o.textAlign="center",o.textBaseline="middle";for(const B of Ee)o.save(),o.translate(B.x,B.y),o.rotate(Math.sin(B.rot)*.5),o.fillText(B.ch,0,0),o.restore()}if(I&&I.icon){const B=I;if(o.save(),o.textAlign="center",o.textBaseline="middle",B.icon==="wheel"){o.translate(B.x,N.y),o.rotate(B.x/40),o.strokeStyle="#ffd9a0",o.lineWidth=9,o.beginPath(),o.arc(0,0,62,0,7),o.stroke(),o.lineWidth=5;for(let Z=0;Z<6;Z++)o.rotate(1.047),o.beginPath(),o.moveTo(0,0),o.lineTo(62,0),o.stroke()}else if(B.kind==="bandx")o.font='150px system-ui, "Apple Color Emoji", "Noto Color Emoji", sans-serif',o.translate(B.x,N.y-170),o.rotate(-.5),o.fillText(B.icon,0,0);else if(B.kind==="bandy"){o.font='30px system-ui, "Apple Color Emoji", "Noto Color Emoji", sans-serif';for(let Z=0;Z<9;Z++)o.fillText(B.icon,(Z*53+20)%u,B.y-10-Z%3*34)}else B.t<.5&&(o.font='64px system-ui, "Apple Color Emoji", "Noto Color Emoji", sans-serif',o.globalAlpha=1-B.t*2,o.fillText(B.icon,B.x,B.y-40-B.t*60));o.restore()}if(v>.02){const B=Math.min(...w.filter(b=>b.mode==="ring").map(b=>b.r),h*.5),Z=o.createRadialGradient(N.x,N.y,Math.max(40,B-40),N.x,N.y,B+60);Z.addColorStop(0,"rgba(6,4,20,0)"),Z.addColorStop(1,`rgba(6,4,20,${v})`),o.fillStyle=Z,o.fillRect(-10,-10,u+20,h+20),o.globalCompositeOperation="lighter";for(const b of w)b.mode==="ring"&&L&&(o.drawImage(C(b.c),b.x-16,b.y-16,32,32),o.fillStyle="#fff",o.fillRect(b.x-7,b.y-2,5,4),o.fillRect(b.x+2,b.y-2,5,4));o.globalCompositeOperation="source-over"}V>0&&Math.floor(oe/90)%2||(o.globalCompositeOperation="lighter",o.globalAlpha=.7,o.drawImage(C("#ffd76a"),N.x-16,N.y+8,32,40+Math.sin(oe/40)*8),o.globalAlpha=1,o.globalCompositeOperation="source-over",p.complete&&p.naturalWidth&&o.drawImage(p,N.x-32,N.y-26,64,46),o.fillStyle="#fff",o.beginPath(),o.arc(N.x,N.y,4,0,7),o.fill()),o.restore();const De=u-40;o.fillStyle="rgba(246,236,216,.2)",o.fillRect(20,58,De,12);const Ge=o.createLinearGradient(20,0,20+De,0);_e.forEach((B,Z)=>Ge.addColorStop(Z/5,B)),o.fillStyle=Ge,o.fillRect(20,58,De*Math.max(0,O)/100,12),ue>0&&(o.fillStyle=ie,o.globalAlpha=Math.min(.8,ue*.8),o.fillRect(0,0,u,h),o.globalAlpha=1,ue-=le*2.2),we=requestAnimationFrame(Ue)};we=requestAnimationFrame(Ue);const ve=()=>{Be||(Be=!0,cancelAnimationFrame(we),window.removeEventListener("pointerup",fe),window.removeEventListener("pointercancel",fe),t())};ci(i,ve)})}const rt={mashGoal:20,mashPirateRate:.8,mashSwing:330,mashClash:300,grabGoal:14,grabEvery:800,grabHead:500,grabRun:1500,zapRounds:3,zapPirateMs:1400,rainGoal:15,rainEvery:650,rainSpeed:.3,rainOwl:.45,rainReach:.12,pongGoal:5,pongSpeed:.5,pongFox:.36,pongReach:.15},r0=i=>Math.floor(Math.random()*i),tr=i=>i[r0(i.length)],NE={1:{at:[7,14],n:2,goal:20,loot:"🍡",name:"顆麻糬",pron:"她",say:["借我兩顆！","這是船長稅！"]},2:{at:[5,10],n:2,goal:14,loot:"🍬",name:"顆糖果",pron:"他",say:["妳們的比較甜！","我只是幫忙保管！"]},3:{at:[1],n:1,goal:3,loot:"🍞",name:"條麵包",pron:"他",say:["這條烤焦了，我幫妳們換！","麵包要趁熱～"]},4:{at:[5,10],n:2,goal:15,loot:"💧",name:"滴雨水",pron:"他",say:["咕。借點水澆花。","咕。老人家口渴。"]},5:{at:[2],n:1,goal:5,loot:"⭐",name:"分",pron:"她",say:["……（伸手）","……（偷偷的）"]}},Cx={1:{taunt:["嘿咻！嘿咻！","我可是搗了一輩子！","哈！撞到了吧！"],ouch:["等、等一下！","手好痠……","妳們怎麼不會累？！"],lead:["太慢啦！","麻糬要涼了喔～"],lose:["我的手……抽筋了……"]},2:{taunt:["我的！","嚼嚼嚼～","這顆我的！"],ouch:["我的糖！","欸？！不見了？","還我～"],lead:["嘴巴大就是贏！","好甜好甜～"],lose:["吃……吃不下了……嗝。"]},3:{taunt:["麵包不能放……","我準備好囉！","來吧來吧！"],ouch:["哎呀慢了！","欸？已經打了？","我在看麵包啦！"],lead:["嘿嘿，拍到了！","我也滿快的嘛！"],lose:["哈哈，妳們好快！"]},4:{taunt:["咕。雨是我的。","老人家眼力還行。","咕咕咕。"],ouch:["咕？！","我的眼鏡起霧了。","那滴明明是我的。"],lead:["咕。薑是老的辣。","年輕人，專心。"],lose:["咕……桶子漏了。"]},5:{taunt:["……（咻）","……！","……（尾巴一甩）"],ouch:["……？！","……（耳朵垂下來）"],lead:["……（尾巴亮了一下）","……（轉了一圈）"],lose:["……（躺平飄走）"]}};function $l(i,e){const t=t0[e.id],n=ai[e.pirate];return new Promise(r=>{i.className="screen duel d"+e.id,i.style.setProperty("--c",e.color);const s=I=>`url("${new URL(Ne(I),location.href).href}")`;i.style.setProperty("--bg",s("scene"+e.id)),i.style.setProperty("--hero",s("hero")),i.style.setProperty("--gua",s("guagua")),i.innerHTML=`<div class="du-top"><div class="du-foewrap"><img class="du-foe" src="${Ne(n.img)}" alt=""><b class="du-bub"></b></div>
        <div class="du-score"><span class="du-t">萱寶＋呱呱 <b>0</b></span><i>VS</i><span class="du-f"><b>0</b> ${n.name}</span></div><p class="du-tip"></p></div>
      <div class="du-field"></div><b class="du-count"></b>
      <div class="du-vs"><div class="du-vs-a"><img src="${Ne("hero")}" alt=""><img src="${Ne("guagua")}" alt=""></div><b>VS</b><div class="du-vs-b"><img src="${Ne(n.img)}" alt=""></div>
        <div class="du-card paper"><h2>${t.title}</h2><p>${t.brief}</p><p class="du-who"><span class="du-l">← 左邊：萱寶</span><span class="du-r">右邊：呱呱 →</span></p><button class="big paper" id="du-go">開始</button></div></div>`;const o=i.querySelector(".du-field"),a=i.querySelector(".du-tip"),x=i.querySelector(".du-bub"),l=i.querySelector(".du-t b"),c=i.querySelector(".du-f b"),d=i.querySelector(".du-foe"),u=i.querySelector(".du-count");let h=0,m=0,E=!1,p=0,f=0;const F=(I,w)=>{I.classList.remove(w),I.offsetWidth,I.classList.add(w)},C=NE[e.id],g=new Set;let M=!1;const y=()=>{l.textContent=String(h),c.textContent=String(m)},D=async()=>{if(M||E)return;M=!0;const I=Math.min(C.n,h),w=Math.max(0,Math.min(I,C.goal-2-m)),U=dt("button","du-thief",`<i>作弊！</i><b>${C.loot.repeat(I)}</b><img src="${Ne(n.img)}" alt="">`);U.dataset.s="out",i.appendChild(U);const O=dt("div","du-ban",`<b>${n.name}作弊！</b>偷走了 ${I} ${C.name}！<u>快點${C.pron}，搶回來！</u>`);if(i.appendChild(O),ge.wrong(),T(tr(C.say),1800),U.offsetWidth,U.dataset.s="grab",await Ze(620),E){U.remove(),O.remove(),M=!1;return}h-=I,m+=w,y(),F(l,"robbed"),F(i,"quake"),U.classList.add("loot"),U.dataset.s="run";let H=!1;U.addEventListener("pointerdown",G=>{G.preventDefault(),G.stopPropagation(),!(H||E)&&(H=!0,h+=I,m-=w,y(),F(l,"pop"),U.classList.add("bonk"),ge.pop(),T("被、被抓到了！",1600),O.innerHTML=`<b>抓到了！</b>${I} ${C.name}搶回來了！`,_.burst(U,"💥"))});for(let G=0;G<26&&!H&&!E;G++)await Ze(100);!H&&!E?(U.dataset.s="home",O.innerHTML=`<b>被偷走了……</b>下次看到${C.pron}跑過來，馬上點${C.pron}！`,await Ze(700)):await Ze(800),U.remove(),O.remove(),M=!1},T=(I,w=1500)=>{x.textContent=I,x.classList.add("on"),clearTimeout(p),p=window.setTimeout(()=>x.classList.remove("on"),w)},_={team:I=>{h+=I,l.textContent=String(h),F(l,"pop"),Math.random()<.3&&_.say("ouch");const w=C.at.find(U=>h>=U&&!g.has(U));w!==void 0&&h<C.goal&&(g.add(w),setTimeout(D,500))},foe:I=>{m+=I,c.textContent=String(m),F(c,"pop"),F(d,"cheer"),Math.random()<.5&&_.say("lead")},tip:I=>{a.textContent=I},t:()=>h,f:()=>m,over:()=>E,say:I=>{const w=performance.now();w-f<1300||E||(f=w,T(tr(Cx[e.id][I])),F(d,I==="ouch"?"ouch":"hop"))},burst:(I,w="✨")=>{for(let U=0;U<5;U++){const O=dt("i","du-burst");O.textContent=w,O.style.setProperty("--dx",Math.random()*120-60+"px"),O.style.setProperty("--dy",-30-Math.random()*70+"px"),I.appendChild(O),setTimeout(()=>O.remove(),650)}},shake:()=>F(i,"quake")},v=async()=>{if(E)return;E=!0,ge.chime(),i.classList.add("won"),T(tr(Cx[e.id].lose),2600),_.tip(t.winTip);const I=dt("div","du-win",`<b>贏了！</b>${Array.from({length:16},(w,U)=>`<i style="left:${r0(100)}%;animation-delay:${U*.07}s">${tr(["🎉","⭐","✨","🍡","💫"])}</i>`).join("")}`);i.appendChild(I),await Ze(2600),r()};ci(i,v),window.__duel={win:v,score:()=>[h,m],id:e.id,steal:D};const L=setInterval(()=>{if(E)return clearInterval(L);Math.random()<.35&&_.say(m>=h?"lead":"taunt")},2600);i.querySelector("#du-go").addEventListener("click",async()=>{ge.tap(),i.querySelector(".du-vs").remove();for(const I of["3","2","1","開始！"])u.textContent=I,F(u,"go"),ge.beep(),await Ze(620);u.textContent="",WE[e.id](o,_,v)})})}function OE(i,e,t){const n=Ne("c-mallet");i.innerHTML=`<div class="du-foepit"><img class="du-who f" src="${Ne("mochi")}" alt=""><img class="du-mal f" src="${n}" alt=""><div class="du-usu s"><i></i></div></div>
    <div class="du-pit"><img class="du-who l" src="${Ne("hero")}" alt=""><img class="du-who r" src="${Ne("guagua")}" alt=""><img class="du-mal l" src="${n}" alt=""><img class="du-mal r" src="${n}" alt=""><div class="du-usu"><i></i></div><b class="du-clash">鏘！</b></div>
    <div class="du-pads"><button class="du-pad l">搗！<small>萱寶</small></button><button class="du-pad r">搗！<small>呱呱</small></button></div>`;const r=i.querySelector(".du-pit"),s=r.querySelector(".du-usu i"),o=i.querySelector(".du-mal.f"),a=i.querySelector(".du-foepit .du-usu i"),x={l:-9999,r:-9999};let l=0,c=0;e.tip("一人一下，輪流搗！兩支杵同時下去會撞在一起。先搗滿 "+rt.mashGoal+" 下");const d=h=>{h.classList.remove("go","bump"),h.offsetWidth,h.classList.add("go")};i.querySelectorAll(".du-pad").forEach(h=>h.addEventListener("pointerdown",m=>{m.preventDefault();const E=performance.now();if(e.over()||E<l)return;const p=h.classList.contains("l")?"l":"r",f=p==="l"?"r":"l";if(E-x[p]<rt.mashSwing)return;const F=r.querySelector(".du-mal."+p);if(x[p]=E,E-x[f]<rt.mashClash){l=E+900,r.classList.remove("clash"),r.offsetWidth,r.classList.add("clash"),ge.wrong(),e.shake(),e.say("taunt"),r.querySelectorAll(".du-mal").forEach(C=>{C.classList.remove("go"),C.offsetWidth,C.classList.add("bump")}),e.tip("鏘！撞到了。一人一下，喊「嘿」「咻」輪流來");return}d(F),setTimeout(()=>{e.over()||performance.now()<l||(e.team(1),ge.pop(),e.burst(r,"💥"),s.classList.remove("squish"),s.offsetWidth,s.classList.add("squish"),e.t()>=rt.mashGoal&&t())},170)}));const u=setInterval(()=>{if(e.over())return clearInterval(u);c+=rt.mashPirateRate/5;const h=Math.min(rt.mashGoal-3,e.t()+3);c>h&&(c=h),Math.floor(c)>e.f()?(e.foe(1),d(o),ge.blip(180),a.classList.remove("squish"),a.offsetWidth,a.classList.add("squish")):Math.random()<.06&&(o.classList.remove("go"),o.classList.add("wipe"),setTimeout(()=>o.classList.remove("wipe"),600))},200)}function zE(i,e,t){i.innerHTML=`<div class="du-grid">${Array.from({length:12},()=>'<button class="du-cell"><span></span></button>').join("")}</div><img class="du-ham" src="${Ne("nuonuo")}" alt=""><div class="du-bench"><img src="${Ne("hero")}" alt=""><b>🫙</b><img src="${Ne("guagua")}" alt=""></div>`;const n=[...i.querySelectorAll(".du-cell")],r=i.querySelector(".du-ham"),s=["🍬","🍭","🍡","🍩","🧁"],o=(h,m)=>{h.firstElementChild.textContent=m},a=new Map;let x=!1,l=0;e.tip("糖果冒出來就點！諾諾會從上面跑下來搶。左邊兩排萱寶顧，右邊兩排呱呱顧");const c=()=>{r.style.left="50%",r.style.top="0px",r.classList.remove("run")};c(),n.forEach(h=>h.addEventListener("pointerdown",m=>{m.preventDefault(),!(e.over()||!a.has(h))&&(a.delete(h),o(h,""),e.burst(h,"✨"),e.team(1),ge.pop(),e.t()>=rt.grabGoal&&t())}));const d=setInterval(()=>{if(e.over())return clearInterval(d);if(a.size>=3)return;const h=n.filter(E=>!a.has(E)),m=tr(h);a.set(m,performance.now()),o(m,tr(s)),m.classList.remove("drop"),m.offsetWidth,m.classList.add("drop")},rt.grabEvery),u=setInterval(()=>{if(e.over())return clearInterval(u);const h=performance.now();if(x||h<l)return;const m=[...a.entries()].filter(([,g])=>h-g>rt.grabHead).sort((g,M)=>g[1]-M[1])[0];if(!m)return;const E=m[0],p=i.getBoundingClientRect(),f=E.getBoundingClientRect();x=!0;const F=e.f()>=e.t()-1?1.5:1,C=rt.grabRun*F;r.style.transitionDuration=C+"ms",r.classList.add("run"),r.style.left=f.left-p.left+f.width/2+"px",r.style.top=f.top-p.top-6+"px",setTimeout(()=>{e.over()||(r.classList.remove("run"),a.has(E)?(a.delete(E),o(E,""),r.classList.add("chomp"),e.foe(1),ge.blip(260),e.say("taunt"),e.burst(E,"💢"),e.f()>=rt.grabGoal-4&&(l=performance.now()+5200,r.classList.add("stuffed"),e.tip("諾諾吃太飽，躺下了！趁現在！"),setTimeout(()=>r.classList.remove("stuffed"),5200))):(r.classList.add("huh"),e.say("ouch")),setTimeout(()=>{r.classList.remove("chomp","huh"),r.style.transitionDuration="500ms",c(),setTimeout(()=>{x=!1},520)},600))},C)},200)}function HE(i,e,t){i.innerHTML=`<div class="du-ring"><img class="du-cloud" src="${Ne("c-cloud")}" alt=""><i class="du-bolt"></i><b class="du-loaf">🍞</b><b class="du-sign"></b>
      <img class="du-p p-c" src="${Ne("changchang")}" alt=""><img class="du-p p-d" src="${Ne("doudou")}" alt=""><img class="du-p p-h" src="${Ne("hero")}" alt=""><img class="du-p p-g" src="${Ne("guagua")}" alt=""></div>
    <div class="du-pads"><button class="du-pad l">搶！<small>萱寶</small></button><button class="du-pad r">搶！<small>呱呱</small></button></div>`;const n=i.querySelector(".du-ring"),r=i.querySelector(".du-sign"),s=i.querySelector(".du-cloud"),o=E=>i.querySelector(".p-"+E);let a=!1,x=!1,l=0,c=0,d=0;const u=(E,p="lunge")=>{const f=o(E);f.classList.remove("lunge","trip","late"),f.offsetWidth,f.classList.add(p)},h=()=>{["c","d","h","g"].forEach(E=>o(E).classList.remove("lunge","trip","late","jump")),n.classList.remove("flash","brew"),s.style.transform="",r.textContent=""};e.tip("四個人圍一圈，盯著中間的麵包。烏雲越來越大……閃電一打下來就「搶！」。先搶到 "+rt.zapRounds+" 條");const m=()=>{if(e.over())return;h(),a=!1,x=!0,n.offsetWidth,n.classList.add("brew");const E=1800+r0(2600),p=performance.now();d=window.setInterval(()=>{const f=Math.min(1,(performance.now()-p)/E);s.style.transform=`translateX(-50%) scale(${1+f*.7}) rotate(${Math.sin(performance.now()/60)*3*f}deg)`,Math.random()<.12&&ge.blip(90)},80),l=window.setTimeout(()=>{clearInterval(d),a=!0,n.classList.add("flash"),r.textContent="轟！",ge.slam(),e.shake(),o("d").classList.add("jump"),c=window.setTimeout(()=>{!a||e.over()||(a=!1,u("c"),e.foe(e.f()<rt.zapRounds-1?1:0),r.textContent="腸腸搶到了！",setTimeout(m,1700))},e.f()>=rt.zapRounds-1?6e3:rt.zapPirateMs)},E)};i.querySelectorAll(".du-pad").forEach(E=>E.addEventListener("pointerdown",p=>{if(p.preventDefault(),e.over()||!x)return;const f=E.classList.contains("l")?"h":"g";if(!a){x=!1,clearTimeout(l),clearInterval(d),u(f,"trip"),r.textContent="太早了！",ge.wrong(),e.say("taunt"),setTimeout(m,1600);return}a=!1,x=!1,clearTimeout(c),u(f),e.team(1),ge.pop(),e.burst(n,"🍞"),r.textContent=(f==="h"?"萱寶":"呱呱")+"搶到了！",setTimeout(()=>u("c","late"),260),e.t()>=rt.zapRounds?t():setTimeout(m,1800)})),m()}function GE(i,e,t){i.innerHTML=`<div class="du-rain"><div class="du-owl"><img src="${Ne("gugu")}" alt=""><i>🪣</i></div><div class="du-bk l"><i>🪣</i><img src="${Ne("hero")}" alt=""></div><div class="du-bk r"><i>🪣</i><img src="${Ne("guagua")}" alt=""></div><u></u></div>`;const n=i.querySelector(".du-rain"),r=n.querySelector(".du-owl"),s=n.querySelector(".du-bk.l"),o=n.querySelector(".du-bk.r"),a={l:.25,r:.75};let x=.5,l=.5,c=0,d=performance.now(),u=0;const h=[];e.tip("手指按住自己那一半，左右拖水桶接雨。萱寶接左半邊，呱呱接右半邊。先接滿 "+rt.rainGoal+" 滴");const m=f=>{const F=n.getBoundingClientRect(),C=(f.clientX-F.left)/F.width;C<.5?a.l=Math.max(.07,Math.min(.43,C)):a.r=Math.max(.57,Math.min(.93,C))};n.addEventListener("pointerdown",f=>{f.preventDefault(),m(f)}),n.addEventListener("pointermove",f=>{(f.pressure>0||f.pointerType==="touch")&&m(f)});const E=f=>{f.classList.remove("got"),f.offsetWidth,f.classList.add("got")},p=()=>{if(e.over())return;const f=performance.now(),F=Math.min(.05,(f-d)/1e3);d=f;const C=n.clientHeight;if(f>u){u=f+rt.rainEvery;const D=dt("b","du-drop");D.textContent="💧",n.appendChild(D),h.push({e:D,x:.08+Math.random()*.84,y:-.05,v:rt.rainSpeed*(.85+Math.random()*.3)})}(e.f()>=rt.rainGoal-3||e.f()>e.t()+1)&&f>c&&(c=f+2600,r.classList.add("nap")),f>c&&r.classList.remove("nap");const M=r.classList.contains("nap"),y=h.filter(D=>D.y<.3).sort((D,T)=>T.y-D.y)[0];y&&!M&&(l=y.x),M||(x+=Math.sign(l-x)*Math.min(Math.abs(l-x),rt.rainOwl*F)),r.style.left=x*100+"%",s.style.left=a.l*100+"%",o.style.left=a.r*100+"%";for(let D=h.length-1;D>=0;D--){const T=h[D],_=T.y;T.y+=T.v*F,T.e.style.left=T.x*100+"%",T.e.style.top=T.y*C+"px";let v=!1;if(!M&&_<.3&&T.y>=.3&&Math.abs(T.x-x)<.075)v=!0,e.foe(1),E(r),ge.blip(240);else if(_<.86&&T.y>=.86){const L=T.x<.5?"l":"r";if(Math.abs(T.x-a[L])<rt.rainReach&&(v=!0,e.team(1),E(L==="l"?s:o),ge.pop(),e.t()>=rt.rainGoal)){t();return}}(v||T.y>1.05)&&(T.e.remove(),h.splice(D,1))}requestAnimationFrame(p)};requestAnimationFrame(p)}function VE(i,e,t){i.innerHTML=`<div class="du-pong"><div class="du-pad2 f"><img src="${Ne("piaopiao")}" alt=""><i></i></div><b class="du-ball">🔥</b><b class="du-say"></b><u></u>
    <div class="du-pad2 l"><i></i><img src="${Ne("hero")}" alt=""></div><div class="du-pad2 r"><i></i><img src="${Ne("guagua")}" alt=""></div></div>`;const n=i.querySelector(".du-pong"),r=n.querySelector(".du-ball"),s=n.querySelector(".du-say"),o={f:n.querySelector(".du-pad2.f"),l:n.querySelector(".du-pad2.l"),r:n.querySelector(".du-pad2.r")},a={l:.27,r:.73,f:.5},x={x:.5,y:.5,vx:0,vy:0};let l=performance.now(),c=0,d=rt.pongSpeed,u=0;e.tip("狐火乒乓！按住自己那一半左右拖，把狐火彈回去。漏接一球飄飄得一分。先拿 "+rt.pongGoal+" 分");const h=F=>{const C=n.getBoundingClientRect(),g=(F.clientX-C.left)/C.width;g<.5?a.l=Math.max(.12,Math.min(.5,g)):a.r=Math.max(.5,Math.min(.88,g))};n.addEventListener("pointerdown",F=>{F.preventDefault(),h(F)}),n.addEventListener("pointermove",F=>{(F.pressure>0||F.pointerType==="touch")&&h(F)});const m=F=>{s.textContent=F,s.classList.remove("on"),s.offsetWidth,s.classList.add("on")},E=F=>{u=0,x.x=.5,x.y=.5,d=rt.pongSpeed;const C=(Math.random()-.5)*.9;x.vx=Math.sin(C)*d,x.vy=(F?-1:1)*Math.cos(C)*d,c=performance.now()+900},p=F=>{u++,F.classList.remove("hit"),F.offsetWidth,F.classList.add("hit"),ge.pop(),d=Math.min(rt.pongSpeed*1.7,d*1.06)};E(!0);const f=()=>{if(e.over())return;const F=performance.now(),C=Math.min(.04,(F-l)/1e3);l=F;const g=e.f()>=e.t()?.6:1,M=x.x+Math.sin(F/370)*Math.min(.2,.05*u);if(x.vy<0&&(a.f+=Math.sign(M-a.f)*Math.min(Math.abs(M-a.f),rt.pongFox*g*C)),o.f.classList.toggle("fade",x.vy>0),F>c){x.x+=x.vx*C,x.y+=x.vy*C,(x.x<.04||x.x>.96)&&(x.vx*=-1,x.x=Math.max(.04,Math.min(.96,x.x)));const y=(D,T)=>{const v=(x.x-D)/.14*.9;x.vx=Math.sin(v)*d,x.vy=(T?1:-1)*Math.cos(v)*d};if(x.vy>0&&x.y>.86&&x.y<.93){const D=Math.abs(x.x-a.l)<rt.pongReach?"l":Math.abs(x.x-a.r)<rt.pongReach?"r":"";D&&(p(o[D]),y(a[D],!1),x.y=.86)}if(x.vy<0&&x.y<.15&&x.y>.08&&Math.abs(x.x-a.f)<.11&&(p(o.f),y(a.f,!0),x.y=.15,e.say("taunt")),x.y<0){if(e.team(1),e.burst(n,"💫"),m("得分！"),e.t()>=rt.pongGoal)return t();E(!1)}else x.y>1&&(e.f()>=rt.pongGoal-1?(x.vy=-Math.abs(x.vy),x.y=.99,m("抖抖用頭頂回去了！好險！"),ge.pop()):(e.foe(1),e.shake(),m("漏接了！"),E(!0)))}r.style.left=x.x*100+"%",r.style.top=x.y*100+"%",o.f.style.left=a.f*100+"%",o.l.style.left=a.l*100+"%",o.r.style.left=a.r*100+"%",requestAnimationFrame(f)};requestAnimationFrame(f)}const WE={1:OE,2:zE,3:HE,4:GE,5:VE},XE={fence:{moveSpeed:.55,flick:1.5,reach:.25,body:.045,lunge:.15,wind:.2,lane:.1,edge:.09,push:.42,pushBack:.2,touches:2,whiff:1.1,stagger:1.4,gap:.13}};function $E(i){const e=dt("div","vs-stage");i.appendChild(e);let t=0,n=0,r=!1;const s=()=>{const a=i.getBoundingClientRect();r=a.height>a.width,t=Math.max(a.width,a.height),n=Math.min(a.width,a.height),e.style.width=t+"px",e.style.height=n+"px",e.style.transform=r?`translateX(${a.width}px) rotate(90deg)`:""};return s(),window.addEventListener("resize",s),{st:e,at:a=>{const x=i.getBoundingClientRect(),l=a.clientX-x.left,c=a.clientY-x.top;return r?{x:c,y:x.width-l}:{x:l,y:c}},size:()=>({W:t,H:n}),off:()=>window.removeEventListener("resize",s)}}function qE(i,e){const t=XE.fence,n=ai[e.pirate];return new Promise(r=>{i.className="screen versus",i.innerHTML="";const s=$E(i),o=s.st,a=k=>`<span class="vs-pips ${k}">${"<i></i>".repeat(t.touches)}</span>`;o.innerHTML=`<div class="vs-bg" style="background-image:url('${new URL(Ne("scene"+e.id),location.href).href}')"></div><canvas></canvas>
      <div class="vs-name l">萱寶${a("l")}</div><div class="vs-name r">${a("r")}${n.name}</div>
      <div class="vs-how paper"><h2>一指擊劍</h2><p>手機橫著拿。<b class="l">左半邊：萱寶</b>　<b class="r">右半邊：${n.name}</b></p>
        <p>左右拖：前進後退　上下拖：劍換到<b>上、中、下</b><br>朝對手<b>一甩</b>：刺！</p><p>對手的劍跟妳同一格，就會被擋開、往後彈。<br>刺中，或把對手逼出台子，得一分。<b>先拿兩分的人贏。</b></p><button class="big paper" id="vs-go">開打</button></div>
      <b class="vs-call"></b>`;const x=o.querySelector("canvas"),l=x.getContext("2d"),c=o.querySelector(".vs-call"),d=o.querySelector(".vs-bg"),u=k=>{const Y=new Image;return Y.src=Ne(k),Y},h={her:u("hero"),pirate:u(n.img)},m=u("hero-leap"),E=[u("guagua"),u("doudou")],p=k=>k==="her"?.26:.74,f=k=>({side:k,dir:k==="her"?1:-1,x:p(k),tx:p(k),lane:1,h:.5,state:"ready",t:0,openFor:0,ext:0,lean:0,kick:0,spin:0,vy:0,y:0,stepT:0,score:0,emote:"",emoteT:0,hop:0,glad:0}),F=f("her"),C=f("pirate"),g=k=>k===F?C:F;let M=!1,y=!1,D=0,T=performance.now(),_=0,v=0,L=1,I=0,w=1,U=1,O=.5,H=.6,G=0,V=0;const ue=[],ie=()=>{const{W:k,H:Y}=s.size(),he=Math.min(2,window.devicePixelRatio||1);return(x.width!==k*he||x.height!==Y*he)&&(x.width=k*he,x.height=Y*he),l.setTransform(he,0,0,he,0,0),{W:k,H:Y}},q=k=>{c.textContent=k,c.classList.remove("on"),c.offsetWidth,c.classList.add("on")},Be=(k,Y,he=1.2)=>{k.emote=Y,k.emoteT=he},we=()=>{for(const k of[F,C])o.querySelectorAll(`.vs-pips.${k.side==="her"?"l":"r"} i`).forEach((Y,he)=>Y.classList.toggle("on",he<k.score))},N=k=>k*.8,j=(k,Y)=>N(Y)-Y*.14-k.h*Y*.3,Ce=new Map;o.addEventListener("pointerdown",k=>{if(k.preventDefault(),!M)return;const Y=s.at(k),{W:he}=s.size(),te=Y.x<he/2?F:C;[...Ce.values()].some(S=>S.f===te)||Ce.set(k.pointerId,{f:te,x:Y.x,y:Y.y,ay:0,hist:[{x:Y.x,t:performance.now()}]})}),o.addEventListener("pointermove",k=>{const Y=Ce.get(k.pointerId);if(!Y||!M)return;const he=s.at(k),{W:te,H:S}=s.size(),A=Y.f,z=performance.now(),J=(he.x-Y.x)/te,se=(he.y-Y.y)/S;for(Y.x=he.x,Y.y=he.y,Y.hist.push({x:he.x,t:z});Y.hist.length>2&&z-Y.hist[0].t>70;)Y.hist.shift();if(A.state!=="ready"){Y.ay=0;return}for(A.tx+=J*1.1,Y.ay-=se;Math.abs(Y.ay)>=t.lane;){const ye=Math.sign(Y.ay),Fe=Math.max(0,Math.min(2,A.lane+ye));Y.ay-=ye*t.lane,Fe!==A.lane?(A.lane=Fe,ge.blip(500+Fe*220)):Y.ay=0}const ne=Y.hist[0];(he.x-ne.x)/te/Math.max(.016,(z-ne.t)/1e3)*A.dir>t.flick&&(A.state="wind",A.t=0,A.tx=A.x,ge.blip(1500))});const de=k=>{Ce.delete(k.pointerId)};o.addEventListener("pointerup",de),o.addEventListener("pointercancel",de);const _e=(k,Y,he)=>{for(let te=0;te<he;te++){const S=Math.random()*6.283,A=120+Math.random()*360;ue.push({x:k,y:Y,vx:Math.cos(S)*A,vy:Math.sin(S)*A-80,life:0})}},be=async()=>{q("預備……"),ge.ready(),await Ze(800),q("開始！"),ge.go(),await Ze(450),M=!0},W=()=>{for(const k of[F,C])Object.assign(k,{x:p(k.side),tx:p(k.side),lane:1,h:.5,state:"ready",t:0,ext:0,lean:0,kick:0,spin:0,vy:0,y:0,emote:"",emoteT:0,glad:0});Ce.clear(),U=1,L=1},X=async(k,Y)=>{if(y)return;y=!0,M=!1;const he=g(k);k.score++,we();const te=k.score>=t.touches;v=1,_=.7,I=.12,L=te?.18:.35,U=te?1.3:1.14,O=he.x,H=.62,k.hop=1,k.glad=3,Be(he,Y==="out"?"😱":"😵",2.4),Be(k,k.side==="her"?"✌️":"😏",2.4),k===F?G=2.4:V=2.4,Y==="hit"?(he.state="hit",he.kick=-he.dir*1.1,he.vy=-1.6,ge.stab()):(ge.wrong(),ge.whoosh());const S=k.side==="her"?"萱寶":n.name;if(q(Y==="out"?`${he.side==="her"?"萱寶":n.name}掉下去了！`:`${S}刺中了！`),setTimeout(()=>{L=1},te?1100:600),await Ze(te?1700:1500),te){ge.fanfare(),q(`${S}贏了！`),U=1.2,O=k.x,k.hop=1,await Ze(2400),cancelAnimationFrame(D),s.off(),r(k.side);return}W(),y=!1,q(`${F.score}：${C.score}`),ge.tap(),await Ze(900),be()},fe=(k,Y,he)=>{const te=g(k),S=(te.x-k.x)*k.dir,A=(k.x+k.dir*t.reach)*Y,z=j(k,he);if(S>t.reach+t.body){k.state="open",k.openFor=t.whiff,k.t=0,ge.dizzy(),q("揮空了！"),Be(k,"💦",t.whiff);return}const J=te.lane===k.lane,se=te.state==="ready"&&J,ne=te.state==="lunge"&&J;if(se||ne){_e(A,z,22),_=.45,I=.09,w=1.08,O=A/Y,H=z/he,v=.35,ge.clang(),q("鏘！擋開了！"),k.state="open",k.openFor=t.stagger,k.t=0,k.kick=-k.dir*t.push,Be(k,"💦",t.stagger),ne?(te.state="open",te.openFor=t.stagger,te.t=0,te.kick=-te.dir*t.push,Be(te,"💦",t.stagger)):(te.kick=-te.dir*t.pushBack,te.glad=1,Be(te,te.side==="her"?"😆":"😤",1),te===F&&(G=1));return}_e(A,z,34),k.state="ready",X(k,"hit")},Ee=(k,Y,he,te)=>{const S=g(k);if(k.emoteT>0&&(k.emoteT-=Y),k.glad>0&&(k.glad-=Y),k.hop>0&&(k.hop=Math.max(0,k.hop-Y*1.6)),k.state==="hit"){k.x+=k.kick*Y,k.kick*=.96,k.vy+=4*Y,k.y=Math.min(0,k.y+k.vy*Y),k.spin+=k.dir*-7*Y;return}if(k.state==="out"){k.vy+=5*Y,k.y+=k.vy*Y,k.x-=k.dir*.12*Y,k.spin+=k.dir*-5*Y;return}if(Math.abs(k.kick)>.01&&(k.x+=k.kick*Y,k.kick*=Math.pow(.02,Y),k.tx=k.x),k.dir>0?k.x<t.edge:k.x>1-t.edge){k.state="out",k.vy=-.5,X(S,"out");return}const A=k.dir>0?t.edge+.015:S.x+t.gap,z=k.dir>0?S.x-t.gap:1-t.edge-.015;if(k.tx=Math.max(A,Math.min(z,k.tx)),k.h+=(k.lane/2-k.h)*Math.min(1,Y*22),k.state==="ready"){const J=k.tx-k.x;Math.abs(J)>.01&&(k.stepT+=Y)>.16&&(k.stepT=0,ge.step()),k.x+=Math.sign(J)*Math.min(Math.abs(J),t.moveSpeed*Y),k.ext+=(0-k.ext)*Math.min(1,Y*12),k.lean+=(0-k.lean)*Math.min(1,Y*10)}else if(k.state==="wind"){k.t+=Y;const J=Math.min(1,k.t/t.wind);k.ext=-.35*J,k.lean=-.6*J,J>=1&&(k.state="lunge",k.t=0,ge.swish())}else if(k.state==="lunge"){k.t+=Y;const J=Math.min(1,k.t/t.lunge);k.ext=J,k.lean=J,J>=1&&fe(k,he,te)}else k.state==="open"&&(k.t+=Y,k.ext+=(.25-k.ext)*Math.min(1,Y*6),k.lean=Math.sin(k.t*22)*.25*(1-k.t/k.openFor),k.t>=k.openFor&&(k.state="ready",k.tx=k.x))},P=(k,Y,he)=>{const te=k.side==="her"&&k.glad>0&&m.naturalWidth&&k.state!=="open",S=te?m:h[k.side],A=N(he),z=he*.5,J=S.naturalWidth?z*S.naturalWidth/S.naturalHeight:z*.7,se=k.x*Y+k.lean*k.dir*Y*.03,ne=Math.abs(Math.sin(k.hop*9))*k.hop*he*.09,Te=k.state==="hit"||k.state==="out";if(k.state!=="out"&&(l.fillStyle="rgba(12,9,34,.35)",l.beginPath(),l.ellipse(k.x*Y,A+4,J*.4,9,0,0,7),l.fill()),l.save(),l.translate(se,A+k.y*he-ne),l.rotate(k.spin+k.lean*k.dir*.16),k.state==="open"&&Math.floor(performance.now()/90)%2&&(l.globalAlpha=.6),k.side!=="her"&&l.scale(-1,1),S.complete&&S.naturalWidth&&l.drawImage(S,-J/2,-z,J,z),l.restore(),l.textAlign="center",k.state==="open"){l.font=`${he*.07}px sans-serif`;for(let Me=0;Me<3;Me++){const De=performance.now()/180+Me*2.094;l.fillText("💫",se+Math.cos(De)*J*.32,A-z*1.02+Math.sin(De)*he*.025)}}if(k.emoteT>0&&k.emote){const Me=Math.min(1,k.emoteT*4),De=Math.sin(performance.now()/120)*3;l.globalAlpha=Me,l.font=`${he*.1}px sans-serif`,l.fillText(k.emote,se-k.dir*J*.42,A+k.y*he-z*.86-ne+De),l.globalAlpha=1}if(Te)return;for(let Me=0;Me<3;Me++){const De=N(he)-he*.14-Me/2*he*.3;l.fillStyle=Me===k.lane?k.side==="her"?"#f0447c":"#f2b94a":"rgba(246,236,216,.35)",l.beginPath(),l.arc(se-k.dir*J*.52,De,Me===k.lane?6:3.5,0,7),l.fill()}const ye=se+k.dir*J*.28,Fe=j(k,he),Ue=Y*(.075+Math.max(0,k.ext)*(t.reach-.095)),ve=Math.min(0,k.ext)*Y*.09,oe=k.state==="open"?(k.lane>1?-.9:.9)*(1-k.t/k.openFor):0,le=ye+ve*k.dir,Le=le+Math.cos(oe)*Ue*k.dir,me=Fe+Math.sin(oe)*Ue;if(k.state==="wind"){const Me=k.t/t.wind;l.strokeStyle=`rgba(255,255,255,${.9-Me*.5})`,l.lineWidth=4,l.beginPath(),l.arc(Le,me,8+(1-Me)*he*.09,0,7),l.stroke(),l.font=`${he*.09}px sans-serif`,l.fillStyle="#fff",l.fillText("❗",se,A-z-4)}k.state==="lunge"&&(l.strokeStyle="rgba(255,255,255,.35)",l.lineWidth=16,l.lineCap="round",l.beginPath(),l.moveTo(le,Fe),l.lineTo(Le,me),l.stroke()),l.lineCap="round",l.strokeStyle="rgba(12,9,34,.5)",l.lineWidth=9,l.beginPath(),l.moveTo(le,Fe+3),l.lineTo(Le,me+3),l.stroke(),l.strokeStyle=k.side==="her"?"#ffd0df":"#ffe9a8",l.lineWidth=6,l.beginPath(),l.moveTo(le,Fe),l.lineTo(Le,me),l.stroke(),l.strokeStyle="#fff",l.lineWidth=2,l.beginPath(),l.moveTo(le,Fe-1),l.lineTo(Le,me-1),l.stroke(),l.fillStyle=k.side==="her"?"#f0447c":"#f2b94a",l.beginPath(),l.arc(le,Fe,8,0,7),l.fill()},Ae=(k,Y,he)=>{G>0&&(G-=he),V>0&&(V-=he),E.forEach((te,S)=>{if(!te.naturalWidth)return;const A=Y*.2,z=A*te.naturalWidth/te.naturalHeight,J=k*(.455+S*.09),se=G>0?Math.abs(Math.sin(performance.now()/110+S*1.3))*Y*.05:0,ne=Y*.6-se+(V>0?Y*.015:0);l.globalAlpha=.92,l.fillStyle="rgba(12,9,34,.25)",l.beginPath(),l.ellipse(J,Y*.6+3,z*.36,5,0,0,7),l.fill(),l.drawImage(te,J-z/2,ne-A,z,A),l.globalAlpha=1;const Te=G>0?S?"🎉":"👏":V>0?"😨":"";Te&&(l.font=`${Y*.065}px sans-serif`,l.textAlign="center",l.fillText(Te,J+z*.4,ne-A*.9))})},K=k=>{const Y=Math.min(.033,(k-T)/1e3);T=k;const{W:he,H:te}=ie();let S=Y*L;I>0&&(I-=Y,S=0),(M||y)&&(Ee(F,S,he,te),Ee(C,S,he,te)),w+=(U-w)*Math.min(1,Y*7);const A=O*he,z=H*te,J=_>0?_:0,se=(Math.random()-.5)*18*J,ne=(Math.random()-.5)*18*J;_>0&&(_-=Y*1.8),d.style.transformOrigin=`${A}px ${z}px`,d.style.transform=`translate(${se}px,${ne}px) scale(${w})`,l.clearRect(0,0,he,te),l.save(),l.translate(A+se,z+ne),l.scale(w,w),l.translate(-A,-z),l.fillStyle="rgba(20,18,46,.28)",l.fillRect(-he,-te,he*3,te*3);const Te=N(te),ye=(t.edge-.035)*he,Fe=(1-t.edge+.035)*he;l.fillStyle="rgba(12,9,34,.55)",l.fillRect(-he,Te,he+ye,te),l.fillRect(Fe,Te,he*2,te),l.fillStyle="rgba(246,236,216,.2)",l.fillRect(ye,Te,Fe-ye,te*.2+te),l.fillStyle="rgba(246,236,216,.6)",l.fillRect(ye,Te,Fe-ye,3);for(const Ue of[ye,Fe-he*.05])for(let ve=0;ve<5;ve++)l.fillStyle=ve%2?"#14122e":"#ffd23f",l.fillRect(Ue+ve*he*.01,Te,he*.01,8);Ae(he,te,Y),P(F,he,te),P(C,he,te);for(const Ue of ue)Ue.life+=S,Ue.x+=Ue.vx*S,Ue.y+=Ue.vy*S,Ue.vy+=700*S,l.globalAlpha=Math.max(0,1-Ue.life/.6),l.fillStyle="#fff3a8",l.fillRect(Ue.x-3,Ue.y-3,6,6);l.globalAlpha=1;for(let Ue=ue.length-1;Ue>=0;Ue--)ue[Ue].life>.6&&ue.splice(Ue,1);l.restore(),v>0&&(l.fillStyle=`rgba(255,255,255,${v*.7})`,l.fillRect(0,0,he,te),v-=Y*3),D=requestAnimationFrame(K)};D=requestAnimationFrame(K),o.querySelector("#vs-go").addEventListener("click",()=>{Ml(),ge.tap(),zt("action",.8),o.querySelector(".vs-how").remove(),be()}),window.__vs={A:F,B:C,live:()=>M,over:()=>y}})}const et=5,gt=2.4,YE=1.5,Ts=.75,Uo=.8,No=.38,Wr=[4,2],jE=[[2,2],[4,0],[0,1],[1,4],[3,4]],Oo=i=>((i+180)%360+360)%360-180,Ji=(i,e,t)=>Math.max(e,Math.min(t,i)),Lr=i=>(i-et/2+.5)*gt,kr=i=>(i-et/2+.5)*gt;function KE(){let i=20261219;const e=()=>(i=i*1664525+1013904223>>>0)/4294967296,t=Array.from({length:et+1},()=>Array(et).fill(!0)),n=Array.from({length:et},()=>Array(et+1).fill(!0)),r=Array.from({length:et},()=>Array(et).fill(!1)),s=[Wr];for(r[Wr[0]][Wr[1]]=!0;s.length;){const[d,u]=s[s.length-1],h=[[d-1,u],[d+1,u],[d,u-1],[d,u+1]].filter(([p,f])=>p>=0&&f>=0&&p<et&&f<et&&!r[p][f]);if(!h.length){s.pop();continue}const[m,E]=h[Math.floor(e()*h.length)];m<d?t[d][u]=!1:m>d?t[m][u]=!1:E<u?n[d][u]=!1:n[d][E]=!1,r[m][E]=!0,s.push([m,E])}for(let d=0,u=0;d<6&&u<200;u++)if(e()<.5){const h=1+Math.floor(e()*(et-1)),m=Math.floor(e()*et);t[h][m]&&(t[h][m]=!1,d++)}else{const h=Math.floor(e()*et),m=1+Math.floor(e()*(et-1));n[h][m]&&(n[h][m]=!1,d++)}const o=(d,u,h,m)=>h>=0&&m>=0&&h<et&&m<et&&(h<d?!t[d][u]:h>d?!t[h][u]:m<u?!n[d][u]:!n[d][m]),a=[],x=-et*gt/2,l=-et*gt/2;for(let d=0;d<=et;d++)for(let u=0;u<et;u++)t[d][u]&&a.push({x1:x+u*gt,z1:l+d*gt,x2:x+(u+1)*gt,z2:l+d*gt});for(let d=0;d<et;d++)for(let u=0;u<=et;u++)n[d][u]&&a.push({x1:x+u*gt,z1:l+d*gt,x2:x+u*gt,z2:l+(d+1)*gt});return{segs:a,path:(d,u)=>{const h=new Map([[d.join(),null]]),m=[d];for(;m.length;){const[f,F]=m.shift();if(f===u[0]&&F===u[1])break;for(const[C,g]of[[f-1,F],[f+1,F],[f,F-1],[f,F+1]])o(f,F,C,g)&&!h.has([C,g].join())&&(h.set([C,g].join(),[f,F].join()),m.push([C,g]))}const E=[];let p=u.join();for(;p;)E.unshift(p.split(",").map(Number)),p=h.get(p);return E}}}async function ZE(i,e){const t=document.createElement("canvas");return t.getContext("webgl2")||t.getContext("webgl")?(await Si(i,e),new Promise(n=>{var Z;i.className="screen ar bonk maze3d",i.innerHTML=`<video playsinline muted></video><div class="ar-sky"></div><canvas class="maze-gl"></canvas>
      <div class="aim"></div>
      <div class="game-hud"><span class="count"></span><span class="tip">走進雲牆迷宮，找到麻糬雲，對準圓圈按「敲」</span></div>
      <canvas class="minimap" width="220" height="220"></canvas>
      <div class="guide"><i>➤</i><b></b></div>
      <img class="hero" src="${Ne("hero-back")}" alt="">
      <button class="walk-btn" id="walk"><span>走</span></button><button class="bonk-btn" id="bonk"><span>敲</span></button>
      <div class="toast"></div>`;const r=b=>i.querySelector(b),s=r("video"),o=r(".maze-gl"),a=r(".minimap"),x=a.getContext("2d"),l=r(".count"),c=r(".tip"),d=r(".toast"),u=r(".aim"),h=r(".hero"),m=r("#bonk"),E=r("#walk"),p=r(".guide"),f=p.querySelector("i"),F=p.querySelector("b");new Image().src=Ne("hero-leap");const C=e.finds||[],{segs:g,path:M}=KE(),y=new gl({canvas:o,alpha:!0,antialias:!0});y.setPixelRatio(Math.min(devicePixelRatio||1,2)),y.setClearColor(0,0),y.outputColorSpace=Mt;const D=new Cl,T=new Yt(64,1,.05,60),_=new Bl,v=b=>{const $=_.load(Ne(b));return $.colorSpace=Mt,$},L=(b,$,ce)=>{const pe=document.createElement("canvas");pe.width=b,pe.height=$,ce(pe.getContext("2d"));const Pe=new vl(pe);return Pe.colorSpace=Mt,Pe},I=L(256,256,b=>{b.clearRect(0,0,256,256),b.fillStyle="rgba(246,236,216,.10)",b.fillRect(0,0,256,256),b.strokeStyle="rgba(246,236,216,.75)",b.lineWidth=5,b.setLineDash([14,12]),b.strokeRect(2,2,252,252),b.fillStyle="rgba(246,236,216,.5)";for(const[$,ce]of[[64,70],[180,120],[110,200]])b.beginPath(),b.arc($,ce,5,0,7),b.fill()});I.wrapS=I.wrapT=Qn,I.repeat.set(et,et);const w=new It(new ri(et*gt,et*gt),new ei({map:I,transparent:!0,depthWrite:!1}));w.rotation.x=-Math.PI/2,D.add(w);const U=L(256,128,b=>{const $=b.createLinearGradient(0,0,0,128);$.addColorStop(0,"#d9d3e6"),$.addColorStop(1,"#8e86a8"),b.fillStyle=$,b.fillRect(0,0,256,128);for(let ce=0;ce<26;ce++)b.fillStyle=`rgba(${ce%2?"255,255,255":"90,80,120"},.16)`,b.beginPath(),b.arc(ce*53%256,ce*37%128,16+ce%5*5,0,7),b.fill()}),O=new ei({map:U,transparent:!0,opacity:.93}),H=v("puff");for(const b of g){const $=b.z1===b.z2,ce=gt+.24,pe=new It(new Cr($?ce:.24,Uo,$?.24:ce),O);pe.position.set((b.x1+b.x2)/2,Uo/2,(b.z1+b.z2)/2),D.add(pe);for(let Pe=0;Pe<2;Pe++){const $e=new Gr(new sr({map:H,transparent:!0,alphaTest:.05})),Je=(Pe+.5)/2;$e.position.set(b.x1+(b.x2-b.x1)*Je,Uo+.1,b.z1+(b.z2-b.z1)*Je),$e.scale.set(.62,.62,1),D.add($e)}}const G=v("cloud"),V=jE.map(([b,$],ce)=>{const pe=new Gr(new sr({map:G,transparent:!0,alphaTest:.03}));return pe.scale.set(1.25,1.25,1),pe.position.set(Lr($),1.55,kr(b)),D.add(pe),{sp:pe,x:Lr($),z:kr(b),found:!1,ph:ce*1.3,sx:0,sy:0,coming:!1}}),ue=[v("bat1"),v("bat2")],ie=[[1,1,0],[2,3,2.1],[3,1,4.2]].map(([b,$,ce])=>{const pe=new Gr(new sr({map:ue[0],transparent:!0,alphaTest:.05}));return pe.scale.set(.8,.62,1),D.add(pe),{sp:pe,ox:Lr($),oz:kr(b),ph:ce,away:0,sx:0,sy:0,x:0,z:0}});let q=null;const Be=()=>{l.textContent=`麻糬雲 ${V.filter(b=>b.found).length} / ${V.length}`};Be();let we=null,N=!1;(Z=navigator.mediaDevices)==null||Z.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:!1}).then(b=>{if(N){b.getTracks().forEach($=>$.stop());return}we=b,s.srcObject=b,s.play(),i.classList.add("has-cam")}).catch(()=>{});const j={x:Lr(Wr[1]),z:kr(Wr[0])};let Ce=null,de=0,_e=0,be=0,W=0,X=0,fe=!1,Ee=0,P=0;const Ae=b=>{if(b.alpha==null||b.beta==null||b.gamma==null)return;const $=zl(b.alpha,b.beta,b.gamma);Ce==null&&(Ce=$.yaw),de=de+Oo(Oo($.yaw-Ce)-de)*.18,_e=_e+(Ji($.pitch,-50,60)-_e)*.18};window.addEventListener("deviceorientation",Ae);let K=9.8,k=!1,Y=0;const he=b=>{const $=b.accelerationIncludingGravity;if(!$||$.x==null||$.y==null||$.z==null)return;const ce=Math.hypot($.x,$.y,$.z);K+=(ce-K)*.08;const pe=ce-K,Pe=performance.now();!k&&pe>ct.stepShake&&Pe-Y>320&&(k=!0,Y=Pe,X=Math.min(X+Ts,Ts*3),P++),k&&pe<.3&&(k=!1)};window.addEventListener("devicemotion",he);let te=0,S=0,A=!1;const z=b=>{b.target.closest("button")||(A=!0,te=b.clientX,S=b.clientY)},J=b=>{if(!A)return;const $=i.getBoundingClientRect();be-=(b.clientX-te)/$.width*70,W=Ji(W+(b.clientY-S)/$.height*60,-50,50),te=b.clientX,S=b.clientY},se=()=>{A=!1,fe=!1,E.classList.remove("on")};i.addEventListener("pointerdown",z),i.addEventListener("pointermove",J),window.addEventListener("pointerup",se),window.addEventListener("pointercancel",se),E.addEventListener("pointerdown",b=>{b.preventDefault(),fe=!0,E.classList.add("on")}),E.addEventListener("contextmenu",b=>b.preventDefault());const ne=(b,$)=>{if(Math.abs(b)>et*gt/2-No||Math.abs($)>et*gt/2-No)return!0;for(const ce of g){const pe=ce.x2-ce.x1,Pe=ce.z2-ce.z1,$e=Ji(((b-ce.x1)*pe+($-ce.z1)*Pe)/(pe*pe+Pe*Pe),0,1);if(Math.hypot(b-(ce.x1+pe*$e),$-(ce.z1+Pe*$e))<No+.12)return!0}return!1},Te=(b,$)=>[Ji(Math.floor(($+et*gt/2)/gt),0,et-1),Ji(Math.floor((b+et*gt/2)/gt),0,et-1)];let ye=0,Fe=performance.now(),Ue=performance.now(),ve=null,oe=!1,le=1,Le=1;const me=()=>{const b=i.getBoundingClientRect();le=b.width,Le=b.height,y.setSize(le,Le,!1),T.aspect=le/Le,T.updateProjectionMatrix()};me(),window.addEventListener("resize",me);const Me=new re,De=b=>{if(N)return;const $=Math.min(.05,(b-Fe)/1e3);Fe=b;const ce=de+be,pe=Ji(_e+W,-60,60),Pe=ce*Math.PI/180;let $e=0;if(fe?$e=1.7*$:X>0&&($e=Math.min(X,2.6*$),X-=$e),$e>0&&!oe){const Ie=Math.sin(Pe)*$e,Et=-Math.cos(Pe)*$e;ne(j.x+Ie,j.z+Et)?ne(j.x+Ie,j.z)?ne(j.x,j.z+Et)?b-Ee>2500&&(Ee=b,c.textContent="前面是雲牆，轉個方向繞過去",ge.wrong()):j.z+=Et:j.x+=Ie:(j.x+=Ie,j.z+=Et),h.classList.add("walking")}else h.classList.remove("walking");T.position.set(j.x,YE+($e>0?Math.sin(b/90)*.03:0),j.z),T.rotation.set(pe*Math.PI/180,-Pe,0,"YXZ");const Je=(b-Ue)/1e3;let Xe=null,Ut=1e9;ve=null;for(const Ie of V){if(Ie.found)continue;const Et=Math.hypot(Ie.x-j.x,Ie.z-j.z);Et<Ut&&(Ut=Et,Xe=Ie)}if(Xe&&Je>ct.mazeComeAfter){Xe.coming=!0;const Ie=j.x+Math.sin(Pe)*1.7,Et=j.z-Math.cos(Pe)*1.7;Xe.x+=(Ie-Xe.x)*Math.min(1,$*1.2),Xe.z+=(Et-Xe.z)*Math.min(1,$*1.2)}const Zt=le/2,Br=Le*.42;for(const Ie of V){if(Ie.found)continue;Ie.sp.position.set(Ie.x,1.55+Math.sin(b/900+Ie.ph)*.08,Ie.z),Me.copy(Ie.sp.position).project(T),Ie.sx=(Me.x*.5+.5)*le,Ie.sy=(-Me.y*.5+.5)*Le;const Et=Math.hypot(Ie.x-j.x,Ie.z-j.z);Me.z<1&&Et<ct.mazeReach&&Math.hypot(Ie.sx-Zt,Ie.sy-Br)<105&&(!ve||Et<Math.hypot(ve.x-j.x,ve.z-j.z))&&(ve=Ie)}q=null;for(const Ie of ie){const Et=b/1700+Ie.ph;Ie.x=Ie.ox+Math.cos(Et)*1.9,Ie.z=Ie.oz+Math.sin(Et*1.3)*1.9,Ie.sp.visible=b>Ie.away,Ie.sp.position.set(Ie.x,1.75+Math.sin(b/260+Ie.ph)*.14,Ie.z);const On=Math.floor(b/170+Ie.ph)%2;Ie.sp.material.map=ue[On],Ie.sp.scale.set(On?.55:.9,On?.52:.5,1),!(!Ie.sp.visible||ve)&&(Me.copy(Ie.sp.position).project(T),Ie.sx=(Me.x*.5+.5)*le,Ie.sy=(-Me.y*.5+.5)*Le,Me.z<1&&Math.hypot(Ie.x-j.x,Ie.z-j.z)<ct.mazeReach+.6&&Math.hypot(Ie.sx-Zt,Ie.sy-Br)<105&&(q=Ie))}if(u.classList.toggle("on",!!ve||!!q),m.classList.toggle("ready",!!ve||!!q),Xe&&!ve&&Je>ct.mazeArrowAfter){const Ie=M(Te(j.x,j.z),Te(Xe.x,Xe.z)),Et=Ie.length>1?Ie[1]:null,On=Et?Lr(Et[1]):Xe.x,bi=Et?kr(Et[0]):Xe.z,is=Math.atan2(On-j.x,-(bi-j.z))*180/Math.PI,Ti=Oo(is-ce);p.classList.add("on"),f.style.transform=`rotate(${Ti-90}deg)`,F.textContent=Xe.coming?"麻糬雲自己飄過來了！":`往這邊，大約 ${Math.max(1,Math.round(Math.max(1,Ie.length-1)*gt/Ts))} 步`}else p.classList.remove("on");y.render(D,T);const sn=220/(et*gt+.6),wt=110;x.clearRect(0,0,220,220),x.fillStyle="rgba(27,26,60,.72)",x.fillRect(0,0,220,220),x.strokeStyle="#d9d3e6",x.lineWidth=5,x.lineCap="round",x.beginPath();for(const Ie of g)x.moveTo(wt+Ie.x1*sn,wt+Ie.z1*sn),x.lineTo(wt+Ie.x2*sn,wt+Ie.z2*sn);x.stroke();for(const Ie of V)x.fillStyle=Ie.found?"rgba(246,236,216,.25)":"#fff",x.beginPath(),x.arc(wt+Ie.x*sn,wt+Ie.z*sn,Ie.found?5:8+Math.sin(b/300+Ie.ph)*1.5,0,7),x.fill();x.save(),x.translate(wt+j.x*sn,wt+j.z*sn),x.rotate(Pe),x.fillStyle="#f2b94a",x.beginPath(),x.moveTo(0,-13),x.lineTo(9,9),x.lineTo(0,4),x.lineTo(-9,9),x.closePath(),x.fill(),x.restore(),ye=requestAnimationFrame(De)};ye=requestAnimationFrame(De);const Ge=async()=>{if(oe||N)return;oe=!0;const b=ve,$=h.getBoundingClientRect(),ce=i.getBoundingClientRect();if(h.src=Ne("hero-leap"),ge.whoosh(),b){b.found=!0,Ue=performance.now();const pe=b.sx-($.left-ce.left+$.width/2),Pe=b.sy+30-($.top-ce.top+$.height*.35);h.style.transition="transform .26s cubic-bezier(.3,0,.7,1)",h.style.transform=`translate(${pe}px, ${Pe}px) scale(.42)`,await Ze(260),ge.slam(),ge.pop(),b.sp.scale.set(1.7,.75,1);const $e=dt("div","bonk-pop","咚！");$e.style.left=b.sx+"px",$e.style.top=b.sy+"px",i.appendChild($e),setTimeout(()=>$e.remove(),700),await Ze(240),D.remove(b.sp),ge.chime();const Je=V.filter(Xe=>Xe.found).length;d.textContent=C[Je-1]||"",d.classList.add("show"),setTimeout(()=>d.classList.remove("show"),2600),Be(),c.textContent=Je<V.length?"看右上角的小地圖，白點就是麻糬雲":"全部敲回天上了！",h.style.transition="transform .3s ease-out",h.style.transform="",await Ze(300),h.src=Ne("hero-back"),oe=!1,Je===V.length&&B()}else if(q){const pe=q,Pe=pe.sx-($.left-ce.left+$.width/2),$e=pe.sy+30-($.top-ce.top+$.height*.35);h.style.transition="transform .26s cubic-bezier(.3,0,.7,1)",h.style.transform=`translate(${Pe}px, ${$e}px) scale(.42)`,await Ze(260),ge.slam(),pe.away=performance.now()+9e3,pe.sp.visible=!1;const Je=dt("div","bonk-pop","噗！");Je.style.left=pe.sx+"px",Je.style.top=pe.sy+"px",i.appendChild(Je),setTimeout(()=>Je.remove(),700),c.textContent="毛蝙蝠被敲飛了！牠等一下還會飛回來。",h.style.transition="transform .3s ease-out",h.style.transform="",await Ze(300),h.src=Ne("hero-back"),oe=!1}else h.style.transition="transform .16s ease-out",h.style.transform="translateY(-46px) rotate(-6deg)",await Ze(170),h.style.transition="transform .2s ease-in",h.style.transform="",await Ze(210),h.src=Ne("hero-back"),oe=!1};m.addEventListener("click",Ge);const B=async()=>{N||(await Ze(2200),N=!0,cancelAnimationFrame(ye),window.removeEventListener("deviceorientation",Ae),window.removeEventListener("devicemotion",he),window.removeEventListener("resize",me),window.removeEventListener("pointerup",se),window.removeEventListener("pointercancel",se),we==null||we.getTracks().forEach(b=>b.stop()),D.traverse(b=>{var $,ce,pe,Pe,$e,Je,Xe;(ce=($=b.geometry)==null?void 0:$.dispose)==null||ce.call($),($e=(Pe=(pe=b.material)==null?void 0:pe.map)==null?void 0:Pe.dispose)==null||$e.call(Pe),(Xe=(Je=b.material)==null?void 0:Je.dispose)==null||Xe.call(Je)}),y.dispose(),delete window.__bonk,n())};ci(i,()=>{V.forEach(b=>b.found=!0),B()}),window.__bonk={look:(b,$=0)=>{be=b-de,W=$-_e},at:(b,$)=>{j.x=b,j.z=$},pos:()=>[j.x,j.z],step:(b=1)=>{X+=Ts*b},steps:()=>P,spots:()=>V.map(b=>[b.x,b.z,b.found]),locked:()=>!!ve,bats:()=>ie.map(b=>[b.x,b.z,b.sp.visible]),batLocked:()=>!!q,hit:Ge,idle:b=>{Ue=performance.now()-b*1e3},guide:()=>p.classList.contains("on")?F.textContent:"",blocked:ne}})):TE(i,e)}const or=[60,490,920,1350,1780],Ax=[70,290,70,290,70],s0=430,nn=2262,vx=5,Tt={x:210,y:2206,r:38},tn={heroSpeed:70,monSpeed:26,bossHp:60,dmgWater:1,dmgPoison:1.5,dmgLava:2,dmgRock:20,rewindDelay:.9},JE=[["W0","T0"],["W1","T1"],["Wa","Lb","T2"],["B3","T3"],["L4","B4","P3"]];function Os(i,e){const t=or[i]+s0;return i!==3?t:e>=224?t+10*(344-e)/120:e>=196?t+10:e>180?t+10*(e-180)/16:t}class QE{constructor(){this.segs=[],this.pins=[],this.ps=[],this.rocks=[],this.mons=[],this.hero={room:0,st:"ledge",x:Ax[0],y:or[0],vy:0,dir:1,walking:!1},this.gems=0,this.bossHp=tn.bossHp,this.won=!1,this.winT=0,this.hurtT=0,this.time=0,this.rewinds=0,this.ev=[],this.snap="";const e=(o,a,x,l)=>this.segs.push({x1:o,y1:a,x2:x,y2:l}),t=(o,a,x,l,c,d,u=!1)=>{const h=Math.hypot(c-x,d-l),m=(c-x)/h,E=(d-l)/h;this.pins.push({id:o,room:a,ax:x,ay:l,bx:c,by:d,hx:c+m*22,hy:d+E*22,pulled:!1,t:0,trap:u})},n=(o,a,x,l,c,d=5)=>{for(let u=0;u<c;u++)for(let h=0;h<x;h++){const m=a+h*(d*2+.5),E=l-u*(d*2+.5);this.ps.push({x:m,y:E,px:m,py:E,k:o,r:d,c:0})}},r=(o,a,x,l)=>{e(o,x,o,l),e(a,x,a,l)},s=(o,a,x)=>{e(o,x,o,x-14),e(a,x,a,x-14)};e(16,-260,16,nn),e(344,-260,344,nn),e(16,nn-8,344,nn-8),e(16,60,36,60),e(104,60,344,60),t("T0",0,30,60,110,60,!0),e(16,490,150,490),e(150,490,157,516),e(157,516,243,516),e(243,516,250,490),e(250,490,256,490),e(324,490,344,490),t("T1",1,330,490,250,490,!0),s(253,327,490),r(145,255,150,260),t("W0",0,261,260,139,260),n("water",152,9,251,4),n("lava",164,8,506,2),r(268,312,200,250),t("G0",0,262,250,318,250),n("gem",281,2,241,2,6),e(16,920,36,920),e(104,920,344,920),t("T2",2,30,920,110,920,!0),s(33,107,920),r(90,160,580,690),t("L1",1,165,690,84,690),n("gem",105,3,681,1,6),n("lava",98,6,668,4),r(170,236,580,690),t("W1",1,165,690,242,690),n("water",178,6,681,8),this.mons.push({room:1,x:125,alive:!0,kind:"shark"}),e(16,1350,150,1350),e(150,1350,157,1376),e(157,1376,243,1376),e(243,1376,250,1350),e(250,1350,256,1350),e(324,1350,344,1350),t("T3",3,330,1350,250,1350,!0),s(253,327,1350),r(160,240,990,1200),t("Wa",2,246,1090,154,1090),t("Lb",2,246,1200,154,1200),n("water",168,7,1081,7),n("lava",168,7,1191,3),n("poison",164,8,1366,2),r(286,330,1100,1150),t("G2",2,336,1150,280,1150),n("gem",299,2,1141,2,6),e(16,1780,36,1780),e(104,1780,180,1780),e(180,1780,196,1790),e(224,1790,344,1780),t("T4",4,30,1780,110,1780,!0),s(33,107,1780),r(97,143,1420,1520),t("B3",3,91,1520,149,1520),this.rocks.push({x:120,y:1494,vx:0,vy:0,r:17,spent:!1}),r(185,235,1430,1530),t("P3",3,179,1530,241,1530),n("poison",194,4,1521,7),this.mons.push({room:3,x:120,alive:!0,kind:"octo"}),e(16,2210,150,2210),e(150,2210,158,2244),e(158,2244,262,2244),e(262,2244,270,2210),e(270,2210,344,2210),r(150,196,1870,1970),t("B4",4,202,1970,144,1970),this.rocks.push({x:173,y:1944,vx:0,vy:0,r:17,spent:!1}),r(262,330,1870,1970),t("L4",4,336,1970,256,1970),n("lava",271,5,1961,6),e(344,2070,262,2110);for(let o=0;o<120;o++)this.physics(1/60);this.ev=[],this.save()}pull(e){const t=this.pins.find(n=>n.id===e);return!t||t.pulled?"gone":this.hurtT>0||this.won?"busy":t.room>this.hero.room?"later":t.trap&&this.hero.st!=="ledge"?"busy":(t.pulled=!0,t.trap&&(this.hero.st="fall",this.hero.vy=0),"")}retry(){this.won||this.restore()}hint(){for(const e of JE[this.hero.room])if(!this.pins.find(n=>n.id===e).pulled)return e;return null}stuck(){const e=this.hero;return this.won||e.room===4?!1:e.st==="floor"&&!e.walking&&this.pins.every(t=>t.room!==e.room||t.pulled)}save(){this.snap=JSON.stringify({ps:this.ps,pins:this.pins,rocks:this.rocks,mons:this.mons,hero:this.hero,gems:this.gems,bossHp:this.bossHp})}restore(){const e=JSON.parse(this.snap);this.ps=e.ps,this.pins=e.pins,this.rocks=e.rocks,this.mons=e.mons,this.hero=e.hero,this.gems=e.gems,this.bossHp=e.bossHp,this.hurtT=0}hurt(){this.hurtT>0||(this.hurtT=tn.rewindDelay,this.rewinds++,this.ev.push({t:"hurt",x:this.hero.x,y:this.hero.y}))}step(e){if(this.hurtT>0){this.hurtT-=e,this.hurtT<=0&&this.restore();return}if(this.time+=e,this.physics(e),this.won){this.winT+=e,this.spring(e);return}this.logic(e)}active(){const e=this.segs.slice();for(const t of this.pins)t.t>=1||e.push({x1:t.ax+(t.bx-t.ax)*t.t,y1:t.ay+(t.by-t.ay)*t.t,x2:t.bx,y2:t.by});return e}physics(e){for(const x of this.pins)x.pulled&&x.t<1&&(x.t=Math.min(1,x.t+e/.22));const t=this.active(),n=3,r=e/n,s=1100*r*r,o=this.ps,a=t.map(x=>[Math.min(x.x1,x.x2)-12,Math.max(x.x1,x.x2)+12,Math.min(x.y1,x.y2)-12,Math.max(x.y1,x.y2)+12]);for(let x=0;x<n;x++){for(const c of o){const d=c.k==="lava"?.985:.998;let u=(c.x-c.px)*d,h=(c.y-c.py)*d+s;const m=Math.hypot(u,h);m>4&&(u*=4/m,h*=4/m),c.px=c.x,c.py=c.y,c.x+=u,c.y+=h,c.c>0&&(c.c-=r)}const l=new Map;for(let c=0;c<o.length;c++){const d=Math.floor(o[c].x/12)+Math.floor((o[c].y+600)/12)*64,u=l.get(d);u?u.push(c):l.set(d,[c])}for(let c=0;c<2;c++){for(let d=0;d<o.length;d++){const u=o[d];if(u.dead)continue;const h=Math.floor(u.x/12),m=Math.floor((u.y+600)/12);for(let E=-1;E<=1;E++)for(let p=-1;p<=1;p++){const f=l.get(h+p+(m+E)*64);if(f)for(const F of f){if(F<=d)continue;const C=o[F];if(C.dead)continue;const g=C.x-u.x,M=C.y-u.y,y=u.r+C.r,D=g*g+M*M;if(D>=y*y||(c===0&&this.react(u,C),u.dead||C.dead))continue;const T=Math.sqrt(D)||.01,_=y-T,v=g/T,L=D?M/T:-1,I=u.k==="stone"&&C.k!=="stone"?.2:C.k==="stone"&&u.k!=="stone"?.8:.5;u.x-=v*_*I,u.y-=L*_*I,C.x+=v*_*(1-I),C.y+=L*_*(1-I),u.k==="stone"&&C.k==="stone"&&(u.px+=(u.x-u.px)*.15,C.px+=(C.x-C.px)*.15)}}}for(const d of o)if(!d.dead)for(let u=0;u<t.length;u++){const h=a[u];if(!(d.x<h[0]||d.x>h[1]||d.y<h[2]||d.y>h[3])&&e9(d,t[u],d.r+vx)){const m=d.k==="stone"||d.k==="gem"?.4:d.k==="lava"?.06:0;m&&(d.px+=(d.x-d.px)*m)}}}for(const c of this.rocks){c.vy=Math.min(600,c.vy+1100*r),c.x+=c.vx*r,c.y+=c.vy*r;for(const d of t){const u=ql(c.x,c.y,d),h=c.x-u.x,m=c.y-u.y,E=Math.hypot(h,m),p=c.r+vx;if(E>=p)continue;const f=E?h/E:0,F=E?m/E:-1;c.x=u.x+f*p,c.y=u.y+F*p;const C=c.vx*f+c.vy*F;C<0&&(C<-200&&this.ev.push({t:"thud",x:c.x,y:c.y}),c.vx-=C*f,c.vy-=C*F),c.vx*=.8,c.vy*=.98}for(const d of o){const u=d.x-c.x,h=d.y-c.y,m=c.r+d.r,E=u*u+h*h;if(E<m*m){const p=Math.sqrt(E)||.01;d.x=c.x+u/p*m,d.y=c.y+h/p*m}}}}o.some(x=>x.dead||x.y>nn+40)&&(this.ps=o.filter(x=>!x.dead&&x.y<=nn+40))}react(e,t){if(e.k==="lava"&&t.k!=="lava"){const n=e;e=t,t=n}if(t.k==="lava"){e.k==="water"?(t.k="stone",t.c=1,e.dead=!0,this.ev.push({t:"steam",x:t.x,y:t.y})):e.k==="stone"&&e.c>.25&&(t.k="stone",t.c=e.c-.25,this.ev.push({t:"steam",x:t.x,y:t.y}));return}e.k==="poison"&&t.k==="water"?(e.k="water",this.ev.push({t:"dilute",x:e.x,y:e.y})):t.k==="poison"&&e.k==="water"&&(t.k="water",this.ev.push({t:"dilute",x:t.x,y:t.y}))}logic(e){const t=this.hero,n=t.x,r=t.y-18,s=this.ps.filter(a=>a.k==="water");for(const a of this.ps){if(a.k!=="poison"&&a.k!=="lava")continue;const x=a.k==="poison"?23:17;for(const l of s)if(!(l.dead||Math.abs(l.x-a.x)>x||(l.x-a.x)**2+(l.y-a.y)**2>x*x)){a.k==="poison"?(a.k="water",this.ev.push({t:"dilute",x:a.x,y:a.y})):(a.k="stone",a.c=1,l.dead=!0,this.ev.push({t:"steam",x:a.x,y:a.y}));break}}const o=this.ps.filter(a=>a.k==="poison"||a.k==="lava");for(const a of o){if(a.k!=="poison"&&a.k!=="lava")continue;let x=0;for(const l of o)l!==a&&l.k===a.k&&Math.abs(l.x-a.x)<34&&(l.x-a.x)**2+(l.y-a.y)**2<34*34&&x++;a.i=x<3?(a.i||0)+e:0,(a.i||0)>1.2&&(this.ev.push({t:"steam",x:a.x,y:a.y}),a.k==="lava"?(a.k="stone",a.c=0):a.dead=!0)}for(const a of this.ps){const x=(a.x-n)**2+(a.y-r)**2;if(a.k==="gem")x<28*28&&(a.dead=!0,this.gems++,this.ev.push({t:"gem",x:a.x,y:a.y}));else if((a.k==="lava"||a.k==="poison")&&x<20*20)return this.hurt()}for(const a of this.mons){if(!a.alive)continue;const x=Os(a.room,a.x)-13;let l=0;for(const d of this.ps)d.k!=="stone"&&d.k!=="gem"&&(d.x-a.x)**2+(d.y-x)**2<19*19&&l++;const c=this.rocks.some(d=>Math.hypot(d.x-a.x,d.y-x)<d.r+14);if(l>=2||c){a.alive=!1,this.ev.push({t:"kill",x:a.x,y:x});continue}if(t.st==="floor"&&t.room===a.room&&(a.x+=Math.sign(t.x-a.x)*tn.monSpeed*e,Math.abs(t.x-a.x)<26))return this.hurt()}if(this.bossHp>0){const a=Tt.r+6;for(const x of this.ps)x.k==="stone"||x.k==="gem"||x.dead||(x.x-Tt.x)**2+(x.y-Tt.y)**2<a*a&&(x.dead=!0,this.bossHp-=x.k==="lava"?tn.dmgLava:x.k==="poison"?tn.dmgPoison:tn.dmgWater,this.ev.push({t:"boss",x:x.x,y:x.y}));for(const x of this.rocks){const l=x.x-Tt.x,c=x.y-Tt.y,d=Math.hypot(l,c),u=x.r+Tt.r;d>=u||(x.spent||(x.spent=!0,this.bossHp-=tn.dmgRock,this.ev.push({t:"boss",x:x.x,y:x.y}),this.ev.push({t:"thud",x:x.x,y:x.y})),x.x=Tt.x+l/d*u,x.y=Tt.y+c/d*u,x.vx+=l/d*30)}if(this.bossHp<=0){this.bossHp=0,this.won=!0,this.ev.push({t:"win",x:Tt.x,y:Tt.y});return}if(t.st==="floor"&&t.room===4)return this.hurt()}if(t.walking=!1,t.st==="fall"){t.vy=Math.min(520,t.vy+1100*e),t.y+=t.vy*e;const a=Os(t.room,t.x);t.y>=a&&(t.y=a,t.st="floor",this.ev.push({t:"land",x:t.x,y:t.y}))}else if(t.st==="floor"&&t.room<4){const a=Ax[t.room+1],x=Math.min(t.x,a)-18,l=Math.max(t.x,a)+18,c=or[t.room]+s0;let d=!this.mons.some(u=>u.alive&&u.room===t.room);if(d){for(const u of this.ps)if((u.k==="lava"||u.k==="poison")&&u.x>x&&u.x<l&&Math.abs(u.y-c)<46){d=!1;break}}d&&(t.walking=!0,t.dir=Math.sign(a-t.x)||1,t.x+=t.dir*tn.heroSpeed*e,t.y=Os(t.room,t.x),(a-t.x)*t.dir<=0&&(t.x=a,t.room++,t.st="ledge",t.y=or[t.room],t.walking=!1,this.ev.push({t:"room",x:t.x,y:t.y}),this.save()))}}spring(e){if(this.winT>3||this.ps.length>520)return;const t=Math.round(90*e);for(let n=0;n<t;n++){const r=180+Math.random()*60,s=2230;this.ps.push({x:r,y:s,px:r-(Math.random()-.5)*1.5,py:s+3.2+Math.random(),k:"water",r:5,c:0})}}}function ql(i,e,t){const n=t.x2-t.x1,r=t.y2-t.y1,s=n*n+r*r,o=s?Math.max(0,Math.min(1,((i-t.x1)*n+(e-t.y1)*r)/s)):0;return{x:t.x1+n*o,y:t.y1+r*o}}function e9(i,e,t){const n=ql(i.x,i.y,e),r=i.x-n.x,s=i.y-n.y,o=r*r+s*s;if(o>=t*t)return!1;const a=Math.sqrt(o);return a<.001?(i.y=n.y-t,!0):(i.x=n.x+r/a*t,i.y=n.y+s/a*t,!0)}Object.assign(ct,{pinHintAfter:18,pinTapReach:30,dungeon:tn});const t9={water:"#7fc4ee",lava:"#f08a3c",poison:"#9bd14b",stone:"#8b8a99",gem:"#f2b94a"};async function n9(i,e){return await Si(i,e),new Promise(t=>{const n=ct;i.className="screen pins",i.innerHTML=`<canvas></canvas><div class="game-hud"><span class="count"></span><span class="tip"></span></div>
      <button class="pd-retry paper">${Ei.retry}</button><div class="toast"></div>`;const r=i.querySelector("canvas"),s=r.getContext("2d"),o=i.querySelector(".count"),a=i.querySelector(".tip"),x=i.querySelector(".pd-retry"),l=i.querySelector(".toast"),c=new QE;window.__dungeon=c;const d=new Image;d.src=Ne("doudou");const u=new Image;u.src=Ne("gugu");const h={};for(const P of["puff","puffboss","boulder","gem","well","pin-gold","pin-pink","puff-shark","puff-octo"])h[P]=new Image,h[P].src=Ne(P==="well"?"bg-well":P);const m=P=>P.complete&&P.naturalWidth>0;let E=0,p=0,f=1,F=700;const C=()=>{const P=i.getBoundingClientRect();E=P.width,p=P.height,f=E/360,F=p/f;const Ae=Math.min(2,window.devicePixelRatio||1);r.width=E*Ae,r.height=p*Ae,r.style.width=E+"px",r.style.height=p+"px",s.setTransform(Ae,0,0,Ae,0,0)};C(),window.addEventListener("resize",C);const g=P=>Math.max(-230,Math.min(nn-F+6,or[P]-188));let M=g(0),y=0,D=0,T=performance.now(),_=0,v=0,L=0,I=!1,w=0,U=0,O=0,H=0;const G=[],V=(P,Ae=2600)=>{l.textContent=P,l.classList.add("show"),clearTimeout(U),U=window.setTimeout(()=>l.classList.remove("show"),Ae)},ue=()=>{o.textContent=`雨井 ${c.hero.room+1} / 5　💎 ${c.gems}`,a.textContent=Ei.tips[c.hero.room]};ue();let ie=!1,q=0,Be=0,we=0,N=!1;const j=P=>{ie=!0,N=!1,Be=P.clientX,q=we=P.clientY,D=performance.now()},Ce=P=>{ie&&((Math.abs(P.clientY-q)>10||Math.abs(P.clientX-Be)>10)&&(N=!0),N&&(y-=(P.clientY-we)/f,y=Math.max(-230-g(c.hero.room),Math.min(nn-F+6-g(c.hero.room),y))),we=P.clientY,D=performance.now())},de=P=>{if(!ie||(ie=!1,D=performance.now(),N||I))return;const Ae=r.getBoundingClientRect(),K=(P.clientX-Ae.left)/f,k=(P.clientY-Ae.top)/f+M;let Y=null,he=n.pinTapReach;for(const S of c.pins){if(S.pulled)continue;const A=Math.min(Math.hypot(K-S.hx,k-S.hy)-10,i9(K,k,S.ax,S.ay,S.hx,S.hy));A<he&&(he=A,Y=S)}if(!Y)return;const te=c.pull(Y.id);te===""?(ge.pull(),T=performance.now()):te==="later"&&(ge.wrong(),V(Ei.later))};r.addEventListener("pointerdown",j),r.addEventListener("pointermove",Ce),window.addEventListener("pointerup",de),x.addEventListener("click",()=>{ge.tap(),c.retry(),T=performance.now(),x.classList.remove("glow")});const _e=(P,Ae,K,k,Y=!1)=>{s.fillStyle="#8b8a99",s.beginPath();for(const[he,te,S]of[[-.45,.1,.62],[.1,-.25,.7],[.5,.15,.55],[0,.3,.6]])s.moveTo(P+he*K+S*K,Ae+te*K),s.arc(P+he*K,Ae+te*K+Math.sin(k*3+he*5)*K*.03,S*K,0,7);s.fill(),s.fillStyle="#2a2240",s.beginPath(),s.arc(P-K*.22,Ae-K*.05,K*.11,0,7),s.arc(P+K*.22,Ae-K*.05,K*.11,0,7),s.fill(),Y&&(s.strokeStyle="#2a2240",s.lineWidth=K*.07,s.beginPath(),s.moveTo(P-K*.4,Ae-K*.32),s.lineTo(P-K*.1,Ae-K*.18),s.moveTo(P+K*.4,Ae-K*.32),s.lineTo(P+K*.1,Ae-K*.18),s.stroke())},be=P=>{const Ae=P/1e3,K=c.hero;s.fillStyle="#131230",s.fillRect(0,0,E,p),s.save(),s.scale(f,f),s.translate(0,-M);const k=M-20,Y=M+F+20;s.fillStyle="#1b1a3c",s.fillRect(0,-400,360,460),s.fillStyle="rgba(246,236,216,.6)";for(let A=0;A<26;A++)s.fillRect(A*97%360,-380+A*53%400,1.6,1.6);if(s.fillStyle="#252352",s.fillRect(16,60,328,nn-60),m(h.well)){const A=328*h.well.naturalHeight/h.well.naturalWidth;s.save(),s.beginPath(),s.rect(16,60,328,nn-60),s.clip();for(let z=60+Math.floor((k-60)/A)*A;z<Math.min(Y,nn);z+=A)s.drawImage(h.well,16,z,328,A+.5);s.restore(),s.fillStyle="rgba(20,18,48,.3)",s.fillRect(16,60,328,nn-60)}s.font='700 150px "LXGW WenKai TC", serif',s.textAlign="center",s.fillStyle="rgba(246,236,216,.045)",or.forEach((A,z)=>{A+s0>k&&A<Y&&s.fillText(String(z+1),180,A+400)}),u.complete&&u.naturalWidth&&s.drawImage(u,236,-22,64,78);for(const A of["stone","water","poison","lava"]){s.fillStyle=t9[A],s.beginPath();for(const z of c.ps)z.k===A&&z.y>k&&z.y<Y&&(s.moveTo(z.x+z.r+1.4,z.y),s.arc(z.x,z.y,z.r+(A==="stone"?.4:1.4),0,7));s.fill()}s.fillStyle="#ffd98a";for(const A of c.ps)A.k==="lava"&&A.y>k&&A.y<Y&&Math.sin(Ae*5+A.x)>.3&&(s.beginPath(),s.arc(A.x,A.y-1,1.8,0,7),s.fill());s.fillStyle="rgba(42,34,64,.25)";for(const A of c.ps)A.k==="stone"&&A.y>k&&A.y<Y&&(s.beginPath(),s.arc(A.x+1.4,A.y+1.4,2,0,7),s.fill());for(const A of c.ps)A.k==="gem"&&A.y>k&&A.y<Y&&(m(h.gem)?s.drawImage(h.gem,A.x-9,A.y-9,18,18):(s.fillStyle="#f2b94a",s.beginPath(),s.moveTo(A.x,A.y-7.5),s.lineTo(A.x+6.5,A.y),s.lineTo(A.x,A.y+7.5),s.lineTo(A.x-6.5,A.y),s.fill()));for(const A of c.rocks)m(h.boulder)?s.drawImage(h.boulder,A.x-A.r-2,A.y-A.r-2,A.r*2+4,A.r*2+4):(s.fillStyle="#5f5e74",s.beginPath(),s.arc(A.x,A.y,A.r,0,7),s.fill());s.lineCap="round";for(const A of[0,1]){s.strokeStyle=A?"#f6ecd8":"rgba(12,9,34,.5)",s.lineWidth=10,s.beginPath();for(const z of c.segs){if(Math.max(z.y1,z.y2)<k||Math.min(z.y1,z.y2)>Y)continue;const J=A?0:2.5;s.moveTo(z.x1+J,z.y1+J+.5),s.lineTo(z.x2+J,z.y2+J+.5)}s.stroke()}const he=c.won?null:(P-T)/1e3>n.pinHintAfter||v>0?c.hint():null;for(const A of c.pins){if(A.t>=1)continue;const z=Math.hypot(A.bx-A.ax,A.by-A.ay),J=(A.bx-A.ax)/z,se=(A.by-A.ay)/z,ne=A.t*z;s.globalAlpha=1-A.t*.8,s.strokeStyle="#2a2240",s.lineWidth=9,s.beginPath(),s.moveTo(A.ax+J*ne,A.ay+se*ne),s.lineTo(A.hx+J*ne,A.hy+se*ne),s.stroke(),s.strokeStyle=A.trap?"#e58fb0":"#f2b94a",s.lineWidth=5.5,s.beginPath(),s.moveTo(A.ax+J*ne,A.ay+se*ne),s.lineTo(A.hx+J*ne,A.hy+se*ne),s.stroke(),s.strokeStyle="rgba(255,250,235,.55)",s.lineWidth=1.6,s.beginPath(),s.moveTo(A.ax+J*ne-se*1.4,A.ay+se*ne+J*1.4),s.lineTo(A.hx+J*ne-se*1.4,A.hy+se*ne+J*1.4),s.stroke();const Te=A.hx+J*ne,ye=A.hy+se*ne,Fe=h[A.trap?"pin-pink":"pin-gold"];m(Fe)?(s.save(),s.translate(Te,ye),s.rotate(Math.atan2(-se,-J)-Math.PI/2),s.shadowColor="rgba(20,14,50,.55)",s.shadowBlur=0,s.shadowOffsetY=2,s.drawImage(Fe,-13,-13,26,26*Fe.height/Fe.width),s.restore()):(s.strokeStyle="#2a2240",s.lineWidth=8,s.beginPath(),s.arc(Te,ye,9,0,7),s.stroke(),s.strokeStyle=A.trap?"#e58fb0":"#f2b94a",s.lineWidth=4.5,s.beginPath(),s.arc(Te,ye,9,0,7),s.stroke()),A.id===he&&(s.strokeStyle=`rgba(255,244,214,${.5+Math.sin(Ae*6)*.4})`,s.lineWidth=3,s.beginPath(),s.arc(Te,ye,17+Math.sin(Ae*6)*3,0,7),s.stroke()),s.globalAlpha=1}for(const A of c.mons)if(A.alive){const z=Os(A.room,A.x)-5+Math.sin(Ae*4+A.x)*1.5,J=h[A.kind?"puff-"+A.kind:"puff"];if(m(J)){const se=A.kind==="shark"?52:A.kind==="octo"?44:38,ne=se*J.naturalHeight/J.naturalWidth;s.drawImage(J,A.x-se/2,z-ne,se,ne)}else _e(A.x,z-14,17,Ae,!0)}if(c.bossHp>0){const A=.72+.28*(c.bossHp/tn.bossHp),z=108*A,J=z*.88,se=2241+Math.sin(Ae*2)*2;m(h.puffboss)?s.drawImage(h.puffboss,Tt.x-z/2,se-J,z,J):_e(Tt.x,se-J/2,z/2.3,Ae,!0),s.fillStyle="#2a2240",s.fillRect(Tt.x-42,2118,84,11),s.fillStyle="#e58fb0",s.fillRect(Tt.x-40,2120,80*(c.bossHp/tn.bossHp),7)}const te=c.hurtT>0?Math.sin(Ae*60)*3:K.walking?0:Math.sin(Ae*22)*.7,S=K.walking?Math.abs(Math.sin(Ae*11))*4:0;d.complete&&d.naturalWidth?(s.save(),s.translate(K.x+te,K.y-5-S),s.scale(K.dir<0?-1:1,1),s.drawImage(d,-20,-53,40,53),s.restore()):(s.fillStyle="#e8c9a0",s.beginPath(),s.arc(K.x+te,K.y-22,16,0,7),s.fill());for(const A of G){const z=1-A.t/.8;if(!(z<=0))if(A.k==="steam")s.fillStyle=`rgba(246,236,216,${z*.5})`,s.beginPath(),s.arc(A.x,A.y-A.t*40,5+A.t*10,0,7),s.fill();else if(A.k==="spark")s.fillStyle=`rgba(242,185,74,${z})`,s.beginPath(),s.arc(A.x,A.y-A.t*50,4,0,7),s.fill();else{s.fillStyle=`rgba(139,138,153,${z})`;for(let J=0;J<6;J++)s.beginPath(),s.arc(A.x+Math.cos(J)*A.t*60,A.y+Math.sin(J)*A.t*60-A.t*20,6*z+1,0,7),s.fill()}}s.restore(),c.hurtT>0&&(s.fillStyle=`rgba(229,143,176,${c.hurtT/tn.rewindDelay*.35})`,s.fillRect(0,0,E,p))};let W=performance.now(),X=0;const fe=P=>{if(I)return;for(X=Math.min(.1,X+(P-W)/1e3),W=P;X>=1/60;)c.step(1/60),X-=1/60;for(const K of c.ev)K.t==="steam"||K.t==="dilute"?(G.push({x:K.x,y:K.y,t:0,k:"steam"}),P-O>140&&(O=P,ge.hiss())):K.t==="kill"?(G.push({x:K.x,y:K.y,t:0,k:"poof"}),ge.pop(),V(Ei.flee,1600)):K.t==="hurt"?(ge.wrong(),V(Ei.hurt)):K.t==="gem"?(G.push({x:K.x,y:K.y,t:0,k:"spark"}),ge.blip(1200),ue()):K.t==="land"?ge.land():K.t==="thud"?ge.slam():K.t==="boss"?P-O>140&&(O=P,ge.hiss(),G.push({x:K.x,y:K.y,t:0,k:"steam"})):K.t==="room"?ge.chime():K.t==="win"&&(G.push({x:Tt.x,y:Tt.y,t:0,k:"poof"}),ge.pop(),ge.chime(),ge.splash(),V(Ei.win,6e3),x.classList.add("hidden"),setTimeout(Ee,4800));c.ev.length=0;for(const K of G)K.t+=1/60;for(;G.length&&G[0].t>.8;)G.shift();G.length>60&&G.splice(0,G.length-60),c.rewinds!==L&&(v+=c.rewinds-L,L=c.rewinds,T=P),c.hero.room!==_&&(_=c.hero.room,v=0,T=P,y=0,ue()),c.stuck()?H?P-H>6e3&&!x.classList.contains("glow")&&(x.classList.add("glow"),V(Ei.stuck,4e3)):H=P:H=0,!ie&&P-D>5e3&&(y*=.9);const Ae=g(c.hero.room)+y;M+=(Ae-M)*.12,be(P),w=requestAnimationFrame(fe)};w=requestAnimationFrame(fe);const Ee=()=>{I||(I=!0,cancelAnimationFrame(w),clearTimeout(U),window.removeEventListener("pointerup",de),window.removeEventListener("resize",C),t())};ci(i,Ee)})}function i9(i,e,t,n,r,s){const o=r-t,a=s-n,x=o*o+a*a,l=x?Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/x)):0;return Math.hypot(i-(t+o*l),e-(n+a*l))}const pn=[[0,1.4],[-1.05,3.5],[1.1,5.8],[-1.15,8.3],[1.2,11],[-.9,13.9],[.35,17.2]],zo={},Ho={},Qi=i=>{if(!zo[i]){const e=new Image;e.src=`./img/${i}.webp`,zo[i]=e}return zo[i]},zr=i=>i.complete&&i.naturalWidth>0;function r9(i){if(Ho[i])return Ho[i];const e=Qi(i);if(!zr(e))return null;const t=document.createElement("canvas");t.width=e.naturalWidth,t.height=e.naturalHeight;const n=t.getContext("2d");n.drawImage(e,0,0);try{const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o+=4){const a=(s[o]*.3+s[o+1]*.5+s[o+2]*.2)*.5;s[o]=a*.9+14,s[o+1]=a*.9+12,s[o+2]=a+34}n.putImageData(r,0,0)}catch{}return Ho[i]=t}function Yl(i,e){const t=document.createElement("canvas");t.className="map3d",i.prepend(t);const n=t.getContext("2d");let r=0,s=0;const o=()=>{const _=i.getBoundingClientRect();r=_.width,s=_.height;const v=Math.min(2,window.devicePixelRatio||1);t.width=r*v,t.height=s*v,n.setTransform(v,0,0,v,0,0)};o(),window.addEventListener("resize",o),["sky","ship",..._t.map(_=>"planet"+_.id)].forEach(Qi);const a=performance.now(),x=e.from??e.at;let l=0,c=0,d=0;const u=_=>{_.gamma!=null&&(l=Math.max(-1,Math.min(1,_.gamma/40)))};window.addEventListener("deviceorientation",u);const h=1.15;let m=400,E=280,p=0;const f=(_,v,L)=>{const I=L-p;return{x:r/2+(_-d)*m/I,y:E+(h-v)*m/I,s:m/I,rz:I}};let F=null,C=0,g=!1,M=0;t.addEventListener("pointerdown",_=>{g=!0,C=_.clientX,M=0}),t.addEventListener("pointermove",_=>{g&&(c=Math.max(-.8,Math.min(.8,c-(_.clientX-C)/260)),M+=Math.abs(_.clientX-C),C=_.clientX)}),t.addEventListener("pointerup",_=>{if(!g||(g=!1,M>12||!F||!e.onPick))return;const v=t.getBoundingClientRect();Math.hypot(_.clientX-v.left-F.x,_.clientY-v.top-F.y)<Math.max(48,F.r*1.25)&&e.onPick()});const y=_=>_<.5?2*_*_:1-Math.pow(-2*_+2,2)/2,D=(_,v,L,I,w)=>{const U=Math.max(11,Math.min(17,15*I));n.font=`700 ${U}px "LXGW WenKai TC", serif`;const O=n.measureText(L).width+U*1.3;n.save(),n.translate(_,v),n.rotate(-.05),n.fillStyle="rgba(12,9,34,.45)",n.fillRect(-O/2+2,-U*.75+3,O,U*1.5),n.fillStyle=w?"#56557a":"#f6ecd8",n.fillRect(-O/2,-U*.75,O,U*1.5),n.fillStyle=w?"#b9b6d6":"#2a2240",n.textAlign="center",n.textBaseline="middle",n.fillText(L,0,1),n.restore()},T=_=>{if(!t.isConnected){window.removeEventListener("resize",o),window.removeEventListener("deviceorientation",u);return}const v=(_-a)/1e3,L=e.mode==="fly";m=r*1.05,E=s*(L?.3:.33);const I=L?1:y(Math.min(1,Math.max(0,(v-.35)/1.7))),w=pn[x],U=pn[e.at],O=w[0]+(U[0]-w[0])*I,H=w[1]+(U[1]-w[1])*I;p=L?v*2.2:H-2.9,d+=((L?Math.sin(v*.5)*.15:O*.35+l*.4+c)-d)*.08,n.fillStyle="#1b1a3c",n.fillRect(0,0,r,s);const G=Qi("sky");if(zr(G)){const ie=r/G.naturalWidth*G.naturalHeight,q=-d*14;n.drawImage(G,q-20,E-ie+2,r+40,ie)}const V=n.createLinearGradient(0,E,0,s);V.addColorStop(0,"#34307a"),V.addColorStop(.25,"#252260"),V.addColorStop(1,"#17163a"),n.fillStyle=V,n.fillRect(0,E,r,s-E),n.lineWidth=1.4;for(let ie=Math.ceil(p+.55);ie<p+26;ie++){const q=f(0,0,ie);n.strokeStyle=`rgba(180,150,255,${Math.min(.85,3.2/q.rz)})`,n.beginPath(),n.moveTo(0,q.y),n.lineTo(r,q.y),n.stroke()}for(let ie=Math.floor(d)-14;ie<d+15;ie++){const q=f(ie,0,p+.5),Be=f(ie,0,p+26),we=n.createLinearGradient(0,Be.y,0,q.y);we.addColorStop(0,"rgba(180,150,255,.1)"),we.addColorStop(1,"rgba(180,150,255,.75)"),n.strokeStyle=we,n.beginPath(),n.moveTo(q.x,q.y),n.lineTo(Be.x,Be.y),n.stroke()}if(n.fillStyle="rgba(190,160,255,.5)",n.fillRect(0,E-1,r,2),F=null,L){for(let N=0;N<26;N++){const j=((N*3.7+30-v*9)%30+30)%30+1,Ce=N*53%21-10,de=1.4+N*31%9*.5,_e={x:r/2+Ce*m/j,y:E+(h-de)*m/j};n.strokeStyle=`rgba(246,236,216,${Math.min(.8,3/j)})`,n.lineWidth=Math.max(1,5/j),n.beginPath(),n.moveTo(_e.x,_e.y),n.lineTo(_e.x+(_e.x-r/2)*.06,_e.y+(_e.y-E)*.06),n.stroke()}const ie=Qi("planet"+(e.next||1)),q=Math.min(r*.5,s*.26),Be=r/2-d*30,we=E-q*.12+Math.sin(v*1.2)*5;n.fillStyle="rgba(12,9,34,.4)",n.beginPath(),n.ellipse(r/2,E+26,q*.42,q*.07,0,0,7),n.fill(),zr(ie)&&n.drawImage(ie,Be-q/2,we-q/2,q,q)}else{for(let ie=0;ie<pn.length-1;ie++)for(let q=0;q<16;q++){const Be=q/16,we=f(pn[ie][0]+(pn[ie+1][0]-pn[ie][0])*Be,0,pn[ie][1]+(pn[ie+1][1]-pn[ie][1])*Be);we.rz<.6||(n.fillStyle=ie<e.at?`rgba(242,185,74,${Math.min(.95,3/we.rz)})`:`rgba(246,236,216,${Math.min(.7,2.2/we.rz)})`,n.beginPath(),n.ellipse(we.x,we.y,Math.max(1.2,we.s*.035),Math.max(.7,we.s*.014),0,0,7),n.fill())}for(let ie=_t.length-1;ie>=0;ie--){const q=_t[ie],[Be,we]=pn[ie+1],N=Math.sin(v*1.3+ie*1.7)*.05,j=f(Be,.62+N,we),Ce=f(Be,0,we);if(j.rz<.9)continue;const de=1.12*j.s,_e=e.cleared.includes(q.id),be=e.next===q.id,W=Math.min(1,(j.rz-.9)/.6);n.globalAlpha=W,n.fillStyle="rgba(12,9,34,.45)",n.beginPath(),n.ellipse(Ce.x,Ce.y,de*.4,de*.1,0,0,7),n.fill(),be&&I>=1&&(n.strokeStyle=`rgba(255,244,214,${.55+Math.sin(v*5)*.35})`,n.lineWidth=3,n.beginPath(),n.arc(j.x,j.y,de*.56+Math.sin(v*5)*4,0,7),n.stroke(),F={x:j.x,y:j.y,r:de/2});const X=_e||be?Qi("planet"+q.id):r9("planet"+q.id);if(X&&(X instanceof HTMLCanvasElement||zr(X))&&n.drawImage(X,j.x-de/2,j.y-de/2,de,de),j.rz<11&&D(j.x,j.y+de*.62,_e||be?q.name:"？？？",Math.min(1.1,j.s/80),!(_e||be)),_e){n.save(),n.translate(j.x+de*.22,j.y-de*.28),n.rotate(-.25);const fe=Math.max(10,de*.16);n.font=`700 ${fe}px "LXGW WenKai TC", serif`,n.strokeStyle="#e58fb0",n.fillStyle="#e58fb0",n.lineWidth=2,n.strokeRect(-fe*1.3,-fe*.75,fe*2.6,fe*1.5),n.textAlign="center",n.textBaseline="middle",n.fillText("歸還",0,1),n.restore()}n.globalAlpha=1}}const ue=Qi("ship");if(zr(ue)){const ie=!L&&I>0&&I<1,q=L?{x:r/2+Math.sin(v*.9)*10,y:E+(s-E)*.3+Math.sin(v*2.1)*4,s:m/2.1}:f(O+(ie?0:.5),.3+Math.sin(v*2.4)*.03,H-(ie?0:.25)),Be=.62*q.s,we=Be*ue.naturalHeight/ue.naturalWidth;n.fillStyle="rgba(12,9,34,.4)",n.beginPath(),n.ellipse(q.x,q.y+we*.75,Be*.36,Be*.07,0,0,7),n.fill(),n.save(),n.translate(q.x,q.y),n.rotate(ie?(U[0]-w[0])*.1*Math.sin(I*Math.PI):Math.sin(v*1.1)*.04),n.drawImage(ue,-Be/2,-we/2,Be,we),n.restore()}window.__mapNext=F,requestAnimationFrame(T)};requestAnimationFrame(T)}const Ir={key:["🗝️","小鑰匙"],matches:["🔥","火柴"],oil:["🛢️","燈油"],crank:["⚙️","小齒輪"],hairs:["✨","閃亮的細毛"],paws:["🐾","沒有重量的腳印"]},s9="315",o9=[["beam",0,0,100,14],["moon",32,15,36.5,28.5],["wardrobe",1.5,28,33,42.5],["toybox",37.5,57,19,13],["lamp:atticA",41.5,45.5,12.5,12],["bed",61,42.5,38,29],["toHall",50,70,47,23.5]],Bx=[47.6,52.3],cn=[5,57,38];async function a9(i,e){return await Si(i,e),new Promise(t=>{const n={room:"hall",inv:[],lit:{},mat:!1,drawer:!1,cabinet:!1,jar:!1,oiled:!1,wound:!1,fox:!1,chair:!1,flour:!1,shadow:!1,portrait:0,over:!1};window.__ghost=n;const r=Sn.t;i.className="screen ghost"+(location.search.includes("hots")?" debug-hots":""),i.innerHTML=`<div class="game-hud"><span class="count"></span></div>
      <div class="gs-stage"></div><div class="gs-nav"></div>
      <p class="gs-cap paper"></p>
      <div class="gs-bar"><div class="gs-inv"></div><button class="gs-hint paper">${Sn.hintBtn}</button></div>
      <div class="gs-lock hidden"></div>`;const s=i.querySelector(".gs-stage"),o=i.querySelector(".gs-nav"),a=i.querySelector(".gs-cap"),x=i.querySelector(".gs-inv"),l=i.querySelector(".count"),c=i.querySelector(".gs-lock"),d=w=>n.inv.includes(w),u=w=>{d(w)||(n.inv.push(w),ge.blip(1e3),setTimeout(()=>g(w),30))};let h=!1;const m=()=>Object.values(n.lit).filter(Boolean).length,E=w=>{a.textContent=w,a.classList.remove("pulse"),a.offsetWidth,a.classList.add("pulse")},p={hall:[["toAttic",27,17,45,57],["toParlour",0,24,17,52],["toKitchen",87,24.5,13,51],["portrait",17.5,22.5,17.5,20],["clock",67,18,20,27],["lamp:hall",72.5,46.5,14.5,12.5],["mat",19,74.5,62,11]],parlour:[["pwindow",41.5,12.5,39,35],["painting",10.5,16.5,26,22.5],["ember",1.5,52,38,23],["lamp:parlour",4.5,38,13,12],["drawer",40,55,28,20],["box",48,45.5,17,10],["chair",69,46,31,31]],kitchen:[["window",34.5,15,34,34],["cabinet",2,20,33,57.5],["shelf",73.5,16.5,20.5,10],["pans",70,31,27.5,13],["basket",54.5,65,36,12.5],["jar",63.5,45.5,15,11.5],["lamp:kitchen",79,43.5,13,13.5],["flour",16.5,79,56.5,14]],attic:o9},f={hall:["hall",79.7,52.5],parlour:["parlour",10.8,45.3],kitchen:["kitchen",85.3,51.6],atticA:["attic",Bx[0],Bx[1]],atticB:["attic",cn[0]+cn[2]*.4,cn[1]+cn[2]*.75*.58]};let F=[50,50];const C=()=>{const w=n.room,U=w==="attic"?!!(n.lit.atticA||n.lit.atticB):!!n.lit[w],O=Object.keys(f).filter(V=>n.lit[V]&&f[V][0]===w).map(V=>`<i class="gs-glow" style="left:${f[V][1]}%;top:${f[V][2]}%"></i>`).join(""),H=w==="parlour"?`<i class="gs-ember" style="left:20.9%;top:68%;--k:${m()}"></i>${n.wound?'<i class="gs-notes" style="left:57%;top:43%">♪ ♫</i>':""}`:w==="kitchen"?`<i class="gs-pane" style="left:41.7%;top:23.7%;width:19.2%;height:19%"><i class="gs-shadow ${h?"pass":""}"></i></i>`:w==="attic"&&n.fox?`<img class="gs-fox ${n.lit.atticB?"lit":""}" src="${Ne("piaopiao")}" alt="" style="left:${cn[0]}%;top:${cn[1]}%;width:${cn[2]}%">`:"",G=[...p[w],...w==="attic"&&n.fox?[["lamp:atticB",cn[0],cn[1],cn[2],cn[2]*.75]]:[]];s.innerHTML=`<div class="gs-room ${U?"lit":""} ${w==="attic"&&!n.wound?"rattle":""}"><img class="gs-bg" src="${Ne("room-"+w)}" alt="">${H}${O}
        ${G.map(([V,ue,ie,q,Be])=>`<button class="gs-hot" data-h="${V}" style="left:${ue}%;top:${ie}%;width:${q}%;height:${Be}%"></button>`).join("")}</div>`,o.innerHTML=n.room==="hall"?'<button data-go="parlour">◀ 客廳</button><button data-go="attic">▲ 閣樓</button><button data-go="kitchen">廚房 ▶</button>':'<button data-go="hall">回玄關</button>',x.innerHTML=n.inv.map(V=>`<span class="gs-item" data-i="${V}" title="${Ir[V][1]}">${Ir[V][0]}</span>`).join("")||'<span class="gs-empty">（口袋空空的）</span>',l.textContent=`${Sn.rooms[n.room]}　${Sn.count} ${m()} / 5`},g=w=>{const U=s.querySelector(".gs-room");if(!U)return;const O=document.createElement("i");O.className="gs-pop",O.textContent=Ir[w][0],O.style.left=F[0]+"%",O.style.top=F[1]+"%",U.appendChild(O),setTimeout(()=>O.remove(),1100)},M=w=>{if(w==="attic"&&!n.lit.hall)return ge.wrong(),E(r.stairsDark);n.room=w,ge.creak(),C(),E(`${Sn.rooms[w]}。`),w==="attic"&&!n.wound&&setTimeout(()=>!n.over&&n.room==="attic"&&ge.knock(),700),w==="kitchen"&&m()>0&&!n.shadow&&(n.shadow=!0,h=!0,C(),h=!1,setTimeout(()=>{!n.over&&n.room==="kitchen"&&E(r.windowShadow)},900))},y=w=>{if(n.lit[w])return E(r.lampOn);if(w==="parlour"&&!n.oiled)if(d("oil")){if(n.oiled=!0,n.inv=n.inv.filter(O=>O!=="oil"),ge.blip(500),C(),!d("matches"))return E(r.lampOiled)}else return E(d("matches")?r.lampDry:r.lampCold);if(!d("matches"))return E(w==="parlour"?r.lampOiled:r.lampCold);if(n.lit[w]=!0,ge.hiss(),ge.note(660),ge.note(880,.15),C(),m()>=5)return D();E(w==="atticB"?r.lampB:r.lampLit)},D=()=>{n.over=!0,E(Sn.end),setTimeout(()=>{n.room="parlour",n.lit.parlour=!0,C(),s.classList.add("warm"),ge.chime()},1400),setTimeout(I,5200)},T=async w=>{if(!n.over){if(ge.tap(),w.startsWith("lamp:"))return y(w.slice(5));switch(w){case"toParlour":return M("parlour");case"toKitchen":return M("kitchen");case"toAttic":return M("attic");case"toHall":return M("hall");case"mat":return n.mat?E(r.matDone):(n.mat=!0,u("key"),C(),E(r.mat));case"clock":return E(r.clock);case"portrait":{const U=Math.min(n.portrait,r.portrait.length-1);return n.portrait++,C(),E(r.portrait[U])}case"ember":return E(`${r.ember}（火星 ${m()} / 5）`);case"drawer":return n.drawer?E(r.drawerDone):d("key")?(n.drawer=!0,n.inv=n.inv.filter(U=>U!=="key"),u("matches"),C(),E(r.drawerOpen)):(ge.wrong(),E(r.drawerLocked));case"box":return n.wound?E(r.boxDone):d("crank")?(n.wound=!0,n.inv=n.inv.filter(U=>U!=="crank"),[659,784,880,784,659,523,587,659].forEach((U,O)=>ge.note(U,O*.28)),C(),E(r.boxWind)):E(r.box);case"chair":return n.chair?E(r.chairDone):(n.chair=!0,u("hairs"),C(),E(r.chair));case"window":return E(n.shadow?r.windowShadow:r.window);case"cabinet":return n.cabinet?E(r.cabinetDone):(E(r.cabinet),_());case"jar":return n.jar?E(r.jarDone):(n.jar=!0,u("crank"),C(),E(r.jar));case"flour":return n.flour?E(r.flourDone):(n.flour=!0,u("paws"),C(),E(r.flour));case"wardrobe":return n.fox?E(r.wardrobeDone):n.wound?(n.fox=!0,ge.creak(),C(),await Bt(Sn.fox),E(r.lampB)):(ge.knock(),E(r.wardrobe));case"bed":return E(r.bed);case"pwindow":return E(r.pwindow);case"painting":return E(r.painting);case"shelf":return E(r.shelf);case"pans":return E(r.pans);case"basket":return E(r.basket);case"beam":return E(r.beam);case"toybox":return E(r.toybox);case"moon":return E(r.moon)}}},_=()=>{const w=[0,0,0],U=()=>{c.innerHTML=`<div class="gs-lock-card paper"><p>${r.cabinet}</p><div class="gs-digits">${w.map((O,H)=>`<button data-d="${H}">${O}</button>`).join("")}</div>
        <div class="gs-lock-row"><button class="big paper" data-ok>開鎖</button><button class="link" data-x>先不開</button></div></div>`};U(),c.classList.remove("hidden"),c.onclick=O=>{const H=O.target.closest("button");if(H)if(H.dataset.d){const G=+H.dataset.d;w[G]=(w[G]+1)%10,ge.tap(),U()}else"x"in H.dataset?c.classList.add("hidden"):w.join("")===s9?(c.classList.add("hidden"),n.cabinet=!0,u("oil"),ge.chime(),C(),E(r.cabinetOpen)):(ge.wrong(),c.querySelector(".gs-lock-card").classList.add("no"),setTimeout(()=>{var G;return(G=c.querySelector(".gs-lock-card"))==null?void 0:G.classList.remove("no")},400),E(r.lockWrong))}},v=()=>{const w=Sn.hints,U=n.lit,O=n.mat?n.drawer?U.hall?U.kitchen?U.atticA?n.cabinet?U.parlour?n.jar?n.wound?n.fox?"lampB":"fox":"box":"crank":"parlour":"oil":"atticA":"kitchen":"hall":"matches":"key";E(`呱呱：「${w[O]}」`)};s.addEventListener("click",w=>{const U=w.target.closest(".gs-hot");U&&(F=[parseFloat(U.style.left)+parseFloat(U.style.width)/2,parseFloat(U.style.top)+parseFloat(U.style.height)/2],T(U.dataset.h))}),o.addEventListener("click",w=>{const U=w.target.closest("button");U&&!n.over&&(ge.tap(),M(U.dataset.go))}),x.addEventListener("click",w=>{const U=w.target.closest(".gs-item");U&&E(`${Ir[U.dataset.i][0]} ${Ir[U.dataset.i][1]}`)}),i.querySelector(".gs-hint").addEventListener("click",()=>{ge.tap(),n.over||v()});const L=window.setInterval(()=>{!n.over&&Math.random()<.5&&(Math.random()<.5?ge.creak:ge.knock)()},17e3);C(),E(Sn.start);const I=()=>{n.done||(n.done=!0,n.over=!0,clearInterval(L),t())};ci(i,I)})}const x9=vn("#app"),We=dt("div","screen"),o0=dt("div");o0.id="layer";x9.append(We,o0);document.title=_l;try{for(const[i,e]of[["Stardust Latin","display-latin"],["Stardust TC","display-tc"]]){const t=new FontFace(i,`url(./fonts/${e}.woff2)`,{weight:"100 900",display:"swap"});document.fonts.add(t),t.load().catch(()=>{})}}catch{}const Yr=()=>_t[nt.planet],Di=(i,e=!1)=>`<img class="scene-bg s${i.id} ${e?"grey":"bloom"}" src="${Ne("scene"+i.id)}" alt=""><div class="scene-fade"></div>`;function jl(){We.classList.remove("enter"),We.offsetWidth,We.classList.add("enter")}const l9=[[12.5,61.5,14],[21,55,13],[34,52,12],[47,50,11],[59.5,47.2,10],[69.5,44,9]];function a0(){var t;We.className="screen title";const[i,e]=_l.split("：");We.innerHTML=`
    <div class="title-sky"><img class="title-bg" src="${Ne("title")}" alt="">
      ${l9.map(([n,r,s],o)=>`<img class="title-planet" style="left:${n}%;top:${r}%;width:${s}%;animation-delay:${-o*.7}s" src="${Ne("planet"+(o+1))}" alt="">`).join("")}
      <img class="title-ship2" src="${Ne("ship")}" alt=""></div>
    <h1 class="logo">${[...i].map((n,r)=>`<span style="--i:${r}">${n}</span>`).join("")}</h1>
    <div class="ribbon">${e}</div>
    <div class="title-foot"><p class="note">請打開聲音。接下來手機會詢問「動作與方向」，請按「允許」。</p>
    <button class="big paper" id="launch">${nt.started?"繼續任務":"啟動星塵號"}</button>
    ${nt.started?'<button class="restart" id="restart">從頭開始</button>':""}</div>`,We.style.setProperty("--c","#8f7fd0"),(t=document.getElementById("restart"))==null||t.addEventListener("click",async()=>{await Ll("確定要從頭開始嗎？<br>目前的進度會全部消失。",["取消","確定重來"])===1&&(zt(null),Fl(),a0())}),vn("#launch").addEventListener("click",async()=>{var r;Ml(),AE();const n=gE();try{(r=navigator.wakeLock)==null||r.request("screen")}catch{}ge.whoosh(),await n,nt.started||(We.className="screen space",We.style.setProperty("--c","#8f7fd0"),We.innerHTML=`<div class="stars"></div>${Nl()}`,await Bt(eE),await Fi(jt.liftoff),Ht({started:!0})),Ua()})}let _x=null,Go=-1;function ns(){zt("map"),We.className="screen map",jl();const i=Yr(),e=Go>=0&&nt.cleared.length>Go?nt.cleared.length-1:-1,t=_t.map((s,o)=>`<span class="ess ${nt.cleared.includes(s.id)?"on":""} ${o===e?"new":""}" style="--c:${s.color}"><i class="gem"></i></span>`).join("");Go=nt.cleared.length;const n=Math.min(nt.planet,_t.length),r=_x??n;_x=n,We.innerHTML=`
    <div class="hud"><div class="essences">${t}</div><button class="icon" id="ev" aria-label="證物夾">${FE()}</button><button class="icon" id="mute" aria-label="聲音">${ME(!xi)}</button></div>
    <div class="map-msg paper">${i?`呱呱：「下一站，${i.name}。點一下發光的星球。」`:"任務完成。"}</div>`,Yl(We,{mode:"map",cleared:nt.cleared,at:n,from:r,next:(i==null?void 0:i.id)??null,onPick:()=>{ge.whoosh(),Ht({phase:"fly"}),c9()}}),e>=0&&ge.chime(),vn("#ev").addEventListener("click",mE),vn("#mute").addEventListener("click",()=>{cE(!xi),ns()})}function c9(){zt("map");const i=Yr();We.className="screen space",jl(),We.innerHTML=`
    <div class="flight fly3d" style="--c:${i.color}">
      <h2>航向 ${i.name}</h2>
      <p class="hint paper">${/\{\{HINT/.test(i.hint)?"跟著領航員呱呱走，他知道路。":Tl(i.hint)}</p>
      <button class="big paper" id="scan">掃描降落信標</button>
      <button class="link" id="back">回星圖</button>
    </div>`,Yl(We,{mode:"fly",cleared:nt.cleared,at:Math.min(nt.planet,_t.length),next:i.id}),Or(jt.flyin[i.id-1]),vn("#back").addEventListener("click",ns),vn("#scan").addEventListener("click",async()=>{ge.tap(),await EE(i,Zl)&&(ge.land(),Ht({phase:"arrive"}),await Fi(jt.flyin[i.id-1]),Kl())})}function d9(i){return new Promise(e=>{We.className="screen space",We.innerHTML=`<div class="stars"></div><div class="flight" style="--c:${i.color}">
      <h2>${i.gameTitle}</h2><p class="hint">${i.gameBrief}</p>
      <p class="note">（小遊戲製作中）</p><button class="big paper" id="win">完成</button></div>`,vn("#win").addEventListener("click",()=>{ge.chime(),e()})})}async function Kl(){const i=Yr();if(!i)return x0();if(zt("planets",i.id>=5?.7:1),We.className="screen space grey",We.style.setProperty("--c",i.color),We.innerHTML=Di(i,nt.phase!=="after"),nt.phase==="arrive"&&(await fE(i),await Bt(i.arrive),Ht({phase:"game"})),i.id===6)return u9(i);if(nt.phase==="game"&&(zt(i.id<=3?"action":i.id===4?"dungeon":"night",i.id===5?.7:1),await(i.id===1?ZE(We,i):i.id===2?PE(We,i):i.id===3?kE(We,i):i.id===4?n9(We,i):i.id===5?a9(We,i):d9(i)),Ht({phase:"after"})),nt.phase==="after"){zt("planets",i.id>=5?.7:1),We.className="screen space",We.style.setProperty("--c",i.color),We.innerHTML=Di(i),await Bt(i.after),await Rl(i.question,i.clues);const e=t0[i.id];e&&e.at>0&&(await Ia(i),await Bt(i.cleared.slice(0,e.at))),e&&(await Bt(e.before),zt("action",.8),await $l(We,i),zt("planets",i.id>=5?.7:1),We.className="screen space",We.style.setProperty("--c",i.color),We.innerHTML=Di(i),await Bt(e.win)),(!e||e.at===0)&&await Ia(i),await Bt(i.cleared.slice(e?e.at:0)),Ht({cleared:[...nt.cleared,i.id],planet:nt.planet+1,phase:"fly"})}ns()}async function u9(i){if(nt.phase!=="done"){if(nt.phase==="game"){We.className="screen space",We.innerHTML=Di(i),zt("night",.5);const n=Lo.findIndex(r=>r.who==="boss");Or(jt.betrayal),await Bt(Lo.slice(0,n)),await Fi(jt.betrayal),await Bt(Lo.slice(n)),await UE(We,i),Ht({phase:"after"}),We.className="screen space",We.innerHTML=Di(i)}zt("planets",.6),await Bt(tE);const t=await Ll(Io.prompt,[Io.yes,Io.no]);await Bt(t===0?nE:iE),await Fi(jt.body),await Bt(rE),await Ia(i),Ht({cleared:[...new Set([...nt.cleared,i.id])],phase:"done"})}We.className="screen space",We.innerHTML=Di(i),zt("party",.8),Or(jt.furballs),Or(jt.zap),Or(jt.grin),await Bt(kt.intro),await _E(We)||(We.className="screen space",We.innerHTML=Di(i),await Bt(sE.slice(kt.intro.length,-kt.guaguaFinal.length)),await Il()),Ht({planet:_t.length,phase:"done",finished:!0}),x0()}function x0(){zt("party",.8),We.className="screen space gift",We.style.setProperty("--c","#8f7fd0"),We.innerHTML=`<div class="stars"></div><div class="gift-row">${_t.map((i,e)=>`<img class="gift-star" src="${Ne("furball"+(e+1))}" alt="" style="animation-delay:${e*.25}s">`).join("")}</div>
    <p class="hint paper">${oE}</p>${Nl()}`,ge.chime()}function Ua(){if(nt.finished)return x0();if(nt.phase==="fly")return ns();Kl()}async function Zl(){const i=await Promise.all(_t.map(async(n,r)=>`<div class="gm-row"><img src="${await jr.toDataURL(`STARDUST:${n.code}`,{margin:1,width:220})}" alt=""><div><b>${n.id}. ${n.name}</b> — ${ai[n.pirate].name}<br>代碼 <code>${n.short}</code><br>
      <button data-jump="${r}">跳到這裡</button></div></div>`)),e=dt("div","overlay sheet gm",`<h2>GM 面板</h2>
    <p>目前：第 ${nt.planet+1} 站，階段 ${nt.phase}</p>
    <button id="gm-reset">全部重來</button> <button id="gm-skip">跳過目前這一步</button> <button id="gm-party">跳到慶生派對</button> <button id="gm-close">關閉</button>
    ${i.join("")}`);o0.appendChild(e);const t=()=>e.remove();e.querySelector("#gm-close").addEventListener("click",t),e.querySelector("#gm-reset").addEventListener("click",()=>{Fl(),t(),a0()}),e.querySelector("#gm-party").addEventListener("click",()=>{Ht({started:!0,planet:_t.length-1,phase:"done",finished:!1,cleared:_t.map(n=>n.id)}),t(),Ua()}),e.querySelector("#gm-skip").addEventListener("click",()=>{const n=["fly","arrive","game","after"],r=n.indexOf(nt.phase);r>=0&&r<3?Ht({phase:n[r+1]}):Yr()&&Ht({cleared:[...new Set([...nt.cleared,Yr().id])],planet:nt.planet+1,phase:"fly"}),t(),Ua()}),e.querySelectorAll("[data-jump]").forEach(n=>n.addEventListener("click",()=>{const r=Number(n.dataset.jump);Ht({started:!0,planet:r,phase:"fly",finished:!1,cleared:_t.slice(0,r).map(s=>s.id)}),t(),ns()}))}lE();const h9=Number(new URLSearchParams(location.search).get("vs")),yx=Number(new URLSearchParams(location.search).get("duel"));if(new URLSearchParams(location.search).has("scan"))IE(We);else if(h9===1){const i=()=>{qE(We,_t[0]).then(i)};i()}else if(t0[yx]){const i=()=>{$l(We,_t[yx-1]).then(i)};i()}else a0();new URLSearchParams(location.search).has("gm")&&Zl();const Jl=document.createElement("style");Jl.textContent=`.stars{background-image:${Array.from({length:60},()=>`radial-gradient(${(Math.random()*1.6+.6).toFixed(1)}px ${(Math.random()*1.6+.6).toFixed(1)}px at ${(Math.random()*100).toFixed(1)}% ${(Math.random()*100).toFixed(1)}%, rgba(255,255,255,${(Math.random()*.6+.3).toFixed(2)}) 50%, transparent 51%)`).join(",")}}`;document.head.appendChild(Jl);
