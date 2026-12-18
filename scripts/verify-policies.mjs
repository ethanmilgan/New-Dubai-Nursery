import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {projectId,dataset,apiVersion} from '../sanity/project.js';
import {defaultPolicy} from '../content/policies.js';
const query='*[_id == "nurserySettings"][0]{policies{academicYear,"url":document.asset->url}}';
const response=await fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?perspective=published&query=${encodeURIComponent(query)}`);
assert.equal(response.status,200);
const {result}=await response.json();
assert.ok(result.policies.academicYear);
const pdf=await fetch(result.policies.url);
assert.equal(pdf.status,200);
assert.match(pdf.headers.get('content-type'),/application\/pdf/);
const bytes=Buffer.from(await pdf.arrayBuffer());
assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
if(process.argv.includes('--check-import'))assert.deepEqual(bytes,await fs.readFile(`public${defaultPolicy.url}`));
for(const route of ['', 'about', 'curriculum', 'admissions', 'contact', 'policies']){
 const html=await fs.readFile(`out/${route ? route+'/' : ''}index.html`,'utf8');
 assert.match(html,/<footer[\s\S]*href="\/policies\/?"/,'Footer policy link missing');
 if(route==='admissions')assert.ok(html.indexOf('href="/policies"')<html.indexOf('<footer'),'Admissions policy link missing');
 if(route==='policies'){
  assert.ok(html.includes(`href="${result.policies.url}"`),'Policy PDF link missing');
  assert.ok(html.includes(result.policies.academicYear),'Academic year missing');
 }
}
console.log('Verified published policy PDF, academic year, dedicated page, Admissions link and all six footer links.');
