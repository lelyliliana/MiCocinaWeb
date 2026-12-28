# Mi Cocina Web

Desde el 28 de diciembre de 2026, GitHub Pages muestra una página de contacto para solicitar acceso. La versión publicada ya no incluye el catálogo de muestra. Los enlaces anteriores apuntan a la misma portada. La política de privacidad de Android sigue en [privacidad-android.html](privacidad-android.html).

No publiques catálogos privados ni datos de usuarios en este repositorio. El historial público puede conservar versiones anteriores. El contador de visitas se mantiene en la portada.

## Archivo de la edición familiar anterior al cierre de la muestra

El recetario web muestra 60 recetas completas y 5 técnicas para explorar sin pago. La edición familiar incluye 1.268 recetas, 537 fichas de ingredientes y 36 técnicas en total. Las ventas web están desactivadas en esta etapa. El precio de referencia es $9.900 COP por un único acceso a la web. Google Play funciona por separado.

La muestra incluye búsqueda, exclusiones, ajuste de porciones y sugerencias con la despensa. En una cuenta se pueden guardar favoritos y recetas propias y descargar los datos personales. Los menús, las compras automáticas y la creación de bowls requieren acceso completo. Las listas previas quedan disponibles para consulta.

La publicación en Pages contiene fichas de vista previa. Las cantidades y los pasos exclusivos se recuperan de Firestore tras la verificación de acceso. Publicar aquí archivos privados o el catálogo de trabajo anularía esa separación. Los archivos publicados anteriormente pueden seguir disponibles en copias y en el historial. No deben incluirse datos de usuarios ni exportaciones privadas en este repositorio.

## Archivo de desarrollo previo a la edición familiar

Las secciones siguientes describen la etapa gratuita anterior. Sus cantidades, enlaces y pruebas son referencias históricas.

## Recetario original

Recetario familiar en español para consultar recetas, reconocer ingredientes y aprender técnicas de cocina desde el celular, la tableta o el computador.

## Estado

Aplicación unificada con 1.283 recetas, 545 ingredientes y 37 técnicas. Las 1.865 ilustraciones se sirven desde img/ en archivos SVG. Las 177 imágenes de bocaditos y las 117 de Cocina de diario usan imágenes de estilo fotográfico generadas con IA, en WebP de 480 × 320 píxeles dentro de cada SVG. El catálogo y la interfaz se sirven como archivos estáticos. Para probar en este equipo, ejecuta `python3 -m http.server 4173 --bind 127.0.0.1` y abre http://127.0.0.1:4173/.

## Cocina de diario

[Ver las 113 recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=cocina-de-diario) · [62 ideas con huevo](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=ideas-con-huevo) · [16 omelets](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=omelets)

Las recetas se distribuyen en 17 categorías existentes, entre ellas Desayunos, Arroces, Sopas y Postres. Para ver el grupo completo escribe «Cocina de diario» en el buscador. El diccionario ahora incluye huevo de codorniz, hígado de res, hígado de pollo y mollejas de pollo.

Consulta el [registro de incorporación](docs/cocina-de-diario.md) para revisar las adaptaciones, las fichas y las comprobaciones.

## Bocaditos para compartir

La [búsqueda de bocaditos](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bocaditos) reúne 163 preparaciones en 7 categorías existentes. Cada receta rinde unas 12 piezas o vasos. Se pueden buscar también [tartaletas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=tartaletas), [miniempanadas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=miniempanadas) y [minipostres](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=minipostres).

Se conservaron las 1.006 recetas anteriores. Ver el [registro de las 200 preparaciones revisadas](docs/bocaditos.md) para identificar variantes y equivalencias.

## Recetas con candia

La [búsqueda de candias](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=candias) reúne el mote de berenjena con candia dorada (SOP-016) y seis recetas nuevas. También se encuentran por «okra» y «quimbombó». Se conserva la ficha de candia en Verduras y se mantienen las categorías y la portada.

| Categoría | Receta | Porciones | Candia |
| --- | --- | ---: | ---: |
| Acompañamientos | [Candias al ajillo con limón](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=candias-al-ajillo) | 2 | 200 g |
| Acompañamientos | Candias guisadas en leche de coco | 4 | 400 g |
| Arroces | Arroz con candias y maíz tierno | 4 | 240 g |
| Entradas | Candias crocantes en freidora de aire | 2 | 200 g |
| Sopas | Sopa de candias con ñame y guandú | 4 | 240 g |
| Desayunos | Huevos pericos con candias | 2 | 100 g |

Las fichas CND-001 a CND-006 incluyen ilustraciones generadas con IA, cantidades ajustables y enlaces a técnicas cuando corresponden. El filtro de alérgenos identifica el huevo en los pericos y el posible contacto con trigo en la harina de maíz precocida. Los tiempos son orientativos y las recetas están pendientes de prueba en cocina.

