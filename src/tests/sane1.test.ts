import test from 'node:test';
import { sane } from './sane.ts';

test('scenarios stay numerically sane, part 1 of 4', () => sane(0));
