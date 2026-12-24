'use strict';
// Solo los metadatos se sirven desde Pages. Los datos de cuenta y de la edición
// son independientes. Una sesión de Google por sí sola no concede la edición.
let completeEdition=false, onlySample=false, publicVersion=null, accessError=false;
const premiumViews=new Map([['Menú','Menu'],['Mis bowls','Bowls'],['Compras','Compras']]);
function openEdition(){
  $('sections').setAttribute('aria-expanded','false');
  $('editionLogin').hidden=!!owner;
  $('checkEdition').hidden=!owner;
  $('editionState').textContent=accessError?'No se pudo comprobar el acceso. Revisa la conexión y vuelve a intentarlo.':
    owner?'Esta cuenta tiene la selección gratuita.':'Si ya tienes acceso, entra con tu cuenta de Google.';
  $('editionDialog').showModal();
}
function bindEdition(){
$('moreEdition').onclick=openEdition;
$('editionClose').onclick=()=>$('editionDialog').close();
$('editionLogin').onclick=async()=>{
  $('editionDialog').close();
  for(const m of document.querySelectorAll('dialog[open]')) m.close();
  await askLogin();
};
$('checkEdition').onclick=()=>{
  for(const m of document.querySelectorAll('dialog[open]')) m.close();
  $('reload').click();
};
$('onlySample').onclick=()=>{
  onlySample=!onlySample;deck.reset();page=0;render();
};
}
function editionTools(){
  $('edition').hidden=!catalog.recipes.length;
  $('moreEdition').hidden=completeEdition;
  $('onlySample').hidden=completeEdition || !['Recetas','Técnicas','Favoritos'].includes(view);
  $('onlySample').setAttribute('aria-pressed',String(onlySample));
  $('onlySample').textContent=onlySample?'Ver todas':'Solo gratis';
  $('editionBadge').textContent=completeEdition?'Acceso completo · 1.268 recetas':accessError?'Acceso sin verificar':
    view==='Técnicas'?'5 técnicas gratis':'60 recetas gratis';
  $('moreEdition').textContent=accessError?'Revisar acceso':'Acceso completo';
}
function lockedPreview(item,parent,kind){
  const card=el('article',null,parent,'previewCard');
  card.onclick=event=>{if(!event.target.closest('button,a,input,details'))openEdition()};
  artwork(item,card,kind);
  el('span',item.category,card,'badge');
  el('h2',item.title,card);
  const trigger=button('Ver acceso completo',card,openEdition);
  trigger.classList.add('locked');
  trigger.setAttribute('aria-label','Ver acceso completo para '+item.title);
  if(kind==='recipes'){
    const favorite=state.Favoritos.some(x=>x.id===item.id);
    button(favorite?'♥ En favoritos':'♡ Guardar favorita',card,async()=>{
      if(await save('Favoritos',favorite?state.Favoritos.filter(x=>x.id!==item.id):[...state.Favoritos,{id:item.id}])) {
        $('detail').close();render();
      }
    },{write:true,secondary:true});
    const note=state.Notas.find(n=>n.id===item.id);
    if(note) el('p','Mi nota · '+note.text,card,'notice');
  }
}
function previewCatalog(data){
  if(data.edition!=='familiar1'||data.sample?.length!==60||data.recipes.length!==1268||data.guides.length!==36)throw Error('Recarga la página para actualizar Mi Cocina.');
  const names=new Map(data.ingredients.map(x=>[x.id,x.name]));
  for(const r of data.recipes) if(r.locked){
    for(const x of r.ingredients)x.name=names.get(x.canonicalId)||'';
  }
  publicVersion=data;completeEdition=false;accessError=false;
  return {...data};
}
async function editionFor(uid){
  try{
    const bytes=await cloud.edition(uid);
    if(!bytes)return {data:publicVersion};
    const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
    if(digest!==publicVersion.digest)throw Error('Versión incorrecta');
    const full=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
    const data={...publicVersion};
    for(const key of ['recipes','guides']){
      const details=new Map(full[key].map(x=>[x.id,x]));
      data[key]=publicVersion[key].map(x=>x.locked?details.get(x.id):x);
      if(data[key].some(x=>!x?.steps?.length||x.locked))throw Error('Catálogo incompleto');
    }
    return {data,full:true};
  }catch{return {data:publicVersion,error:true}}
}
function applyEdition(result){
  accessError=!!result.error;
  completeEdition=!!result.full;
  if(completeEdition)onlySample=false;
  baseCatalog={...result.data};
  baseRecipes=baseCatalog.recipes;
  catalog={...baseCatalog,plans:catalog.plans};
}
// Las listas previas a esta edición se conservan incluso si referencian fichas retiradas.
function savedPlanView(parent,table){
  const section=el('section',null,parent,'planIntro');
  el('h2',view,section);
  el('p',({Menu:'Organiza las comidas de cada día y ajusta las porciones para tu familia.',Compras:'Genera tu lista con lo que te falta para cocinar.',Bowls:'Combina los ingredientes de tus bowls y guárdalos para otra ocasión.'})[table],section);
  button('Ver acceso completo',section,openEdition).classList.add('locked');
  const items=state[table];
  if(!items.length)return;
  el('h3','Lo que ya tenías guardado',section);
  const name=id=>byId.get(id)?.name||id;
  const list=el('ul',null,section);
  for(const x of items){
    const label=table==='Menu'?[x.date,x.meal,recipeById.get(x.recipeId)?.title||'Ficha retirada',x.servings+' porciones'].join(' · '):
      table==='Bowls'?x.title+' · '+x.ingredients.map(i=>[i.quantity,i.unit,name(i.canonicalId)].join(' ')).join(', '):
      [x.checked?'✓':'○',x.quantity,x.unit,name(x.ingredientId||x.id)].join(' ');
    el('li',label,list);
  }
}
function exportMyKitchen(){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
  link.download='Mi-Cocina-mis-datos.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);
}
