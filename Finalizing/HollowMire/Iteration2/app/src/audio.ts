// Realistic AAA-quality layered procedural Web Audio engine for Hollow Mire:
// - Short convolution impulse reverb simulating humid dense cypress forest acoustics
// - Dual-band gust-linked stereo canopy wind + foliage rustle
// - 12-probe spatialized lapping river water
// - Layered crickets/cicadas, stereo bank bullfrogs, distant barred owl & songbirds
// - Creaking ancient cypress wood groan during strong gusts
// - Interactive plant brush rustle + water splash bursts
// - Dynamic off-road 4x4 engine harmonics, mud tire churn, gravel/root thump & water ford hiss

export class Soundscape {
  ctx = new AudioContext();
  master = this.ctx.createGain();
  dryBus = this.ctx.createGain();
  reverb = this.ctx.createConvolver();
  reverbGain = this.ctx.createGain();

  water = this.ctx.createGain();
  waterLow = this.ctx.createGain();
  breezePan = this.ctx.createStereoPanner();
  windLow = this.ctx.createGain();
  windHigh = this.ctx.createGain();
  windLowFilter = this.ctx.createBiquadFilter();
  windHighFilter = this.ctx.createBiquadFilter();
  insects = this.ctx.createGain();
  pan = this.ctx.createStereoPanner();
  noiseBuf: AudioBuffer;

  // Vehicle engine & terrain audio graph
  engineMaster = this.ctx.createGain();
  engineOsc1 = this.ctx.createOscillator();
  engineOsc2 = this.ctx.createOscillator();
  engineSub = this.ctx.createOscillator();
  engineFilter = this.ctx.createBiquadFilter();
  mudNoiseGain = this.ctx.createGain();
  fordNoiseGain = this.ctx.createGain();
  mudFilter = this.ctx.createBiquadFilter();

  timer = 0;
  frogTimer = 0;
  creakTimer = 0;
  rustleCooldown = 0;
  splashCooldown = 0;

  constructor() {
    const c = this.ctx;
    this.master.gain.value = 0.34;
    this.master.connect(c.destination);

    this.dryBus.gain.value = 0.85;
    this.dryBus.connect(this.master);

    // Build humid cypress-forest convolution reverb impulse (~1.75s)
    const irLen = Math.floor(c.sampleRate * 1.75);
    const ir = c.createBuffer(2, irLen, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < irLen; i++) {
        const t = i / irLen;
        const env =
          Math.pow(1 - t, 2.75) * (0.65 + 0.35 * Math.sin(i * 0.002 + ch));
        d[i] = (Math.random() * 2 - 1) * env;
      }
    }
    this.reverb.buffer = ir;
    this.reverbGain.gain.value = 0.38;
    this.reverb.connect(this.reverbGain).connect(this.master);

    // Shared 8-second pink-ish noise buffer
    const bufLen = c.sampleRate * 8;
    this.noiseBuf = c.createBuffer(1, bufLen, c.sampleRate);
    const data = this.noiseBuf.getChannelData(0);
    let b0 = 0,
      b1 = 0,
      b2 = 0;
    for (let i = 0; i < bufLen; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.95 * b2 + w * 0.048;
      data[i] = (b0 + b1 + b2 + w * 0.22) * 0.95;
    }

    // Spatialized lapping river & brook water
    this.pan.connect(this.dryBus);
    this.pan.connect(this.reverb);
    this.water.connect(this.pan);
    this.waterLow.connect(this.pan);

    const wSrc1 = c.createBufferSource();
    wSrc1.buffer = this.noiseBuf;
    wSrc1.loop = true;
    const wf1 = c.createBiquadFilter();
    wf1.type = "bandpass";
    wf1.frequency.value = 1150;
    wf1.Q.value = 0.65;
    wSrc1.connect(wf1).connect(this.water);
    wSrc1.start(Math.random() * 4);

    const wSrc2 = c.createBufferSource();
    wSrc2.buffer = this.noiseBuf;
    wSrc2.loop = true;
    const wf2 = c.createBiquadFilter();
    wf2.type = "lowpass";
    wf2.frequency.value = 340;
    wSrc2.connect(wf2).connect(this.waterLow);
    wSrc2.start(Math.random() * 4);

