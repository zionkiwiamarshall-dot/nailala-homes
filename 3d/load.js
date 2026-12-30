// Downloads for the 3D houses: tries again when the connection drops, and reports how much has arrived.
export const arrived={tell:()=>{}};
const wait=n=>new Promise(f=>setTimeout(f,500*2**n));
export async function get(url,part){for(let n=0;;n++){try{const r=await fetch(url,n?{cache:'reload'}:{});if(!r.ok)throw Error(r.status+' '+url);
  if(!part||!r.body)return await r.blob();const all=+r.headers.get('content-length')||4e5,bits=[],read=r.body.getReader();let got=0;for(;;){const{done,value}=await read.read();if(done)return new Blob(bits,{type:'image/webp'});bits.push(value);got+=value.length;part(Math.min(1,got/all))}}catch(e){if(n>3)throw e;await wait(n)}}}
export async function picture(url){const b=await get(url);if(globalThis.createImageBitmap)try{return await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{}const i=new Image();i.src=URL.createObjectURL(b);await i.decode();i.plain=true;return i}
