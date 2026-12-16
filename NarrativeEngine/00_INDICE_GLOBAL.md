# Índice global de Somundar

SOURCE_ID: GLOBAL-INDEX
REVISION: 22
FECHA_ACTUALIZACION: 2026-12-16
FECHA: 2026-12-16
RESPONSABILIDAD: único mapa global de recuperación
AUTORIDAD: índice derivado; no sustituye fuentes

## Entrada: interpretar → localizar → consultar → verificar → trabajar

Determina operación, alcance, versión y corte temporal. Sigue las rutas de este mapa y consulta el contenido de la fuente vigente antes de afirmar hechos importantes. No cargues todos los contenedores por defecto. Los encabezados y términos que siguen son localizadores semánticos, no herramientas ni enlaces que abran solos los archivos.

SOURCE_ID identifica una responsabilidad estable. Un contenedor puede reunir varios SOURCE_ID, delimitados por `INICIO_FUENTE` y `FIN_FUENTE`. El nombre físico observado se conserva en SOURCE-MANIFEST como metadato; no gobierna autoridad ni versión. Una referencia antigua se resuelve por contenido y función, no eliminando a ciegas su sufijo.

## 1. Disponibilidad y cobertura antes de consultar

| Recurso | Estado vigente | Qué permite y qué no |
|---|---|---|
| Ocho fuentes de contenido vigentes | Cuerpos disponibles; parámetros nuevos pendientes según ISS-016. CANON-NOVELS r17, CANON-WORLD r12, CANON-CREATURES y CANON-TECHNIQUES r17; CANON-SOLMER r2, CANON-MECHANICS r13 y CANON-MANIFESTATIONS r6; STYLE-GUIDE íntegra r1 | Consultar normas, fichas, hitos documentados y estilo, con periodo y estado de cada sección. |
| CANON-NOVELS | Dossier unificado presente, revisión activa r17 | Consultar su reconstrucción y conocimiento de autor; no reemplaza la evidencia narrativa ni acredita que hayamos leído los manuscritos. |
| NOVEL-DESPERTAR / NOVEL-VALERIO / NOVEL-UNIVERSIDAD | Referenciados por el dossier, cuerpos ausentes | No hay pasajes íntegros que puedan recuperarse de ellos en esta entrega. |
| CONTINUITY-INDEX | SIN_INDEXAR en narrativa; controles de autor incorporados | No contiene escenas verificadas. Sí localiza el secreto de filiación, la planificación aprobada de IV y los controles de Etienne y Chronoboros, con su procedencia explícita. |
| Mapas y guía de novelas separada | No adjuntos | No inventar lectura visual ni rellenar su contenido. Sí hay planificación dentro de CANON-NOVELS. |
| CORE-LEGACY / CANON-TEACHERS-LEGACY | Históricos, fuera de carga habitual | Sólo antecedentes; no son normas ni episodios activos. |

Si una consulta se resuelve con el dossier, responde atribuyendo «según CANON-NOVELS» y delimita lo que no se puede contrastar. Para una revisión integral o una cita de novela, hace falta el texto. No interrumpas una consulta de mecánicas o estilo por la ausencia de manuscritos si no son pertinentes.

## 2. Directorio de fuentes y responsabilidades

| SOURCE_ID | Responsabilidad y autoridad | Ubicación de entrega y ruta interna | Periodo / cobertura |
|---|---|---|---|
| CORE-PROJECT | Coordinación vigente | Campo Instrucciones del Proyecto | Todas las operaciones; sustituye CORE-LEGACY. |
| STYLE-GUIDE | Autoridad sobre cómo escribir y evaluar | EDITORIAL-HANDBOOK, bloque de ese SOURCE_ID | Transversal; sus ejemplos no son canon. |
| EDITORIAL-PROCEDURES | Modos de tarea, alcance y mantenimiento | EDITORIAL-HANDBOOK | Usar sólo el procedimiento pertinente. |
| SOURCE-MANIFEST | Identidad, revisión, procedencia y relaciones | EDITORIAL-HANDBOOK | Registro de fuentes, incluidas ausencias e históricos. |
| SOURCE-ISSUES | Conflictos, límites y sustituciones detectadas | EDITORIAL-HANDBOOK | Registro inicial, ampliable; no auditoría exhaustiva. |
| CANON-DECISIONS | Decisiones explícitas, alcance y aplicación | EDITORIAL-HANDBOOK | DEC-001 a DEC-029 documentadas; incluye promoción, Etienne, Corona Azur, Chronoboros, Gelápagos y DEC-017. |
| CONTINUITY-STANDARD | Estructura y evidencia de índices narrativos | EDITORIAL-HANDBOOK | Para indexar, interpretar o reparar registros. |
| INDEXING-PROMPT | Encargo reutilizable de indexación | EDITORIAL-HANDBOOK | Ejecutar por petición; no es una tarea automática al leerlo. |
| CANON-WORLD | Mundo, culturas, metafísica, materiales y relaciones regionales | WORLD-CORPUS; «Somundar» | Marco general; restricciones y vacíos explícitos. |
| CANON-SOLMER | Geografía, instituciones, política, economía y cultura imperial | WORLD-CORPUS; «Imperio de Solmer» | Presente declarado de novela II. |
| CANON-NOVELS | Personajes, profesores, secretos e hitos reconstruidos | CHARACTER-CORPUS; tres partes originales | I–III; estados históricos y cierre III; planes IV–VIII separados por rótulos. |
| CANON-CREATURES | Especies, anatomía, estadísticas, formas y aprendizaje | CREATURE-CORPUS; 182 fichas numeradas (r17) | No demuestra aprendizaje o estado de cada individuo. |
| CANON-MECHANICS | Regla general de invocación, progresión y resolución | SYSTEM-CORPUS; «Mecánicas de invocación de Somundar» | Prevalencia mecánica declarada. |
| CANON-TECHNIQUES | Parámetros, efectos, condiciones y excepciones de técnicas | SYSTEM-CORPUS; «Compendio de técnicas Somundar — revisión 15» | Repertorio; no acceso universal por compartir elemento. |
| CANON-MANIFESTATIONS | Repertorio, efectos, acceso, equipamiento y transmisión | SYSTEM-CORPUS; «Manifestaciones del Vínculo…» | Existencia no implica conocimiento humano. |
| NOVEL-* | Texto íntegro aceptado y hechos narrados | NARRATIVE-CORPUS | Inicialmente ausente; consulta su registro antes de atribuirle un pasaje. |
| CONTINUITY-INDEX | Localización de escenas, estados y dependencias | CONTINUITY-INDEX | Cobertura narrativa SIN_INDEXAR; controles de autor separados en 4.1, 5.1, 9.1, 11 y 12. |

