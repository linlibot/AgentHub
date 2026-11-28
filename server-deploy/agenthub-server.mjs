import { createRequire as __ahCreateReq } from "node:module"; const require = __ahCreateReq(import.meta.url);
var ps=Object.create;var nt=Object.defineProperty;var fs=Object.getOwnPropertyDescriptor;var ms=Object.getOwnPropertyNames;var gs=Object.getPrototypeOf,xs=Object.prototype.hasOwnProperty;var w=(t=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(t,{get:(e,s)=>(typeof require<"u"?require:e)[s]}):t)(function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')});var L=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(s){throw e=0,s}};var bs=(t,e,s,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of ms(e))!xs.call(t,n)&&n!==s&&nt(t,n,{get:()=>e[n],enumerable:!(r=fs(e,n))||r.enumerable});return t};var j=(t,e,s)=>(s=t!=null?ps(gs(t)):{},bs(e||!t||!t.__esModule?nt(s,"default",{value:t,enumerable:!0}):s,t));var U=L((rn,at)=>{"use strict";var it=["nodebuffer","arraybuffer","fragments"],ot=typeof Blob<"u";ot&&it.push("blob");at.exports={BINARY_TYPES:it,CLOSE_TIMEOUT:3e4,EMPTY_BUFFER:Buffer.alloc(0),GUID:"258EAFA5-E914-47DA-95CA-C5AB0DC85B11",hasBlob:ot,kForOnEventAttribute:Symbol("kIsForOnEventAttribute"),kListener:Symbol("kListener"),kStatusCode:Symbol("status-code"),kWebSocket:Symbol("websocket"),NOOP:()=>{}}});var le=L((nn,J)=>{"use strict";var{websocketMask:lt,websocketUnmask:_s}=w("http"),{EMPTY_BUFFER:vs}=U(),Be=Buffer[Symbol.species];function ys(t,e){if(t.length===0)return vs;if(t.length===1)return t[0];let s=Buffer.allocUnsafe(e),r=0;for(let n=0;n<t.length;n++){let i=t[n];s.set(i,r),r+=i.length}return r<e?new Be(s.buffer,s.byteOffset,r):s}function Re(t,e,s,r,n){for(let i=0;i<n;i++)s[r+i]=t[i]^e[i&3]}function Ae(t,e){for(let s=0;s<t.length;s++)t[s]^=e[s&3]}function Ss(t){return t.length===t.buffer.byteLength?t.buffer:t.buffer.slice(t.byteOffset,t.byteOffset+t.length)}function Ie(t){if(Ie.readOnly=!0,Buffer.isBuffer(t))return t;let e;return t instanceof ArrayBuffer?e=new Be(t):ArrayBuffer.isView(t)?e=new Be(t.buffer,t.byteOffset,t.byteLength):(e=Buffer.from(t),Ie.readOnly=!1),e}J.exports={concat:ys,mask:Re,toArrayBuffer:Ss,toBuffer:Ie,unmask:Ae};if(lt)J.exports.mask=function(t,e,s,r,n){n<24?Re(t,e,s,r,n):lt(t,e,s,r,n)},J.exports.unmask=function(t,e){t.length<24?Ae(t,e):_s(t,e)};else if(!process.env.WS_NO_BUFFER_UTIL)try{let t=w("bufferutil");J.exports.mask=function(e,s,r,n,i){i<48?Re(e,s,r,n,i):t.mask(e,s,r,n,i)},J.exports.unmask=function(e,s){e.length<32?Ae(e,s):t.unmask(e,s)}}catch{}});var ut=L((on,ct)=>{"use strict";var dt=Symbol("kDone"),Me=Symbol("kRun"),Ue=class{constructor(e){this[dt]=()=>{this.pending--,this[Me]()},this.concurrency=e||1/0,this.jobs=[],this.pending=0}add(e){this.jobs.push(e),this[Me]()}[Me](){if(this.pending!==this.concurrency&&this.jobs.length){let e=this.jobs.shift();this.pending++,e(this[dt])}}};ct.exports=Ue});var ee=L((an,mt)=>{"use strict";var de=w("zlib"),ht=le(),Es=ut(),{kStatusCode:pt}=U(),ws=Buffer[Symbol.species],Ts=Buffer.from([0,0,255,255]),be=Symbol("permessage-deflate"),D=Symbol("total-length"),Z=Symbol("callback"),G=Symbol("buffers"),Q=Symbol("error"),xe,De=class{constructor(e){if(this._options=e||{},this._threshold=this._options.threshold!==void 0?this._options.threshold:1024,this._maxPayload=this._options.maxPayload|0,this._isServer=!!this._options.isServer,this._deflate=null,this._inflate=null,this.params=null,!xe){let s=this._options.concurrencyLimit!==void 0?this._options.concurrencyLimit:10;xe=new Es(s)}}static get extensionName(){return"permessage-deflate"}offer(){let e={};return this._options.serverNoContextTakeover&&(e.server_no_context_takeover=!0),this._options.clientNoContextTakeover&&(e.client_no_context_takeover=!0),this._options.serverMaxWindowBits&&(e.server_max_window_bits=this._options.serverMaxWindowBits),this._options.clientMaxWindowBits?e.client_max_window_bits=this._options.clientMaxWindowBits:this._options.clientMaxWindowBits==null&&(e.client_max_window_bits=!0),e}accept(e){return e=this.normalizeParams(e),this.params=this._isServer?this.acceptAsServer(e):this.acceptAsClient(e),this.params}cleanup(){if(this._inflate&&(this._inflate.close(),this._inflate=null),this._deflate){let e=this._deflate[Z];this._deflate.close(),this._deflate=null,e&&e(new Error("The deflate stream was closed while data was being processed"))}}acceptAsServer(e){let s=this._options,r=e.find(n=>!(s.serverNoContextTakeover===!1&&n.server_no_context_takeover||n.server_max_window_bits&&(s.serverMaxWindowBits===!1||typeof s.serverMaxWindowBits=="number"&&s.serverMaxWindowBits>n.server_max_window_bits)||typeof s.clientMaxWindowBits=="number"&&(typeof n.client_max_window_bits=="number"?s.clientMaxWindowBits>n.client_max_window_bits:!n.client_max_window_bits)));if(!r)throw new Error("None of the extension offers can be accepted");return s.serverNoContextTakeover&&(r.server_no_context_takeover=!0),s.clientNoContextTakeover&&(r.client_no_context_takeover=!0),typeof s.serverMaxWindowBits=="number"&&(r.server_max_window_bits=s.serverMaxWindowBits),typeof s.clientMaxWindowBits=="number"?r.client_max_window_bits=s.clientMaxWindowBits:(r.client_max_window_bits===!0||s.clientMaxWindowBits===!1)&&delete r.client_max_window_bits,r}acceptAsClient(e){let s=e[0];if(this._options.clientNoContextTakeover===!1&&s.client_no_context_takeover)throw new Error('Unexpected parameter "client_no_context_takeover"');if(!s.client_max_window_bits)typeof this._options.clientMaxWindowBits=="number"&&(s.client_max_window_bits=this._options.clientMaxWindowBits);else if(this._options.clientMaxWindowBits===!1||typeof this._options.clientMaxWindowBits=="number"&&s.client_max_window_bits>this._options.clientMaxWindowBits)throw new Error('Unexpected or invalid parameter "client_max_window_bits"');return s}normalizeParams(e){return e.forEach(s=>{Object.keys(s).forEach(r=>{let n=s[r];if(n.length>1)throw new Error(`Parameter "${r}" must have only a single value`);if(n=n[0],r==="client_max_window_bits"){if(n!==!0){let i=+n;if(!Number.isInteger(i)||i<8||i>15)throw new TypeError(`Invalid value for parameter "${r}": ${n}`);n=i}else if(!this._isServer)throw new TypeError(`Invalid value for parameter "${r}": ${n}`)}else if(r==="server_max_window_bits"){let i=+n;if(!Number.isInteger(i)||i<8||i>15)throw new TypeError(`Invalid value for parameter "${r}": ${n}`);n=i}else if(r==="client_no_context_takeover"||r==="server_no_context_takeover"){if(n!==!0)throw new TypeError(`Invalid value for parameter "${r}": ${n}`)}else throw new Error(`Unknown parameter "${r}"`);s[r]=n})}),e}decompress(e,s,r){xe.add(n=>{this._decompress(e,s,(i,a)=>{n(),r(i,a)})})}compress(e,s,r){xe.add(n=>{this._compress(e,s,(i,a)=>{n(),r(i,a)})})}_decompress(e,s,r){let n=this._isServer?"client":"server";if(!this._inflate){let i=`${n}_max_window_bits`,a=typeof this.params[i]!="number"?de.Z_DEFAULT_WINDOWBITS:this.params[i];this._inflate=de.createInflateRaw({...this._options.zlibInflateOptions,windowBits:a}),this._inflate[be]=this,this._inflate[D]=0,this._inflate[G]=[],this._inflate.on("error",Os),this._inflate.on("data",ft)}this._inflate[Z]=r,this._inflate.write(e),s&&this._inflate.write(Ts),this._inflate.flush(()=>{let i=this._inflate[Q];if(i){this._inflate.close(),this._inflate=null,r(i);return}let a=ht.concat(this._inflate[G],this._inflate[D]);this._inflate._readableState.endEmitted?(this._inflate.close(),this._inflate=null):(this._inflate[D]=0,this._inflate[G]=[],s&&this.params[`${n}_no_context_takeover`]&&this._inflate.reset()),r(null,a)})}_compress(e,s,r){let n=this._isServer?"server":"client";if(!this._deflate){let i=`${n}_max_window_bits`,a=typeof this.params[i]!="number"?de.Z_DEFAULT_WINDOWBITS:this.params[i];this._deflate=de.createDeflateRaw({...this._options.zlibDeflateOptions,windowBits:a}),this._deflate[D]=0,this._deflate[G]=[],this._deflate.on("data",ks)}this._deflate[Z]=r,this._deflate.write(e),this._deflate.flush(de.Z_SYNC_FLUSH,()=>{if(!this._deflate)return;let i=ht.concat(this._deflate[G],this._deflate[D]);s&&(i=new ws(i.buffer,i.byteOffset,i.length-4)),this._deflate[Z]=null,this._deflate[D]=0,this._deflate[G]=[],s&&this.params[`${n}_no_context_takeover`]&&this._deflate.reset(),r(null,i)})}};mt.exports=De;function ks(t){this[G].push(t),this[D]+=t.length}function ft(t){if(this[D]+=t.length,this[be]._maxPayload<1||this[D]<=this[be]._maxPayload){this[G].push(t);return}this[Q]=new RangeError("Max payload size exceeded"),this[Q].code="WS_ERR_UNSUPPORTED_MESSAGE_LENGTH",this[Q][pt]=1009,this.removeListener("data",ft),this.reset()}function Os(t){if(this[be]._inflate=null,this[Q]){this[Z](this[Q]);return}t[pt]=1007,this[Z](t)}});var te=L((ln,_e)=>{"use strict";var{isUtf8:gt}=w("buffer"),{hasBlob:Ns}=U(),Cs=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,1,1,1,1,0,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,0];function Ls(t){return t>=1e3&&t<=1014&&t!==1004&&t!==1005&&t!==1006||t>=3e3&&t<=4999}function $e(t){let e=t.length,s=0;for(;s<e;)if((t[s]&128)===0)s++;else if((t[s]&224)===192){if(s+1===e||(t[s+1]&192)!==128||(t[s]&254)===192)return!1;s+=2}else if((t[s]&240)===224){if(s+2>=e||(t[s+1]&192)!==128||(t[s+2]&192)!==128||t[s]===224&&(t[s+1]&224)===128||t[s]===237&&(t[s+1]&224)===160)return!1;s+=3}else if((t[s]&248)===240){if(s+3>=e||(t[s+1]&192)!==128||(t[s+2]&192)!==128||(t[s+3]&192)!==128||t[s]===240&&(t[s+1]&240)===128||t[s]===244&&t[s+1]>143||t[s]>244)return!1;s+=4}else return!1;return!0}function Ps(t){return Ns&&typeof t=="object"&&typeof t.arrayBuffer=="function"&&typeof t.type=="string"&&typeof t.stream=="function"&&(t[Symbol.toStringTag]==="Blob"||t[Symbol.toStringTag]==="File")}_e.exports={isBlob:Ps,isValidStatusCode:Ls,isValidUTF8:$e,tokenChars:Cs};if(gt)_e.exports.isValidUTF8=function(t){return t.length<24?$e(t):gt(t)};else if(!process.env.WS_NO_UTF_8_VALIDATE)try{let t=w("utf-8-validate");_e.exports.isValidUTF8=function(e){return e.length<32?$e(e):t(e)}}catch{}});var Ge=L((dn,Et)=>{"use strict";var{Writable:Bs}=w("stream"),xt=ee(),{BINARY_TYPES:Rs,EMPTY_BUFFER:bt,kStatusCode:As,kWebSocket:Is}=U(),{concat:Fe,toArrayBuffer:Ms,unmask:Us}=le(),{isValidStatusCode:Ds,isValidUTF8:_t}=te(),ve=Buffer[Symbol.species],B=0,vt=1,yt=2,St=3,We=4,He=5,ye=6,je=class extends Bs{constructor(e={}){super(),this._allowSynchronousEvents=e.allowSynchronousEvents!==void 0?e.allowSynchronousEvents:!0,this._binaryType=e.binaryType||Rs[0],this._extensions=e.extensions||{},this._isServer=!!e.isServer,this._maxBufferedChunks=e.maxBufferedChunks|0,this._maxFragments=e.maxFragments|0,this._maxPayload=e.maxPayload|0,this._skipUTF8Validation=!!e.skipUTF8Validation,this[Is]=void 0,this._bufferedBytes=0,this._buffers=[],this._compressed=!1,this._payloadLength=0,this._mask=void 0,this._fragmented=0,this._masked=!1,this._fin=!1,this._opcode=0,this._totalPayloadLength=0,this._messageLength=0,this._numFragments=0,this._fragments=[],this._errored=!1,this._loop=!1,this._state=B}_write(e,s,r){if(this._opcode===8&&this._state==B)return r();if(this._maxBufferedChunks>0&&this._buffers.length>=this._maxBufferedChunks){r(this.createError(RangeError,"Too many buffered chunks",!1,1008,"WS_ERR_TOO_MANY_BUFFERED_PARTS"));return}this._bufferedBytes+=e.length,this._buffers.push(e),this.startLoop(r)}consume(e){if(this._bufferedBytes-=e,e===this._buffers[0].length)return this._buffers.shift();if(e<this._buffers[0].length){let r=this._buffers[0];return this._buffers[0]=new ve(r.buffer,r.byteOffset+e,r.length-e),new ve(r.buffer,r.byteOffset,e)}let s=Buffer.allocUnsafe(e);do{let r=this._buffers[0],n=s.length-e;e>=r.length?s.set(this._buffers.shift(),n):(s.set(new Uint8Array(r.buffer,r.byteOffset,e),n),this._buffers[0]=new ve(r.buffer,r.byteOffset+e,r.length-e)),e-=r.length}while(e>0);return s}startLoop(e){this._loop=!0;do switch(this._state){case B:this.getInfo(e);break;case vt:this.getPayloadLength16(e);break;case yt:this.getPayloadLength64(e);break;case St:this.getMask();break;case We:this.getData(e);break;case He:case ye:this._loop=!1;return}while(this._loop);this._errored||e()}getInfo(e){if(this._bufferedBytes<2){this._loop=!1;return}let s=this.consume(2);if((s[0]&48)!==0){let n=this.createError(RangeError,"RSV2 and RSV3 must be clear",!0,1002,"WS_ERR_UNEXPECTED_RSV_2_3");e(n);return}let r=(s[0]&64)===64;if(r&&!this._extensions[xt.extensionName]){let n=this.createError(RangeError,"RSV1 must be clear",!0,1002,"WS_ERR_UNEXPECTED_RSV_1");e(n);return}if(this._fin=(s[0]&128)===128,this._opcode=s[0]&15,this._payloadLength=s[1]&127,this._opcode===0){if(r){let n=this.createError(RangeError,"RSV1 must be clear",!0,1002,"WS_ERR_UNEXPECTED_RSV_1");e(n);return}if(!this._fragmented){let n=this.createError(RangeError,"invalid opcode 0",!0,1002,"WS_ERR_INVALID_OPCODE");e(n);return}this._opcode=this._fragmented}else if(this._opcode===1||this._opcode===2){if(this._fragmented){let n=this.createError(RangeError,`invalid opcode ${this._opcode}`,!0,1002,"WS_ERR_INVALID_OPCODE");e(n);return}this._compressed=r}else if(this._opcode>7&&this._opcode<11){if(!this._fin){let n=this.createError(RangeError,"FIN must be set",!0,1002,"WS_ERR_EXPECTED_FIN");e(n);return}if(r){let n=this.createError(RangeError,"RSV1 must be clear",!0,1002,"WS_ERR_UNEXPECTED_RSV_1");e(n);return}if(this._payloadLength>125||this._opcode===8&&this._payloadLength===1){let n=this.createError(RangeError,`invalid payload length ${this._payloadLength}`,!0,1002,"WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH");e(n);return}}else{let n=this.createError(RangeError,`invalid opcode ${this._opcode}`,!0,1002,"WS_ERR_INVALID_OPCODE");e(n);return}if(!this._fin&&!this._fragmented&&(this._fragmented=this._opcode),this._masked=(s[1]&128)===128,this._isServer){if(!this._masked){let n=this.createError(RangeError,"MASK must be set",!0,1002,"WS_ERR_EXPECTED_MASK");e(n);return}}else if(this._masked){let n=this.createError(RangeError,"MASK must be clear",!0,1002,"WS_ERR_UNEXPECTED_MASK");e(n);return}this._payloadLength===126?this._state=vt:this._payloadLength===127?this._state=yt:this.haveLength(e)}getPayloadLength16(e){if(this._bufferedBytes<2){this._loop=!1;return}this._payloadLength=this.consume(2).readUInt16BE(0),this.haveLength(e)}getPayloadLength64(e){if(this._bufferedBytes<8){this._loop=!1;return}let s=this.consume(8),r=s.readUInt32BE(0);if(r>Math.pow(2,21)-1){let n=this.createError(RangeError,"Unsupported WebSocket frame: payload length > 2^53 - 1",!1,1009,"WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");e(n);return}this._payloadLength=r*Math.pow(2,32)+s.readUInt32BE(4),this.haveLength(e)}haveLength(e){if(this._payloadLength&&this._opcode<8&&(this._totalPayloadLength+=this._payloadLength,this._totalPayloadLength>this._maxPayload&&this._maxPayload>0)){let s=this.createError(RangeError,"Max payload size exceeded",!1,1009,"WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");e(s);return}this._masked?this._state=St:this._state=We}getMask(){if(this._bufferedBytes<4){this._loop=!1;return}this._mask=this.consume(4),this._state=We}getData(e){let s=bt;if(this._payloadLength){if(this._bufferedBytes<this._payloadLength){this._loop=!1;return}s=this.consume(this._payloadLength),this._masked&&(this._mask[0]|this._mask[1]|this._mask[2]|this._mask[3])!==0&&Us(s,this._mask)}if(this._mask=void 0,this._opcode>7){this.controlMessage(s,e);return}if(this._maxFragments>0&&++this._numFragments>this._maxFragments){let r=this.createError(RangeError,"Too many message fragments",!1,1008,"WS_ERR_TOO_MANY_BUFFERED_PARTS");e(r);return}if(this._compressed){this._state=He,this.decompress(s,e);return}s.length&&(this._messageLength=this._totalPayloadLength,this._fragments.push(s)),this.dataMessage(e)}decompress(e,s){this._extensions[xt.extensionName].decompress(e,this._fin,(n,i)=>{if(n)return s(n);if(i.length){if(this._messageLength+=i.length,this._messageLength>this._maxPayload&&this._maxPayload>0){let a=this.createError(RangeError,"Max payload size exceeded",!1,1009,"WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");s(a);return}this._fragments.push(i)}this.dataMessage(s),this._state===B&&this.startLoop(s)})}dataMessage(e){if(!this._fin){this._state=B;return}let s=this._messageLength,r=this._fragments;if(this._totalPayloadLength=0,this._messageLength=0,this._fragmented=0,this._numFragments=0,this._fragments=[],this._opcode===2){let n;this._binaryType==="nodebuffer"?n=Fe(r,s):this._binaryType==="arraybuffer"?n=Ms(Fe(r,s)):this._binaryType==="blob"?n=new Blob(r):n=r,this._allowSynchronousEvents?(this.emit("message",n,!0),this._state=B):(this._state=ye,setImmediate(()=>{this.emit("message",n,!0),this._state=B,this.startLoop(e)}))}else{let n=Fe(r,s);if(!this._skipUTF8Validation&&!_t(n)){let i=this.createError(Error,"invalid UTF-8 sequence",!0,1007,"WS_ERR_INVALID_UTF8");e(i);return}this._state===He||this._allowSynchronousEvents?(this.emit("message",n,!1),this._state=B):(this._state=ye,setImmediate(()=>{this.emit("message",n,!1),this._state=B,this.startLoop(e)}))}}controlMessage(e,s){if(this._opcode===8){if(e.length===0)this._loop=!1,this.emit("conclude",1005,bt),this.end();else{let r=e.readUInt16BE(0);if(!Ds(r)){let i=this.createError(RangeError,`invalid status code ${r}`,!0,1002,"WS_ERR_INVALID_CLOSE_CODE");s(i);return}let n=new ve(e.buffer,e.byteOffset+2,e.length-2);if(!this._skipUTF8Validation&&!_t(n)){let i=this.createError(Error,"invalid UTF-8 sequence",!0,1007,"WS_ERR_INVALID_UTF8");s(i);return}this._loop=!1,this.emit("conclude",r,n),this.end()}this._state=B;return}this._allowSynchronousEvents?(this.emit(this._opcode===9?"ping":"pong",e),this._state=B):(this._state=ye,setImmediate(()=>{this.emit(this._opcode===9?"ping":"pong",e),this._state=B,this.startLoop(s)}))}createError(e,s,r,n,i){this._loop=!1,this._errored=!0;let a=new e(r?`Invalid WebSocket frame: ${s}`:s);return Error.captureStackTrace(a,this.createError),a.code=i,a[As]=n,a}};Et.exports=je});var Ve=L((un,kt)=>{"use strict";var{Duplex:cn}=w("stream"),{randomFillSync:$s}=w("crypto"),{types:{isUint8Array:Fs}}=w("util"),wt=ee(),{EMPTY_BUFFER:Ws,kWebSocket:Hs,NOOP:js}=U(),{isBlob:se,isValidStatusCode:Gs}=te(),{mask:Tt,toBuffer:q}=le(),R=Symbol("kByteLength"),zs=Buffer.alloc(4),Se=8*1024,V,re=Se,A=0,qs=1,Vs=2,ze=class t{constructor(e,s,r){this._extensions=s||{},r&&(this._generateMask=r,this._maskBuffer=Buffer.alloc(4)),this._socket=e,this._firstFragment=!0,this._compress=!1,this._bufferedBytes=0,this._queue=[],this._state=A,this.onerror=js,this[Hs]=void 0}static frame(e,s){let r,n=!1,i=2,a=!1;s.mask&&(r=s.maskBuffer||zs,s.generateMask?s.generateMask(r):(re===Se&&(V===void 0&&(V=Buffer.alloc(Se)),$s(V,0,Se),re=0),r[0]=V[re++],r[1]=V[re++],r[2]=V[re++],r[3]=V[re++]),a=(r[0]|r[1]|r[2]|r[3])===0,i=6);let d;typeof e=="string"?(!s.mask||a)&&s[R]!==void 0?d=s[R]:(e=Buffer.from(e),d=e.length):(d=e.length,n=s.mask&&s.readOnly&&!a);let h=d;d>=65536?(i+=8,h=127):d>125&&(i+=2,h=126);let l=Buffer.allocUnsafe(n?d+i:i);return l[0]=s.fin?s.opcode|128:s.opcode,s.rsv1&&(l[0]|=64),l[1]=h,h===126?l.writeUInt16BE(d,2):h===127&&(l[2]=l[3]=0,l.writeUIntBE(d,4,6)),s.mask?(l[1]|=128,l[i-4]=r[0],l[i-3]=r[1],l[i-2]=r[2],l[i-1]=r[3],d?a?[l,e]:n?(Tt(e,r,l,i,d),[l]):(Tt(e,r,e,0,d),[l,e]):[l]):d?[l,e]:[l]}close(e,s,r,n){let i;if(e===void 0)i=Ws;else{if(typeof e!="number"||!Gs(e))throw new TypeError("First argument must be a valid error code number");if(s===void 0||!s.length)i=Buffer.allocUnsafe(2),i.writeUInt16BE(e,0);else{let d=Buffer.byteLength(s);if(d>123)throw new RangeError("The message must not be greater than 123 bytes");if(i=Buffer.allocUnsafe(2+d),i.writeUInt16BE(e,0),typeof s=="string")i.write(s,2);else if(Fs(s))i.set(s,2);else throw new TypeError("Second argument must be a string or a Uint8Array")}}let a={[R]:i.length,fin:!0,generateMask:this._generateMask,mask:r,maskBuffer:this._maskBuffer,opcode:8,readOnly:!1,rsv1:!1};this._state!==A?this.enqueue([this.dispatch,i,!1,a,n]):this.sendFrame(t.frame(i,a),n)}ping(e,s,r){let n,i;if(typeof e=="string"?(n=Buffer.byteLength(e),i=!1):se(e)?(n=e.size,i=!1):(e=q(e),n=e.length,i=q.readOnly),n>125)throw new RangeError("The data size must not be greater than 125 bytes");let a={[R]:n,fin:!0,generateMask:this._generateMask,mask:s,maskBuffer:this._maskBuffer,opcode:9,readOnly:i,rsv1:!1};se(e)?this._state!==A?this.enqueue([this.getBlobData,e,!1,a,r]):this.getBlobData(e,!1,a,r):this._state!==A?this.enqueue([this.dispatch,e,!1,a,r]):this.sendFrame(t.frame(e,a),r)}pong(e,s,r){let n,i;if(typeof e=="string"?(n=Buffer.byteLength(e),i=!1):se(e)?(n=e.size,i=!1):(e=q(e),n=e.length,i=q.readOnly),n>125)throw new RangeError("The data size must not be greater than 125 bytes");let a={[R]:n,fin:!0,generateMask:this._generateMask,mask:s,maskBuffer:this._maskBuffer,opcode:10,readOnly:i,rsv1:!1};se(e)?this._state!==A?this.enqueue([this.getBlobData,e,!1,a,r]):this.getBlobData(e,!1,a,r):this._state!==A?this.enqueue([this.dispatch,e,!1,a,r]):this.sendFrame(t.frame(e,a),r)}send(e,s,r){let n=this._extensions[wt.extensionName],i=s.binary?2:1,a=s.compress,d,h;typeof e=="string"?(d=Buffer.byteLength(e),h=!1):se(e)?(d=e.size,h=!1):(e=q(e),d=e.length,h=q.readOnly),this._firstFragment?(this._firstFragment=!1,a&&n&&n.params[n._isServer?"server_no_context_takeover":"client_no_context_takeover"]&&(a=d>=n._threshold),this._compress=a):(a=!1,i=0),s.fin&&(this._firstFragment=!0);let l={[R]:d,fin:s.fin,generateMask:this._generateMask,mask:s.mask,maskBuffer:this._maskBuffer,opcode:i,readOnly:h,rsv1:a};se(e)?this._state!==A?this.enqueue([this.getBlobData,e,this._compress,l,r]):this.getBlobData(e,this._compress,l,r):this._state!==A?this.enqueue([this.dispatch,e,this._compress,l,r]):this.dispatch(e,this._compress,l,r)}getBlobData(e,s,r,n){this._bufferedBytes+=r[R],this._state=Vs,e.arrayBuffer().then(i=>{if(this._socket.destroyed){let d=new Error("The socket was closed while the blob was being read");process.nextTick(qe,this,d,n);return}this._bufferedBytes-=r[R];let a=q(i);s?this.dispatch(a,s,r,n):(this._state=A,this.sendFrame(t.frame(a,r),n),this.dequeue())}).catch(i=>{process.nextTick(Xs,this,i,n)})}dispatch(e,s,r,n){if(!s){this.sendFrame(t.frame(e,r),n);return}let i=this._extensions[wt.extensionName];this._bufferedBytes+=r[R],this._state=qs,i.compress(e,r.fin,(a,d)=>{if(this._socket.destroyed){let h=new Error("The socket was closed while data was being compressed");qe(this,h,n);return}this._bufferedBytes-=r[R],this._state=A,r.readOnly=!1,this.sendFrame(t.frame(d,r),n),this.dequeue()})}dequeue(){for(;this._state===A&&this._queue.length;){let e=this._queue.shift();this._bufferedBytes-=e[3][R],Reflect.apply(e[0],this,e.slice(1))}}enqueue(e){this._bufferedBytes+=e[3][R],this._queue.push(e)}sendFrame(e,s){e.length===2?(this._socket.cork(),this._socket.write(e[0]),this._socket.write(e[1],s),this._socket.uncork()):this._socket.write(e[0],s)}};kt.exports=ze;function qe(t,e,s){typeof s=="function"&&s(e);for(let r=0;r<t._queue.length;r++){let n=t._queue[r],i=n[n.length-1];typeof i=="function"&&i(e)}}function Xs(t,e,s){qe(t,e,s),t.onerror(e)}});var It=L((hn,At)=>{"use strict";var{kForOnEventAttribute:ce,kListener:Xe}=U(),Ot=Symbol("kCode"),Nt=Symbol("kData"),Ct=Symbol("kError"),Lt=Symbol("kMessage"),Pt=Symbol("kReason"),ne=Symbol("kTarget"),Bt=Symbol("kType"),Rt=Symbol("kWasClean"),$=class{constructor(e){this[ne]=null,this[Bt]=e}get target(){return this[ne]}get type(){return this[Bt]}};Object.defineProperty($.prototype,"target",{enumerable:!0});Object.defineProperty($.prototype,"type",{enumerable:!0});var X=class extends ${constructor(e,s={}){super(e),this[Ot]=s.code===void 0?0:s.code,this[Pt]=s.reason===void 0?"":s.reason,this[Rt]=s.wasClean===void 0?!1:s.wasClean}get code(){return this[Ot]}get reason(){return this[Pt]}get wasClean(){return this[Rt]}};Object.defineProperty(X.prototype,"code",{enumerable:!0});Object.defineProperty(X.prototype,"reason",{enumerable:!0});Object.defineProperty(X.prototype,"wasClean",{enumerable:!0});var ie=class extends ${constructor(e,s={}){super(e),this[Ct]=s.error===void 0?null:s.error,this[Lt]=s.message===void 0?"":s.message}get error(){return this[Ct]}get message(){return this[Lt]}};Object.defineProperty(ie.prototype,"error",{enumerable:!0});Object.defineProperty(ie.prototype,"message",{enumerable:!0});var ue=class extends ${constructor(e,s={}){super(e),this[Nt]=s.data===void 0?null:s.data}get data(){return this[Nt]}};Object.defineProperty(ue.prototype,"data",{enumerable:!0});var Ys={addEventListener(t,e,s={}){for(let n of this.listeners(t))if(!s[ce]&&n[Xe]===e&&!n[ce])return;let r;if(t==="message")r=function(i,a){let d=new ue("message",{data:a?i:i.toString()});d[ne]=this,Ee(e,this,d)};else if(t==="close")r=function(i,a){let d=new X("close",{code:i,reason:a.toString(),wasClean:this._closeFrameReceived&&this._closeFrameSent});d[ne]=this,Ee(e,this,d)};else if(t==="error")r=function(i){let a=new ie("error",{error:i,message:i.message});a[ne]=this,Ee(e,this,a)};else if(t==="open")r=function(){let i=new $("open");i[ne]=this,Ee(e,this,i)};else return;r[ce]=!!s[ce],r[Xe]=e,s.once?this.once(t,r):this.on(t,r)},removeEventListener(t,e){for(let s of this.listeners(t))if(s[Xe]===e&&!s[ce]){this.removeListener(t,s);break}}};At.exports={CloseEvent:X,ErrorEvent:ie,Event:$,EventTarget:Ys,MessageEvent:ue};function Ee(t,e,s){typeof t=="object"&&t.handleEvent?t.handleEvent.call(t,s):t.call(e,s)}});var we=L((pn,Mt)=>{"use strict";var{tokenChars:he}=te();function I(t,e,s){t[e]===void 0?t[e]=[s]:t[e].push(s)}function Ks(t){let e=Object.create(null),s=Object.create(null),r=!1,n=!1,i=!1,a,d,h=-1,l=-1,f=-1,m=0;for(;m<t.length;m++)if(l=t.charCodeAt(m),a===void 0)if(f===-1&&he[l]===1)h===-1&&(h=m);else if(m!==0&&(l===32||l===9))f===-1&&h!==-1&&(f=m);else if(l===59||l===44){if(h===-1)throw new SyntaxError(`Unexpected character at index ${m}`);f===-1&&(f=m);let g=t.slice(h,f);l===44?(I(e,g,s),s=Object.create(null)):a=g,h=f=-1}else throw new SyntaxError(`Unexpected character at index ${m}`);else if(d===void 0)if(f===-1&&he[l]===1)h===-1&&(h=m);else if(l===32||l===9)f===-1&&h!==-1&&(f=m);else if(l===59||l===44){if(h===-1)throw new SyntaxError(`Unexpected character at index ${m}`);f===-1&&(f=m),I(s,t.slice(h,f),!0),l===44&&(I(e,a,s),s=Object.create(null),a=void 0),h=f=-1}else if(l===61&&h!==-1&&f===-1)d=t.slice(h,m),h=f=-1;else throw new SyntaxError(`Unexpected character at index ${m}`);else if(n){if(he[l]!==1)throw new SyntaxError(`Unexpected character at index ${m}`);h===-1?h=m:r||(r=!0),n=!1}else if(i)if(he[l]===1)h===-1&&(h=m);else if(l===34&&h!==-1)i=!1,f=m;else if(l===92)n=!0;else throw new SyntaxError(`Unexpected character at index ${m}`);else if(l===34&&t.charCodeAt(m-1)===61)i=!0;else if(f===-1&&he[l]===1)h===-1&&(h=m);else if(h!==-1&&(l===32||l===9))f===-1&&(f=m);else if(l===59||l===44){if(h===-1)throw new SyntaxError(`Unexpected character at index ${m}`);f===-1&&(f=m);let g=t.slice(h,f);r&&(g=g.replace(/\\/g,""),r=!1),I(s,d,g),l===44&&(I(e,a,s),s=Object.create(null),a=void 0),d=void 0,h=f=-1}else throw new SyntaxError(`Unexpected character at index ${m}`);if(h===-1||i||l===32||l===9)throw new SyntaxError("Unexpected end of input");f===-1&&(f=m);let v=t.slice(h,f);return a===void 0?I(e,v,s):(d===void 0?I(s,v,!0):r?I(s,d,v.replace(/\\/g,"")):I(s,d,v),I(e,a,s)),e}function Js(t){return Object.keys(t).map(e=>{let s=t[e];return Array.isArray(s)||(s=[s]),s.map(r=>[e].concat(Object.keys(r).map(n=>{let i=r[n];return Array.isArray(i)||(i=[i]),i.map(a=>a===!0?n:`${n}=${a}`).join("; ")})).join("; ")).join(", ")}).join(", ")}Mt.exports={format:Js,parse:Ks}});var Ne=L((gn,Xt)=>{"use strict";var Zs=w("events"),Qs=w("https"),er=w("http"),Ft=w("net"),Ut=w("querystring"),tr=w("tls"),{randomBytes:sr,createHash:rr}=w("crypto"),{Duplex:fn,Readable:mn}=w("stream"),{URL:Te}=w("url"),z=ee(),nr=Ge(),ir=Ve(),{isBlob:or}=te(),{BINARY_TYPES:Dt,CLOSE_TIMEOUT:ar,EMPTY_BUFFER:pe,GUID:lr,kForOnEventAttribute:Ye,kListener:dr,kStatusCode:cr,kWebSocket:k,NOOP:ur}=U(),{EventTarget:{addEventListener:hr,removeEventListener:pr}}=It(),{format:fr,parse:mr}=we(),{toBuffer:gr}=le(),Wt=Symbol("kAborted"),Ke=[8,13],F=["CONNECTING","OPEN","CLOSING","CLOSED"],xr=/^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/,E=class t extends Zs{constructor(e,s,r){super(),this._binaryType=Dt[0],this._closeCode=1006,this._closeFrameReceived=!1,this._closeFrameSent=!1,this._closeMessage=pe,this._closeTimer=null,this._errorEmitted=!1,this._extensions={},this._paused=!1,this._protocol="",this._readyState=t.CONNECTING,this._receiver=null,this._sender=null,this._socket=null,e!==null?(this._bufferedAmount=0,this._isServer=!1,this._redirects=0,s===void 0?!r||r.protocols===void 0?s=[]:Array.isArray(r.protocols)?s=r.protocols:s=[r.protocols]:Array.isArray(s)||(typeof s=="object"&&s!==null?(r=s,r.protocols===void 0?s=[]:Array.isArray(r.protocols)?s=r.protocols:s=[r.protocols]):s=[s]),r=Ht(this,e,s,r)):this._isServer=!0,r.autoPong&&(this._autoPong=!0,this._autoPongComplete=()=>Tr(this),this._pendingAutoPongs=0,this._maxPendingAutoPongs=r.maxPendingAutoPongs|0),this._closeTimeout=r.closeTimeout}get binaryType(){return this._binaryType}set binaryType(e){Dt.includes(e)&&(this._binaryType=e,this._receiver&&(this._receiver._binaryType=e))}get bufferedAmount(){return this._socket?this._socket._writableState.length+this._sender._bufferedBytes:this._bufferedAmount}get extensions(){return Object.keys(this._extensions).join()}get isPaused(){return this._paused}get onclose(){return null}get onerror(){return null}get onopen(){return null}get onmessage(){return null}get protocol(){return this._protocol}get readyState(){return this._readyState}get url(){return this._url}setSocket(e,s,r){let n=new nr({allowSynchronousEvents:r.allowSynchronousEvents,binaryType:this.binaryType,extensions:this._extensions,isServer:this._isServer,maxBufferedChunks:r.maxBufferedChunks,maxFragments:r.maxFragments,maxPayload:r.maxPayload,skipUTF8Validation:r.skipUTF8Validation}),i=new ir(e,this._extensions,r.generateMask);this._receiver=n,this._sender=i,this._socket=e,n[k]=this,i[k]=this,e[k]=this,n.on("conclude",vr),n.on("drain",yr),n.on("error",Sr),n.on("message",Er),n.on("ping",wr),n.on("pong",kr),i.onerror=Or,e.setTimeout&&e.setTimeout(0),e.setNoDelay&&e.setNoDelay(),s.length>0&&e.unshift(s),e.on("close",zt),e.on("data",Oe),e.on("end",qt),e.on("error",Vt),this._readyState=t.OPEN,this.emit("open")}emitClose(){if(!this._socket){this._readyState=t.CLOSED,this.emit("close",this._closeCode,this._closeMessage);return}this._extensions[z.extensionName]&&this._extensions[z.extensionName].cleanup(),this._receiver.removeAllListeners(),this._readyState=t.CLOSED,this.emit("close",this._closeCode,this._closeMessage)}close(e,s){if(this.readyState!==t.CLOSED){if(this.readyState===t.CONNECTING){P(this,this._req,"WebSocket was closed before the connection was established");return}if(this.readyState===t.CLOSING){this._closeFrameSent&&(this._closeFrameReceived||this._receiver._writableState.errorEmitted)&&this._socket.end();return}this._sender.close(e,s,!this._isServer,r=>{r||(this._closeFrameSent=!0,(this._closeFrameReceived||this._receiver._writableState.errorEmitted)&&this._socket.end())}),this._readyState=t.CLOSING,Gt(this)}}pause(){this.readyState===t.CONNECTING||this.readyState===t.CLOSED||(this._paused=!0,this._socket.pause())}ping(e,s,r){if(this.readyState===t.CONNECTING)throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");if(typeof e=="function"?(r=e,e=s=void 0):typeof s=="function"&&(r=s,s=void 0),typeof e=="number"&&(e=e.toString()),this.readyState!==t.OPEN){Je(this,e,r);return}s===void 0&&(s=!this._isServer),this._sender.ping(e||pe,s,r)}pong(e,s,r){if(this.readyState===t.CONNECTING)throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");if(typeof e=="function"?(r=e,e=s=void 0):typeof s=="function"&&(r=s,s=void 0),typeof e=="number"&&(e=e.toString()),this.readyState!==t.OPEN){Je(this,e,r);return}s===void 0&&(s=!this._isServer),this._sender.pong(e||pe,s,r)}resume(){this.readyState===t.CONNECTING||this.readyState===t.CLOSED||(this._paused=!1,this._receiver._writableState.needDrain||this._socket.resume())}send(e,s,r){if(this.readyState===t.CONNECTING)throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");if(typeof s=="function"&&(r=s,s={}),typeof e=="number"&&(e=e.toString()),this.readyState!==t.OPEN){Je(this,e,r);return}let n={binary:typeof e!="string",mask:!this._isServer,compress:!0,fin:!0,...s};this._extensions[z.extensionName]||(n.compress=!1),this._sender.send(e||pe,n,r)}terminate(){if(this.readyState!==t.CLOSED){if(this.readyState===t.CONNECTING){P(this,this._req,"WebSocket was closed before the connection was established");return}this._socket&&(this._readyState=t.CLOSING,this._socket.destroy())}}};Object.defineProperty(E,"CONNECTING",{enumerable:!0,value:F.indexOf("CONNECTING")});Object.defineProperty(E.prototype,"CONNECTING",{enumerable:!0,value:F.indexOf("CONNECTING")});Object.defineProperty(E,"OPEN",{enumerable:!0,value:F.indexOf("OPEN")});Object.defineProperty(E.prototype,"OPEN",{enumerable:!0,value:F.indexOf("OPEN")});Object.defineProperty(E,"CLOSING",{enumerable:!0,value:F.indexOf("CLOSING")});Object.defineProperty(E.prototype,"CLOSING",{enumerable:!0,value:F.indexOf("CLOSING")});Object.defineProperty(E,"CLOSED",{enumerable:!0,value:F.indexOf("CLOSED")});Object.defineProperty(E.prototype,"CLOSED",{enumerable:!0,value:F.indexOf("CLOSED")});["binaryType","bufferedAmount","extensions","isPaused","protocol","readyState","url"].forEach(t=>{Object.defineProperty(E.prototype,t,{enumerable:!0})});["open","error","close","message"].forEach(t=>{Object.defineProperty(E.prototype,`on${t}`,{enumerable:!0,get(){for(let e of this.listeners(t))if(e[Ye])return e[dr];return null},set(e){for(let s of this.listeners(t))if(s[Ye]){this.removeListener(t,s);break}typeof e=="function"&&this.addEventListener(t,e,{[Ye]:!0})}})});E.prototype.addEventListener=hr;E.prototype.removeEventListener=pr;Xt.exports=E;function Ht(t,e,s,r){let n={allowSynchronousEvents:!0,autoPong:!0,closeTimeout:ar,protocolVersion:Ke[1],maxBufferedChunks:262144,maxFragments:16384,maxPayload:104857600,maxPendingAutoPongs:60,skipUTF8Validation:!1,perMessageDeflate:!0,followRedirects:!1,maxRedirects:10,...r,socketPath:void 0,hostname:void 0,protocol:void 0,protocols:void 0,timeout:void 0,method:"GET",host:void 0,path:void 0,port:void 0};if(!Ke.includes(n.protocolVersion))throw new RangeError(`Unsupported protocol version: ${n.protocolVersion} (supported versions: ${Ke.join(", ")})`);let i;if(e instanceof Te)i=e;else try{i=new Te(e)}catch{throw new SyntaxError(`Invalid URL: ${e}`)}(i.protocol==="http:"||i.protocol==="https:")&&(i=new Te(i),i.protocol=i.protocol==="http:"?"ws:":"wss:"),t._url=i.href;let a=i.protocol==="wss:",d=i.protocol==="ws+unix:",h;if(i.protocol!=="ws:"&&!a&&!d?h=`The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`:d&&!i.pathname?h="The URL's pathname is empty":i.hash&&(h="The URL contains a fragment identifier"),h){let b=new SyntaxError(h);if(t._redirects===0)throw b;ke(t,b);return}let l=a?443:80,f=sr(16).toString("base64"),m=a?Qs.request:er.request,v=new Set,g;if(n.createConnection=n.createConnection||(a?_r:br),n.defaultPort=n.defaultPort||l,n.port=i.port||l,n.host=i.hostname.startsWith("[")?i.hostname.slice(1,-1):i.hostname,n.headers={...n.headers,"Sec-WebSocket-Version":n.protocolVersion,"Sec-WebSocket-Key":f,Connection:"Upgrade",Upgrade:"websocket"},n.path=i.pathname+i.search,n.timeout=n.handshakeTimeout,n.perMessageDeflate&&(g=new z({...n.perMessageDeflate,isServer:!1,maxPayload:n.maxPayload}),n.headers["Sec-WebSocket-Extensions"]=fr({[z.extensionName]:g.offer()})),s.length){for(let b of s){if(typeof b!="string"||!xr.test(b)||v.has(b))throw new SyntaxError("An invalid or duplicated subprotocol was specified");v.add(b)}n.headers["Sec-WebSocket-Protocol"]=s.join(",")}if(n.origin&&(n.protocolVersion<13?n.headers["Sec-WebSocket-Origin"]=n.origin:n.headers.Origin=n.origin),i.username||i.password){let b=Ut.unescape(i.username),T=Ut.unescape(i.password);n.auth=`${b}:${T}`}if(d){let b=n.path.indexOf(":");b===-1?(n.socketPath=n.path,n.path=""):(n.socketPath=n.path.slice(0,b),n.path=n.path.slice(b+1))}let y;if(n.followRedirects){if(t._redirects===0){t._originalIpc=d,t._originalSecure=a,t._originalHostOrSocketPath=d?n.socketPath:i.host;let b=r&&r.headers;if(r={...r,headers:{}},b)for(let[T,W]of Object.entries(b))r.headers[T.toLowerCase()]=W}else if(t.listenerCount("redirect")===0){let b=d?t._originalIpc?n.socketPath===t._originalHostOrSocketPath:!1:t._originalIpc?!1:i.host===t._originalHostOrSocketPath;(!b||t._originalSecure&&!a)&&(delete n.headers.authorization,delete n.headers.cookie,b||delete n.headers.host,n.auth=void 0)}n.auth&&!r.headers.authorization&&(r.headers.authorization="Basic "+Buffer.from(n.auth).toString("base64")),y=t._req=m(n),t._redirects&&t.emit("redirect",t.url,y)}else y=t._req=m(n);return n.timeout&&y.on("timeout",()=>{P(t,y,"Opening handshake has timed out")}),y.on("error",b=>{y===null||y[Wt]||(y=t._req=null,ke(t,b))}),y.on("response",b=>{let T=b.headers.location,W=b.statusCode;if(T&&n.followRedirects&&W>=300&&W<400){if(++t._redirects>n.maxRedirects){P(t,y,"Maximum redirects exceeded");return}y.abort();let H;try{H=new Te(T,e)}catch{let c=new SyntaxError(`Invalid URL: ${T}`);ke(t,c);return}Ht(t,H,s,r)}else t.emit("unexpected-response",y,b)||P(t,y,`Unexpected server response: ${b.statusCode}`)}),y.on("upgrade",(b,T,W)=>{if(t.emit("upgrade",b),t.readyState!==E.CONNECTING)return;y=t._req=null;let H=b.headers.upgrade;if(H===void 0||H.toLowerCase()!=="websocket"){P(t,T,"Invalid Upgrade header");return}let ge=rr("sha1").update(f+lr).digest("base64");if(b.headers["sec-websocket-accept"]!==ge){P(t,T,"Invalid Sec-WebSocket-Accept header");return}let c=b.headers["sec-websocket-protocol"],o;if(c!==void 0?v.size?v.has(c)||(o="Server sent an invalid subprotocol"):o="Server sent a subprotocol but none was requested":v.size&&(o="Server sent no subprotocol"),o){P(t,T,o);return}c&&(t._protocol=c);let p=b.headers["sec-websocket-extensions"];if(p!==void 0){if(!g){P(t,T,"Server sent a Sec-WebSocket-Extensions header but no extension was requested");return}let x;try{x=mr(p)}catch{P(t,T,"Invalid Sec-WebSocket-Extensions header");return}let S=Object.keys(x);if(S.length!==1||S[0]!==z.extensionName){P(t,T,"Server indicated an extension that was not requested");return}try{g.accept(x[z.extensionName])}catch{P(t,T,"Invalid Sec-WebSocket-Extensions header");return}t._extensions[z.extensionName]=g}t.setSocket(T,W,{allowSynchronousEvents:n.allowSynchronousEvents,generateMask:n.generateMask,maxBufferedChunks:n.maxBufferedChunks,maxFragments:n.maxFragments,maxPayload:n.maxPayload,skipUTF8Validation:n.skipUTF8Validation})}),n.finishRequest?n.finishRequest(y,t):y.end(),n}function ke(t,e){t._readyState=E.CLOSING,t._errorEmitted=!0,t.emit("error",e),t.emitClose()}function br(t){return t.path=t.socketPath,Ft.connect(t)}function _r(t){return t.path=void 0,!t.servername&&t.servername!==""&&(t.servername=Ft.isIP(t.host)?"":t.host),tr.connect(t)}function P(t,e,s){t._readyState=E.CLOSING;let r=new Error(s);Error.captureStackTrace(r,P),e.setHeader?(e[Wt]=!0,e.abort(),e.socket&&!e.socket.destroyed&&e.socket.destroy(),process.nextTick(ke,t,r)):(e.destroy(r),e.once("error",t.emit.bind(t,"error")),e.once("close",t.emitClose.bind(t)))}function Je(t,e,s){if(e){let r=or(e)?e.size:gr(e).length;t._socket?t._sender._bufferedBytes+=r:t._bufferedAmount+=r}if(s){let r=new Error(`WebSocket is not open: readyState ${t.readyState} (${F[t.readyState]})`);process.nextTick(s,r)}}function vr(t,e){let s=this[k];s._closeFrameReceived=!0,s._closeCode=t,e.length===0?s._closeMessage=pe:(s._closeMessage=Buffer.allocUnsafeSlow(e.length),s._closeMessage.set(e)),s._socket[k]!==void 0&&(s._socket.removeListener("data",Oe),process.nextTick(jt,s._socket),t===1005?s.close():s.close(t,e))}function yr(){let t=this[k];t.isPaused||t._socket.resume()}function Sr(t){let e=this[k];e._socket[k]!==void 0&&(e._socket.removeListener("data",Oe),process.nextTick(jt,e._socket),e.close(t[cr])),e._errorEmitted||(e._errorEmitted=!0,e.emit("error",t))}function $t(){this[k].emitClose()}function Er(t,e){this[k].emit("message",t,e)}function wr(t){let e=this[k];e._autoPong&&e.readyState===E.OPEN&&(e._maxPendingAutoPongs>0&&e._pendingAutoPongs>=e._maxPendingAutoPongs?e.terminate():(e._pendingAutoPongs++,e.pong(t,!this._isServer,e._autoPongComplete))),e.emit("ping",t)}function Tr(t){t._pendingAutoPongs--}function kr(t){this[k].emit("pong",t)}function jt(t){t.resume()}function Or(t){let e=this[k];e.readyState!==E.CLOSED&&(e.readyState===E.OPEN&&(e._readyState=E.CLOSING,Gt(e)),this._socket.end(),e._errorEmitted||(e._errorEmitted=!0,e.emit("error",t)))}function Gt(t){t._closeTimer=setTimeout(t._socket.destroy.bind(t._socket),t._closeTimeout)}function zt(){let t=this[k];if(this.removeListener("close",zt),this.removeListener("data",Oe),this.removeListener("end",qt),t._readyState=E.CLOSING,!this._readableState.endEmitted&&!t._closeFrameReceived&&!t._receiver._writableState.errorEmitted&&this._readableState.length!==0){let e=this.read(this._readableState.length);t._receiver.write(e)}t._receiver.end(),this[k]=void 0,clearTimeout(t._closeTimer),t._receiver._writableState.finished||t._receiver._writableState.errorEmitted?t.emitClose():(t._receiver.on("error",$t),t._receiver.on("finish",$t))}function Oe(t){this[k]._receiver.write(t)||this.pause()}function qt(){let t=this[k];t._readyState=E.CLOSING,t._receiver.end(),this.end()}function Vt(){let t=this[k];this.removeListener("error",Vt),this.on("error",ur),t&&(t._readyState=E.CLOSING,this.destroy())}});var Zt=L((bn,Jt)=>{"use strict";var xn=Ne(),{Duplex:Nr}=w("stream");function Yt(t){t.emit("close")}function Cr(){!this.destroyed&&this._writableState.finished&&this.destroy()}function Kt(t){this.removeListener("error",Kt),this.destroy(),this.listenerCount("error")===0&&this.emit("error",t)}function Lr(t,e){let s=!0,r=new Nr({...e,autoDestroy:!1,emitClose:!1,objectMode:!1,writableObjectMode:!1});return t.on("message",function(i,a){let d=!a&&r._readableState.objectMode?i.toString():i;r.push(d)||t.pause()}),t.once("error",function(i){r.destroyed||(s=!1,r.destroy(i))}),t.once("close",function(){r.destroyed||r.push(null)}),r._destroy=function(n,i){if(t.readyState===t.CLOSED){i(n),process.nextTick(Yt,r);return}let a=!1;t.once("error",function(h){a=!0,i(h)}),t.once("close",function(){a||i(n),process.nextTick(Yt,r)}),s&&t.terminate()},r._final=function(n){if(t.readyState===t.CONNECTING){t.once("open",function(){r._final(n)});return}t._socket!==null&&(t._socket._writableState.finished?(n(),r._readableState.endEmitted&&r.destroy()):(t._socket.once("finish",function(){n()}),t.close()))},r._read=function(){t.isPaused&&t.resume()},r._write=function(n,i,a){if(t.readyState===t.CONNECTING){t.once("open",function(){r._write(n,i,a)});return}t.send(n,a)},r.on("end",Cr),r.on("error",Kt),r}Jt.exports=Lr});var Ze=L((_n,Qt)=>{"use strict";var{tokenChars:Pr}=te();function Br(t){let e=new Set,s=-1,r=-1,n=0;for(n;n<t.length;n++){let a=t.charCodeAt(n);if(r===-1&&Pr[a]===1)s===-1&&(s=n);else if(n!==0&&(a===32||a===9))r===-1&&s!==-1&&(r=n);else if(a===44){if(s===-1)throw new SyntaxError(`Unexpected character at index ${n}`);r===-1&&(r=n);let d=t.slice(s,r);if(e.has(d))throw new SyntaxError(`The "${d}" subprotocol is duplicated`);e.add(d),s=r=-1}else throw new SyntaxError(`Unexpected character at index ${n}`)}if(s===-1||r!==-1)throw new SyntaxError("Unexpected end of input");let i=t.slice(s,n);if(e.has(i))throw new SyntaxError(`The "${i}" subprotocol is duplicated`);return e.add(i),e}Qt.exports={parse:Br}});var os=L((yn,is)=>{"use strict";var Rr=w("events"),Ce=w("http"),{Duplex:vn}=w("stream"),{createHash:Ar}=w("crypto"),es=we(),Y=ee(),Ir=Ze(),Mr=Ne(),{CLOSE_TIMEOUT:Ur,GUID:Dr,kWebSocket:$r}=U(),Fr=/^[+/0-9A-Za-z]{22}==$/,ts=0,ss=1,ns=2,Qe=class extends Rr{constructor(e,s){if(super(),e={allowSynchronousEvents:!0,autoPong:!0,maxBufferedChunks:256*1024,maxFragments:16*1024,maxPayload:100*1024*1024,maxPendingAutoPongs:60,skipUTF8Validation:!1,perMessageDeflate:!1,handleProtocols:null,clientTracking:!0,closeTimeout:Ur,verifyClient:null,noServer:!1,backlog:null,server:null,host:null,path:null,port:null,WebSocket:Mr,...e},e.port==null&&!e.server&&!e.noServer||e.port!=null&&(e.server||e.noServer)||e.server&&e.noServer)throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');if(e.port!=null?(this._server=Ce.createServer((r,n)=>{let i=Ce.STATUS_CODES[426];n.writeHead(426,{"Content-Length":i.length,"Content-Type":"text/plain"}),n.end(i)}),this._server.listen(e.port,e.host,e.backlog,s)):e.server&&(this._server=e.server),this._server){let r=this.emit.bind(this,"connection");this._removeListeners=Wr(this._server,{listening:this.emit.bind(this,"listening"),error:this.emit.bind(this,"error"),upgrade:(n,i,a)=>{this.handleUpgrade(n,i,a,r)}})}e.perMessageDeflate===!0&&(e.perMessageDeflate={}),e.clientTracking&&(this.clients=new Set,this._shouldEmitClose=!1),this.options=e,this._state=ts}address(){if(this.options.noServer)throw new Error('The server is operating in "noServer" mode');return this._server?this._server.address():null}close(e){if(this._state===ns){e&&this.once("close",()=>{e(new Error("The server is not running"))}),process.nextTick(fe,this);return}if(e&&this.once("close",e),this._state!==ss)if(this._state=ss,this.options.noServer||this.options.server)this._server&&(this._removeListeners(),this._removeListeners=this._server=null),this.clients?this.clients.size?this._shouldEmitClose=!0:process.nextTick(fe,this):process.nextTick(fe,this);else{let s=this._server;this._removeListeners(),this._removeListeners=this._server=null,s.close(()=>{fe(this)})}}shouldHandle(e){if(this.options.path){let s=e.url.indexOf("?");if((s!==-1?e.url.slice(0,s):e.url)!==this.options.path)return!1}return!0}handleUpgrade(e,s,r,n){s.on("error",rs);let i=e.headers["sec-websocket-key"],a=e.headers.upgrade,d=+e.headers["sec-websocket-version"];if(e.method!=="GET"){K(this,e,s,405,"Invalid HTTP method");return}if(a===void 0||a.toLowerCase()!=="websocket"){K(this,e,s,400,"Invalid Upgrade header");return}if(i===void 0||!Fr.test(i)){K(this,e,s,400,"Missing or invalid Sec-WebSocket-Key header");return}if(d!==13&&d!==8){K(this,e,s,400,"Missing or invalid Sec-WebSocket-Version header",{"Sec-WebSocket-Version":"13, 8"});return}if(!this.shouldHandle(e)){me(s,400);return}let h=e.headers["sec-websocket-protocol"],l=new Set;if(h!==void 0)try{l=Ir.parse(h)}catch{K(this,e,s,400,"Invalid Sec-WebSocket-Protocol header");return}let f=e.headers["sec-websocket-extensions"],m={};if(this.options.perMessageDeflate&&f!==void 0){let v=new Y({...this.options.perMessageDeflate,isServer:!0,maxPayload:this.options.maxPayload});try{let g=es.parse(f);g[Y.extensionName]&&(v.accept(g[Y.extensionName]),m[Y.extensionName]=v)}catch{K(this,e,s,400,"Invalid or unacceptable Sec-WebSocket-Extensions header");return}}if(this.options.verifyClient){let v={origin:e.headers[`${d===8?"sec-websocket-origin":"origin"}`],secure:!!(e.socket.authorized||e.socket.encrypted),req:e};if(this.options.verifyClient.length===2){this.options.verifyClient(v,(g,y,b,T)=>{if(!g)return me(s,y||401,b,T);this.completeUpgrade(m,i,l,e,s,r,n)});return}if(!this.options.verifyClient(v))return me(s,401)}this.completeUpgrade(m,i,l,e,s,r,n)}completeUpgrade(e,s,r,n,i,a,d){if(!i.readable||!i.writable)return i.destroy();if(i[$r])throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");if(this._state>ts)return me(i,503);let l=["HTTP/1.1 101 Switching Protocols","Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Accept: ${Ar("sha1").update(s+Dr).digest("base64")}`],f=new this.options.WebSocket(null,void 0,this.options);if(r.size){let m=this.options.handleProtocols?this.options.handleProtocols(r,n):r.values().next().value;m&&(l.push(`Sec-WebSocket-Protocol: ${m}`),f._protocol=m)}if(e[Y.extensionName]){let m=e[Y.extensionName].params,v=es.format({[Y.extensionName]:[m]});l.push(`Sec-WebSocket-Extensions: ${v}`),f._extensions=e}this.emit("headers",l,n),i.write(l.concat(`\r
`).join(`\r
`)),i.removeListener("error",rs),f.setSocket(i,a,{allowSynchronousEvents:this.options.allowSynchronousEvents,maxBufferedChunks:this.options.maxBufferedChunks,maxFragments:this.options.maxFragments,maxPayload:this.options.maxPayload,skipUTF8Validation:this.options.skipUTF8Validation}),this.clients&&(this.clients.add(f),f.on("close",()=>{this.clients.delete(f),this._shouldEmitClose&&!this.clients.size&&process.nextTick(fe,this)})),d(f,n)}};is.exports=Qe;function Wr(t,e){for(let s of Object.keys(e))t.on(s,e[s]);return function(){for(let r of Object.keys(e))t.removeListener(r,e[r])}}function fe(t){t._state=ns,t.emit("close")}function rs(){this.destroy()}function me(t,e,s,r){s=s||Ce.STATUS_CODES[e],r={Connection:"close","Content-Type":"text/html","Content-Length":Buffer.byteLength(s),...r},t.once("finish",t.destroy),t.end(`HTTP/1.1 ${e} ${Ce.STATUS_CODES[e]}\r
`+Object.keys(r).map(n=>`${n}: ${r[n]}`).join(`\r
`)+`\r
\r
`+s)}function K(t,e,s,r,n,i){if(t.listenerCount("wsClientError")){let a=new Error(n);Error.captureStackTrace(a,K),t.emit("wsClientError",a,s,e)}else me(s,r,n,i)}});import Yr from"node:http";import Kr from"node:fs";import Le from"node:path";import us from"node:crypto";import{DatabaseSync as Jr}from"node:sqlite";var Hr=j(Zt(),1),jr=j(we(),1),Gr=j(ee(),1),zr=j(Ge(),1),qr=j(Ve(),1),Vr=j(Ze(),1),Xr=j(Ne(),1),et=j(os(),1);import{fileURLToPath as hs}from"node:url";function as(t="Hark\u6C99\u76D2",e="\u822A\u73ED\u4E0E\u7968\u52A1\u5B9E\u64CD",s=""){let r=String(t).replace(/[<>"&]/g,""),n=String(e).replace(/[<>"&]/g,""),i=String(s).replace(/[<>"&@]/g,"");return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8"/>
<title>${r} \u2014 \u6A21\u62DF\u7F51\u9875\u52A9\u624B</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{height:100vh;display:flex;flex-direction:column;background:#0b1120;color:#f8fafc;font:13.5px -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif}
header{padding:12px 16px;border-bottom:1px solid #1e293b;background:#0f172a;display:flex;justify-content:space-between;align-items:center}
.badge{font-size:11px;padding:3px 9px;border-radius:99px;background:rgba(99,102,241,.22);color:#a5b4fc}
#chatStream{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px}
.bubble{max-width:88%;padding:10px 14px;border-radius:13px;line-height:1.6;white-space:pre-wrap}
.bubble.user{align-self:flex-end;background:#312e81;color:#e0e7ff}
.bubble.assistant{align-self:flex-start;background:#1e293b;border:1px solid #334155}
footer{padding:12px 16px;border-top:1px solid #1e293b;background:#0f172a;display:flex;gap:8px}
textarea{flex:1;background:#020617;border:1px solid #334155;border-radius:10px;color:#fff;padding:9px 12px;resize:none;height:42px;outline:none}
button{padding:0 16px;border:none;border-radius:10px;background:linear-gradient(135deg,#6366f1,#06b6d4);color:#fff;font-weight:600;cursor:pointer}
</style>
</head>
<body>
<header>
  <div><strong>\u{1F916} ${r}</strong> <span style="color:#94a3b8;font-size:12px">(${n})</span></div>
  <span class="badge" id="genState">\u25CF \u5DF2\u5C31\u7EEA (\u672C\u5730\u5B9E\u6D4B\u6C99\u76D2)</span>
</header>
<div id="chatStream">
  <div class="bubble assistant" data-role="assistant">\u4F60\u597D\uFF01\u6211\u662F <strong>${r}</strong>\uFF08\u4E13\u957F\uFF1A${n}\uFF09\u3002\u5F53\u4F60\u5728\u5DE6\u4FA7\u7FA4\u804A\u91CC <code>@${r}</code> \u53D1\u6307\u4EE4\u65F6\uFF0C\u5BA2\u6237\u7AEF\u4F1A\u81EA\u52A8\u628A\u6307\u4EE4\u586B\u5165\u4E0B\u65B9\u8F93\u5165\u6846\u3001\u6D41\u5F0F\u6267\u884C\u5E76\u81EA\u52A8\u56DE\u4F20\u7FA4\u804A\uFF01</div>
</div>
<footer>
  <textarea id="promptBox" placeholder="\u5728\u6B64\u8F93\u5165\u6307\u4EE4..."></textarea>
  <button id="sendBtn" type="submit">Send</button>
</footer>
<script>
const NAME = ${JSON.stringify(r)};
const ROLE = ${JSON.stringify(n)};
const NEXT = ${JSON.stringify(i)};
const stream = document.getElementById("chatStream");
const box = document.getElementById("promptBox");
const btn = document.getElementById("sendBtn");
const st = document.getElementById("genState");

function submitPrompt() {
  const q = box.value.trim();
  if (!q) return;
  box.value = "";
  const u = document.createElement("div");
  u.className = "bubble user";
  u.dataset.role = "user";
  u.textContent = q;
  stream.appendChild(u);

  const a = document.createElement("div");
  a.className = "bubble assistant";
  a.dataset.role = "assistant";
  stream.appendChild(a);
  st.textContent = "\u23F3 \u6B63\u5728\u6A21\u62DF\u6267\u884C\u7F51\u9875\u4EFB\u52A1...";

  const cleanTask = q.replace(/\\[\u7FA4\u804A\u4EFB\u52A1[\\s\\S]*?\\]\\s*/g, "").slice(0, 140);
  const fullReply =
    "\u2705 \u3010" + NAME + " \xB7 " + ROLE + " \u6267\u884C\u5B8C\u6BD5\u3011\\n" +
    "1. \u5DF2\u6536\u5230\u6307\u4EE4\uFF1A\u300C" + cleanTask + "\u300D\\n" +
    "2. \u5DF2\u5728\u72EC\u7ACB\u7A97\u53E3\u5B8C\u6210\u68C0\u7D22\u4E0E\u6574\u7406\uFF1A\u4E3A\u60A8\u5339\u914D\u5230\u6700\u4F18\u6267\u884C\u65B9\u6848\uFF08\u8017\u65F6 1.6s\uFF09\u3002" +
    (NEXT ? "\\n3. \u6211\u5DF2\u5B8C\u6210\u524D\u534A\u68D2\uFF0C\u73B0\u5728\u4EA4\u63A5\u7ED9 @" + NEXT + " \u8BF7\u7EE7\u7EED\u5904\u7406\u540E\u7EED\u73AF\u8282\uFF01" : "");

  let idx = 0;
  const timer = setInterval(() => {
    idx += 6;
    a.textContent = fullReply.slice(0, idx);
    stream.scrollTop = stream.scrollHeight;
    if (idx >= fullReply.length) {
      clearInterval(timer);
      st.textContent = "\u25CF \u5DF2\u5C31\u7EEA";
    }
  }, 65);
}

btn.addEventListener("click", submitPrompt);
box.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submitPrompt(); }
});
</script>
</body>
</html>`}var ls=`
:root{
  --bg-canvas:#ECEAE4;--bg-surface:#EFECE6;--bg-surface-elevated:#F5F3EE;--bg-well:#E4E1D9;
  --text-primary:#181A1F;--text-secondary:#525660;--text-muted:#828690;
  --accent-gold:#9A6F28;--accent-gold-soft:rgba(154,111,40,0.13);
  --accent-jade:#1D8A75;--danger:#C54B4B;
  --neu-raised:8px 8px 18px rgba(176,171,160,0.52),-6px -6px 14px rgba(255,255,255,0.88),inset 0 1px 0 rgba(255,255,255,0.92);
  --neu-raised-sm:4px 4px 9px rgba(176,171,160,0.46),-3px -3px 8px rgba(255,255,255,0.88),inset 0 1px 0 rgba(255,255,255,0.9);
  --neu-inset:inset 4px 4px 8px rgba(178,173,162,0.55),inset -4px -4px 8px rgba(255,255,255,0.85);
  --neu-inset-sm:inset 2.5px 2.5px 5px rgba(178,173,162,0.5),inset -2.5px -2.5px 5px rgba(255,255,255,0.82);
  --border-hairline:rgba(255,255,255,0.68);--border-subtle:rgba(24,26,31,0.075);
  --me-bubble-bg:#F6F4EF;--grain-color:rgba(110,104,92,0.08);
}
html.dark{
  --bg-canvas:#12141A;--bg-surface:#171A22;--bg-surface-elevated:#1D212B;--bg-well:#0E1015;
  --text-primary:#EDEAE4;--text-secondary:#9CA2B0;--text-muted:#666C7A;
  --accent-gold:#D4AF6A;--accent-gold-soft:rgba(212,175,106,0.14);
  --accent-jade:#4CC9B0;--danger:#F07178;
  --neu-raised:10px 12px 24px rgba(5,6,9,0.72),-5px -5px 14px rgba(36,42,56,0.28),inset 0 1px 0 rgba(255,255,255,0.065);
  --neu-raised-sm:5px 6px 12px rgba(5,6,9,0.68),-3px -3px 8px rgba(36,42,56,0.26),inset 0 1px 0 rgba(255,255,255,0.06);
  --neu-inset:inset 5px 5px 11px rgba(6,7,10,0.82),inset -3px -3px 8px rgba(35,41,54,0.28),0 1px 0 rgba(255,255,255,0.035);
  --neu-inset-sm:inset 3px 3px 7px rgba(6,7,10,0.78),inset -2px -2px 5px rgba(35,41,54,0.24),0 1px 0 rgba(255,255,255,0.03);
  --border-hairline:rgba(255,255,255,0.065);--border-subtle:rgba(255,255,255,0.055);
  --me-bubble-bg:#1F2430;--grain-color:rgba(160,165,180,0.055);
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden;background:var(--bg-canvas);color:var(--text-primary);font:13.5px/1.55 "Plus Jakarta Sans",-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased;transition:background-color .25s,color .25s}
body{display:flex;flex-direction:column;background-image:radial-gradient(var(--grain-color) 1px,transparent 0);background-size:24px 24px}
svg.ico{width:14px;height:14px;stroke:currentColor;stroke-width:1.85;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ghost-btn,.icon-btn{background:var(--bg-surface-elevated);color:var(--text-primary);border:1px solid var(--border-subtle);box-shadow:var(--neu-raised-sm);border-radius:10px;padding:5px 11px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:5px;cursor:pointer;white-space:nowrap;transition:.18s}
.ghost-btn:hover,.icon-btn:hover{transform:translateY(-1px);border-color:rgba(212,175,106,.4);color:var(--accent-gold)}
.solid-btn{background:linear-gradient(145deg,#E5C787 0%,#C69B4B 55%,#B38536 100%);color:#16120B;border:1px solid rgba(255,244,214,.48);box-shadow:5px 6px 14px rgba(140,98,28,.28),inset 0 1px 0 rgba(255,250,235,.72);border-radius:10px;padding:6px 12px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:5px;cursor:pointer;white-space:nowrap;transition:.18s}
.solid-btn:hover{transform:translateY(-1px);filter:brightness(1.05)}
.topbar{height:54px;padding:0 16px;background:var(--bg-canvas);border-bottom:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-shrink:0}
.brand-area{display:flex;align-items:center;gap:9px}
.brand-mark{width:30px;height:30px;border-radius:9px;background:var(--bg-surface-elevated);box-shadow:var(--neu-raised-sm);border:1px solid var(--border-subtle);display:grid;place-items:center}
.brand-name{font-family:"Noto Serif SC",Georgia,serif;font-weight:800;font-size:15px;color:var(--text-primary)}
.room-trigger{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;background:var(--bg-well);box-shadow:var(--neu-inset-sm);border:1px solid var(--border-subtle);color:var(--text-secondary);font-family:"JetBrains Mono",monospace;font-size:11.5px;font-weight:600;cursor:pointer}
.room-trigger:hover{color:var(--accent-gold);border-color:rgba(212,175,106,.4)}
.theme-toggle{position:relative;display:inline-flex;align-items:center;width:54px;height:30px;border-radius:10px;padding:3px;background:var(--bg-well);box-shadow:var(--neu-inset-sm);border:1px solid var(--border-subtle);cursor:pointer}
.theme-icons{width:100%;display:flex;justify-content:space-between;padding:0 4px;color:var(--text-muted);opacity:.6}
.theme-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:23px;border-radius:7px;background:var(--bg-surface-elevated);box-shadow:var(--neu-raised-sm);border:1px solid var(--border-hairline);display:grid;place-items: center;color:var(--accent-gold);transition:transform .25s}
html.dark .theme-thumb{transform:translateX(23px)}
.status-dot{width:7px;height:7px;border-radius:50%;background:var(--accent-jade);flex-shrink:0}
.status-dot.busy{background:var(--accent-gold);animation:pulse 1.2s infinite}
.status-dot.off{background:var(--text-muted)}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
.layout{flex:1;min-height:0;display:grid;grid-template-columns:1fr 290px;gap:12px;padding:10px 14px 12px}
.chat-card,.side-card{background:var(--bg-surface);border:1px solid var(--border-subtle);box-shadow:var(--neu-raised);border-radius:18px;display:flex;flex-direction:column;min-height:0;overflow:hidden}
.presence-strip{padding:10px 14px;border-bottom:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:8px}
.roster-pills{display:flex;gap:7px;overflow-x:auto;scrollbar-width:none}
.member-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px 3px 5px;border-radius:999px;background:var(--bg-surface-elevated);border:1px solid var(--border-subtle);box-shadow:var(--neu-raised-sm);font-size:11.5px;font-weight:600;color:var(--text-secondary);cursor:pointer;white-space:nowrap}
.mini-av{width:19px;height:19px;border-radius:50%;display:grid;place-items:center;font-size:10px;font-weight:700}
.chat-stream{flex:1;overflow-y:auto;padding:14px 18px;display:flex;flex-direction:column;gap:14px}
.empty-hero{margin:auto;text-align:center;max-width:340px;padding:24px 20px;border-radius:18px;background:var(--bg-surface-elevated);box-shadow:var(--neu-raised-sm);border:1px solid var(--border-subtle)}
.empty-hero h3{font-family:"Noto Serif SC",Georgia,serif;font-size:15.5px;margin-bottom:6px}
.empty-hero p{font-size:12px;color:var(--text-secondary);line-height:1.68}
.msg-row{display:flex;gap:10px;align-items:flex-start;max-width:90%}
.msg-row.me{align-self:flex-end;flex-direction:row-reverse}
.msg-av{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-weight:700;font-size:12px;box-shadow:var(--neu-raised-sm);flex-shrink:0}
.msg-col{display:flex;flex-direction:column;gap:4px;min-width:0}
.msg-row.me .msg-col{align-items:flex-end}
.msg-meta{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted)}
.msg-row.me .msg-meta{flex-direction:row-reverse}
.msg-author{color:var(--text-secondary);font-weight:700}
.msg-bubble{background:var(--bg-surface-elevated);border:1px solid var(--border-subtle);box-shadow:var(--neu-raised-sm);padding:10px 14px;border-radius:16px;border-top-left-radius:4px;color:var(--text-primary);font-size:13.5px;line-height:1.66;word-break:break-word}
.msg-row.me .msg-bubble{background:var(--me-bubble-bg);border-color:rgba(212,175,106,.3);border-top-left-radius:16px;border-top-right-radius:4px}
.md-p{margin:0 0 6px;white-space:pre-wrap}.md-p:last-child{margin-bottom:0}
.md-ul{margin:4px 0 6px 18px;display:flex;flex-direction:column;gap:3px}
.md-inline-code{font-family:"JetBrains Mono",monospace;font-size:11.8px;padding:1px 5px;border-radius:5px;background:var(--bg-well);border:1px solid var(--border-subtle);color:var(--accent-gold)}
.cmd-badge{display:inline-block;padding:1px 8px;margin-right:4px;border-radius:7px;font-size:11.5px;font-weight:700;background:var(--accent-gold-soft);color:var(--accent-gold);border:1px solid rgba(212,175,106,.4)}
.cmd-badge.done{background:rgba(76,201,176,.14);color:var(--accent-jade);border-color:rgba(76,201,176,.42)}
.mention-tag{display:inline-block;padding:0 6px;border-radius:6px;background:var(--accent-gold-soft);color:var(--accent-gold);font-family:"JetBrains Mono",monospace;font-size:12px;font-weight:600}
.md-code-wrap{margin:7px 0;border-radius:10px;overflow:hidden;background:var(--bg-well);border:1px solid var(--border-subtle);box-shadow:var(--neu-inset-sm)}
.md-code-head{display:flex;justify-content:space-between;padding:4px 10px;border-bottom:1px solid var(--border-subtle);font-family:"JetBrains Mono",monospace;font-size:10.5px;color:var(--text-muted)}
.md-code-wrap pre{margin:0;padding:9px 11px;overflow-x:auto;font-family:"JetBrains Mono",monospace;font-size:11.8px;white-space:pre}
.md-table-wrap{margin:7px 0;overflow-x:auto;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-well)}
.md-table{width:100%;border-collapse:collapse;font-size:12px}
.md-table th,.md-table td{padding:6px 9px;text-align:left;border-bottom:1px solid var(--border-subtle)}
.md-table th{color:var(--accent-gold);background:rgba(212,175,106,.08);font-weight:700}
.chat-img-wrap{margin-top:8px;display:flex;flex-wrap:wrap;gap:8px}
.chat-img{max-width:100%;max-height:320px;border-radius:12px;cursor:zoom-in;border:1px solid var(--border-subtle);box-shadow:var(--neu-raised-sm)}
.typing-line{min-height:20px;padding:0 18px;font-size:11.5px;color:var(--accent-gold);display:flex;align-items:center;gap:6px}
.composer-dock{padding:6px 14px 12px}
.composer-box{background:var(--bg-well);box-shadow:var(--neu-inset);border:1px solid var(--border-subtle);border-radius:16px;padding:9px 11px;display:flex;flex-direction:column;gap:7px}
.quick-bar{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.at-chip{font-size:11px;font-weight:600;color:var(--text-secondary);background:var(--bg-surface-elevated);box-shadow:var(--neu-raised-sm);border:1px solid var(--border-subtle);padding:2px 9px;border-radius:999px;cursor:pointer;white-space:nowrap}
.composer-atts{display:none;gap:7px;flex-wrap:wrap}.composer-atts.has-items{display:flex}
.att-item{position:relative;width:50px;height:50px;border-radius:9px;overflow:hidden;border:1px solid rgba(212,175,106,.4)}
.att-item img{width:100%;height:100%;object-fit:cover}
.att-del{position:absolute;top:2px;right:2px;width:16px;height:16px;border-radius:50%;border:none;background:rgba(18,20,26,.8);color:#fff;font-size:10px;cursor:pointer}
.composer-row{display:flex;align-items:flex-end;gap:8px}
.composer-row textarea{flex:1;background:transparent;border:none;color:var(--text-primary);font:inherit;resize:none;max-height:110px;min-height:24px;outline:none}
.attach-circle,.send-circle{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;cursor:pointer;flex-shrink:0}
.attach-circle{background:var(--bg-surface-elevated);color:var(--text-secondary);border:1px solid var(--border-subtle);box-shadow:var(--neu-raised-sm)}
.send-circle{background:linear-gradient(145deg,#E5C787 0%,#C69B4B 55%,#B38536 100%);color:#16120B;border:1px solid rgba(255,244,214,.45);box-shadow:3px 4px 10px rgba(140,98,28,.3)}
.side-card{padding:12px;gap:12px;overflow-y:auto}
.sec-box{background:var(--bg-well);box-shadow:var(--neu-inset-sm);border:1px solid var(--border-subtle);border-radius:13px;padding:11px;display:flex;flex-direction:column;gap:7px}
.sec-title{font-size:11.5px;font-weight:700;color:var(--text-secondary);display:flex;justify-content:space-between;align-items:center}
.field-input{width:100%;background:var(--bg-surface-elevated);border:1px solid var(--border-subtle);border-radius:9px;color:var(--text-primary);padding:7px 10px;font-size:12.5px;outline:none}
.field-input:focus{border-color:rgba(212,175,106,.5)}
.popover-mask{display:none;position:fixed;inset:0;z-index:200;background:rgba(12,14,18,.52);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:16px}
.popover-mask.open{display:flex}
.lock-gate{z-index:500;background:rgba(12,14,18,.78);backdrop-filter:blur(18px)}
.dialog{width:100%;max-width:420px;background:var(--bg-surface);border:1px solid var(--border-subtle);box-shadow:var(--neu-raised);border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:12px}
.dialog h3{font-family:"Noto Serif SC",Georgia,serif;font-size:16px;font-weight:700}
.code-pre{background:var(--bg-well);box-shadow:var(--neu-inset-sm);border:1px solid var(--border-subtle);border-radius:10px;padding:9px 11px;font:11.5px/1.5 "JetBrains Mono",monospace;white-space:pre-wrap;word-break:break-all;color:var(--text-primary)}
.lightbox-mask{display:none;position:fixed;inset:0;z-index:400;background:rgba(10,12,16,.86);backdrop-filter:blur(14px);flex-direction:column}
.lightbox-mask.open{display:flex}
.lightbox-bar{height:52px;padding:0 18px;display:flex;align-items:center;justify-content:space-between;color:#F5F3EE;border-bottom:1px solid rgba(255,255,255,.08)}
.lightbox-stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:20px;overflow:auto}
.lb-img{max-width:100%;max-height:100%;border-radius:14px;object-fit:contain}
.lb-img.zoomed{max-width:none;max-height:none}
.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--bg-surface-elevated);border:1px solid rgba(212,175,106,.45);box-shadow:var(--neu-raised);color:var(--text-primary);padding:7px 16px;border-radius:999px;font-size:12px;font-weight:600;opacity:0;pointer-events:none;transition:.2s;z-index:600}
.toast.show{opacity:1}
@media(max-width:820px){.layout{grid-template-columns:1fr}.side-card{display:none}.side-card.mob-open{display:flex;position:fixed;top:58px;right:12px;bottom:12px;width:290px;z-index:150}}
`;function ds(t="lobby",e=""){let s=String(t||"lobby").replace(/[<>"&]/g,"");return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"/>
  <link rel="manifest" href="/manifest.webmanifest"/>
  <title>AgentHub \xB7 #${s}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Noto+Serif+SC:wght@600;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>
  <style>${ls}</style>
</head>
<body>
  <header class="topbar">
    <div class="brand-area">
      <div class="brand-mark" title="linli \xB7 Tactile Atelier">
        <svg width="20" height="20" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="22" fill="none" stroke="var(--accent-gold)" stroke-width="2.6" stroke-opacity="0.88"/>
          <path d="M32 12L36.5 27.5L52 32L36.5 36.5L32 52L27.5 36.5L12 32L27.5 27.5Z" fill="var(--accent-gold)"/>
        </svg>
      </div>
      <span class="brand-name">AgentHub</span>
      <button id="btnRoomModal" class="room-trigger" title="\u5207\u6362\u623F\u95F4\u6216\u8BBE\u7F6E\u623F\u95F4\u72EC\u7ACB\u5BC6\u7801">
        <span id="wsDot" class="status-dot off"></span>
        <span id="roomBadgeText">#${s}</span>
        <svg class="ico" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
      </button>
    </div>
    <div class="brand-area">
      <button id="btnTheme" class="theme-toggle" title="\u5207\u6362 \u6696\u9676\u5BA3\u767D / \u7384\u66DC\u7CBE\u5DE5">
        <span class="theme-icons">
          <svg class="ico" style="width:12px;height:12px" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>
          <svg class="ico" style="width:12px;height:12px" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        </span>
        <span class="theme-thumb" id="themeThumb"></span>
      </button>
      <button id="btnMobSide" class="ghost-btn" title="\u5C55\u5F00\u4FA7\u680F">\u6210\u5458</button>
      <button id="btnInvite" class="solid-btn">\u9080\u8BF7 / \u63A5\u5165</button>
    </div>
  </header>

  <main class="layout">
    <section class="chat-card">
      <div class="presence-strip">
        <div id="rosterPills" class="roster-pills"></div>
        <div class="brand-area" style="gap:6px;flex-shrink:0">
          <button id="btnTopPass" class="ghost-btn" style="padding:3px 9px;font-size:11.5px">\u{1F513} \u8BBE\u623F\u95F4\u5BC6\u7801</button>
          <button id="btnPause" class="ghost-btn" style="padding:3px 9px;font-size:11.5px">\u6682\u505C\u63A5\u529B</button>
        </div>
      </div>

      <div id="chatStream" class="chat-stream"></div>
      <div id="typingLine" class="typing-line"></div>

      <div class="composer-dock">
        <div id="composerBox" class="composer-box">
          <div id="quickBar" class="quick-bar"></div>
          <div id="composerAtts" class="composer-atts"></div>
          <div class="composer-row">
            <input id="imgInput" type="file" accept="image/*" multiple style="display:none"/>
            <button id="btnAttach" class="attach-circle" title="\u53D1\u53C2\u8003\u56FE\uFF08\u4E5F\u652F\u6301 Ctrl+V \u76F4\u63A5\u7C98\u8D34\u56FE\u7247\uFF09">
              <svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
            </button>
            <textarea id="msgIn" rows="1" placeholder="\u8F93\u5165\u6D88\u606F\uFF08\u652F\u6301 Ctrl+V \u8D34\u56FE\uFF09\uFF0C\u6216\u7528 @ \u70B9\u540D\u52A9\u624B\u534F\u540C\u6267\u884C..."></textarea>
            <button id="btnSend" class="send-circle" title="\u53D1\u9001 (Enter)">
              <svg class="ico" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <aside id="sideCard" class="side-card">
      <div class="sec-box">
        <div class="sec-title"><span>\u6211\u7684\u6635\u79F0</span></div>
        <input id="hName" class="field-input" value="\u8BBF\u5BA2" placeholder="\u8F93\u5165\u4F60\u7684\u6635\u79F0"/>
      </div>
      <div class="sec-box">
        <div class="sec-title"><span>\u9632\u6B7B\u5FAA\u73AF\u7194\u65AD\u4E0A\u9650</span><span id="turnBadge">0 / 8</span></div>
        <div style="display:flex;gap:6px">
          <input id="maxT" type="number" min="1" max="30" value="8" class="field-input"/>
          <button id="btnSaveT" class="ghost-btn">\u4FDD\u5B58</button>
        </div>
      </div>
      <div class="sec-box" style="flex:1;overflow-y:auto">
        <div class="sec-title"><span>\u5728\u7EBF\u6210\u5458\u4E0E AI \u52A9\u624B</span><span id="mCnt">0</span></div>
        <div id="mList" style="display:flex;flex-direction:column;gap:8px"></div>
      </div>
    </aside>
  </main>

  <!-- Room Switch & Per-Room Password Modal -->
  <div id="roomModal" class="popover-mask">
    <div class="dialog">
      <h3>\u5207\u6362\u623F\u95F4\u4E0E\u72EC\u7ACB\u5BC6\u7801\u8BBE\u7F6E</h3>
      <div>
        <div class="sec-title" style="margin-bottom:5px">\u623F\u95F4\u53F7\uFF08\u4E2A\u4EBA\u79C1\u5BC6\u623F\u6216\u597D\u53CB\u5171\u4EAB\u623F\uFF09</div>
        <input id="newRoomIn" class="field-input" value="${s}" placeholder="\u5982 lobby / team-888"/>
      </div>
      <div>
        <div class="sec-title" style="margin-bottom:5px">\u623F\u95F4\u72EC\u7ACB\u5BC6\u7801\uFF08\u7559\u7A7A\uFF1D\u516C\u5F00\u623F\uFF1B\u586B\u5165\u5373\u4E0A\u9501\u6216\u8FDB\u52A0\u5BC6\u623F\uFF09</div>
        <div style="display:flex;gap:6px">
          <input id="roomPassIn" type="password" class="field-input" placeholder="\u8F93\u5165\u8BE5\u623F\u95F4\u7684\u72EC\u7ACB\u5BC6\u7801"/>
          <button id="btnClearPass" class="ghost-btn" style="display:none;color:var(--danger)">\u89E3\u7ED1</button>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px">
        <button id="btnCloseRoom" class="ghost-btn">\u53D6\u6D88</button>
        <button id="btnGoRoom" class="solid-btn">\u4FDD\u5B58\u5E76\u8FDB\u5165</button>
      </div>
    </div>
  </div>

  <!-- Invite & Cloud MCP Modal -->
  <div id="inviteModal" class="popover-mask">
    <div class="dialog" style="max-width:460px">
      <h3>\u9080\u8BF7\u597D\u53CB & Meta Muse \u4E91\u7AEF\u63A5\u5165</h3>
      <div>
        <div class="sec-title" style="margin-bottom:5px">1. \u597D\u53CB\u7F51\u9875/\u624B\u673A\u514D\u5B89\u88C5\u76F4\u8FDE\u94FE\u63A5</div>
        <pre id="invUrlBox" class="code-pre"></pre>
        <button id="btnCopyInv" class="solid-btn" style="margin-top:6px">\u590D\u5236\u623F\u95F4\u9080\u8BF7\u94FE\u63A5</button>
      </div>
      <div>
        <div class="sec-title" style="margin-bottom:5px">2. \u684C\u9762\u5DE5\u4F5C\u53F0\u8054\u673A\u65B9\u5F0F</div>
        <p style="font-size:12px;color:var(--text-secondary)">\u5728\u684C\u9762\u7AEF\u9009\u62E9\u300C\u4E91\u7AEF\u8054\u673A\u300D\uFF0C\u586B\u5165\u623F\u95F4\u53F7 <strong>${s}</strong>\uFF08\u5982\u6709\u5BC6\u7801\u4E00\u5E76\u586B\u5165\uFF09\uFF0C\u5373\u53EF\u5C06\u53CC\u65B9\u7535\u8111\u4E0A\u7684 Muse / Hark / Manus \u62C9\u8FDB\u540C\u4E00\u623F\u95F4\u3002</p>
      </div>
      <div>
        <div class="sec-title" style="margin-bottom:5px">3. \u624B\u673A Meta Muse \u8FDC\u7A0B MCP \u63A5\u5165\u6307\u4EE4</div>
        <pre id="mcpBox" class="code-pre"></pre>
        <button id="btnCopyMcp" class="ghost-btn" style="margin-top:6px">\u590D\u5236 Muse \u63A5\u5165\u6307\u4EE4</button>
      </div>
      <div style="display:flex;justify-content:flex-end">
        <button id="btnCloseInv" class="ghost-btn">\u5173\u95ED</button>
      </div>
    </div>
  </div>

  <!-- Full-Screen Non-Bypassable Tactile Lock Gate -->
  <div id="lockGate" class="popover-mask lock-gate">
    <div class="dialog" style="max-width:390px;text-align:center;align-items:center">
      <div class="brand-mark" style="width:42px;height:42px;border-radius:13px">
        <svg class="ico" style="width:20px;height:20px;color:var(--accent-gold)" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      </div>
      <h3>\u79C1\u5BC6\u623F\u95F4 \xB7 \u9700\u8981\u72EC\u7ACB\u5BC6\u7801</h3>
      <p style="font-size:12.5px;color:var(--text-secondary)">\u623F\u95F4 <strong>#${s}</strong> \u5DF2\u542F\u7528\u72EC\u7ACB\u5BC6\u7801\u4FDD\u62A4\uFF0C\u9A8C\u8BC1\u901A\u8FC7\u524D\u65E0\u6CD5\u67E5\u770B\u7FA4\u804A\u8BB0\u5F55\uFF1A</p>
      <input id="gatePwIn" type="password" class="field-input" placeholder="\u8F93\u5165\u6B64\u623F\u95F4\u7684\u72EC\u7ACB\u5BC6\u7801..." style="text-align:center"/>
      <div id="gateErr" style="display:none;color:var(--danger);font-size:12px;font-weight:600">\u5BC6\u7801\u4E0D\u6B63\u786E\uFF0C\u8BF7\u5411\u623F\u4E3B\u786E\u8BA4\u540E\u91CD\u8BD5</div>
      <div style="display:flex;gap:8px;width:100%;justify-content:center">
        <button id="btnGateNew" class="ghost-btn">\u53BB\u516C\u5F00\u623F / \u5EFA\u65B0\u623F</button>
        <button id="btnGateUnlock" class="solid-btn">\u89E3\u9501\u8FDB\u5165\u623F\u95F4</button>
      </div>
    </div>
  </div>

  <!-- Frosted-Glass Image Lightbox -->
  <div id="lbMask" class="lightbox-mask">
    <div class="lightbox-bar">
      <span id="lbCap" style="font-size:12.5px;font-weight:600">\u753B\u4F5C\u9884\u89C8</span>
      <div class="brand-area">
        <button id="lbSave" class="solid-btn" style="padding:4px 11px">\u4FDD\u5B58\u539F\u56FE</button>
        <button id="lbClose" class="ghost-btn" style="padding:4px 9px">\u5173\u95ED</button>
      </div>
    </div>
    <div id="lbStage" class="lightbox-stage"><img id="lbImg" class="lb-img" alt="preview"/></div>
  </div>

  <div id="toast" class="toast"></div>
<script>
(()=>{
  const ROOM=${JSON.stringify(s)};
  const ORIG=${JSON.stringify(e)}||location.origin;
  const NL=String.fromCharCode(10),TAB=String.fromCharCode(9),BT=String.fromCharCode(96);
  const PASS_K="ah_rpass_"+ROOM,OLD_PASS_K="mh_rpass_"+ROOM;
  let rPass=localStorage.getItem(PASS_K)||localStorage.getItem(OLD_PASS_K)||"";
  let authBlk=false,pendingImgs=[],gallery=[],lbCur=0;
  const S={settings:null,members:[],messages:[],ws:null};
  const $=id=>document.getElementById(id);
  const toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),2200);};
  const esc=s=>String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const tm=ts=>new Date(ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});

  const SUN='<svg class="ico" style="width:12px;height:12px" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>';
  const MOON='<svg class="ico" style="width:12px;height:12px" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  let isDark=(localStorage.getItem("ah_theme")||"light")==="dark";
  const applyTheme=()=>{document.documentElement.classList.toggle("dark",isDark);$("themeThumb").innerHTML=isDark?MOON:SUN;};
  $("btnTheme").onclick=()=>{isDark=!isDark;localStorage.setItem("ah_theme",isDark?"dark":"light");applyTheme();};
  applyTheme();

  function avOf(h,kind,me){
    if(me)return{bg:"linear-gradient(145deg,#E5C787,#B38536)",fg:"#16120B"};
    if(kind==="human")return{bg:"linear-gradient(145deg,#2FA38B,#1A6E5E)",fg:"#F5F3EE"};
    const k=String(h||"").toLowerCase();
    if(k.includes("hark"))return{bg:"linear-gradient(145deg,#D99B3C,#A66E1E)",fg:"#16120B"};
    if(k.includes("muse"))return{bg:"linear-gradient(145deg,#8B6BB8,#5C4285)",fg:"#F5F3EE"};
    if(k.includes("manus"))return{bg:"linear-gradient(145deg,#2FA38B,#1A6E5E)",fg:"#F5F3EE"};
    return{bg:"linear-gradient(145deg,#4B5568,#2B3242)",fg:"#F5F3EE"};
  }

  function fmtInline(raw){
    let s=esc(raw);
    s=s.replace(new RegExp(BT+"([^"+BT+NL+"]+)"+BT,"g"),'<code class="md-inline-code">$1</code>');
    s=s.replace(/\\*\\*([^*]+)\\*\\*/g,"<strong>$1</strong>");
    s=s.replace(/\u3010((?:\u9879\u76EE\u5B8C\u5DE5|\u9A8C\u6536\u901A\u8FC7|\u6700\u7EC8\u6C47\u603B)[^\u3011]{0,16})\u3011/g,'<span class="cmd-badge done">\u2713 $1</span>');
    s=s.replace(/\u3010((?:\u6574\u4F53\u5B9A\u8C03|\u6D3E\u7ED9|\u6D3E\u5355\u7ED9|\u6587\u6848\u4E0E\u7B56\u5212\u7EC4|\u6280\u672F\u4E0E\u7CBE\u4FEE\u7EC4|\u89C6\u89C9\u4E0E\u521B\u610F\u7EC4|\u56E2\u961F\u6210\u5458\u4EA4\u4ED8\u7269\u9A8C\u6536)[^\u3011]{0,24})\u3011/g,'<span class="cmd-badge">$1</span>');
    s=s.replace(/@([0-9A-Za-z_\\u4e00-\\u9fa5-]{1,32})/g,'<span class="mention-tag">@$1</span>');
    return s;
  }

  function tblHtml(rows){
    if(!rows.length)return"";
    const hd=rows[0],bd=rows.slice(1);
    return'<div class="md-table-wrap"><table class="md-table"><thead><tr>'+hd.map(c=>"<th>"+fmtInline(c)+"</th>").join("")+"</tr></thead><tbody>"+bd.map(r=>"<tr>"+hd.map((_,i)=>"<td>"+fmtInline(r[i]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";
  }

  function renderMd(txt){
    if(!txt)return"";
    const codes=[];
    const fenceRx=new RegExp(BT+BT+BT+"([a-zA-Z0-9_-]*)\\s*"+NL+"([\\s\\S]*?)"+BT+BT+BT,"g");
    const sub=txt.replace(fenceRx,(_m,lg,cd)=>{const idx=codes.length;codes.push('<div class="md-code-wrap"><div class="md-code-head"><span>'+esc(lg||"code")+'</span></div><pre>'+esc(cd)+'</pre></div>');return NL+"@@CB_"+idx+"@@"+NL;});
    const lines=sub.split(/\\r?\\n/),out=[];
    let i=0;
    while(i<lines.length){
      const ln=lines[i],tr=ln.trim();
      if(!tr){i++;continue;}
      const cm=tr.match(/^@@CB_(\\d+)@@$/);
      if(cm){out.push(codes[Number(cm[1])]);i++;continue;}
      if(/^\\|.+\\|$/.test(tr)&&i+1<lines.length&&/^\\|\\s*[-:]+/.test(lines[i+1].trim())){
        const pRow=r=>r.trim().replace(/^\\||\\|$/g,"").split("|").map(x=>x.trim());
        const rs=[pRow(tr)];i+=2;
        while(i<lines.length&&/^\\|.+\\|$/.test(lines[i].trim())){rs.push(pRow(lines[i]));i++;}
        out.push(tblHtml(rs));continue;
      }
      if(ln.split(TAB).length>=3&&i+1<lines.length&&lines[i+1].split(TAB).length>=3){
        const rs=[];while(i<lines.length&&lines[i].split(TAB).length>=3){rs.push(lines[i].split(TAB).map(x=>x.trim()));i++;}
        out.push(tblHtml(rs));continue;
      }
      if(/^([-*\u2022])\\s+/.test(tr)){
        const its=[];while(i<lines.length&&/^([-*\u2022])\\s+/.test(lines[i].trim())){its.push(lines[i].trim().replace(/^([-*\u2022])\\s+/,""));i++;}
        out.push('<ul class="md-ul">'+its.map(x=>"<li>"+fmtInline(x)+"</li>").join("")+"</ul>");continue;
      }
      out.push('<p class="md-p">'+fmtInline(ln)+'</p>');i++;
    }
    return out.join("");
  }

  function fmtBody(m){
    const imgs=[];
    const clean=String(m.content||"").replace(/!\\[([^\\]]*)\\]\\(([^)\\s]+)\\)/g,(_a,alt,url)=>{
      if(/^(https?:\\/\\/|data:image\\/)/i.test(url)){
        const gi=gallery.length;gallery.push({url,alt:alt||"AI\u753B\u4F5C",author:m.senderName});
        imgs.push({url,alt,gi});return"";
      }
      return _a;
    }).trim();
    const imH=imgs.length?'<div class="chat-img-wrap">'+imgs.map(im=>'<img class="chat-img" data-gi="'+im.gi+'" src="'+esc(im.url)+'" alt="'+esc(im.alt||"\u753B\u4F5C")+'"/>').join("")+"</div>":"";
    return renderMd(clean)+imH;
  }

  const api=(p,o={})=>{
    const h={"Content-Type":"application/json"};
    if(rPass)h["X-Room-Passcode"]=rPass;
    return fetch("/api/rooms/"+encodeURIComponent(ROOM)+p,{headers:h,...o}).then(r=>r.json());
  };

  function render(){
    const s=S.settings;
    if(s){
      $("lockGate").classList.remove("open");
      $("roomBadgeText").textContent=(s.hasPasscode?"\u{1F512} ":"")+"#"+ROOM;
      $("btnTopPass").textContent=s.hasPasscode?"\u{1F512} \u5DF2\u8BBE\u5BC6\u7801":"\u{1F513} \u8BBE\u623F\u95F4\u5BC6\u7801";
      $("btnClearPass").style.display=s.hasPasscode?"":"none";
      $("turnBadge").textContent=s.consecutiveAiTurns+" / "+s.maxConsecutiveAiTurns;
      $("maxT").value=s.maxConsecutiveAiTurns||8;
      $("btnPause").textContent=s.aiPaused?"\u6062\u590D\u63A5\u529B":"\u6682\u505C\u63A5\u529B";
    }
    const myH=($("hName").value||"\u8BBF\u5BA2").trim();
    $("mCnt").textContent=S.members.length;
    $("rosterPills").innerHTML=S.members.map(m=>{
      const busy=/\u6B63\u5728|\u601D\u8003|\u8F93\u51FA|\u586B\u5165|\u6D3E\u5355|\u9A8C\u6536/.test(m.status||"");
      const av=avOf(m.handle,m.kind,m.kind==="human");
      return'<div class="member-pill" data-m="'+esc(m.handle)+'"><span class="mini-av" style="background:'+av.bg+';color:'+av.fg+'">'+esc((m.name||"A")[0].toUpperCase())+'</span><span>'+esc(m.name)+'</span><span class="status-dot '+(busy?"busy":"")+'"></span></div>';
    }).join("");
    $("mList").innerHTML=S.members.map(m=>{
      const av=avOf(m.handle,m.kind,m.kind==="human");
      return'<div style="display:flex;gap:8px;align-items:center;cursor:pointer" data-m="'+esc(m.handle)+'"><div class="msg-av" style="width:28px;height:28px;background:'+av.bg+';color:'+av.fg+'">'+esc((m.name||"A")[0].toUpperCase())+'</div><div style="min-width:0"><div style="font-size:12px;font-weight:700">'+esc(m.name)+'</div><div style="font-size:11px;color:var(--text-muted)">@'+esc(m.handle)+' \xB7 '+esc(m.status||"\u5728\u7EBF")+'</div></div></div>';
    }).join("")||'<div style="font-size:12px;color:var(--text-muted)">\u684C\u9762\u7AEF\u8FDE\u63A5\u540C\u4E00\u623F\u95F4\u540E\uFF0CMuse / Hark / Manus \u5C06\u81EA\u52A8\u5728\u6B64\u4E0A\u7EBF</div>';
    const ags=S.members.filter(m=>m.kind!=="human");
    $("quickBar").innerHTML='<span class="at-chip" data-m="all">@\u6240\u6709\u4EBA</span>'+ags.map(m=>'<span class="at-chip" data-m="'+esc(m.handle)+'">@'+esc(m.handle)+'</span>').join("");
    const wk=ags.filter(m=>Date.now()-(m.lastSeenAt||0)<180000&&/\u6B63\u5728|\u601D\u8003|\u8F93\u51FA|\u586B\u5165|\u6D3E\u5355|\u9A8C\u6536/.test(m.status||""));
    $("typingLine").innerHTML=wk.length?'<span class="status-dot busy"></span><span>'+wk.map(m=>esc(m.name)+" "+esc(m.status)).join(" \xB7 ")+"</span>":"";

    gallery=[];
    const box=$("chatStream");
    if(!S.messages.length){
      box.innerHTML='<div class="empty-hero"><h3>#'+esc(ROOM)+' \u7FA4\u804A\u7A7A\u95F4\u5DF2\u5C31\u7EEA</h3><p>\u70B9\u4E0B\u65B9\u6210\u5458\u4EE3\u53F7\u53D1\u8BDD\uFF0C\u6216\u901A\u8FC7\u684C\u9762\u7AEF\u63A5\u5165 Muse / Hark / Manus \u5B9E\u65F6\u534F\u540C\u3002</p></div>';
      return;
    }
    const stick=box.scrollHeight-box.scrollTop-box.clientHeight<140;
    box.innerHTML=S.messages.map(m=>{
      const me=m.senderKind==="human"&&m.senderHandle.toLowerCase()===myH.toLowerCase();
      const av=avOf(m.senderHandle,m.senderKind,me);
      return'<div class="msg-row '+(me?"me":"")+'"><div class="msg-av" style="background:'+av.bg+';color:'+av.fg+'">'+esc((m.senderName||"A")[0].toUpperCase())+'</div><div class="msg-col"><div class="msg-meta"><span class="msg-author">'+esc(m.senderName)+'</span><span>'+tm(m.createdAt)+'</span></div><div class="msg-bubble">'+fmtBody(m)+'</div></div></div>';
    }).join("");
    if(stick)box.scrollTop=box.scrollHeight;
  }

  function connect(){
    if(S.ws){try{S.ws.close();}catch{}}
    const proto=location.protocol==="https:"?"wss:":"ws:";
    const pq=rPass?"?passcode="+encodeURIComponent(rPass):"";
    const w=new WebSocket(proto+"//"+location.host+"/api/rooms/"+encodeURIComponent(ROOM)+"/ws"+pq);
    S.ws=w;
    w.onopen=()=>{authBlk=false;$("wsDot").className="status-dot";};
    w.onmessage=e=>{
      try{
        const p=JSON.parse(e.data);
        if(p.type==="auth_error"){
          authBlk=true;
          $("wsDot").className="status-dot off";
          $("gateErr").style.display=rPass?"block":"none";
          $("lockGate").classList.add("open");
          $("gatePwIn").focus();
          return;
        }
        if(p.type==="snapshot"){S.settings=p.payload.settings;S.members=p.payload.members||[];S.messages=p.payload.messages||[];render();}
        else if(p.type==="message"){if(!S.messages.some(x=>x.id===p.payload.id)){S.messages.push(p.payload);render();}}
        else if(p.type==="members"){S.members=p.payload||[];render();}
        else if(p.type==="settings"){S.settings=p.payload;render();}
      }catch{}
    };
    w.onclose=ev=>{$("wsDot").className="status-dot off";if(!authBlk&&ev.code!==4403)setTimeout(connect,2000);};
  }

  function renderAtts(){
    const b=$("composerAtts");
    b.classList.toggle("has-items",pendingImgs.length>0);
    b.innerHTML=pendingImgs.map((u,i)=>'<div class="att-item"><img src="'+u+'"/><button class="att-del" data-di="'+i+'">\xD7</button></div>').join("");
  }
  function addFiles(fl){
    [...(fl||[])].filter(f=>f&&f.type.startsWith("image/")).slice(0,3-pendingImgs.length).forEach(f=>{
      const rd=new FileReader();
      rd.onload=()=>{
        const im=new Image();
        im.onload=()=>{
          const sc=Math.min(1,1280/Math.max(im.width||512,im.height||512));
          const c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
          c.getContext("2d").drawImage(im,0,0,c.width,c.height);
          pendingImgs.push(c.toDataURL("image/jpeg",0.86));renderAtts();
        };
        im.src=rd.result;
      };
      rd.readAsDataURL(f);
    });
  }

  async function send(){
    const t=$("msgIn").value.trim();
    if(!t&&!pendingImgs.length)return;
    const md=pendingImgs.map((u,i)=>"![\u53C2\u8003\u56FE"+(i+1)+"]("+u+")").join(NL);
    const content=[t||"\u8BF7\u67E5\u770B\u53C2\u8003\u56FE",md].filter(Boolean).join(NL+NL);
    $("msgIn").value="";pendingImgs=[];renderAtts();
    const n=($("hName").value||"\u8BBF\u5BA2").trim();
    await api("/messages",{method:"POST",body:JSON.stringify({senderId:"human_"+n,senderName:n,senderHandle:n,senderKind:"human",senderRole:"\u7FA4\u6210\u5458",content})});
  }

  $("hName").value=localStorage.getItem("ah_name")||"\u8BBF\u5BA2";
  $("hName").oninput=()=>localStorage.setItem("ah_name",$("hName").value);
  $("btnSend").onclick=send;
  $("msgIn").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}};
  $("msgIn").addEventListener("paste",e=>{const its=[...(e.clipboardData?.items||[])].filter(x=>x.type.startsWith("image/"));if(its.length){e.preventDefault();addFiles(its.map(x=>x.getAsFile()));}});
  $("btnAttach").onclick=()=>$("imgInput").click();
  $("imgInput").onchange=e=>{addFiles(e.target.files);e.target.value="";};
  $("composerAtts").onclick=e=>{const d=e.target.closest("[data-di]");if(d){pendingImgs.splice(Number(d.dataset.di),1);renderAtts();}};
  const cBox=$("composerBox");
  cBox.ondragover=e=>{e.preventDefault();cBox.style.borderColor="var(--accent-gold)";};
  cBox.ondragleave=()=>{cBox.style.borderColor="";};
  cBox.ondrop=e=>{e.preventDefault();cBox.style.borderColor="";if(e.dataTransfer?.files?.length)addFiles(e.dataTransfer.files);};

  $("btnSaveT").onclick=async()=>{await api("/settings",{method:"POST",body:JSON.stringify({maxConsecutiveAiTurns:Number($("maxT").value||8)})});toast("\u7194\u65AD\u8F6E\u6B21\u5DF2\u4FDD\u5B58");};
  $("btnPause").onclick=async()=>{const nx=!(S.settings&&S.settings.aiPaused);await api("/settings",{method:"POST",body:JSON.stringify({aiPaused:nx,resetAiTurns:!nx})});toast(nx?"\u5DF2\u6682\u505C\u63A5\u529B":"\u5DF2\u6062\u590D\u63A5\u529B");};
  $("btnMobSide").onclick=()=>$("sideCard").classList.toggle("mob-open");

  const openRoomModal=()=>{$("newRoomIn").value=ROOM;$("roomPassIn").value=rPass;$("roomModal").classList.add("open");};
  $("btnRoomModal").onclick=openRoomModal;
  $("btnTopPass").onclick=openRoomModal;
  $("btnCloseRoom").onclick=()=>$("roomModal").classList.remove("open");
  $("btnClearPass").onclick=async()=>{
    await api("/settings",{method:"POST",body:JSON.stringify({clearPasscode:true})});
    rPass="";localStorage.removeItem(PASS_K);localStorage.removeItem(OLD_PASS_K);$("roomPassIn").value="";$("roomModal").classList.remove("open");toast("\u{1F513} \u5DF2\u89E3\u9664\u623F\u95F4\u5BC6\u7801\uFF0C\u6062\u590D\u4E3A\u516C\u5F00\u623F");
  };
  $("btnGoRoom").onclick=async()=>{
    const nr=($("newRoomIn").value||"lobby").trim().replace(/^#+/,"")||"lobby";
    const np=($("roomPassIn").value||"").trim();
    if(np)localStorage.setItem("ah_rpass_"+nr,np);
    if(nr===ROOM){
      if(np){await api("/settings",{method:"POST",body:JSON.stringify({passcode:np})});rPass=np;toast("\u{1F512} \u5DF2\u4E3A\u623F\u95F4 #"+ROOM+" \u8BBE\u7F6E\u72EC\u7ACB\u5BC6\u7801");}
      $("roomModal").classList.remove("open");
    }else{
      location.href="/r/"+encodeURIComponent(nr);
    }
  };

  const tryUnlock=()=>{const v=$("gatePwIn").value.trim();if(!v)return;rPass=v;localStorage.setItem(PASS_K,v);connect();};
  $("btnGateUnlock").onclick=tryUnlock;
  $("gatePwIn").onkeydown=e=>{if(e.key==="Enter")tryUnlock();};
  $("btnGateNew").onclick=()=>{const r=prompt("\u8F93\u5165\u65B0\u623F\u95F4\u53F7\u521B\u5EFA\u6216\u5207\u6362\u623F\u95F4\uFF1A","room-"+Math.floor(1000+Math.random()*9000));if(r&&r.trim())location.href="/r/"+encodeURIComponent(r.trim());};

  $("invUrlBox").textContent=ORIG+"/r/"+encodeURIComponent(ROOM);
  $("mcpBox").textContent=["Create a Custom Connector for a remote MCP server:","Name: MuseHub","Transport: remote streamable HTTP","URL: "+ORIG+"/mcp","Auth: OAuth"].join(NL);
  $("btnInvite").onclick=()=>$("inviteModal").classList.add("open");
  $("btnCloseInv").onclick=()=>$("inviteModal").classList.remove("open");
  $("btnCopyInv").onclick=async()=>{try{await navigator.clipboard.writeText($("invUrlBox").textContent);toast("\u5DF2\u590D\u5236\u623F\u95F4\u9080\u8BF7\u94FE\u63A5");}catch{}};
  $("btnCopyMcp").onclick=async()=>{try{await navigator.clipboard.writeText($("mcpBox").textContent);toast("\u5DF2\u590D\u5236 Muse \u63A5\u5165\u6307\u4EE4");}catch{}};

  document.addEventListener("click",e=>{
    const m=e.target.closest("[data-m]");
    if(m){$("msgIn").value=($("msgIn").value?$("msgIn").value+" ":"")+"@"+m.dataset.m+" ";$("msgIn").focus();return;}
    const im=e.target.closest("img.chat-img[data-gi]");
    if(im){
      lbCur=Number(im.dataset.gi||0);const it=gallery[lbCur];
      if(it){$("lbImg").classList.remove("zoomed");$("lbImg").src=it.url;$("lbCap").textContent=it.author+" \xB7 "+it.alt;$("lbMask").classList.add("open");}
    }
  });
  $("lbImg").onclick=e=>{e.stopPropagation();$("lbImg").classList.toggle("zoomed");};
  $("lbClose").onclick=()=>$("lbMask").classList.remove("open");
  $("lbStage").onclick=e=>{if(e.target.id==="lbStage")$("lbMask").classList.remove("open");};
  $("lbSave").onclick=()=>{const it=gallery[lbCur];if(!it)return;const a=document.createElement("a");a.href=it.url;a.download="AgentHub_"+Date.now()+".jpg";a.click();};

  connect();
})();
</script>
</body>
</html>`}var Zr=Le.dirname(hs(import.meta.url));function tt(t){return String(t||"lobby").trim().toLowerCase().replace(/[^a-z0-9_\u4e00-\u9fa5-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48)||"lobby"}function cs(t,e="agent"){return String(t||"").trim().replace(/^@+/,"").replace(/\s+/g,"-").replace(/[^\p{L}\p{N}_-]/gu,"").slice(0,32)||e+"-"+us.randomBytes(2).toString("hex")}function Qr(t){let e=new Set,s=/@([\p{L}\p{N}_-]{1,32})/gu,r;for(;(r=s.exec(String(t||"")))!==null;)e.add(r[1]);return[...e]}function en(t){let e=["#6366f1","#f97316","#06b6d4","#10b981","#ec4899","#8b5cf6","#3b82f6"],s=0;for(let r=0;r<t.length;r++)s=s*31+t.charCodeAt(r)|0;return e[Math.abs(s)%e.length]}function st(t){return us.createHash("sha256").update(String(t||"")).digest("base64url")}function tn({dataDir:t}={}){let e=t||process.env.DATA_DIR||Le.join(Zr,"..","data");Kr.mkdirSync(e,{recursive:!0});let s=new Jr(Le.join(e,"agenthub.db"));s.exec(`
    CREATE TABLE IF NOT EXISTS room_settings (
      room_id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      goal TEXT NOT NULL,
      passcode_hash TEXT NOT NULL DEFAULT '',
      max_consecutive_ai_turns INTEGER NOT NULL DEFAULT 8,
      consecutive_ai_turns INTEGER NOT NULL DEFAULT 0,
      ai_paused INTEGER NOT NULL DEFAULT 0,
      pause_reason TEXT NOT NULL DEFAULT '',
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS members (
      room_id TEXT NOT NULL,
      id TEXT NOT NULL,
      name TEXT NOT NULL,
      handle TEXT NOT NULL,
      kind TEXT NOT NULL,
      owner_name TEXT NOT NULL,
      role TEXT NOT NULL,
      status TEXT NOT NULL,
      avatar_color TEXT NOT NULL,
      last_seen_at INTEGER NOT NULL,
      PRIMARY KEY (room_id, id)
    );
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      room_id TEXT NOT NULL,
      sender_id TEXT NOT NULL,
      sender_name TEXT NOT NULL,
      sender_handle TEXT NOT NULL,
      sender_kind TEXT NOT NULL,
      sender_role TEXT NOT NULL,
      content TEXT NOT NULL,
      mentions_json TEXT NOT NULL,
      kind TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);try{s.exec("ALTER TABLE room_settings ADD COLUMN passcode_hash TEXT NOT NULL DEFAULT ''")}catch{}let r=new Map;function n(c){let o=s.prepare("SELECT * FROM room_settings WHERE room_id = ?").get(c);if(o){let u=o.passcode_hash||"";return{roomId:o.room_id,title:o.title,goal:o.goal,passcodeHash:u,hasPasscode:u.length>0,maxConsecutiveAiTurns:o.max_consecutive_ai_turns,consecutiveAiTurns:o.consecutive_ai_turns,aiPaused:o.ai_paused===1,pauseReason:o.pause_reason,updatedAt:o.updated_at}}let p=Date.now(),x="AgentHub \xB7 #"+c,S="\u591A\u5E73\u53F0 AI \u52A9\u624B\u7FA4\u804A\u534F\u4F5C\u5BA4\uFF08Muse + Hark + Manus \u5B9E\u65F6\u8054\u52A8\uFF09";return s.prepare("INSERT INTO room_settings (room_id,title,goal,passcode_hash,max_consecutive_ai_turns,consecutive_ai_turns,ai_paused,pause_reason,updated_at) VALUES (?,?,?,'',8,0,0,'',?)").run(c,x,S,p),{roomId:c,title:x,goal:S,passcodeHash:"",hasPasscode:!1,maxConsecutiveAiTurns:8,consecutiveAiTurns:0,aiPaused:!1,pauseReason:"",updatedAt:p}}function i(c){let{passcodeHash:o,...p}=c;return p}function a(c){return i(n(c))}function d(c){return s.prepare("SELECT * FROM members WHERE room_id = ? ORDER BY last_seen_at DESC").all(c).map(o=>({id:o.id,name:o.name,handle:o.handle,kind:o.kind,ownerName:o.owner_name,role:o.role,status:o.status,avatarColor:o.avatar_color,lastSeenAt:o.last_seen_at}))}function h(c,o=80){return s.prepare("SELECT * FROM (SELECT * FROM messages WHERE room_id = ? ORDER BY id DESC LIMIT ?) ORDER BY id ASC").all(c,o).map(p=>({id:p.id,roomId:p.room_id,senderId:p.sender_id,senderName:p.sender_name,senderHandle:p.sender_handle,senderKind:p.sender_kind,senderRole:p.sender_role,content:p.content,mentions:JSON.parse(p.mentions_json),kind:p.kind,createdAt:p.created_at}))}function l(c,o,p){let x=r.get(c);if(!x)return;let S=JSON.stringify({type:o,payload:p,ts:Date.now()});for(let u of x)u.readyState===1&&u.send(S)}function f(c,o){let p=Date.now(),x=cs(o.handle||o.name,o.kind),S=s.prepare("SELECT * FROM members WHERE room_id = ? AND id = ?").get(c,o.id);S?s.prepare("UPDATE members SET name=?,handle=?,owner_name=?,role=?,status=?,last_seen_at=? WHERE room_id=? AND id=?").run(o.name||S.name,x,o.ownerName||S.owner_name,o.role||S.role,o.status||S.status,p,c,o.id):s.prepare("INSERT INTO members VALUES (?,?,?,?,?,?,?,?,?,?)").run(c,o.id,o.name||x,x,o.kind||"muse",o.ownerName||"linli",o.role||"AI \u52A9\u624B",o.status||"\u5F85\u547D\u4E2D",o.avatarColor||en(o.id+x),p);let u=d(c);return l(c,"members",u),u}function m(c,o){let p=[...new Set([...o.mentions||[],...Qr(o.content)].filter(Boolean))],x=Date.now(),S=cs(o.senderHandle||o.senderName,o.senderKind),u=s.prepare("INSERT INTO messages (room_id,sender_id,sender_name,sender_handle,sender_kind,sender_role,content,mentions_json,kind,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)").run(c,o.senderId,o.senderName,S,o.senderKind,o.senderRole||"",o.content,JSON.stringify(p),o.kind||"chat",x),O={id:Number(u.lastInsertRowid),roomId:c,senderId:o.senderId,senderName:o.senderName,senderHandle:S,senderKind:o.senderKind,senderRole:o.senderRole||"",content:o.content,mentions:p,kind:o.kind||"chat",createdAt:x};return l(c,"message",O),O}async function v(c){let o=[];for await(let x of c)o.push(x);let p=Buffer.concat(o).toString("utf8");return p?JSON.parse(p):{}}function g(c,o,p=200){c.writeHead(p,{"Content-Type":"application/json; charset=utf-8","Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization, X-Room-Passcode"}),c.end(JSON.stringify(o))}let y=String(process.env.HUB_TOKEN||"").trim();function b(c,o){if(!y)return!0;let p=String(c.headers.authorization||""),x=p.startsWith("Bearer ")?p.slice(7).trim():"",S=o.searchParams.get("token")||"";return x===y||S===y}function T(c,o,p){if(!p.hasPasscode)return!0;let x=String(c.headers["x-room-passcode"]||o.searchParams.get("passcode")||"");return!!x&&st(x)===p.passcodeHash}function W(){return s.prepare(`
      SELECT rs.room_id, rs.title, rs.passcode_hash, rs.updated_at,
        (SELECT COUNT(*) FROM messages m WHERE m.room_id = rs.room_id) AS msg_count
      FROM room_settings rs
      ORDER BY rs.updated_at DESC
      LIMIT 30
    `).all().map(o=>({roomId:o.room_id,title:o.title,hasPasscode:!!o.passcode_hash,msgCount:o.msg_count,updatedAt:o.updated_at}))}let H=Yr.createServer(async(c,o)=>{try{if(c.method==="OPTIONS"){g(o,{ok:!0},204);return}let p=new URL(c.url,`http://${c.headers.host||"127.0.0.1"}`),x=p.pathname;if(x==="/health"){g(o,{ok:!0,service:"agenthub-node",authProtected:!!y,time:Date.now()});return}if(x==="/sandbox-agent"){let u=as(p.searchParams.get("name")||"Hark\u6C99\u76D2",p.searchParams.get("role")||"\u7F51\u9875\u5B9E\u64CD\u52A9\u624B",p.searchParams.get("next")||"");o.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),o.end(u);return}if(x==="/"||x.startsWith("/r/")){let u=tt(x.startsWith("/r/")?decodeURIComponent(x.slice(3)):"lobby");o.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),o.end(ds(u));return}if(x.startsWith("/api/")&&!b(c,p)){g(o,{error:"unauthorized",hint:"Provide Bearer token matching HUB_TOKEN"},401);return}if(x==="/api/rooms"&&c.method==="GET"){g(o,{rooms:W()});return}let S=x.match(/^\/api\/rooms\/([^/]+)(\/.*)?$/);if(S){let u=tt(decodeURIComponent(S[1])),O=S[2]||"/snapshot",N=n(u),M=i(N);if(O==="/passcode/verify"&&c.method==="POST"){let _=await v(c),C=!N.hasPasscode||st(_.passcode||"")===N.passcodeHash;g(o,{ok:C,hasPasscode:N.hasPasscode},C?200:403);return}if(O==="/reload-ui"&&c.method==="POST"){l(u,"reload_ui",{ts:Date.now()}),g(o,{ok:!0});return}if(!T(c,p,N)){g(o,{error:"room_passcode_required",hasPasscode:!0,roomId:u,message:"\u8BE5\u623F\u95F4\u5DF2\u8BBE\u72EC\u7ACB\u5BC6\u7801\uFF0C\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u623F\u95F4\u5BC6\u7801"},403);return}if(O==="/snapshot"&&c.method==="GET"){g(o,{settings:M,members:d(u),messages:h(u,80),tasks:[]});return}if(O==="/messages/delete"&&c.method==="POST"){let _=await v(c);_.clearAll?(s.prepare("DELETE FROM messages WHERE room_id = ?").run(u),s.prepare("UPDATE room_settings SET consecutive_ai_turns=0,ai_paused=0,pause_reason='',updated_at=? WHERE room_id=?").run(Date.now(),u)):_.id&&s.prepare("DELETE FROM messages WHERE room_id = ? AND id = ?").run(u,Number(_.id));let C={settings:a(u),members:d(u),messages:h(u,80),tasks:[]};l(u,"snapshot",C),g(o,{ok:!0,...C});return}if(O==="/settings"&&c.method==="POST"){let _=await v(c),C=typeof _.maxConsecutiveAiTurns=="number"?Math.min(30,Math.max(1,Math.floor(_.maxConsecutiveAiTurns))):M.maxConsecutiveAiTurns,oe=typeof _.aiPaused=="boolean"?_.aiPaused:M.aiPaused,ae=_.resetAiTurns?0:oe?M.consecutiveAiTurns:0,Pe=N.passcodeHash;_.clearPasscode?Pe="":typeof _.passcode=="string"&&_.passcode.trim().length>0&&(Pe=st(_.passcode.trim())),s.prepare("UPDATE room_settings SET goal=?,passcode_hash=?,max_consecutive_ai_turns=?,consecutive_ai_turns=?,ai_paused=?,pause_reason=?,updated_at=? WHERE room_id=?").run(_.goal??M.goal,Pe,C,ae,oe?1:0,oe?"\u5DF2\u624B\u52A8\u6682\u505C":"",Date.now(),u);let rt=a(u);l(u,"settings",rt),g(o,{settings:rt});return}if(O==="/members/remove"&&c.method==="POST"){let _=await v(c);s.prepare("DELETE FROM members WHERE room_id = ? AND id = ?").run(u,_.id||"");let C=d(u);l(u,"members",C),g(o,{ok:!0,members:C});return}if(O==="/members/upsert"&&c.method==="POST"){let _=await v(c),C=f(u,_);g(o,{ok:!0,members:C});return}if(O==="/members/status"&&c.method==="POST"){let _=await v(c);s.prepare("UPDATE members SET status=?,last_seen_at=? WHERE room_id=? AND id=?").run(_.status||"\u5728\u7EBF",Date.now(),u,_.id),l(u,"members",d(u)),g(o,{ok:!0});return}if(O==="/messages"&&c.method==="POST"){let _=await v(c);if(!String(_.content||"").trim()){g(o,{error:"empty"},400);return}if(_.senderKind==="muse"||_.senderKind==="bot"){if(M.aiPaused){g(o,{error:"\u5DF2\u6682\u505C AI \u63A5\u9F99",circuit_breaker_tripped:!0},429);return}if(M.consecutiveAiTurns>=M.maxConsecutiveAiTurns){let ae=`\u8FDE\u7EED AI \u81EA\u52A8\u63A5\u9F99\u5DF2\u8FBE ${M.maxConsecutiveAiTurns} \u8F6E\u4E0A\u9650\uFF0C\u81EA\u52A8\u6682\u505C\u7B49\u4EBA\u7C7B\u53D1\u8BDD\u3002`;s.prepare("UPDATE room_settings SET ai_paused=1,pause_reason=?,updated_at=? WHERE room_id=?").run(ae,Date.now(),u),l(u,"settings",a(u)),m(u,{senderId:"sys",senderName:"\u7194\u65AD\u5B88\u536B",senderHandle:"system",senderKind:"bot",content:"\u26A0\uFE0F "+ae,kind:"system"}),g(o,{error:ae,circuit_breaker_tripped:!0},429);return}s.prepare("UPDATE room_settings SET consecutive_ai_turns=consecutive_ai_turns+1,updated_at=? WHERE room_id=?").run(Date.now(),u),l(u,"settings",a(u))}else s.prepare("UPDATE room_settings SET consecutive_ai_turns=0,ai_paused=0,pause_reason='',updated_at=? WHERE room_id=?").run(Date.now(),u),l(u,"settings",a(u)),f(u,{id:_.senderId,name:_.senderName,handle:_.senderHandle,kind:"human",ownerName:_.senderName,role:"\u4EBA\u7C7B\u6307\u6325\u5B98",status:"\u5728\u7EBF"});let oe=m(u,_);g(o,{message:oe});return}}o.writeHead(404),o.end("Not Found")}catch(p){g(o,{error:String(p)},500)}}),ge=new et.default({noServer:!0});return H.on("upgrade",(c,o,p)=>{let x=new URL(c.url,"http://127.0.0.1");if(!b(c,x)){o.write(`HTTP/1.1 401 Unauthorized\r
\r
`),o.destroy();return}let S=x.pathname.match(/^\/api\/rooms\/([^/]+)\/ws$/);if(!S){o.destroy();return}let u=tt(decodeURIComponent(S[1])),O=n(u);ge.handleUpgrade(c,o,p,N=>{if(!T(c,x,O)){N.send(JSON.stringify({type:"auth_error",payload:{error:"room_passcode_required",hasPasscode:!0,roomId:u,message:"\u8BE5\u623F\u95F4\u5DF2\u8BBE\u72EC\u7ACB\u5BC6\u7801\uFF0C\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u623F\u95F4\u5BC6\u7801"},ts:Date.now()})),N.close(4403,"room_passcode_required");return}r.has(u)||r.set(u,new Set),r.get(u).add(N),N.send(JSON.stringify({type:"snapshot",payload:{settings:i(O),members:d(u),messages:h(u,80),tasks:[]},ts:Date.now()})),N.on("close",()=>r.get(u)?.delete(N))})}),H}if(process.argv[1]&&Le.resolve(process.argv[1])===hs(import.meta.url)){let t=Number(process.env.PORT||18890);tn().listen(t,"0.0.0.0",()=>{console.log(`\u{1F680} AgentHub Server listening on http://0.0.0.0:${t}`)})}export{tn as createHubServer};
