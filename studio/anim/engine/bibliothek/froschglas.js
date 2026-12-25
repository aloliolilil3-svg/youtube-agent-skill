// Glashaut für durchsichtige Tiere (Geschichte 300): in der Mitte fast unsichtbar, am Rand kräftig.
export function glasMat(THREE, farbe = '#7ddc4a', { alpha = 0.3, rand = 0.85, seite, nebel = true, matt = 0.2 } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: farbe, roughness: matt, transparent: true, depthWrite: false, side: seite ?? THREE.FrontSide, fog: nebel }), u = { uA: { value: alpha }, uR: { value: rand } };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); const neu = '{ float fr = 1. - abs(dot(normalize(vViewPosition), normalize(normal))); diffuseColor.a = clamp(uA + uR * pow(fr, 1.7), 0., 1.); }\n'; s.fragmentShader = 'uniform float uA, uR;\n' + s.fragmentShader.replace('#include <opaque_fragment>', neu + '#include <opaque_fragment>').replace('#include <output_fragment>', neu + '#include <output_fragment>'); };
  m.customProgramCacheKey = () => 'froschglas' + (seite ?? ''); return { m, u };
}
