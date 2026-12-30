import test from 'node:test';
import assert from 'node:assert/strict';
import {cases,getCase} from './cases.js';
test('seven named case studies are present',()=>{
  assert.deepEqual(cases.map(c=>c.id),['helpdesk','netpulse','fintrack','sprintboard','drive','api-studio','algolab']);
});
test('unique ids, numbers and valid links',()=>{
  assert.equal(new Set(cases.map(c=>c.id)).size,cases.length);
  assert.equal(new Set(cases.map(c=>c.number)).size,cases.length);
  for(const c of cases){
    assert.equal(new URL(c.demo).protocol,'https:');
    assert.equal(c.sources.length,3);
    for(const s of c.sources) assert.ok(s.url.startsWith('https://github.com/traprex/'+c.repo+'/blob/main/'));
  }
});
test('architecture and scope are described for every project',()=>{
  for(const c of cases){
    assert.equal(c.arch.length,4);
    assert.equal(c.decisions.length,3);
    assert.ok(c.validation.length>40);
    assert.ok(c.limits.length>=3);
    for(const n of c.arch) for(const k of ['name','tech','type','detail']) assert.ok(typeof n[k]==='string'&&n[k].length);
  }
});
test('each project includes two selectable flows and interview prompts',()=>{
  for(const c of cases){
    assert.equal(c.scenarios.length,2);assert.equal(c.questions.length,2);
    for(const s of c.scenarios){
      assert.ok(s.steps.length>=3);
      for(const step of s.steps) for(const k of ['title','input','output','rule','status']) assert.ok(typeof step[k]==='string'&&step[k].length);
    }
  }
});
test('all projects include honest limitations, no production claim',()=>{
  assert.match(getCase('helpdesk').limits.join(' '),/fictícios/);
  assert.match(getCase('netpulse').limits.join(' '),/sem API/);
  assert.match(getCase('sprintboard').limits.join(' '),/PostgreSQL e Docker/);
  assert.match(getCase('drive').limits.join(' '),/não é sincronização/);
  assert.match(getCase('api-studio').limits.join(' '),/CORS/);
  assert.match(getCase('algolab').limits.join(' '),/não à remoção visual/);
});
test('invalid routes safely default to HelpDesk',()=>{
  assert.equal(getCase('netpulse').title,'NetPulse');
  assert.equal(getCase('does-not-exist').id,'helpdesk');
});
