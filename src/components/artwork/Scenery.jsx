import React from 'react';
import './artwork.css';

export function Sky({ x, y, radius = 32 }) {
  return (
    <>
      <rect width="100%" height="100%" fill="var(--sky)" />
      <g opacity="var(--stars)" fill="var(--paper)">
        {[[27,22],[50,77],[79,40],[112,20],[140,68],[194,31],[240,15],[261,52],
          [309,23],[342,75],[394,33],[429,53],[463,18],[15,99],[377,96]].map(([cx, cy], i) =>
          <circle key={cx} cx={cx} cy={cy} r={i % 3 ? 1 : 1.6} />)}
      </g>
      <circle cx={x} cy={y} r={radius} fill="var(--sun)" />
    </>
  );
}

export function Cloud({ x, y, scale = 1 }) {
  return (
    <path transform={'translate('+x+' '+y+') scale('+scale+')'}
      fill="var(--paper)" opacity=".64"
      d="M0 0q5-6 21-6q8-15 22-6q15-20 35 4q15-1 19 4l21 4Z" />
  );
}

export function Birds({ x, y }) {
  return (
    <path transform={'translate('+x+' '+y+')'} d="M0 6q5-2 10 3q2-6 9-7M23 16q4-1 7 2q1-4 6-5M39 0q3-2 6 1q2-4 6-5"
      fill="none" stroke="var(--secondary)" strokeWidth="1.8" strokeLinecap="round" />
  );
}

export function Pine({ x, y, height, color = 'var(--pine)' }) {
  return (
    <g transform={'translate('+x+' '+y+') scale('+(height/100)+')'} fill={color}>
      <path d="M0-100L-12-68L-6-70L-19-47L-10-50L-22-28L-13-31L-27-8L-3-11V0H3V-11L26-8L14-31L22-28L10-49L18-47L7-70L12-68Z" />
    </g>
  );
}

export function Tree({ x, y, scale = 1, color = 'var(--leaf)' }) {
  return (
    <g transform={'translate('+x+' '+y+') scale('+scale+')'}>
      <path fill={color} d="M-3-20Q-36-15-25-46Q-32-56-16-66Q-9-92 10-76Q21-72 20-57Q37-37 20-25Q12-17-3-20Z" />
      <path stroke="var(--pine)" strokeWidth="3" fill="none" strokeLinecap="round"
        d="M0 0V-59M0-30L13-46M0-40L-11-53" />
    </g>
  );
}

export function Mountains() {
  return (
    <>
      <path fill="var(--haze)" d="M0 80L60 105L100 79L118 86L168 49L256 120L317 92L363 108L447 52L480 78V184H0Z" />
      <path fill="var(--mist)" d="M-10 104L92 54L141 91L182 77L248 113L285 89L313 110L399 64L494 126V185H-10Z" />
      <path fill="var(--leaf)" d="M41 164L163 94L233 23L265 64L277 62L345 132L410 165Z" />
      <path fill="var(--sage)" d="M233 23L218 81L196 96L185 119L74 165L163 94Z" />
      <path fill="var(--paper)" d="M155 99L233 23L265 64L277 62L321 107L277 80L280 93L243 65L252 87L232 71L211 101L217 71L197 95L196 83Z" />
      <path fill="var(--mist)" d="M233 23L265 64L277 62L310 96L274 72L269 78L249 53L251 62L231 48L221 68Z" />
      <path fill="var(--paper)" d="M66 67L92 54L124 79L93 66L85 73L88 65ZM368 81L399 64L429 84L403 76L398 80L393 72Z" />
      <path fill="var(--sage)" d="M0 93Q78 95 136 135T277 145Q333 142 382 113T480 86V175H0Z" />
      <path fill="var(--leaf)" d="M0 96Q69 105 132 144L214 169H0ZM480 94L371 134L293 159L270 166H480Z" />
    </>
  );
}
