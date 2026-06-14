/**
 * Custom Synthesizer using Web Audio API to produce a high-pitched retro Whistle Sound effect.
 * Pure dynamic browser logic, avoiding external asset load dependencies.
 */
export function playWhistleSound() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    // Create primary high frequency oscillator
    const osc = ctx.createOscillator();
    // Create secondary frequency modulator for vibrato whistle trill
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    
    const mainGain = ctx.createGain();
    
    // Base frequency sweep of a high stadium whistle
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1100, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1900, ctx.currentTime + 0.1);
    osc.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.3);
    
    // Modulator vibrato settings
    mod.type = 'sine';
    mod.frequency.setValueAtTime(35, ctx.currentTime); // Pitch swing cycles
    modGain.gain.setValueAtTime(120, ctx.currentTime); // Vibrato intensity amplitude
    
    // Connect modulator to oscillator frequency
    mod.connect(modGain);
    modGain.connect(osc.frequency);
    
    // Smooth volume fade envelope
    mainGain.gain.setValueAtTime(0.001, ctx.currentTime);
    mainGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.05);
    mainGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.25);
    mainGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    
    osc.connect(mainGain);
    mainGain.connect(ctx.destination);
    
    mod.start();
    osc.start();
    
    mod.stop(ctx.currentTime + 0.5);
    osc.stop(ctx.currentTime + 0.5);
  } catch (err) {
    console.warn('Browser AudioContext was locked or denied access:', err);
  }
}