Contenedores físicos de esta entrega: EDITORIAL-HANDBOOK = 01_DIRECCION_EDITORIAL.md; WORLD-CORPUS = 02_MUNDO_Y_SOLMER.md; CHARACTER-CORPUS = 03_PERSONAJES_Y_TRAYECTORIAS.md; CREATURE-CORPUS = 04_CRIATURAS.md; SYSTEM-CORPUS = 05_SISTEMA_DE_INVOCACION.md; NARRATIVE-CORPUS = 06_MANUSCRITOS_ACEPTADOS.md; CONTINUITY-INDEX = 07_CONTINUIDAD_NARRATIVA.md. Este mapeo ayuda a instalar; si se renombra un archivo, se sigue su identidad interna.

## 3. Rutas por operación y escala

| Petición | Contexto que se recupera | Resultado / lo que queda fuera |
|---|---|---|
| Escribir una escena o capítulo | Estado al corte → antecedentes causales y asuntos abiertos → conocimiento/relación de participantes → canon de dominios afectados → STYLE-GUIDE | Prosa nueva candidata; no aceptar automáticamente. |
| Continuar capítulo incompleto | Capítulo completo hasta el corte + enlace anterior + dependencias pertinentes | Continuación; conservar el comienzo. |
| Reescribir sólo diálogo | Escena original + propósito/voz/relación/conocimiento + STYLE-GUIDE > Diálogo y subapartados | Cambios en diálogo; conservar literalmente el resto y señalar repercusiones aparte. |
| Revisar escena o capítulo | Texto completo del alcance + criterio y fuentes de hechos discutibles | Informe; no modificar por defecto. |
| Revisar novela integral | Texto íntegro por tramos + vistas de causalidad, personajes, relaciones, información e hilos + STYLE-GUIDE | Hallazgos locales y síntesis transversal. Una lista por capítulo no basta. |
| Analizar diálogos de todo un manuscrito | Todas sus conversaciones y contexto + evolución de interlocutores + STYLE-GUIDE > Diálogo | Diagnóstico de ese aspecto; no reescritura general. |
| Continuidad entre novelas | Cierre y transiciones de ambas + antecedentes de dependencias aún activas + normas implicadas | Comparar estados y causas con fuentes; no cargar las novelas ajenas al problema por rutina. |
| Consultar un hecho | Fuente especializada y periodo, o índice → pasaje narrativo | Respuesta precisa, evidencia y limitación si falta fuente. |
| Comparar dos versiones | Identidad/estado de ambas + mismo alcance + propósito + criterio de estilo/canon | Evaluación; no fusión ni aceptación tácita. |
| Proponer o evaluar cambio | Estado actual + reglas afectadas + dependencias futuras | Alternativas hipotéticas y consecuencias; no canonizar. |
| Indexar texto | SOURCE-MANIFEST → CONTINUITY-STANDARD → INDEXING-PROMPT → texto íntegro disponible | Actualizar registros y cobertura, sin modificar la prosa. |

## 4. Recuperar conocimiento y relaciones

| Consulta | Ruta verificable | Precaución |
|---|---|---|
| ¿Quién conoce la verdad biológica de Aster, Marco y Adriano? | CANON-NOVELS > Secreto de filiación de Aster, Marco y Adriano — DEC-002; índice de conocimiento y seis fichas; CONTINUITY-INDEX > 5.1 | Sólo los seis fijados por el autor hasta revelación explícita. Filiación legal, biológica y paternidad de Alex son cuestiones distintas. |
| ¿Qué sabe Adriano sobre X en ese capítulo? | CONTINUITY-INDEX > Información, TOPIC_ID X + Adriano + corte → adquisición/corrección → pasajes; complemento CANON-NOVELS > Adriano > conocimiento histórico o cierre III | El índice rápido al cierre III no sirve como estado de un capítulo anterior. |
| ¿Qué sabe el lector que ignora el POV? | Información de lector al orden de lectura + información del personaje al tiempo de escena → fuentes separadas | Conocimiento de autor no revela nada al lector por sí solo. «No consta» no prueba ignorancia. |
| ¿Qué pistas conoce el lector? | CONTINUITY-INDEX > Asuntos abiertos + Información del lector → aperturas/refuerzos/revelaciones anteriores al corte | Pista vista no equivale a solución comprendida. |
| ¿Qué pasó entre Aster y Adriano antes de esto? | CONTINUITY-INDEX > Relaciones, Adriano ↔ Aster → hitos previos, escenas y consecuencias; CANON-NOVELS > ambos perfiles e hitos de formación | Filiación legal real, ausencia de filiación biológica y conocimiento del secreto se consultan por separado; DEC-002 fija quién lo sabe. |
| ¿Dónde están todas las escenas de esa relación? | Directorio de RELATION_ID + apariciones/referencias de cada entidad → texto de todo el alcance | Incluir conversaciones sobre el ausente, recuerdos y efectos; comprobar cobertura antes de decir «todas». |
| ¿Cuál es el último estado de Risco? | Estados por individuo y corte → cambios anteriores; complemento CANON-NOVELS > Risco y Progresión | No usar Valdrakar planificado como estado narrado ni ficha de especie como individuo. |
| ¿Dónde se estableció esta descripción? | CONTINUITY-INDEX > Primeras apariciones y rasgos → pasaje; para compatibilidad, CANON-NOVELS/CANON-CREATURES | Distinguir primera mención, primera visualización, especie, forma e individuo. |
| ¿Qué consecuencia sigue abierta? | THREAD_ID → apertura/hitos/cierre + estados al corte → fuentes | Ausencia de mención no acredita cierre. |
| ¿Qué originó este efecto hace capítulos? | Evento actual → enlace causal/habilitación → fuente de origen → estados persistentes | No inventar un enlace causal donde sólo hay sucesión. |

