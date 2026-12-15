import { attach, detach, probeCapabilities } from '@surdeddd/liquidglass'

// Keep live mail and form content out of the cloned backdrop used by svg-content.
export const glassBackend = probeCapabilities().backdropFilterUrl ? 'css-svg' : 'css-fallback'

// Mount once per control. Vue updates (such as typing) need no new lens map.
export const lens = {
  mounted(el, {modifiers}) {
    attach(el, {
      backend: glassBackend,
      blur: 7,
      saturation: 1.3,
      tintOpacity: 0.04,
      specular: 0.68,
      refraction: 0.7,
      lighting: true,
      physics: modifiers.press ? { press: true, hover: false } : false,
      quality: { mapSide: 256, caPasses: 1 },
    })
  },
  beforeUnmount(el) {
    detach(el)
  },
}
