'use strict';
const Kitchen = (() => {
  const norm = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const unit = value => ({cdas:'cda', cucharadas:'cda', cucharada:'cda', cdtas:'cdta', cucharaditas:'cdta', cucharadita:'cdta', tazas:'taza', unidades:'unidad', gramos:'g', gr:'g', kilogramos:'kg', mililitros:'ml', litros:'l'})[norm(value)] || norm(value);
  const amount = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
  const key = item => JSON.stringify([item.id, item.unit]);
  function requirements(recipe, factor = 1, includeOptional = false) {
    if (!Number.isFinite(factor) || factor <= 0) throw new Error('Porciones inválidas');
    const grouped = new Map();
    for (const ingredient of recipe.ingredients) {
      if (ingredient.optional && !includeOptional) continue;
      const item = {id: ingredient.canonicalId, unit: unit(ingredient.unit)};
      const existing = grouped.get(key(item)) || {...item, quantity: 0, unknown: false};
      if (amount(ingredient.quantity) && item.unit) existing.quantity += ingredient.quantity * (ingredient.fixedBatch ? 1 : factor);
      else existing.unknown = true;
      grouped.set(key(item), existing);
    }
    return [...grouped.values()];
  }
  function compare(requirements, pantry) {
    const available = new Map(pantry.map(item => [item.id, item]));
    const missing = new Set(), uncertain = new Set(), shortages = [];
    const unitCounts = new Map();
    for (const item of requirements) unitCounts.set(item.id, (unitCounts.get(item.id) || 0) + 1);
    for (const item of requirements) {
      if (!item.unknown && item.quantity === 0) continue;
      const stock = available.get(item.id);
      if (!stock) { missing.add(item.id); shortages.push({...item}); continue; }
      const comparable = amount(stock.quantity) && unit(stock.unit) === item.unit && unitCounts.get(item.id) === 1;
      if (!comparable) { uncertain.add(item.id); shortages.push({...item, unknown:true}); continue; }
      const remaining = Math.max(0, item.quantity - stock.quantity);
      if (remaining > 1e-9) missing.add(item.id);
      if (item.unknown) uncertain.add(item.id);
      if (remaining > 1e-9 || item.unknown) shortages.push({...item, quantity:remaining});
    }
    return {missing:[...missing], uncertain:[...uncertain], shortages, total:new Set(requirements.map(i => i.id)).size};
  }
  function match(recipe, pantry, factor = 1, includeOptional = false) {
    return compare(requirements(recipe, factor, includeOptional), pantry);
  }
  function weeklyShopping(rows, recipes, pantry, week, previous) {
    const index = new Map(recipes.map(r => [r.id,r]));
    const totals = new Map();
    for (const meal of rows) {
      const recipe = index.get(meal.recipeId);
      if (!recipe) throw new Error('No se encuentra una receta del menú: ' + meal.recipeId);
      const base = Number(recipe.servings);
      for (const item of requirements(recipe, base > 0 ? meal.servings/base : 1)) {
        const total = totals.get(key(item)) || {...item, quantity:0};
        total.quantity += item.quantity;
        total.unknown = total.unknown || item.unknown || !(base > 0);
        totals.set(key(item),total);
      }
    }
    const next = compare([...totals.values()], pantry).shortages.map(item => ({...item,
      ingredientId:item.id, id:JSON.stringify(['menu',week,item.id,item.unit]), week, origin:'menu', checked:false}));
    for (const item of next) {
      const old = previous.find(x => x.id === item.id);
      if (old && old.quantity === item.quantity && old.unknown === item.unknown) item.checked = !!old.checked;
    }
    return [...previous.filter(x => x.origin !== 'menu' || x.week !== week), ...next];
  }
  function allergenAllowed(recipe, excluded, strict) {
    if (!excluded) return true;
    const profile = recipe.allergenProfile;
    if (!profile) return !strict;
    if ((profile.knownIds || []).includes(excluded) || (profile.possibleIds || []).includes(excluded)) return false;
    return !strict || (!profile.unknownAdditional && profile.safeForAllergy === true);
  }
  function dateString(date) {
    return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
  }
  function validDate(value) {
    return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
  }
  function addDays(value, days) {
    if (!validDate(value)) throw new Error('Fecha inválida');
    const date = new Date(value+'T12:00:00Z');
    date.setUTCDate(date.getUTCDate()+days);
    return date.toISOString().slice(0,10);
  }
  function weekStart(date = new Date()) {
    const start = new Date(date); start.setDate(start.getDate() - ((start.getDay()+6)%7));
    return dateString(start);
  }
  function inWeek(rows, start) {
    const end = addDays(start,7);
    const order = ['Desayuno','Almuerzo','Cena','Merienda'];
    return rows.filter(x => x.date >= start && x.date < end).sort((a,b) => a.date.localeCompare(b.date) || order.indexOf(a.meal)-order.indexOf(b.meal));
  }
  function searchRecipe(recipe, query, ingredients) {
    const term = norm(query).replace(/^[mn]a[sz]amorra/, 'mazamorra');
    // Las formas pequeñas también aparecen al buscar el nombre habitual.
    if (term && recipe.id.startsWith('BOC-') && !recipe.personal) {
      if (term==='bocaditos' || term==='pasabocas' || term===norm(recipe.title)) return true;
      const stem = w => /^(?:pinchos?|brochetas?|chuzos?)$/.test(w) ? 'pincho'
        : /^(?:sandwich(?:es)?|sanduches?|emparedados?)$/.test(w) ? 'sandwich'
        : /^(?:hamburguesitas?|hamburguesas?)$/.test(w) ? 'hamburguesa'
        : w.replace(/^camarones$/, 'camaron').replace(/^patacones$/, 'patacon').replace(/s$/, '');
      const words = text => norm(text).replace(/\bmini\s+(?=\w)/g,'mini').split(/[^a-z0-9]+/)
        .filter(w=>w && !['de','del','en','con','y','al','la','el','para','a'].includes(w)).map(stem);
      const queryWords = words(term);
      const keys = words([recipe.title,...(recipe.searchAliases || []),...recipe.ingredients.map(i=>i.name)].join(' '));
      if (queryWords.length && queryWords.every(w=>keys.includes(w))) return true;
    }
    if (/^(?:asados?|parrilladas?|a la parrilla|parrilla|al carbon)$/.test(term)) {
      return recipe.collection==='Asados' || (recipe.personal && norm(recipe.title).includes(term));
    }
    if (recipe.collection==='Asados' && /^(?:asados?|parrilladas?|chuzos?|pinchos?|brochetas?)\b/.test(term)) {
      const words = term.split(/\s+/).filter(w=>!['a','al','con','de','la','y','para'].includes(w));
      const root = w=>/^(?:chuzos?|pinchos?|brochetas?)$/.test(w) ? 'pincho'
        : /^(?:asados?|parrilladas?)$/.test(w) ? 'asado' : w.replace(/s$/,'');
      const keys = norm([recipe.title, recipe.collection,...(recipe.searchAliases||[]),...recipe.ingredients.map(i=>i.name)].join(' ')).split(/[^a-z0-9]+/).map(root);
      return words.every(w=>keys.includes(root(w)));
    }
    if (recipe.variantGroup==='aros-de-cebolla' && /^(?:aros?|onion rings?)\b/.test(term)) {
      const root = w=>w.replace(/s$/,'');
      const words = term.replace(/air fryer/g,'airfryer').replace(/^onion rings?/,'aros').split(/\s+/).filter(w=>!['a','la','de','en','con','al','y'].includes(w));
      const keys = norm([recipe.title,...recipe.searchAliases].join(' ')).split(/[^a-z0-9]+/).map(root);
      return words.every(w=>keys.includes(root(w)));
    }
    const ceviche = /^[cs]e[bv]iches?\b\s*/;
    if (ceviche.test(term) && ceviche.test(norm(recipe.title))) {
      const words = term.replace(ceviche,'').split(/\s+/)
        .filter(w=>w && !['de','con','y','el','la','al'].includes(w))
        .map(w=>w==='chicharrones' ? 'chicharron' : w);
      const keys = norm([recipe.title,...(recipe.searchAliases || []),...recipe.ingredients.map(i=>i.name)].join(' ')).split(/[^a-z0-9]+/);
      return words.every(w=>keys.includes(w));
    }
    const sandwich = /^(?:sandwich(?:es)?|sanduches?|emparedados?)\b\s*/;
    if (sandwich.test(term) && sandwich.test(norm(recipe.title))) {
      const words = term.replace(sandwich,'').split(/\s+/).filter(w=>w && !['de','con','y','el','la','al'].includes(w));
      const names = [recipe.title,...(recipe.searchAliases || []),...recipe.ingredients.map(i=>i.name)];
      const keys = norm(names.join(' ')).split(/[^a-z0-9]+/);
      return words.every(w=>keys.includes(w));
    }
    if (/^salsas? (?:para (?:el |la )?(?:asados?|parrilla(?:das?)?|carnes?(?: asadas?)?)|parrilleras?)$/.test(term)) return !!recipe.grillPairing;
    if (/^salsas? para (?:pollo|cerdo|res|costillas|chorizo|alitas|hamburguesas)$/.test(term)) {
      const meat=term.split(' ').pop();
      return !!recipe.grillPairing && norm(recipe.grillPairing).split(/[^a-z]+/).some(w=>w===meat || w===meat+'s');
    }
    if (/^(?:salsas? )?(?:bbq|barbacoa|barbecue)(?: caseras?)?$/.test(term) && recipe.variantGroup==='bbq-casera') return true;
    if (/^chimichurris?$/.test(term) && recipe.variantGroup==='chimichurris') return true;
    if (recipe.variantGroup==='pures-de-papa' && /^pures?(?: |$)/.test(term)) {
      const words = term.split(/\s+/).slice(1).filter(w=>!['de','con','y','al','la','las','el','a','papa','papas','patata','patatas'].includes(w));
      const names = [recipe.title,...(recipe.searchAliases || []),...recipe.ingredients.map(i=>i.name)];
      const keys = norm(names.filter(n=>words.includes('sin') || !n.includes(' sin ')).join(' ')).split(/[^a-z0-9]+/);
      return words.every(w=>keys.includes(w));
    }
    if (/^camaron(?:es)?$/.test(term) && recipe.ingredients.some(i=>i.canonicalId==='camaron' || i.canonicalId==='camaron-cocido')) return true;
    if (term==='coctel' && recipe.category==='Entradas' && norm(recipe.title).startsWith('coctel ')) return true;
    const coffee = recipe.drinkType==='Cafés' || !!recipe.additionalDrinkTypes?.includes('Cafés');
    if (term==='cafes' || term==='bebidas con cafe') return coffee;
    if (coffee) {
      if (term==='cafe') return true;
      if (/^(?:cafes?|bebidas?) (?:con|sin) (?:alcohol|licor)$/.test(term)) {
        return recipe.alcohol===(term.includes(' sin ') ? 'Sin alcohol' : 'Con alcohol');
      }
      if (term.startsWith('cafe ')) {
        const names = norm([recipe.title,...(recipe.searchAliases || [])].join(' ')).split(/[^a-z0-9]+/);
        const words = term.split(/\s+/).slice(1).filter(w=>!['con','de','del','la','en','y'].includes(w));
        if (words.length && words.every(w=>names.includes(w))) return true;
      }
    }
    if (term==='tamal' || term==='tamales') {
      if (recipe.wrappedType) return recipe.wrappedType!=='Envueltos';
      return norm([recipe.title,...(recipe.searchAliases || [])].join(' ')).split(/[^a-z0-9]+/).some(w=>w==='tamal' || w==='tamales');
    }
    if (recipe.wrappedType) {
      if (term==='tamales y pasteles' || term==='tamales pasteles y envueltos') return true;
      if (term.startsWith('tamales de arroz ') || term.startsWith('pasteles de arroz ')) {
        const singular=term.replace(/^tamales /,'tamal ').replace(/^pasteles /,'pastel ');
        return [recipe.title,...recipe.searchAliases].some(name=>norm(name).includes(singular));
      }

      if (term==='envueltos') return recipe.wrappedType==='Envueltos';
      if (term==='pasteles') return recipe.wrappedType==='Pasteles costeños';
    }
    // Distingue papa de papaya y el dulce de coco del bollo dulce de coco.
    if (term === 'dulce de papa' || term === 'dulce de coco') {
      return [recipe.title,...(recipe.searchAliases || [])].some(name=>{
        const label = norm(name);
        return label === term || label.startsWith(term+' ');
      });
    }
    // El bulgur también se llama «trigo para quibbe». Buscar el plato por sí solo
    // no debe devolver todas las recetas que usen ese grano.
    if (/^(?:quibbe|quibe|kibbe|kibe|quibbeh|kibbeh)s?$/.test(term)) {
      const names = norm([recipe.title, ...(recipe.searchAliases || [])].join(' ')).split(/[^a-z0-9]+/);
      return names.includes(term) || names.includes(term.replace(/s$/,''));
    }
    if (term === 'pita') {
      return /\bpita\b/.test(norm([recipe.title, ...(recipe.searchAliases || []), ...recipe.ingredients.map(i=>i.name)].join(' ')));
    }
    if (!recipe.personal && recipe.category === 'Conservas y untables') {
      if (/^untables?$/.test(term)) return recipe.searchAliases?.includes('para untar') || false;
      if (/^vinagres? (?:artesanal(?:es)?|caseros?)$/.test(term)) return recipe.searchAliases?.includes('vinagre artesanal') || false;
    }
    if (/^burritos?(?:\s|$)/.test(term)) {
      const burrito = recipe.category==='Burritos' || recipe.additionalCategories?.includes('Burritos');
      if (/^burritos?$/.test(term)) return !!burrito;
      if (burrito) {
        const root = w => w.replace(/^frijoles$/,'frijol').replace(/^camarones$/,'camaron').replace(/^(gratinado|vegetariano|costeno|mexicano|negro|rojo|desmechado|desmechada)s$/,'$1');
        const keys = norm([recipe.title,...(recipe.searchAliases||[]),...recipe.ingredients.map(i=>i.name)].join(' ')).split(/[^a-z0-9]+/).map(root);
        const words = term.split(/\s+/).slice(1).filter(w=>!['a','la','al','de','del','con','y','en'].includes(w)).map(root);
        return words.every(w=>keys.includes(w));
      }
    }
    if (/^pescados?$/.test(term) && (recipe.category==='Pescados' || recipe.additionalCategories?.includes('Pescados'))) return true;
    if (/^vinos?(?: artesanal(?:es)?| caseros?)?$/.test(term)) return recipe.category==='Vinos artesanales';
    if (/^vinos?\s/.test(term) && recipe.category==='Vinos artesanales') {
      const words=term.split(/\s+/).slice(1).filter(t=>!['de','del','la','con','artesanal','artesanales','casero','caseros'].includes(t));
      const keys=norm([recipe.title,...(recipe.searchAliases||[])].join(' ')).split(/[^a-z0-9]+/);
      return words.every(w=>keys.includes(w));
    }
    if (recipe.drinkType === 'Frappés' && /^(?:frapp?es?|granizados?)(?:\s|$)/.test(term)) {
      const words = term.split(/[^a-z0-9]+/).slice(1).filter(w=>w && !['de','del','con','y','la','el','en'].includes(w));
      const names = norm([recipe.title,...(recipe.searchAliases || [])].join(' ')).split(/[^a-z0-9]+/);
      return words.every(w=>names.includes(w));
    }
    const green = recipe.drinkType === 'Jugos verdes';
    const mixed = green || recipe.drinkType === 'Otros jugos mixtos';
    const fruit = recipe.drinkType === 'Jugos de frutas';
    if (/^(jugos?|zumos?)(?: naturales?)?$/.test(term)) return fruit || mixed;
    if (/^(jugos?|zumos?) de frutas?$/.test(term)) return fruit;
    if (/^(?:jugos?|zumos?|licuados?|batidos?) (?:mixtos?|(?:de )?(?:frutas? y )?(?:verduras?|vegetales?))$/.test(term)) return mixed;
    if (/^jugos y cocteles(?: sin alcohol)?$/.test(term)) return fruit || mixed || recipe.drinkType === 'Cócteles sin alcohol';
    if (/^(?:jugos?|zumos?) sin alcohol$/.test(term)) return fruit || mixed;
    const greenQuery = /^(?:jugos?|zumos?|licuados?|batidos?|smoothies?) verdes?(?:\s|$)/.test(term);
    if (greenQuery && !recipe.personal && !green) return false;
    if (mixed && (greenQuery || /^(?:jugos?|zumos?|licuados?|batidos?)\s/.test(term))) {
      const words = term.split(/[^a-z0-9]+/).slice(greenQuery ? 2 : 1)
        .filter(w=>w && !['de','del','con','y','la','el','en'].includes(w));
      const names = norm([recipe.title,...(recipe.searchAliases||[]),...recipe.ingredients.map(i=>i.name)].join(' ')).split(/[^a-z0-9]+/);
      return words.every(word=>names.includes(word));
    }
    if (/^(?:coctel(?:es)?(?: sin alcohol| virgen(?:es)?)?|mocktails?)$/.test(term)) return recipe.drinkType === 'Cócteles sin alcohol';
    if (recipe.drinkType && term) {
      if (/\bcon alcohol\b/.test(term)) return false;
      const kind = recipe.drinkType;
      const queryWords = term.split(/[^a-z0-9]+/);
      const juice = /^(jugos?|zumos?)$/.test(queryWords[0]);
      const cocktail = /^(coctel(?:es)?|mocktails?)$/.test(queryWords[0]);
      if ((juice && kind==='Jugos de frutas') || (cocktail && kind==='Cócteles sin alcohol') || (!juice && !cocktail && / (?:con|y) /.test(term))) {
        const words = queryWords.slice(juice||cocktail?1:0).filter(w=>w && !['con','y','de','del','la','en'].includes(w));
        const keys = norm([recipe.title,...(recipe.searchAliases||[])].join(' ')).split(/[^a-z0-9]+/);
        if (words.length && words.every(w=>keys.includes(w))) return true;
      }
    }
    if (/^arep(?:a|ita)s?(?:\s|$)/.test(term)) {
      const arepa = recipe.category === 'Arepas' || recipe.additionalCategories?.includes('Arepas');
      if (arepa) {
        const root = word => word.replace(/^(rellena|dulce|salada|frita|asada|blanca|amarilla|costena)s$/, '$1').replace(/^frijoles$/,'frijol');
        const keys = norm([recipe.title,...(recipe.searchAliases || []),...recipe.ingredients.map(i=>i.name)].join(' ')).split(/[^a-z0-9]+/).map(root);
        const words = term.split(/\s+/).slice(1).filter(w=>!['de','con','y','a','la','en','al'].includes(w)).map(root);
        // «Con sal» busca las saladas. Las dulces también pueden llevar una pizca.
        return words.every(w=>keys.includes(w==='sal'?'salada':w));
      }
      if (/^arep(?:a|ita)s?$/.test(term)) return false;
    }
    if (recipe.category === 'Fritos' && /^(empanadas?|carimanolas?|carinanolas?|caribanolas?|papas? rellenas?|patacon(?:es)?|deditos?)(?:\s|$)/.test(term)) {
      const roots = word => word.replace(/^(carinanola|caribanola)/,'carimanola').replace(/^desmechad[ao]$/,'desmechado').replace(/^patacones$/,'patacon').replace(/^(empanada|carimanola|papa|rellena|dedito)s$/,'$1');
      const keys = norm([recipe.title,...(recipe.searchAliases || [])].join(' ')).split(/[^a-z0-9]+/).map(roots);
      const words = term.split(/\s+/).filter(w=>!['de','con','y','en','al'].includes(w)).map(roots);
      if (words[0] !== keys[0]) return false;
      return words.every(w=>keys.includes(w));
    }
    if (/^bollos?(?:\s|$)/.test(term) && recipe.category === 'Bollos') {
      const tokens = term.split(/\s+/).slice(1).filter(w=>!['de','con','y','al','en'].includes(w));
      // Busca por la masa o el relleno. Una hoja de plátano puede envolver un bollo de yuca.
      const keys = norm([recipe.title,...(recipe.searchAliases||[]),...recipe.ingredients.filter(i=>i.group!=='Envoltura').map(i=>i.name)].join(' ')).split(/[^a-z0-9]+/);
      if (/^bollos? de (maiz|yuca|platano)$/.test(term)) return recipe.searchAliases.some(a=>norm(a)===term);
      return tokens.every(w=>keys.includes(w));
    }
    if (/^motes?$/.test(term)) return /^motes?\b/.test(norm(recipe.title));
    if (/^bunuelos?(?:\s|$)/.test(term) && recipe.category === 'Buñuelos') {
      const words = term.split(/\s+/).slice(1).filter(w=>!['de','con','y','en','al'].includes(w));
      const keys = norm([recipe.title,...(recipe.searchAliases || []),...recipe.ingredients.map(i=>i.name)].join(' ')).split(/[^a-z0-9]+/);
      return words.every(w=>keys.includes(w));
    }
    if (/^tacos?(?:\s|$)/.test(term) && /^tacos?\b/.test(norm(recipe.title))) {
      const flavor = norm([recipe.title,...(recipe.searchAliases || []),...recipe.ingredients.map(i=>i.name.split(' ')[0])].join(' ')).split(/[^a-z0-9]+/);
      return term.split(/\s+/).slice(1).filter(t=>!['de','con','y','al'].includes(t)).every(t=>flavor.includes(t));
    }
    if (term === 'taco' || term === 'tacos') return recipe.category === 'Tacos' || recipe.additionalCategories?.includes('Tacos') || false;
    if (/^paletas?(?:\s|$)/.test(term) && /\bpaletas?\b/.test(norm(recipe.title))) {
      const words = term.split(/\s+/).slice(1).filter(word=>!['de','con','y','en'].includes(word));
      const flavor = norm([recipe.title, recipe.collection || '', ...(recipe.searchAliases || [])].join(' '));
      return words.every(word=>flavor.includes(word));
    }
    if (term === 'boli' || term === 'bolis') return recipe.collection === 'Bolis' || /\bbolis?\b/.test(norm(recipe.title));
    if (recipe.collection === 'Bolis' && /^bolis? /.test(term)) {
      const words = term.replace(/^bolis? +/, "").split(/\s+/).filter(word=>!['de','con','y'].includes(word));
      const flavor = norm(recipe.title);
      return words.every(word=>flavor.includes(word));
    }
    return norm([recipe.title, recipe.category, recipe.collection || "", ...(recipe.searchAliases || []), ...recipe.ingredients.flatMap(i => [i.name, ...(ingredients.get(i.canonicalId)?.aliases || [])])].join(' ')).includes(term);
  }
  // A shared illustration can suggest ingredients that the dish does not contain.
  function illustrationFor(manifest, kind, item) {
    if (!manifest || item.personal) return null;
    const key = manifest[kind]?.[item.id];
    const asset = key && manifest.assets?.[key];
    if (!asset || asset.title !== (item.title ?? item.name)) return null;
    return {key,alt:asset.alt};
  }
  // Etiquetas de lectura. Nunca modifican cantidades, unidades ni claves de búsqueda.
  const allergenNames = new Map(Object.entries({
    mani:'maní', sesamo:'sésamo', pinon:'piñón', maranon:'marañón', crustaceos:'crustáceos',
    'frutos-secos':'frutos secos', 'nuez-brasil':'nuez de Brasil', 'cereales-con-gluten':'cereales con gluten'
  }));
  const allergenName = id => allergenNames.get(id) || id;
  function allergenText(profile) {
    const names = ids => ids.map(allergenName).join(', ') || 'ninguno registrado';
    return 'Conocidos: '+names(profile.knownIds)+'. Posibles: '+names(profile.possibleIds)+'. Esta lista no garantiza la ausencia de alérgenos.';
  }
  const fractions = [[1/16,'¹⁄₁₆'],[1/8,'⅛'],[1/6,'⅙'],[1/5,'⅕'],[1/4,'¼'],[1/3,'⅓'],[3/8,'⅜'],[2/5,'⅖'],[1/2,'½'],[3/5,'⅗'],[5/8,'⅝'],[2/3,'⅔'],[3/4,'¾'],[4/5,'⅘'],[5/6,'⅚'],[7/8,'⅞']];
  function quantityText(n) {
    const whole = Math.floor(n), part = n-whole;
    const fraction = fractions.find(([v]) => Math.abs(v-part)<0.000001);
    if (fraction) return (whole ? whole+' ' : '')+fraction[1];
    if (n===0.333 || n===0.334) return '≈ ⅓';
    return String(Number(n.toFixed(n>0 && n<0.001 ? 6 : 3))).replace('.',',');
  }
  const measures = new Map();
  for (const pair of ['filete filetes','cda cdas','cdta cdtas','pizca pizcas','taza tazas','unidad unidades','lata latas','hoja hojas','diente dientes','rebanada rebanadas','loncha lonchas','tallo tallos','ramita ramitas','manojo manojos','rodaja rodajas','cabeza cabezas','mitad mitades','sobre sobres','caja cajas','medida medidas','astilla astillas','pastilla pastillas','pieza piezas']) {
    const forms = pair.split(' ');
    for (const form of forms) measures.set(form,forms);
  }
  function measure(n,u) {
    const forms = measures.get(unit(u));
    return (quantityText(n)+' '+(forms ? forms[n>1 ? 1 : 0] : u || '')).trim();
  }
  const plurals = new Map(Object.entries({
    'camarón':'camarones', 'limón':'limones', 'calabacín':'calabacines', 'pimentón':'pimentones', 'ají':'ajíes',
    'integral':'integrales','cherry':'cherry','aceitunas':'aceitunas','coliflor':'coliflores'
  }));
  function ingredientLine(item,factor) {
    const {name,quantity,unit:u} = item;
    if (item.toTaste && !amount(quantity)) return ['Al gusto · ',name];
    if (!amount(quantity)) return ['Sin cantidad indicada · ',name];
    if (item.fixedBatch) factor = 1;
    const n = quantity*factor;
    if (item.canonicalId==='clavos-de-olor' && u==='pieza') {
      const range = item.quantityMax ? quantityText(n)+' a ' : '';
      const end = (item.quantityMax || quantity)*factor;
      return [range+quantityText(end)+' ',end>1 ? name : 'clavo de olor'];
    }
    if (amount(item.quantityMax) && item.quantityMax>quantity)
      return [quantityText(n)+' a '+measure(item.quantityMax*factor,u)+' de ',name];
    if (unit(u)!=='unidad') return [measure(n,u)+' de ',name];
    if (name==='láminas de lasaña') return [quantityText(n)+' ',n<=1?'lámina de lasaña':name];
    if (n<=1 && name==='aceitunas') return [quantityText(n)+' ','aceituna'];
    if (n<=1 || name==='aceitunas') return [quantityText(n)+' ',name];
    const pieces = name.split(/( de | para )/);
    const plural = word => plurals.get(word) || word+'s';
    if (!/^[a-záéíóúñ]+( [a-záéíóúñ]+)?$/.test(pieces[0]) || item.quantityOrigin==='personal')
      return [measure(n,u)+' de ',name];
    if (name==='clara de huevo cocida') return [quantityText(n)+' ','claras de huevo cocidas'];
    pieces[0] = pieces[0].split(' ').map(plural).join(' ');
    return [quantityText(n)+' ',pieces.join('')];
  }
  function duration(minutes) {
    const time = n => {
      const m = Math.floor(n), s = Math.round((n-m)*60);
      return s ? (m ? m+' min ' : '')+s+' s' : n+' min';
    };
    if (amount(minutes)) return time(minutes);
    const {min,max} = minutes || {};
    if (!amount(min) || !amount(max) || min>max) return 'por confirmar';
    if (min===max) return time(min);
    return (Number.isInteger(min) && Number.isInteger(max) ? min : time(min))+' a '+time(max);
  }
  function cookingValue(key,value,suffix) {
    if (key==='cookMinutes') return duration(value);
    if (key==='method' && value==='airfryer') return 'freidora de aire';
    return typeof value==='object' ? 'por confirmar' : value+suffix;
  }
  function readingText(text) {
    return text.replace(/Orientación (?:editorial de calidad,?|de calidad) sin plazo(?: específico)?(?: validado)?\./g,'No se ha confirmado un plazo de conservación. Si tiene envase, consulta la etiqueta.')
      .replace(/Sin plazo específico validado/g,'No se ha confirmado un tiempo de conservación')
      .replace(/sin plazo específico validado/g,'no se ha confirmado un tiempo de conservación')
      .replaceAll('No activar equivalencias ni conversiones sin revisión.', 'Comprueba las cantidades antes de sustituir un ingrediente por otro.')
      .replaceAll('No activar conversiones de masa o volumen sin rendimiento o proporción comprobados.', 'Para pasar de gramos a tazas, comprueba la equivalencia de este ingrediente.')
      .replaceAll('no declarar compatibilidad automática', 'comprueba que el sustituto sea adecuado')
      .replaceAll('No usar para alertas automáticas.', 'Estos plazos son orientativos.')
      .replace(/(?:sin|no) fusión automática/g,'son ingredientes distintos')
      .replaceAll('no sustituir automáticamente subrecetas','revisa la receta antes de cambiar los ingredientes')
      .replace('Consultar la subreceta PAN-010; no asumir equivalencia con pan comercial.', 'El pan de tofu y linaza de esta receta puede tener una composición distinta a la del pan comercial.')
      .replace('Consultar PAN-010 y comprobar ingredientes y cocción.', 'Revisa los ingredientes y la cocción en la receta de pan de tofu y linaza.')
      .replaceAll('PAN-010 contiene', 'El pan de tofu y linaza contiene')
      .replace('sin asumir proporción fija ni equivalencia de inventario.', 'ya que la cantidad necesaria puede variar.')
      .replace('no sustituir automáticamente la subreceta.', 'revisa primero los ingredientes de la receta.')
      .replace('no asignar vida útil sin validar la preparación.', 'el tiempo de conservación depende de la preparación.')
      .replace('Verificar ingredientes y referencia a subreceta; no asumir que contiene maíz.', 'Revisa los ingredientes de la receta de base para saber si contiene maíz.')
      .replace('no sustituir automáticamente subreceta.', 'revisa la receta antes de hacer el cambio.')
      .replace('Consultar subreceta,', 'Consultar la receta de base,')
      .replace('Consultar subreceta y', 'Consultar la receta de base y')
      .replace('revisar subreceta.', 'revisar la receta de base.')
      .replaceAll('subreceta','receta de base')
      .replace('ni granulometría','ni tamaño del grano');
  }
  return {allergenName,allergenText,ingredientLine,measure,duration,cookingValue,readingText,illustrationFor,norm,unit,amount,requirements,compare,match,weeklyShopping,allergenAllowed,dateString,validDate,addDays,weekStart,inWeek,searchRecipe};
})();

