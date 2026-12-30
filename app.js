import {cases,getCase} from './cases.js';
const $ = id=>document.getElementById(id);
const panels=['architecture','flow','decisions','interview'];
const tabs=[...document.querySelectorAll('[role=tab]')];
let project=cases[0], panel='architecture', nodeIndex=0, scenarioIndex=0, stepIndex=0;
const setText=(id,value)=>{$(id).textContent=value;};
const create=(tag,text='',className='')=>{const el=document.createElement(tag);if(text)el.textContent=text;if(className)el.className=className;return el;};
function setRoute(id,panelId,replace=false) {
  const hash='#'+id+(panelId==='architecture'?'':'/'+panelId);
  if(location.hash!==hash){
    if(replace){history.replaceState(null,'',hash);}
    else{history.pushState(null,'',hash);}
  }
}
function readRoute(){
  const [id,tab] = location.hash.slice(1).split('/');
  const chosen=getCase(id);
  const nextPanel=panels.includes(tab)?tab:'architecture';
  selectProject(chosen.id,nextPanel,false);
  setRoute(chosen.id,nextPanel,true);
}

function makeProjectList(){
  const nav=$('project-list');
  cases.forEach(entry=>{
    const button=create('button','','project-button');
    button.type='button';button.dataset.project=entry.id;button.setAttribute('aria-pressed','false');
    button.style.setProperty('--project-color',entry.accent);
    const num=create('span',entry.number,'project-icon'),txt=create('span',entry.title),sub=create('small',entry.short);
    txt.append(sub);button.append(num,txt,create('span','›','arrow'));
    button.addEventListener('click',()=>{selectProject(entry.id,'architecture',true);});
    nav.append(button);
  });
}
function selectProject(id,nextPanel='architecture',write=true){
  const next=getCase(id);
  if(next.id!==project.id){nodeIndex=0;scenarioIndex=0;stepIndex=0;}
  project=next;
  document.documentElement.style.setProperty('--accent',project.accent);
  document.querySelectorAll('.project-button').forEach(button=>{
    const active=button.dataset.project===project.id;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
  });
  setText('case-index',project.number+' / 07');setText('case-domain',project.domain);
  const mode=$('case-mode');mode.replaceChildren(create('span','','pulse'),document.createTextNode(project.mode));
  setText('case-title',project.title);setText('case-headline',project.headline);setText('case-summary',project.summary);setText('case-emblem',project.number);
  $('case-stack').replaceChildren(...project.stack.map(s=>create('span',s)));
  $('demo').href=project.demo;$('repo').href='https://github.com/traprex/'+project.repo;setText('demo-hint',project.demoHint);
  setText('problem',project.problem);setText('challenge',project.challenge);
  drawArchitecture();drawFlow();drawDecisions();drawQuestions();drawSources();
  selectPanel(nextPanel,false);if(write)setRoute(project.id,nextPanel);
}
function selectPanel(name,write=true){
  panel=panels.includes(name)?name:'architecture';
  for(const tab of tabs){
    const active=tab.dataset.panel===panel;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
    $(tab.getAttribute('aria-controls')).hidden=!active;
  }
  if(write)setRoute(project.id,panel);
}
tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>selectPanel(tab.dataset.panel));
  tab.addEventListener('keydown',e=>{
    let next=null;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;
    if(next!==null){e.preventDefault();tabs[next].focus();selectPanel(tabs[next].dataset.panel);}
  });
});
document.querySelectorAll('[data-jump]').forEach(btn=>btn.addEventListener('click',()=>{selectPanel(btn.dataset.jump);$('tab-'+btn.dataset.jump).focus();}));