Estas rutas están definidas y son utilizables al incorporar el texto. Inicialmente no hay registros narrativos que permitan completar sus pasos sin los manuscritos. El dossier sí permite encontrar los temas y las declaraciones existentes, con atribución documental.

## 5. Entidades prioritarias, alias y desambiguación

Los siguientes son términos de búsqueda, no declaraciones exhaustivas de identidad pública o conocimiento. Las relaciones se comprueban en sus fuentes antes de atribuirlas a personajes. Los alias públicos/secretos y su vigencia se registran en continuidad cuando exista respaldo narrativo.

| Entidad / términos | Localizador canónico | Dependencias y consultas relacionadas |
|---|---|---|
| Adriano Valerio; Adriano | CANON-NOVELS > PERSONAJES > 4.1. Adriano Valerio; PROGRESIÓN DE ADRIANO | Aster, Marco, Helena, Cassaro, Sarah, Silvia, Brenn; rango real/reconocido/certificado; aprendizaje y conocimiento. |
| Aster Valerio; Aster | CANON-NOVELS > 1.1. Aster Valerio; Índice canónico de conocimiento | Formación, familia, secretos, ausencias y transmisión posterior. |
| Risco | CANON-NOVELS > 4.1.A. Risco; PROGRESIÓN > novela IV | Brasal/Dracendra/Valdrakar son formas, no alias universales. Ruptura de Afinidad se adquiere al transfigurar en Valdrakar en el plan IV (DEC-005); consultar fichas 1–3 y corte temporal. |
| Mota | CANON-NOVELS > 4.1.B. Mota; PROGRESIÓN | Nimburu/Nimbaro/Nimburai, CANON-CREATURES 13–15; Formación de Caza, Oportunista, Estela, Rebufo. |
| Brumarina de Adriano; antes Eosmis | CANON-NOVELS > 4.1.C. Brumarina (antes Eosmis) | Distinguir individuo y especies Eosmis/Brumarina/Tempestral, fichas 108–110; transmisión/equipamiento. |
| Náyara de Adriano; antes Gútula | CANON-NOVELS > 4.1.D. Náyara (antes Gútula) | Distinguir individuo, especie y forma futura; localizar Gútula/Náyara/Undaria en CANON-CREATURES. |
| Sarah Ordan; Sarah | CANON-NOVELS > 1.2. Sarah Ordan; CANON-SOLMER > Universidad | Dirección, conocimiento, evaluación, máxima laurea; separar planes posteriores. |
| Marco Valerio; Marco; Helena; Olivia; Alex | CANON-NOVELS > Villa Ámbrela y entorno familiar de los Valerio | Historia y secretos familiares; no sustituir Helena por nombres parecidos. |
| Cassaro Valerio; Cassaro | CANON-NOVELS > 3.1. Cassaro Valerio | Secreto de rango, familia y Proyección de patrón; separar saber del lector/personajes. |
| Silvia Vardana; Silvia | CANON-NOVELS > Promoción > 5. Silvia Vardana | Relación y trabajo con Adriano; Estela; escenas y cambios de confianza. |
| Brenn Veyr; Brenn; familia Veyr; Hagen | CANON-NOVELS > 10. Brenn Veyr; Familia Veyr | Identidad pública, conocimiento de autor, relación con Adriano y criaturas individuales. |
| Etienne de Versants; Ettiene; Arconte de las Sombras; antiguo sobrenombre Marqués de las Sombras; Casa Versants; marqués de Anesi | CANON-NOVELS > Etienne de Versants — Arconte de Corona Azur | DEC-028/029: Sombre, Gelápagos, Tenguro, Gremorak NV100; Preparación personal, semilla y capacidades despertadas; Apoteosis y pasado oscuro; Geraud/Maelle, familia; distinguir antes/después de 299 EI, ISS-012/020. |
| Chronoboros; Cristal del Tiempo; Devorar el tiempo | CANON-CREATURES > 182. Chronoboros; CANON-TECHNIQUES > 182. Chronoboros | Criatura Primordial única; natural frente a técnicas equipadas; ISS-013; no atribuir Vínculo. |
| Gelarín; Gelarion; Gelápagos; Refugio cristalino | CANON-CREATURES > 153–155; CANON-TECHNIQUES > 153–155; CANON-MANIFESTATIONS > Agua > Corazón Glacial | DEC-015: Apoteosis desde NV35; despertar especial de Agua, sin espacios adicionales. |
| Kairil; Kairomar; Kairathor; Puño de marea; Estallido térmico; Doble ruptura | CANON-CREATURES > 93–95; CANON-TECHNIQUES > 93–95 | DEC-017: NV20/42, Exigente ×1,20; Agua y Fuego/Agua. |
| Pelnir; Zularem; vuelo natural | CANON-CREATURES > 81–82; CANON-WORLD > Pelnir, luz viva en canales y puertos | DEC-017: vuelo innato por Luz, sin transportar cargas ajenas. |
| Gremorak; túnel de lodo y oscuridad | CANON-CREATURES > 167. Gremorak; CANON-NOVELS > Facultad oculta de Gremorak | DEC-017: un paso abierto a la vez; tránsito de invocador y criatura. |
| Maelle Vaurin; Maelle; Casa Auvrelle | CANON-NOVELS > 2. Maelle Vaurin; Familia real de Corona Azur | Cobertura, familia y secreto; no fusionar identidades sin leer el apartado. |
| Ciro (criatura: Lurigan); Valco; Flavia Valco; Sabina Cerio; Gabino Varo | CANON-NOVELS > Villa Ámbrela | Estados de vida/muerte, experiencias, relaciones y certificación, según momento. |
| Naim; Haruen; Beltrán; Aulo; Lucano; Tacio; Celsa; Vibia; Maro; Mirea | CANON-NOVELS > Personajes incorporados o definidos en Valerio | Aulo de este bloque no se fusiona con Aulo Bragano. |
| Tulia Severina; Gaio Marçal | CANON-NOVELS > apartados con esos nombres | Medición, evaluación, capacidades frente a certificación. |
| Eulalia; Galo; Silvano; Teodora; Domitia; Feliciano; Emilia; Tiberio | CANON-NOVELS > PROFESORES DE LA UNIVERSIDAD | Cátedras, doctrina e intervención real según dossier; no eventos posibles del antecedente. |
| Lucerio IV; Vermina; Terenio; Caelio | CANON-NOVELS > Casa Imperial; CANON-SOLMER > Figuras políticas | Lucerio/Terenio también designan monedas; desambiguar por contexto. |
| Los Veinticuatro; Consejo Imperial; Pacto de los Trece | CANON-NOVELS > Consejo y Composición actual del Pacto; CANON-SOLMER > 4 y 9 | Institución pública, conspiración, afiliación y quién lo sabe son datos distintos. |

