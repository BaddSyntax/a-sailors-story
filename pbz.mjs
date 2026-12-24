import './src/sim/ships.ts';import * as P from './src/sim/shipplan.ts';
for(const id of ['canopus','repulse94','majestic','weymouth'])for(const s of P.layoutOf(id).solids.filter(q=>q.style==='fly'))console.log(id,JSON.stringify(s))