    // Dual-band interactive canopy wind
    this.windLowFilter.type = "bandpass";
    this.windLowFilter.frequency.value = 195;
    this.windLowFilter.Q.value = 0.95;
    const wlSrc = c.createBufferSource();
    wlSrc.buffer = this.noiseBuf;
    wlSrc.loop = true;
    wlSrc
      .connect(this.windLowFilter)
      .connect(this.windLow)
      .connect(this.dryBus);
    this.windLow.connect(this.reverb);
    wlSrc.start(Math.random() * 4);

    this.windHighFilter.type = "bandpass";
    this.windHighFilter.frequency.value = 1850;
    this.windHighFilter.Q.value = 0.72;
    const whSrc = c.createBufferSource();
    whSrc.buffer = this.noiseBuf;
    whSrc.loop = true;
    whSrc
      .connect(this.windHighFilter)
      .connect(this.windHigh)
      .connect(this.breezePan)
      .connect(this.dryBus);
    whSrc.start(Math.random() * 4);

    // Layered humid marsh cicadas / crickets
    this.insects.gain.value = 0.04;
    this.insects.connect(this.dryBus);
    for (const [freq, q] of [
      [4950, 22],
      [6700, 31],
      [8200, 26],
    ]) {
      const iSrc = c.createBufferSource();
      iSrc.buffer = this.noiseBuf;
      iSrc.loop = true;
      const f = c.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = freq;
      f.Q.value = q;
      const g = c.createGain();
      g.gain.value = 0.42;
      iSrc.connect(f).connect(g).connect(this.insects);
      iSrc.start(Math.random() * 4);
    }

    // Off-road 4x4 engine + mud churn + water ford hiss
    this.engineMaster.gain.value = 0;
    this.engineFilter.type = "lowpass";
    this.engineFilter.frequency.value = 280;
    this.engineFilter.Q.value = 2.1;
    this.engineOsc1.type = "sawtooth";
    this.engineOsc2.type = "triangle";
    this.engineSub.type = "sine";
    this.engineOsc1.frequency.value = 54;
    this.engineOsc2.frequency.value = 108;
    this.engineSub.frequency.value = 27;
    const eg1 = c.createGain();
    eg1.gain.value = 0.34;
    const eg2 = c.createGain();
    eg2.gain.value = 0.28;
    const eg3 = c.createGain();
    eg3.gain.value = 0.48;
    this.engineOsc1.connect(eg1).connect(this.engineFilter);
    this.engineOsc2.connect(eg2).connect(this.engineFilter);
    this.engineSub.connect(eg3).connect(this.engineFilter);
    this.engineFilter.connect(this.engineMaster).connect(this.dryBus);
    this.engineOsc1.start();
    this.engineOsc2.start();
    this.engineSub.start();

    const mudSrc = c.createBufferSource();
    mudSrc.buffer = this.noiseBuf;
    mudSrc.loop = true;
    this.mudFilter.type = "bandpass";
    this.mudFilter.frequency.value = 420;
    this.mudFilter.Q.value = 1.6;
    this.mudNoiseGain.gain.value = 0;
    mudSrc
      .connect(this.mudFilter)
      .connect(this.mudNoiseGain)
      .connect(this.dryBus);
    mudSrc.start(Math.random() * 3);

    const fordSrc = c.createBufferSource();
    fordSrc.buffer = this.noiseBuf;
    fordSrc.loop = true;
    const ff = c.createBiquadFilter();
    ff.type = "bandpass";
    ff.frequency.value = 1750;
    ff.Q.value = 0.45;
    this.fordNoiseGain.gain.value = 0;
    fordSrc.connect(ff).connect(this.fordNoiseGain).connect(this.dryBus);
    fordSrc.start(Math.random() * 3);

