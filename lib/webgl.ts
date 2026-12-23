/**
 * WebGL context of the services scene, or null when no graphics card would draw it.
 * Without one (virtual machine, remote desktop, blocked driver), the processor draws every pixel: the first picture
 * alone freezes the whole page for seconds, so those visitors get the plain list, as they do without WebGL.
 */
export function openContext(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!context) return null;
  const info = context.getExtension('WEBGL_debug_renderer_info');
  const name = String(context.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : context.RENDERER));
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name) ? null : context;
}
