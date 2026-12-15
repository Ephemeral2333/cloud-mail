import { probeCapabilities } from '@surdeddd/liquidglass'

// Keep live mail and form content out of the cloned backdrop used by svg-content.
export const glassBackend = probeCapabilities().backdropFilterUrl ? 'css-svg' : 'css-fallback'
