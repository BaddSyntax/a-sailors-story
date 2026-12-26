/** Made by tools/deckcaps.mjs, which flies every carrier with her deck full. Those whose flying suffers from it get a smaller park: how many may be packed along the edges, and 1 if the park aft may be grown into files. */
export const CAPS: Record<string, [number, number]> = {
  albatross: [25, 0], // 27 on deck; 28 would fit
  aquila: [11, 0], // 11 on deck; 19 would fit
  cva58: [3, 1], // 33 on deck; 36 would fit
  hermes59: [11, 0], // 11 on deck; 16 would fit
  invincible: [9, 0], // 9 on deck; 12 would fit
  kaga: [14, 0], // 14 on deck; 26 would fit
  liaoning: [20, 0], // 21 on deck; 23 would fit
  mayo25: [10, 0], // 11 on deck; 12 would fit
  saopaulo: [12, 0], // 13 on deck; 14 would fit
  shandong: [22, 0], // 23 on deck; 28 would fit
  shangrila: [24, 0], // 24 on deck; 35 would fit
  shinano: [0, 1], // 28 on deck; 32 would fit
};
