import type { SceneChoice, SceneGrade, SceneLine, SceneTurn } from '../../types';

/** A reply the learner can choose. Grades: great = natural and polite, ok = fine but stiff or curt, awkward = wrong register, wrong German or rude. */
export const reply = (grade: SceneGrade, de: string, en: string, feedback: string, reaction?: SceneLine): SceneChoice => ({ grade, de, en, feedback, reaction });

export const line = (de: string, en: string, who?: string): SceneLine => ({ de, en, who });

/** Every turn offers exactly three replies: one great, one ok, one awkward. */
export const turn = (npc: SceneLine, great: SceneChoice, ok: SceneChoice, awkward: SceneChoice): SceneTurn => ({ line: npc, choices: [great, ok, awkward] });
