import React from 'react';
import { Sky, Birds, Cloud, Tree } from './Scenery.jsx';

function Skyline() {
  return (
    <>
      <path fill="var(--haze)" d="M0 70H27V102H43V89H74V128H118V91H166V115H274V72H298V91H325V112H384V75H440V90H458V55H480V220H0Z" />
      <path fill="var(--mist)" d="M0 125H38V98H67V116H90V155H392V108H417V136H440V112H480V225H0Z" />
    </>
  );
}

function Windows({ x, y, cols, rows, gap = 23 }) {
  return Array.from({ length: cols * rows }, (_, i) => (
    <g key={i} transform={'translate('+(x+(i%cols)*gap)+' '+(y+Math.floor(i/cols)*26)+')'}>
      <rect width="14" height="16" fill={i%5===1 ? 'var(--lit)' : 'var(--glass)'} />
      <path fill="var(--ink)" opacity=".32" d="M0 16V0H14V3H3V16Z" />
      <path stroke="var(--stone)" d="M7 0V16M0 6H14" />
    </g>
  ));
}

function Ambulance() {
  return (
    <g transform="translate(86 166)">
      <rect x="69" y="-5" rx="2" width="19" height="7" fill="var(--clay)" />
      <path fill="var(--paper)" stroke="var(--stone)" d="M0 48V4Q0 0 5 0H81V10H102L120 31L132 34V48Z" />
      <path fill="var(--glass)" d="M86 15H101L113 30H86Z" />
      <path d="M86 16H100L104 21H86Z" fill="var(--pine)" />
      <path fill="var(--clay)" d="M0 33H117V38H0ZM29 7H37V14H44V22H37V29H29V22H22V14H29Z" />
      <rect x="61" y="10" width="12" height="17" rx="2" fill="var(--glass)" />
      <path d="M-1 46H135" stroke="var(--ink)" strokeWidth="4" />
      {[23,106].map(x=><g key={x}><circle cx={x} cy="48" r="10" fill="var(--ink)" /><circle cx={x} cy="48" r="4" fill="var(--stone)" /></g>)}
    </g>
  );
}

export function Hospital() {
  return (
    <>
      <Sky x={98} y={68} radius={38} />
      <Cloud x={10} y={55} scale={.9} /><Cloud x={323} y={76} scale={.71} />
      <Birds x={311} y={37} />
      <Skyline />
      <rect y="199" width="480" height="41" fill="var(--stone)" />
      <path fill="var(--leaf)" d="M0 203V156Q50 110 85 160H379Q420 128 480 150V203Z" />
      <path fill="var(--stone)" d="M87 200V91H163V45H284L310 56V92H383L405 102V200Z" />
      <path fill="var(--paper)" d="M71 200V94H164V45H284V200ZM309 92H383V200H309Z" />
      <path fill="var(--wood)" d="M66 89H163V96H66ZM308 88H387V96H308ZM160 41H289V48H160Z" />
      <path fill="var(--brick)" d="M283 48L310 56V200H283Z" />
      <path fill="var(--clay)" d="M161 48H177V200H161ZM269 48H283V200H269Z" />
      <Windows x={85} y={105} cols={3} rows={3} />
      <Windows x={321} y={104} cols={3} rows={4} gap={19} />
      <Windows x={186} y={100} cols={4} rows={2} gap={20} />
      <circle cx="223" cy="72" r="20" fill="var(--clay)" />
      <path fill="var(--paper)" d="M218 59H228V67H236V77H228V85H218V77H210V67H218Z" />
      <path fill="var(--glass)" d="M184 158H262V200H184Z" />
      <path fill="var(--pine)" d="M207 164H240V200H207ZM183 159H263V170H183Z" />
      <path stroke="var(--paper)" strokeWidth="2.5" d="M223 170V200M204 170V200M242 170V200" />
      <path fill="var(--brick)" d="M164 159H283V166H164Z" />
      <path fill="var(--clay)" d="M164 159L184 149H268L283 159Z" />
      <path fill="var(--paper)" d="M173 200H276V204H173ZM166 206H283V210H166Z" />
      <Tree x={54} y={201} scale={1.28} /><Tree x={404} y={202} scale={1.25} /><Tree x={448} y={205} scale={.85} />
      <path d="M0 211H480V240H0Z" fill="var(--glass)" />
      <path d="M0 229H480" stroke="var(--paper)" strokeWidth="2" strokeDasharray="37 21" />
      <path d="M0 220Q16 204 74 208L88 220ZM341 216Q353 177 391 195Q407 184 435 202Q450 175 480 192V216Z" fill="var(--pine)" />
      <Ambulance />
    </>
  );
}

