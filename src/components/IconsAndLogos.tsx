import { useId } from 'react';

export function ZeBeyondLogo({
  dark = true,
  className = '',
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center select-none font-bold tracking-[-0.03em] text-[19px] leading-none ${dark ? 'text-white' : 'text-[#0D1512]'} ${className}`}>
      <span>ZeBey</span>
      <span className="relative inline-flex items-center justify-center">
        <span>o</span>
        <span
          className="absolute w-[3.5px] h-[3.5px] rounded-full bg-[#35E6A0]"
          style={{ top: '52%', left: '50%', transform: 'translate(-50%, -45%)' }}
        />
      </span>
      <span>nd</span>
    </span>
  );
}

/* Faithful typographic partner wordmarks matching Video 1 & Mobile Image 4 */
export function PartnerLogo({
  partner,
  active,
}: {
  partner: 'JLR' | 'STELLANTIS' | 'A2MAC1' | 'OVAKO' | 'HOGANAS';
  active: boolean;
}) {
  const fill = active ? '#111815' : '#9AA6A0';
  switch (partner) {
    case 'JLR':
      return (
        <svg viewBox="0 0 80 34" className="h-6 w-auto" fill="none">
          <path
            d="M23 7v14c0 4.5-2.8 7-7 7h-2.5v-2.8h2.2c2.8 0 4.3-1.4 4.3-4.3V7h3zm8.2 0v21h12.5v-2.8H34.2V7h-3zm17.3 0v21h3v-8.8h6.4l5.2 8.8h3.5l-5.6-9.3c2.8-.8 4.6-3 4.6-5.9 0-3.7-2.8-5.8-7.2-5.8h-9.9zm3 2.8h6.7c2.8 0 4.4 1.1 4.4 3.2s-1.6 3.3-4.4 3.3h-6.7V9.8z"
            fill={fill}
          />
        </svg>
      );
    case 'STELLANTIS':
      return (
        <svg viewBox="0 0 156 26" className="h-[15px] w-auto" fill="none">
          <text
            x="78"
            y="18"
            textAnchor="middle"
            fill={fill}
            fontSize="11.5"
            fontWeight="500"
            letterSpacing="3.8"
            fontFamily="Inter, sans-serif"
          >
            STELLANTIS
          </text>
          {/* subtle orbital dots over the A */}
          <circle cx="80" cy="6" r="1.2" fill={active ? '#22A877' : '#586760'} />
          <circle cx="75.5" cy="7.5" r="0.9" fill={active ? '#22A877' : '#586760'} />
          <circle cx="84.5" cy="7.5" r="0.9" fill={active ? '#22A877' : '#586760'} />
        </svg>
      );
    case 'A2MAC1':
      return (
        <svg viewBox="0 0 104 34" className="h-6 w-auto" fill="none">
          <text
            x="52"
            y="14"
            textAnchor="middle"
            fill={fill}
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="3.2"
            fontFamily="Inter, sans-serif"
          >
            A2MAC1
          </text>
          <g fill={fill} opacity="0.88">
            <rect x="19" y="19" width="7" height="7" rx="1" />
            <rect x="30" y="19" width="7" height="7" rx="1" />
            <rect x="41" y="19" width="7" height="7" rx="1" />
            <rect x="52" y="19" width="7" height="7" rx="1" />
            <rect x="63" y="19" width="7" height="7" rx="1" />
            <rect x="74" y="19" width="7" height="7" rx="1" />
          </g>
        </svg>
      );
    case 'OVAKO':
      return (
        <svg viewBox="0 0 110 26" className="h-[18px] w-auto" fill="none">
          <text
            x="55"
            y="18"
            textAnchor="middle"
            fill={fill}
            fontSize="15"
            fontWeight="800"
            letterSpacing="1.6"
            fontFamily="Inter, sans-serif"
          >
            OVAKO
          </text>
        </svg>
      );
    case 'HOGANAS':
      return (
        <svg viewBox="0 0 120 28" className="h-[19px] w-auto" fill="none">
          <text
            x="48"
            y="19"
            textAnchor="middle"
            fill={fill}
            fontSize="14.5"
            fontWeight="700"
            letterSpacing="-0.2"
            fontFamily="Inter, sans-serif"
          >
            Höganäs
          </text>
          <rect x="86" y="7" width="13" height="13" rx="2" fill={fill} />
          <path d="M89.5 16.5V10.5h2v2.2h2V10.5h2v6h-2v-2.2h-2v2.2h-2z" fill={active ? '#EDF1EF' : '#121815'} />
        </svg>
      );
  }
}

/* Custom crisp animated isometric 3D-shaded vehicles for extra sectors & S-curve */
export function IsometricVehicleSvg({
  type,
  className = 'w-28 h-20',
}: {
  type:
    | '2-wheeler'
    | 'cv'
    | 'marine'
    | 'municipal'
    | 'material-handling'
    | 'agv'
    | 'heatpumps'
    | 'stationary'
    | 'off-highway'
    | 'robotics'
    | 'aerospace'
    | 'automotive';
  className?: string;
}) {
  switch (type) {
    case '2-wheeler':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="81" rx="34" ry="9" fill="#09101A" opacity="0.26" />
          {/* trailing speed lines */}
          <path
            d="M22 62 L38 56"
            stroke="#35E6A0"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="zb-speed-streak"
          />
          <path
            d="M16 71 L35 64"
            stroke="#4D7CFE"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="zb-speed-streak-delay"
          />
          {/* agile gliding scooter body */}
          <g className="zb-scooter-glide">
            {/* rear cargo box */}
            <polygon points="36,36 56,28 70,35 50,43" fill="#FFFFFF" />
            <polygon points="36,36 50,43 50,59 36,52" fill="#D4DCE8" />
            <polygon points="50,43 70,35 70,51 50,59" fill="#B5C3DA" />
            {/* seat & body */}
            <path d="M54 55 L76 46 L94 54 L86 68 L58 67 Z" fill="#293556" />
            <path d="M74 44 L88 38 L100 56 L88 64 Z" fill="#F1F5FA" />
            {/* handlebars & windshield */}
            <path d="M84 30 L96 25 L99 38 L87 42 Z" fill="#1F2B47" />
            <path d="M81 36 L99 30" stroke="#9AA9C2" strokeWidth="3" strokeLinecap="round" />
            {/* accent + headlight */}
            <path d="M76 58 L90 53" stroke="#4D7CFE" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="98" cy="49" r="2.2" fill="#35E6A0" className="zb-energy-pulse" />
          </g>
          {/* spinning wheels */}
          <g>
            <ellipse cx="52" cy="70" rx="8" ry="10" fill="#1A2238" />
            <g className="zb-wheel-spin">
              <circle cx="52" cy="70" r="4.5" fill="#9AA9C2" />
              <path d="M52 65.8 V74.2 M47.8 70 H56.2" stroke="#1A2238" strokeWidth="1.4" />
            </g>
            <ellipse cx="94" cy="72" rx="8" ry="10" fill="#1A2238" />
            <g className="zb-wheel-spin">
              <circle cx="94" cy="72" r="4.5" fill="#9AA9C2" />
              <path d="M94 67.8 V76.2 M89.8 72 H98.2" stroke="#1A2238" strokeWidth="1.4" />
            </g>
          </g>
        </svg>
      );
    case 'cv':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="72" cy="79" rx="46" ry="10" fill="#09101A" opacity="0.26" />
          {/* highway slipstream streaks */}
          <path
            d="M10 56 L26 50"
            stroke="#35E6A0"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="zb-speed-streak"
          />
          <path
            d="M14 66 L29 61"
            stroke="#3B6BF0"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="zb-speed-streak-delay"
          />
          {/* cruising semi-truck body */}
          <g className="zb-road-bob">
            {/* cargo trailer */}
            <polygon points="26,38 78,20 102,30 50,48" fill="#FFFFFF" />
            <polygon points="26,38 50,48 50,67 26,56" fill="#D5DEE9" />
            <polygon points="50,48 102,30 102,52 50,67" fill="#E8EEF6" />
            {/* blue electric stripe */}
            <polygon points="50,61 102,45 102,49 50,65" fill="#3B6BF0" />
            {/* tractor cab */}
            <polygon points="88,42 106,36 118,43 102,50" fill="#F7F9FC" />
            <polygon points="102,50 118,43 118,62 102,69" fill="#DCE4F0" />
            <polygon points="88,42 102,50 102,69 88,61" fill="#23304D" />
            {/* windshield */}
            <polygon points="104,50 116,45 116,54 104,59" fill="#1C2742" />
            {/* headlight glow */}
            <circle cx="116" cy="59" r="2" fill="#35E6A0" className="zb-energy-pulse" />
          </g>
          {/* spinning heavy-duty wheels */}
          {[
            { cx: 42, cy: 64, r: 6 },
            { cx: 56, cy: 68, r: 6 },
            { cx: 94, cy: 68, r: 6.5 },
            { cx: 110, cy: 64, r: 6 },
          ].map((w) => (
            <g key={`${w.cx}-${w.cy}`}>
              <circle cx={w.cx} cy={w.cy} r={w.r} fill="#182034" />
              <g className="zb-wheel-spin">
                <circle cx={w.cx} cy={w.cy} r={w.r * 0.48} fill="#8C9DB8" />
                <path
                  d={`M${w.cx} ${w.cy - w.r * 0.48} V${w.cy + w.r * 0.48} M${w.cx - w.r * 0.48} ${w.cy} H${w.cx + w.r * 0.48}`}
                  stroke="#182034"
                  strokeWidth="1.2"
                />
              </g>
            </g>
          ))}
        </svg>
      );
    case 'marine':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="76" rx="44" ry="9" fill="#09101A" opacity="0.22" />
          {/* animated water wake ripples trailing behind hull */}
          <path
            d="M16 69 Q30 74 48 72"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="zb-wake-ripple"
          />
          <path
            d="M22 76 Q42 81 66 78"
            stroke="#35E6A0"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="zb-wake-ripple-delay"
          />
          {/* buoyant gently pitching hull */}
          <g className="zb-boat-float">
            <path d="M24 58 L88 46 L118 58 L96 72 L34 68 Z" fill="#E9EFF7" />
            <path d="M34 68 L96 72 L114 60 L94 67 L32 63 Z" fill="#273659" />
            <path d="M36 64 L94 68 L112 58" stroke="#3B82F6" strokeWidth="2.2" />
            {/* cabin */}
            <polygon points="48,48 80,41 96,49 64,56" fill="#FFFFFF" />
            <polygon points="64,56 96,49 92,58 60,62" fill="#1E2B48" />
            <polygon points="48,48 64,56 60,62 44,55" fill="#CED8E6" />
            {/* flybridge */}
            <polygon points="56,42 74,38 82,42 64,46" fill="#F4F7FB" />
            {/* bow nav light */}
            <circle cx="114" cy="57" r="2" fill="#35E6A0" className="zb-energy-pulse" />
          </g>
        </svg>
      );
    case 'municipal':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="79" rx="40" ry="9" fill="#09101A" opacity="0.26" />
          {/* clean-air sweep trail */}
          <path
            d="M18 68 L33 63"
            stroke="#35E6A0"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="zb-speed-streak"
          />
          {/* cruising municipal sweeper body */}
          <g className="zb-road-bob">
            {/* rear sweeper hopper */}
            <polygon points="32,36 66,24 88,34 54,46" fill="#FFFFFF" />
            <polygon points="32,36 54,46 54,67 32,57" fill="#CED8E8" />
            <polygon points="54,46 88,34 88,56 54,67" fill="#2E4270" />
            {/* cab */}
            <polygon points="74,40 94,34 108,43 88,50" fill="#F6F9FC" />
            <polygon points="88,50 108,43 108,65 88,72" fill="#DCE4F0" />
            <polygon points="90,51 105,46 105,56 90,61" fill="#1B2640" />
            {/* roof amber/emerald beacon */}
            <circle cx="91" cy="37" r="2.3" fill="#35E6A0" className="zb-energy-pulse" />
          </g>
          {/* rapidly spinning front rotary sweeper brush */}
          <g className="zb-brush-sweep">
            <ellipse cx="106" cy="70" rx="9.5" ry="5" fill="#3B6BF0" />
            <ellipse cx="106" cy="70" rx="5.5" ry="2.6" stroke="#35E6A0" strokeWidth="1.2" strokeDasharray="3 2" />
          </g>
          {/* spinning wheels */}
          {[
            { cx: 48, cy: 65 },
            { cx: 84, cy: 70 },
          ].map((w) => (
            <g key={w.cx}>
              <circle cx={w.cx} cy={w.cy} r="7" fill="#182034" />
              <g className="zb-wheel-spin">
                <circle cx={w.cx} cy={w.cy} r="3.4" fill="#92A2BD" />
                <path
                  d={`M${w.cx} ${w.cy - 3.4} V${w.cy + 3.4} M${w.cx - 3.4} ${w.cy} H${w.cx + 3.4}`}
                  stroke="#182034"
                  strokeWidth="1.2"
                />
              </g>
            </g>
          ))}
        </svg>
      );
    case 'material-handling':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="79" rx="34" ry="8.5" fill="#09101A" opacity="0.26" />
          {/* heavy base */}
          <polygon points="44,64 70,54 96,64 70,74" fill="#29385B" />
          <polygon points="44,64 70,74 70,80 44,70" fill="#1B253E" />
          <polygon points="70,74 96,64 96,70 70,80" fill="#3C4E78" />
          {/* turret */}
          <ellipse cx="70" cy="60" rx="14" ry="8" fill="#E6EDF6" />
          {/* articulated animated robotic crane arm */}
          <g className="zb-crane-arm">
            <path d="M68 58 L54 32 L84 24 L94 42" stroke="#F4F7FB" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M68 58 L54 32 L84 24 L94 42" stroke="#314470" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="54" cy="32" r="5" fill="#3B6BF0" />
            <circle cx="54" cy="32" r="2" fill="#35E6A0" className="zb-energy-pulse" />
            <circle cx="84" cy="24" r="4.5" fill="#3B6BF0" />
            <circle cx="84" cy="24" r="1.8" fill="#35E6A0" className="zb-energy-pulse" />
            {/* gripper */}
            <path d="M90 44 L98 44 M90 44 L88 53 M98 44 L100 53" stroke="#9AA9C2" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'heatpumps':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="78" rx="30" ry="8" fill="#09101A" opacity="0.2" />
          <polygon points="44,34 74,24 98,34 68,44" fill="#FFFFFF" />
          <polygon points="44,34 68,44 68,74 44,64" fill="#E2E9F2" />
          <polygon points="68,44 98,34 98,64 68,74" fill="#C7D3E3" />
          {/* fan housing & spinning condenser blades */}
          <ellipse cx="56" cy="54" rx="8.5" ry="11" fill="#1E2C4A" />
          <g className="zb-fan-spin">
            <path d="M56 45 V63 M49 54 H63 M51 48 L61 60 M61 48 L51 60" stroke="#4D7CFE" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="56" cy="54" r="2.6" fill="#35E6A0" />
          </g>
          {/* thermal airflow waves */}
          <path
            d="M39 50 Q34 54 38 59"
            stroke="#35E6A0"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="zb-airflow-wave"
          />
          <path
            d="M34 52 Q29 57 33 62"
            stroke="#3B82F6"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="zb-airflow-wave-delay"
          />
          {/* control module */}
          <rect x="75" y="47" width="14" height="8" rx="1.5" transform="skewY(-18)" fill="#243559" />
          <circle cx="84" cy="49" r="1.6" fill="#35E6A0" className="zb-energy-pulse" />
        </svg>
      );
    case 'stationary':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="80" rx="28" ry="8" fill="#09101A" opacity="0.2" />
          <polygon points="50,50 72,42 92,50 70,58" fill="#FFFFFF" />
          <polygon points="50,50 70,58 70,76 50,68" fill="#DCE5F0" />
          <polygon points="70,58 92,50 92,68 70,76" fill="#28385C" />
          {/* glowing charge indicator strips */}
          <path d="M74 63 L88 57.5" stroke="#35E6A0" strokeWidth="2.2" strokeLinecap="round" className="zb-energy-pulse" />
          <path d="M74 68 L85 63.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" className="zb-energy-pulse" />
          <line x1="70" y1="50" x2="70" y2="20" stroke="#28385C" strokeWidth="3" />
          {/* spinning wind/solar sensor */}
          <g className="zb-fan-spin">
            <polygon points="56,22 70,17 84,22 70,27" fill="#3B6BF0" />
          </g>
          {/* pulsing telemetry signal waves */}
          <circle cx="70" cy="17" r="4" stroke="#35E6A0" strokeWidth="1.3" className="zb-signal-ring" />
          <circle cx="70" cy="17" r="4" stroke="#35E6A0" strokeWidth="1.1" className="zb-signal-ring-delay" />
          <circle cx="70" cy="17" r="2.8" fill="#2EE59D" />
        </svg>
      );
    case 'off-highway':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="79" rx="34" ry="9" fill="#09101A" opacity="0.22" />
          {/* tracks */}
          <path d="M40 66 L82 54 L94 62 L52 74 Z" fill="#1D2742" />
          <path d="M46 66 L82 56" stroke="#3B6BF0" strokeWidth="1.6" strokeDasharray="4 4" className="zb-energy-pulse" />
          {/* subtly vibrating cab */}
          <g className="zb-cab-rumble">
            <polygon points="48,44 70,36 86,44 64,52" fill="#FFFFFF" />
            <polygon points="48,44 64,52 64,64 48,56" fill="#D4DEEC" />
            <polygon points="64,52 86,44 86,57 64,64" fill="#2B3D66" />
          </g>
          {/* animated digging boom arm & bucket */}
          <g className="zb-excavator-boom">
            <path d="M76 46 L94 22 L106 40 L98 54" stroke="#E8EEF6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="94" cy="22" r="2.8" fill="#3B6BF0" />
            <path d="M95 54 L106 58 L100 66 Z" fill="#3B6BF0" />
          </g>
        </svg>
      );
    case 'robotics':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="77" rx="30" ry="8" fill="#09101A" opacity="0.22" />
          {/* motion trail */}
          <path
            d="M22 64 L36 64"
            stroke="#35E6A0"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="zb-speed-streak"
          />
          <g className="zb-road-bob">
            <rect x="44" y="42" width="52" height="24" rx="12" fill="#F2F6FB" />
            <rect x="52" y="48" width="38" height="10" rx="5" fill="#1D2B4C" />
            {/* scanning visor optics */}
            <g className="zb-visor-scan">
              <circle cx="64" cy="53" r="2.2" fill="#35E6A0" />
              <circle cx="76" cy="53" r="2.2" fill="#35E6A0" />
            </g>
            {/* top lidar dome & scanning pulse */}
            <ellipse cx="70" cy="40" rx="9" ry="4" stroke="#35E6A0" strokeWidth="1.2" className="zb-signal-ring" />
            <ellipse cx="70" cy="40" rx="8" ry="4" fill="#3B6BF0" />
          </g>
          {/* spinning wheels */}
          {[52, 88].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="68" r="6" fill="#182034" />
              <g className="zb-wheel-spin">
                <circle cx={cx} cy="68" r="2.8" fill="#9AA9C2" />
                <path d={`M${cx} 65.2 V70.8 M${cx - 2.8} 68 H${cx + 2.8}`} stroke="#182034" strokeWidth="1.1" />
              </g>
            </g>
          ))}
        </svg>
      );
    case 'agv':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="77" rx="34" ry="8.5" fill="#09101A" opacity="0.22" />
          {/* floor LiDAR safety scan beam */}
          <polygon points="94,65 122,60 116,74" fill="#35E6A0" opacity="0.24" className="zb-energy-pulse" />
          <g className="zb-road-bob">
            <polygon points="38,54 74,42 104,54 68,66" fill="#FFFFFF" />
            <polygon points="38,54 68,66 68,73 38,61" fill="#D3DCE8" />
            <polygon points="68,66 104,54 104,61 68,73" fill="#253456" />
            <polygon points="48,47 72,39 92,47 68,55" fill="#3B6BF0" />
          </g>
          {[52, 88].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="70" r="5" fill="#182034" />
              <g className="zb-wheel-spin">
                <circle cx={cx} cy="70" r="2.2" fill="#9AA9C2" />
                <path d={`M${cx} 67.8 V72.2`} stroke="#182034" strokeWidth="1.1" />
              </g>
            </g>
          ))}
        </svg>
      );
    case 'aerospace':
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          {/* breathing ground shadow synced to drone hover altitude */}
          <ellipse cx="70" cy="80" rx="32" ry="8" fill="#09101A" className="zb-drone-shadow" />
          {/* hovering eVTOL airframe */}
          <g className="zb-drone-hover">
            <path d="M36 42 L104 60 M104 42 L36 60" stroke="#253456" strokeWidth="3.5" strokeLinecap="round" />
            {/* 4 spinning rotor discs */}
            {[
              { cx: 38, cy: 42 },
              { cx: 102, cy: 42 },
              { cx: 38, cy: 60 },
              { cx: 102, cy: 60 },
            ].map((r) => (
              <g key={`${r.cx}-${r.cy}`}>
                <ellipse cx={r.cx} cy={r.cy} rx="13.5" ry="4.6" fill="#3B6BF0" opacity="0.45" />
                <g className="zb-rotor-spin">
                  <line
                    x1={r.cx - 12}
                    y1={r.cy}
                    x2={r.cx + 12}
                    y2={r.cy}
                    stroke="#35E6A0"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <line
                    x1={r.cx}
                    y1={r.cy - 3.8}
                    x2={r.cx}
                    y2={r.cy + 3.8}
                    stroke="#FFFFFF"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            ))}
            {/* fuselage */}
            <ellipse cx="70" cy="52" rx="22" ry="11" fill="#FFFFFF" />
            <ellipse cx="75" cy="51" rx="11" ry="6" fill="#1F2C4A" />
            <circle cx="88" cy="52" r="1.8" fill="#35E6A0" className="zb-energy-pulse" />
          </g>
        </svg>
      );
    case 'automotive':
    default:
      return (
        <svg viewBox="0 0 140 100" className={className} fill="none">
          <ellipse cx="70" cy="77" rx="40" ry="9.5" fill="#09101A" opacity="0.22" />
          {/* sleek EV speed streaks */}
          <path
            d="M12 58 L28 58"
            stroke="#35E6A0"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="zb-speed-streak"
          />
          <path
            d="M16 65 L30 65"
            stroke="#3B6BF0"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="zb-speed-streak-delay"
          />
          {/* gliding EV body */}
          <g className="zb-road-bob">
            <path d="M30 58 Q36 44 58 40 L84 40 Q100 44 112 56 L108 68 L34 68 Z" fill="#FFFFFF" />
            <path d="M48 44 L82 43 L96 53 L42 54 Z" fill="#1F2B47" />
            <path d="M36 62 L106 62" stroke="#3B6BF0" strokeWidth="2.5" />
            {/* subtle LED headlight shimmer */}
            <ellipse cx="109" cy="58" rx="3" ry="1.8" fill="#35E6A0" className="zb-energy-pulse" />
          </g>
          {/* spinning EV alloy wheels */}
          {[48, 94].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="68" r="7" fill="#172034" />
              <g className="zb-wheel-spin">
                <circle cx={cx} cy="68" r="3.4" fill="#9AA9C2" />
                <path
                  d={`M${cx} 64.6 V71.4 M${cx - 3.4} 68 H${cx + 3.4}`}
                  stroke="#172034"
                  strokeWidth="1.3"
                />
              </g>
            </g>
          ))}
        </svg>
      );
  }
}

/* Animated driving wrapper for the photorealistic Automotive EV render */
export function MovingAutomotiveVisual({
  src,
  alt,
  className = 'w-[148px] h-[108px]',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const gradId = useId();
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Moving isometric road dashes & forward headlight glow */}
      <svg
        viewBox="0 0 160 116"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#8CF5CA" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#35E6A0" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#35E6A0" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle road lane surface guide aligned to the car's isometric travel vector */}
        <line
          x1="12"
          y1="62"
          x2="112"
          y2="122"
          stroke="rgba(53, 230, 160, 0.14)"
          strokeWidth="1"
        />

        {/* Animated rushing road markings passing beneath the car */}
        <path
          d="M28 72 L46 83"
          stroke="#35E6A0"
          strokeOpacity="0.65"
          strokeWidth="1.7"
          strokeLinecap="round"
          className="zb-road-dash"
        />
        <path
          d="M52 86 L70 97"
          stroke="#9EEFD0"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="zb-road-dash-delay-1"
        />
        <path
          d="M74 99 L90 109"
          stroke="#35E6A0"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="zb-road-dash-delay-2"
        />

        {/* Subtle forward LED headlight beam projection */}
        <polygon
          points="116,74 154,94 142,106 106,84"
          fill={`url(#${gradId})`}
          className="zb-headlight-pulse"
        />
      </svg>

      {/* Cruising photorealistic EV render with suspension micro-motion */}
      <img
        src={src}
        alt={alt}
        className="relative z-10 w-full h-full object-contain mix-blend-lighten zb-soft-vignette zb-auto-drive"
      />

      {/* Aerodynamic slipstream wind streaks trailing behind the roofline */}
      <svg
        viewBox="0 0 160 116"
        className="pointer-events-none absolute inset-0 z-20 w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 24 L42 37"
          stroke="#35E6A0"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="zb-auto-slipstream"
        />
        <path
          d="M12 40 L31 51"
          stroke="#4D7CFE"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="zb-auto-slipstream-delay"
        />
        <path
          d="M44 16 L62 27"
          stroke="#35E6A0"
          strokeOpacity="0.7"
          strokeWidth="1.3"
          strokeLinecap="round"
          className="zb-auto-slipstream-delay"
        />
      </svg>
    </div>
  );
}

/* Animated working & crawling wrapper for the photorealistic Off-Highway excavator */
export function MovingOffHighwayVisual({
  src,
  alt,
  className = 'w-[148px] h-[108px]',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Crawler track tread markings & ground engagement underneath */}
      <svg
        viewBox="0 0 160 116"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="22"
          y1="72"
          x2="88"
          y2="112"
          stroke="rgba(235, 127, 75, 0.16)"
          strokeWidth="1"
        />
        <path
          d="M34 78 L48 87"
          stroke="#EB7F4B"
          strokeOpacity="0.72"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="zb-track-tread"
        />
        <path
          d="M50 88 L64 97"
          stroke="#35E6A0"
          strokeOpacity="0.58"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="zb-track-tread-delay-1"
        />
        <path
          d="M66 98 L80 107"
          stroke="#EB7F4B"
          strokeOpacity="0.6"
          strokeWidth="1.7"
          strokeLinecap="round"
          className="zb-track-tread-delay-2"
        />
        {/* Active excavation ground ripple beneath bucket */}
        <ellipse
          cx="112"
          cy="95"
          rx="14"
          ry="4.5"
          stroke="#EB7F4B"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          className="zb-energy-pulse"
        />
      </svg>

      {/* Crawling & digging excavator render */}
      <img
        src={src}
        alt={alt}
        className="relative z-10 w-full h-full object-contain mix-blend-lighten zb-soft-vignette zb-oh-crawl"
      />

      {/* Foreground bucket dig kick-up particles & hydraulic telemetry pulse */}
      <svg
        viewBox="0 0 160 116"
        className="pointer-events-none absolute inset-0 z-20 w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Active dig debris / dust arcs kicking off bucket teeth */}
        <g className="zb-dig-particle">
          <circle cx="101" cy="87" r="1.7" fill="#EB7F4B" />
          <path
            d="M96 84 Q91 80 87 82"
            stroke="#F5B971"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
        <g className="zb-dig-particle-delay">
          <circle cx="105" cy="91" r="1.4" fill="#35E6A0" />
          <path
            d="M99 91 Q93 88 89 91"
            stroke="#EB7F4B"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
        {/* Subtle electro-hydraulic actuator pulse at boom elbow */}
        <circle
          cx="118"
          cy="39"
          r="3.2"
          stroke="#35E6A0"
          strokeWidth="1.2"
          className="zb-signal-ring"
        />
        <circle cx="118" cy="39" r="1.5" fill="#35E6A0" className="zb-energy-pulse" />
      </svg>
    </div>
  );
}