Referencias consultadas para el [corte y salteado de la candia](https://www.butler.k-state.edu/horticulture/gardener-resources/seed-libraries/okra.html), la [cocción con tomate](https://www.nutrition.va.gov/NUTRITION/docs/Recipes/SideDishes/Okra-with-Tomatoes-APR2021.pdf) y la [preparación de los huevos](https://www.fda.gov/food/buy-store-serve-safe-food/seguridad-con-los-huevos).

## La receta número 1.000

Los [chuzos de cerdo marinados](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chuzos-de-cerdo) cierran el primer millar del recetario. La bondiola se adoba en la nevera con naranja agria, cebolla larga, comino, ajo y orégano. Los [pinchos mixtos](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pinchos-mixtos) combinan res y pollo. Busca «chuzos», «brochetas» o «pinchos» para ver ambos.

Los [siete asados](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=asados) (ASA-001 a ASA-007) se reparten entre Almuerzos y cenas y Acompañamientos. En conjunto enlazan las 25 salsas para asados según los filtros activos. La BBQ tradicional forma parte de las costillas. Las sugerencias para servir no alteran las compras. El diccionario incorpora punta de anca y alitas de pollo.

Los [aros de cebolla](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=aros-de-cebolla) (ARO-001 a ARO-003) están en Entradas. Las versiones apanada y rebozada usan una cantidad fija de aceite para todas las tandas. La versión en freidora de aire ajusta el aceite de pincelado según las porciones. El rebozado con cerveza advierte de la posible presencia de alcohol y ofrece una alternativa.

Las diez recetas rinden cuatro porciones ajustables. Los tiempos son orientativos y las preparaciones están pendientes de prueba en cocina. Se añadieron doce ilustraciones generadas con IA.

### Referencias de seguridad alimentaria

- [Temperaturas internas y reposo](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) y [conservación en frío](https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts).
- [Manejo de marinadas y utensilios en la parrilla](https://www.fda.gov/consumers/consumer-updates/barbecue-basics-tips-prevent-foodborne-illness) y [uso del carbón al aire libre](https://www.cpsc.gov/s3fs-public/465CharcoalGrillSafetyTipsWEB_0.pdf).
- [Precauciones al freír](https://www.canada.ca/en/health-canada/services/general-food-safety-tips/cooking-safety.html) y [alcohol en preparaciones cocidas](https://blogs.extension.iastate.edu/answerline/tag/alcohol/).

## Ceviches

[Cinco ceviches de chicharrón](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=ceviches-de-chicharron) en Entradas. Las fichas CEV-001 a CEV-005 incluyen el clásico, el de mango biche, el de aguacate y tomate, el de piña y el picante con ají y maracuyá. La búsqueda [de todos los ceviches](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=ceviches) incluye el vegetal de palmito y pepino (ENS-039). Se admiten «ceviche», «cebiche» y sus plurales.

Cada receta rinde cuatro entradas y parte de 320 g de chicharrón ya cocido y escurrido. El peso y las porciones son ajustables. Las fichas enlazan las preparaciones en olla (FRI-019) y en freidora de aire (FRI-020) según los filtros activos. Las compras cuentan solo el chicharrón preparado. Los tiempos excluyen la cocción de la carne. Las cinco ilustraciones se generaron con IA y las recetas están pendientes de prueba en cocina.

## Sándwiches

[Ver los 18 sándwiches](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=sandwiches). El buscador admite «sándwich», «sandwiches», «sánduches» y «emparedados», con o sin tilde. Para acotar la lista, escribe «sánduche de atún» o «sándwiches de pollo». Se mantienen las categorías existentes.

Las 15 recetas SAN-001 a SAN-015 se suman a las de pavo y vegetales, tortilla de repollo y huevo con cebollín. Cada receta nueva rinde dos sándwiches y admite ajustes de porciones. El cerdo BBQ enlaza la salsa tradicional (ADE-058) y el vegetariano enlaza el hummus (ARA-005). Las listas de compras usan la cantidad del aderezo preparado. Los perfiles de alérgenos incluyen los posibles alérgenos de esas preparaciones.

Son versiones caseras con 15 ilustraciones generadas con IA, pendientes de prueba en cocina. Los tiempos son orientativos y parten del estado de los ingredientes indicado en cada ficha. Se consultó la [tabla de temperaturas internas de FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures).

## Salsas para asados

[Ver las 25 opciones](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=salsas-para-asados) desde la búsqueda «salsas para asados». También se pueden consultar [los dos chimichurris](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chimichurris) y [las tres BBQ](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=salsas-bbq). La categoría sigue siendo Aderezos. El ají con suero conserva su ficha en Conservas y untables y también aparece en Aderezos.

Las 15 recetas nuevas (ADE-056 a ADE-070) y diez preparaciones existentes indican con qué carnes combinan. Las búsquedas «salsas para pollo», «salsas para cerdo» y «salsas para res» consultan esas recomendaciones. Las carnes mencionadas como sugerencias no se agregan a la lista de compras. La salsa barbacoa del diccionario enlaza las tres versiones. Los tacos AIR-016 enlazan la tradicional y la ensalada ENS-049 ofrece el chimichurri argentino como opción. El mojo cubano incorpora la naranja agria al diccionario.

Se revisaron los ingredientes y sus perfiles de alérgenos, incluidas la salsa inglesa y la cerveza rubia. La receta de cerveza advierte que puede quedar alcohol. Las cantidades y los tiempos son orientativos. Son versiones caseras pendientes de prueba en cocina. Se generaron con IA 16 ilustraciones.

### Referencias culinarias y de conservación

- [Chimichurri y salsa criolla argentinos](https://alimentosargentinos.magyp.gob.ar/HomeAlimentos/Marco_Regulatorio/ultimas%20modificaciones/Capitulo_XVI.pdf#page=58)
- [Guasacaca venezolana](https://www.sabrinaseaofcolors.com/2014/11/guasacaca-receta-casera-venezolana.html) y [mojo cubano](https://asassyspoon.com/mojo-marinade/)
- [USDA sobre la separación de las marinadas](https://ask.fsis.usda.gov/article/Se-pueden-volver-a-utilizar-las-marinadas-para-carnes) y [Penn State Extension sobre las hierbas y el ajo en aceite](https://extension.psu.edu/canning-and-freezing-questions-and-answers)

## Purés de papa

[Ver las diez variedades](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pures-de-papa) en Acompañamientos. También puedes buscar «purés de papa», «pure de papas» o «puré de patatas».

Las fichas PUR-001 a PUR-010 incluyen el [puré tradicional](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pure-de-papa), papa criolla, queso costeño, ajo asado, tocineta, gratinado, zanahoria, champiñones, cebolla caramelizada y aceite de oliva con romero. Esta última versión utiliza agua de cocción y aceite, sin ingredientes lácteos. Cada ficha parte de cuatro porciones ajustables. Los tiempos son orientativos y las recetas están pendientes de prueba en cocina. Las ilustraciones se generaron con IA.

El puré tradicional se agregó a las guarniciones de NAV-002, NAV-008, NAV-009, NAV-010, NAV-012, NAV-013 y NAV-014. Los enlaces entre recetas respetan los filtros de ingredientes y alérgenos.

## Camarones

[Ver las ocho recetas con camarón](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=camarones). Las búsquedas «camarón» y «camarones» muestran primero las tres preparaciones nuevas, seguidas de cuatro ensaladas y un burrito.

| Ficha | Preparación | Categoría principal |
| --- | --- | --- |
| CAM-001 | [Cóctel de camarón](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=coctel-de-camaron) con salsa rosada y cebolla morada | Entradas |
| CAM-002 | [Camarones al ajillo](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=camarones-al-ajillo) con ajo dorado, mantequilla y perejil | Almuerzos y cenas |
| CAM-003 | [Camarones apanados crujientes](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=camarones-apanados) en sartén | Fritos |

La ficha del cóctel usa el peso escurrido del camarón cocido. Las otras dos usan el peso del camarón crudo ya pelado. El aceite de fritura se calcula por sartén. Las tres fichas declaran crustáceos. El ajillo enlaza la ensalada ENS-023 como variante y conserva su ficha original.

Recetas caseras con ilustraciones generadas con IA y tiempos orientativos, pendientes de prueba en cocina. Se consultaron la [versión colombiana del cóctel](https://www.mycolombianrecipes.com/es/coctel-de-camarones/) y las [recomendaciones de la FDA sobre cocción y refrigeración](https://www.fda.gov/food/buy-store-serve-safe-food/safe-food-handling).

## Cafés

[Ver las 30 bebidas con café](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=cafes). En Recetas, abre Categoría y elige Cafés dentro de Bebidas por tipo.

Las fichas CAF-001 a CAF-025 incluyen tinto colombiano, café con panela, preparaciones de cafetería, versiones con hielo y postres de café. La selección también muestra tres frappés (DUL-034, FRP-001 y FRP-002), la crema de whisky (BEB-009) y la crema de café (BEB-010). Estas cinco fichas conservan sus identificadores y filtros de origen. Busca «cafés» para ver las bebidas o «café» para incluir panes y postres.

El diccionario distingue el café molido del soluble y del café ya preparado. La ficha de café preparado explica cómo hacer una base de filtro y enlaza tres métodos. También se incorporó el agua tónica. Las 27 ilustraciones nuevas se generaron con IA. Las proporciones y tiempos son orientativos y las recetas no se han probado en cocina.

Las versiones caseras se adaptaron con apoyo de las guías de [espresso](https://coffeehow.co/how-to-make-espresso/), [café vietnamita con filtro phin](https://nguyencoffeesupply.com/blogs/vietnamese-coffee-brew-guide/vietnamese-iced-coffee), [extracción en frío](https://athome.starbucks.com/brewing-guide/how-make-cold-brew-coffee-mason-jar) y [café irlandés](https://iba-world.com/iba-cocktail/irish-coffee/). El cold brew de esta colección reposa en la nevera y la versión de café irlandés usa menos whisky que la fórmula de la IBA.

## Tamales, pasteles y envueltos

[Ver las 16 recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=tamales-y-pasteles) · [Buscar tamales de arroz](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=tamales-de-arroz)

| Grupo | Fichas | Preparaciones |
| --- | --- | --- |
| [Pasteles costeños](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pasteles-costenos) | TAM-001 a TAM-005 | Cerdo, pollo, tres carnes, costilla de cerdo y gallina criolla. |
| [Tamales](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=tamales) | TAM-006 a TAM-012 y TAM-016 | Tolimense, santandereano, valluno, antioqueño, huilense, bogotano, de pipián y vegetariano de arroz. |
| [Envueltos](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=envueltos) | TAM-013 a TAM-015 | Mazorca con queso campesino, maduro con coco y panela, yuca con carne. |

El selector reúne las 16 fichas en «Tamales, pasteles y envueltos». Los enlaces por variedad usan el buscador. La búsqueda «tamales de arroz» reúne los cinco pasteles del Caribe, el huilense y el vegetariano. El tolimense combina maíz y arroz. La búsqueda de la palabra «tamal» evita coincidencias dentro de «nixtamalizada».

Cada ficha enlaza a la técnica ilustrada «Cómo envolver y amarrar tamales y pasteles», accesible también desde Técnicas. Incluye el amarre en cruz, el cierre superior del tolimense y el uso de ameros. Los recortes de hoja figuran en la lista de ingredientes y el hilo de cocina en los utensilios.

Son adaptaciones caseras con tiempos y porciones orientativos, pendientes de prueba en cocina. Los pasteles usan guisos cocidos y arroz parcialmente cocido. Para los tamales de maíz se indica harina precocida. En el pipián se utiliza papa criolla y en el bogotano se prescinde de la longaniza. El envuelto de mazorca se arma en ameros con queso en el centro y el de maduro lleva coco y panela. Las fichas BLL-006 y BLL-010 siguen disponibles sin cambios.

### Referencias regionales y de conservación

- [Paseo de olla, pastel de arroz y amarre en bijao](https://mng.mincultura.gov.co/Sitios/patrimonio/bibliotecas-de-cocinas/tomos/tomo10.pdf#page=72) y [Gran libro de la cocina colombiana, tamales regionales](https://mng.mincultura.gov.co/Sitios/patrimonio/bibliotecas-de-cocinas/tomos/tomo09.pdf#page=108).
- [Ministerio de Cultura, Tolima](https://patrimonio.mincultura.gov.co/SiteAssets/Paginas/Publicaciones-biblioteca-cocinas/Tolima.pdf#page=10), [Mi Santander sabe](https://patrimonio.mincultura.gov.co/salvaguardiapci/Politica-para-el-Conocimiento/Documents/Publicaciones/Mi%20Santander%20Sabe.pdf#page=19) e [inventario de cocinas tradicionales, Cauca y Valle](https://patrimonio.mincultura.gov.co/SiteAssets/Paginas/INVENTARIO-DE-RECETAS-DE-COCINAS-TRADICIONALES-COLOMBIANAS/Matriz%20inventario%20actualizada.pdf#page=33).
- [Huila Travel, tamal huilense](https://huila.travel/public/index.php/inventario/29) y [Recetario santafereño, tamal bogotano](https://repositoriosed.educacionbogota.edu.co/bitstream/001/1257/1/Recetario_santafereo.pdf#page=86).
- [Temperaturas internas](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures), [refrigeración](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety), [arroz cocido](https://www.food.gov.uk/sites/default/files/media/document/sfbb-chinese-05-cooking-04-rice_0.pdf) y [preparación de la yuca](https://www.foodstandards.gov.au/consumer/prevention-of-foodborne-illness/cassava).

## Pasabocas estilo sushi

[Las 18 recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pasabocas) se encuentran en la categoría «Pasabocas estilo sushi». Las búsquedas «sushi» y «pasabocas» también muestran el conjunto.

| Grupo | Recetas | Contenido |
| --- | --- | --- |
| [Salados](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pasabocas-salados) | 10 | Rollos de arroz con pollo, atún o carne, tortilla de huevo, zanahoria, calabacín y cuatro recetas de pan o pepino que ya estaban en el catálogo. |
| [Costeños](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pasabocas-costenos) | 4 | Maduro con queso, maduro con carne y arroz, yuca con suero, arroz con coco, pollo y mango. |
| [Dulces](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pasabocas-dulces) | 4 | Banano con chocolate y maní, crepes de fresa, maduro con bocadillo y arroz con leche y frutas. |

PSB-001 a PSB-014 parten de cuatro porciones de tres bocados. Las cantidades y el rendimiento se ajustan al cambiar las porciones. Los pasos describen la tanda original. Son versiones caseras de tiempos y rendimientos aproximados, pendientes de prueba en cocina.

El campo `snackType` permite agrupar RES-015, NAV-025, LON-003 y LON-011 sin duplicar fichas ni sustituir sus categorías, colecciones, ingredientes o instrucciones. Los filtros de alérgenos e ingredientes siguen aplicándose a la selección.

Referencias para el manejo de los alimentos en [FoodSafety.gov](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety), la [cocción del huevo](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures), el [enfriamiento del arroz](https://www.food.gov.uk/sites/default/files/media/document/sfbb-chinese-05-cooking-04-rice_0.pdf) y la [preparación de la yuca](https://www.foodstandards.gov.au/consumer/prevention-of-foodborne-illness/cassava).

## Tortas de plátano maduro

[Ver las tres tortas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=tortas-de-maduro) · Repostería y Postres

| Ficha | Preparación | Rendimiento aproximado |
| --- | --- | --- |
| BIZ-051 | [Al horno con queso costeño](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=maduro-con-queso) | 8 porciones |
| BIZ-052 | [Con queso campesino y bocadillo de guayaba](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=maduro-con-bocadillo) | 9 porciones |
| BIZ-053 | [En sartén con rodajas doradas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=maduro-en-sarten) | 4 porciones |

Las tres versiones usan plátano maduro pesado sin cáscara. Comparten el término de búsqueda «torta de maduro». El pan de plátano maduro y canela conserva su ficha PAN-033. Los tiempos y rendimientos de las nuevas recetas son orientativos y están pendientes de prueba en cocina.

Referencias para las adaptaciones caseras de [horno](https://www.recetasnestle.com.co/recetas/torta-de-platano-maduro) y [sartén](https://www.atlantico.gov.co/images/stories/capital/Adultos/PalabrasMayores/atlanticosaberico82-192.pdf#page=97), y para la [cocción del huevo](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) y la [refrigeración](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety).

## Dulces de Semana Santa

[Ver las nueve recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=semana-santa) · Postres · POS-137 a POS-145

La colección reúne preparaciones caseras de ñame, papa, papaya verde, arroz, pan, mongo mongo, coco, piña y corozo. Cada ficha explica cómo reconocer el punto del dulce por su textura. Los rendimientos y tiempos son orientativos. Las recetas están pendientes de prueba en cocina.

El arroz con leche y canela es distinto de DUL-016, que lleva almendras y dátiles. El dulce de pan se cocina en olla con pan blanco del día anterior. El mongo mongo es una adaptación para una tanda pequeña en una jornada. El dulce de corozo se presenta colado y sin semillas.

Busca «Dulces de Semana Santa» para reunir las nueve recetas. Las búsquedas «dulce de papa» y «dulce de coco» distinguen el plato de la papaya y del bollo dulce de coco. El diccionario incluye el pan blanco y los vínculos con los ingredientes de las nueve fichas. La búsqueda «Sabores de mi tierra» reúne 66 recetas.

### Referencias de la colección

- [Alcaldía de Montería, feria de dulces de Semana Santa](https://www.monteria.gov.co/publicaciones/3952/monteria-me-sabe-a-tradicion-empezo-a-endulzar-la-semana-santa/) y [tradición del mongo mongo](https://www.monteria.gov.co/publicaciones/3972/mongo-mongo-el-rey-de-los-dulces-en-el-festival-monteria-me-sabe-a-tradicion/).
- [Ministerio de Cultura, inventario de cocinas tradicionales colombianas](https://patrimonio.mincultura.gov.co/SiteAssets/Paginas/INVENTARIO-DE-RECETAS-DE-COCINAS-TRADICIONALES-COLOMBIANAS/Matriz%20inventario%20actualizada.pdf#page=96) y [Secretos para contar, Comidas de Semana Santa en Córdoba](https://secretosparacontar.org/wp-content/uploads/2024/01/El-hombre-y-su-cultura_0-9bc.pdf#page=129). Las versiones familiares varían en sus frutas, especias y leches.
- [FoodSafety.gov, refrigeración](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety) y [Food Standards Agency, conservación del arroz cocido](https://www.food.gov.uk/sites/default/files/media/document/sfbb-childminders-pack_0_1.pdf#page=22).

## Chocoflan

[Chocoflan (pastel imposible)](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chocoflan) · POS-136 · Postres

La ficha separa el caramelo, el flan de vainilla y el bizcocho para distinguir las cantidades de ingredientes que se repiten. Rinde unas 12 porciones en un molde de corona de 3 litros. La preparación y los tiempos son orientativos y están pendientes de prueba en cocina. Se puede buscar también como «chocoflam» o «pastel imposible».

Referencias para la técnica de las dos capas y el manejo del huevo y la refrigeración en [King Arthur Baking](https://www.kingarthurbaking.com/recipes/chocoflan-recipe) y FoodSafety.gov ([temperaturas](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures), [conservación](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety)).

## Excluir ingredientes

En Recetas, Favoritos y Puedo preparar, abre los filtros junto a Categoría y elige «Excluir ingredientes». Busca por nombre o sinónimo, sin necesidad de escribir tildes. El botón muestra cuántas recetas quedan con la búsqueda, la categoría y el alérgeno actuales. Si eliges varios ingredientes, la receta se oculta con que contenga uno de ellos.

- «Aceites» incluye los aceites registrados y los tomates secos en aceite. «Azúcares» incluye azúcar común, morena, de coco y mascabado. La miel y la panela se eligen por separado. También puedes seleccionar una sola variedad.
- «Elegidos» permite revisar la selección. Cerrar sin aplicar descarta los cambios. «Quitar» borra las exclusiones de ingredientes sin cambiar los demás filtros.
- La selección se conserva al cambiar de sección hasta quitarla o recargar la página. No se sincroniza con la cuenta ni modifica las recetas, el menú o las compras.

El filtro usa identificadores del catálogo, incluidos los ingredientes opcionales, las preparaciones vinculadas y las alternativas reconocidas en las notas de ingredientes. Considera también las recetas personales cargadas. No deduce la composición de productos envasados ni analiza todos los pasos. No certifica la ausencia de alérgenos.

Comprobación con el catálogo público de 865 recetas sin otros filtros. Al excluir Aceites y Azúcares quedan 392 recetas. Al excluir Aceites en Fritos se muestran las dos versiones de chicharrones, que se cocinan con su propia grasa. Al quitar el filtro se ven las 25 recetas de la categoría.

## Panadería colombiana

[Las siete recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=panaderia-colombiana) · [Pandebonos](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pandebono) · [Pan de yuca](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pan-de-yuca) · [Pan de queso](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pan-de-queso) · [Almojábanas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=almojabanas)

Las fichas PAN-041 a PAN-047 también se encuentran en Panes. Se puede buscar «pan de bono» o «pandebono» para obtener las mismas tres versiones. Se mantiene PAN-029, elaborado con almendras y psyllium. Las siete incorporaciones son adaptaciones caseras sin prueba de cocina. Las imágenes son ilustraciones generadas con IA.

- PAN-041 a PAN-043 combinan almidón agrio de yuca, harina de maíz precocida y dos quesos. Hay una versión valluna, una rellena de bocadillo y una para freidora de aire.
- PAN-044 usa almidón agrio para las herraduras de yuca. PAN-045 se prepara con maíz blanco trillado remojado, cocido y molido.
- PAN-046 y PAN-047 usan queso campesino y maíz amarillo precocido. Se añadió la ficha de arequipe tradicional, distinta de la de arequipe sin azúcar añadida.
- Los perfiles marcan leche en las siete recetas y huevo en seis. Los rellenos llevan azúcar. Se conserva la advertencia sobre trigo de la harina precocida. Los filtros no sustituyen la revisión del empaque.

Referencias culinarias para las adaptaciones

- [Pandebonos colombianos, My Colombian Recipes](https://www.mycolombianrecipes.com/es/pandebonos-colombianos/)
- [Amasijos, Biblioteca Básica de Cocinas Tradicionales de Colombia, tomo 3](https://mng.mincultura.gov.co/Sitios/patrimonio/bibliotecas-de-cocinas/tomos/tomo03.pdf#page=123)
- [Pandequesos, Paseo de olla](https://www.quindio.gov.co/home/docs/items/item_189/2019/Inicio_cultura/LISTADO_DOCUMENTOS_CENTRO_DE_DOCUMENTACION_DEL_PATRIMONIO_CULTURAL/Paseo_de_olla.pdf#page=271)
- [Pandequeso paisa, Mesa Colombiana](https://cocinadecolombia.com/recetas/pandequeso)
- [Almojábanas, Colombia.com](https://www.colombia.com/gastronomia/recetas-colombianas/almojabanas-r251)
- [Pandebonos en freidora de aire, ElectroPepe](https://electropepeairfryer.com/recetas_electropepe_airfryer.pdf#page=113)

## Loncheras

[27 ideas para llevar](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=loncheras) · [10 escolares](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=loncheras-escolares) · [7 para el trabajo](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=loncheras-trabajo) · [5 para cuidarse](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=loncheras-para-cuidarse) · [5 económicas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=loncheras-economicas)

La categoría «Loncheras» reúne las 27 ideas. Las 13 recetas LON-001 a LON-013 cuentan con ilustraciones propias, porciones ajustables y perfiles de alérgenos. Las otras 14 mantienen su identificador, sus ingredientes y su categoría original. Así se conservan los favoritos y se evita contar dos veces la misma preparación.

- Escolares comparte ARE-010, AIR-003, PAN-041 y PAN-046. Las arepitas usan la misma masa y el mismo relleno en formato pequeño.
- Para el trabajo comparte ARR-002, BUR-003, ENS-036, ENS-058 y PAN-044.
- Para cuidarse comparte ENS-077 y COM-021. Es una agrupación de ideas sin indicación dietética.
- Económicas comparte COM-017, BLL-010 y AIR-051.

Al abrir Ingredientes y preparación, el apartado Para llevar explica cómo empacar la comida. La fruta y el agua son sugerencias individuales que respetan las exclusiones y no se incorporan a las compras. Las minipizzas enlazan el pan pita ARA-007. El filtro de ingredientes considera también esa preparación. Las recetas nuevas son propuestas caseras sin prueba de cocina. Ajusta el corte y la porción a la edad de quien las va a comer.

Referencias de conservación y cocción

- [Transporte en frío en loncheras, Virginia Cooperative Extension](https://eatsmartmovemoreva.org/wp-content/uploads/2024/05/Pack-It-Cookbook_May-2024.pdf#page=29)
- [Cadena de frío y conservación en caliente, USDA](https://ask.fsis.usda.gov/article/Que-es-la-Zona-de-peligro)
- [Arroz cocido, Food Standards Agency](https://www.food.gov.uk/print/pdf/node/4286#page=2)
- [Temperaturas internas, FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)

## Antojos cremosos

[Las 42 recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=antojos-cremosos) · [10 bebidas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bebidas-cremosas) · [7 untables](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=untables-dulces) · [Mousse de chocolate y aguacate](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=mousse-de-aguacate) · [Arroz con leche vegetal](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arroz-con-leche-vegetal)

DUL-001 a DUL-042 son adaptaciones caseras de una selección de 45 ideas. Se conservaron las fichas existentes AIR-051 y BIZ-004 para las galletas de avena con banano y el bizcocho de taza. DUL-027 reúne las bolitas y las trufas de dátiles con dos coberturas. Las porciones, los tiempos y las cantidades son estimaciones pendientes de prueba en cocina.

Las categorías principales son Postres (15), Bebidas (10), Conservas y untables (7), Meriendas (4), Desayunos (3), Repostería (2) y Bases (1). Las categorías secundarias reutilizan las mismas fichas. Se añadieron avellanas, agar-agar, arroz soplado, té negro, bebida de avena y cardamomo. Cada receta e ingrediente nuevo tiene su propia ilustración generada con IA en WebP dentro de SVG.

Se adaptaron las cantidades de endulzantes y se reemplazaron los jarabes por fruta, dátiles, panela o azúcar según el plato. La colección no garantiza ausencia de azúcares ni de alérgenos. El filtro «Azúcares» incluye azúcar común y de coco. La panela y el dátil se seleccionan por separado. Revisar las etiquetas de panes, bebidas vegetales y cacao. Las fichas con mantequillas de maní y almendras o crema de coco enlazan las bases caseras y el filtro incorpora sus ingredientes.

Referencias para la cocción y el enfriado · [Temperatura de las preparaciones con huevo](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) y [enfriamiento del arroz](https://www.food.gov.uk/print/pdf/node/4286#page=2).

## Dips y cremas para picar

[Abrir las 22 opciones](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=dips). Las búsquedas «dip» y «dips» muestran la misma selección. Las primeras doce son nuevas y tienen ilustración propia. Las otras diez conservan su identificador, su categoría original y las referencias de favoritos, menú y compras.

- DIP-001 a DIP-006 incluyen tocineta, pollo desmechado, atún con mayonesa, espinaca gratinada, maíz tierno y cebolla caramelizada.
- DIP-007 a DIP-012 incluyen piña con jamón, queso costeño con ají dulce, cheddar para nachos, pimentón asado, champiñones y pollo búfalo.
- ADE-007, ADE-013, ADE-021, ADE-023, ADE-051, AIR-033, MIC-001, CON-010, CON-012 y ARA-005 comparten la categoría sin duplicar recetas.

Cada ficha ofrece tres sugerencias en «Para acompañar». Los enlaces llevan a las recetas de patacones, chips de batata, pan pita o pan de yuca y a las fichas de vegetales y totopos. Los acompañamientos se filtran por separado y no se agregan al cálculo de faltantes ni a las compras. Las galletas saladas se sugieren únicamente sin filtros de ingredientes ni alérgenos porque su composición depende del producto.

Con el catálogo público, excluir pescado deja 21 opciones y excluir leche deja 6. Los filtros no certifican ausencia de alérgenos. Las porciones y los tiempos son estimados. Las doce recetas nuevas quedan pendientes de prueba en cocina.

Las preparaciones son versiones caseras. La combinación de pollo, queso crema y salsa picante parte del [dip de pollo búfalo de Frank’s](https://www.franksredhot.com/en-us/recipes/franks-redhot-buffalo-chicken-dip-), adaptada a la sartén con cheddar y cayena. Las indicaciones de refrigeración, tiempo fuera de la nevera y recalentado siguen las [recomendaciones de FoodSafety.gov](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety).

## Chorizos caseros

[Las dos preparaciones](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chorizos) · [Con tripa natural](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chorizos-con-tripa) · [Sin tripa en sartén](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chorizos-sin-tripa)

COL-003 y COL-004 comparten el aliño de cebolla larga, ajo, comino, orégano, paprika y vinagre de manzana. Rinden seis chorizos de cerdo por receta. Las cantidades y los tiempos son estimados y quedan pendientes de prueba en cocina. Ambas fichas se encuentran en Proteínas y en Almuerzos y cenas. La tripa natural de cerdo tiene una ficha ilustrada y solo se necesita en COL-003.

Para comprobar el buscador, «chorizo» y «chorizos caseros» devuelven dos recetas. «Chorizos sin embutidora» devuelve COL-004. Al excluir la tripa natural se conserva COL-004 y al excluir la carne molida de cerdo se ocultan ambas. Al cambiar de seis a tres porciones, la carne baja de 600 a 300 g.

El aliño y el formado se adaptan de [Colombia.com](https://www.colombia.com/gastronomia/recetas-colombianas/chorizos-caseros-r947) y [Porcello](https://porcello.com.co/recetas/chorizo-antioqueno-casero-con-manteca-porcello/). Son chorizos frescos sin curado ni secado. Se eligió una temperatura interna de 72 °C, redondeando hacia arriba el [mínimo del USDA para embutidos de cerdo crudo](https://ask.fsis.usda.gov/article/What-are-some-different-types-of-sausages). La conservación sigue la [tabla de FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts).

## Chicharrones crocantes

[Las dos recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chicharrones) · [En olla](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chicharrones-olla) · [En freidora de aire](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=chicharrones-airfryer)

FRI-019 y FRI-020 se comparten entre Fritos, Acompañamientos y Proteínas. Cada ficha parte de cuatro porciones ajustables. Son adaptaciones caseras con tiempos orientativos, pendientes de prueba en cocina. Las tres ilustraciones se generaron con IA.

La panceta fresca se registra como «tocino carnudo con cuero». El ingrediente ya cocinado «chicharrón en trozos» conserva sus cinco usos anteriores. Sus enlaces de preparación respetan los filtros activos sin sumar ingredientes adicionales a las compras. Al buscar «chicharrón» o «chicharrones» se muestran primero las dos recetas de base.

- Para las tiras con paticas se tomó como referencia la cocción en agua y grasa propia del [recetario del ICBF](https://www.icbf.gov.co/sites/default/files/caracterizacion-composicion-18-preparaciones-tradicionales-icbf1_0.pdf#page=20).
- Para los cubos se adaptaron la [distribución por tandas](https://www.almacenesfuller.com.co/chicharron-de-cerdo-en-freidora-de-aire/) y el [dorado a dos temperaturas](https://www.pulzo.com/vivir-bien/como-preparar-unos-crocantes-chicharrones-air-fryer-PP2027800A).
- [Referencia para la temperatura interna y el reposo de los cortes de cerdo](https://www.foodsafety.gov/print/pdf/node/10?id=safe-min#page=2).

## Hallacas

[Ambas recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=hallacas) · [Costeñas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=hallacas-costenas) · [Venezolanas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=hallacas-venezolanas)

Las dos se encuentran en Almuerzos y cenas al buscar hallacas, hayacas o ayacas. Cada ficha rinde ocho unidades ajustables. Son adaptaciones caseras sin prueba de cocina, con tiempos orientativos e ilustraciones generadas con IA.

- HAL-001 lleva zanahoria en la masa, guiso de pollo y cerdo y envoltura de bijao. Se inspira en la [hayaca barranquillera de Mesa Colombiana](https://cocinadecolombia.com/recetas/hayaca-barranquillera).
- HAL-002 lleva masa fina con achiote, res, cerdo, pollo y adornos en hoja de plátano. Referencias de [Fundación FADE](https://www.fundacionfade.org/mujeresconectadas/wp-content/uploads/2021/12/Receta-hallacas-venezolanas.pdf) y [Fundación Empresas Polar y ULA](https://www.slan.org.ve/wp-content/uploads/Recetario-de-preparaciones-a-base-de-Platano.pdf#page=50).
- La temperatura de referencia para el pollo y el relleno se basa en la [tabla de FoodSafety.gov](https://www.foodsafety.gov/print/pdf/node/10?id=safe-min). Los filtros conservan las advertencias del catálogo. Al excluir las pasas queda solo HAL-001.

## Pollo apanado

[Pollo apanado crujiente en sartén](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pollo-apanado) · FRI-018 · Fritos, Almuerzos y cenas y Proteínas.

La ficha rinde cuatro filetes de pechuga y se encuentra también por «milanesa de pollo» y «pollo empanizado». ENS-038 conserva su preparación de pollo al horno con manzana y miel mostaza. FRI-018 utiliza harina, huevo y pan rallado. El aceite se calcula por sartén y se mantiene al ajustar las porciones. El perfil incluye huevo, trigo y gluten, y señala leche y soya como posibles según el pan rallado.

Receta casera con tiempos orientativos, pendiente de prueba en cocina. Ilustración generada con IA. [Referencia de higiene y cocción del pollo, CDC](https://www.cdc.gov/food-safety/es/foods/el-pollo-y-la-intoxicacion-alimentaria.html).

## Carnero guisado

[Carnero guisado al estilo sabanero](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=carnero-guisado) · COL-002 · Almuerzos y cenas, Proteínas y Sabores de mi tierra.

Adaptación casera en olla para cuatro porciones. La paleta deshuesada se adoba en frío, se dora por tandas y se cocina despacio con ají dulce, dos cebollas y tomate. El tiempo depende del corte y de la edad del animal. Las cantidades y los tiempos son orientativos, pendientes de prueba en cocina. El diccionario incorpora carne de carnero. Se añadieron dos ilustraciones generadas con IA.

Referencias para la adaptación sabanera y el manejo de la carne

- [Adriana Florez, carnero guisado en Sincelejo](https://cookpad.com/co/recetas/15738420)
- [Caracol Radio, preparación en San Antonio de Palmito](https://caracol.com.co/2022/12/31/asi-se-disfruta-el-carnero-guisado-en-sucre/)
- [USDA, adobo refrigerado](https://ask.fsis.usda.gov/article/How-long-can-meat-and-poultry-be-marinated)
- [Food Standards Agency, cocción y temperatura en el centro](https://www.food.gov.uk/safety-hygiene/cooking-your-food)

## Lechona casera

[Lechona rellena casera en molde](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=lechona) · COL-001 · Almuerzos y cenas.

La adaptación para seis porciones usa bondiola, arroz, arveja amarilla entera y una pieza de cuero que cubre el relleno. El molde metálico evita la costura y permite usar el horno de casa. La ficha explica cómo cambiar de molde según las porciones. Tiempos y rendimiento estimados, pendientes de prueba en cocina. Se sumaron dos ingredientes al diccionario y tres ilustraciones generadas con IA en WebP dentro de SVG.

Referencias de preparación y temperatura interna · [Fedearroz](https://fedearroz.com.co/es/cereal-milenario/recetas/cojin-de-lechona/), [Porkcolombia](https://comemascarnedecerdo.co/recetas/lechona-casera/) y [FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures).

## Sabores árabes

[Las siete recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=especial-arabe) · [Las 14 recetas de Comida árabe](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=comida-arabe)

- [Arroz con lentejas y cebolla dorada (mujadara)](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=mujadara)
- [Hojas de parra rellenas de carne y arroz (warak enab)](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=hojas-de-parra)
- [Falafel de garbanzos con perejil y cilantro](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=falafel)
- [Shawarma de pollo en pan pita con salsa de yogur](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=shawarma)
- [Hummus cremoso de garbanzos y tahini](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=hummus)
- [Berenjenas al horno con carne y piñones (sheikh el mahshi)](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=berenjenas-arabes)
- [Pan pita casero (pan árabe)](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pan-pita)

ARA-001 a ARA-007 son adaptaciones caseras con porciones y tiempos estimados, pendientes de prueba en cocina. Las fichas comparten sus identificadores con las categorías secundarias. El pan pita se enlaza desde el fattoush y el shawarma. El hummus se enlaza desde las cuatro fichas que lo usan. Las exclusiones consideran los ingredientes de esas preparaciones caseras. El hummus con tahini contiene ajonjolí. Para productos comprados hay que revisar la etiqueta.

El diccionario incorpora garbanzos secos, hojas de parra en salmuera y levadura seca instantánea. Se añadieron diez ilustraciones generadas con IA y optimizadas en WebP dentro de SVG.

Referencias culinarias y de cocción consultadas para las adaptaciones

- Feel Good Foodie · [Mujadara](https://feelgoodfoodie.net/recipe/mujadara/), [hojas de parra](https://feelgoodfoodie.net/recipe/lebanese-stuffed-grape-leaves/), [shawarma](https://feelgoodfoodie.net/recipe/chicken-shawarma/) y [hummus](https://feelgoodfoodie.net/recipe/best-hummus/).
- [Falafel](https://www.themediterraneandish.com/how-to-make-falafel/) · [Berenjenas](https://shitayib.com/recipe/sheikh-mahshi-en?lang=en) · [Pan pita](https://www.kingarthurbaking.com/recipes/golden-pita-bread-recipe) · [Temperaturas internas de cocción](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures).

## Ensaladas para variar y comida árabe

[40 ensaladas nuevas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=ensaladas-para-variar) · [99 ensaladas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=ensaladas) · [Comida árabe](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=comida-arabe)

ENS-062 a ENS-101 son 40 preparaciones para cuatro porciones ajustables. Hay opciones con frutas, legumbres, verduras asadas, pollo, camarones y pasta. Se especifica el peso de los alimentos cocidos cuando la receta parte de ellos. Los tiempos y rendimientos son estimados y están pendientes de prueba en cocina.

La primera selección de Comida árabe reúne el [tabulé](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=tabule), el [fattoush](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=fattoush), el pepino con yogur, la balela, la papa con limón y el repollo con menta. Estas seis fichas aparecen también en Ensaladas. El quibbe FRI-017 conserva Fritos como categoría principal. Se comparte cada ficha sin duplicar sus cantidades, favoritos ni identificadores. Las 16 ensaladas en frasco permanecen en su categoría.

El diccionario incorpora pan pita de trigo, zumaque molido, rábano rojo, dátil sin hueso y alga wakame seca. Las 45 ilustraciones nuevas se generaron con IA y se sirven en WebP dentro de SVG. Los filtros usan los ingredientes registrados. Conviene revisar la etiqueta de cada producto, en especial panes, salsas y conservas.

### Referencias culinarias y de manipulación

- [Tabulé](https://feelgoodfoodie.net/recipe/traditional-lebanese-tabbouleh-salad/), [fattoush](https://feelgoodfoodie.net/recipe/lebanese-fattoush-salad/) y [pepino con yogur](https://feelgoodfoodie.net/recipe/cucumber-yogurt-sauce/), Feel Good Foodie.
- [Balela](https://www.themediterraneandish.com/balela-salad-recipe/), The Mediterranean Dish. [Sunomono](https://www.justonecookbook.com/sunomono-with-cucumber-and-wakame/), Just One Cookbook.
- [Productos frescos](https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely), FDA. [Yuca de mesa](https://www.foodstandards.gov.au/consumer/prevention-of-foodborne-illness/cassava), FSANZ. [Cocción de legumbres](https://reallifegoodfood.umn.edu/kitchen-skills-and-tips/preparing-dried-beans-and-peas), Universidad de Minnesota.

## Inicio y navegación

[Mi Cocina](https://lelyliliana.github.io/MiCocinaWeb/) abre directamente en Recetas. El buscador, la categoría y la primera ficha están disponibles sin iniciar sesión. Los enlaces de colección conservan su filtro inicial. El selector presenta una opción por categoría y solo desglosa «Bebidas por tipo». Los enlaces anteriores a variedades de loncheras, pasabocas, tamales, pasteles y envueltos abren una búsqueda que se puede borrar para volver a ver el recetario completo.

«Acerca de Mi Cocina» reúne la presentación, la terminal de chistes y los accesos rápidos. En celular y tableta se abre desde el menú de la sección actual, arriba a la derecha. En escritorio se accede desde la cabecera. Al cerrar el diálogo se mantienen la ficha, la búsqueda y los filtros.

Al avanzar en el carrusel se añade una sola entrada al historial. Atrás regresa a la primera tarjeta de los resultados actuales y conserva los filtros. Desde la primera tarjeta se mantiene la salida normal del navegador. El historial contiene únicamente el nivel de navegación. Las posiciones y los borradores del carrusel se conservan en memoria mientras la vista siga montada. El cambio de lista reinicia el carrusel.

## Identidad visual

«Acerca de Mi Cocina» muestra [Mi Cocina con la firma de lelyliliana](marca/mi-cocina.svg). La cabecera usa el [símbolo](marca/simbolo.svg) y el [nombre](marca/nombre.svg) por separado para ajustarlos al ancho de la pantalla. Los trazos del gorro evocan el vapor y las pistas de un circuito. El diseño adapta la imagen aportada por Leli con asistencia de IA y se sirve como SVG sin fuentes externas.

El [icono](marca/icono.svg) lleva un fondo crema para mantener el contraste en pestañas claras y oscuras. Las versiones PNG se usan en los accesos directos de la pantalla de inicio. El manifiesto conserva la navegación en el navegador.

## Conservas y untables

[Ver las 23 conservas y preparaciones para untar](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=conservas). Las fichas CON-001 a CON-015 tienen ilustración individual, cantidades ajustables y un enlace a una técnica común de refrigeración. El selector de categorías mantiene las subsecciones exclusivamente para bebidas.

- [Ají con suero costeño](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=aji-con-suero). Salsa fresca con suero de leche pasteurizada, preparada aparte del vinagre de ají. Se indica el alérgeno leche.
- [Encurtidos y picadillos](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=encurtidos). Cebolla morada, pepino con eneldo, verduras mixtas, ajos laminados, picadillo con ají dulce y pepino agridulce con mostaza.
- [Para untar](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=untables). Pasta de cebolla y ajo, ajo asado, berenjena con ajonjolí, mermelada de ají dulce y pimentón, y zanahoria con garbanzos. La búsqueda también incluye el ají con suero y el pepino agridulce.
- [Vinagres aromatizados](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=vinagres). Ají y ajo, piña y jengibre, y ajo con tomillo y orégano. Se parte de vinagre alimentario comercial con 5 % de acidez para preparar condimentos de infusión corta en frío tras el calentamiento. No se fermenta vinagre desde cero.

Se preparan lotes pequeños para refrigerar a 4 °C o menos. Los plazos de consumo se cuentan desde la elaboración, incluido el reposo. Son límites prudentes para estas versiones domésticas, sin validación de vida útil. No son fórmulas para envasado, almacenamiento a temperatura ambiente o venta. Recetas adaptadas con asistencia de IA y 16 ilustraciones generadas con IA. Rendimientos, tiempos y cantidades estimados, pendientes de prueba en cocina.

### Referencias de preparación y manejo

- [Oregon State University · Encurtidos de nevera](https://foodhero.org/es/recipe/print-dual-language/14606)
- [Universidad de Georgia · Vinagres aromatizados](https://nchfp.uga.edu/papers/UGA_Publications/uga_flavored_vinegars.pdf)
- [CDC · Prevención del botulismo](https://www.cdc.gov/botulism/prevention/)
- [FoodSafety.gov · Refrigeración y manipulación](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety)
- [FDA · Leche y productos pasteurizados](https://www.fda.gov/food/buy-store-serve-safe-food/dangers-raw-milk-unpasteurized-milk-can-pose-serious-health-risk)

## Pescados

[Ver las 28 recetas de pescado](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pescados). Se añadieron 12 preparaciones de cuatro porciones, de PES-001 a PES-012. Las 16 anteriores mantienen sus identificadores y categorías originales. Los dos términos de búsqueda «pescado» y «pescados» incluyen las recetas compartidas. El selector mantiene un único grupo de subsecciones, Bebidas por tipo.

- Sabores de mi tierra incorpora bocachico en cabrito al horno, mojarra roja frita, pargo en leche de coco y sancocho de bocachico. El viudo de bagre se inspira en la cocina del Tolima.
- También se incluyen salmón con naranja y miel, arroz con sardinas, croquetas de atún, albóndigas, tacos con mango, pargo en escabeche y tilapia en salsa de maracuyá. Los tacos enlazan con la tortilla de maíz BAS-002.
- El diccionario suma bocachico, posta de bagre, pargo rojo y sardinas en salsa de tomate. Cada ficha nueva identifica el alérgeno pescado. Revisa la etiqueta de las conservas. Los filtros se basan en los ingredientes registrados.
- Las 16 ilustraciones nuevas se generaron con IA. Las recetas son adaptaciones domésticas con asistencia de IA. Cantidades, tiempos y rendimientos estimados, pendientes de prueba en cocina. En la mojarra el aceite se calcula por olla. El escabeche es para consumo inmediato.

### Referencias culinarias y de manipulación

- [Gobernación del Atlántico, Atlántico sabe rico](https://www.atlantico.gov.co/images/stories/capital/Adultos/PalabrasMayores/atlanticosaberico82-192.pdf#page=31) y [Ministerio de Cultura, cocina del Tolima](https://patrimonio.mincultura.gov.co/SiteAssets/Paginas/Publicaciones-biblioteca-cocinas/Tolima.pdf#page=6).
- [FoodSafety.gov, temperaturas internas](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures), [FDA, pescado relleno, sección 3-401.11](https://www.fda.gov/media/194741/download#page=91) y [FDA, selección y manejo de pescado](https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely).
- [FAO, preparación de la yuca](https://www.fao.org/4/x5425e/x5425e05.htm) y [Greater Manchester Fire and Rescue Service, fritura en aceite](https://manchesterfire.gov.uk/your-safety/home-fire-safety/cooking-safety/deep-frying-with-oil/).

## Sabores de mi tierra

[Ver las 66 fichas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=sabores-de-mi-tierra) o buscar «Sabores de mi tierra». La primera entrega añadió 16 preparaciones, ocho ingredientes y 24 ilustraciones originales generadas con IA. La segunda suma 12 bollos, tres ingredientes, una técnica y 16 ilustraciones. El mote de queso SOP-001 conserva sus ingredientes, porciones y preparación. Se agregan dos términos de búsqueda. Las versiones domésticas son adaptaciones con asistencia de IA, con tiempos y rendimientos aproximados y pendientes de prueba en cocina.

- [Buñuelos](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bunuelos). Seis recetas BUN-001 a BUN-006. Las dos primeras aparecen también en Navidad. La porción representa una pieza. Para fritura por inmersión, la cantidad de aceite depende del recipiente. El cálculo de ingredientes, despensa y compras conserva un baño de aceite por preparación al variar las porciones.
- [Peto](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=peto). BEB-017 y BEB-018 se agregan a las bebidas sin alcohol.
- [Mazamorras](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=mazamorras). POS-133 a POS-135 usan grano trillado entero después de cocido, maíz tierno licuado o maíz cocido y molido. El buscador también reconoce nasamorra y masamorra.
- [Motes](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=motes). SOP-001 y SOP-015 a SOP-019. El de palmitos utiliza conserva de cultivo con queso y el de guandú usa el grano ya cocido. Se evita que buscar mote incluya recetas de camote.

### [Arepas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arepas)

La categoría reúne 14 preparaciones. Incluye las dos anteriores, AIR-040 de maíz con queso en freidora de aire y PAN-023 de calabacín con queso campesino. Ambas conservan su categoría original. Los huevos con espinaca de COM-017 usan una arepa ya hecha y se mantienen en Desayunos.

Las doce recetas nuevas (ARE-001 a ARE-012) se suman a Sabores de mi tierra. Tienen ilustraciones propias generadas con IA, ingredientes por etapa y porciones ajustables. Son versiones caseras con tiempos y cantidades estimados, pendientes de prueba en cocina.

En «Categoría» hay una sola opción «Arepas». El único subgrupo del selector es «Bebidas por tipo». Para encontrar una variedad, usa el buscador o los enlaces siguientes.

- [Rellenas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arepas-rellenas) y [de queso](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arepas-de-queso). Hay opciones con queso en la masa o en el centro, huevo, pollo con aguacate, carne desmechada con hogao y fríjoles negros.
- [De anís](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arepas-de-anis), [dulces](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arepas-dulces) y [saladas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arepas-saladas). «Con sal» busca las saladas. La panela se filtra aparte del azúcar.
- [Fritas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arepas-fritas) y [asadas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arepas-asadas). Las tres de fritura en aceite también figuran en Fritos. El aceite del baño se mantiene por olla al cambiar la cantidad. La de freidora de aire se identifica por separado.

Referencias de preparación y seguridad

- [Sociedad de Agricultores de Colombia, arepa de huevo](https://sac.org.co/arepa-de-huevo/)
- [Universidad Tecnológica de Pereira, Entre maíz, saberes y carbones](https://vicerrectorias.utp.edu.co/viie/wp-content/uploads/sites/3/Entre-maiz-saberes-y-carbones.pdf#page=96)
- [Colombia.com, arepas de chócolo](https://www.colombia.com/gastronomia/recetas-colombianas/arepas-de-chocolo-o-choclo-r256)
- [FoodSafety.gov, temperaturas internas](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)
- [Greater Manchester Fire and Rescue Service, frituras](https://manchesterfire.gov.uk/your-safety/home-fire-safety/cooking-safety/deep-frying-with-oil/)

### [Fritos costeños](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=fritos)

[Quibbe costeño frito](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=quibbe) · FRI-017. Rinde 12 unidades con cubierta de trigo bulgur fino y res, rellenas de carne, cebolla morada y hierbabuena. La ficha y el ingrediente tienen ilustraciones propias generadas con IA. El buscador admite quibbe, quibe, kibbe y kibbeh. Contiene trigo y gluten. El aceite de fritura se mantiene por olla. Rendimiento y tiempos estimados, pendientes de prueba en cocina.

Adaptación doméstica del quibbeh de Barranquilla de [Atlántico sabe rico](https://www.atlantico.gov.co/images/stories/capital/Adultos/PalabrasMayores/atlanticosaberico82-192.pdf#page=68), con bulgur precocido, aceite para el guiso y una mezcla sencilla de especias. [Temperaturas internas de cocción](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures).

La primera entrega incorporó 16 recetas, el chopo verde, una técnica de armado y 18 ilustraciones generadas con IA. Las cantidades y los tiempos son orientativos y están pendientes de prueba en cocina. El aceite para freír se calcula por olla y se mantiene al cambiar el número de unidades. El aceite para guisar y amasar sí cambia con la cantidad.

- [Carimañolas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=carimanolas) con carne o queso y [papas rellenas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=papas-rellenas) con carne o pollo. La búsqueda también acepta carinañolas.
- [Patacones con calducho](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=patacones). La receta familiar de doble fritura se adapta al plátano, el chopo y el guineo verde. El calducho lleva agua, ajo, cebolla morada, sal y vinagre o limón. La elección cambia la ficha y sus faltantes. El menú semanal usa vinagre y los filtros de alérgenos consideran las dos opciones. Se conserva aparte AIR-046, en freidora de aire.
- [Empanadas de maíz](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=empanadas-de-maiz) con seis rellenos. Cada ficha incluye masa, preparación del relleno, cierre y fritura.
- [Empanadas de trigo](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=empanadas-de-trigo) con carne o queso y [deditos de queso](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=deditos). Se conserva PAN-039, la masa para horno.

Fuentes de consulta

- [Semillas criollas del pueblo zenú, chopo o cuatro filos](https://www.swissaid.org.co/wp-content/uploads/2022/05/cartilla-zenu-semillas.pdf#page=70)
- [FAO, cocción de la yuca](https://www.fao.org/4/x5425e/x5425e05.htm)
- [Greater Manchester Fire and Rescue Service, precauciones al freír](https://manchesterfire.gov.uk/your-safety/home-fire-safety/cooking-safety/deep-frying-with-oil/)
- [FoodSafety.gov, temperaturas internas mínimas](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)

### [Cabeza de gato](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=cabeza-de-gato)

DES-001 se encuentra en Desayunos y Acompañamientos. Esta versión familiar lleva plátano verde machacado con ajo, cebolla y sal. La cebolla y el ajo se ablandan con el agua de cocción. El queso costeño y el chicharrón se pueden seleccionar por separado para calcular los faltantes desde la ficha. La compra semanal del menú conserva la base sin opcionales. Se mantienen las advertencias de alérgenos de la receta completa. El rendimiento estimado es de cuatro porciones y falta probarlo en cocina. Se añade una ilustración generada con IA.

### [Bollos del Caribe](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bollos)

Cada ficha rinde ocho unidades y ajusta la masa y las hojas por porción. La técnica «Cómo envolver y amarrar bollos» se abre desde cualquiera de las 12 fichas. El buscador distingue la base de la masa de la hoja empleada para cocinar.

- [Yuca](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bollos-de-yuca), BLL-001 a BLL-003. Con sal, relleno de queso y dulce de coco con panela. Las tres adaptaciones usan yuca dulce de mesa, hervida por separado, con descarte del agua antes de envolver.
- [Maíz](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bollos-de-maiz), BLL-004 a BLL-009. Limpio, poloco sin amarre, mazorca con queso, angelito, cortado con batata y dulce de panela con anís. Este último usa harina precocida como alternativa rápida.
- [Plátano](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bollos-de-platano), BLL-010 a BLL-012. Maduro con maíz, mezcla de verde y maduro al estilo de Luruaco y una versión de la casa con chicharrón ya cocido.

Referencias para los bollos

- [Ministerio de Cultura, Paseo de olla, páginas 117 y 118](https://mng.mincultura.gov.co/Sitios/patrimonio/bibliotecas-de-cocinas/tomos/tomo10.pdf#page=117) y [voces y expresiones, poloco](https://mng.mincultura.gov.co/Sitios/patrimonio/bibliotecas-de-cocinas/tomos/tomo13.pdf#page=149)
- [Bollo de mazorca en Córdoba](https://observatorio.abaco.org.co/wp-content/uploads/2025/05/Libro-Catalogo-Bibliografico-Recetas-Colombia-2022.pdf#page=106) y [variedades descritas en Sincelejo](https://repositorio.utb.edu.co/server/api/core/bitstreams/634cecb9-6e0d-4724-9ffe-5511b77e89a6/content#page=72)
- [Sucre sabe diferente, plátano maduro](https://fondomixtodesucre.org/wp-content/uploads/2023/02/Sucre-sabe-diferente-27-FEB-Digital.pdf#page=48) y [bollo de Luruaco](https://cocinadecolombia.com/recetas/bollo-de-platano-de-luruaco)
- [FAO, preparación de la yuca](https://www.fao.org/4/x5425e/x5425e05.htm)

### Referencias de cocina y seguridad

- [Ministerio de Cultura, Paseo de olla, páginas 93, 109 y 473](https://mng.mincultura.gov.co/Sitios/patrimonio/bibliotecas-de-cocinas/tomos/tomo10.pdf#page=109)
- [Fondo Mixto de Sucre, Sucre sabe diferente, páginas 33 y 81](https://fondomixtodesucre.org/wp-content/uploads/2023/02/Sucre-sabe-diferente-27-FEB-Digital.pdf#page=33)
- [Pastello, fritura de buñuelos de queso](https://www.pastello.com.co/recetas/bunuelos-colombianos) y [Pulzo, freidora de aire](https://www.pulzo.com/vivir-bien/bunuelos-freidora-aire-como-hacerlos-ingredientes-paso-paso-PP2393932A)
- [Regañonas de maíz](https://cookpad.com/co/recetas/2804923) y [buñuelos de plátano maduro](https://www.mycolombianrecipes.com/es/bunuelos-de-platano-maduro/)
- [Erica Dinho, peto costeño](https://www.mycolombianrecipes.com/es/peto-costeno/) y [mazamorra antioqueña](https://www.mycolombianrecipes.com/es/mazamorra-antioquena/)
- [Mesa Colombiana, variedades de mote](https://cocinadecolombia.com/familias/motes) y [berenjenas con candia](https://cocinadecolombia.com/recetas/mote-de-berenjenas-con-candia)
- [Greater Manchester Fire and Rescue Service, uso del aceite](https://manchesterfire.gov.uk/your-safety/home-fire-safety/cooking-safety/deep-frying-with-oil/) y [FoodSafety.gov, temperaturas](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)

## Fiesta sabanera

[Abrir las 14 preparaciones](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=fiesta-sabanera) o entrar por Navidad en Mi Cocina. Son versiones propias para diez porciones, inspiradas en descripciones de platos de temporada. Los ingredientes, tiempos y rendimientos son propuestas con asistencia de IA, pendientes de prueba en cocina. Las cantidades escalan con las porciones. El tiempo depende del grosor real y de la temperatura en el centro.

Se añaden seis carnes (NAV-018 a NAV-023), arroz con cola (ARR-011), ensalada fría con piña calada (ENS-061), papas en gajos y pan de pollo prensado (NAV-024 y NAV-025), natilla y quesillo (POS-131 y POS-132) y dos salsas (ADE-054 y ADE-055). El rollo combina res y cerdo como variante de la casa. La terrina se hace con pollo y cerdo. Las cuatro fichas de ingredientes y las catorce de preparaciones tienen ilustraciones nuevas.

Comprobación de coincidencias. NAV-003 y NAV-010 llevan rellenos diferentes. ARR-005 y ARR-007 no combinan cola, pasas y tocineta. ENS-052, ENS-055 y ENS-059 varían la fruta o el aderezo. POS-014 emplea ricotta y leche en polvo. Las salsas de NAV-002 y POS-005 son parte de otros platos y difieren de la nueva de naranja y ciruelas. Se mantienen intactas las 578 recetas previas.

El selector de cena usa las fichas filtradas. Abre una carne para diez personas o dos recetas de cinco porciones para repartir como medias porciones. Las guarniciones se mantienen para diez. No se guardan selecciones ni se agregan compras automáticamente. La salsa de los medallones ya figura en esa receta. Las salsas adicionales se eligen por separado.

Referencias de cocina y conservación

- [Arroz de cola y pasas](https://www.mycolombianrecipes.com/es/arroz-con-coca-cola-y-pasas/)
- [Posta colombiana](https://www.mycolombianrecipes.com/es/posta-negra/)
- [Natilla de panela](https://www.mycolombianrecipes.com/natilla-tradicional-colombiana-colombian-christmas-sweet-custard/)
- [FoodSafety.gov, temperaturas internas y reposo](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)
- [FoodSafety.gov, manipulación y conservación en frío](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety)

## Burritos

[Ver los 10 burritos](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=burritos) · [Burrito costeño](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=burrito-costeno) · [Tortillas de trigo](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=tortillas-de-trigo)

Las recetas BUR-001 a BUR-010 rinden cuatro burritos grandes. Se preparan con carne molida y cheddar, pollo desmechado, carne asada y fríjoles negros, cerdo y piña, camarones, verduras y fríjoles rojos, huevo y tocineta, pollo y aguacate, carne gratinada o carne desmechada con maduro y queso costeño. La de desayuno también aparece en Desayunos. Las demás se comparten con Almuerzos y cenas. Tacos y Burritos conservan categorías independientes.

La tortilla de trigo es el ingrediente 500. Cada burrito enlaza a BAS-003 en Bases, con cuatro tortillas de 28 a 30 cm. La lista de compras usa las tortillas como unidades y la ficha de la masa calcula sus ingredientes por separado. La exclusión de ingredientes sí recorre la receta base. Se identifican trigo y gluten en las once fichas nuevas. Si compras tortillas empacadas, revisa además la etiqueta.

La técnica de armado ilustra cuatro acciones. Cubre el relleno, dobla los lados, enrolla y deja el cierre hacia abajo. Se añaden doce ilustraciones culinarias generadas con IA y un diagrama de elaboración propia. Recetas caseras adaptadas con asistencia de IA. Los tiempos, cantidades y rendimientos son orientativos y están pendientes de prueba en cocina.

### Referencias

- [King Arthur Baking, tortillas de harina de trigo](https://www.kingarthurbaking.com/recipes/flour-tortillas-recipe) y [Mission Foods, plegado de burritos](https://www.missionfoods.com/recipes/high-protein-breakfast-burritos/).
- [FoodSafety.gov, temperaturas internas de cocción](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) y [FDA, manipulación de harina cruda](https://www.fda.gov/food/buy-store-serve-safe-food/handling-flour-safely-what-you-need-know).

## Tacos

[Ver las 13 recetas de tacos](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=tacos). Las diez fichas TAC-001 a TAC-010 proponen dos tacos por persona, con cantidades iniciales para cuatro. Los tacos de pollo desmechado (AIR-016) y los dulces de chocolate y frutos rojos (RES-001) se comparten con sus categorías de origen y conservan sus porciones, ingredientes e identificadores.

Las tortillas caseras (BAS-002) y el pico de gallo (MIC-002) tienen fichas independientes en Bases y Aderezos. Los enlaces permiten consultar su preparación sin duplicar la compra del producto terminado y de sus ingredientes. Se añaden al diccionario la harina de maíz nixtamalizado y el pico de gallo. Una técnica enseña a calentar y doblar tortillas. Se incluyen 15 ilustraciones nuevas generadas con IA.

Las fórmulas son adaptaciones domésticas con asistencia de IA, pendientes de prueba en cocina. Los tiempos y rendimientos son orientativos. El cerdo estilo al pastor se cocina en sartén y la tinga utiliza chipotle molido. Las propuestas con maduro y queso costeño o huevos pericos son versiones colombianas.

Referencias para métodos y temperaturas

- [Pati Jinich en King Arthur Baking, tortillas de maíz](https://www.kingarthurbaking.com/recipes/tortillas-de-maiz-corn-tortillas-recipe)
- [Pati Jinich, tinga de pollo](https://patijinich.com/chicken-tinga-2/)
- [Organic Rancher México, tacos al pastor en casa](https://organicrancher.mx/es/recetas/tacos-al-pastor-caseros/)
- [Mely Martínez, tacos dorados de papa](https://www.mexicoinmykitchen.com/tacos-de-papa-potato-tacos-mex/)
- [FoodSafety.gov, temperaturas internas mínimas y reposo](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)

## Cubitos de caldo

[Ver los cinco sabores](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=cubitos). Las recetas CUB-001 a CUB-005 se encuentran en Cubitos de caldo y en Bases. Incluyen gallina, carne de res, verduras, champiñones y pollo. Se añadió la gallina al diccionario y seis ilustraciones originales generadas con IA.

El rendimiento propuesto es de 12 cubitos de 15 ml. La ficha calcula el volumen final de reducción al variar las porciones. La dilución inicial de un cubito hasta completar 120 ml de caldo es orientativa. Los concentrados se guardan congelados. Las cinco fórmulas se redactaron con asistencia de IA y quedan pendientes de prueba en cocina.

El campo cubeRecipeId permite consultar la preparación desde las fichas de caldo de pollo, res y verduras y desde las 23 recetas que los usan. La compra sigue expresada en caldo líquido. Se conservan los identificadores de las recetas previas.

Referencias para el método y la conservación

- [Monash University, caldos de pollo y res](https://www.monashfodmap.com/recipe/chicken-or-beef-stock/)
- [FoodSafety.gov, temperaturas mínimas de cocción](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)
- [USDA, enfriamiento de alimentos cocidos](https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely/)
- [USDA, recalentamiento de sopas](https://ask.fsis.usda.gov/article/What-methods-of-reheating-food-are-safe)
- [FoodSafety.gov, tiempos en frío para sopas y guisos](https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts)

## Sopas

[Ver las 21 sopas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=sopas). Las 14 fichas SOP-001 a SOP-014 son adaptaciones caseras redactadas con asistencia de IA y calculadas para cuatro porciones. COM-007, crema de auyama y jengibre, conserva su identificación, sus cantidades para una porción y su categoría Cenas. También aparece en Sopas mediante una categoría adicional, sin duplicar favoritos, compras ni registros.

Se añadieron ñame espino, mazorca, guascas secas, costilla de res y papa pastusa. Se incluyen 20 ilustraciones generadas con IA y la técnica «Espesar una sopa sin harina». Los tiempos son orientativos y se refieren a ollas convencionales. Las legumbres se miden cocidas y escurridas y el arroz se pesa crudo. En el sancocho la yuca dulce se hierve por separado. Las recetas no se han probado en cocina.

Referencias consultadas para adaptar ingredientes y métodos. Las proporciones y las variantes son propuestas para este recetario.

- [Catálogo bibliográfico de recetas de Colombia, mote de queso de las sabanas](https://observatorio.abaco.org.co/wp-content/uploads/2025/05/Libro-Catalogo-Bibliografico-Recetas-Colombia-2022.pdf#page=130)
- My Colombian Recipes, [sancocho](https://www.mycolombianrecipes.com/es/sancocho-antioqueno-o-paisa/), [ajiaco](https://www.mycolombianrecipes.com/es/ajiaco-colombiano/), [caldo de costilla](https://www.mycolombianrecipes.com/es/caldo-de-costilla/), [sopa de arroz](https://www.mycolombianrecipes.com/es/sopa-de-arroz-con-pollo/) y [sopa de plátano](https://www.mycolombianrecipes.com/es/sopa-de-platano/).
- My Colombian Recipes, [lentejas](https://www.mycolombianrecipes.com/es/sopa-de-lentejas-colombiana/), [albóndigas](https://www.mycolombianrecipes.com/es/sancocho-de-albondigas/) y [changua](https://www.mycolombianrecipes.com/es/changua/). Good Food, [minestrone](https://www.bbcgoodfood.com/us/recipes/classic-minestrone-soup).
- FoodSafety.gov, [temperaturas de cocción](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) y [refrigeración](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety). FDA, [huevos](https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety). Centre for Food Safety, [preparación de yuca](https://www.cfs.gov.hk/english/consumer_zone/safefood_all/files/booklet.pdf#page=32).

## Pastas

[Ver las 12 pastas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=pastas). Las fichas PAS-001 a PAS-012 son recetas de elaboración propia asistida por IA, con 16 ilustraciones nuevas. Se añadieron espaguetis, tallarines, macarrones y la técnica «Cocinar pasta al dente». Los platos que ya estaban en otras categorías conservan su ubicación.

Las cantidades se formularon para cuatro porciones con 320 g de pasta seca de trigo. Los tornillos, penne y conchitas usan la entrada compartida de pasta corta para despensa y compras. La forma sugerida aparece en los ingredientes de cada receta. Se registraron trigo y gluten y se contempla la posible presencia de huevo según el empaque. Los tiempos incluyen tareas en paralelo y son orientativos. Estas recetas no se han probado en cocina.

Referencias culinarias para contrastar combinaciones y métodos, con cantidades y pasos adaptados para la aplicación.

- [Barilla, espaguetis con tomate y albahaca](https://www.barilla.com/es-es/recetas/todas/spaghetti-con-tomate-fresco-y-albahaca)
- [Recetas Nestlé Colombia, pasta con pollo y champiñones](https://www.recetasnestle.com.co/recetas/pasta-cremosa-con-pollo-y-champinones)
- [Good Food, salsa de calabaza](https://www.bbcgoodfood.com/recipes/creamy-pumpkin-pasta) y [ragú de lentejas](https://www.bbcgoodfood.com/recipes/lentil-ragu)
- [My Colombian Recipes, hogao](https://www.mycolombianrecipes.com/es/hogao-colombiano/)
- [FoodSafety.gov, temperaturas mínimas de cocción](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)

## Carga de imágenes

El navegador inicia la descarga del catálogo desde el encabezado. En el carrusel se da prioridad a la ficha visible. Tras una pausa de 120 ms se preparan en memoria hasta dos imágenes en la dirección de navegación, respetando el orden de los resultados filtrados. Con una conexión identificada como 3G se anticipa una sola. Si el navegador indica ahorro de datos, 2G o una conexión más lenta, se omite la precarga de imágenes. También se omite en Inicio y en pestañas ocultas. La cuadrícula conserva la carga diferida a partir de la segunda ficha. Las imágenes originales y el botón de reintento se conservan.

## Vinos artesanales

[Abrir las diez fichas de vinos artesanales](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=vinos). VIN-001 a VIN-010 cubren corozo costeño, uva, maracuyá, piña, mango, mora, guayaba rosada, tamarindo, níspero costeño y flor de Jamaica con mosto de uva blanca. La sangría BEB-013 utiliza vino ya elaborado y se conserva en Bebidas. Las fichas de vinos aparecen también en Bebidas y Con alcohol y están marcadas para adultos.

Son propuestas orientativas de vino seco sin gas, sin validación experimental de los lotes. Las referencias de extensión universitaria sustentan el método general. Las combinaciones y cantidades específicas de cada fruta son adaptaciones para el recetario. Antes de empezar se requiere una fórmula comprobada para esa materia prima y las instrucciones de los productos enológicos. No se promete una graduación, un rendimiento final ni una fecha fija para embotellar.

- En cada ficha y en el menú, una unidad equivale a un lote de 3,8 L de mosto. Las compras suman lotes independientes. El agua y el azúcar son reservas de compra. Las mediciones de volumen, acidez y densidad determinan la cantidad efectiva. La ficha de uva parte de mosto para vinificación y no pide azúcar adicional.
- El diccionario incorpora la flor de Jamaica y el kit para vino de frutas. Se registran como posibles alérgenos los sulfitos y los componentes de algunos clarificantes derivados de leche, huevo o pescado. Revisar la composición real del kit sigue siendo necesario.
- La técnica «Cómo saber si el vino está listo para embotellar» se consulta desde las diez fichas o desde Técnicas. Incluye utensilios, registro de lecturas, trasiego y precauciones antes de cerrar botellas. «Mis notas» permite llevar el registro del lote sin cambiar la estructura de datos personales.
- Se incorporan 13 ilustraciones originales generadas con IA. No se modificaron las recetas anteriores.

Referencias de consulta

- [North Dakota State University, elaboración doméstica de vino](https://www.ndsu.edu/agriculture/extension/publications/garden-or-orchard-table-getting-started-home-winemaking)
- [Virginia Tech, elaboración con fruta y uso del densímetro](https://spes.vt.edu/content/pubs_ext_vt_edu/en/HORT/HORT-213/HORT-213.html)
- [Australian Wine Research Institute, estabilidad antes de embotellar](https://www.awri.com.au/industry_support/winemaking_resources/storage-and-packaging/pre-packaging-preparation/microbiological-stability-sterility-check/)
- [Australian Wine Research Institute, clarificantes](https://www.awri.com.au/industry_support/winemaking_resources/frequently_asked_questions/fining_agents/)
- [Northeast Winemaking, vino de Jamaica](https://northeastwinemaking.com/pages/hibiscus-flower-wine)

## Frappés

[Ver los 10 frappés](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=frappes). En Recetas, abre Categoría y elige Frappés en «Bebidas por tipo». El buscador admite «frapé», «frappe», «frappés» y combinaciones como «frappé de mango» o «frapé con café».

Se conserva el frappé de café y crema de coco DUL-034 en Antojos cremosos. Las nueve recetas FRP-001 a FRP-009 se suman a Bebidas y cuentan con ilustraciones propias generadas con IA.

- Con café se pueden preparar café con arequipe y moka con canela.
- Las opciones cremosas incluyen vainilla, fresa con yogur, limón con coco y chocolate con banano.
- Las tres a base de agua combinan mango con maracuyá, lulo con hierbabuena y piña con jengibre.

Las cantidades, los tiempos y el rendimiento de dos vasos son orientativos y están pendientes de prueba en cocina. Usa ingredientes fríos y una licuadora apta para hielo. Para conservar los cristales, tritura por pulsos y sirve de inmediato.

## Jugos de frutas y verduras

[Las 26 preparaciones](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=jugos-mixtos) · [16 jugos verdes](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=jugos-verdes) · [10 combinaciones de otros colores](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=otros-jugos-mixtos)

JUG-001 a JUG-015 reúnen los jugos verdes y JUG-016 a JUG-025 combinan frutas con zanahoria, remolacha, tomate u otras verduras. Cada receta nueva tiene su propia ilustración, rinde aproximadamente dos vasos y se prepara en licuadora sin azúcar añadida. Los pesos se refieren a la parte comestible. Las fichas indican cómo servir con pulpa o colar, según la preparación. Las cantidades y tiempos son estimados y quedan pendientes de prueba en cocina.

COM-009 sigue en Desayunos y en el menú del día 3, con los mismos ingredientes y una porción. Comparte la selección verde sin duplicarse. BIZ-040 y la ficha de su ingrediente enlazan a JUG-001. Al excluir espinaca se ocultan también las preparaciones que la incluyen a través del jugo. La lista de compras conserva la medida de jugo que pide el bizcocho.

Comprobaciones del catálogo público. «Jugo verde» y «jugos verdes» devuelven 16 bebidas. «Jugos mixtos» devuelve 26 y «jugo de remolacha» devuelve 4. Al excluir apio permanecen 23 combinaciones. La búsqueda «bizcocho de jugo verde» conserva el acceso al bizcocho. Para la manipulación se consultaron las recomendaciones de la FDA sobre [frutas y verduras crudas](https://www.fda.gov/media/83235/download) y [jugos preparados en casa](https://www.fda.gov/media/80001/download).

## Jugos y cócteles sin alcohol

[Ver las 41 bebidas de la categoría](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=jugos-y-cocteles). Además de los dos grupos de jugos mixtos descritos arriba, «Bebidas por tipo» conserva las dos selecciones originales.

- [7 jugos de frutas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=jugos). Maracuyá con naranja, mango con piña y jengibre, guayaba con fresa, lulo con piña, patilla con limón, guanábana con mandarina y el jugo festivo BEB-015.
- [8 cócteles sin alcohol](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=cocteles-sin-alcohol). Piña colada sin alcohol, soda de mango y maracuyá, mora con mandarina, mojito de pepino, tamarindo con piña, soda de corozo con naranja, ponche de frutas BEB-012 y cóctel navideño BEB-016.

Las fichas BEB-019 a BEB-030 rinden dos vasos y tienen ilustraciones propias generadas con IA. Las cantidades y los tiempos son estimaciones pendientes de prueba en cocina. Las preparaciones nuevas usan el dulzor de la fruta, sin agregar azúcar, miel ni panela. Las fichas anteriores conservan sus ingredientes opcionales. La piña colada con ron permanece como BEB-014 y se excluye de esta selección.

El buscador admite «patilla» y «sandía», las dos variantes «maracuyá con naranja» y «naranja con maracuyá», y «mocktails». El grupo general de bebidas incluye 59 sin alcohol, 3 con alcohol opcional y 14 con alcohol.

## Bebidas navideñas

[Ver las 85 bebidas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bebidas). Las fichas BEB-001 a BEB-016 incluyen 9 bebidas sin alcohol, 3 con licor opcional y 4 con alcohol. En Categoría, el grupo «Bebidas por tipo» permite filtrarlas. Se incorporaron 12 ingredientes y 28 ilustraciones generadas con IA.

Cuando hay un intervalo de porciones, el cálculo parte del punto medio y muestra el rendimiento original. Ambos extremos de las cantidades cambian al ajustar las porciones. La lista usa el extremo inferior y la primera opción de cada alternativa. Por defecto excluye el licor opcional. Las recetas personales editadas mantienen el formato de cantidad única y no heredan la clasificación de alcohol.

El masato y la chicha se preparan sin fermentación. En el sabajón se incorporó la leche condensada antes de templar las yemas. Para la avena y el sabajón se usaron los intervalos de cocción que se obtienen al sumar los pasos. Los tiempos son orientativos y las recetas no se han probado en cocina. Se consultaron las pautas de la [FDA sobre bebidas con huevo](https://www.fda.gov/food/people-risk-foodborne-illness/holiday-goodies-food-safety-moms-be) y las de [FoodSafety.gov sobre refrigeración](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety).

## Ensaladas navideñas

[Ver las 11 ensaladas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=ensaladas-navidenas). Las fichas ENS-051 a ENS-060 rinden seis porciones. Las 16 ilustraciones nuevas se generaron con IA. La papa sabanera y la pasta corta se pesan crudas. El diccionario también incorpora leche condensada, arándanos deshidratados, nueces pecanas y lechuga crespa.

Se muestran por separado los tiempos orientativos de preparación, cocción y reposo en la nevera. Para los intervalos de miel o azúcar se usa el extremo inferior y se indica cómo ajustar al gusto. En la ensalada agridulce se tomaron los 250 g de piña indicados como peso de la fruta en cubos. Las compras usan la primera opción de cada alternativa. Los acompañamientos se enlazan en ambos sentidos y se filtran por alérgenos. No se incluyen en las compras de la ensalada.

Las recetas no se han probado en cocina. Referencias de FoodSafety.gov para [temperatura interna del pollo](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) y [manipulación y refrigeración](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety).

## Arroces

[Ver los 13 arroces](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=arroces). La selección inicial incluía 17 platos de carnes y aves, 10 arroces, 10 ensaladas y 16 bebidas. ARR-001 es la receta número 500. Se añadieron seis ingredientes y 16 ilustraciones generadas con IA.

Los enlaces entre platos son sugerencias independientes, respetan el filtro de alérgenos y no se suman a las compras. Los arroces enlazan con la técnica de enfriamiento y conservación. El arroz blanco se mide crudo. Los intervalos de 6 a 8, 8 a 10 y 20 a 25 usan 7, 9 y 22 porciones como base. Los tiempos son orientativos y las recetas no se han probado en cocina.

- ARR-001 y ARR-002 aprovechan el caldo de cocer el pollo. La cantidad de caldo se recalcula sin pedir comprarlo aparte. En ARR-002 se adaptaron los pasos repetidos de ARR-001 a los ingredientes de pollo, con cerveza opcional y agua estimada. Para las temperaturas se consultó [FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures).
- ARR-008 usa la variante de cebolla dorada con cantidades y tiempos estimados para seis porciones.
- ARR-010 usa la versión vegetal con agua. El jamón y la salchicha de la segunda variante y el perejil son opcionales, con cantidades estimadas.

## Navidad en Mi Cocina

[Ver las 69 recetas de Navidad](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=navidad). También se encuentran buscando «Navidad». Las recetas NAV-001 a NAV-017 incluyen preparación, cocción, marinado cuando corresponde, dificultad, consejos, acompañamientos y presentación. Se añadieron 19 ingredientes y 36 ilustraciones generadas con IA.

Las porciones de 6 a 8 y de 8 a 10 usan 7 y 9 como base para escalar. En la lasaña se parte de 12 láminas y se indica el rango de 12 a 15. Los tiempos orientativos no se escalan con las cantidades. Las compras agrupan ingredientes de las distintas etapas por unidad y dejan por fuera acompañamientos y decoración. Los opcionales solo se incluyen al seleccionarlos. Las recetas no han sido probadas en cocina.

Se ajustó el horneado lento a 165 °C y se revisaron los criterios de cocción de los rellenos y el recalentado del jamón. Referencias de [asados](https://www.foodsafety.gov/food-safety-charts/meat-poultry-charts) y [temperaturas internas](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) de FoodSafety.gov y [FDA Food Code, 3-401.11](https://www.fda.gov/media/194741/download).

## Postres con helado

[Ver los diez postres](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=postres-con-helado). Las fichas POS-121 a POS-130 se pueden buscar como «Postres con helado». El flan se congela directamente. Nueve postres enlazan a los helados de vainilla (POS-084), coco (POS-083) o fresa (POS-068). Para la torta fría se propone el bizcocho de triple coco (BIZ-037). Se agregaron cinco ingredientes al diccionario, incluido el marañón, y quince ilustraciones nuevas generadas con IA.

Las compras cuentan el helado y el bizcocho ya preparados, sin agregar automáticamente los ingredientes de sus recetas. En el manjar y el postre de chocolate se muestran cantidades por etapa y se suman al comprar. Los perfiles de alérgenos incluyen las preparaciones enlazadas. Las sustituciones requieren revisar el producto elegido. Las porciones del flan, la torta y el postre de chocolate son estimadas. Las recetas están pendientes de prueba en cocina.

## Paletas

[Ver las 25 paletas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=paletas) o [solo las 20 nuevas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=paletas-caseras). Las fichas POS-101 a POS-120 usan la colección «Paletas caseras». Se conservaron las cinco anteriores y se enlazaron las 25 a la técnica de preparación y desmolde. El buscador reconoce «paleta» y «paletas», así como «patilla» en la nueva receta de sandía.

Se añadieron dos jugos al diccionario y 23 ilustraciones originales generadas con IA. Se usaron los nombres banano, maní y mora. Los rendimientos se estiman para moldes de unos 100 ml y las preparaciones quedan pendientes de prueba en cocina. Los ingredientes opcionales se excluyen de las compras salvo indicación del usuario. La paleta de fresa al natural usa agua por defecto y explica la alternativa con leche de coco.

## Helados sin máquina

[Ver las 35 recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=cremosos). Las fichas POS-066 a POS-100 incluyen dos sorbetes de agua. Todas enlazan a la técnica de helados y once enlazan también a la de goma guar. Las variantes se distinguen por sus bases y métodos. La búsqueda reconoce «cereza criolla», «cerecita» y «acerola» para la combinación con naranja. La cereza dulce tiene su propia ficha.

Se incorporaron 12 ingredientes y 49 ilustraciones originales generadas con IA. La versión con maní tostado sustituye el dulce brasileño por una cantidad estimada de maní triturado. Las porciones son orientativas y las preparaciones están pendientes de prueba en cocina. Se mantienen las advertencias de xilitol, la distinción entre lactosa y proteínas lácteas y los avisos de posibles alérgenos según la marca.

## Bolis

[Ver los 15 bolis](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=bolis). En Recetas, busca «bolis» para abrir las fichas POS-051 a POS-065. En Técnicas, «Cómo hacer bolis cremosos» explica cómo espesar, enfriar, llenar y congelar las bolsas, con enlaces a los quince sabores.

Se adaptaron dos combinaciones con maní tostado molido y con pulpa de mora. Los rendimientos son estimaciones para bolsas de unos 100 ml. La ralladura de un limón se estima en una cucharadita. No se han probado las preparaciones en cocina.

Se añadieron las fichas de leche de coco en polvo y crema de coco sin azúcar. Los avisos de leche contemplan que la composición de los productos varía según la marca. La búsqueda y las listas usan los mismos ingredientes que el resto del catálogo. Se conservan los identificadores anteriores y las 18 ilustraciones nuevas son originales generadas con IA.

## Helados tropicales

[Ver las 20 recetas](https://lelyliliana.github.io/MiCocinaWeb/?coleccion=helados). La búsqueda «Helados tropicales» reúne las fichas POS-031 a POS-050 de Postres. Borra la búsqueda para volver a ver el catálogo completo.

Las primeras quince combinaciones usan frutas alternativas al açaí. Las cinco últimas son de corozo, zapote costeño, níspero, guanábana y tamarindo. Las fórmulas son propuestas para dos porciones estimadas y no se han probado en cocina. El corozo y el tamarindo se preparan como sorbetes al agua. Las fichas indican cómo escoger productos sin lactosa, sin certificar ausencia de alérgenos.

La actualización incorpora siete fichas de ingredientes y 27 ilustraciones generadas con IA. Conserva los identificadores anteriores y la separación entre el catálogo y los datos personales.

## Contenido público y datos personales

El catálogo de consulta y las ilustraciones se publican por separado de los datos de cada persona. La despensa, la lista de compras, el menú, los favoritos, las notas y las recetas personales quedan fuera de este repositorio.

Antes de subir cambios, revisa los archivos incluidos con `git diff --cached`. Las exclusiones de Git ayudan a prevenir errores, pero no sustituyen esa revisión.

## Cuenta y sincronización

El catálogo admite consultas sin cuenta. Para guardar, se solicita acceso con Google. «Mantener mi sesión iniciada» viene marcada. Firebase recuerda la cuenta en el mismo perfil del navegador al volver a abrir Mi Cocina si el navegador conserva los datos del sitio. En equipos compartidos, desmarca la casilla antes de entrar para limitar el acceso a la pestaña y cierra sesión al terminar. «Cerrar sesión» también retira la vista personal en otras pestañas que compartan esa sesión. Usa «Recargar datos» para consultar cambios de otro dispositivo.

El cliente guarda cada sección en usuarios/{uid}/{seccion}/lista-v1 de Firestore. Valida los registros al leer y guardar. Cada documento contiene una revisión y una lista serializada con límite de 950 000 bytes. Una transacción comprueba la revisión para evitar sobrescribir cambios de otro dispositivo. El proyecto requiere autenticación con Google, el dominio de producción autorizado y reglas que limiten las siete secciones al UID autenticado. Los datos históricos de Sheets permanecen separados.

### Acceso desde el celular

El botón de Google se mantiene separado de los botones fijos para cerrar fichas. Si la carga del servicio falla, se vuelve a preparar antes de pedir un toque directo para abrir Google. Los errores de acceso muestran un código breve sin imprimir mensajes internos del proveedor. Si falla un intento, se puede volver a intentar en el mismo diálogo. Al cambiar de navegador solo se abre el enlace público, sin transferir el formulario ni la sesión.

Para comprobar el flujo en un dispositivo, abre Compras como invitado, añade un extra y cancela el acceso. Comprueba que el formulario conserva la cantidad. Repite la acción, entra con Google y recarga los datos para comprobar que aparece un único artículo. La prueba con un proveedor simulado cubre el reintento, pero no sustituye la comprobación real de Google y Firestore.