function Balcony({ x, y }) {
  return (
    <g transform={'translate('+x+' '+y+')'}>
      <rect width="78" height="41" fill="var(--wood)" />
      <path fill="var(--glass)" d="M8 5H31V41H8ZM36 5H59V41H36Z"/>
      <path d="M38 5H59V34Z" fill="var(--lit)"/>
      <path fill="var(--leaf)" d="M65 36Q44 17 63 22Q58 3 67 13Q83 7 73 24Q93 19 69 36Z"/>
      <path fill="var(--clay)" d="M59 29H76L73 42H62Z" />
      <path d="M-5 25H82M-5 40H82" fill="none" stroke="var(--ink)" strokeWidth="2" />
      {Array.from({length:11},(_,i)=><path key={i} d="M0 25V40" transform={'translate('+(i*8-2)+' 0)'} stroke="var(--ink)" strokeWidth="1.4"/>)}
      <path fill="var(--paper)" d="M-8 40H85V46H-8Z" />
    </g>
  );
}

export function Apartments() {
  return (
    <>
      <Sky x={384} y={58} radius={38} /><Cloud x={345} y={72} /><Cloud x={17} y={57} scale={.76} />
      <Birds x={91} y={35} />
      <Skyline />
      <rect y="199" width="480" height="41" fill="var(--stone)" />
      <rect x="86" y="95" width="87" height="119" fill="var(--clay)" />
      <path d="M74 98L131 55L186 98Z" fill="var(--brick)" />
      <path d="M88 98L130 65L171 98Z" fill="var(--paper)" />
      <Windows x={97} y={110} cols={3} rows={3} />
      <rect x="269" y="66" width="118" height="146" fill="var(--stone)" />
      <path d="M280 65H386V211H280Z" fill="var(--clay)" />
      <path d="M285 68H390V78H285ZM386 67L410 80V211H386Z" fill="var(--brick)" />
      <path d="M287 62H389V68H287Z" fill="var(--paper)" />
      <Balcony x={296} y={86}/><Balcony x={296} y={140}/>
      <path d="M170 44H273L293 55V211H170Z" fill="var(--wood)"/>
      <path d="M182 49V30H220V49" fill="var(--stone)"/>
      <path d="M162 46H272V211H162Z" fill="var(--paper)"/>
      <path d="M157 43H276V50H157Z" fill="var(--brick)"/>
      <path d="M162 50H272V56L162 65Z" fill="var(--stone)"/>
      <Balcony x={179} y={64}/><Balcony x={179} y={119}/>
      <path d="M197 211V194A21 21 0 0 1 239 194V211Z" fill="var(--pine)"/>
      <path d="M218 178V211" stroke="var(--glass)" strokeWidth="2" />
      <circle cx="213" cy="198" r="2" fill="var(--lit)"/>
      <Tree x={70} y={207} scale={1.46} /><Tree x={125} y={211} scale={.84} color="var(--sage)" />
      <Tree x={384} y={208} scale={1.22} /><Tree x={431} y={205} scale={1.55} color="var(--sage)" />
      <path fill="var(--leaf)" d="M0 207V168Q29 147 45 182Q82 170 86 202L103 210H0ZM329 211Q334 180 365 194Q392 171 414 189Q436 154 480 177V211Z"/>
      <path fill="var(--pine)" d="M0 218V192Q21 170 42 196Q66 170 90 202Q133 188 144 218ZM341 221Q350 193 381 202Q410 186 437 200Q444 188 480 181V221Z"/>
      <path fill="var(--paper)" d="M201 211H241L281 240H169Z" />
      <path d="M35 237Q72 202 96 226Q125 207 169 240H0ZM304 240Q353 215 384 228Q426 200 480 226V240Z" fill="var(--leaf)"/>
    </>
  );
}
