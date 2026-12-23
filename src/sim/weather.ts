import { clamp, DEG, smooth } from './math.ts';

export type WeatherKind = 'clear' | 'partly' | 'overcast' | 'rain' | 'storm' | 'fog' | 'snow';
export interface Weather {
  kind: WeatherKind; /** Beaufort force */ wind: number; /** bearing the wind blows toward, rad */ dir: number;
  /** daylight visibility, m */ vis: number; cloud: number; rain: number; snow: number; fog: number;
}
const PRESET: Record<WeatherKind, Omit<Weather, 'kind' | 'wind' | 'dir'>> = {
  clear: { vis: 40000, cloud: 0.05, rain: 0, snow: 0, fog: 0 },
  partly: { vis: 34000, cloud: 0.45, rain: 0, snow: 0, fog: 0 },
  overcast: { vis: 24000, cloud: 0.95, rain: 0, snow: 0, fog: 0.03 },
  rain: { vis: 11000, cloud: 1, rain: 0.55, snow: 0, fog: 0.1 },
  storm: { vis: 6500, cloud: 1, rain: 1, snow: 0, fog: 0.15 },
  fog: { vis: 1800, cloud: 0.8, rain: 0, snow: 0, fog: 0.6 },
  snow: { vis: 4500, cloud: 1, rain: 0, snow: 0.8, fog: 0.2 },
};
export const WEATHER_KINDS = Object.keys(PRESET) as WeatherKind[];
export const makeWeather = (kind: WeatherKind, wind: number, dir: number): Weather => ({ kind, wind, dir, ...PRESET[kind] });

/** Sun altitude (rad) and azimuth (rad, clockwise from north) for a mid-latitude spring day. */
export function sun(hour: number) {
  const lat = 45 * DEG, dec = 8 * DEG, ha = (hour - 12) * 15 * DEG;
  const alt = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha));
  const az = Math.atan2(-Math.cos(dec) * Math.sin(ha), Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(ha));
  return { alt, az };
}
/** 0 = black night, 1 = full day. `moon` is illuminated fraction. */
export function ambient(hour: number, moon: number, cloud: number) {
  const day = smooth(-9 * DEG, 5 * DEG, sun(hour).alt);
  return clamp(Math.max(day * (1 - 0.15 * cloud), 0.07 + 0.2 * moon * (1 - 0.8 * cloud)), 0, 1);
}
export const windMs = (bft: number) => 0.836 * Math.pow(bft, 1.5);
