# Mi Cocina Web

Recetario familiar en español para consultar recetas, reconocer ingredientes y aprender técnicas de cocina desde el celular, la tableta o el computador.

## Estado

Versión familiar de consulta con 382 recetas, 395 ingredientes y 24 técnicas. Las 801 ilustraciones se cargan a demanda desde img/. Cada SVG contiene una imagen WebP. El catálogo y la interfaz se sirven como archivos estáticos. Para probar en este equipo, ejecuta `python3 -m http.server 4173 --bind 127.0.0.1` y abre http://127.0.0.1:4173/.

## Contenido público y datos personales

El catálogo de consulta y las ilustraciones se publican por separado de los datos de cada persona. La despensa, la lista de compras, el menú, los favoritos, las notas y las recetas personales quedan fuera de este repositorio.

Antes de subir cambios, revisa los archivos incluidos con `git diff --cached`. Las exclusiones de Git ayudan a prevenir errores, pero no sustituyen esa revisión.