El directorio local de CANON-NOVELS incluye el resto de fichas y secciones sin convertirlas en resúmenes. Para personajes menos frecuentes, busca su nombre allí y después sus escenas en CONTINUITY-INDEX.

## 6. Mundo, lugares, política y objetos

| Conceptos / términos útiles | Fuente y encabezados de recuperación |
|---|---|
| inter-esse, metafísica, vida, forma, muerte, liberación | CANON-WORLD > 3. Metafísica; 4. El Vínculo; 8. Muerte y liberación; CANON-MECHANICS para consecuencias operativas. |
| Liran, Corona Azur, Reinos del Viento, Valmor, Mareas, Aurelia, Coralis, Verdantis, Kelanor | CANON-WORLD > Geografía cultural y capítulos propios de cada cultura; para materiales, capítulo 26. |
| Aguja del Mediodía; Aiguille du Midi; Versants; Vigilia de las Candelas; Veillée des Chandelles; Padre de las Candelas; Le Père des Chandelles; Anesi; Castillo de Mentón | CANON-WORLD > 12. Corona Azur (subapartados con esos encabezados); CANON-NOVELS > Etienne; CANON-CREATURES > 182 y 167; CONTINUITY-INDEX > 12. |
| Morante, Navegantes de las Corrientes, Arcontes, navegación | CANON-WORLD > 20. Navegantes de las Corrientes; materiales e industria regional; escenas en el dossier y narrativa cuando esté disponible. |
| Solmer, Punta Ámbar, Ámbrela/Villa Ámbrela, Villa Arven, Camino Imperial, Tarsia | CANON-SOLMER > 2. Geografía general; 3. Tarsia; CANON-WORLD > Comercio, viaje e información. |
| Universidad Imperial de Invocadores, cátedras, biblioteca, Coliseo | CANON-SOLMER > 3.2–3.3; CANON-NOVELS > Organización docente, profesores, promoción y progresión; no equiparar distintos recintos sin verificar. |
| rutas, distancias, desplazamientos, postas, mensajería, descanso | CANON-SOLMER > Geografía general y Postas Imperiales; CANON-WORLD > 24; CONTINUITY-INDEX > viajes y cronología para recorridos efectivamente narrados. |
| moneda, precios, lucerio, verminio, terenio, cambio | CANON-SOLMER > 11. Economía y moneda, incluida Relación entre las monedas. |
| Archivo Imperial, Banco de Tarsia, Cofradía de la Traza, autenticidad | CANON-SOLMER > 3–4 y 11; CANON-WORLD > Materiales y objetos > Solmer: la industria de la autenticidad. |
| religión, soberanía, guerra, lenguas, comunicación local | CANON-WORLD > 21–25 y regiones; CANON-SOLMER > Lengua y escritura, Religión y estructuras políticas. |
| objetos integrados, Transfiguración, realidad material e Intermedio; Targor, Dracendra, Corvexan | CANON-WORLD > 4.1.1 y Materiales y objetos > Objetos integrados en Transfiguraciones; CANON-MECHANICS > Intermedio; CANON-CREATURES > regla general y fichas 2, 11, 166; DEC-003. |
| materiales, papel, óptica, talleres, agricultura, transporte, anacronismos | CANON-WORLD > 26. Materiales y objetos; subapartados de oficios, aplicaciones no descubiertas y límites. |

## 7. Combate y progresión: cruzar dominios

No basta con leer la descripción de un ataque. Para un veredicto recupera el estado del individuo al corte y las fuentes que gobiernan cada condición.

