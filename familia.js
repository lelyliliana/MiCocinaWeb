'use strict';
const $ = id => document.getElementById(id);
const tabs = ['Recetas','Ingredientes','Técnicas'];
let catalog = {recipes:[],ingredients:[],guides:[]}, byId = new Map(), recipeById = new Map();
let view = 'Recetas', page = 0, ingredientFilter = null, loading = false;
const deck = createCardDeck(render);
const toolbar = createToolbar(deck);
function el(tag, text, parent, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  if (parent) parent.append(node);
  return node;
}
function field(parent, text, type = 'text', value = '') {
  const label = el('label',text,parent);
  const input = el('input',null,label);
  input.type = type; input.value = value;
  return input;
}
function list(parent, title, items, ordered = false) {
  if (!items?.length) return;
  el('h3',title,parent);
  const node = el(ordered ? 'ol' : 'ul',null,parent);
  items.forEach(item => el('li',item,node));
}
function artwork(item,parent,kind) {
  const art = Kitchen.illustrationFor(catalog.illustrations,kind,item);
  if (!art) return false;
  const {key,alt} = art;
  const figure = el('figure',null,parent,'artwork'); figure.dataset.illustration = key;
  const image = el('img',null,figure); image.width = 768; image.height = 512;
  image.alt = alt;
  image.loading = 'lazy'; image.decoding = 'async'; image.onerror = () => {
    if (figure.querySelector('.image-retry')) return;
    const retry = button('Reintentar imagen',figure,() => {
      retry.remove();
      image.src = 'img/'+key+'.svg?retry='+Date.now();
    },{secondary:true});
    retry.classList.add('image-retry');
  };
  el('figcaption','Ilustración IA · '+(kind === 'recipes' ? 'receta' : kind === 'guides' ? 'técnica' : 'ingrediente'),figure);
  image.src = 'img/'+key+'.svg';
  return true;
}
function showIngredient(id) {
  const ingredient = byId.get(id); if (!ingredient) return;
  $('detail-content').replaceChildren(); ingredientCard(ingredient,$('detail-content'));
  if (!$('detail').open) $('detail').showModal();
}
function showRecipe(id) {
  const recipe = recipeById.get(id); if (!recipe) return;
  $('detail-content').replaceChildren(); recipeCard(recipe,$('detail-content'),true);
  if (!$('detail').open) $('detail').showModal();
}
function findRecipes(id) {
  $('detail').close(); navigate('Recetas'); ingredientFilter = id; render();
}
function relatedRecipes(recipe,parent) {
  const related = catalog.recipes.filter(r => r.id !== recipe.id && recipe.variantGroup && r.variantGroup === recipe.variantGroup);
  if (related.length) {
    el('h3','Otras variantes',parent);
    related.forEach(r => button(r.title,parent,() => showRecipe(r.id),{link:true}));
  }
}
function button(text,parent,handler,options={}) {
  const node = el('button',text,parent,options.secondary ? 'secondary' : options.link ? 'link' : '');
  node.type = 'button'; node.onclick = handler; return node;
}
function navigate(next) {
  view = next; deck.reset(); page = 0; ingredientFilter = null;
  $('search').value = $('category').value = $('allergen').value = ''; $('strict').checked = false;
  render();
}
function ingredientCard(ingredient,parent) {
  const card = el('article',null,parent);
  artwork(ingredient,card,'ingredients');
  el('span',ingredient.family,card,'badge'); el('h2',ingredient.name,card); el('p',ingredient.description,card);
  if (ingredient.aliases?.length) el('small','También: '+ingredient.aliases.join(', '),card);
  const details = el('details',null,card); details.dataset.key = 'ingredient-'+ingredient.id;
  el('summary','Selección, conservación y alternativas',details);
  ingredientDetails(ingredient,details);
  howToMake(ingredient.id,card);
  const actions = el('div',null,card,'tools');
  button('Ver recetas con este ingrediente',actions,() => findRecipes(ingredient.id),{secondary:true});
}
function recipeCard(recipe,parent,open = false) {
  const card = el('article',null,parent);
  const illustrated = artwork(recipe,card,'recipes');
  el('span',recipe.category,card,'badge');
  if (recipe.personal) el('span','Mi receta',card,'badge');
  if (recipe.totalMinutes) el('span',Kitchen.duration(recipe.totalMinutes)+' en total',card,'badge');
  el('h2',recipe.title,card);
  if (!illustrated) {
    const names = [...new Set(recipe.ingredients.filter(i => !i.optional).map(i => i.name))];
    if (names.length) el('p',names.slice(0,4).join(' · ')+(names.length > 4 ? '…' : ''),card,'muted');
  }
  const details = el('details',null,card); details.open = open; details.dataset.key = 'recipe-'+recipe.id;
  el('summary','Ingredientes y preparación',details);
  const base = Number(recipe.servings);
  const portions = field(details,'Porciones'+(recipe.servingUnit ? ' ('+recipe.servingUnit+')' : ''),'number',base > 0 ? base : '');
  portions.className = 'quantity-input'; portions.min = '1'; portions.max = '100'; portions.step = '1'; portions.disabled = !(base > 0);
  if (recipe.servingsOrigin === 'estimated') el('small','El número de porciones es aproximado.',details);
  if (recipe.sourceYield) el('p','Rinde aproximadamente '+recipe.sourceYield,details);
  const factor = () => { const n = Number(portions.value); return base > 0 && Number.isInteger(n) && n >= 1 && n <= 100 ? n/base : 1; };
  const ingredientList = el('ul',null,details,'ingredient-list');
  function drawQuantities() {
    ingredientList.replaceChildren();
    for (const ingredient of recipe.ingredients) {
      const row = el('li',null,ingredientList);
      const [prefix,name] = Kitchen.ingredientLine(ingredient,factor());
      row.append(document.createTextNode(prefix));
      button(name,row,() => showIngredient(ingredient.canonicalId),{link:true});
      ingredientTechnique(ingredient,row);
      if (ingredient.quantityOrigin === 'estimated') el('small',' (cantidad estimada)',row);
      if (ingredient.optional) el('small',' · opcional',row);
      if (ingredient.addAtServing) el('small',' · añadir al servir',row);
      if (ingredient.note) el('small',' · '+ingredient.note,row);
      if (ingredient.recipeId || ingredient.canonicalId==='guacamole') howToMake(ingredient.canonicalId,row,ingredient.recipeId);
    }
  }
  const preparation = [];
  for (const [key,label,suffix] of [['method','Método',''],['temperatureC','Temperatura',' °C'],['cookMinutes','Cocción',' min'],['cookSeconds','Cocción',' s'],['restMinutes','Reposo',' min'],['panSize','Molde',''],['jarMl','Frasco',' ml']]) {
    if (recipe[key] != null) preparation.push(label+': '+Kitchen.cookingValue(key,recipe[key],suffix));
  }
  if (preparation.length) el('p',preparation.join(' · '),details,'notice');
  preparationList(details,'Preparación',recipe.steps); preparationList(details,'Montaje por capas',recipe.layers);
  techniqueLinks(recipe,details);
  for (const key of ['cookNote','sweetenerNote','jarCapacityNote','reviewNote']) if (recipe[key]) {
    el('p',recipe[key],details,'notice');
  }
  if (recipe.allergenProfile) {
    const p = recipe.allergenProfile;
    el('h3','Alérgenos',details);
    el('p',Kitchen.allergenText(p),details);
  }
  relatedRecipes(recipe,details);
  const portionNotice = el('p','',details,'notice'); portionNotice.hidden = true;
  portions.oninput = () => {
    const valid = portions.checkValidity() && portions.value !== '';
    portionNotice.hidden = valid;
    portionNotice.textContent = 'Indica entre 1 y 100 porciones. Mientras tanto se muestran las cantidades originales.';
    drawQuantities();
  };
  drawQuantities();
}
function render() {
  const open = new Set([...document.querySelectorAll('#results details[open][data-key]')].map(node => node.dataset.key));
  const parent = $('results'); parent.replaceChildren(); $('nav').replaceChildren();
  tabs.forEach(tab => { const item = button(tab,$('nav'),() => navigate(tab),{secondary:true}); if (tab === view) item.setAttribute('aria-current','page'); });
  $('categoryLabel').hidden = $('allergenLabel').hidden = $('strictLabel').hidden = view !== 'Recetas';
  $('filters').hidden = !catalog.recipes.length;
  toolbar.update(view);
  techniqueFilters(view);
  if (!catalog.recipes.length) return;
  if (view === 'Técnicas') return guidesView(parent);
  let rows, draw;
  if (view === 'Ingredientes') {
    const query = Kitchen.norm($('search').value);
    rows = catalog.ingredients.filter(i => Kitchen.norm([i.name,i.family,...(i.aliases || [])].join(' ')).includes(query));
    const exact = rows.findIndex(item => Kitchen.norm(item.name) === query);
    if (exact > 0) rows.unshift(rows.splice(exact,1)[0]);
    draw = ingredientCard;
  } else {
    rows = catalog.recipes.filter(recipe => Kitchen.allergenAllowed(recipe,$('allergen').value,$('strict').checked)
      && (!$('category').value || recipe.category === $('category').value)
      && (!ingredientFilter || recipe.ingredients.some(i => i.canonicalId === ingredientFilter))
      && Kitchen.searchRecipe(recipe,$('search').value,byId));
    componentFirst(rows,$('search').value);
    draw = recipeCard;
    if (ingredientFilter) {
      el('p','Recetas con '+byId.get(ingredientFilter)?.name,parent);
      button('Quitar filtro de ingrediente',parent,() => { ingredientFilter = null; deck.reset(); page = 0; render(); },{secondary:true});
    }
    if ($('allergen').value) el('p','Este filtro no garantiza seguridad frente a alergias. Comprueba etiquetas y contaminación cruzada.',parent,'notice');
  }
  if (!rows.length) el('p','No hay resultados. Prueba otra búsqueda o cambia los filtros.',parent,'empty');
  deck.show(parent,rows,draw,{label:view,limit:(page+1)*24,more:() => { page++; render(); }});
  parent.querySelectorAll('details[data-key]').forEach(node => { if (open.has(node.dataset.key)) node.open = true; });
}
async function init() {
  if (loading) return;
  const app = $('application');
  if (!catalog.recipes.length) app.dataset.start = 'loading';
  loading = true; $('status').classList.remove('idle'); $('reload').disabled = true; $('status').dataset.error = 'false';
  $('status').textContent = 'Abriendo el recetario…'; $('results').setAttribute('aria-busy','true');
  try {
    const response = await fetch('catalogo.json');
    if (!response.ok) throw new Error('Catálogo inaccesible');
    const loaded = await response.json();
    if (!loaded?.recipes?.length) throw new Error('Catálogo vacío');
    catalog = loaded; catalog.guides ||= [];
    byId = new Map(catalog.ingredients.map(i => [i.id,i])); recipeById = new Map(catalog.recipes.map(r => [r.id,r]));
    const category = $('category').value, allergen = $('allergen').value;
    $('category').replaceChildren(); el('option','Todas',$('category')).value = '';
    [...new Set(catalog.recipes.map(r=>r.category))].sort().forEach(value=>{el('option',value,$('category')).value=value;});
    $('category').value = category;
    $('allergen').replaceChildren(); el('option','No excluir',$('allergen')).value = '';
    [...new Set(catalog.recipes.flatMap(r=>[...(r.allergenProfile?.knownIds || []),...(r.allergenProfile?.possibleIds || [])]))].sort().forEach(value=>{el('option',Kitchen.allergenName(value),$('allergen')).value=value;});
    $('allergen').value = allergen;
    $('detail').close(); render(); $('status').textContent = 'El recetario familiar está listo.'; $('status').classList.add('idle');
    delete app.dataset.start;
  } catch (_) {
    catalog = {recipes:[],ingredients:[],guides:[]}; byId.clear(); recipeById.clear();
    $('detail').close(); $('detail-content').replaceChildren(); render();
    app.dataset.start = 'error';
    $('status').dataset.error = 'true';
    $('status').textContent = 'No se pudo abrir el recetario. Comprueba tu conexión y vuelve a intentarlo con «Recargar recetario».';
  } finally { loading = false; $('reload').disabled = false; $('results').setAttribute('aria-busy','false'); }
}
$('search').oninput = $('category').onchange = $('allergen').onchange = $('strict').onchange = () => { deck.reset(); page = 0; render(); };
$('retryOpen').onclick = $('reload').onclick = init;
$('close-detail').onclick = () => $('detail').close();
$('backToTop').onclick = () => {
  $('appHeading').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
};
new IntersectionObserver(([entry]) => {
  $('backToTop').hidden = entry.isIntersecting || entry.boundingClientRect.bottom > 0;
}).observe($('appHeader'));
init();
