/** Made by tools/deckcaps.mjs, which flies every carrier with her deck full. Those whose flying suffers from it get a smaller park: how many may be packed along the edges, and 1 if the park aft may be grown into files. */
export const CAPS: Record<string, [number, number]> = {
  aquila: [0, 0], // 11 on deck; 19 would fit
  arkroyal38: [1, 1], // 29 on deck; 30 would fit
  cva01: [9, 0], // 24 on deck; 30 would fit
  cva58: [7, 1], // 37 on deck; 38 would fit
  hermes59: [3, 0], // 7 on deck; 8 would fit
  iwojima: [7, 0], // 14 on deck; 17 would fit
  kaga: [4, 0], // 18 on deck; 26 would fit
  malta: [31, 1], // 48 on deck; 54 would fit
  oriskany: [0, 1], // 27 on deck; 33 would fit
  shandong: [8, 0], // 15 on deck; 16 would fit
  shinano: [0, 1], // 28 on deck; 32 would fit
  type075: [9, 0], // 12 on deck; 14 would fit
};
