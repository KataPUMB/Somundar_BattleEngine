import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import type {
  BondCapability, DataIssue, GameData, Manifestation, ManifestationData, OverrideFile, SpeciesData, StatusData, Technique,
  TechniqueData, TypesData,
} from './schema.js';
import type { StatusId } from '../engine/model/types.js';
import { validateGameData, validateOverrideFile } from './validate.js';

export interface LoadResult {
  data: GameData;
  issues: DataIssue[];
}

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, 'utf-8')) as T;
}

export function loadGameData(dataDir: string): LoadResult {
  const techniquesRaw = readJson<{ techniques: TechniqueData[] }>(join(dataDir, 'techniques.json')).techniques;
  const manifestationsRaw = readJson<{ manifestations: ManifestationData[] }>(join(dataDir, 'manifestations.json')).manifestations;
  const types = readJson<TypesData>(join(dataDir, 'types.json'));
  const statusesRaw = readJson<{ conditions: StatusData[] }>(join(dataDir, 'status_conditions.json')).conditions;
  const speciesRaw = readJson<{ species: SpeciesData[] }>(join(dataDir, 'creatures.json')).species;

  const issues: DataIssue[] = validateGameData({ techniquesRaw, manifestationsRaw, types, statusesRaw, speciesRaw });

  const techniques = new Map<string, Technique>();
  for (const t of techniquesRaw) techniques.set(t.id, { ...t, override: null, overrideSource: null });
  const catalogPath = join(dataDir, 'bond_capabilities.json');
  const catalog = existsSync(catalogPath) ? readJson<{ capabilities: BondCapability[] }>(catalogPath).capabilities : [];
  const capabilities = new Map(catalog.map(c => [c.id, c]));
  for (const c of catalog) {
    if (c.kind === 'technique') techniques.set(c.id, { ...c, override: null, overrideSource: null });
  }
  const manifestations = new Map<string, Manifestation>();
  for (const m of manifestationsRaw) manifestations.set(m.id, { ...m, override: null, overrideSource: null });
  const statuses = new Map<StatusId, StatusData>(statusesRaw.map((s) => [s.id, s]));
  const species = new Map<string, SpeciesData>(speciesRaw.map((s) => [s.id, s]));

  const effectsDir = join(dataDir, 'effects');
  if (existsSync(effectsDir)) {
    for (const file of readdirSync(effectsDir).filter((f) => f.endsWith('.json')).sort()) {
      const rel = `effects/${file}`;
      let parsed: OverrideFile;
      try {
        parsed = readJson<OverrideFile>(join(effectsDir, file));
      } catch (e) {
        issues.push({ severity: 'error', file: rel, message: `JSON invalido: ${(e as Error).message}` });
        continue;
      }
      issues.push(...validateOverrideFile(parsed, rel, techniques, manifestations));
      for (const [id, ov] of Object.entries(parsed.techniques ?? {})) {
        const t = techniques.get(id);
        if (!t) continue;
        if (t.override) {
          issues.push({ severity: 'error', file: rel, id, message: `override duplicado (ya definido en ${t.overrideSource})` });
          continue;
        }
        t.override = ov;
        t.overrideSource = rel;
      }
      for (const [id, ov] of Object.entries(parsed.manifestations ?? {})) {
        const m = manifestations.get(id);
        if (!m) continue;
        if (m.override) {
          issues.push({ severity: 'error', file: rel, id, message: `override duplicado (ya definido en ${m.overrideSource})` });
          continue;
        }
        m.override = ov;
        m.overrideSource = rel;
      }
    }
  }

  // Los destinatarios proceden del compendio incluso si faltan efectos curados.
  for (const c of catalog) {
    if (c.kind !== 'technique') continue;
    const t = techniques.get(c.id)!;
    if (c.sourceSpeciesList) {
      t.override = { effects: c.healingPower === undefined ? [] : [
        { trigger: 'on_hit', target: 'target', ops: [{ op: 'heal', healingPower: c.healingPower }] },
      ], ...t.override };
    }
    t.override = { ...c.targetRules, ...t.override };
  }
  const resolvedIssues = issues.filter(i => {
    if (i.severity !== "warning" || i.file !== "techniques.json" || !i.id) return true;
    const ov = techniques.get(i.id)?.override;
    if (i.message.startsWith("precision no numerica")) return !(ov?.neverMiss || ov?.accuracyAssumed !== undefined || ov?.handler === "horda");
    if (i.message.startsWith("poder por impacto no numerico")) return ov?.handler !== "horda";
    return true;
  });
  return { data: { capabilities, techniques, manifestations, types, statuses, species }, issues: resolvedIssues };
}
