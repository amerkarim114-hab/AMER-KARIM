import { useState } from 'react';
import { useLocale } from '../../locales';

type Kind = 'ohms-law' | 'projectile' | 'beam-deflection' | 'gear-ratio';

const labels: Record<Kind, { title: string; fields: { key: string; label: string; unit: string; initial: number }[]; formula: string; compute: (v: Record<string, number>) => string }> = {
  'ohms-law': {
    title: 'Ohm’s law',
    fields: [
      { key: 'v', label: 'Voltage', unit: 'V', initial: 12 },
      { key: 'r', label: 'Resistance', unit: 'Ω', initial: 220 },
    ],
    formula: 'I = V / R',
    compute: ({ v, r }) => {
      if (!r) return '—';
      const i = v / r;
      return `I = ${i.toFixed(4)} A · P = ${(v * i).toFixed(3)} W`;
    },
  },
  projectile: {
    title: 'Projectile range',
    fields: [
      { key: 'v', label: 'Launch speed', unit: 'm/s', initial: 20 },
      { key: 'a', label: 'Angle', unit: '°', initial: 45 },
    ],
    formula: 'R = v² · sin(2θ) / g',
    compute: ({ v, a }) => {
      const rad = (a * Math.PI) / 180;
      const range = (v * v * Math.sin(2 * rad)) / 9.81;
      const height = (v * v * Math.sin(rad) ** 2) / (2 * 9.81);
      return `R = ${range.toFixed(2)} m · h(max) = ${height.toFixed(2)} m`;
    },
  },
  'beam-deflection': {
    title: 'Simply supported beam',
    fields: [
      { key: 'w', label: 'Load', unit: 'kN/m', initial: 10 },
      { key: 'l', label: 'Span', unit: 'm', initial: 4 },
      { key: 'e', label: 'E', unit: 'GPa', initial: 200 },
      { key: 'i', label: 'I', unit: 'cm⁴', initial: 2000 },
    ],
    formula: 'δ = 5wL⁴ / (384EI)',
    compute: ({ w, l, e, i }) => {
      const wN = w * 1000;
      const ePa = e * 1e9;
      const iM4 = i * 1e-8;
      const defl = (5 * wN * l ** 4) / (384 * ePa * iM4);
      return `δ = ${(defl * 1000).toFixed(2)} mm`;
    },
  },
  'gear-ratio': {
    title: 'Gear ratio',
    fields: [
      { key: 'a', label: 'Driving teeth', unit: 'T', initial: 12 },
      { key: 'b', label: 'Driven teeth', unit: 'T', initial: 48 },
      { key: 'rpm', label: 'Input speed', unit: 'rpm', initial: 1500 },
      { key: 't', label: 'Input torque', unit: 'Nm', initial: 10 },
    ],
    formula: 'ratio = driven / driving',
    compute: ({ a, b, rpm, t }) => {
      if (!a) return '—';
      const ratio = b / a;
      return `ratio ${ratio.toFixed(2)} : 1 · out ${(rpm / ratio).toFixed(0)} rpm · ${(t * ratio).toFixed(1)} Nm`;
    },
  },
};

export function Calculator({ kind }: { kind: Kind }) {
  const { t } = useLocale();
  const definition = labels[kind];
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(definition.fields.map((field) => [field.key, field.initial])),
  );

  return (
    <div className="calculator">
      <p className="mono muted">{definition.formula}</p>
      <div className="calculator__fields">
        {definition.fields.map((field) => (
          <label key={field.key} className="field" style={{ marginBottom: 0 }}>
            <span className="field__label">{field.label} ({field.unit})</span>
            <input
              className="field__input"
              type="number"
              value={values[field.key]}
              onChange={(event) => setValues((prev) => ({ ...prev, [field.key]: Number(event.target.value) }))}
            />
          </label>
        ))}
      </div>
      <p className="calculator__result mono" aria-live="polite">
        {definition.compute(values)}
      </p>
      <p className="field__hint">{t('engineering.calculator')}</p>
    </div>
  );
}
