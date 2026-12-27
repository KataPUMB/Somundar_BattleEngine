import type { ArenaConfig } from '../rules/arena.js';
import type { ExternalWeapon } from './types.js';
import type { BondedCreature, PersistentStatus, StageKey, StatBlock, Summoner } from './types.js';
import type { RngState } from '../rng.js';
import type { BattleEvent } from '../log/events.js';
import type { EffectsMode } from '../effects/availability.js';

export type SideIndex = 0 | 1;
export type Location = 'intermedio' | 'field' | 'defeated' | 'out';

export interface ChargeState {
  techniqueId: string;
  target: TargetDecl;
}

export interface Combatant {
  /** Punto espacial abstracto, distinto de la posición lógica de invocación. */
  spatialPoint?: string;
  externalWeapon?: ExternalWeapon;
  protectorPositionId?: string;
  personalPassives?: string[];
  personal?: boolean;
  uid: string;
  side: SideIndex;
  creature: BondedCreature;
  /** nickname o, si no tiene, nombre de la especie */
  displayName: string;
  stable: StatBlock;
  maxHp: number;
  hp: number;
  stages: Record<StageKey, number>;
  statuses: PersistentStatus[];
  location: Location;
  positionId: string | null;
  dodgeStreak: number;
  charging: ChargeState | null;
  lastTurnTechniqueId: string | null;
  turnsMaterialized: number;
  presentAtDeclaration: boolean;
  dodgingThisRound: boolean;
  turnsSinceEntry: number;
  actedThisRound: boolean;
  flinched: boolean;
  entryBonusesUsed: string[];
  marks: Mark[];
  damagedThisRound: boolean;
  lastDamageDealtRound: number | null;
  lastDamagingMissed: boolean;
  techUses: Record<string, number>;
  streak: { techniqueId: string; targetUid: string; count: number } | null;
  committedTechnique: string | null;
  everUsed: string[];
  onceUsed: string[];
  /** Colonia de Holomicor (null en el resto): total >= disponibles = total - destruidos >= materializados */
  colony: ColonyState | null;
}

export interface ColonyState {
  total: number;
  destroyed: number;
  /** cuerpos presentes; 0 mientras la criatura esta en el Intermedio */
  materialized: number;
}

export type Expiry =
  | { kind: 'exit' }
  | { kind: 'next_action' }
  | { kind: 'end_of_round'; round: number }
  | { kind: 'rounds'; left: number }
  | { kind: 'turns'; left: number };

export type MarkKind =
  | 'healing_mod' | 'incoming_accuracy' | 'outgoing_accuracy' | 'damage_taken' | 'retaliate_contact' | 'redirect'
  | 'no_withdraw' | 'periodic' | 'death' | 'next_damage_bonus' | 'sure_hit' | 'undermine' | 'stored_energy'
  | 'priority_mod' | 'temp_stage' | 'reactive' | 'type_lock' | 'technique_lock' | 'tag';

// Efecto temporal fijado sobre una criatura; toda marca desaparece con cualquier Salida (GAP-MARKS-EXIT)
export interface Mark {
  kind: MarkKind;
  source: string;
  by: string;
  expires: Expiry;
  uses?: number;
  barrier?: boolean;
  evasion?: boolean;
  params: Record<string, unknown>;
}

export type SideMod =
  | { kind: 'damage_taken'; pct: number; classes?: string[]; consume?: boolean }
  | { kind: 'halve'; classes?: string[] }
  | { kind: 'stat'; stat: string; pct: number }
  | { kind: 'healing'; pct: number };

export interface Position {
  personal?: boolean;
  id: string;
  side: SideIndex;
  slot: number;
  temporary: boolean;
  openedRound: number;
  occupantUid: string | null;
  partialUid: string | null;
}

export interface SideEffect {
  id: string;
  sourceUid: string | null;
  roundsLeft: number;
  barrier: boolean;
  mods: SideMod[];
}

export interface SideState {
  index: SideIndex;
  battleMode: boolean;
  summoner: Summoner;
  combatants: Combatant[];
  positions: Position[];
  sideEffects: SideEffect[];
  surrendered: boolean;
  /** rondas acumuladas de doble materializacion del Adepto durante todo el combate */
  adeptUsedRounds: number;
  /** maximo de rondas de doble materializacion; null si no aplica */
  adeptMaxRounds: number | null;
  /** agotado: no puede volver a abrir la posicion temporal */
  adeptExhausted: boolean;
}

export interface EnvironmentState {
  kind: 'weather' | 'field' | 'anomaly';
  id: string;
  sourceUid: string | null;
  sinceRound: number;
  expiresAfterRound?: number;
}

export interface FieldState {
  trickRoomRounds: number;
  priorityNullifiedRound: number | null;
  revelationRounds: number;
}

export interface BattleConfig {
  /** Hechos espaciales explícitos del escenario, no geometría inventada. */
  arena?: ArenaConfig;
  directSunlight?: boolean;
  hpPerHealingPower?: number;
  effectsMode: EffectsMode;
  /** decreasing: pesos 30/25/20/15/10 en 1-5 impactos (media 2,5, decision del autor) */
  multiHitDistribution: 'decreasing' | 'uniform';
  maxRounds: number;
  maxChainDepth: number;
  contactDefault: 'physical' | 'none';
  /** constante de CANON-MECHANICS 23.1 (0,9375; la version anterior usaba 0,75) */
  damageConstant: number;
  /** bonificacion por tecnica del mismo tipo que el usuario (decision del autor frente a 22.2) */
  stabMultiplier: number;
}

export const DEFAULT_CONFIG: BattleConfig = {
  effectsMode: 'strict',
  multiHitDistribution: 'decreasing',
  maxRounds: 100,
  maxChainDepth: 64,
  contactDefault: 'physical',
  damageConstant: 0.9375,
  stabMultiplier: 1.25,
};

export type Outcome =
  | { kind: 'victory'; winner: SideIndex; reason: string }
  | { kind: 'draw'; reason: string };

export type Phase = 'deployment' | 'round_start' | 'declaration' | 'switches' | 'dodges' | 'actions' | 'close' | 'ended';

export interface BattleState {
  config: BattleConfig;
  round: number;
  phase: Phase;
  sides: [SideState, SideState];
  environment: EnvironmentState | null;
  pyroclasts?: { sourceUid: string; expiresAfterRound: number };
  field: FieldState;
  rng: RngState;
  log: BattleEvent[];
  nextEventId: number;
  outcome: Outcome | null;
}

export type TargetDecl =
  | { kind: 'position'; positionId: string }
  | { kind: 'sequence'; positionIds: string[] }
  | { kind: 'perHit'; positionIds: string[] }
  | { kind: 'auto' };

export type Action =
  | { kind: 'technique'; techniqueId: string; target: TargetDecl; choice?: string }
  | { kind: 'protect'; positionId: string }
  | { kind: 'wait' }
  | { kind: 'break_web' }
  | { kind: 'dissipate_rain' }
  | { kind: 'dodge' }
  | { kind: 'switch'; incomingId: string }
  | { kind: 'withdraw' }
  | { kind: 'partial'; creatureId: string; techniqueId: string; target: TargetDecl; choice?: string }
  | { kind: 'surrender' }
  | { kind: 'corpses'; count: number };

export type Declarations = Record<string, Action>;
