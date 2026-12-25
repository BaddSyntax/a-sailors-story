import * as THREE from 'three';

/** Distance fading everything into the sky at the horizon. Off in the view from overhead. Shared by every material that knows it. */
export const HAZE = { uHaze: { value: new THREE.Color(0.5, 0.6, 0.7) }, uHazeK: { value: 0 } };
export const HAZE_GLSL = 'uniform vec3 uHaze;uniform float uHazeK;';
/** Goes behind the last colour of a standard material. */
export const HAZE_MIX = 'if(uHazeK>0.)gl_FragColor.rgb=mix(uHaze,gl_FragColor.rgb,exp(-length(vViewPosition)*uHazeK));';
/** Heights as they are, instead of squeezed for the view from overhead. */
export const real = { on: false };
