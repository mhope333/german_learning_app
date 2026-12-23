import type { Scene } from '../../types';
import { brauhaus } from './brauhaus';
import { parents } from './parents';

export const SCENES: Scene[] = [parents, brauhaus];

export const sceneById = (id: string) => SCENES.find((s) => s.id === id);