| Comprobación | Ruta especializada |
|---|---|
| Individuo, forma, heridas, aprendizajes y equipo actual | Narrativa → CONTINUITY-INDEX como localizador; CANON-NOVELS como dossier atribuido. |
| Anatomía, tamaño, estadística de referencia, técnicas aprendibles y transfiguración | CANON-CREATURES > ficha de la forma concreta y criterios iniciales. |
| Vínculo, Intermedio, materialización, Entrada/Salida, Intercambio | CANON-MECHANICS > 1. Palabras clave; 7. Preparación; 13–18 y 28. |
| Profundidad, NV, Fortaleza, Amplitud, Estamento, simultaneidad | CANON-MECHANICS > 4–12; CANON-NOVELS para capacidad y certificación del personaje. |
| Preparación final de Adriano en IV; Amplitud 290; coste 287,5 | CANON-NOVELS > PLANIFICACIÓN — NOVELA IV — CONSPIRACIONES > Preparación final de Adriano — Novela IV; fichas Risco/Mota/Brumarina/Náyara y Resumen de hitos. DEC-004/005; planificación aprobada, no escena narrada. |
| Cuatro técnicas, coste local y presupuesto global | CANON-MECHANICS > 8; coste de cada técnica en CANON-TECHNIQUES; no confundir carga estable con combustible. |
| Materialización parcial; cualquier técnica preparada; posición activa | CANON-MECHANICS > Materialización parcial, 11.4, 19.5, 32 y regla 34.8; CANON-TECHNIQUES > Reglas de uso; DEC-006. |
| Coexistencia de estados; penalización más severa; Paralizado + Enraizado | CANON-MECHANICS > 24.1, 21.3 y 36; CANON-MANIFESTATIONS > Problemas de estado > Coexistencia e inmunidades; DEC-001. |
| Inmunidad por tipo y duotipo; Mítico; Fuego/Oscuridad; Fuego/Mítico | CANON-MECHANICS > 24.1 y 24.11; CANON-CREATURES > Tipos, problemas de estado e inmunidades; CANON-MANIFESTATIONS > Coexistencia e inmunidades y Mítico. La inmunidad al estado no implica inmunidad al daño. |
| Ruptura de Afinidad; adquisición por Adriano y Risco | CANON-MANIFESTATIONS > Mítico > Raras > Ruptura de Afinidad; CANON-NOVELS > Risco y Transfiguración central de IV; CANON-CREATURES > 3. Valdrakar. DEC-005 distingue efecto general y adquisición individual. |
| Chronoboros: alimentación natural, discontinuidad espacial, exclusivas NV94/100 y prioridad +6 | CANON-CREATURES > 182; CANON-TECHNIQUES > 182; CANON-MECHANICS > 8, 17–18, 28; ISS-013/014; distinguir efectos naturales y técnicos. |
| Hielo / glacial; Corazón Glacial; Campo Helado; Gelifracción, Lanza de hielo, Helar, Cavitación | CANON-MECHANICS > 10.2–10.3, 22, 24.1, 25.4, 35–36; CANON-MANIFESTATIONS > Agua > Corazón Glacial y Campo Helado; CANON-TECHNIQUES > Agua | Hielo ofensivo intrínseco de las técnicas glaciales; defensa Hielo por Manifestación Súper rara; Hielo resiste Agua y es inmune a Saturado; Cavitación sigue siendo Agua. DEC-016. |
| Salva cristalina, Bóveda cristalina, Cataclismo glacial; Anular prioridad | CANON-TECHNIQUES > 153–155 y Técnicas sin elemento > Anular prioridad; CANON-MECHANICS > 18.1, 23.5, 28.5 | Bóveda +5; Cristal del Tiempo +6; Anular prioridad abarca prioridades positivas excepcionales. Reflexión por impacto con cálculo independiente. |
| Técnica: PB, tipo, clase, objetivo, prioridad, condiciones, efecto | CANON-TECHNIQUES > nombre exacto, incluidos anatómicas, elementales, sin elemento y especiales. |
| Manifestación: acceso, equipo único, disparador, efecto y transmisión | CANON-MANIFESTATIONS > Aprendizaje y equipamiento y nombre; CANON-MECHANICS > 10. |
| Orden, acciones comprometidas, esquiva, simultaneidad, efectos persistentes | CANON-MECHANICS > 13–20, 24–28; comprobar excepciones explícitas. |
| Estadísticas, etapas, tipos, daño, redondeo y límites | CANON-MECHANICS > 21–24 y 35–36; SOURCE-ISSUES ISS-004/005/010. |
| Combate real/formal y protección del invocador | CANON-MECHANICS > 27; STYLE-GUIDE > Combate para representación narrativa. |
| Convertir resolución en escena física causal | STYLE-GUIDE > Combate y sus subapartados; CANON-MECHANICS > 37. Criterio narrativo. |

Términos frecuentes: Estela y Rebufo son rutas al compendio de técnicas; Mundano, Ruptura de Afinidad, Oportunista, Formación de Caza, Filo del Viento, Fluidez Aérea y Marea Reparadora al de Manifestaciones. Sus efectos y quién puede usarlos se consultan, no se infieren del nombre o de una sinergia planificada.

## 8. Estilo como criterio, no como lista de sustituciones

| Necesidad | Secciones de STYLE-GUIDE |
|---|---|
| Voz, naturalidad, español, frases y párrafos | Tradición literaria; Principio general; Prosa narrativa; Continuidad sintáctica; Español literario. |
| Causalidad, estructura y ritmo global | Arquitectura narrativa; Causalidad narrativa: PERO / POR LO TANTO; Ritmo; Progresión, no acumulación; Continuidad. |
| Diálogos y relación entre interlocutores | Diálogo y todos los subapartados pertinentes: directo/indirecto, ping-pong, asimetría, narrador, conocimiento compartido, subtexto, voces, humor y revisión. |
| Descripción y primeras apariciones | Descripción; Fantasía descriptiva; Primera aparición de criaturas; Nombre propio, especie y descriptor morfológico. |
| Psicología, POV y exposición | Psicología; Punto de vista; Percepción individual; Exposición; Personajes antes que estadísticas. |
| Combate y sistema vivido | Combate; Representación narrativa del sistema; Habilidades; Jerarquía narrativa, subordinadas al canon factual. |
| Repeticiones y automatismos | Concisión; Metáforas; Belleza discreta; Evitar prosa reconociblemente generada por IA. |

No usar los ejemplos como escenas aceptadas ni permitir que una pauta superficial destruya información, intención o voz. Consultar también EDITORIAL-PROCEDURES > Estilo y alcance cuando surja conflicto de interpretación.