/* Animated tactical driving & LiDAR scan wrapper for the photorealistic 6x6 Defense UGV */
export function MovingDefenseVisual({
  src,
  alt,
  className = 'w-[148px] h-[108px]',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const lidarGradId = useId();
  const beamGradId = useId();
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Rugged terrain tread marks & forward tactical headlamp beams */}
      <svg
        viewBox="0 0 160 116"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={lidarGradId} x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#35E6A0" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#AE8CFA" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#AE8CFA" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={beamGradId} x1="0" y1="0" x2="1" y2="0.65">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.46" />
            <stop offset="60%" stopColor="#35E6A0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#35E6A0" stopOpacity="0" />
          </linearGradient>
        </defs>

        <line
          x1="18"
          y1="62"
          x2="100"
          y2="114"
          stroke="rgba(174, 140, 250, 0.16)"
          strokeWidth="1"
        />

        {/* Animated all-terrain tire tread & dust wake passing beneath the 6x6 */}
        <path
          d="M30 68 L46 78"
          stroke="#AE8CFA"
          strokeOpacity="0.7"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="zb-terrain-dust"
        />
        <path
          d="M50 81 L66 91"
          stroke="#35E6A0"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="zb-terrain-dust-delay-1"
        />
        <path
          d="M70 94 L86 104"
          stroke="#AE8CFA"
          strokeOpacity="0.6"
          strokeWidth="1.7"
          strokeLinecap="round"
          className="zb-terrain-dust-delay-2"
        />

        {/* Tactical forward headlamp cone */}
        <polygon
          points="102,74 148,96 134,109 94,84"
          fill={`url(#${beamGradId})`}
          className="zb-headlight-pulse"
        />
      </svg>

      {/* All-terrain 6x6 armored UGV render with rugged suspension motion */}
      <img
        src={src}
        alt={alt}
        className="relative z-10 w-full h-full object-contain mix-blend-lighten zb-soft-vignette zb-def-drive"
      />

      {/* Foreground roof LiDAR terrain-scan sweep & kinetic slipstream streaks */}
      <svg
        viewBox="0 0 160 116"
        className="pointer-events-none absolute inset-0 z-20 w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Autonomous roof optical/LiDAR sweep fan */}
        <g className="zb-lidar-sweep">
          <polygon
            points="95,48 152,66 136,88"
            fill={`url(#${lidarGradId})`}
          />
          <line
            x1="95"
            y1="48"
            x2="146"
            y2="75"
            stroke="#35E6A0"
            strokeOpacity="0.55"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
        </g>
        <circle cx="95" cy="48" r="1.7" fill="#35E6A0" className="zb-energy-pulse" />

        {/* Rear kinetic wind / dust streaks */}
        <path
          d="M16 30 L35 42"
          stroke="#AE8CFA"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="zb-auto-slipstream"
        />
        <path
          d="M10 46 L26 56"
          stroke="#35E6A0"
          strokeWidth="1.4"
          strokeLinecap="round"
          className="zb-auto-slipstream-delay"
        />
      </svg>
    </div>
  );
}

