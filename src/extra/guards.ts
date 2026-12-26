import type { Object3D } from 'three';
import type { Deck } from '../sim/deck.ts';

/** Those who keep watch on a flight deck, and the rest of them below. Drawing only: they keep out of the way of the aircraft, which know nothing of them. */
export interface Guards { root: Object3D; /** `below`: the hangar lies open to view */ pose(d: Deck, dt: number, below: boolean): void }
export const guardsFor = (_id: string, _d: Deck): Guards | null => null;
