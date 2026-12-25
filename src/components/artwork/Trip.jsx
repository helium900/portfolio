import React from 'react';
import { Sky, Cloud, Birds, Mountains, Pine } from './Scenery.jsx';

export default function Trip() {
  return (
    <>
      <Sky x={353} y={57} radius={32} />
      <Cloud x={20} y={48} scale={.68} /><Cloud x={323} y={76} scale={.95} />
      <Birds x={131} y={30} />
      <Mountains />
      <path fill="var(--water)" d="M0 158H480V244H0Z" />
      <path fill="var(--glass)" d="M147 158L238 189L333 158ZM0 161L112 194L176 164ZM480 162L369 190L314 166Z" />
      <path fill="none" stroke="var(--paper)" strokeWidth="1.7" opacity=".7"
        d="M83 165H198M223 166H248M255 169H317M167 176H218M275 178H329M299 187H358M93 190H155M231 195H262M145 202H191M265 207H340M179 216H275M291 221H310" />
      <path fill="var(--pine)" d="M0 127L109 151L202 168H0ZM480 118L381 144L302 165H480Z" />
      {[0,18,28,43,58,70,86,98,116,132,149,163,176].map((x,i) =>
        <Pine key={x} x={x} y={136+x*.18} height={[100,65,75,48,37,69,40,54,30,39,22,16,13][i]} />)}
      {[316,328,338,352,370,392,409,430,444,453,476].map((x,i) =>
        <Pine key={x} x={x} y={167-(x-300)*.19} height={[13,18,30,44,38,56,78,52,61,104,65][i]} />)}
      <path d="M177 187Q214 195 253 187Q239 205 196 199Z" fill="var(--clay)" />
      <path d="M177 187Q217 198 253 187" stroke="var(--ink)" fill="none" strokeWidth="2.5"/>
      <path d="M210 190L222 185L230 189M207 189L205 200" stroke="var(--ink)" strokeWidth="4" fill="none"/>
      <path d="M203 205H244M196 209H219" stroke="var(--brick)" opacity=".7" strokeLinecap="round" strokeWidth="2" />
      <path d="M0 177L93 203L177 240H0ZM480 166L393 191L316 240H480Z" fill="var(--leaf)" />
      <path d="M0 191Q99 195 151 240H0ZM480 179Q402 201 365 240H480Z" fill="var(--pine)" />
      <Pine x={40} y={223} height={139} /><Pine x={87} y={230} height={78} />
      <Pine x={451} y={225} height={110} /><Pine x={413} y={226} height={72} />
      <g transform="translate(300 193)">
        <path d="M-56 39L0-12L52 34L29 40Z" fill="var(--clay)"/>
        <path d="M-56 39L0-12L22 40Z" fill="var(--sun)"/>
        <path d="M-42 39L-2 1L10 40Z" fill="var(--brick)"/>
        <path d="M-11 40L-2 1L10 40Z" fill="var(--ink)"/>
        <path d="M-65 39L0-12L59 36" stroke="var(--wood)" fill="none" strokeWidth="1.3"/>
      </g>
      <path d="M134 240Q245 225 293 231Q351 221 420 229L480 240Z" fill="var(--pine)" />
    </>
  );
}
