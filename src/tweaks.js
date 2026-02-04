// tweaks.js
import * as THREE from 'three';
import { Pane } from 'tweakpane';

export function setupTweaks({
  scene,
  renderer,
  envMapRef,
}) {
  const pane = new Pane({ title: 'Scene Controls' });

  const params = {
    envIntensity: 1,
    exposure: 1,
    toneMapping: 'ACESFilmic',
    showEnvBackground: false,
  };

  // ☀️ Exposure
  pane.addBinding(params, 'exposure', {
    min: 0.1,
    max: 3,
    step: 0.1,
  }).on('change', (ev) => {
    renderer.toneMappingExposure = ev.value;
  });

  // 🎚 Tone mapping
  const toneMappings = {
    None: THREE.NoToneMapping,
    Linear: THREE.LinearToneMapping,
    Reinhard: THREE.ReinhardToneMapping,
    Cineon: THREE.CineonToneMapping,
    ACESFilmic: THREE.ACESFilmicToneMapping,
  };

  pane.addBinding(params, 'toneMapping', {
    options: Object.keys(toneMappings).reduce((acc, key) => {
      acc[key] = key;
      return acc;
    }, {}),
  }).on('change', (ev) => {
    renderer.toneMapping = toneMappings[ev.value];
  });

  // 🖼 Environment background toggle
  pane.addBinding(params, 'showEnvBackground').on('change', (ev) => {
    const envMap = envMapRef();
    if (!envMap) return;

    scene.background = ev.value ? envMap : new THREE.Color(0x00a22);
  });
}
