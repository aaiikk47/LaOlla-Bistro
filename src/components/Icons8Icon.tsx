import React from 'react';

/**
 * Locked to Icons8 `fluent-systems-regular` pack (see icons8.json).
 * Uses retina 2x (48px) Icons8 PNGs with monochrome hex recoloring.
 */
export const ICONS8_MAP = {
  'shopping-bag': 'VksxHreSn4ck',
  phone: 'Iw5aeMT37fzK',
  back: 'UsUmqAyZPsEC',
  forward: 'AgsBKswRnV1i',
  'external-link': 'hUqP035cA2Bd',
  fire: 'ra7fae0rPZwz',
  sparkles: 'YxCw7An8DYqf',
  star: 'tAfqdu2AVpjT',
  search: 'XU3XKgdpT0qG',
  plus: 'SpuYztywr0Vl',
  minus: 'DigGIRktG1KK',
  close: '1NVn5K29mOSz',
  clock: '6Z5IUAh18Fuc',
  marker: 'c0kUjxdWTRsk',
  'credit-card': '2EUON5BlCVPi',
  group: 'TiSjQ8FV1EaP',
  mail: 'eBEo6FOQZ3v4',
  whatsapp: 'Funux8t3F8Ig',
  facebook: 'AtwWR4cOFS34',
  instagram: 'DpOQ6G5p47f0',
  menu: 'quuyJoZCkYni',
} as const;

export type Icons8Name = keyof typeof ICONS8_MAP;

interface Icons8IconProps {
  name: Icons8Name;
  /** Hex color without # (e.g. "FAF4EC", "160C09", "A44B2F") */
  color?: string;
  size?: number;
  className?: string;
  alt?: string;
}

export const Icons8Icon: React.FC<Icons8IconProps> = ({
  name,
  color = 'FAF4EC',
  size = 18,
  className = '',
  alt = '',
}) => {
  const id = ICONS8_MAP[name];
  const cleanHex = color.replace('#', '');
  const src = `https://img.icons8.com/?id=${id}&format=png&size=48&color=${cleanHex}`;

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt === ''}
      width={size}
      height={size}
      loading="eager"
      decoding="async"
      className={`inline-block shrink-0 object-contain select-none pointer-events-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
};