    // Ambient wildlife calls
    const callBird = () => {
      const owl = Math.random() < 0.26;
      const p = c.createStereoPanner();
      p.pan.value = (Math.random() - 0.5) * 1.45;
      p.connect(this.dryBus);
      p.connect(this.reverb);
      if (owl) {
        // Distant barred owl hoot sequence
        const base = 370 + Math.random() * 45;
        [0, 0.42, 0.92, 1.32].forEach((dt, k) => {
          const osc = c.createOscillator();
          const amp = c.createGain();
          const t = c.currentTime + dt;
          osc.type = "sine";
          osc.frequency.setValueAtTime(base * (k === 3 ? 0.96 : 1), t);
          osc.frequency.exponentialRampToValueAtTime(base * 0.78, t + 0.3);
          amp.gain.setValueAtTime(0, t);
          amp.gain.linearRampToValueAtTime(0.065, t + 0.04);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
          osc.connect(amp).connect(p);
          osc.start(t);
          osc.stop(t + 0.36);
        });
      } else {
        // Layered marsh songbird chirp / trill
        const base = 1950 + Math.random() * 1450;
        const notes = 3 + Math.floor(Math.random() * 3);
        for (let k = 0; k < notes; k++) {
          const osc = c.createOscillator();
          const amp = c.createGain();
          const t = c.currentTime + k * (0.11 + Math.random() * 0.04);
          osc.type = "sine";
          osc.frequency.setValueAtTime(
            base * (1 + 0.09 * Math.sin(k * 1.6)),
            t,
          );
          osc.frequency.exponentialRampToValueAtTime(
            base * (1.28 + Math.random() * 0.14),
            t + 0.095,
          );
          amp.gain.setValueAtTime(0, t);
          amp.gain.linearRampToValueAtTime(0.036, t + 0.015);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.125);
          osc.connect(amp).connect(p);
          osc.start(t);
          osc.stop(t + 0.14);
        }
      }
      this.timer = window.setTimeout(callBird, 2600 + Math.random() * 6800);
    };

    const callFrog = () => {
      const p = c.createStereoPanner();
      p.pan.value = (Math.random() - 0.5) * 1.65;
      p.connect(this.dryBus);
      p.connect(this.reverb);
      const base = 92 + Math.random() * 44;
      const croaks = 1 + Math.floor(Math.random() * 2);
      for (let k = 0; k < croaks; k++) {
        const osc = c.createOscillator();
        const filt = c.createBiquadFilter();
        const amp = c.createGain();
        const t = c.currentTime + k * 0.48;
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(base * 1.05, t);
        osc.frequency.exponentialRampToValueAtTime(base * 0.72, t + 0.34);
        filt.type = "bandpass";
        filt.frequency.value = base * 3.1;
        filt.Q.value = 3.2;
        amp.gain.setValueAtTime(0, t);
        amp.gain.linearRampToValueAtTime(0.09, t + 0.045);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
        osc.connect(filt).connect(amp).connect(p);
        osc.start(t);
        osc.stop(t + 0.42);
      }
      this.frogTimer = window.setTimeout(callFrog, 3400 + Math.random() * 6200);
    };

    const creakWood = () => {
      const p = c.createStereoPanner();
      p.pan.value = (Math.random() - 0.5) * 1.5;
      p.connect(this.reverb);
      const osc = c.createOscillator();
      const filt = c.createBiquadFilter();
      const amp = c.createGain();
      const t = c.currentTime;
      const base = 115 + Math.random() * 65;
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.linearRampToValueAtTime(
        base * (0.72 + Math.random() * 0.18),
        t + 0.85,
      );
      filt.type = "bandpass";
      filt.frequency.value = 520 + Math.random() * 240;
      filt.Q.value = 9.5;
      amp.gain.setValueAtTime(0, t);
      amp.gain.linearRampToValueAtTime(
        0.025 * Math.min(1, this.gustPower) + 0.0001,
        t + 0.14,
      );
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(filt).connect(amp).connect(p);
      osc.start(t);
      osc.stop(t + 0.95);
      this.creakTimer = window.setTimeout(
        creakWood,
        6500 + Math.random() * 11000,
      );
    };

    callBird();
    callFrog();
    creakWood();
  }

  gustPower = 0;
  lastThump = -1;
  thump(power: number) {
    const t = this.ctx.currentTime;
    if (t - this.lastThump < 0.14) return;
    this.lastThump = t;
    const src = this.ctx.createBufferSource(),
      f = this.ctx.createBiquadFilter(),
      g = this.ctx.createGain();
    src.buffer = this.noiseBuf;
    f.type = "lowpass";
    f.frequency.value = 174;
    f.Q.value = 5;
    g.gain.setValueAtTime(0.38 * power, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
    src.connect(f).connect(g).connect(this.dryBus);
    g.connect(this.reverb);
    src.start(t, 0, 0.2);
  }
  triggerRustle(intensity = 0.5) {
    const t = this.ctx.currentTime;
    if (t < this.rustleCooldown || this.ctx.state !== "running") return;
    this.rustleCooldown = t + 0.18 + Math.random() * 0.16;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.value = 2600 + Math.random() * 1400;
    filt.Q.value = 1.4;
    const amp = this.ctx.createGain();
    const vol = Math.min(0.14, 0.03 + intensity * 0.08);
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(vol, t + 0.025);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    src.connect(filt).connect(amp).connect(this.dryBus);
    src.start(t, Math.random() * 4, 0.25);
  }

  triggerSplash(intensity = 0.6) {
    const t = this.ctx.currentTime;
    if (t < this.splashCooldown || this.ctx.state !== "running") return;
    this.splashCooldown = t + 0.22;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.setValueAtTime(980, t);
    filt.frequency.exponentialRampToValueAtTime(360, t + 0.3);
    filt.Q.value = 0.85;
    const amp = this.ctx.createGain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(
      Math.min(0.22, intensity * 0.18),
      t + 0.02,
    );
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    src.connect(filt).connect(amp).connect(this.dryBus);
    amp.connect(this.reverb);
    src.start(t, Math.random() * 3, 0.35);
  }

  update(
    wet: number,
    pan: number,
    speed: number,
    y: number,
    season: number,
    windStrength: number,
    driving: boolean,
    engineRpm: number,
    mudFactor: number,
    waterDepth: number,
    breezeSide: number,
    phaseGust: number,
  ) {
    const t = this.ctx.currentTime;
    const gust = 0.38 + 0.72 * phaseGust;
    this.gustPower = windStrength * gust;
    this.breezePan.pan.setTargetAtTime(breezeSide * gust * 0.56, t, 0.26);

    this.water.gain.setTargetAtTime(0.025 + wet * 0.26, t, 0.24);
    this.waterLow.gain.setTargetAtTime(0.02 + wet * 0.22, t, 0.3);
    this.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, pan)), t, 0.2);

    const wGain =
      0.16 +
      0.28 * windStrength * gust +
      Math.min(0.24, speed * 0.025) +
      Math.min(0.18, y * 0.01);
    this.windLow.gain.setTargetAtTime(wGain * 0.82, t, 0.28);
    this.windHigh.gain.setTargetAtTime(wGain * 0.34, t, 0.22);
    this.windLowFilter.frequency.setTargetAtTime(
      160 + 135 * windStrength * gust,
      t,
      0.25,
    );
    this.windHighFilter.frequency.setTargetAtTime(1450 + 950 * gust, t, 0.22);

    const cricketPulse = 0.75 + 0.3 * Math.sin(t * 11.5);
    const seasonInsects = season === 3 ? 0.008 : season === 2 ? 0.045 : 0.092;
    this.insects.gain.setTargetAtTime(
      (seasonInsects * cricketPulse) / (1 + y * 0.22),
      t,
      0.16,
    );

    // Off-road 4x4 audio
    if (driving) {
      const rpm = Math.max(0, Math.min(1, engineRpm));
      const baseFreq = 38 + rpm * 108;
      this.engineOsc1.frequency.setTargetAtTime(baseFreq, t, 0.06);
      this.engineOsc2.frequency.setTargetAtTime(baseFreq * 1.99, t, 0.06);
      this.engineSub.frequency.setTargetAtTime(baseFreq * 0.5, t, 0.06);
      this.engineFilter.frequency.setTargetAtTime(180 + rpm * 680, t, 0.08);
      this.engineMaster.gain.setTargetAtTime(0.16 + rpm * 0.14, t, 0.08);

      const moveAmt = Math.min(1, speed / 9);
      this.mudNoiseGain.gain.setTargetAtTime(
        moveAmt * mudFactor * 0.24,
        t,
        0.1,
      );
      this.mudFilter.frequency.setTargetAtTime(280 + moveAmt * 380, t, 0.1);
      this.fordNoiseGain.gain.setTargetAtTime(
        waterDepth > 0.03 ? moveAmt * Math.min(1, waterDepth * 2.5) * 0.34 : 0,
        t,
        0.08,
      );
    } else {
      this.engineMaster.gain.setTargetAtTime(0, t, 0.15);
      this.mudNoiseGain.gain.setTargetAtTime(0, t, 0.15);
      this.fordNoiseGain.gain.setTargetAtTime(0, t, 0.15);
    }
  }

  dispose() {
    clearTimeout(this.timer);
    clearTimeout(this.frogTimer);
    clearTimeout(this.creakTimer);
    this.ctx.close();
  }
}