## 9. Incidencias y versiones: dónde mirar

SOURCE-ISSUES registra: manuscritos ausentes; alcance de autoridad normativa/narrativa; sustitución de profesores; etapas negativas; fórmula de daño abreviada; ejemplos de interfaces; periodos y planificación; mapas/guía ausentes; totales de costes de IV, corregidos por DEC-004 (ISS-009 resuelta); equivalencia de fórmulas de NV. Consulte la incidencia aplicable antes de dar por resuelta una discrepancia.

SOURCE-MANIFEST conserva nombre observado, SOURCE_ID, tipo, autoridad, revisión/relación y destino. CANON-DECISIONS conserva DEC-001 a DEC-017, incluidas la línea arácnida y Chronoboros; su aplicación no acredita escenas narradas. Ninguno permite elevar una hipótesis a canon.

## 10. Actualizar este mapa

Añadir o cambiar únicamente responsabilidades, ubicación, cobertura y rutas semánticas que ayuden a recuperar. Los eventos, estados, conocimiento y relaciones detallados viven en CONTINUITY-INDEX y sus fuentes. Las normas completas permanecen en sus especialistas. No crear un segundo índice global ni copiar resúmenes de capítulos aquí.

Si se divide un contenedor para ocupar una plaza libre, conservar SOURCE_ID y cambiar ubicación en este mapa y el manifiesto. Si cambia una versión, actualizar sus rutas y declarar las vistas desactualizadas hasta comprobarlas. El mapa nunca debe ocultar qué corpus falta o qué cobertura es parcial.

## Actualización de recuperación — cronología y nombres (2026-11-15)

- **Calendario solmeriano:** `calendarioSolmeriano.md` es referencia auxiliar de las decisiones de autor recogidas en CANON-DECISIONS @ r3 > DEC-007. No confundir días y meses propuestos con hechos aceptados.
- **Fechas de personajes y curso universitario:** CANON-NOVELS @ r10 > fichas y promoción; CANON-DECISIONS @ r3 > DEC-008; CONTINUITY-INDEX @ r3 > 10. Los cumpleaños no expresamente fijados son propuestas.
- **Ciro / Lurigan:** CANON-NOVELS @ r10 > Ciro; CANON-SOLMER en WORLD-CORPUS @ r3 > 8.5; CANON-DECISIONS @ r3 > DEC-009. Ciro es el humano; Lurigan su criatura, no su apellido.
- **Navegación:** los localizadores de encabezado de CANON-NOVELS fueron regenerados para r5; los índices históricos de otras fuentes pueden conservar números de líneas anteriores cuando no se haya reconstruido su navegación.

- **Nueva línea arácnida (DEC-010):** CANON-CREATURES @ r3 > 153. Néspira, 154. Deinarach, 155. Aracnoir; transfiguraciones NV22/NV41; exclusivas Seda umbría, Trama quebradiza y Telaraña de ruina en CANON-TECHNIQUES @ r3 > Técnicas especiales 153–155. Hidra renumerada 156–158; catálogo hasta 163.

## Actualización de recuperación — clasificación del primer curso (DEC-011)

- CANON-NOVELS @ r10 > Elvia Arven / Fausto Merro: cambios de Preparación propuestos, no hechos narrados.
- CANON-DECISIONS @ r5 > DEC-011: decisión explícita de clasificación (Elvia cuarta inicial, tercera al cierre; Fausto fuera del cuarteto; Prisca cuarta al cierre).
- **CANON-NOVELS @ r10 > ANEXO DE PREPARACIONES DE LA PROMOCIÓN 349–350 EI:** incluye las 16 Preparaciones completas, tablas de costes, sustituciones y tabla mensual. La tabla es canon (DEC-012); el diseño de aprendizajes nuevos no es aún narración aceptada. Los antiguos archivos `preparaciones_promocion_349_350.md` y `amplitudes_promocion_primer_ano.md` son copias de trabajo históricas y no fuentes operativas.

## Actualización de recuperación — clasificación y visita Vardana (2026-11-17)

- **DEC-012:** la tabla mensual completa de Amplitud de los 16 estudiantes del primer curso 349–350 EI queda fijada como canon de continuidad: **CANON-NOVELS @ r10 > ANEXO DE PREPARACIONES DE LA PROMOCIÓN 349–350 EI > Clasificación mensual canónica**, reflejada también en `guion_universidad_parte_1.md` > capítulo 9. Las Preparaciones descritas son justificación técnica; las nuevas escenas no están aceptadas por ello.
- **DEC-012, Vardana:** `CANON-NOVELS` > Silvia Vardana y Familia Vardana > Sabina Vardana; `guion_universidad_parte_1.md` > capítulo 13. Sabina y Silvia muestran un interés inicial en el prestigio de Valerio, comunicado por matices de trato, sin conocimiento del secreto biológico (DEC-002).

- **Integración documental (17/11/2026):** las Preparaciones de toda la promoción se consultan únicamente en **CANON-NOVELS @ r10 > ANEXO DE PREPARACIONES DE LA PROMOCIÓN 349–350 EI** (archivo `03_PERSONAJES_Y_TRAYECTORIAS-1.md`). Los documentos auxiliares independientes dejan de ser autoridad de consulta.


## Actualización de recuperación — Etienne y Chronoboros (10/12/2026)

- DEC-013/014 en CANON-DECISIONS r6; SOURCE-MANIFEST r7 registra los cuatro adjuntos y sus huellas; SOURCE-ISSUES ISS-011–014 documenta integración de ramas, título, prioridad y límites de la facultad oculta.
- CANON-NOVELS r10, CANON-WORLD r3, CANON-CREATURES r4 y CANON-TECHNIQUES r4 tienen navegación regenerada. CANON-SOLMER, CANON-MECHANICS, CANON-MANIFESTATIONS y STYLE-GUIDE se mantienen sin cambios de cuerpo. Los originales adjuntos no son fuentes paralelas activas.
- Antes de 299 EI frente a desde 299 EI: CANON-NOVELS > Etienne > Estado de conocimiento; CONTINUITY-INDEX r4 > TOPIC-CHRONOBOROS-ETIENNE. No retroproyectar conocimiento ni Preparación; no hay escenas indexadas.

