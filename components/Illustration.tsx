import { useId } from "react";

type Subject = "face" | "auth" | "catalog" | "testing" | "web" | "talks" | "contact";

// Original station illustrations. Unique paint IDs allow several on one page.
export default function Illustration({ subject }: { subject: Subject }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ink = "#14142e";
  const panel = `url(#${id}panel)`;
  const edge = `url(#${id}edge)`;
  const glaze = `url(#${id}glaze)`;
  const tone = `url(#${id}tone)`;

  return (
    <svg aria-hidden="true" className={`illustration art-${subject}`} viewBox="0 0 420 290" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={id+"panel"} x2=".35" y2="1"><stop stopColor="#474572"/><stop offset="1" stopColor={ink}/></linearGradient>
        <linearGradient id={id+"edge"} x2=".2" y2="1"><stop stopColor="#e8dbff"/><stop offset=".42" stopColor="#a88dfd"/><stop offset="1" stopColor="#5646a1"/></linearGradient>
        <linearGradient id={id+"glaze"} x2=".75" y2="1"><stop stopColor="white"/><stop offset="1" stopColor="#898acb"/></linearGradient>
        <linearGradient id={id+"tone"} x2=".1" y2="1"><stop stopColor="white"/><stop offset=".3" stopColor="currentColor"/><stop offset="1" stopColor="currentColor" stopOpacity=".64"/></linearGradient>
      </defs>
      <g stroke="currentColor">
        <ellipse cx="210" cy="240" rx="119" ry="24" opacity=".25"/>
        <ellipse cx="210" cy="240" rx="145" ry="33" strokeDasharray="3 9" opacity=".4"/>
        <path d="M63 108v16m-8 -8h16m276 67v18m-9 -9h18M302 31v10m-5 -5h10" strokeWidth="3"/>
        <circle cx="98" cy="62" r="4"/><circle cx="314" cy="145" r="3"/>
      </g>
      <g className="object" stroke={ink} strokeWidth="5">
        {subject === "face" && <g transform="rotate(-10 210 140)">
          <rect x="113" y="60" width="207" height="147" rx="22" fill={edge}/>
          <rect x="104" y="50" width="207" height="147" rx="22" fill={panel} stroke="#a8a7ea" strokeWidth="3"/>
          <path d="M128 104V82H148M184 82H204V104M128 146V168H148M184 168H204V146" stroke="currentColor"/>
          <circle cx="166" cy="114" r="17" fill={tone} stroke="none"/>
          <path d="M141 153Q142 132 166 132Q190 132 191 153Z" fill={tone} stroke="none"/>
          <path d="M230 97h54m-54 22h36m-36 22h45" stroke="#c7b8fe" strokeWidth="7"/>
          <path d="M119 125H214" stroke="white" strokeWidth="2"/>
          <circle cx="277" cy="184" r="33" fill={tone}/><path d="M264 185l9 9l17 -20"/>
        </g>}
        {subject === "auth" && <g transform="rotate(10 210 140)">
          <path d="M207 37Q243 65 299 68V124Q299 206 207 233Q120 207 120 126V68Q170 66 207 37Z" fill={edge}/>
          <path d="M201 42Q237 70 286 72V124Q286 194 201 225Q120 195 120 124V72Q165 69 201 42Z" fill={panel} stroke="#bbaaff"/>
          <path d="M177 128V108A26 26 0 1 1 229 108V128" stroke={glaze} strokeWidth="14"/>
          <rect x="156" y="116" width="94" height="68" rx="17" fill={tone}/>
          <circle cx="203" cy="143" r="9" fill={ink}/><path d="M203 148v12" strokeWidth="9"/>
        </g>}
        {subject === "catalog" && <g>
          {[110, 55, 0].map(n => <g key={n} transform={`translate(0 ${n})`}>
            <path d="M107 68H313V96L210 142L107 96Z" fill={panel}/>
            <path d="M107 68L210 24L313 68L210 113Z" fill={n ? edge : glaze}/>
            <path d="M129 91l35 15m15 6l2 1m83 -13l26 -11" stroke="currentColor"/>
          </g>)}
          <path d="M165 69l18 -7l-1 -8m69 15l-18 8l1 8m-41 -4l30 -26" strokeWidth="6"/>
        </g>}
        {subject === "testing" && <g>
          <path d="M230 160l69 65" stroke="#292344" strokeWidth="42"/>
          <path d="M230 160l69 65" stroke={edge} strokeWidth="32"/>
          <circle cx="186" cy="122" r="88" fill={edge}/>
          <circle cx="182" cy="116" r="73" fill={panel}/>
          <path d="M137 98l20 15m-21 17h20m-11 25l16 -11m65 -46l-20 15m21 17h-21m12 25l-16 -11m-36 -67l13 15m19 -15l-13 15" stroke="currentColor" strokeWidth="7"/>
          <rect x="156" y="88" width="52" height="72" rx="25" fill={tone}/>
          <path d="M157 111h50m-25 1v45"/>
          <path d="M124 119Q128 73 169 61" stroke="white" opacity=".5"/>
        </g>}
        {subject === "web" && <g transform="rotate(-8 210 140)">
          <rect x="100" y="67" width="228" height="153" rx="18" fill={edge}/>
          <rect x="90" y="54" width="228" height="153" rx="18" fill={panel} stroke="#c0b2ff"/>
          <path d="M94 88H315" stroke="#807ab3" strokeWidth="3"/>
          <path d="M109 72h1m12 0h1m12 0h1" stroke="currentColor" strokeWidth="7"/>
          <path d="M160 123l-26 21l26 21m83 -42l26 21l-26 21m-27 -55l-30 69" stroke="currentColor" strokeWidth="11"/>
          <path d="M271 157l77 50l-35 4l-15 31Z" fill={glaze}/>
        </g>}
        {subject === "talks" && <>
          <g stroke="currentColor" strokeWidth="7">
            {[0,1,2,3,4,5].map((i) => {
              const h = [12, 38, 19, 52, 34, 17][i];
              return <path key={i} className="wave" style={{animationDelay:i*70+"ms"}} d={`M${24+i*15} ${131-h}v${2*h} M${396-i*15} ${131-h}v${2*h}`}/>;
            })}
          </g>
          <ellipse cx="210" cy="239" rx="63" ry="13" fill={edge}/>
          <path d="M210 239v-33m-74 -80v10a74 69 0 0 0 148 0v-10" stroke={glaze} strokeWidth="15"/>
          <g transform="rotate(12 210 123)">
            <rect x="158" y="26" width="104" height="151" rx="50" fill={edge}/>
            <path d="M161 101H259V128Q259 174 210 174T161 128Z" fill={panel} strokeWidth="3"/>
            <path d="M164 70h25m42 0h25m-94 16h27m42 0h27m-85 -32h16m42 0h16" stroke="#423678" strokeWidth="7"/>
            <circle cx="210" cy="135" r="10" fill={tone}/>
          </g>
        </>}
        {subject === "contact" && <g>
          <path d="M58 208C4 128 170 146 123 217S52 178 173 158" stroke="currentColor" strokeDasharray="6 12" strokeWidth="3"/>
          <path d="M75 112L340 37L254 229L193 165L166 212L155 141Z" fill={glaze}/>
          <path d="M155 141L340 37L193 165L166 212Z" fill={edge}/>
          <path d="M193 165L166 212L221 193Z" fill={panel}/>
          <path d="M112 185l29 -18m-6 41l10 -7" stroke="currentColor" strokeWidth="5"/>
        </g>}
      </g>
    </svg>
  );
}