function componentFirst(rows,query) {
  const term = Kitchen.norm(query);
  if (!term) return;
  const exact = rows.findIndex(r => Kitchen.norm(r.title) === term);
  const first = exact >= 0 ? exact : rows.findIndex(r=>r.component && (r.component===term || Kitchen.norm(r.title).startsWith(term)));
  if (first>0) rows.unshift(rows.splice(first,1)[0]);
}
function howToMake(id,parent,recipeId) {
  const ingredient = byId.get(id);
  const linked = recipeId || ingredient?.recipeId || catalog.recipes.find(r=>r.component===id)?.id;
  if (!linked || !recipeById.has(linked) || !allowedSuggestion(recipeById.get(linked))) return;
  const label = id==='tortilla-de-trigo' ? 'Cómo hacer las tortillas de trigo'
    : id==='tortilla-de-maiz' ? 'Cómo hacer las tortillas'
    : ingredient?.recipeId ? 'Cómo hacer el '+ingredient.name
    : id==='guacamole' ? 'Cómo hacer guacamole' : 'Ver preparación';
  button(label,parent,()=>showRecipe(linked),{link:true});
}
function ingredientDetails(ingredient,details) {
  for (const [label,key] of [['Características','visualCharacteristics'],['Usos','culinaryUses'],['Distinciones','distinctions'],['Selección','selection'],['Conservación','conservation'],['Alternativas','substitutes']]) {
    if (!ingredient[key]) continue;
    el('h3',label,details);
    const p = el('p',null,details);
    const text = Kitchen.readingText(ingredient[key]).replace('FDA: https://','Fuente: https://');
    for (const part of text.split(/(https:\/\/\S+)/g)) {
      if (!part.startsWith('https://')) { p.append(part); continue; }
      const link = el('a',part.includes('fda.gov/') ? 'FDA' : part.includes('foodsafety.gov/') ? 'FoodSafety.gov' : 'USDA',p);
      link.href = part.replace(/[.;]$/, '');
      p.append(part.endsWith(';') ? ';' : '.');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    if (key==='selection' && ingredient.id==='pan-de-tofu-y-linaza' && recipeById.has('PAN-010') && allowedSuggestion(recipeById.get('PAN-010')))
      button('Ver receta de pan de tofu y linaza',details,()=>showRecipe('PAN-010'),{link:true});
  }
  const allergens = catalog.ingredientAllergens?.[ingredient.id];
  if (allergens) {
    el('h3','Alérgenos registrados',details);
    el('p',Kitchen.allergenText(allergens),details);
    if (allergens.note) el('p',Kitchen.readingText(allergens.note),details);
  }
  el('small','Estas sugerencias son orientativas. Comprueba la etiqueta y los ingredientes antes de hacer sustituciones.',details);
}

// An Apps Script host can clip the iframe on narrow phones. Measure the
// actual visible strip independently of the content it constrains.
function fitEmbeddedPage() {
  if (window === window.top || !window.IntersectionObserver) return;
  const probe = document.createElement('div');
  probe.setAttribute('aria-hidden','true');
  probe.style.cssText = 'position:fixed;inset:0;pointer-events:none;visibility:hidden';
  document.body.append(probe);
  // Android may expand the outer layout viewport to the frame's minimum
  // width. In that case even a 100% intersection can exceed the display.
  function screenLimit() {
    if (!matchMedia('(any-pointer: coarse)').matches || !screen.width) return Infinity;
    // Some portrait devices keep reporting their shorter side after rotation.
    return screen.orientation?.type.startsWith('landscape')
      ? Math.max(screen.width,screen.height) : screen.width;
  }
  // In desktop mode a tablet can report a smaller screen than the CSS viewport.
  const tablet = () => Math.min(screen.width,screen.height) >= 600;
  // A translation can leave the intersection ratio unchanged. Watch a strip
  // inside the last visible area so that either clipped edge triggers a refit.
  const strip = probe.cloneNode();
  const edges = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 1 && entry.intersectionRect.height) measure();
  },{threshold:1});
  const observer = new IntersectionObserver(([entry]) => {
    const rect = entry.intersectionRect;
    if (rect.width < 1 || entry.boundingClientRect.width < 1) return;
    const left = Math.max(0,Math.ceil(rect.left));
    const width = Math.floor(tablet() ? rect.right : Math.min(rect.right,screenLimit()))-left;
    if (width < 1) return;
    edges.disconnect();
    if (tablet() && width > 4 && rect.height > 4 && rect.width < entry.boundingClientRect.width) {
      strip.style.inset = Math.floor(rect.top+rect.height/2)+'px auto auto '+(left+1)+'px';
      strip.style.width = (width-2)+'px';
      strip.style.height = '1px';
      if (!strip.isConnected) document.body.append(strip);
      edges.observe(strip);
    } else strip.remove();
    const style = document.documentElement.style;
    style.setProperty('--frame-width',width+'px');
    style.setProperty('--frame-left',left+'px');
    style.setProperty('--frame-right',Math.max(0,Math.ceil(entry.boundingClientRect.right-left-width))+'px');
  },{threshold:Array.from({length:101},(_,i)=>i/100)});
  function measure() { observer.disconnect(); observer.observe(probe); }
  measure();
  window.addEventListener('resize',measure);
  screen.orientation?.addEventListener('change',measure);
  window.addEventListener('pageshow',measure);
  // A change in display size need not resize a fixed-width frame.
  function trackDisplay() {
    const query = matchMedia('(device-width: '+screen.width+'px)');
    if (query.matches) query.addEventListener('change',() => {
      measure();
      trackDisplay();
    },{once:true});
  }
  trackDisplay();
}