/* Dispatcher for photorealistic Case Study vehicle renders in motion */
export function MovingCaseStudyVisual({
  industry,
  src,
  alt,
  className = 'w-[148px] h-[108px]',
}: {
  industry: string;
  src: string;
  alt: string;
  className?: string;
}) {
  if (industry === 'automotive') {
    return <MovingAutomotiveVisual src={src} alt={alt} className={className} />;
  }
  if (industry === 'off-highway') {
    return <MovingOffHighwayVisual src={src} alt={alt} className={className} />;
  }
  if (industry === 'defense') {
    return <MovingDefenseVisual src={src} alt={alt} className={className} />;
  }
  return (
    <img
      src={src}
      alt={alt}
      className={`${className} object-contain mix-blend-lighten zb-soft-vignette`}
    />
  );
}

/* Editorial abstract-engineering thumbnail scenes for the 2 remaining blog cards */
export function BlogEngineeringScene({
  type,
  className = '',
}: {
  type: 'off-highway' | 'defense';
  className?: string;
}) {
  if (type === 'off-highway') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#2B261C] via-[#1C1B17] to-[#111512] ${className}`}
      >
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 75% 40%, #F5C242 0%, transparent 55%), radial-gradient(circle at 20% 80%, #2EE59D 0%, transparent 50%)',
          }}
        />
        <svg viewBox="0 0 280 180" className="w-full h-full object-cover" fill="none">
          {/* workshop steel beams */}
          <path d="M0 30 H280 M0 150 H280 M60 0 V180 M220 0 V180" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          {/* hydraulic cylinder & boom silhouette */}
          <path d="M24 140 L94 42 L175 68 L138 148" stroke="#EAB308" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity="0.88" />
          <path d="M24 140 L94 42 L175 68" stroke="#1E221E" strokeWidth="3" strokeDasharray="6 4" />
          {/* glowing hybrid powerpack module */}
          <rect x="132" y="88" width="118" height="62" rx="8" fill="#161D1A" stroke="#35E6A0" strokeWidth="1.5" />
          <rect x="146" y="102" width="44" height="34" rx="4" fill="#23322B" stroke="#35E6A0" strokeWidth="1" />
          <path d="M154 119 L164 110 L172 124 L182 114" stroke="#35E6A0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="200" y="104" width="36" height="8" rx="2" fill="#EAB308" opacity="0.9" />
          <rect x="200" y="118" width="26" height="6" rx="2" fill="#35E6A0" opacity="0.7" />
          <rect x="200" y="130" width="32" height="5" rx="2" fill="rgba(255,255,255,0.28)" />
          {/* safety-vest accent glow */}
          <circle cx="218" cy="48" r="24" fill="#EAB308" opacity="0.18" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#0A1916] via-[#0F2420] to-[#08100E] ${className}`}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, #35E6A0 0%, transparent 60%), linear-gradient(to right, rgba(53,230,160,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,230,160,0.08) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px, 24px 24px',
        }}
      />
      <svg viewBox="0 0 280 180" className="w-full h-full object-cover" fill="none">
        {/* tactical tablet bezel */}
        <rect x="34" y="22" width="212" height="136" rx="12" fill="#0B1311" stroke="rgba(53,230,160,0.45)" strokeWidth="1.5" />
        {/* propulsion schematic telemetry */}
        <path d="M56 122 C88 122 104 62 142 62 C178 62 192 94 224 54" stroke="#35E6A0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M56 132 C98 112 120 96 158 96 C192 96 206 78 224 72" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="4 4" />
        {/* nodes */}
        <circle cx="142" cy="62" r="5" fill="#35E6A0" />
        <circle cx="142" cy="62" r="11" stroke="#35E6A0" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="224" cy="54" r="4" fill="#35E6A0" />
        {/* hud boxes */}
        <rect x="52" y="38" width="54" height="22" rx="4" fill="rgba(53,230,160,0.12)" stroke="rgba(53,230,160,0.3)" />
        <rect x="60" y="45" width="32" height="4" rx="2" fill="#35E6A0" />
        <rect x="60" y="52" width="20" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
        <rect x="174" y="114" width="56" height="26" rx="4" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.3)" />
        <rect x="182" y="122" width="36" height="4" rx="2" fill="#38BDF8" />
        <rect x="182" y="130" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
      </svg>
    </div>
  );
}
