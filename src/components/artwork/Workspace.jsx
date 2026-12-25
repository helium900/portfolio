import React, { useId } from 'react';
import { Mountains, Birds, Cloud, Pine } from './Scenery.jsx';

function Plant() {
  return (
    <>
      <path d="M-4 0Q-10-38-29-43Q-4-47 4-17Q-10-58 12-74Q20-46 9-13Q26-46 38-38Q13-12 9 2Z" fill="var(--leaf)"/>
      <path d="M-4 0Q-51-23-38-36Q-18-35-4 0Q-9-25-21-61Q2-61 4-10Q8-54 32-62Q33-32 12 0Z" fill="var(--pine)"/>
      <path d="M-22-2H24L18 33H-16Z" fill="var(--clay)" />
      <path d="M2 0H24L18 33H-4Z" fill="var(--brick)"/>
      <rect x="-25" y="-5" width="52" height="7" rx="2" fill="var(--sun)" />
    </>
  );
}

function Editor() {
  return (
    <>
      <path d="M200 265H246L253 298H193Z" fill="var(--wood)"/>
      <rect x="179" y="295" width="88" height="7" rx="3" fill="var(--ink)" />
      <rect x="104" y="135" width="238" height="143" rx="9" fill="var(--ink)" />
      <rect x="111" y="142" width="224" height="121" rx="4" fill="var(--pine)" />
      <rect x="111" y="142" width="224" height="16" rx="3" fill="var(--leaf)" />
      <circle cx="120" cy="150" r="2.4" fill="var(--clay)" />
      <circle cx="129" cy="150" r="2.4" fill="var(--lit)" />
      <circle cx="138" cy="150" r="2.4" fill="var(--paper)" />
      <circle cx="223" cy="270" r="2" fill="var(--stone)" />
      <g strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M127 176H158M137 199H151M147 222H171M137 245H148" stroke="var(--clay)"/>
        <path d="M137 187H164M169 176H181M156 245H178M147 211H187M147 234H162" stroke="var(--sage)"/>
        <path d="M174 187H199M161 199H182M181 222H201M171 234H184" stroke="var(--lit)"/>
      </g>
      <rect x="216" y="172" width="107" height="77" rx="4" fill="var(--paper)"/>
      <rect x="224" y="180" width="91" height="37" rx="2" fill="var(--haze)"/>
      <circle cx="284" cy="193" r="8" fill="var(--sun)" />
      <path d="M224 217L255 187L279 211L293 199L315 217Z" fill="var(--leaf)"/>
      <path d="M224 217L245 200L262 217Z" fill="var(--sage)" />
      <path d="M226 225H272M226 233H262" stroke="var(--wood)" strokeWidth="3" strokeLinecap="round"/>
      <rect x="282" y="224" width="32" height="11" rx="3" fill="var(--clay)"/>
    </>
  );
}

export default function Workspace() {
  const windowId = useId();
  return (
    <svg className="artwork" viewBox="0 0 460 380" aria-hidden="true">
      <defs>
        <clipPath id={windowId}>
          <path d="M134 255V116A114 97 0 0 1 362 116V255Z"/>
        </clipPath>
      </defs>
      <rect width="460" height="380" fill="var(--haze)" />
      <path d="M0 0H107L0 187ZM362 0H460V265H362Z" fill="var(--stone)" opacity=".5"/>
      <g clipPath={'url(#'+windowId+')'}>
        <rect x="131" width="234" height="264" fill="var(--sky)" />
        <circle cx="294" cy="67" r="30" fill="var(--sun)" />
        <Cloud x={157} y={88} scale={.65} /><Cloud x={301} y={84} scale={.7} />
        <Birds x={190} y={57}/>
        <g transform="translate(39 66) scale(.73)"><Mountains /></g>
        <Pine x={335} y={193} height={73} /><Pine x={158} y={212} height={123} />
        <path d="M248 0V180M136 112H362" stroke="var(--wood)" strokeWidth="5" />
      </g>
      <path d="M132 254V117A116 99 0 0 1 364 117V254" stroke="var(--wood)" strokeWidth="8" fill="none"/>
      <path d="M0 208L138 80V269H0ZM356 159L460 73V289H356Z" fill="var(--wood)" opacity=".1"/>
      <path d="M0 88H100V98H0Z" fill="var(--wood)"/>
      {['clay','paper','leaf','pine','brick'].map((c,i)=>(
        <g key={c} transform={'translate('+(13+i*13)+' 88) rotate('+(i===4?12:0)+')'}>
          <rect y={-[53,62,50,58,54][i]} width="12" height={[53,62,50,58,54][i]} rx="1" fill={'var(--'+c+')'}/>
          <path d="M2-39H10M2-6H10" stroke="var(--stone)" strokeWidth="2" />
        </g>
      ))}
      <path d="M0 285H460V380H0Z" fill="var(--stone)" />
      <path d="M0 367H460V380H0Z" fill="var(--wood)" />
      <path d="M0 352L118 285H307L192 367H0Z" fill="var(--paper)" opacity=".28"/>
      <ellipse cx="221" cy="303" rx="78" ry="6" fill="var(--wood)" opacity=".4" />
      <Editor />
      <g transform="translate(400 264)"><Plant/></g>
      <path d="M364 302H429M352 313H443" stroke="var(--brick)" strokeWidth="10" strokeLinecap="round"/>
      <path d="M364 301H427M352 312H440" stroke="var(--paper)" strokeWidth="5"/>
      <path d="M40 277L19 199L76 136" stroke="var(--ink)" strokeWidth="7" strokeLinejoin="round" fill="none"/>
      <circle cx="19" cy="199" r="7" fill="var(--clay)" />
      <path d="M23 280Q45 264 69 280Z" fill="var(--ink)" />
      <circle cx="83" cy="155" r="13" fill="var(--lit)" />
      <path d="M55 172Q45 141 68 129L61 116L76 110L83 123Q107 117 116 147Z" fill="var(--clay)" />
      <path d="M56 172L116 147" stroke="var(--brick)" strokeWidth="4"/>
      <path d="M156 314H285L310 342H133Z" fill="var(--ink)"/>
      <path d="M158 314H283L301 337H140Z" fill="var(--paper)"/>
      {[319,325,331].map((y,i)=><path d={'M'+(157-i*4)+' '+y+'H'+(285+i*4)} stroke="var(--wood)" strokeDasharray="8 3" strokeWidth="4" key={y}/>)}
      <ellipse cx="345" cy="334" rx="14" ry="10" fill="var(--ink)"/>
      <path d="M345 325V332" stroke="var(--haze)" strokeWidth="2"/>
      <ellipse cx="84" cy="326" rx="41" ry="5" fill="var(--wood)" opacity=".4"/>
      <path d="M57 285H107L102 322Q90 330 63 324Z" fill="var(--clay)" />
      <path d="M104 293C127 287 127 315 103 313" fill="none" stroke="var(--clay)" strokeWidth="6" />
      <ellipse cx="82" cy="285" rx="25" ry="5" fill="var(--brick)" />
      <path d="M74 273C59 258 86 257 72 239M89 268C79 258 98 255 90 243" stroke="var(--paper)" fill="none" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}
