# Mi Cocina Web

Recetario familiar en español para consultar recetas, reconocer ingredientes y aprender técnicas de cocina desde el celular, la tableta o el computador.

## Estado

Aplicación unificada con 382 recetas, 395 ingredientes y 24 técnicas. Las 801 ilustraciones se cargan a demanda desde img/. Cada SVG contiene una imagen WebP. El catálogo y la interfaz se sirven como archivos estáticos. Para probar en este equipo, ejecuta `python3 -m http.server 4173 --bind 127.0.0.1` y abre http://127.0.0.1:4173/.

## Contenido público y datos personales

El catálogo de consulta y las ilustraciones se publican por separado de los datos de cada persona. La despensa, la lista de compras, el menú, los favoritos, las notas y las recetas personales quedan fuera de este repositorio.

Antes de subir cambios, revisa los archivos incluidos con `git diff --cached`. Las exclusiones de Git ayudan a prevenir errores, pero no sustituyen esa revisión.

## Cuenta y sincronización

El catálogo admite consultas sin cuenta. Para guardar, se solicita acceso con Google. La sesión se conserva en la pestaña. Cierra sesión al terminar en equipos compartidos. Usa «Recargar datos» para consultar cambios de otro dispositivo.

El cliente guarda cada sección en usuarios/{uid}/{seccion}/lista-v1 de Firestore. Valida los registros al leer y guardar. Cada documento contiene una revisión y una lista serializada con límite de 950 000 bytes. Una transacción comprueba la revisión para evitar sobrescribir cambios de otro dispositivo. El proyecto requiere autenticación con Google, el dominio de producción autorizado y reglas que limiten las siete secciones al UID autenticado. Los datos históricos de Sheets permanecen separados.
