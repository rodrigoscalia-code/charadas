// Direção "para cima" do mundo, vista pelo aparelho: x = lado direito, y = topo, z = para fora da tela.
const rad = d => d * Math.PI / 180;
const TRIGGER = 0.7;  // cerca de 45°
const NEUTRAL = 0.42; // cerca de 25°

export function upVector(beta, gamma) {
  const b = rad(beta), g = rad(gamma);
  return { x: -Math.cos(b) * Math.sin(g), y: Math.sin(b), z: Math.cos(b) * Math.cos(g) };
}

export const isOnForehead = up => Math.abs(up.x) > 0.8 && Math.abs(up.z) < NEUTRAL;

// Quanto girar o conteúdo para ficar de pé, descontando o que o iPhone já girou.
export function contentAngle(up, screenAngle) {
  const a = ((up.x > 0 ? 90 : -90) - screenAngle + 720) % 360;
  return a === 270 ? -90 : a;
}

export function createTiltDetector() {
  let armed = false, started = false;
  return {
    update(z) {
      if (!armed && Math.abs(z) <= NEUTRAL) {
        armed = true;
        if (started) return 'neutral';
        started = true;
        return null;
      }
      if (armed && Math.abs(z) >= TRIGGER) {
        armed = false;
        return z > 0 ? 'correct' : 'pass';
      }
      return null;
    },
  };
}