function createToolbar(deck) {
  fitEmbeddedPage();
  const trigger = $('sections'), panel = $('sectionsPanel'), about = $('openAbout');
  const filters = $('filterToggle'), search = $('search'), reload = $('reload');
  const actions = panel.querySelector('.menu-actions');
  const placeholder = search.placeholder;
  function expand(node, value) { node.setAttribute('aria-expanded',String(value)); }
  function layout() {
    expand(trigger,false);
    expand(filters,false);
    search.placeholder = deck.compact ? 'Buscar plato o ingrediente' : placeholder;
    if (deck.compact) {
      if (about) actions.prepend(about);
      actions.append(reload);
    } else {
      if (about) $('appHeader').firstElementChild.prepend(about);
      $('status').after(reload);
    }
    // Keep the mobile editor shortcut next to reload across orientation changes.
    document.querySelector('.new-recipe')?.remove();
    if ($('category').options.length) update(view);
  }
  function update(section) {
    if (trigger.textContent !== section) {
      trigger.textContent = section;
      expand(filters,false);
    }
    trigger.setAttribute('aria-label','Secciones, '+section);
    const first = $('category').options[0];
    if (first) first.textContent = deck.compact ? 'Elegir categoría' : 'Todas las categorías';
    filters.hidden = $('categoryLabel').hidden;
    const selected = $('allergen').value;
    const active = [];
    if (selected) active.push(Kitchen.allergenName(selected));
    if (exclusions.count) active.push(exclusions.count+(exclusions.count===1?' ingrediente':' ingredientes'));
    filters.classList.toggle('active',active.length>0);
    filters.setAttribute('aria-label','Filtros de alérgenos e ingredientes'+(active.length?'. Se excluyen '+active.join(' y '):''));
  }
  trigger.onclick = () => expand(trigger,trigger.getAttribute('aria-expanded') !== 'true');
  filters.onclick = () => expand(filters,filters.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click',event => {
    if (!deck.compact || trigger.contains(event.target)) return;
    if (panel.contains(event.target) && !event.target.closest('button')) return;
    expand(trigger,false);
  });
  document.addEventListener('keydown',event => {
    if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    const active = [trigger,filters].find(node=>node.getAttribute('aria-expanded') === 'true');
    if (active) { expand(active,false); active.focus(); }
  });
  panel.addEventListener('focusout',event => {
    if (event.relatedTarget && event.relatedTarget !== trigger && !panel.contains(event.relatedTarget)) expand(trigger,false);
  });
  deck.onLayout(layout);
  layout();
  return {update};
}

