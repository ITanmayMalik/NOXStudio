import {readFileSync,existsSync} from 'node:fs';
const data=JSON.parse(readFileSync('src/portfolioDrafts.ts','utf8').match(/export const portfolioDrafts = ([\s\S]*?) as const;/)[1]);
for(const p of data){
 const dir='public/samples/'+p.id+'/';const html=readFileSync(dir+'index.html','utf8');
 const css=html.match(/<link rel="stylesheet" href="([a-z-]+\.css)" \/>/)?.[1];
 if(!css||css==='concept.css'||!existsSync(dir+css)||!existsSync(dir+'logo.svg'))throw Error('Incomplete custom site: '+p.id);
 if((html.match(/<section\b/g)||[]).length<4)throw Error('Incomplete landing page: '+p.id);
 if(/<form\b|https?:\/\//.test(html))throw Error('Unexpected outgoing action: '+p.id);
}
console.log('Validated '+data.length+' individually designed local portfolio sites.');