function drawArchitecture(){
  const arch=$('architecture');arch.replaceChildren();
  project.arch.forEach((node,i)=>{
    if(i>0){const edge=create('span','→','edge');edge.setAttribute('aria-hidden','true');arch.append(edge);}
    const button=create('button','','node');button.type='button';
    button.setAttribute('aria-pressed',String(nodeIndex===i));
    if(nodeIndex===i)button.classList.add('active');
    button.append(create('span',String(i+1).padStart(2,'0'),'node-num'),create('span',node.type,'node-type'),create('strong',node.name),create('small',node.tech));
    button.addEventListener('click',()=>{nodeIndex=i;drawNodeDetail();arch.querySelectorAll('.node').forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',String(j===i));});});
    arch.append(button);
  });drawNodeDetail();
}
function drawNodeDetail(){
  const n=project.arch[nodeIndex];setText('node-type',n.type);setText('node-name',n.name);setText('node-tech',n.tech);setText('node-detail',n.detail);
}
function drawFlow(){
  $('scenarios').replaceChildren();
  project.scenarios.forEach((s,i)=>{
    const button=create('button',s.name,'scenario'+(scenarioIndex===i?' active':''));
    button.type='button';button.setAttribute('aria-pressed',String(i===scenarioIndex));
    button.addEventListener('click',()=>{scenarioIndex=i;stepIndex=0;drawScenario();$('scenarios').querySelectorAll('.scenario').forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',String(j===i));});});
    $('scenarios').append(button);
  });drawScenario();
}
function drawScenario(){
  const s=project.scenarios[scenarioIndex];
  setText('scenario-goal',s.goal);
  $('timeline').replaceChildren();
  s.steps.forEach((step,i)=>{
    const btn=create('button','','timeline-button');btn.type='button';btn.append(create('strong',String(i+1).padStart(2,'0')),create('span',step.title));
    btn.addEventListener('click',()=>{stepIndex=i;drawStep();});$('timeline').append(btn);
  });drawStep();
}
function drawStep(){
  const s=project.scenarios[scenarioIndex];const current=s.steps[stepIndex];
  $('timeline').querySelectorAll('button').forEach((button,i)=>{
    button.classList.toggle('active',i===stepIndex);button.classList.toggle('past',i<stepIndex);
    if(i===stepIndex)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
  });
  setText('step-label',`ETAPA ${String(stepIndex+1).padStart(2,'0')}`);
  setText('step-status',current.status);setText('step-title',current.title);setText('step-input',current.input);setText('step-output',current.output);setText('step-rule',current.rule);
  setText('step-count',`${stepIndex+1} de ${s.steps.length}`);$('previous').disabled=stepIndex===0;$('restart').disabled=stepIndex===0;$('next').disabled=stepIndex===s.steps.length-1;
}
$('previous').addEventListener('click',()=>{if(stepIndex>0){stepIndex--;drawStep();}});
$('restart').addEventListener('click',()=>{stepIndex=0;drawStep();});
$('next').addEventListener('click',()=>{if(stepIndex<project.scenarios[scenarioIndex].steps.length-1){stepIndex++;drawStep();}});

function drawDecisions(){
  const container=$('decisions');container.replaceChildren();
  for(const decision of project.decisions){
    const block=create('article','','decision');block.append(create('h4',decision.title));
    const row=create('div','','decision-grid');
    const why=create('div');why.append(create('div','MOTIVO','kicker'),create('p',decision.why));
    const trade=create('div');trade.append(create('div','TRADE-OFF','kicker'),create('p',decision.trade));
    row.append(why,trade);block.append(row);container.append(block);
  }
  setText('validation',project.validation);$('limits').replaceChildren(...project.limits.map(l=>create('li',l)));
}
function drawQuestions(){
  $('questions').replaceChildren();
  for(const question of project.questions){
    const qa=create('details','','qa');qa.append(create('summary',question.q),create('p',question.a));$('questions').append(qa);
  }
}
function drawSources(){
  $('sources').replaceChildren();
  for(const link of project.sources){
    const a=create('a',link.label,'source-link');a.href=link.url;a.target='_blank';a.rel='noopener noreferrer';a.append(create('span','↗'));$('sources').append(a);
  }
}
makeProjectList();readRoute();
window.addEventListener('popstate',readRoute);
window.addEventListener('hashchange',readRoute);
