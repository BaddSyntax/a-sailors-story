/** Made by tools/deckcaps.mjs, which flies every carrier with her deck full. Those whose flying suffers from it get a smaller park: how many may be packed along the edges, and 1 if the park aft may be grown into files. */
export const CAPS: Record<string, [number, number]> = {
  albatross: [27, 0], // 29 on deck; 31 would fit
  aquila: [11, 0], // 11 on deck; 19 would fit
  bonaventure68: [8, 0], // 9 on deck; 10 would fit
  cva58: [3, 1], // 33 on deck; 36 would fit
  cvv: [31, 0], // 32 on deck; 35 would fit
  forrestal: [46, 0], // 46 on deck; 52 would fit
  garibaldi85: [0, 0], // 1 on deck; 3 would fit
  kaga: [14, 0], // 14 on deck; 26 would fit
  mayo25: [9, 0], // 10 on deck; 12 would fit
  saopaulo: [12, 0], // 13 on deck; 14 would fit
  shandong: [22, 0], // 23 on deck; 28 would fit
  shangrila: [21, 0], // 21 on deck; 36 would fit
  shinano: [3, 1], // 31 on deck; 32 would fit
  type075: [9, 0], // 12 on deck; 14 would fit
};
