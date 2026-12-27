# Simulador de combates de Somundar

Árbitro de duelos de invocación del mundo de Somundar. Resuelve combates entre dos invocadores aplicando las reglas de `NarrativeEngine/05_SISTEMA_DE_INVOCACION.md` (mecánicas, técnicas y Manifestaciones), las fichas de `NarrativeEngine/ficha_completa_de_criaturas.md` y los datos de `Data/`.

- **Determinista y reproducible**: la misma semilla, el mismo escenario y las mismas decisiones producen siempre el mismo combate.
- **Auditable**: cada evento del log indica su causa, la regla aplicada y las tiradas realizadas.
- **Sin reglas inventadas**: cuando el canon no cubre una situación, se aplica un supuesto documentado que puede consultarse con `node dist/app/cli.js gaps`.

Cada combate se describe en un archivo de escenario (JSON) con los dos bandos. Las decisiones de cada bando las toma una IA aleatoria o una persona por consola.

---

## Requisitos

| Herramienta | Versión mínima | Uso |
|---|---|---|
| Node.js | 22 | Compilar y ejecutar el simulador |
| npm | 10 (incluido con Node.js 22) | Instalar las dependencias |
| Python | 3.8 | Opcional: solo para regenerar `Data/` a partir del canon |

TypeScript (5.9) y los tipos de Node se instalan automáticamente como dependencias del proyecto.

---

## Instalación

```bash
# 1. Comprobar las versiones
node -v        # v22.0.0 o superior
npm -v         # 10.0.0 o superior

# 2. Instalar dependencias (desde la raíz del proyecto)
npm install

# 3. Compilar
npm run build

# 4. (Opcional) Comprobar que todo funciona
npm test
```

Si Node.js es más antiguo, instala la versión 22 LTS desde https://nodejs.org o con un gestor de versiones (por ejemplo `nvm install 22`).

Para regenerar la base de datos a partir del canon (solo si se ha modificado `NarrativeEngine/`):

```bash
python3 tools/build_data.py
```

---

## Ejecutar el simulador

Todos los comandos se lanzan desde la raíz del proyecto. Si se modifica el código, hay que volver a ejecutar `npm run build`.

### Simular un combate

```bash
node dist/app/cli.js simulate scenarios/ejemplo_ficticio.json --pretty
```

Sin más opciones, los dos bandos los controla una IA que elige al azar entre las acciones legales.

| Opción | Efecto |
|---|---|
| `--human 0` / `--human 1` / `--human both` | Ese bando lo decides tú por consola |
| `--pretty` | Log en texto legible (se activa solo con `--human`) |
| `--log [archivo]` | Guarda todo lo que se ve por consola (con tus respuestas) al terminar. Sin archivo, en `logs/<escenario>.log` junto al escenario |
| `--json` | Log completo en JSON |
| `--seed N` | Semilla del combate (por defecto, la del escenario) |
| `--mode strict\|lenient` | `strict` (por defecto) solo permite efectos verificados; `lenient` permite también los no revisados |
| `--data DIR` | Carpeta de datos alternativa (por defecto `Data`) |

Alternativa que compila antes de ejecutar:

```bash
npm run simulate -- scenarios/ejemplo_ficticio.json --pretty
```

### Jugar por consola

```bash
node dist/app/cli.js simulate scenarios/ejemplo_ficticio.json --human 0
```

En cada ronda se muestran:

1. El tablero: Vitalidad, estados y cambios de características de las criaturas en campo, y tus reservas.
2. Las acciones legales numeradas, con sus datos: clase, tipo, Poder Base, Prioridad y alcance. Las no disponibles aparecen con el motivo.
3. La elección del objetivo y, cuando corresponde, de la criatura que entra en un Intercambio o Reemplazo.
4. El resultado de la ronda en texto legible.

Con `--human both` los dos jugadores comparten la misma terminal.

### Otros comandos

```bash
node dist/app/cli.js validate <bando.json>   # valida la Preparación de un bando (sin salida si es válida)
node dist/app/cli.js validate-data           # valida los datos de Data/
node dist/app/cli.js coverage                # técnicas y Manifestaciones disponibles
node dist/app/cli.js gaps                    # supuestos aplicados donde el canon no decide
```

### Elegir el modo de combate

El campo raíz `mode` acepta `normal` (por defecto; también `duel`), `battle`
(despliegue masivo) y `death`. En este último, cada invocador ocupa una
posición personal adicional, independiente de sus posiciones de criaturas.
En lugar de la Esquiva ordinaria, el invocador puede dedicar su acción a seleccionar una posición propia de criatura. Quien la ocupe al llegar cada impacto protege al invocador y conserva su acción, incluso si acaba de entrar por intercambio. Si está vacía, el golpe alcanza al invocador.

Véase [el escenario de ejemplo](scenarios/ejemplo_death.json).

```bash
npm run simulate -- scenarios/ejemplo_death.json --pretty
```

En `death`, cada `summoner` declara una `amplitude` numérica y una semilla
`baseStats` con `hp, atk, matk, def, mdef, spe`. En `equippedTechniques`
caben cuatro capacidades en total entre técnicas, pasivas y transformaciones.
Las diez magias básicas se comparten por elemento entre fuentes finales viables con NV50 y Amplitud ≥250. No se duplican ni se añaden al repertorio cerrado de una transformación. Toque helador requiere Gelápagos o Vhalgrim. Para Toque sanador (ISS-019), el simulador convierte provisionalmente cada punto de potencia en 1 PV antes de modificadores; es configurable con `config.hpPerHealingPower`.

