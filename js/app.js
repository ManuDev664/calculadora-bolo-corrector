const { createApp, reactive, ref, computed, watch } = Vue;
createApp({
  setup() {
    const KEY = 'bolo-ajustes-v1';
    const s = reactive({ unit: 'mgdl', target: '', isf: '', step: 0.5 });
    try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d) Object.assign(s, d); } catch (e) {}
    watch(s, () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} });

    const glucose = ref('');
    const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : null; };
    const fmt = (n, d = 2) => Number(n).toLocaleString('es-ES', { maximumFractionDigits: d });
    const mg = computed(() => s.unit === 'mgdl');
    const unitLabel = computed(() => mg.value ? 'mg/dL' : 'mmol/L');

    const setUnit = u => {
      if (u === s.unit) return;
      const t = num(s.target), f = num(s.isf), d = u === 'mmol' ? 1 : 0;
      const conv = v => v === null ? '' : String(+(u === 'mmol' ? v / 18 : v * 18).toFixed(d));
      s.target = conv(t); s.isf = conv(f); glucose.value = ''; s.unit = u;
    };

    const r = computed(() => {
      const g = num(glucose.value), t = num(s.target), f = num(s.isf);
      const falta = [];
      if (g === null) falta.push('tu glucemia actual');
      if (t === null) falta.push('tu glucemia objetivo');
      if (f === null || f <= 0) falta.push('tu factor de sensibilidad');
      if (falta.length) return { kind: 'empty', msg: 'Para calcular el bolo corrector falta: ' + falta.join(', ').replace(/, ([^,]*)$/, ' y $1') + '.' };
      const [lo, hi, low, keto] = mg.value ? [20, 600, 70, 250] : [1.1, 33.3, 3.9, 13.9];
      if (g < lo || g > hi) return { kind: 'range' };
      if (g < low) return { kind: 'low' };
      if (g <= t) return { kind: 'none', dose: 0, why: 'Estás en tu objetivo o por debajo. No necesitas corregir.' };
      const net = (g - t) / f;
      const dose = Number((Math.round(net / s.step) * s.step).toFixed(2));
      if (dose === 0) return { kind: 'none', dose: 0, why: 'La diferencia es muy pequeña para tu redondeo. No hace falta corregir.' };
      const math = `(${fmt(g)} − ${fmt(t)}) ÷ ${fmt(f)} = ${fmt(net)} UI. Redondeado a ${fmt(dose)} UI.`;
      return { kind: 'dose', dose, math, big: dose > 5, keto: g >= keto };
    });

    return { s, glucose, mg, unitLabel, setUnit, r, fmt };
  }
}).mount('#app');
