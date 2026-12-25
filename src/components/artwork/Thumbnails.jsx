import React from 'react';

export function Chat() {
  return (
    <>
      <path fill="var(--leaf)" d="M19 20Q19 13 26 13H73Q80 13 80 20V42Q80 49 73 49H43L27 60V49H26Q19 49 19 42Z"/>
      <path stroke="var(--paper)" strokeWidth="4" strokeLinecap="round" d="M30 25H66M30 34H48" />
      <path fill="var(--clay)" d="M51 40Q51 34 58 34H98Q105 34 105 41V61Q105 68 98 68H96V79L82 68H58Q51 68 51 61Z" />
      {[66,78,90].map(x=><circle key={x} cx={x} cy="51" r="3.2" fill="var(--paper)"/>)}
    </>
  );
}

export function Todo() {
  return (
    <g transform="rotate(-8 60 45)">
      <rect x="33" y="10" width="55" height="70" rx="5" fill="var(--wood)"/>
      <rect x="38" y="16" width="45" height="59" rx="2" fill="var(--paper)"/>
      <rect x="50" y="7" width="21" height="12" rx="3" fill="var(--clay)"/>
      {[28,42,56].map(y=><g key={y} transform={'translate(44 '+y+')'}>
        <rect width="8" height="8" rx="1" fill="var(--haze)"/>
        <path d="M15 4H30" stroke="var(--wood)" strokeWidth="3" strokeLinecap="round"/>
        {y<56 && <path d="M0 2L3 6L9-1" stroke="var(--leaf)" strokeWidth="3" fill="none"/>}
      </g>)}
      <path d="M73 66L100 28L106 33L79 71Z" fill="var(--clay)"/>
      <path d="M73 66L79 71L71 76Z" fill="var(--ink)"/>
    </g>
  );
}

export function Currency() {
  return (
    <>
      <path d="M31 22Q60-2 91 23L80 24M91 23L90 13M89 68Q60 91 29 67L40 66M29 67L30 77"
        fill="none" stroke="var(--secondary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"/>
      <circle cx="39" cy="43" r="19" fill="var(--sun)" stroke="var(--wood)" strokeWidth="2"/>
      <path d="M31 33H47M31 39H47M34 33C48 33 47 45 33 45L44 55" fill="none" stroke="var(--wood)" strokeWidth="3"/>
      <circle cx="81" cy="47" r="19" fill="var(--clay)" stroke="var(--brick)" strokeWidth="2"/>
      <path d="M88 40C83 34 69 40 78 45C82 47 92 49 87 54C83 58 76 56 74 53M81 34V60" fill="none" stroke="var(--paper)" strokeWidth="3"/>
    </>
  );
}

export function Portfolio() {
  return (
    <>
      <path d="M44 72H76M60 58V73" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round"/>
      <rect x="18" y="15" width="84" height="49" rx="4" fill="var(--ink)"/>
      <rect x="22" y="19" width="76" height="40" rx="2" fill="var(--paper)"/>
      <circle cx="78" cy="38" r="12" fill="var(--clay)"/>
      <path d="M73 38L77 42L84 34M79 34H84V39" fill="none" stroke="var(--paper)" strokeWidth="2.5"/>
      <path d="M29 30H55M29 37H47" stroke="var(--ink)" strokeWidth="4"/>
      <rect x="29" y="44" width="17" height="6" rx="2" fill="var(--clay)"/>
    </>
  );
}
