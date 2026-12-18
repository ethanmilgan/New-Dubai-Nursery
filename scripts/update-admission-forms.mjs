import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {getCliClient} from 'sanity/cli';
import {projectId,dataset,apiVersion} from '../sanity/project.js';

const entries = [
  {key:'admission', name:'Admission Form', file:'NDNELC-ADMISSION-FORM-2026.pdf'},
  {key:'health', name:'Health Declaration Form', file:'NDNELC-HEALTH-DECLARATION-FORM-2026.pdf'},
  {key:'transport', name:'Transport Form', file:'NDNELC-TRANSPORT-FORM-2026.pdf'},
  {key:'pickup', name:'Authorized Pick Up Form', file:'NDNELC-AUTHORIZED-PICK-UP-FORM-2026.pdf'},
];
const client=getCliClient({apiVersion}).withConfig({projectId,dataset,useCdn:false,perspective:'raw'});
const docs=await client.fetch('*[_id in ["nurserySettings","drafts.nurserySettings"]]');
assert.ok(docs.some(doc=>doc._id==='nurserySettings'),'Missing settings');
for(const entry of entries){
  const bytes=await fs.readFile(new URL(`../public/forms/${entry.file}`,import.meta.url));
  assert.equal(bytes.subarray(0,5).toString(),'%PDF-',entry.file);
}
console.log(`Prepared ${entries.map(entry=>entry.name).join(' ? ')} across ${docs.length} settings documents.`);
if(process.argv.includes('--write')){
  await fs.mkdir('.photo-review/backups',{recursive:true});
  await fs.writeFile(`.photo-review/backups/admission-forms-${Date.now()}.json`,JSON.stringify(docs,null,2));
  const forms=[];
  for(const entry of entries){
    const bytes=await fs.readFile(new URL(`../public/forms/${entry.file}`,import.meta.url));
    const asset=await client.assets.upload('file',bytes,{filename:entry.file,contentType:'application/pdf'});
    forms.push({_key:entry.key,_type:'admissionForm',name:entry.name,document:{_type:'file',asset:{_type:'reference',_ref:asset._id}}});
  }
  let tx=client.transaction();
  for(const doc of docs)tx=tx.patch(doc._id,p=>p.ifRevisionId(doc._rev).set({forms}));
  await tx.commit();
  for(const doc of docs)assert.deepEqual((await client.getDocument(doc._id)).forms,forms);
  console.log('Verified all four PDFs and their display order in Sanity. Other settings preserved.');
}else console.log('Dry run. Add --write to upload and apply.');