## Actualización de recuperación — Gelápagos y Hielo (14/12/2026)

- DEC-015 en CANON-DECISIONS r7; SOURCE-MANIFEST r8 registra los diez fragmentos del ZIP; SOURCE-ISSUES actualiza ISS-013; las precisiones posteriores se recogen en DEC-016.
- Revisiones de la entrega DEC-015 (sustituidas por DEC-016): CANON-WORLD r4, CANON-CREATURES r5, CANON-TECHNIQUES r5 (revisión interna 4), CANON-MECHANICS r3 y CANON-MANIFESTATIONS r3. Navegaciones recalculadas.
- El tipo Hielo es derivado de Agua, no una décima afinidad natural. Para Campo Helado y Bóveda cristalina consultar los efectos y las excepciones expresas. No atribuir el despertar de Corazón Glacial a personajes sin evidencia de la Apoteosis o aprendizaje.
- CANON-NOVELS r10 y CANON-SOLMER r2 no cambian de contenido; los manuscritos continúan ausentes. CONTINUITY-INDEX r5 sólo actualiza referencias de fuentes, sin agregar escenas.
- Las copias independientes `ficha_completa_de_criaturas.md` y `compendio_de_tecnicas_somundar.md` se sincronizan con los cuerpos vigentes de sus contenedores; no constituyen autoridades paralelas.

## Actualización DEC-016 — 14/12/2026

- Corazón Glacial: Súper rara (Muy rara en la escala general); Hielo inmune a Saturado y resistente a Agua (×0,5). Hielo contra Agua sigue siendo ×2.
- Revisiones de aquella entrega: CANON-WORLD r5, CANON-CREATURES r6, CANON-TECHNIQUES r6 (revisión interna 5), CANON-MECHANICS y CANON-MANIFESTATIONS r4; CANON-DECISIONS r8, SOURCE-MANIFEST r9, SOURCE-ISSUES r5, CONTINUITY-INDEX r6.


## Actualización DEC-017 — 14/12/2026

- Nuevas posiciones 98–100: Kairil, Kairomar y Kairathor. Las antiguas 98–164 pasan a 101–167; Gelápagos y preformas ocupan 126–128; Chronoboros 167. Las rutas fechadas de decisiones previas conservan su numeración histórica.
- Vuelo innato de Pelnir y Zularem y precisión del túnel de Gremorak integrados; sin pérdida del canon anterior de Hielo, Corona Azur, objetos integrados y Materialización parcial.
- Revisiones de la entrega DEC-017 (históricas): CANON-CREATURES r7, CANON-TECHNIQUES r7 (interna 6), CANON-WORLD r6, CANON-NOVELS r11, CANON-MECHANICS r5 (sólo localizador y desambiguación), CANON-MANIFESTATIONS r4, CANON-SOLMER r2; CANON-DECISIONS r9, SOURCE-MANIFEST r10, SOURCE-ISSUES r6, CONTINUITY-INDEX r7.

## Actualización DEC-018 (16/12/2026)

182 fichas; las posiciones de la entrega DEC-018 se reorganizan por DEC-019. Las rutas de esta tabla son vigentes. Véanse CANON-DECISIONS > DEC-018, SOURCE-ISSUES > ISS-016 (parámetros pendientes).

| Entidad / concepto | Localizador |
|---|---|
| Manticorax; Cinthera; El tributo | CANON-CREATURES 172 y 173; CANON-TECHNIQUES 173 |
| Karún; Karasén; Tenguro; La jaula invisible | CANON-CREATURES / CANON-TECHNIQUES 159–161 |
| Mukiri; Mukarón; Omukade; El cielo encadenado | CANON-CREATURES / CANON-TECHNIQUES 162–164 |
| Anjí; Raján; Bajrang | CANON-CREATURES / CANON-TECHNIQUES 114–116 |
| Estapel; Raflegor | CANON-CREATURES / CANON-TECHNIQUES 51–52 |
| Vhal; Vhalok; Vhalgrim; Conservar para siempre | CANON-CREATURES / CANON-TECHNIQUES 156–158; CANON-MANIFESTATIONS > Corazón Glacial |
| Campo Magnético | CANON-MECHANICS > 25.5; exclusivas 164 y 116 |
| Campo Helado | CANON-MECHANICS > 25.4; exclusivas 155 y 158 |
| Ocho contrapartes; antagonismo natural | CANON-WORLD > 7.5; CANON-CREATURES > Contrapartes naturales y condición preprimordial |
| Keraulí; preprimordial | CANON-CREATURES > 176; CANON-WORLD > 7.5; CANON-NOVELS > Sarah Ordan (conocimiento de autor, no de Sarah) |
| Rediseños anatómicos | CANON-CREATURES 26, 56, 110, 90, 137 y 146; CANON-NOVELS > Brumarina de Adriano |

Las cifras propuestas no constituyen aprobación numérica; no inventar estadísticas faltantes ni un destino del cautivo de Vhalgrim.

## Actualización DEC-019 — orden vigente

Las posiciones anteriores se conservan sólo como historia de sus entregas. Para la equivalencia completa DEC-018 → DEC-019, consultar CANON-DECISIONS > DEC-019.

| Bloque | Posiciones | Fichas |
|---|---:|---:|
| Elementales/Mítico | 1–24 | 24 |
| Una Transfiguración | 25–92 | 68 |
| Dos Transfiguraciones sin Apoteosis | 93–122 | 30 |
| Elementales de tipo | 123–146 | 24 |
| Dos Transfiguraciones con Apoteosis | 147–173 | 27 |
| Míticas restantes | 174–179 | 6 |
| Primordiales | 180–182 | 3 |


