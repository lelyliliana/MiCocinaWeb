
'use strict';
const $ = id => document.getElementById(id);
const tables = ['Despensa','Compras','Menu','Favoritos','Notas','Bowls','Recetas'];
const tabs = ['Recetas','Favoritos','Ingredientes','Despensa','Puedo preparar','Compras','Menú','Mis bowls','Técnicas'];
let catalog = {recipes:[],ingredients:[],guides:[],plans:[]}, byId = new Map(), recipeById = new Map();
let baseRecipes = [];
let state = Object.fromEntries(tables.map(name => [name,[]]));
let revisions = {}, ready = false, saving = false, loading = false, view = 'Recetas', page = 0, ingredientFilter = null;
let selectedWeek = Kitchen.weekStart(), menuDraft = {date:Kitchen.dateString(new Date()),meal:'Almuerzo',recipeId:'',servings:2};
let bowlDraft = {title:'',ingredients:[]};
const noteDrafts = new Map();
const deck = createCardDeck(render, recordCard);
const exclusions = createIngredientFilter();
const toolbar = createToolbar(deck);
const culinaryJokes = [
  'Compilo código, pero el arroz todavía está en fase de pruebas.',
  'No soy chef. Solo una ingeniera que convirtió el hambre en un proyecto de software.',
  'Si algo sale mal, no se quemó: encontramos un bug culinario.',
  'Sé depurar código. Depurar una sopa con exceso de sal es otra historia.',
  'Mi ingrediente secreto: seguir el algoritmo y esperar que no lance una excepción.',
  'Recetas en producción. Talento culinario en versión beta.',
  'El código funciona. La cocina depende de si leí toda la receta.',
  'Si la receta falla, hacemos un rollback y pedimos comida.'
];
let jokeNumber = 0;
// El recetario es la primera pantalla, también al abrir enlaces de colección.
// Solo se añade una entrada al avanzar en el carrusel.
const FIRST = 1, BROWSING = 2;
let lastCard = 0, returningToFirst = false;
const level = () => history.state?.miCocina ?? FIRST;
history.replaceState({...history.state, miCocina: FIRST},'');
function recordCard(position) {
  if (position > 0) {
    lastCard = position;
    if (level() === FIRST) history.pushState({miCocina: BROWSING},'');
  } else if (level() === BROWSING && !returningToFirst) {
    // También puede regresarse con Anterior o cambiando un filtro.
    returningToFirst = true;
    history.back();
  }
}
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('popstate', event => {
  const target = event.state?.miCocina;
  const resetByUser = returningToFirst;
  returningToFirst = false;
  if (target === undefined || !catalog.recipes.length) return;
  // Un filtro o el botón Anterior ya mostraron la primera ficha. Mantén el foco.
  if (target === FIRST && resetByUser) {
    if (deck.position > 0) recordCard(deck.position);
    return;
  }
  // Algunos navegadores recorren el historial antes de cerrar el diálogo nativo.
  const modal = document.activeElement?.closest('dialog[open]') || document.querySelector('dialog[open]');
  if (modal && target < (deck.position ? BROWSING : FIRST)) {
    if (modal.requestClose) modal.requestClose();
    else if (modal.dispatchEvent(new Event('cancel',{cancelable:true}))) modal.close();
    history.forward();
    return;
  }
  $('sections').setAttribute('aria-expanded','false');
  deck.goTo(target === BROWSING ? lastCard : 0);
  window.scrollTo(0,0);
  $('results').focus({preventScroll:true});
});
function openViewFromAbout(target) {
  if (!catalog.recipes.length || !tabs.includes(target)) return;
  $('about').close();
  if (target !== view) navigate(target);
  window.scrollTo(0,0);
  $('results').focus({preventScroll:true});
}
function returnToHeader() {
  $('appHeading').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
function enableShortcuts() {
  document.querySelectorAll('[data-open-view]').forEach(node => { node.disabled = false; });
}
// Solo se conservan las próximas ilustraciones del carrusel, nunca las fichas ni datos personales.
const upcomingArt = new Map();
function artworkUrl(key) {
  const path = 'img/'+key+'.svg';
  // Usa la misma versión en la precarga y en la ficha para evitar descargas repetidas.
  const version = catalog.illustrations?.assets?.[key]?.version;
  return (key.startsWith('boc-') || key.startsWith('cas-')) && version ? path+'?v='+encodeURIComponent(version) : path;
}
function prepareArtwork(kind, rows, index, direction) {
  const network = navigator.connection;
  const limited = network?.saveData || ['slow-2g','2g'].includes(network?.effectiveType);
  const next = new Set();
  if (!limited && !document.hidden) {
    const step = direction || 1;
    const offsets = network?.effectiveType === '3g' ? [step] : [step,2*step];
    for (const offset of offsets) {
      const item = rows[index+offset];
      const art = item && Kitchen.illustrationFor(catalog.illustrations,kind,item);
      if (art) next.add(art.key);
    }
  }
  for (const key of upcomingArt.keys()) if (!next.has(key)) upcomingArt.delete(key);
  for (const key of next) {
    if (upcomingArt.has(key)) continue;
    const image = new Image();
    image.fetchPriority = 'low';
    image.decoding = 'async';
    upcomingArt.set(key,image);
    image.onerror = () => {
      if (upcomingArt.get(key) === image) upcomingArt.delete(key);
    };
    image.src = artworkUrl(key);
    // Un navegador puede rechazar decode() aunque pueda mostrar el SVG normalmente.
    image.decode?.().catch(() => {});
  }
}
function artwork(item,parent,kind) {
  const art = Kitchen.illustrationFor(catalog.illustrations,kind,item);
  if (!art) return false;
  const {key,alt} = art;
  const figure = el('figure',null,parent,'artwork'); figure.dataset.illustration = key;
  const prepared = upcomingArt.get(key);
  upcomingArt.delete(key);
  const image = prepared || new Image();
  const primary = parent.closest('dialog') || deck.compact || !parent.previousElementSibling;
  image.width = 768; image.height = 512;
  image.alt = alt;
  image.loading = primary ? 'eager' : 'lazy';
  image.fetchPriority = primary ? 'high' : 'auto';
  image.decoding = 'async';
  image.onerror = () => {
    if (figure.querySelector('.image-retry')) return;
    const retry = button('Reintentar imagen',figure,() => {
      retry.remove();
      image.src = 'img/'+key+'.svg?retry='+Date.now();
    },{secondary:true});
    retry.classList.add('image-retry');
  };
  figure.append(image);
  el('figcaption','Ilustración IA · '+(kind === 'recipes' ? 'receta' : kind === 'guides' ? 'técnica' : 'ingrediente'),figure);
  if (!prepared) image.src = artworkUrl(key);
  return true;
}
function el(tag, text, parent, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  if (parent) parent.append(node);
  return node;
}
function button(text, parent, handler, options = {}) {
  const node = el('button',text,parent,options.secondary ? 'secondary' : options.link ? 'link' : '');
  node.type = 'button';
  node.disabled = !!options.disabled || (!!options.write && (!ready || saving));
  if (options.write) node.dataset.write = 'true';
  if (options.disabled) node.dataset.unavailable = 'true';
  node.onclick = handler;
  return node;
}
function field(parent, text, type = 'text', value = '') {
  const label = el('label',text,parent);
  const input = el('input',null,label);
  input.type = type; input.value = value;
  return input;
}
function select(parent, text, options, value = '') {
  const label = el('label',text,parent), input = el('select',null,label);
  input.setAttribute('aria-label',text);
  for (const [id,title] of options) { const option = el('option',title,input); option.value = id; }
  if (value) input.value = value;
  return input;
}
function list(parent, title, items, ordered = false) {
  if (!items?.length) return;
  el('h3',title,parent);
  const node = el(ordered ? 'ol' : 'ul',null,parent);
  items.forEach(item => el('li',item,node));
}
function status(message, error = false) {
  $('status').textContent = message;
  $('status').dataset.error = String(error);
  $('status').classList.toggle('idle',message === 'Tu cocina está lista.');
}
const retired=new Set(["BEB-008", "BEB-009", "BEB-013", "BEB-014", "CAF-012", "VIN-001", "VIN-002", "VIN-003", "VIN-004", "VIN-005", "VIN-006", "VIN-007", "VIN-008", "VIN-009", "VIN-010"]);
const legacyIngredients=[{"id": "mirin", "name": "mirin"}, {"id": "vinagre-de-vino-tinto", "name": "vinagre de vino tinto"}, {"id": "cerveza-rubia", "name": "cerveza rubia"}, {"id": "vino-tinto", "name": "vino tinto seco"}, {"id": "aguardiente", "name": "aguardiente"}, {"id": "ron", "name": "ron"}, {"id": "whisky", "name": "whisky"}, {"id": "kit-para-vino-de-frutas", "name": "kit para vino de frutas"}];
function normalizeRecipe_(item, catalog) {
  const text = (value, max) => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
  const base = catalog.recipes.find(recipe => recipe.id === item.id);
  if ((!base && !retired.has(item.id) && !/^USR-[0-9a-f-]{36}$/i.test(item.id)) || !text(item.title, 150)
      || (item.category!=='Vinos artesanales' && !catalog.recipes.some(recipe => recipe.category === item.category))
      || !Number.isInteger(item.servings) || item.servings < 1 || item.servings > 100)
    throw new Error('Revisa el nombre, la categoría y las porciones de la receta');
  if (!Array.isArray(item.ingredients) || !item.ingredients.length || item.ingredients.length > 60)
    throw new Error('La receta necesita entre 1 y 60 ingredientes');
  if (!Array.isArray(item.steps) || !item.steps.length || item.steps.length > 100 || item.steps.some(step => !text(step, 2000)))
    throw new Error('Añade entre 1 y 100 pasos de preparación (máximo 2.000 caracteres por paso)');
  const result = Object.assign({}, base || {}, {
    id:item.id, title:item.title.trim(), category:item.category, servings:item.servings,
    servingsOrigin:'personal', personal:true, locked:false, kitchenTested:false, nutritionClaimsVerified:false,
    source:base ? 'Adaptación personal.' : 'Receta personal.',
    steps:item.steps.map(step => step.trim())
  });
  const ingredientIndex = new Map(catalog.ingredients.map(ingredient => [ingredient.id, ingredient]));
  result.ingredients = item.ingredients.map(ingredient => {
    const canonical = ingredient && ingredientIndex.get(ingredient.canonicalId);
    if (!canonical || !(ingredient.quantity === null || (typeof ingredient.quantity === 'number'
        && Number.isFinite(ingredient.quantity) && ingredient.quantity > 0 && ingredient.quantity <= 1000000))
        || typeof ingredient.unit !== 'string' || ingredient.unit.length > 40
        || (ingredient.quantity !== null && !ingredient.unit.trim())
        || typeof ingredient.optional !== 'boolean' || typeof ingredient.addAtServing !== 'boolean'
        || (ingredient.note != null && (typeof ingredient.note !== 'string' || ingredient.note.length > 500)))
      throw new Error('Revisa los ingredientes: cantidades positivas y unidad, o cantidad vacía si es al gusto');
    const original = base && base.ingredients.find(i => i.canonicalId === ingredient.canonicalId);
    return Object.assign({}, original || {}, {
      canonicalId:canonical.id, name:original ? original.name : canonical.name,
      quantity:ingredient.quantity, unit:ingredient.unit.trim(), optional:ingredient.optional,
      addAtServing:ingredient.addAtServing, note:(ingredient.note || '').trim(), quantityOrigin:'personal'
    });
  });
  for (const key of ['method','servingUnit','panSize','cookNote','sweetenerNote','jarCapacityNote','reviewNote']) {
    if (item[key] != null && (typeof item[key] !== 'string' || item[key].length > 4000)) throw new Error('Texto de preparación demasiado largo');
    if (item[key] != null) result[key] = item[key].trim();
  }
  for (const [key,max] of [['totalMinutes',10080],['cookMinutes',10080],['cookSeconds',604800],['restMinutes',10080],['temperatureC',500],['jarMl',10000]]) {
    if (key==='cookMinutes' && item[key] && typeof item[key]==='object') {
      const {min,max:upper} = item[key];
      if (![min,upper].every(v=>Number.isFinite(v) && v>=0 && v<=max) || min>upper)
        throw new Error('Intervalo de cocción inválido');
      result[key] = {min,max:upper};
      continue;
    }
    if (item[key] != null && (typeof item[key] !== 'number' || !Number.isFinite(item[key]) || item[key] < 0 || item[key] > max))
      throw new Error('Tiempo, temperatura o capacidad fuera de rango');
    if (Object.prototype.hasOwnProperty.call(item,key)) result[key] = item[key];
  }
  if (item.layers != null) {
    if (!Array.isArray(item.layers) || item.layers.length > 60 || item.layers.some(layer => !text(layer, 1000))) throw new Error('Capas inválidas');
    result.layers = item.layers.map(layer => layer.trim());
  }
  const profiles = result.ingredients.map(i => catalog.ingredientAllergens[i.canonicalId]);
  for (const ingredient of result.ingredients) {
    if (ingredient.recipeId) profiles.push(catalog.recipes.find(r => r.id === ingredient.recipeId)?.allergenProfile);
  }
  if (base && JSON.stringify(base.ingredients.map(i => i.canonicalId).sort()) === JSON.stringify(result.ingredients.map(i => i.canonicalId).sort()))
    profiles.push(base.allergenProfile);
  result.allergenProfile = {
    knownIds:[...new Set(profiles.flatMap(p => p ? p.knownIds : []))].sort(),
    possibleIds:[...new Set(profiles.flatMap(p => p ? p.possibleIds : []))].sort(),
    unknownAdditional:true, safeForAllergy:false
  };
  return result;
}

function validateItems_(name, items, personalRecipes = []) {
  if (!tables.includes(name) || !Array.isArray(items) || items.length > 2000)
    throw new Error('Datos inválidos');
  const ids = new Set();
  const validText = (value, max) => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
  const validAmount = value => value == null || (typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1000000);
  const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
  const catalog = {recipes:baseRecipes,ingredients:baseCatalog.ingredients.concat(legacyIngredients),ingredientAllergens:baseCatalog.ingredientAllergens};
  const ingredientIds = new Set(catalog.ingredients.map(i => i.id));
  const recipeIds = new Set([...catalog.recipes, ...personalRecipes].map(r => r.id).concat([...retired]));
  return items.map(item => {
    if (!item || !validText(item.id, 500) || /^[=+@\-\t\r\n]/.test(item.id) || ids.has(item.id))
      throw new Error('Identificador inválido o repetido');
    ids.add(item.id);
    if (name === 'Recetas') item = normalizeRecipe_(item, catalog);
    if (['Despensa', 'Compras'].includes(name)) {
      if (!ingredientIds.has(item.ingredientId || item.id) || !validAmount(item.quantity)
          || (item.unit != null && (typeof item.unit !== 'string' || item.unit.length > 40))
          || (item.quantity != null && item.quantity > 0 && !validText(item.unit, 40)))
        throw new Error('Ingrediente, cantidad o unidad inválidos');
      if (name === 'Compras' && item.checked != null && typeof item.checked !== 'boolean')
        throw new Error('Estado de compra inválido');
    }
    if (name === 'Menu' && (!validDate(item.date) || !['Desayuno', 'Almuerzo', 'Cena', 'Merienda'].includes(item.meal)
        || !recipeIds.has(item.recipeId) || !Number.isInteger(item.servings) || item.servings < 1 || item.servings > 100))
      throw new Error('Fecha, receta o porciones inválidas');
    if (name === 'Favoritos' && !recipeIds.has(item.id)) throw new Error('Receta inválida');
    if (name === 'Notas' && (!recipeIds.has(item.id) || typeof item.text !== 'string' || item.text.length > 10000))
      throw new Error('Nota inválida (máximo 10.000 caracteres)');
    if (name === 'Bowls') {
      if (!validText(item.title, 150) || !Array.isArray(item.ingredients) || !item.ingredients.length || item.ingredients.length > 30)
        throw new Error('El bowl debe tener nombre e ingredientes');
      for (const i of item.ingredients) {
        if (!ingredientIds.has(i.canonicalId) || !validAmount(i.quantity) || !validText(i.unit, 40)
            || !validText(i.role, 40)) throw new Error('Componente del bowl inválido');
      }
    }
    const json = JSON.stringify(item);
    if (json.length > 45000) throw new Error('Registro demasiado grande');
    return [item.id, json];
  });
}

let owner=null, baseCatalog, cloud, stopWatchingSession;
function clearPersonalView(){
  stopWatchingSession?.();
  owner=null;
  document.body.hidden=true;
  location.reload();
}
function accountLabel(){
  // Si otra pestaña cierra la sesión o cambia de cuenta, descarta la vista privada.
  stopWatchingSession?.();
  stopWatchingSession=owner && cloud.watchSession?.(user=>{
    if(owner && user?.uid!==owner.uid) clearPersonalView();
  });
  document.querySelectorAll('.identidad').forEach(n=>n.textContent=owner?'Mi cocina · '+(owner.displayName||'Sesión activa'):'Explora sin iniciar sesión');
  document.querySelectorAll('.acceso').forEach(n=>n.textContent=owner?'Cerrar sesión':'Entrar con Google');
  document.querySelector('.private-badge').textContent=owner?'modo personal':'modo invitado';
}
function validate(name,items,recipes){
  return validateItems_(name,items,recipes).map(([,json])=>JSON.parse(json));
}
async function loadPersonal(){
  if(!owner) return;
  const uid=owner.uid;
  const [pairs,edition]=await Promise.all([Promise.all(tables.map(async name=>[name,await cloud.read(uid,name)])),editionFor(uid)]);
  if(owner?.uid!==uid || (await cloud.session())?.uid!==uid) throw Error('La sesión cambió.');
  applyEdition(edition);
  const loaded=Object.fromEntries(pairs);
  const next={}, versions={};
  for(const name of ['Recetas',...tables.filter(n=>n!=='Recetas')]){
    next[name]=validate(name,loaded[name].items,next.Recetas||[]);
    versions[name]=loaded[name].revision;
  }
  state=next; revisions=versions; refreshRecipes(); ready=true;
}
async function persist(name,items,revision){
  const normalized=validate(name,items,state.Recetas);
  return cloud.write(owner.uid,name,normalized,revision);
}
async function restore(){
  ready=true;
  status('Tu cocina está lista.');
  try {
    const service=await import('./nube.js?v=familia-1');
    owner=await service.session();
    cloud=service;
  } catch {
    status('Puedes consultar el recetario. El acceso con Google no está disponible en este momento.',true);
    return;
  }
  accountLabel();
  if(owner){
    ready=false;
    await loadPersonal();
    status('Tu cocina está lista.');
  }
}
// Solo se muestra un código acotado. Los mensajes del proveedor pueden incluir datos privados.
function loginFailure(error, pending){
  const code = /^auth\/[a-z0-9-]{1,60}$/.test(error?.code) ? error.code :
    error?.name==='SecurityError' ? 'auth/web-storage-unsupported' :
    !cloud ? 'carga' : 'acceso';
  const messages = {
    'auth/popup-blocked':'El navegador bloqueó la ventana de Google. Permite ventanas emergentes para Mi Cocina y vuelve a intentarlo.',
    'auth/popup-closed-by-user':'La ventana de Google se cerró antes de terminar.',
    'auth/cancelled-popup-request':'Se interrumpió la solicitud. Intenta entrar de nuevo.',
    'auth/web-storage-unsupported':'Google no pudo usar el almacenamiento del navegador. Prueba en una pestaña normal.',
    'auth/operation-not-supported-in-this-environment':'Este navegador no admite la ventana de acceso. Abre el enlace en otro navegador.',
    'auth/unauthorized-domain':'Falta habilitar esta dirección en Mi Cocina. Informa a la administradora.',
    'auth/operation-not-allowed':'El acceso con Google está deshabilitado en Mi Cocina. Informa a la administradora.',
    'auth/network-request-failed':'No se pudo conectar con Google. Comprueba tu conexión e inténtalo de nuevo.',
    'auth/too-many-requests':'Hay demasiados intentos. Espera unos minutos antes de volver a entrar.',
    'auth/user-disabled':'Esta cuenta no está habilitada para entrar.',
    'carga':'No se pudo cargar el servicio de acceso. Vuelve a intentarlo.'
  };
  const android = /Android/i.test(navigator.userAgent);
  const alternate = !['auth/unauthorized-domain','auth/operation-not-allowed','auth/user-disabled','auth/too-many-requests'].includes(code);
  $('ayudaIngreso').hidden = !alternate;
  $('abrirChrome').hidden = !android || /Chrome\//.test(navigator.userAgent) || location.hostname!=='lelyliliana.github.io';
  $('consejoIngreso').textContent = 'Si el problema continúa, abre el enlace en otro navegador.' +
    (pending ? ' El cambio sigue en esta pestaña y tendrás que repetirlo si cambias de navegador.' : '');
  return (messages[code] || 'No se completó el acceso con Google. Inténtalo de nuevo.') + ' ('+code+')';
}
$('copiarEnlace').onclick=async()=>{
  const url='https://lelyliliana.com/cocina';
  try {
    await navigator.clipboard.writeText(url);
    $('enlaceCopiado').textContent='Enlace copiado.';
  }catch{ $('enlaceCopiado').textContent=url; }
};
function askLogin(pending=false){
  const dialog=$('ingreso'), submit=$('entrar'), cancel=$('cancelarIngreso'), note=$('avisoIngreso');
  if(dialog.open || loading || saving) return Promise.resolve(false);
  const help=$('ayudaIngreso'), remember=$('recordarSesion');
  help.hidden=true;
  $('enlaceCopiado').textContent='';
  submit.textContent='Continuar con Google';
  note.textContent=pending?'Al entrar se intentará guardar este cambio.':'';
  cancel.textContent=pending?'Seguir sin guardar':'Seguir explorando';
  dialog.showModal();
  return new Promise(resolve=>{
    let done=false;
    function finish(ok){
      if(done)return;
      done=true; dialog.close(); resolve(ok);
    }
    dialog.oncancel=e=>{e.preventDefault();if(!loading) finish(false);};
    cancel.onclick=()=>finish(false);
    submit.onclick=async()=>{
      loading=true; remember.disabled=submit.disabled=cancel.disabled=true; updateControls();
      help.hidden=true;
      $('enlaceCopiado').textContent='';
      note.textContent='Conectando con Google…';
      let ok=false;
      try {
        // Tras un fallo de carga, prepara el módulo y reserva un toque directo para abrir Google.
        if(!cloud){
          const retry=await import('./nube.js?retry='+Date.now());
          owner=await retry.session();
          cloud=retry;
          if(!owner){
            note.textContent='Acceso listo. Pulsa «Continuar con Google».';
            submit.textContent='Continuar con Google';
            return;
          }
        }else{
          owner=await cloud.login(remember.checked);
        }
        ready=false;
        accountLabel();
        await loadPersonal();
        status('Tu cocina está lista.');
        ok=true;
      }catch(e){
        if(owner){
          status('No se pudieron cargar tus datos. Pulsa Recargar datos para reintentar.',true);
        }else{
          note.textContent=loginFailure(e,pending);
          submit.textContent='Reintentar con Google';
          dialog.scrollTop=0;
        }
      }finally{
        loading=false; remember.disabled=submit.disabled=cancel.disabled=false; updateControls();
      }
      if(owner){
        if($('detail').open) $('detail').close();
        render(); finish(ok);
      }
    };
  });
}
document.querySelectorAll('.acceso').forEach(b=>b.onclick=async()=>{
  if(!owner) return askLogin();
  if(loading||saving)return;
  loading=true; updateControls();
  try{
    await cloud.logout();
    if(owner) clearPersonalView();
  }catch{
    loading=false; updateControls(); status('No se pudo cerrar la sesión. Inténtalo de nuevo.',true);
  }
});
function updateControls() {
  document.querySelectorAll('[data-write]').forEach(node => { node.disabled = !ready || saving || node.dataset.unavailable === 'true'; });
  $('reload').disabled = loading || saving;
  document.querySelectorAll('.acceso').forEach(b=>b.disabled = loading || saving);
}
async function save(name, next) {
  if (!completeEdition && ['Menu','Compras','Bowls'].includes(name)) {openEdition(); return false;}
  if (!ready || saving || loading) return false;
  if (!owner) {
    const accepted = await askLogin(true);
    if (!accepted) return false;
    const ids = new Set(state[name].map(x=>x.id));
    if (next.some(x=>ids.has(x.id))) {
      status('Ya existe un registro en tu cuenta. Revisa los datos antes de cambiarlo.',true);
      render(); return false;
    }
    next = [...state[name],...next];
  }
  const snapshot = JSON.parse(JSON.stringify(next));
  saving = true; updateControls(); status('Guardando…');
  try {
    const result = await persist(name,snapshot,revisions[name]);
    state[name] = result.items || snapshot; revisions[name] = result.revision;
    if (name === 'Recetas') refreshRecipes();
    status('Cambios guardados.'); return true;
  } catch (error) {
    // A connection failure can occur after the server has written. Require a fresh snapshot.
    ready = false;
    status('No se pudo confirmar el guardado. '+(error.message || error)+' Usa «Recargar datos» antes de continuar.',true);
    return false;
  } finally { saving = false; updateControls(); }
}
async function saveAndRender(name,next) { if (await save(name,next)) render(); }
function navigate(next) {
  view = next; deck.reset(); page = 0; ingredientFilter = null;
  $('search').value = ''; $('category').value = ''; $('allergen').value = ''; $('strict').checked = false;
  render();
}
// Índice por ingrediente, nunca por coincidencia parcial en el nombre del plato.
// Las preparaciones indicadas en la lista cuentan, las sugerencias de acompañamiento no.
function indexRecipeIngredients(recipes, ingredients) {
  // Algunas alternativas solo aparecen en la nota de la línea de ingrediente.
  const byName = new Map([...ingredients.values()].map(i=>[Kitchen.norm(i.name),i.id]));
  const alternatives = new Map([
    ['romana','lechuga-romana'],['pastusa','papa-pastusa'],['campesino','queso-campesino'],
    ['panela liquida','miel-de-panela'],['usa limon','limon'],['almendras picadas','almendras'],
    ['caldo de pollo bajo en sal','caldo-de-pollo'],['4 cucharadas de azucar para la cantidad original','azucar']
  ]);
  const components = new Map([...recipes.values()].filter(r=>r.component).map(r=>[r.component,r.id]));
  const index = new Map();
  for (const root of recipes.values()) {
    const ids = new Set(), pending = [root], visited = new Set();
    while (pending.length) {
      const r = pending.pop();
      if (!r || visited.has(r.id)) continue;
      visited.add(r.id);
      for (const item of r.ingredients) {
        const id = item.canonicalId;
        ids.add(id);
        const note = Kitchen.norm(item.note);
        if (/\bcon azucar\b/.test(note)) ids.add('azucar');
        for (const option of note.split(/\bo\s+/).slice(1)) {
          const name = option.split(',')[0].trim();
          const alternative = byName.get(name) || alternatives.get(name);
          if (alternative) ids.add(alternative);
        }
        const link = item.recipeId || ingredients.get(id)?.recipeId || components.get(id);
        if (link) pending.push(recipes.get(link));
      }
    }
    index.set(root.id,ids);
  }
  return index;
}

function createIngredientFilter() {
  const modal = $('exclusionDialog'), search = $('exclusionSearch'), list = $('exclusionChoices');
  const only = $('onlyChosen'), apply = $('applyExclusions'), summary = $('activeExclusions');
  let index = new Map(), choices = [], groups = [], active = new Set(), draft = new Set();
  let chosenOnly = false, candidates = [];
  const visibleChecks = [];
  function ingredientLabel(item) {
    if (item.id==='aceite') return 'aceite sin especificar';
    if (item.id==='azucar') return 'azúcar común';
    return item.name;
  }
  function refresh() {
    index = indexRecipeIngredients(recipeById,byId);
    choices = catalog.ingredients.map(i=>({
      label:ingredientLabel(i), ids:[i.id], term:Kitchen.norm([ingredientLabel(i),...(i.aliases || [])].join(' ')), name:Kitchen.norm(i.name)
    })).sort((a,b)=>a.label.localeCompare(b.label,'es'));
    groups = [
      {label:'Aceites', hint:'Oliva, vegetal, coco, ajonjolí, aceite sin especificar y tomates secos en aceite.',
        ids:choices.filter(i=>/\baceite\b/.test(i.name)).map(i=>i.ids[0])},
      {label:'Azúcares', hint:'Azúcar común, morena, de coco y mascabado. La panela y la miel se eligen aparte.',
        ids:choices.filter(i=>/^azucar\b/.test(i.name)).map(i=>i.ids[0])}
    ];
    for (const group of groups) group.term=Kitchen.norm(group.label+' '+group.ids.map(id=>byId.get(id).name).join(' '));
    active = new Set([...active].filter(id=>byId.has(id)));
    if (modal.open) { candidates=matchingRecipes(); drawList(); }
  }
  function allows(recipe, excluded=active) {
    if (!excluded.size) return true;
    for (const id of index.get(recipe.id) || []) if (excluded.has(id)) return false;
    return true;
  }
  function updateChoices() {
    for (const {check,ids} of visibleChecks) {
      const n = ids.filter(id=>draft.has(id)).length;
      check.checked = n === ids.length;
      check.indeterminate = n>0 && n<ids.length;
    }
    const count = candidates.filter(r=>allows(r,draft)).length;
    apply.textContent = count ? 'Ver '+count+(count===1?' receta':' recetas') : 'Aplicar · 0 recetas';
    only.textContent = 'Elegidos ('+draft.size+')';
    only.setAttribute('aria-pressed',String(chosenOnly));
    only.disabled=!draft.size;
    $('clearDraft').disabled=!draft.size;
  }
  function addChoice(item) {
    const row = el('label',null,list,'exclusion-row');
    const check = el('input',null,row); check.type='checkbox'; check.setAttribute('aria-label',item.label);
    const body = el('span',item.label,row);
    if (item.hint) el('small',item.hint,body);
    check.onchange = () => {
      for (const id of item.ids) {
        if (check.checked) draft.add(id);
        else draft.delete(id);
      }
      if (chosenOnly && !draft.size) { resetList(); search.focus(); }
      else if (chosenOnly) {
        const next=row.nextElementSibling || row.previousElementSibling;
        row.remove();
        if (!list.querySelector('input')) drawList();
        else updateChoices();
        (next?.querySelector('input') || only).focus({preventScroll:true});
      } else updateChoices();
    };
    visibleChecks.push({check,ids:item.ids});
  }
  function drawList() {
    const q=Kitchen.norm(search.value), words=q.split(/\s+/);
    const matches = item=>words.every(w=>item.term.includes(w));
    const bulk=chosenOnly?[]:groups.filter(matches);
    const rows=choices.filter(i=>(!chosenOnly || draft.has(i.ids[0])) && matches(i));
    if (q) rows.sort((a,b)=>Number(b.name.startsWith(q))-Number(a.name.startsWith(q)));
    list.replaceChildren(); visibleChecks.length=0;
    if (bulk.length) {
      el('h3','Grupos',list);
      bulk.forEach(addChoice);
    }
    if (rows.length) {
      el('h3',chosenOnly?'Ingredientes elegidos':'Por ingrediente',list);
      rows.forEach(addChoice);
    }
    if (!rows.length && !bulk.length) el('p',chosenOnly?'No hay coincidencias en tu selección.':'Prueba otro nombre de ingrediente.',list);
    list.scrollTop=0;
    updateChoices();
  }
  function resetList() {
    search.value=''; chosenOnly=false; drawList();
  }
  function open() {
    draft=new Set(active); candidates=matchingRecipes(); resetList();
    modal.showModal();
    if (!deck.compact) search.focus();
  }
  function commit(next) {
    active=new Set(next);
    deck.reset(); page=0; render();
  }
  function display(visible) {
    $('editExclusions').hidden=!visible;
    summary.hidden=!visible || !active.size;
    summary.replaceChildren();
    if (summary.hidden) return;
    const remaining = new Set(active), names = [];
    for (const group of groups) {
      if (group.ids.length && group.ids.every(id=>remaining.has(id))) {
        names.push(group.label.toLocaleLowerCase('es'));
        group.ids.forEach(id=>remaining.delete(id));
      }
    }
    for (const id of remaining) names.push(ingredientLabel(byId.get(id)));
    const label='Excluidos · '+names.slice(0,3).join(', ')+(names.length>3?' y '+(names.length-3)+' más':'');
    const edit=button(label,summary,open,{secondary:true});
    edit.setAttribute('aria-label','Editar ingredientes excluidos. '+names.join(', '));
    edit.setAttribute('aria-haspopup','dialog');
    const clear=button('Quitar',summary,()=>{
      commit([]);
      (deck.compact?$('filterToggle'):$('editExclusions')).focus({preventScroll:true});
    },{link:true});
    clear.setAttribute('aria-label','Quitar todas las exclusiones de ingredientes');
  }
  $('editExclusions').onclick=open;
  $('cancelExclusions').onclick=()=>modal.close();
  $('clearDraft').onclick=()=>{ draft.clear(); resetList(); search.focus(); };
  only.onclick=()=>{ chosenOnly=!chosenOnly; search.value=''; drawList(); };
  search.oninput=drawList;
  apply.onclick=()=>{
    modal.close();
    if (deck.compact) {
      $('filterToggle').setAttribute('aria-expanded','false');
      $('filterToggle').focus({preventScroll:true});
    }
    commit(draft);
  };
  return {refresh,display,allows,has:id=>active.has(id),get count(){return active.size;}};
}

// El contador del diálogo y la lista principal parten de los mismos resultados.
function matchingRecipes() {
  const query = $('search').value, category = $('category').value;
  const favorites = new Set(state.Favoritos.map(i=>i.id));
  const allergen=$('allergen').value, strict=$('strict').checked;
  return catalog.recipes.filter(recipe => (view !== 'Favoritos' || favorites.has(recipe.id))
    && Kitchen.allergenAllowed(recipe,allergen,strict)
    && (!category || recipe.category===category || recipe.additionalCategories?.includes(category) || (recipe.snackType && category==='pasabocas')
      || (recipe.wrappedType && category==='envolturas')
      || (recipe.additionalDrinkTypes?.some(type=>category==='bebidas:'+type))
      || (recipe.drinkType && category==='bebidas:'+recipe.drinkType) || (recipe.alcohol && category==='bebidas:'+recipe.alcohol))
    && (!ingredientFilter || recipe.ingredients.some(i=>i.canonicalId===ingredientFilter))
    && Kitchen.searchRecipe(recipe,query,byId));
}
function allowedSuggestion(recipe) {
  return exclusions.allows(recipe) && Kitchen.allergenAllowed(recipe,$('allergen').value,$('strict').checked);
}

function refreshRecipes() {
  const combined = new Map(baseRecipes.map(recipe => [recipe.id,recipe]));
  for (const saved of state.Recetas) {
    const base=combined.get(saved.id), recipe={...saved};
    // Adaptaciones anteriores pueden contener notas heredadas del catálogo antiguo.
    if (base) {
      for (const key of ['reviewNote','jarCapacityNote','sweetenerNote']) {
        if (base[key] && /de la fuente|la fuente |del libro|conservar discrepancia/i.test(recipe[key] || '')) recipe[key]=base[key];
      }
      if (base.component) recipe.component=base.component;
    }
    combined.set(recipe.id,recipe);
  }
  catalog.recipes = [...combined.values()]; recipeById = combined;
  exclusions.refresh();
  const category = $('category').value, allergen = $('allergen').value;
  $('category').replaceChildren(); el('option','Todas',$('category')).value = '';
  const categories = new Map(catalog.recipes.map(r => [r.category, r.category]));
  categories.set('pasabocas', 'Pasabocas estilo sushi');
  categories.set('envolturas', 'Tamales, pasteles y envueltos');
  for (const [value, label] of [...categories].sort((a,b) => a[1].localeCompare(b[1], 'es'))) {
    el('option',label,$('category')).value = value;
  }
  const drinks = el('optgroup',null,$('category'));
  drinks.label = 'Bebidas por tipo';
  for (const type of ['Jugos de frutas','Jugos verdes','Otros jugos mixtos','Cafés','Frappés','Cócteles sin alcohol','Sin alcohol']) {
    el('option',type,drinks).value = 'bebidas:'+type;
  }
  $('category').value = category;
  $('allergen').replaceChildren(); el('option','No excluir',$('allergen')).value = '';
  [...new Set(catalog.recipes.flatMap(r => [...(r.allergenProfile?.knownIds || []),...(r.allergenProfile?.possibleIds || [])]))].sort().forEach(value => { el('option',Kitchen.allergenName(value),$('allergen')).value = value; });
  $('allergen').value = allergen;
}
function empty(parent,title,message) {
  const box = el('div',null,parent,'empty'); el('h2',title,box); el('p',message,box); return box;
}
function showIngredient(id) {
  const ingredient = byId.get(id); if (!ingredient) return;
  $('detail-content').replaceChildren(); ingredientCard(ingredient,$('detail-content'));
  if (!$('detail').open) $('detail').showModal();
}
function showRecipe(id, servings) {
  const recipe = recipeById.get(id); if (!recipe) return;
  if(recipe.locked)return openEdition();
  $('detail-content').replaceChildren(); recipeCard(recipe,$('detail-content'),true,servings);
  $('detail').scrollTop = 0;
  if (!$('detail').open) $('detail').showModal();
}
function findRecipes(id) {
  $('detail').close(); navigate('Recetas'); ingredientFilter = id; render();
}
function amountText(item) {
  if (!Kitchen.amount(item.quantity) || (item.unknown && !item.quantity)) return 'cantidad por confirmar';
  const label = Kitchen.measure(item.quantity,item.unit);
  return item.unknown ? 'al menos '+label+' · revisar cantidad' : label;
}
function togglePantry(id) {
  const next = state.Despensa.some(i => i.id === id) ? state.Despensa.filter(i => i.id !== id) : [...state.Despensa,{id,quantity:null,unit:''}];
  saveAndRender('Despensa',next).then(() => { if ($('detail').open) showIngredient(id); });
}
function pantryEditor(ingredient,parent) {
  const stock = state.Despensa.find(i => i.id === ingredient.id); if (!stock) return;
  const form = el('form',null,parent), row = el('div',null,form,'form-grid');
  const quantity = field(row,'Cantidad disponible','number',stock.quantity ?? ''); quantity.min = '0'; quantity.max = '1000000'; quantity.step = 'any';
  const unit = field(row,'Unidad (g, ml, taza…)','text',stock.unit || ''); unit.maxLength = 40;
  const submit = button('Guardar cantidad',form,null,{write:true}); submit.type = 'submit';
  form.onsubmit = async event => {
    event.preventDefault();
    const value = quantity.value === '' ? null : Number(quantity.value);
    if (value !== null && (!Kitchen.amount(value) || value > 1000000 || !unit.value.trim())) { status('Indica una cantidad y unidad válidas.',true); return; }
    const next = state.Despensa.map(i => i.id === ingredient.id ? {...i,quantity:value,unit:Kitchen.unit(unit.value)} : i);
    if (await save('Despensa',next)) { render(); if ($('detail').open) showIngredient(ingredient.id); }
  };
}
function cubeLink(ingredient,parent) {
  const cube = recipeById.get(ingredient?.cubeRecipeId);
  if (cube && allowedSuggestion(cube)) {
    button('Preparar cubitos caseros de '+ingredient.name,parent,()=>showRecipe(cube.id),{link:true});
  }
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
  const preparations = (ingredient.preparationIds || []).map(id => recipeById.get(id))
    .filter(recipe => recipe && allowedSuggestion(recipe));
  if (preparations.length) {
    el('h3','Cómo prepararlo en casa',card);
    preparations.forEach(recipe => button(recipe.title,card,() => showRecipe(recipe.id),{link:true}));
  }
  cubeLink(ingredient,card);
  const actions = el('div',null,card,'tools');
  button(state.Despensa.some(i => i.id === ingredient.id) ? 'Quitar de despensa' : 'Tengo este ingrediente',actions,() => togglePantry(ingredient.id),{write:true});
  button('Ver recetas con este ingrediente',actions,() => findRecipes(ingredient.id),{secondary:true});
  pantryEditor(ingredient,card);
}
function dipSuggestions(ids, parent) {
  const labels = {
    totopos:'Nachos (totopos)', zanahoria:'Bastones de zanahoria',
    pepino:'Rodajas de pepino', apio:'Bastones de apio'
  };
  const visible = [];
  for (const id of ids) {
    const side = recipeById.get(id);
    if (side) {
      if (!side.personal && allowedSuggestion(side)) visible.push([side.title, () => showRecipe(id)]);
    } else if (id === 'galletas') {
      // No hay una ficha de galletas saladas que permita comprobar su composición.
      if (!exclusions.count && !$('allergen').value) visible.push(['Galletas saladas']);
    } else if (byId.has(id) && !exclusions.has(id) &&
      Kitchen.allergenAllowed({allergenProfile:catalog.ingredientAllergens[id]},$('allergen').value,$('strict').checked)) {
      visible.push([labels[id] || byId.get(id).name, () => showIngredient(id)]);
    }
  }
  if (!visible.length) return;
  const section = el('section',null,parent,'tech-links');
  el('h3','Para acompañar',section);
  for (const [name,open] of visible) {
    if (open) button(name,section,open,{link:true}).classList.add('tech-link');
    else el('span',name,section);
  }
  el('small','Estas sugerencias son opcionales y no se suman a las compras.',section);
}
function relatedRecipes(recipe,parent) {
  if (!recipe.personal && recipe.dipSides?.length) dipSuggestions(recipe.dipSides,parent);
  if (!recipe.personal && recipe.pairingIds?.length) {
    const choices = recipe.pairingIds.map(id => recipeById.get(id)).filter(item =>
      item && !item.personal && allowedSuggestion(item));
    if (choices.length && (recipe.collection==='Asados' || recipe.variantGroup==='aros-de-cebolla')) {
      el('small','Las salsas sugeridas son opcionales y no se suman a las compras.',parent);
    }
    const groups = new Map();
    for (const item of choices) {
      const heading = item.category === 'Arroces' ? 'Arroces para acompañar'
        : item.category === 'Ensaladas' ? 'Ensaladas para acompañar'
        : item.category === 'Acompañamientos' ? 'Guarniciones'
        : (item.category === 'Aderezos' || item.grillPairing) ? 'Salsas para servir' : 'Carnes y aves para acompañar';
      if (!groups.has(heading)) {
        const section = el('div',null,parent,'tech-links');
        el('h3',heading,section);
        groups.set(heading,section);
      }
      button(item.title,groups.get(heading),() => showRecipe(item.id),{link:true}).classList.add('tech-link');
    }
  }
  const related = catalog.recipes.filter(r => r.id !== recipe.id && recipe.variantGroup && r.variantGroup === recipe.variantGroup && allowedSuggestion(r));
  if (related.length) {
    el('h3','Otras variantes',parent);
    related.forEach(r => button(r.title,parent,() => showRecipe(r.id),{link:true}));
  }
}
function openRecipeEditor(recipe) {
  if (!ready || saving) return;
  if(recipe?.locked)return openEdition();
  $('detail').close();
  const dialog = $('recipeEditor'), container = $('recipeEditorContent'); container.replaceChildren();
  let recipeId = recipe?.id || 'USR-'+crypto.randomUUID();
  const originalVersion = JSON.stringify(recipe || null);
  el('h2',recipe ? 'Editar receta' : 'Nueva receta',container).id = 'recipeEditorTitle';
  el('p','Elige ingredientes del diccionario para que la receta funcione con tu despensa y tus compras.',container,'muted');
  const form = el('form',null,container), fields = el('fieldset',null,form,'recipe-fields');
  const row = el('div',null,fields,'form-grid');
  const title = field(row,'Nombre de la receta','text',recipe?.title || ''); title.required = true; title.maxLength = 150;
  const category = select(row,'Categoría de la receta',[...new Set(baseRecipes.map(r => r.category))].sort().map(value => [value,value]),recipe?.category || 'Almuerzos');
  const servings = field(row,'Porciones de la receta','number',recipe?.servings ?? 2); servings.required = true; servings.min = '1'; servings.max = '100'; servings.step = '1';
  el('h3','Ingredientes',fields);
  el('p','Deja la cantidad vacía si es al gusto. Si escribes una cantidad, indica también la unidad.',fields,'muted');
  const ingredientRows = el('div',null,fields,'recipe-ingredient-rows'), readers = new Map();
  const ingredientOptions = catalog.ingredients.map(i => [i.id,i.name]).sort((a,b) => a[1].localeCompare(b[1],'es'));
  function addIngredient(value = {}) {
    if (readers.size >= 60) return;
    const block = el('div',null,ingredientRows,'recipe-ingredient-row');
    const line = el('div',null,block,'form-grid');
    const choice = select(line,'Ingrediente',[['','Selecciona un ingrediente'],...ingredientOptions],value.canonicalId || ''); choice.required = true;
    const quantity = field(line,'Cantidad','number',value.quantity ?? ''); quantity.min = '0.001'; quantity.max = '1000000'; quantity.step = 'any';
    const unit = field(line,'Unidad (g, ml, taza…)','text',value.unit || ''); unit.maxLength = 40;
    const detail = field(block,'Detalle del ingrediente (opcional)','text',value.note || ''); detail.maxLength = 500;
    const options = el('div',null,block,'tools');
    const optional = field(options,'Opcional','checkbox'); optional.checked = !!value.optional;
    const atServing = field(options,'Añadir al servir','checkbox'); atServing.checked = !!value.addAtServing;
    const remove = button('Quitar ingrediente',options,() => { readers.delete(block); block.remove(); });
    remove.setAttribute('aria-label','Quitar ingrediente de esta fila');
    readers.set(block,() => ({canonicalId:choice.value,quantity:quantity.value === '' ? null : Number(quantity.value),unit:unit.value.trim(),optional:optional.checked,addAtServing:atServing.checked,note:detail.value.trim()}));
  }
  (recipe?.ingredients || [{}]).forEach(addIngredient);
  button('Añadir ingrediente',fields,() => addIngredient(),{secondary:true});
  const stepsLabel = el('label','Preparación: un paso por línea',fields), steps = el('textarea',null,stepsLabel);
  steps.required = true; steps.rows = 6; steps.maxLength = 20000; steps.value = (recipe?.steps || []).join('\n');
  const extra = el('details',null,fields); el('summary','Tiempos, temperatura y otros detalles',extra);
  const numbers = {}, numberFields = el('div',null,extra,'form-grid');
  for (const [key,label,max] of [['totalMinutes','Tiempo total (min)',10080],['cookMinutes','Cocción (min)',10080],['cookSeconds','Cocción (segundos)',604800],['restMinutes','Reposo (min)',10080],['temperatureC','Temperatura (°C)',500],['jarMl','Capacidad del frasco (ml)',10000]]) {
    const value = recipe?.[key];
    if (key==='cookMinutes' && value && typeof value==='object' && value.min!==value.max) {
      for (const [k,title] of [['min','Cocción mínima (min)'],['max','Cocción máxima (min)']]) {
        const input = field(numberFields,title,'number',value[k]);
        input.min = '0'; input.max = String(max); input.step = 'any'; numbers[k] = input;
      }
      continue;
    }
    const input = field(numberFields,label,'number',value?.min ?? value ?? ''); input.min = '0'; input.max = String(max); input.step = 'any'; numbers[key] = input;
  }
  const texts = {};
  for (const [key,label] of [['method','Método de preparación'],['servingUnit','Unidad de la porción'],['panSize','Tamaño del molde'],['cookNote','Notas de cocción'],['sweetenerNote','Notas del endulzante'],['jarCapacityNote','Notas del frasco'],['reviewNote','Otras observaciones']]) {
    const value = recipe?.[key];
    const input = field(extra,label,'text',value || ''); input.maxLength = 4000; texts[key] = input;
  }
  const layersLabel = el('label','Capas del frasco: una por línea (opcional)',extra), layers = el('textarea',null,layersLabel);
  layers.value = (recipe?.layers || []).join('\n'); layers.maxLength = 10000;
  const message = el('p','',form,'editor-message'); message.setAttribute('role','alert');
  const recovery = el('div',null,form,'tools'), actions = el('div',null,form,'tools');
  const submit = button('Guardar receta',actions,null,{write:true}); submit.type = 'submit';
  const cancel = button('Cancelar',actions,() => dialog.close(),{secondary:true});
  dialog.oncancel = event => { if (saving) event.preventDefault(); };
  function recover() {
    recovery.replaceChildren();
    button('Recargar para reintentar',recovery,async () => {
      if (loading || saving) return;
      loading = true; updateControls();
      try {
        await loadPersonal(); render(); recovery.replaceChildren();
        const latest = recipeById.get(recipeId);
        if (latest && JSON.stringify(latest) !== originalVersion) {
          submit.dataset.unavailable = 'true';
          message.textContent = 'Esta receta cambió desde que abriste el editor. Puedes abrir la versión guardada o conservar este borrador como una receta nueva.';
          button('Abrir versión guardada',recovery,() => openRecipeEditor(latest),{secondary:true});
          button('Guardar borrador como nueva receta',recovery,() => { recipeId = 'USR-'+crypto.randomUUID(); delete submit.dataset.unavailable; recovery.replaceChildren(); message.textContent = 'El borrador se guardará como una receta nueva.'; updateControls(); },{secondary:true});
        } else message.textContent = 'Datos actualizados. Tu borrador sigue aquí; ya puedes guardar de nuevo.';
      } catch (error) { ready = false; message.textContent = 'No se pudieron recargar los datos: '+(error.message || error); }
      finally { loading = false; updateControls(); }
    },{secondary:true});
  }
  form.onsubmit = async event => {
    event.preventDefault(); if (!ready || saving || submit.dataset.unavailable) return;
    const ingredients = [...readers.values()].map(read => read());
    if (!ingredients.length || ingredients.some(i => i.quantity !== null && !i.unit)) {
      message.textContent = 'Añade al menos un ingrediente e indica la unidad de cada cantidad.'; return;
    }
    const payload = {id:recipeId,title:title.value.trim(),category:category.value,servings:Number(servings.value),ingredients,
      steps:steps.value.split('\n').map(s => s.trim()).filter(Boolean),layers:layers.value.split('\n').map(s => s.trim()).filter(Boolean)};
    if (!payload.title || !payload.steps.length || payload.steps.length > 100 || payload.steps.some(step => step.length > 2000)) {
      message.textContent = 'Escribe un nombre y entre 1 y 100 pasos de preparación, de hasta 2.000 caracteres cada uno.'; return;
    }
    for (const [key,input] of Object.entries(numbers)) payload[key] = input.value === '' ? null : Number(input.value);
    if (numbers.min) {
      if ((payload.min==null)!==(payload.max==null) || payload.min>payload.max) {
        message.textContent = 'Indica ambos tiempos de cocción en orden, o deja los dos campos vacíos.'; return;
      }
      payload.cookMinutes = payload.min==null ? null : {min:payload.min,max:payload.max};
      delete payload.min; delete payload.max;
    }
    for (const [key,input] of Object.entries(texts)) payload[key] = input.value.trim();
    fields.disabled = true; cancel.disabled = true; message.textContent = 'Guardando receta…';
    const next = [...state.Recetas.filter(r => r.id !== recipeId),payload];
    const success = await save('Recetas',next);
    fields.disabled = false; cancel.disabled = false;
    if (success) { dialog.close(); navigate('Recetas'); $('search').value = payload.title; render(); status('Receta guardada.'); showRecipe(recipeId); }
    else if (!owner) { message.textContent='No se guardó. Puedes seguir editando.'; } else { message.textContent = $('status').textContent+' Tu borrador se conserva en este formulario.'; recover(); }
  };
  if (!dialog.open) dialog.showModal(); title.focus();
}
function lunchboxNote(box,details) {
  const section = el('section',null,details,'notice');
  el('h3','Para llevar · '+box.type,section);
  el('p',box.tip,section);
  const storage = {
    cold:'Requiere frío. Refrigera en recipientes poco profundos y empaca a 4 °C o menos. Usa una lonchera térmica con dos acumuladores de frío, uno encima y otro debajo.',
    dry:'Sin refrigeración para la merienda del día. Guarda en un recipiente seco y cerrado, lejos del sol.',
    hot:'Transporte en caliente. Lleva el termo cerrado hasta el momento de comer.'
  };
  el('p',storage[box.storage],section);
  // Los acompañamientos son opcionales, no cuentan como ingredientes de la receta.
  const extras = [box.fruit,'agua'].filter(id=>byId.has(id) && !exclusions.has(id)
    && Kitchen.allergenAllowed({allergenProfile:catalog.ingredientAllergens[id]},$('allergen').value,$('strict').checked));
  if (extras.length) {
    el('p','Para acompañar, '+extras.map(id=>byId.get(id).name).join(' y ')+'.',section);
    el('small','Estas sugerencias no se suman a la lista de compras.',section);
  }
}
function recipeCard(recipe,parent,open = false,servings) {
  if(recipe.locked)return lockedPreview(recipe,parent,'recipes');
  const card = el('article',null,parent);
  const illustrated = artwork(recipe,card,'recipes');
  const wine=recipe.wineBatch && !recipe.personal;
  const badge = wine ? [recipe.category,recipe.alcohol] : recipe.drinkType && !recipe.personal ? [recipe.drinkType==='Cafés'?'Café':recipe.drinkType==='Frappés'?'Frappé':recipe.drinkType==='Cócteles sin alcohol'?'Cóctel':recipe.id==='COM-009'?'Batido verde':recipe.drinkType==='Jugos verdes'?'Jugo verde':'Jugo',recipe.alcohol] : [recipe.category,...(recipe.additionalCategories || []),recipe.alcohol].filter(Boolean);
  const inLunchboxes = recipe.lunchbox && ($('category').value==='Loncheras' || recipe.category==='Loncheras');
  const inSnacks = recipe.snackType && $('category').value==='pasabocas';
  const inWraps = recipe.wrappedType && $('category').value==='envolturas';
  el('span',inWraps ? recipe.wrappedType : inSnacks ? 'Pasabocas · '+recipe.snackType : inLunchboxes ? 'Loncheras · '+recipe.lunchbox.type : badge.join(' · '),card,'badge');
  if (recipe.personal) el('span','Mi receta',card,'badge');
  if (recipe.difficulty && !recipe.personal && recipe.prepMinutes) {
    el('span',recipe.difficulty,card,'badge');
    el('span','Preparación '+Kitchen.duration(recipe.prepMinutes),card,'badge');
    const cookingLabel = recipe.cookMinutes ? 'Cocción '+Kitchen.duration(recipe.cookMinutes)
      : recipe.variantGroup==='ceviches-de-chicharron' ? 'Con chicharrón ya cocido' : 'Sin cocción';
    el('span',cookingLabel,card,'badge');
    if (wine) el('span','Maduración de varios meses',card,'badge');
    if (recipe.chillTime) el('span','En nevera · '+recipe.chillTime,card,'badge');
    if (recipe.freezeTime) el('span','Congelación · '+recipe.freezeTime,card,'badge');
    if (recipe.cubeMl) el('span','Congelación · unas 6 h',card,'badge');
    if(recipe.marinade) el('span','Adobo '+recipe.marinade,card,'badge');
  }
  if (recipe.totalMinutes) el('span',Kitchen.duration(recipe.totalMinutes)+' en total',card,'badge');
  el('h2',recipe.title,card);
  if (!illustrated) {
    const names = [...new Set(recipe.ingredients.filter(i => !i.optional).map(i => i.name))];
    if (names.length) el('p',names.slice(0,4).join(' · ')+(names.length > 4 ? '…' : ''),card,'muted');
  }
  const actions = el('div',null,card,'tools');
  const favorite = state.Favoritos.some(i => i.id === recipe.id);
  const favoriteButton = button(favorite ? '♥ En favoritos' : '♡ Guardar favorita',actions,async () => {
    const next = favorite ? state.Favoritos.filter(i => i.id !== recipe.id) : [...state.Favoritos,{id:recipe.id}];
    if (await save('Favoritos',next)) { render(); if ($('detail').open) showRecipe(recipe.id); }
  },{write:true,secondary:true}); favoriteButton.setAttribute('aria-pressed',String(favorite));
  button('Planificar',actions,() => { if(!completeEdition)return openEdition(); $('detail').close(); menuDraft.recipeId = recipe.id; menuDraft.servings = portions.checkValidity() && Number(portions.value) || Number(recipe.servings) || 2; navigate('Menú'); },{write:true,secondary:true});
  button('Editar receta',actions,() => openRecipeEditor(recipe),{write:true,secondary:true});
  const matchText = el('p',ready ? '' : 'Carga tu despensa para comprobar los ingredientes.',card,'muted');
  const details = el('details',null,card); details.open = open; details.dataset.key = 'recipe-'+recipe.id;
  el('summary','Ingredientes y preparación',details);
  if (recipe.ingredients.some(i => i.quantityMax)) el('small','Para las compras se usa la cantidad menor de cada rango.',details);
  const base = Number(recipe.servings);
  if (wine) {
    el('p',recipe.wineTools,details);
    techniqueLinks(recipe,details);
  }
  const portions = field(details,wine?'Lotes de 3,8 L de mosto':'Porciones'+(recipe.servingUnit ? ' ('+recipe.servingUnit+')' : ''),'number',base > 0 ? (servings ?? base) : '');
  portions.className = 'quantity-input'; portions.min = '1'; portions.max = '100'; portions.step = '1'; portions.disabled = !(base > 0);
  if (!wine && recipe.servingsOrigin === 'estimated') el('small','El número de porciones es aproximado.',details);
  if (recipe.sourceYield) el('p','Rinde aproximadamente '+recipe.sourceYield,details);
  const factor = () => { const n = Number(portions.value); return base > 0 && Number.isInteger(n) && n >= 1 && n <= 100 ? n/base : 1; };
  let includeOptional = false;
  const extras = recipe.separateOptionals ? new Set() : null;
  const acid = recipe.calducho && !recipe.personal
    ? select(details,'Para el calducho',[['vinagre-blanco','Vinagre blanco'],['jugo-de-limon','Jugo de limón']]) : null;
  function selectedRecipe() {
    if (!acid) return recipe;
    return {...recipe,ingredients:recipe.ingredients
      .filter(i=>!['vinagre-blanco','jugo-de-limon'].includes(i.canonicalId) || i.canonicalId===acid.value)
      .map(i=>i.canonicalId===acid.value?{...i,optional:false,note:undefined}:i)};
  }
  if (acid) {
    el('small','Tu elección ajusta esta ficha y sus compras. El menú semanal usa vinagre.',details);
    acid.onchange=()=>{ drawQuantities(); drawMissing(); };
  } else if (extras) {
    el('p','Elige qué agregar a las compras de esta receta. Puedes marcar una opción, ambas o ninguna.',details,'muted');
    for (const item of recipe.ingredients.filter(i => i.optional)) {
      const label = el('label',null,details), checkbox = el('input',null,label);
      checkbox.type = 'checkbox';
      label.append(document.createTextNode(' Incluir '+item.name));
      checkbox.onchange = () => {
        if (checkbox.checked) extras.add(item.canonicalId);
        else extras.delete(item.canonicalId);
        drawMissing();
      };
    }
  } else if (recipe.ingredients.some(i => i.optional)) {
    const label = el('label',null,details), checkbox = el('input',null,label); checkbox.type = 'checkbox';
    label.append(document.createTextNode(' Incluir ingredientes opcionales en las compras'));
    checkbox.onchange = () => { includeOptional = checkbox.checked; drawMissing(); };
  }
  const batchInfo = wine ? el('p',null,details,'notice') : null;
  const snackYield = !recipe.personal && recipe.snackPieces ? el('p',null,details,'notice') : null;
  const grouped = !recipe.personal && recipe.ingredients.some(i=>i.group);
  const ingredientList = el(grouped?'div':'ul',null,details,'ingredient-list');
  const broth = !recipe.personal && recipe.brothCups ? el('p',null,details,'notice') : null;
  const reduction = !recipe.personal && recipe.cubeMl ? el('p',null,details,'notice') : null;
  function drawQuantities() {
    if (snackYield) {
      const count = Math.round(recipe.snackPieces*factor());
      snackYield.textContent = 'Rinde unos '+count+' bocados.'+
        (count!==recipe.snackPieces ? ' Los pasos corresponden a '+recipe.snackPieces+' bocados. Ajusta la cantidad de rollos o cortes para mantener el tamaño.' : '');
    }
    if (batchInfo) {
      const lots=base*factor();
      batchInfo.textContent=(3.8*lots).toFixed(1).replace('.',',')+' L'+' de mezcla antes de fermentar. El volumen final será menor.'+
        (lots>1?' Prepara cada lote por separado. Las cantidades de la lista son el total de compra.':'');
    }
    if (reduction) {
      const count = Math.round(base * factor());
      reduction.textContent = 'Reduce el caldo colado hasta obtener '+(count * recipe.cubeMl)+' ml de concentrado para '+count+(count===1?' cubito.':' cubitos.')+' El tiempo depende del tamaño de la olla y de la cantidad.';
    }
    if (broth) {
      const cups = value => Kitchen.measure(value*factor(),'taza');
      const beer = recipe.ingredients.find(item => item.canonicalId==='cerveza-rubia');
      broth.textContent = 'Del caldo que preparas con el pollo, usa '+cups(recipe.brothCups)+' para el arroz.' +
        (beer ? ' Si omites la cerveza, usa '+cups(recipe.brothCups+beer.quantity)+' de caldo en total.' : '');
    }
    ingredientList.replaceChildren();
    let group, list = ingredientList;
    for (const ingredient of selectedRecipe().ingredients) {
      if (grouped && ingredient.group!==group) {
        group=ingredient.group;
        el('h3',group,ingredientList);
        list=el('ul',null,ingredientList);
      }
      const row = el('li',null,list);
      const [prefix,name] = Kitchen.ingredientLine(ingredient,factor());
      row.append(document.createTextNode(prefix));
      button(name,row,() => showIngredient(ingredient.canonicalId),{link:true});
      ingredientTechnique(ingredient,row);
      if (ingredient.quantityOrigin === 'estimated') el('small',' (cantidad estimada)',row);
      if (ingredient.optional) el('small',' · opcional',row);
      if (ingredient.addAtServing) el('small',' · añadir al servir',row);
      if (ingredient.note) el('small',' · '+ingredient.note,row);
      cubeLink(byId.get(ingredient.canonicalId),row);
      if (ingredient.recipeId || ingredient.canonicalId==='guacamole' || ingredient.canonicalId==='tortilla-de-maiz') howToMake(ingredient.canonicalId,row,ingredient.recipeId);
    }
  }
  if (!recipe.personal && recipe.variantGroup==='ceviches-de-chicharron') {
    const options = (byId.get('chicharron-en-trozos')?.preparationIds || [])
      .map(id=>recipeById.get(id)).filter(r=>r && allowedSuggestion(r));
    if (options.length) {
      const section = el('div',null,details,'tech-links');
      el('h3','Cómo preparar el chicharrón',section);
      for (const option of options) {
        button(option.title,section,()=>showRecipe(option.id),{link:true}).classList.add('tech-link');
      }
    }
  }
  const preparation = [];
  for (const [key,label,suffix] of [['method','Método',''],['temperatureC','Temperatura',' °C'],['cookMinutes','Cocción',' min'],['cookSeconds','Cocción',' s'],['restMinutes','Reposo',' min'],['panSize','Molde',''],['jarMl','Frasco',' ml']]) {
    if (recipe[key] != null) preparation.push(label+': '+Kitchen.cookingValue(key,recipe[key],suffix));
  }
  if (recipe.chillTime && !recipe.personal) preparation.push('En nevera · '+recipe.chillTime);
  if (recipe.freezeTime && !recipe.personal) preparation.push('Congelación · '+recipe.freezeTime);
  if (preparation.length) el('p',preparation.join(' · '),details,'notice');
  preparationList(details,'Preparación',recipe.steps); preparationList(details,'Montaje por capas',recipe.layers);
  if (!wine) techniqueLinks(recipe,details);
  for (const key of ['cookNote','sweetenerNote','jarCapacityNote','reviewNote']) if (recipe[key]) {
    el('p',recipe[key],details,'notice');
  }
  if (recipe.lunchbox && !recipe.personal) lunchboxNote(recipe.lunchbox,details);
  if (recipe.allergenProfile) {
    const p = recipe.allergenProfile;
    el('h3','Alérgenos',details);
    el('p',Kitchen.allergenText(p),details);
  }
  if (recipe.grillPairing && !recipe.personal) {
    el('h3','¿Con qué carnes combina?',details);
    el('p',recipe.grillPairing,details);
  }
  if (recipe.sides && !recipe.personal) {
    el('h3','Para acompañar',details);
    el('p',recipe.sides,details);
    el('h3','Presentación navideña',details);
    el('p',recipe.plating,details);
    el('small','Las sugerencias de acompañamiento y decoración no se agregan a las compras.',details);
  }
  if (recipe.storageNote && !recipe.personal) {
    el('h3','Conservación',details);
    el('p',recipe.storageNote,details);
  }
  relatedRecipes(recipe,details);
  const missingPanel = el('div',null,details);
  function drawMissing() {
    missingPanel.replaceChildren(); if (!ready) return;
    const selected = extras ? {...recipe,ingredients:recipe.ingredients.filter(i=>!i.optional || extras.has(i.canonicalId))} : selectedRecipe();
    const result = Kitchen.match(selected,state.Despensa,factor(),Boolean(extras) || includeOptional);
    matchText.textContent = result.missing.length ? 'Faltan o no alcanzan '+result.missing.length+' de '+result.total+' ingredientes' : result.uncertain.length ? 'Ingredientes presentes; cantidades por comprobar.' : 'Cantidades registradas suficientes en la misma unidad.';
    list(missingPanel,'Faltantes',result.missing.map(id => byId.get(id)?.name || id));
    list(missingPanel,'Revisar cantidades',result.uncertain.map(id => byId.get(id)?.name || id));
    if (result.shortages.length) button('Añadir faltantes a compras',missingPanel,() => addRecipeShopping(recipe,result),{write:true});
  }
  portions.oninput = () => { drawQuantities(); drawMissing(); }; drawQuantities(); drawMissing();
  el('h3','Mis notas',details);
  const label = el('label','Anotaciones para esta receta',details), note = el('textarea',null,label);
  note.maxLength = 10000; note.placeholder = wine?'Fecha, lote, temperatura, pH, densidad, trasiegos…':'Qué cambiaste, cómo quedó, qué probar la próxima vez…';
  note.value = noteDrafts.get(recipe.id) ?? state.Notas.find(i => i.id === recipe.id)?.text ?? '';
  note.oninput = () => noteDrafts.set(recipe.id,note.value);
  button('Guardar nota',details,async () => {
    const text = note.value.trim(); const next = state.Notas.filter(i => i.id !== recipe.id);
    if (text) next.push({id:recipe.id,text});
    if (await save('Notas',next)) noteDrafts.delete(recipe.id);
  },{write:true});
}
async function addRecipeShopping(recipe,result) {
  if(!completeEdition)return openEdition();
  const next = result.shortages.map(item => ({...item,ingredientId:item.id,id:JSON.stringify(['recipe',recipe.id,item.id,item.unit]),recipeId:recipe.id,origin:'recipe',checked:false}));
  const belongs = item => {
    if (item.origin !== 'recipe') return false;
    if (item.recipeId === recipe.id) return true;
    try { return JSON.parse(item.id)[1] === recipe.id; } catch (_) { return false; }
  };
  if (await save('Compras',[...state.Compras.filter(item => !belongs(item)),...next])) status('Faltantes añadidos a compras; revisa las cantidades marcadas.');
}
function shoppingView(parent) {
  el('h2','Tu lista de compras',parent);
  el('p','El menú agrupa ingredientes por unidad y descuenta la despensa una sola vez. Los extras y las recetas individuales se mantienen separados.',parent,'muted');
  const form = el('form',null,parent,'panel'), row = el('div',null,form,'form-grid');
  const ingredient = select(row,'Ingrediente',catalog.ingredients.map(i => [i.id,i.name]).sort((a,b) => a[1].localeCompare(b[1],'es')));
  const quantity = field(row,'Cantidad (opcional)','number'); quantity.min = '0'; quantity.max = '1000000'; quantity.step = 'any';
  const unit = field(row,'Unidad','text'); unit.maxLength = 40; unit.placeholder = 'g, ml, unidad…';
  const submit = button('Añadir extra',form,null,{write:true}); submit.type = 'submit';
  form.onsubmit = event => {
    event.preventDefault(); const value = quantity.value === '' ? null : Number(quantity.value);
    if (value !== null && (!Kitchen.amount(value) || !unit.value.trim())) { status('Indica cantidad y unidad válidas.',true); return; }
    saveAndRender('Compras',[...state.Compras,{id:'manual-'+crypto.randomUUID(),ingredientId:ingredient.value,quantity:value,unit:Kitchen.unit(unit.value),unknown:value === null,origin:'manual',checked:false}]);
  };
  if (!state.Compras.length) { empty(parent,'Lista despejada','Añade un extra o genera los faltantes desde una receta o desde tu menú.'); return; }
  const checked = state.Compras.filter(i => i.checked).length;
  el('p',checked+' de '+state.Compras.length+' artículos comprados',parent);
  const panel = el('div',null,parent,'panel');
  for (const item of state.Compras) {
    const row = el('div',null,panel,'shopping-row'+(item.checked ? ' done' : ''));
    const label = el('label',null,row), check = el('input',null,label);
    check.type = 'checkbox'; check.checked = !!item.checked; check.dataset.write = 'true'; check.disabled = !ready || saving;
    label.append(document.createTextNode(' '+(byId.get(item.ingredientId || item.id)?.name || item.id)+' · '+amountText(item)));
    el('small',item.origin === 'menu' ? 'Semana del '+item.week : item.origin === 'recipe' ? 'Receta individual' : 'Extra',label);
    check.onchange = async () => {
      if (await save('Compras',state.Compras.map(i => i.id === item.id ? {...i,checked:check.checked} : i))) render();
      else check.checked = !!item.checked;
    };
    button('Eliminar',row,() => saveAndRender('Compras',state.Compras.filter(i => i.id !== item.id)),{write:true,secondary:true});
  }
  const tools = el('div',null,parent,'tools');
  if (checked) button('Retirar comprados',tools,() => saveAndRender('Compras',state.Compras.filter(i => !i.checked)),{write:true,secondary:true});
  button('Imprimir lista',tools,() => window.print(),{secondary:true});
}
function menuView(parent) {
  el('h2','Una semana a tu gusto',parent);
  el('p','Planifica las comidas y genera una lista conjunta de lo que necesitas.',parent,'muted');
  const form = el('form',null,parent,'panel'), row = el('div',null,form,'form-grid');
  const date = field(row,'Fecha','date',menuDraft.date); date.required = true;
  const meal = select(row,'Comida',['Desayuno','Almuerzo','Cena','Merienda'].map(x => [x,x]),menuDraft.meal);
  const recipe = select(row,'Receta',catalog.recipes.map(r => [r.id,r.title]).sort((a,b) => a[1].localeCompare(b[1],'es')),menuDraft.recipeId);
  const portions = field(row,'Porciones','number',menuDraft.servings); portions.min = '1'; portions.max = '100'; portions.required = true;
  function updatePortionLabel() {
    const selected=recipeById.get(recipe.value);
    portions.parentElement.firstChild.nodeValue=selected?.wineBatch && !selected.personal ? 'Lotes de 3,8 L de mosto' : 'Porciones';
  }
  updatePortionLabel();
  recipe.addEventListener('change',updatePortionLabel);
  const capture = () => { menuDraft = {date:date.value,meal:meal.value,recipeId:recipe.value,servings:Number(portions.value)}; };
  [date,meal,recipe,portions].forEach(node => { node.onchange = capture; });
  const submit = button('Añadir al menú',form,null,{write:true}); submit.type = 'submit';
  form.onsubmit = async event => {
    event.preventDefault(); capture();
    if (!Kitchen.validDate(menuDraft.date) || !Number.isInteger(menuDraft.servings) || menuDraft.servings < 1 || menuDraft.servings > 100) { status('Revisa la fecha y las porciones.',true); return; }
    const id = [menuDraft.date,menuDraft.meal,menuDraft.recipeId].join('|');
    const next = [...state.Menu.filter(item => item.id !== id),{id,...menuDraft}];
    if (await save('Menu',next)) { selectedWeek = Kitchen.weekStart(new Date(menuDraft.date+'T12:00:00'));
      deck.reset([0,1,2,3,4,5,6].find(d => Kitchen.addDays(selectedWeek,d) === menuDraft.date)); render(); }
  };
  const toolbar = el('div',null,parent,'tools');
  button('← Anterior',toolbar,() => { selectedWeek = Kitchen.addDays(selectedWeek,-7); render(); },{secondary:true});
  const week = field(toolbar,'Semana desde','date',selectedWeek);
  week.onchange = () => { if (Kitchen.validDate(week.value)) { selectedWeek = Kitchen.weekStart(new Date(week.value+'T12:00:00')); render(); } };
  button('Siguiente →',toolbar,() => { selectedWeek = Kitchen.addDays(selectedWeek,7); render(); },{secondary:true});
  const rows = Kitchen.inWeek(state.Menu,selectedWeek);
  if (catalog.plans.length) {
    const plans = el('details',null,parent); el('summary','Usar un menú del recetario',plans);
    el('p','Añade las comidas de la plantilla a esta semana. Conserva las que ya planificaste.',plans);
    catalog.plans.forEach(plan => button(plan.title,plans,() => {
      const next = [...state.Menu];
      plan.days.forEach((day,index) => (day.meals || []).forEach(item => {
        if (!recipeById.has(item.recipeId)) return;
        const date = Kitchen.addDays(selectedWeek,index), id = [date,item.meal,item.recipeId].join('|');
        if (!next.some(x => x.id === id)) next.push({id,date,meal:item.meal,recipeId:item.recipeId,servings:item.servings});
      }));
      saveAndRender('Menu',next);
    },{write:true,secondary:true}));
  }
  deck.show(parent,[0,1,2,3,4,5,6],(day,grid) => {
    const date = Kitchen.addDays(selectedWeek,day), card = el('article',null,grid);
    el('h3',new Intl.DateTimeFormat('es-CO',{weekday:'long',day:'numeric',month:'short'}).format(new Date(date+'T12:00:00')),card);
    const meals = rows.filter(item => item.date === date);
    if (!meals.length) el('p','Sin comidas planificadas',card,'muted');
    meals.forEach(item => {
      const block = el('div',null,card); el('span',item.meal,block,'badge');
      if(recipeById.has(item.recipeId)) button(recipeById.get(item.recipeId).title,block,() => showRecipe(item.recipeId),{link:true});
      else el('p','Ficha retirada del recetario',block);
      const selected=recipeById.get(item.recipeId);
      const unit=selected?.wineBatch && !selected.personal ? (item.servings===1?' lote':' lotes') : ' porciones';
      el('p',item.servings+unit,block);
      button('Quitar comida',block,() => saveAndRender('Menu',state.Menu.filter(x => x.id !== item.id)),{write:true,secondary:true});
    });
  },{label:'Días del menú'});
  el('p','Las compras excluyen ingredientes opcionales. No se convierten unidades ni estados de preparación automáticamente.',parent,'muted');
  button('Generar compras de la semana',parent,async () => {
    try {
      const next = Kitchen.weeklyShopping(rows.filter(x=>recipeById.has(x.recipeId)),catalog.recipes,state.Despensa,selectedWeek,state.Compras);
      if (await save('Compras',next)) { navigate('Compras'); status('Compras generadas para la semana del '+selectedWeek+'.'); }
    } catch (error) { status(error.message,true); }
  },{write:true,disabled:!rows.length});
}
function bowlsView(parent) {
  el('h2','Construye tu bowl',parent);
  el('p','Combina una base, proteína, vegetales y complementos. Registra las cantidades que vas a usar.',parent,'muted');
  const panel = el('section',null,parent,'panel');
  const title = field(panel,'Nombre del bowl','text',bowlDraft.title); title.maxLength = 150; title.oninput = () => { bowlDraft.title = title.value; };
  const form = el('form',null,panel), row = el('div',null,form,'form-grid');
  const role = select(row,'Componente',['Base','Proteína','Vegetal','Fruta','Cremoso','Crujiente','Aderezo'].map(x => [x,x]));
  const ingredient = select(row,'Ingrediente',catalog.ingredients.map(i => [i.id,i.name]).sort((a,b) => a[1].localeCompare(b[1],'es')));
  const quantity = field(row,'Cantidad (opcional)','number'); quantity.min = '0'; quantity.max = '1000000'; quantity.step = 'any';
  const unit = field(row,'Unidad','text','unidad'); unit.required = true; unit.maxLength = 40;
  const add = button('Añadir componente',form,null,{secondary:true}); add.type = 'submit';
  form.onsubmit = event => {
    event.preventDefault(); if (bowlDraft.ingredients.length >= 30) { status('Máximo 30 componentes.',true); return; }
    const value = quantity.value === '' ? null : Number(quantity.value);
    if (value !== null && !Kitchen.amount(value)) return;
    bowlDraft.ingredients.push({canonicalId:ingredient.value,name:byId.get(ingredient.value).name,role:role.value,quantity:value,unit:Kitchen.unit(unit.value)}); render();
  };
  const components = el('ul',null,panel,'bowl-components');
  bowlDraft.ingredients.forEach((item,index) => {
    const li = el('li',item.role+': '+item.name+' · '+amountText(item)+' ',components);
    button('Quitar',li,() => { bowlDraft.ingredients.splice(index,1); render(); },{link:true});
  });
  button('Guardar bowl',panel,async () => {
    if (!bowlDraft.title.trim() || !bowlDraft.ingredients.length) { status('Escribe un nombre y añade al menos un componente.',true); return; }
    if (await save('Bowls',[...state.Bowls,{id:'bowl-'+crypto.randomUUID(),title:bowlDraft.title.trim(),ingredients:bowlDraft.ingredients}])) {
      bowlDraft = {title:'',ingredients:[]}; deck.reset(state.Bowls.length-1); render();
    }
  },{write:true});
  el('h2','Tus combinaciones',parent);
  if (!state.Bowls.length) empty(parent,'Tu primer bowl empieza aquí','Guarda una combinación para volver a prepararla.');
  deck.show(parent,state.Bowls,(bowl,grid) => {
    const card = el('article',null,grid); el('h2',bowl.title,card);
    list(card,'Componentes',bowl.ingredients.map(item => item.role+': '+(byId.get(item.canonicalId)?.name || item.name)+' · '+amountText(item)));
    button('Añadir faltantes a compras',card,() => addRecipeShopping(bowl,Kitchen.match(bowl,state.Despensa)),{write:true});
    button('Editar copia',card,() => { bowlDraft = JSON.parse(JSON.stringify({title:bowl.title,ingredients:bowl.ingredients})); render(); },{secondary:true});
    button('Eliminar bowl',card,() => saveAndRender('Bowls',state.Bowls.filter(x => x.id !== bowl.id)),{write:true,secondary:true});
  },{label:'Mis bowls'});
}
function render() {
  editionTools();
  $('personalFile').hidden=!owner||!ready;
  $('personalFile').onclick=exportMyKitchen;
  drawView();
  if (level() === BROWSING && !deck.position) recordCard(0);
}
// La cena combina fichas ya existentes. Solo se ofrece lo visible con los filtros actuales.
function dinnerForTen(parent, rows) {
  const available = new Map(rows.filter(r=>!r.personal).map(r=>[r.id,r]));
  const meats = ['NAV-018','NAV-019','NAV-020','NAV-021','NAV-022','NAV-023'].filter(id=>available.has(id));
  const sides = ['ARR-011','ENS-061','NAV-024'].filter(id=>available.has(id));
  if (!meats.length) return;
  const panel = el('details',null,parent,'dinner');
  panel.dataset.key='fiesta-sabanera';
  el('summary','Arma tu cena para 10 personas',panel);
  el('p','Elige una carne o combina dos en medias porciones. Abre cada receta para ver las cantidades ajustadas.',panel);
  const inputs = el('div',null,panel,'form-grid');
  const shortTitles = {
    'NAV-018':'Terrina de pollo y cerdo', 'NAV-019':'Pechuga con mozzarella',
    'NAV-020':'Lomo relleno', 'NAV-021':'Rollo de res y cerdo',
    'NAV-022':'Posta de muchacho', 'NAV-023':'Cerdo al maracuyá'
  };
  const choices = meats.map(id=>[id,shortTitles[id]]);
  const main = select(inputs,'Carne principal',choices);
  const second = select(inputs,'Segunda carne',[['','Solo una carne'],...choices]);
  const links = el('div',null,panel,'tech-links');
  function update() {
    if (main.value === second.value) second.value='';
    for (const option of second.options) option.disabled = option.value === main.value;
    links.replaceChildren();
    const mixed = Boolean(second.value);
    el('h3',mixed?'Cena dúo · dos medias porciones':'Cena clásica · una porción completa',links);
    function include(id, count) {
      const title = available.get(id).title;
      button(title+' · '+count+' porciones',links,()=>showRecipe(id,count),{link:true}).classList.add('tech-link');
    }
    include(main.value,mixed?5:10);
    if (mixed) include(second.value,5);
    sides.forEach(id=>include(id,10));
    if (sides.length<3) el('small','Los filtros actuales ocultan algunos acompañamientos.',links);
    if (mixed) el('p','Corta cada porción de carne por la mitad. Sirve una mitad de cada tipo por persona. Si las piezas son más pequeñas, revisa antes la temperatura interna.',links);
  }
  main.onchange=second.onchange=update;
  update();
}

function drawView() {
  const open = new Set([...document.querySelectorAll('#results details[open][data-key]')].map(node => node.dataset.key));
  const parent = $('results'); parent.replaceChildren(); parent.setAttribute('aria-busy','false'); $('nav').replaceChildren();
  $('reload').parentElement.querySelector('.new-recipe')?.remove();
  tabs.forEach(tab => { const item = button(tab,$('nav'),() => navigate(tab),{secondary:true}); if (tab === view) item.setAttribute('aria-current','page'); });
  const recipeView = ['Recetas','Favoritos','Puedo preparar'].includes(view);
  $('categoryLabel').hidden = $('allergenLabel').hidden = $('strictLabel').hidden = !recipeView;
  $('filters').hidden = ['Compras','Menú','Mis bowls'].includes(view);
  exclusions.display(recipeView);
  toolbar.update(view);
  techniqueFilters(view);
  if (!catalog.recipes.length) { empty(parent,'El catálogo no está disponible','Usa «Recargar datos» para volver a intentarlo.'); return; }
  if (!ready && ['Despensa','Favoritos','Puedo preparar','Compras','Menú','Mis bowls'].includes(view)) {
    empty(parent,'Tus datos aún no están disponibles','Recarga los datos personales para continuar. Puedes consultar las recetas, ingredientes y técnicas.'); return;
  }
  if (!completeEdition && premiumViews.has(view)) return savedPlanView(parent,premiumViews.get(view));
  if (view === 'Compras') return shoppingView(parent);
  if (view === 'Menú') return menuView(parent);
  if (view === 'Mis bowls') return bowlsView(parent);
  if (view === 'Técnicas') return guidesView(parent);
  if (view === 'Recetas') {
    const host = deck.compact ? $('reload').parentElement : parent;
    button('＋ Nueva receta',host,() => openRecipeEditor(),{write:true}).classList.add('new-recipe');
  }
  let rows, draw;
  const query = $('search').value;
  if (['Ingredientes','Despensa'].includes(view)) {
    const pantry = new Set(state.Despensa.map(i => i.id));
    rows = catalog.ingredients.filter(i => (view !== 'Despensa' || pantry.has(i.id)) && Kitchen.norm([i.name,i.family,...(i.aliases || [])].join(' ')).includes(Kitchen.norm(query)));
    const exact = rows.findIndex(item => Kitchen.norm(item.name) === Kitchen.norm(query));
    if (exact > 0) rows.unshift(rows.splice(exact,1)[0]);
    draw = ingredientCard;
    if (view === 'Despensa') { el('h2','Lo que tienes en casa',parent); button('Añadir ingredientes',parent,() => navigate('Ingredientes')); }
  } else {
    const category = $('category').value;
    rows = matchingRecipes().filter(recipe=>exclusions.allows(recipe));
    if(!completeEdition && (onlySample || view==='Puedo preparar'))rows=rows.filter(r=>!r.locked);
    if (category==='pasabocas' || (!category && /^(sushi|pasabocas|pasabocas estilo sushi)$/.test(Kitchen.norm(query)))) {
      const order = [...snackTypes.values()];
      rows.sort((a,b)=>order.indexOf(a.snackType)-order.indexOf(b.snackType) ||
        Number(b.collection==='Pasabocas estilo sushi')-Number(a.collection==='Pasabocas estilo sushi'));
    }
    // Las recetas propias de la categoría aparecen antes de las compartidas.
    if (category==='Loncheras') {
      const order = [...lunchboxTypes.values()];
      rows.sort((a,b)=>(order.indexOf(a.lunchbox?.type)-order.indexOf(b.lunchbox?.type)) ||
        Number(b.category==='Loncheras')-Number(a.category==='Loncheras'));
    } else if (category && rows.some(r=>r.additionalCategories?.includes(category))) {
      rows.sort((a,b)=>Number(b.category===category)-Number(a.category===category));
    }
    if (category.startsWith('bebidas:') && rows.some(r=>r.drinkType && category==='bebidas:'+r.drinkType)) {
      rows.sort((a,b)=>Number(b.category==='Jugos y cócteles')-Number(a.category==='Jugos y cócteles'));
    }
    if (/^dips?$/.test(Kitchen.norm(query)) && !category) {
      rows.sort((a,b)=>Number(b.category==='Dips y cremas para picar')-Number(a.category==='Dips y cremas para picar'));
    }
    if (/^chicharron(es)?$/.test(Kitchen.norm(query))) {
      const direct = new Set(byId.get('chicharron-en-trozos')?.preparationIds);
      rows.sort((a,b)=>Number(direct.has(b.id))-Number(direct.has(a.id)));
    }
    if (category==='bebidas:Cafés' || /^cafes?$/.test(Kitchen.norm(query))) {
      const rank = r => r.drinkType==='Cafés' ? 0 : r.additionalDrinkTypes?.includes('Cafés') ? 1 : 2;
      rows.sort((a,b)=>rank(a)-rank(b));
    }
    if (/^camaron(?:es)?\b/.test(Kitchen.norm(query))) {
      const main = new Set(['camaron','camaron-cocido'].flatMap(id=>byId.get(id)?.preparationIds || []));
      rows.sort((a,b)=>Number(main.has(b.id))-Number(main.has(a.id)));
    }
    if (/^(salsas? |chimichurri|bbq|barbacoa|barbecue|aji colombiano|mojo )/.test(Kitchen.norm(query))) {
      const rank = r => !r.grillPairing ? 2 : r.collection==='Salsas para asados' ? 0 : 1;
      rows.sort((a,b)=>rank(a)-rank(b));
    }
    componentFirst(rows,query);
    if (ingredientFilter) {
      el('p','Recetas con '+byId.get(ingredientFilter)?.name,parent);
      button('Quitar filtro de ingrediente',parent,() => { ingredientFilter = null; deck.reset(); page = 0; render(); },{secondary:true});
    }
    if (view === 'Favoritos') el('h2','Tus recetas favoritas',parent);
    if (view === 'Puedo preparar') {
      el('h2','Empieza con lo que tienes',parent);
      if(!completeEdition)el('p','Se incluyen las 60 recetas gratis y tus recetas personales.',parent,'notice');
      el('p','Primero aparecen las recetas con menos faltantes. Revisa las cantidades inciertas; no se aplican sustituciones automáticas.',parent,'notice');
      const scores = new Map(rows.map(r => [r.id,Kitchen.match(r,state.Despensa)]));
      rows.sort((a,b) => scores.get(a.id).missing.length-scores.get(b.id).missing.length || scores.get(a.id).uncertain.length-scores.get(b.id).uncertain.length);
    }
    if ($('allergen').value) el('p','Este filtro no garantiza seguridad frente a alergias. Comprueba etiquetas y contaminación cruzada.',parent,'notice');
    if(!completeEdition && view!=='Puedo preparar'){
      const order=new Map(publicVersion.sample.map((id,i)=>[id,i]));
      rows.sort((a,b)=>Number(!!a.locked)-Number(!!b.locked) ||
        (!query&&!category&&!ingredientFilter?(order.get(a.id)??9999)-(order.get(b.id)??9999):0));
    }
    draw = recipeCard;
  }
  if (completeEdition && view === 'Recetas' && !ingredientFilter && !$('category').value) {
    const term = Kitchen.norm(query);
    if (term === 'navidad en mi cocina' || term === 'navidad') {
      button('Fiesta sabanera · Arma tu cena',parent,()=>{
        $('search').value=collections.get('fiesta-sabanera');
        $('search').oninput();
        const panel=$('results').querySelector('.dinner');
        if (panel) { panel.open=true; panel.querySelector('summary').focus(); }
      },{secondary:true}).classList.add('dinner-entry');
    }
    if (completeEdition && term === 'fiesta sabanera') dinnerForTen(parent,rows);
  }
  if (!deck.compact) el('p',rows.length+(rows.length === 1 ? ' resultado' : ' resultados'),parent,'muted');
  if (!rows.length && recipeView && !completeEdition && onlySample && view!=='Puedo preparar') {
    const panel=empty(parent,'Sin resultados en la selección gratuita','Puedes ver los títulos de la edición completa o cambiar los filtros.');
    button('Ver todas',panel,()=>$('onlySample').click());
  } else if (!rows.length && recipeView && exclusions.count) {
    empty(parent,'No hay recetas con esos filtros','Quita un ingrediente o cambia la búsqueda para ver más opciones.');
  } else if (!rows.length) empty(parent,'Todavía no hay resultados',view === 'Favoritos' ? 'Guarda tus recetas preferidas con el botón «Guardar favorita».' : 'Prueba otra búsqueda o cambia los filtros.');
  const kind = draw === ingredientCard ? 'ingredients' : 'recipes';
  deck.show(parent,rows,draw,{label:view,prepare:prepareArtwork.bind(null,kind),limit:(page+1)*24,more:() => { page++; render(); }});
  parent.querySelectorAll('details[data-key]').forEach(node => { if (open.has(node.dataset.key)) node.open = true; });
}
const collections = new Map([
  ['ratatouille','Ratatouille'],
  ['cocina-de-diario','Cocina de diario'], ['ideas-con-huevo','Ideas con huevo'], ['omelets','Omelets'],
  ['bocaditos','Bocaditos'], ['miniempanadas','Miniempanadas'], ['tartaletas','Tartaletas'],
  ['hamburguesitas','Hamburguesitas'], ['minipostres','Minipostres'], ['hojaldres','Hojaldres'],
  ['minisandwiches','Minisándwiches'], ['brochetas','Brochetas'], ['canapes','Canapés'],
  ['candias','Candias'], ['candia','Candia'], ['okra','Okra'],
  ['candias-al-ajillo','Candias al ajillo con limón'],
  ['asados','Asados'], ['parrillada','Asados'], ['aros-de-cebolla','Aros de cebolla'],
  ['chuzos','Chuzos'], ['chuzos-de-cerdo','Chuzos de cerdo marinados'],
  ['pinchos-mixtos','Pinchos mixtos de carne y pollo'],
  ['ceviches','Ceviches'], ['cebiches','Ceviches'],
  ['ceviches-de-chicharron','Ceviches de chicharrón'], ['ceviche-de-chicharron','Ceviche de chicharrón'],
  ['cebiches-de-chicharron','Ceviches de chicharrón'], ['cebiche-de-chicharron','Ceviche de chicharrón'],
  ['sandwiches','Sándwiches'], ['sanduches','Sándwiches'], ['emparedados','Sándwiches'],
  ['salsas-para-asados','Salsas para asados'], ['salsas-parrilleras','Salsas para asados'],
  ['salsas-bbq','Salsas BBQ'], ['chimichurris','Chimichurris'],
  ['pures-de-papa','Purés de papa'], ['pure-de-papa','Puré de papa tradicional'],
  ['camarones','Camarones'], ['camaron','Camarón'],
  ['coctel-de-camaron','Cóctel de camarón'], ['camarones-al-ajillo','Camarones al ajillo'],
  ['camarones-apanados','Camarones apanados'],
  ['tamales-de-arroz','Tamales de arroz'], ['pasteles-de-arroz','Pasteles de arroz'],
  ['tortas-de-maduro','Tortas de plátano maduro'], ['torta-de-platano-maduro','Tortas de plátano maduro'],
  ['maduro-con-queso','Torta de plátano maduro con queso costeño'], ['maduro-con-bocadillo','Torta de plátano maduro con queso y bocadillo'], ['maduro-en-sarten','Torta de plátano maduro en sartén'],
  ['semana-santa','Dulces de Semana Santa'], ['dulces-de-semana-santa','Dulces de Semana Santa'],
  ['chocoflan','Chocoflan'], ['chocoflam','Chocoflan'], ['pastel-imposible','Chocoflan'],
  ['chorizos','Chorizos caseros'], ['chorizos-caseros','Chorizos caseros'],
  ['chorizos-con-tripa','Chorizos caseros con tripa natural'], ['chorizos-sin-tripa','Chorizos caseros sin tripa en sartén'],
  ['chicharrones','Chicharrones crocantes'], ['chicharrones-crocantes','Chicharrones crocantes'],
  ['chicharrones-olla','Chicharrones crocantes en olla'], ['chicharrones-airfryer','Chicharrones crocantes en freidora de aire'],
  ['hallacas','Hallacas'], ['hayacas','Hallacas'], ['hallacas-costenas','Hallacas costeñas'], ['hallacas-venezolanas','Hallacas venezolanas'],
  ['pollo-apanado','Pollo apanado crujiente en sartén'], ['milanesa-de-pollo','Pollo apanado crujiente en sartén'],
  ['pandebono','pandebono'], ['pan-de-bono','pan de bono'],
  ['pandebono-valluno','Pandebono valluno'], ['pandebono-bocadillo','Pandebono relleno de bocadillo'],
  ['pandebono-airfryer','Pandebono en freidora de aire'], ['pan-de-yuca','Pan de yuca en herradura'],
  ['pan-de-queso','Pan de queso paisa en rosca'], ['almojabanas','almojábanas'],
  ['almojabanas-con-arequipe','Almojábanas rellenas de arequipe'],
  ["antojos-cremosos","Antojos cremosos"],
  ["dulces-cremosos","Antojos cremosos"],
  ["bebidas-cremosas","Bebidas cremosas"],
  ["untables-dulces","Untables dulces"],
  ["mousse-de-aguacate","Mousse de chocolate y aguacate"],
  ["arequipe-de-coco","Arequipe de coco y panela"],
  ["arroz-con-leche-vegetal","Arroz con leche de coco, almendras y dátiles"],
  ["horchata","Horchata de arroz y almendras con canela"],
  ["trufas-de-datiles","Trufas de dátiles y cacao con dos coberturas"],
  ['lechona','Lechona rellena casera en molde'],
  ['carnero','Carnero guisado al estilo sabanero'], ['carnero-guisado','Carnero guisado al estilo sabanero'],
  ["especial-arabe","Sabores árabes"],
  ["mujadara","Arroz con lentejas y cebolla dorada (mujadara)"],
  ["hojas-de-parra","Hojas de parra rellenas de carne y arroz (warak enab)"],
  ["falafel","Falafel de garbanzos con perejil y cilantro"],
  ["shawarma","Shawarma de pollo en pan pita con salsa de yogur"],
  ["hummus","Hummus cremoso de garbanzos y tahini"],
  ["berenjenas-arabes","Berenjenas al horno con carne y piñones (sheikh el mahshi)"],
  ["pan-pita","Pan pita casero (pan árabe)"],
  ['ensaladas-para-variar','Ensaladas para variar'], ['tabule','Tabulé de perejil'], ['fattoush','Fattoush'],
  ['quibbe','Quibbe costeño'], ['quibbes','Quibbe costeño'], ['kibbe','Quibbe costeño'], ['kibbeh','Quibbe costeño'],
  ['tortillas-de-trigo','Tortillas grandes de trigo para burritos'], ['burrito-costeno','Burrito costeño'],
  ['vinagres','Vinagres artesanales'], ['encurtidos','Encurtidos'], ['untables','Para untar'], ['aji-con-suero','Ají picante con suero'],
  // Los enlaces anteriores de arepas abren búsquedas sin añadir opciones al selector.
  ['arepas-rellenas','Arepas rellenas'],
  ['arepas-de-queso','Arepas de queso'],
  ['arepas-de-anis','Arepas de anís'],
  ['arepas-dulces','Arepas dulces'],
  ['arepas-saladas','Arepas saladas'],
  ['arepas-fritas','Arepas fritas'],
  ['arepas-asadas','Arepas asadas'],
  ['helados','Helados tropicales'],['bolis','Bolis'],['cremosos','Helados sin máquina'],['paletas','Paletas'],['paletas-caseras','Paletas caseras'],['postres-con-helado','Postres con helado'],['navidad','Navidad en Mi Cocina'],['fiesta-sabanera','Fiesta sabanera'],['sabores-de-mi-tierra','Sabores de mi tierra'],['bollos-de-yuca','Bollos de yuca'],['bollos-de-maiz','Bollos de maíz'],['bollos-de-platano','Bollos de plátano'],['cabeza-de-gato','Cabeza de gato'],['carimanolas','Carimañolas'],['papas-rellenas','Papas rellenas'],['patacones','Calducho'],['empanadas-de-maiz','Empanadas de maíz'],['empanadas-de-trigo','Empanadas de trigo'],['deditos','Deditos de queso'],['motes','Motes'],['peto','Peto'],['mazamorras','Mazamorras'],['arroces','Arroces'],['ensaladas-navidenas','Ensaladas navideñas']]);
const lunchboxTypes = new Map([
  ['escolares','Escolares'], ['trabajo','Para el trabajo'],
  ['para-cuidarse','Para cuidarse'], ['economicas','Económicas']
]);
const snackTypes = new Map([['salados','Salados'],['costenos','Costeños'],['dulces','Dulces']]);
// Los enlaces de variedades abren búsquedas visibles que se pueden borrar.
for (const [key,type] of lunchboxTypes) collections.set('loncheras-'+key, 'Loncheras '+type.toLowerCase());
for (const [key,type] of snackTypes) collections.set('pasabocas-'+key, 'Pasabocas '+type.toLowerCase());
collections.set('pasteles-costenos', 'Pasteles costeños');
collections.set('tamales', 'Tamales regionales');
collections.set('envueltos', 'Envueltos colombianos');
const categoryLinks = new Map([
  ['tamales-y-pasteles','envolturas'], ['tamales-pasteles-y-envueltos','envolturas'],
  ['pasabocas','pasabocas'], ['sushi','pasabocas'], ['pasabocas-estilo-sushi','pasabocas'],
  ['cafes','bebidas:Cafés'], ['cafe','bebidas:Cafés'],
  ['frappes','bebidas:Frappés'], ['frappe','bebidas:Frappés'], ['frapes','bebidas:Frappés'], ['frape','bebidas:Frappés'],
  ['jugos-mixtos','Jugos de frutas y verduras'], ['jugos-de-frutas-y-verduras','Jugos de frutas y verduras'],
  ['jugos-verdes','bebidas:Jugos verdes'], ['jugo-verde','bebidas:Jugos verdes'],
  ['otros-jugos-mixtos','bebidas:Otros jugos mixtos'],
  ['dips','Dips y cremas para picar'], ['dip','Dips y cremas para picar'],
  ['panaderia-colombiana','Panadería colombiana'], ['panaderia','Panadería colombiana'],
  ['loncheras','Loncheras'],
  ['ensaladas','Ensaladas'], ['comida-arabe','Comida árabe'], ['arabe','Comida árabe'],
  ['burritos','Burritos'], ['burrito','Burritos'],
  ['conservas','Conservas y untables'], ['conservas-y-untables','Conservas y untables'],
  ['pescados','Pescados'], ['pescado','Pescados'],
  ['arepas','Arepas'],
  ['fritos','Fritos'],['bollos','Bollos'],['bunuelos','Buñuelos'],['tacos','Tacos'], ['pastas','Pastas'], ['sopas','Sopas'], ['cubitos','Cubitos de caldo'],
  ['jugos-y-cocteles','Jugos y cócteles'], ['jugos','bebidas:Jugos de frutas'], ['cocteles-sin-alcohol','bebidas:Cócteles sin alcohol'],
  ['bebidas','Bebidas'], ['bebidas-sin-alcohol','bebidas:Sin alcohol'],
]);
let initialCollection = new URLSearchParams(location.search).get('coleccion');
async function init() {
  if (loading || saving) return;
  $('retryCatalog').hidden = true;
  loading = true; ready = false; updateControls(); status('Cargando tu cocina…');
  try {
    const response = await fetch('catalogo.json?v=familia-1');
    if (!response.ok) throw Error('Vuelve a intentarlo con conexión.');
    catalog = previewCatalog(await response.json());
    baseCatalog = {...catalog};
    catalog.plans = [{"id":"PLAN-002","title":"Siete días de comidas saludables","days":[{"day":"Lunes","meals":[{"meal":"Desayuno","recipeId":"COM-001","servings":1},{"meal":"Almuerzo","recipeId":"COM-002","servings":1},{"meal":"Cena","recipeId":"COM-003","servings":1},{"meal":"Merienda","recipeId":"COM-004","servings":1}]},{"day":"Martes","meals":[{"meal":"Desayuno","recipeId":"COM-005","servings":1},{"meal":"Almuerzo","recipeId":"COM-006","servings":1},{"meal":"Cena","recipeId":"COM-007","servings":1},{"meal":"Merienda","recipeId":"COM-008","servings":1}]},{"day":"Miércoles","meals":[{"meal":"Desayuno","recipeId":"COM-009","servings":1},{"meal":"Almuerzo","recipeId":"COM-010","servings":1},{"meal":"Cena","recipeId":"COM-011","servings":1},{"meal":"Merienda","recipeId":"COM-012","servings":1}]},{"day":"Jueves","meals":[{"meal":"Desayuno","recipeId":"COM-013","servings":1},{"meal":"Almuerzo","recipeId":"COM-014","servings":1},{"meal":"Cena","recipeId":"COM-015","servings":1},{"meal":"Merienda","recipeId":"COM-016","servings":1}]},{"day":"Viernes","meals":[{"meal":"Desayuno","recipeId":"COM-017","servings":1},{"meal":"Almuerzo","recipeId":"COM-018","servings":1},{"meal":"Cena","recipeId":"COM-019","servings":1},{"meal":"Merienda","recipeId":"COM-020","servings":1}]},{"day":"Sábado","meals":[{"meal":"Desayuno","recipeId":"COM-021","servings":1},{"meal":"Almuerzo","recipeId":"COM-022","servings":1},{"meal":"Cena","recipeId":"COM-023","servings":1},{"meal":"Merienda","recipeId":"COM-024","servings":1}]},{"day":"Domingo","meals":[{"meal":"Desayuno","recipeId":"COM-025","servings":1},{"meal":"Almuerzo","recipeId":"COM-026","servings":1},{"meal":"Cena","recipeId":"COM-027","servings":1},{"meal":"Merienda","recipeId":"COM-028","servings":1}]}],"note":"Menú editable de referencia, no prescripción nutricional. Cantidades estimadas."}]; catalog.guides ||= []; catalog.plans ||= [];
    baseRecipes = catalog.recipes;
    byId = new Map(catalog.ingredients.map(i => [i.id,i])); recipeById = new Map(catalog.recipes.map(r => [r.id,r]));
    enableShortcuts();
    refreshRecipes();
    if (collections.has(initialCollection) || categoryLinks.has(initialCollection)) {
      if (categoryLinks.has(initialCollection)) $('category').value = categoryLinks.get(initialCollection);
      else $('search').value = collections.get(initialCollection);
      initialCollection=null;
    }
    render();
    try { await restore(); }
    catch (error) { status('No se pudieron cargar tus datos: '+(error.message || error),true); }
    render();
  } catch (error) { $('retryCatalog').hidden = false; status('No se pudo cargar el catálogo: '+(error.message || error),true); render(); }
  finally { loading = false; updateControls(); }
}
$('search').oninput = $('category').onchange = $('allergen').onchange = $('strict').onchange = () => { deck.reset(); page = 0; render(); };
$('reload').onclick = async () => {
  if (!catalog.recipes.length || !owner) return init();
  if (loading || saving) return;
  loading = true; updateControls();
  try { await loadPersonal(); render(); if ($('detail').open) $('detail').close(); status('Datos personales actualizados.'); }
  catch (error) { ready = false; status('No se pudieron recargar los datos: '+(error.message || error),true); }
  finally { loading = false; updateControls(); }
};
$('close-detail').onclick = () => $('detail').close();
$('closeRecipeEditor').onclick = () => { if (!saving) $('recipeEditor').close(); };
$('openAbout').onclick = () => {
  $('sections').setAttribute('aria-expanded','false');
  $('about').showModal();
  $('about').scrollTop = 0;
};
$('closeAbout').onclick = () => $('about').close();
$('about').onclose = () => {
  if (document.activeElement === document.body || document.activeElement === $('openAbout')) {
    $(deck.compact ? 'sections' : 'openAbout').focus({preventScroll:true});
  }
};
document.querySelector('.skip').onclick = event => {
  event.preventDefault();
  $('results').focus();
};
$('backToTop').onclick = returnToHeader;
new IntersectionObserver(([entry]) => {
  $('backToTop').hidden = entry.isIntersecting || entry.boundingClientRect.bottom > 0;
}).observe($('appHeader'));
$('retryCatalog').onclick = init;
$('reloadJoke').onclick = () => { jokeNumber = (jokeNumber+1)%culinaryJokes.length; $('jokeText').textContent = culinaryJokes[jokeNumber]; };
document.querySelectorAll('[data-open-view]').forEach(node => {
  node.onclick = () => openViewFromAbout(node.dataset.openView);
});
bindEdition(); init();