// Shared by the personal and family clients. Only the active card is mounted.
function createCardDeck(refresh, onMove = () => {}) {
  const compact = matchMedia('screen and (max-width: 1100px), screen and (any-pointer: coarse) and (max-width: 1440px), screen and (pointer: coarse)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, prepareTimer, jump;
  // Reutiliza la tarjeta montada y sus borradores al navegar con Atrás o Adelante.
  function goTo(position) {
    if (compact.matches && jump) jump(position);
  }
  const reset = (start = 0) => { index = start; jump = null; };
  let onLayout = () => {};
  compact.addEventListener('change', () => {
    onLayout();
    if (document.querySelector('#results[aria-busy="false"]')) refresh();
  });

  function show(parent, rows, draw, options = {}) {
    clearTimeout(prepareTimer);
    if (!rows.length) { reset(); return; }
    if (!compact.matches) {
      const grid = options.guides ? parent : el('div',null,parent,'grid');
      rows.slice(0,options.limit ?? rows.length).forEach(row => draw(row,grid));
      if (rows.length > options.limit) button('Ver más',parent,options.more,{secondary:true});
      return;
    }
    const group = el('section',null,parent,'deck');
    group.setAttribute('aria-roledescription','carrusel');
    group.setAttribute('aria-label',options.label);
    const controls = el('div',null,group,'deck-controls');
    const prev = button('Anterior',controls,() => move(index-1));
    const info = el('div',null,controls,'deck-info');
    const category = el('span',null,info,'deck-category');
    const count = el('span',null,info,'deck-count');
    count.setAttribute('role','status');
    count.setAttribute('aria-atomic','true');
    const next = button('Siguiente',controls,() => move(index+1));
    prev.setAttribute('aria-label','Anterior');
    next.setAttribute('aria-label','Siguiente');
    const stage = el('div',null,group,'deck-stage');
    stage.tabIndex = 0;
    stage.setAttribute('role','group');
    const hint = el('p','Desliza la tarjeta para cambiar de ficha',group,'deck-hint');
    hint.hidden = rows.length === 1;
    const drafts = new Map();
    function display(direction) {
      const item = rows[index];
      stage.replaceChildren();
      draw(item,stage);
      const card = stage.firstElementChild;
      const heading = card.querySelector('h2,h3');
      const figure = card.querySelector('figure');
      const badge = card.querySelector(':scope > .badge');
      category.textContent = badge?.textContent || '';
      if (badge) badge.remove();
      if (figure && heading) {
        const intro = document.createElement('div');
        intro.className = 'card-intro';
        card.prepend(intro);
        intro.append(heading,figure);
        const details = card.querySelector(':scope > details[data-key^="recipe-"]');
        if (details) intro.after(details);
        figure.querySelector('img').draggable = false;
      }
      const fields = card.querySelectorAll('input');
      const draft = drafts.get(item);
      if (draft) {
        draft.fields.forEach((value,i) => {
          const input = fields[i];
          if (input.type === 'checkbox') input.checked = value;
          else input.value = value;
          input.dispatchEvent(new Event(input.type === 'checkbox' ? 'change' : 'input'));
        });
        if (draft.open) card.querySelector('details').open = true;
      }
      const position = (index+1)+' de '+rows.length;
      count.textContent = position;
      stage.setAttribute('aria-label',position+' · '+(heading?.textContent || options.label));
      prev.disabled = index === 0;
      next.disabled = index === rows.length-1;
      if (direction && !reduced.matches) {
        card.animate([{transform:'translateX('+(direction*28)+'%)',opacity:.35},{transform:'translateX(0)',opacity:1}],
          {duration:195,easing:'ease-out'});
      }
      // Wait for a short pause so typing or swiping rapidly doesn't queue obsolete images.
      clearTimeout(prepareTimer);
      if (options.prepare) prepareTimer = setTimeout(() => {
        if (stage.isConnected) options.prepare(rows,index,direction);
      },120);
    }
    function move(target, fromHistory = false) {
      if (target < 0 || target >= rows.length || target === index) return;
      const inputs = stage.querySelectorAll('input');
      drafts.set(rows[index],{
        fields:Array.from(inputs,field => field.type === 'checkbox' ? field.checked : field.value),
        open:!!stage.querySelector('details[open]')
      });
      const focus = group.contains(document.activeElement);
      const direction = Math.sign(target-index);
      index = target;
      display(direction);
      if (!fromHistory) onMove(index);
      if (focus && (!group.contains(document.activeElement) || document.activeElement.disabled)) {
        stage.focus({preventScroll:true});
      }
      if (controls.getBoundingClientRect().top < 0) group.scrollIntoView({block:'start',behavior:'instant'});
    }
    group.addEventListener('keydown',event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          event.target.closest('input,select,textarea,[contenteditable]')) return;
      const targets = {ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:rows.length-1};
      if (!Object.hasOwn(targets,event.key)) return;
      event.preventDefault();
      move(targets[event.key]);
    });
    if (rows.length > 1) enableCardSwipe(stage,delta => move(index+delta),reduced);
    index = Math.max(0,Math.min(index,rows.length-1));
    jump = position => {
      if (stage.isConnected) move(Math.min(position, rows.length-1),true);
    };
    display(0);
  }
  return {show,reset,goTo,get position(){return compact.matches ? index : 0;},onLayout(fn){onLayout=fn;},get compact(){return compact.matches;}};
}