## Actualización DEC-020 — Capacidades del Vínculo (revisión 18 del adjunto)

| Consulta | Ruta operativa |
|---|---|
| Despertar, Amplitud, grados, Preparación, Desvinculado | CANON-MECHANICS > 38.1–38.4; CANON-CREATURES > ficha > Capacidades del Vínculo |
| Repertorio humano, formas, estadísticas y pasivas | CANON-MECHANICS > 38; CANON-TECHNIQUES > Técnicas de Capacidad del Vínculo > Pasivas / Técnicas de transformación |
| Técnica de capacidad concreta | CANON-TECHNIQUES > Técnicas de Capacidad del Vínculo > grado, fuente y nombre; no confundir con técnica compartida o exclusiva homónima |
| Aplicaciones narrativas, economía y sociedad | CANON-WORLD > 6.6; CANON-CREATURES > especie y facultad |
| Combate personal, Esquiva, protección, Derrota y muerte | CANON-MECHANICS > 38; registro del simulador aprobado por el autor; CANON-NOVELS y CONTINUITY-INDEX al corte |
| Gremorak, Umbral de la Guarida; Umbrafen, Mundo de las Sombras; Fényrax, Renacimiento | CANON-MECHANICS > 38; CANON-CREATURES > especie; CANON-NOVELS > Etienne para su caso particular |
| Corazón Glacial | CANON-MANIFESTATIONS > Corazón Glacial; independiente de formas personales de Gelápagos y Vhalgrim |

71 líneas vinculables, 179 criaturas y tres Primordiales excluidos. 122 técnicas propias de acción más diez entradas de magia básica (Zarza espinosa definitiva; conversión curativa de Agua pendiente según ISS-019), 31 técnicas de transformación y ocho pasivas; el bestiario y las 182 posiciones de exclusivas conservan el orden DEC-019. No deducir equipamiento o conocimiento individual por el catálogo. ISS-017 resuelta mediante DEC-022. Cuatro espacios humanos, formas menores sin tipo (T=1 defensivo), progresión lineal de Amplitud y bonificaciones explícitas de las 31 transformaciones; CANON-MECHANICS > 38.4, 38.6 y 38.7. Amra: Bala del vacío, Manto de oscuridad y Salto del vacío; consultar ficha y técnicas.

DEC-024: las 18 formas completas tienen exactamente tres especializaciones definitivas. ISS-018 resuelta. Consultar CANON-CREATURES r15 y CANON-TECHNIQUES r15 para los seis porcentajes de cada transformación; CANON-MECHANICS r13 > 38.7 para su aplicación.

## Actualización DEC-025 — poderes menores de Bramentor y Litófis (histórica; Bramentor sustituido por DEC-026)

Bramentor: Adherencia eléctrica (facultad narrativa) y Choque eléctrico (NV50, Mágica, Rayo, 55 PB). Litófis: Paso mural (NV50, Tierra, narrativa) sustituye la facultad anterior de unión de superficies minerales. Consultar CANON-CREATURES r15 > fichas 58 y 76 y CANON-TECHNIQUES r15 > Técnicas de Capacidad del Vínculo > NV50 > Choque eléctrico. Los demás repertorios no cambian.

## Actualización DEC-026 — magia elemental básica y ajustes

CANON-MECHANICS r13 > 38.1 y 38.4; CANON-TECHNIQUES r17 > Técnicas de Capacidad del Vínculo > 0. Magia elemental básica (NV50); CANON-CREATURES r17 > Capacidades del Vínculo de cada forma final. Las 71 líneas conceden básicas de todos sus tipos naturales, Gelápagos y Vhalgrim además Hielo. Bramentor conserva únicamente Adherencia eléctrica como poder propio; Fulguilla: Pulso eléctrico; Mairahda: Impulso de raíces con Esquiva 100%. Litófis: Paso mural narrativo intacto. DEC-027 confirma Zarza espinosa (Mágica, PB25, sin Enraizado), Toque sanador (Estado, potencia curativa 25) y el acceso por tipo de DEC-026. Sólo queda pendiente la conversión de potencia curativa a Vitalidad (ISS-019). No deducir equipamiento ni uso individual.

## Actualización DEC-028 — Etienne de Versants

CANON-NOVELS r16 > Etienne de Versants > Preparación principal, Historia y Casa Versants, Personalidad y voz; CANON-WORLD r12 > Corona Azur / Castillo de Mentón; CONTINUITY-INDEX r18 > 12 y 22; CANON-DECISIONS r20 > DEC-028; SOURCE-ISSUES r15 > ISS-016/020. Nueva composición confirmada, Arconte de las Sombras, apropiación de Mentón y episodio oscuro de La jaula invisible. Consultar CANON-CREATURES > 23–24, 154–155, 160–161, 166–167 para condiciones de Apoteosis. No inferir equipamiento definitivo de Gelápagos/Tenguro, estadísticas de Tenguro ni escenas; DEC-013 queda sustituida sólo en los aspectos afectados.

## Actualización DEC-029 — Preparación personal de Etienne

CANON-NOVELS r17 > Etienne de Versants > Preparación personal — Capacidades del Vínculo (DEC-029): semilla, cuatro espacios habituales, formas, poderes narrativos y no equipados. CANON-DECISIONS r21 > DEC-029; SOURCE-ISSUES r16 > ISS-020; CONTINUITY-INDEX r19 > 23. Contrastar CANON-MECHANICS > 38.1–38.7, CANON-CREATURES > 24/155/161/167 y CANON-TECHNIQUES > Técnicas de Capacidad del Vínculo. Repertorio personal cerrado por forma; no se acumulan transformaciones. El resumen Preparación Etienne.md es derivado, no fuente operativa independiente. Se preservan las propuestas de criaturas pendientes de DEC-028.