Los identificadores proceden del [catálogo de vínculo](Data/bond_capabilities.json),
no del repertorio ordinario de las especies. Una fuente debe estar preparada,
viable y alcanzar el NV de la capacidad; la Amplitud mínima es 250.
`activeForm` es opcional: sin ella el invocador comienza en forma humana.
En consola se puede adoptar o revertir la forma antes de declarar las acciones.

Cada estadística se calcula como `round(base × (1 + 3 × amplitude / 400 + bonoForma / 100))`.
Así, una Velocidad base de 20 a Amplitud 400 da 80 en forma humana y
100, 140 o 220 con bonificaciones de +100 %, +300 % o +700 %.
Al cambiar de forma se conserva la proporción de PV.
Mientras queden criaturas viables, un golpe letal retira al invocador a 1 PV:
ya no actúa ni puede recibir ataques. Sus criaturas, incluidas las reservas,
pierden un 10 % de sus estadísticas estables y conservan la proporción de PV.
Perder la última criatura causa la derrota del bando.

El catálogo separa 366 técnicas ordinarias de 132 técnicas de vínculo,
31 transformaciones y 8 pasivas. En esta revisión, `strict` ejecuta las 366
ordinarias y 109 de las 132 de vínculo; no sustituye los 23 efectos pendientes
por ataques sin efecto. Para obtener el detalle actualizado, ejecuta
`npm run coverage -- --json`. Savia solar requiere `config.directSunlight: true`.
Las especies con estadísticas canónicas aún
pendientes requieren `baseStatsNV50` explícitas en el escenario.

### Crear un escenario

Un escenario es un JSON con la semilla, la configuración y los dos bandos. Hay ejemplos en `scenarios/`.

```jsonc
{
  "seed": 11,
  "config": { "effectsMode": "strict", "maxRounds": 30 },
  "sides": [
    {
      "summoner": {
        "id": "s0", "name": "Invocador A", "estamento": "invocador",
        "amplitude": 250,                  // null = sin límite (Arconte)
        "fortalezaCapacity": 40, "fortalezaMaxPerStat": 20,
        "simultaneity": "stable",          // single | adept_temporary | stable
        "partialMaterialization": true,
        "manifestationRepertoire": ["calima"]
      },
      "preparation": {
        "creatures": [
          {
            "id": "brasal_a", "nickname": "Chispa", "speciesId": "brasal", "nv": 40,
            "fortaleza": { "atk": 20, "spe": 10 }, "orientations": ["atk", "spe"],
            "equippedTechniques": ["golpe_candente", "aranazo"],
            "equippedManifestations": ["calima"],
            "persistentStatuses": []
          }
        ]
      },
      "initialDeployment": ["brasal_a"]
    }
    // ... segundo bando con la misma estructura
  ]
}
```

Campos opcionales de cada criatura:

- `nickname`: nombre que se muestra en lugar del de la especie.
- `hpCurrent`: Vitalidad inicial; por defecto, la máxima.
- `types` y `baseStatsNV50`: por defecto, los de la ficha de la especie. Si se indican otros, se usan y la validación muestra un aviso.
- `canTransfigure`: indica si la criatura todavía puede transfigurarse; por defecto, sí cuando la especie tiene una forma siguiente.
- `horde`: cuerpos de la colonia de Somícor u Holómicor para la técnica Horda: `speciesId`, `techniqueId`, `count` (cuántos cuerpos de ese tipo) y, si la especie no está en la guía, `atkNV50`. Se materializan en el orden de la lista. Para humanos corrientes, `speciesId: "humano"`, `techniqueId: "punetazo"` y `count` indican cuerpos sin necesidad de `atkNV50`; se usa Ataque 20 como referencia (escalado al NV colonial igual que los otros huéspedes).
- `totalCorpseCount`: tamaño de la colonia de Somícor u Holómicor. La Vitalidad máxima no se multiplica. Si se omite, se deduce de los descriptores de cadáveres.
- `initialMaterializedCorpseCount`: cadáveres materializados al entrar en combate; por defecto, todos los disponibles.
- `destroyedCorpseCount`: cadáveres destruidos al empezar; por defecto, 0.

Los cuerpos presentes (no el total) determinan los impactos totales de Horda, que se reparten por igual entre las criaturas elegidas como objetivo (13 impactos: 7 + 6), con un golpe por cuerpo utilizable hasta 13 en total, sin reducción adicional de daño. Además, solo cuando están todos los disponibles, activan las Manifestaciones de Holómicor. Al empezar cada ronda se puede materializar más cuerpos sin gastar la acción; reducirlos o cambiar de criatura son acciones de la posición. En modo interactivo el estado aparece como `Cadaveres: 12 / 100`.

La línea de transfiguración y las formas anteriores salen de la ficha. La validación comprueba que cada técnica equipada se aprenda con el NV de la criatura y que el NV alcance el mínimo de su forma.

### Condiciones de terreno y capacidades espaciales (DEC-068)

Para las capacidades del Vínculo que dependen de recursos del entorno, consulta `docs/PENDIENTES_TECNICAS_R26.md`: incluye la configuración `config.arena`, los requisitos, el perfil del cadáver humano y el alcance del modelo espacial. No se presuponen recursos del terreno que el escenario no declare.