function enableCardSwipe(stage,advance,reduced) {
  let start = null;
  const clear = () => {
    start = null;
    stage.firstElementChild.style.removeProperty('transform');
  };
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary) { clear(); return; }
    if (event.button !== 0 || event.target.closest('button,a,input,textarea,select,label,summary,[contenteditable]')) return;
    start = {id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  stage.addEventListener('pointermove', event => {
    if (event.pointerId !== start?.id) return;
    const dx = event.clientX-start.x, dy = event.clientY-start.y;
    if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return clear();
    if (Math.abs(dx) < 10 || Math.abs(dx) < 1.35*Math.abs(dy)) return;
    if (!stage.hasPointerCapture(event.pointerId)) stage.setPointerCapture(event.pointerId);
    if (!reduced.matches) stage.firstElementChild.style.transform = 'translateX('+Math.max(-90,Math.min(90,dx*.53))+'px)';
  });
  stage.addEventListener('pointerup', event => {
    if (event.pointerId !== start?.id) return;
    const dx = event.clientX-start.x, dy = event.clientY-start.y;
    clear();
    const threshold = Math.min(70,Math.max(36,stage.clientWidth*.12));
    if (Math.abs(dx) >= threshold && Math.abs(dx) > Math.abs(dy)*1.4) advance(dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel',clear);
  stage.addEventListener('lostpointercapture',event => { if (event.target === stage) clear(); });
}
// The technique dialog is independent of the recipe dialog so the cook keeps
// the current portion count, scroll position and place in the instructions.
function techniqueFilters(section) {
  let label = $('techCategoryLabel');
  if (!label) {
    label = el('label',null,$('filters'));
    label.id = 'techCategoryLabel';
    el('span','Categoría de técnica',label);
    const select = el('select',null,label);
    select.id = 'techCategory';
    select.onchange = () => { deck.reset(); render(); };
  }
  const active = section === 'Técnicas';
  label.hidden = !active;
  $('filters').classList.toggle('tech-filters',active);
  const select = $('techCategory');
  if (!active) { select.value=''; return; }
  const groups = [...new Set(catalog.guides.map(g=>g.category))];
  if (select.options.length !== groups.length+1) {
    select.replaceChildren();
    el('option','Categorías',select).value='';
    groups.forEach(name=>el('option',name,select).value=name);
  }
}
function guidesView(parent) {
  const category = $('techCategory').value;
  const terms = Kitchen.norm($('search').value).split(/\s+/);
  const matches = catalog.guides.filter(g => {
    if (!completeEdition && onlySample && g.locked) return false;
    if (category && category !== g.category) return false;
    const text = Kitchen.norm([g.title,g.category,g.aliases,g.summary,g.tools,...(g.steps||[])].join(' '));
    return terms.every(term=>text.includes(term));
  });
  if (!matches.length) {
    el('p','No encontramos esa técnica. Prueba con un corte, un ingrediente o un utensilio.',parent,'empty');
    button('Ver todas las técnicas',parent,()=>{ $('techCategory').value=''; navigate('Técnicas'); },{secondary:true});
  }
  matches.sort((a,b)=>Number(!!a.locked)-Number(!!b.locked));
  deck.show(parent,matches,(g,host)=>techniqueCard(g,host),{label:'Técnicas',prepare:prepareArtwork.bind(null,'guides')});
}
function techniqueCard(g,host,popup=false) {
  if(g.locked)return lockedPreview(g,host,'guides');
  const card=el('article',null,host,'guide technique');
  card.dataset.technique=g.id;
  el('span',g.category,card,'badge');
  el('h2',g.title,card);
  artwork(g,card,'guides');
  el('p',g.summary,card,'tech-lead');
  const details=el('details',null,card);
  details.open=popup;
  el('summary','Paso a paso',details);
  el('h3','Qué necesitas',details);
  el('p',g.tools,details);
  const steps=el('ol',null,details,'tech-steps');
  g.steps.forEach(step=>el('li',step,steps));
  for (const [title,body] of [['Error frecuente',g.error],['Consejo',g.tip]]) {
    const note=el('div',null,details,title==='Consejo'?'tech-tip':'tech-error');
    el('strong',title,note);
    el('p',body,note);
  }
  if (g.sources.length) {
    const refs=el('details',null,details,'tech-refs');
    el('summary','Fuentes consultadas',refs);
    for (const [label,url] of g.sources) {
      const link=el('a',label,refs);
      link.href=url; link.rel='noopener noreferrer'; link.target='_blank';
    }
  }
  if (!popup) {
    const examples=g.recipes.map(id=>recipeById.get(id)).filter(r=>r&&!r.personal&&allowedSuggestion(r));
    if (examples.length) {
      const practice=el('details',null,card,'tech-related');
      el('summary','Recetas para practicar · '+examples.length,practice);
      examples.forEach(r=>button(r.title,practice,()=>showRecipe(r.id),{link:true}));
    }
  }
}
function openTechnique(g) {
  const modal=el('dialog',null,document.body,'tech-modal');
  modal.setAttribute('aria-label',g.title);
  button('Volver a la receta',modal,()=>modal.close(),{secondary:true});
  techniqueCard(g,modal,true);
  modal.onclose=()=>modal.remove();
  modal.showModal();
}
function techniqueButton(g,parent,label) {
  const action=button(label,parent,()=>openTechnique(g),{link:true});
  action.classList.add('tech-link');
  action.setAttribute('aria-label','Ver técnica de cocina · '+g.title);
}
function ingredientTechnique(ingredient,row) {
  if (!/\bjuliana\b/i.test(ingredient.name)) return;
  const g=catalog.guides.find(item=>item.id==='juliana');
  if (g) techniqueButton(g,row,'Ver corte en juliana');
}
// A match is limited to the actual phrase in an instruction. Build text nodes
// rather than interpreting personal recipe text as markup.
function preparationList(parent,title,steps) {
  if (!steps?.length) return;
  el('h3',title,parent);
  const list=el('ol',null,parent);
  const words=/(en juliana|en cubos|en cintas|movimientos envolventes|baño maría|desmecha(?:r)?|marina(?:r)? (?:el )?pollo|esponja|molde forrado|escurr(?:e|ir) (?:el )?calabacín|machaca(?:r)? (?:el )?bananos?)(?![a-záéíóúñ])/giu;
  for (const step of steps) {
    const li=el('li',null,list);
    let start=0;
    for (const match of String(step).matchAll(words)) {
      const key=Kitchen.norm(match[0]).split(' ').slice(0,2).join(' ');
      const id=({'en juliana':'juliana','en cubos':'cubos','en cintas':'cintas','movimientos envolventes':'envolver','bano maria':'bano','molde forrado':'molde','esponja':'quinua'})[key]
        || ({desm:'desmechar',mari:'marinar',escu:'escurrir',mach:'banano'})[key.slice(0,4)];
      const g=catalog.guides.find(item=>item.id===id);
      if (!g || (id==='quinua'&&!/quinua/i.test(steps.join(' ')))) continue;
      li.append(document.createTextNode(step.slice(start,match.index)));
      techniqueButton(g,li,match[0]);
      start=match.index+match[0].length;
    }
    li.append(document.createTextNode(String(step).slice(start)));
  }
}
function techniqueLinks(recipe,parent) {
  const guides=catalog.guides.filter(g=>!recipe.personal && g.recipes.includes(recipe.id));
  if (!guides.length) return;
  const section=el('div',null,parent,'tech-links');
  el('h3','Técnicas de esta receta',section);
  guides.forEach(g=>techniqueButton(g,section,g.title));
}
