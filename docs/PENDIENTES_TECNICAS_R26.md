# Estado de implementación — DEC-068

El inventario anterior de 29 técnicas pendientes queda sustituido. El catálogo strict tiene 522 técnicas ejecutables y 139 Manifestaciones. No se han eliminado verificaciones de strict. Las seis primordiales y las 23 capacidades del Vínculo pendientes tienen tratamiento en los overrides y el motor. La cobertura indica ejecutabilidad, no una prueba exhaustiva de todas las combinaciones posibles.

## Condiciones físicas explícitas

Las capacidades que dependen del espacio no inventan recursos. El escenario admite `config.arena.global`, `config.arena.positions` y `config.arena.points`. Cada grupo declara hechos booleanos: `penetrableGround`, `mineralGround`, `mineralMatter`, `vegetation`, `viableSeeds`, `waterForWave`, `conductivePath`, `accessiblePath`, `mineralPath`, `groundContact`, `anchorSurface`, `existingGround`. `freePoint` identifica un punto libre visible cuando procede. Los hechos por posición y punto prevalecen sobre los globales; la ausencia de un hecho requerido no lo acredita. El motor registra desplazamientos sin crear posiciones adicionales de materialización. No calcula geometría continua, distancias, rayos de visión ni volumen de agua. El autor debe fijar estos hechos según el entorno narrado.

Ejemplo parcial para un escenario con suelo mineral, vegetación y agua:

```json
{"config":{"arena":{"global":{"existingGround":true,"mineralGround":true,"mineralMatter":true,"groundContact":true,"penetrableGround":true,"vegetation":true,"waterForWave":true,"conductivePath":true,"accessiblePath":true,"mineralPath":true,"anchorSurface":true},"positions":{"S0H":{"freePoint":"claro"},"S1H":{"freePoint":"orilla"}},"points":{"claro":{"waterForWave":false},"orilla":{"waterForWave":true}}}}}
```

La acción personal Disipar Llovizna consume una acción (criterio arbitral provisional). Pulso magnético admite `externalWeapon: {"id":"espada","ferromagnetic":true,"integrated":false}` en la ficha del invocador o criatura. No cambia técnicas equipadas. Telaraña añade una acción de ruptura. Reflejo ilusorio usa una decisión 50% por técnica individual/objetivo, no una bajada de precisión. Lluvia de piroclastos es un fenómeno paralelo al clima. Los estados de movimiento y las condiciones declaradas permiten arbitrar estos efectos; no son una simulación física general.

## Horda y humanos

Horda requiere tres cuerpos utilizables; un ataque por cuerpo utilizable materializado hasta trece, sin curva. La Vitalidad máxima de la colonia es la de ficha. Se conserva el reparto provisional de cuerpos inutilizados por Vitalidad compartida, y el reparto por igual de impactos entre los objetivos declarados (el primero recibe el sobrante). La composición explícita usa `count` en cada descriptor y se materializa por orden. En escenarios antiguos con tres descriptores sin `count` y total mayor, los descriptores funcionan como plantillas repetidas de cuerpos distintos. Para humanos corrientes se usa `speciesId: "humano"`, `techniqueId: "punetazo"`, `count`; el Ataque 20 se toma como referencia escalada al NV colonial. Las otras estadísticas del humano común están en `src/engine/rules/human.ts` conforme a CANON-MECHANICS §38.6. No se inventan poderes del huésped ni se añade una especie invocable humana.

## Balance

Las siete tablas NV50 se han concretado conforme a los perfiles cualitativos de DEC-068. Son valores operativos revisables por el autor; no hay una tabla canónica de correspondencia S+/A/B/C. El resto de ISS-016 permanece abierto en lo que corresponda. Se conserva la configuración del usuario de npm y sus escenarios.
