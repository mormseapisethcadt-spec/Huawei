'use client';

import React from 'react';

export type BlooMood =
  | 'idle'
  | 'neutral'
  | 'happy'
  | 'thinking'
  | 'confused'
  | 'encouraging'
  | 'celebrating'
  | 'explaining'
  | 'concerned'
  | 'welcoming'
  | 'waving'
  | 'walking'
  | 'exploring';

interface BlooMascotProps {
  mood?: BlooMood;
  size?: number;
  className?: string;
  animate?: boolean;
  speaking?: boolean;
  facing?: 'left' | 'right';
}

export function BlooMascot({
  mood = 'idle',
  size = 112,
  className = '',
  animate = true,
  speaking = false,
  facing = 'right',
}: BlooMascotProps) {
  // Official Bloo Palette
  const PRIMARY_BODY = '#69B9F4';
  const SECONDARY_BODY = '#246BA9';
  const DIGITAL_FACE = '#142A43';
  const EYE_CYAN = '#A9E8FF';
  const ACHIEVEMENT_GOLD = '#F2BD59';
  const SUCCESS_GREEN = '#287A50';
  const ERROR_RED = '#B43B4D';

  let antennaColor = EYE_CYAN;
  let showSparkles = false;
  let shouldBlink = animate;

  let armLeft = (
    <rect
      x="11"
      y="54"
      width="12"
      height="26"
      rx="6"
      fill={PRIMARY_BODY}
      stroke={SECONDARY_BODY}
      strokeWidth="2"
    />
  );
  let armRight = (
    <rect
      x="97"
      y="54"
      width="12"
      height="26"
      rx="6"
      fill={PRIMARY_BODY}
      stroke={SECONDARY_BODY}
      strokeWidth="2"
    />
  );

  let leftEye: React.ReactNode = (
    <rect x="43" y="45" width="10" height="14" rx="5" fill={EYE_CYAN} />
  );
  let rightEye: React.ReactNode = (
    <rect x="67" y="45" width="10" height="14" rx="5" fill={EYE_CYAN} />
  );

  let mouth: React.ReactNode = (
    <path
      d="M52 67 Q60 72 68 67"
      stroke={EYE_CYAN}
      strokeWidth="3.2"
      strokeLinecap="round"
      fill="none"
    />
  );

  if (mood === 'celebrating') {
    antennaColor = ACHIEVEMENT_GOLD;
    showSparkles = true;
    shouldBlink = false;
    leftEye = (
      <path
        d="M42 53 Q48 44 54 53"
        stroke={ACHIEVEMENT_GOLD}
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
    );
    rightEye = (
      <path
        d="M66 53 Q72 44 78 53"
        stroke={ACHIEVEMENT_GOLD}
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
    );
    mouth = (
      <path
        d="M49 65 Q60 76 71 65"
        stroke={ACHIEVEMENT_GOLD}
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
    );
    armLeft = (
      <rect
        x="10"
        y="34"
        width="12"
        height="26"
        rx="6"
        transform="rotate(-28 16 47)"
        fill={PRIMARY_BODY}
        stroke={SECONDARY_BODY}
        strokeWidth="2"
      />
    );
    armRight = (
      <rect
        x="98"
        y="34"
        width="12"
        height="26"
        rx="6"
        transform="rotate(28 104 47)"
        fill={PRIMARY_BODY}
        stroke={SECONDARY_BODY}
        strokeWidth="2"
      />
    );
  } else if (mood === 'happy') {
    antennaColor = ACHIEVEMENT_GOLD;
    shouldBlink = false;
    leftEye = (
      <path
        d="M42 52 Q48 45 54 52"
        stroke={EYE_CYAN}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    );
    rightEye = (
      <path
        d="M66 52 Q72 45 78 52"
        stroke={EYE_CYAN}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    );
    mouth = (
      <path
        d="M50 65 Q60 74 70 65"
        stroke={EYE_CYAN}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    );
  } else if (mood === 'thinking') {
    antennaColor = ACHIEVEMENT_GOLD;
    leftEye = <circle cx="48" cy="50" r="5" fill={EYE_CYAN} />;
    rightEye = (
      <rect x="65" y="48" width="11" height="4" rx="2" fill={EYE_CYAN} />
    );
    mouth = <circle cx="62" cy="68" r="2.8" fill={EYE_CYAN} />;
    armRight = (
      <rect
        x="94"
        y="46"
        width="12"
        height="24"
        rx="6"
        transform="rotate(20 100 58)"
        fill={PRIMARY_BODY}
        stroke={SECONDARY_BODY}
        strokeWidth="2"
      />
    );
  } else if (mood === 'confused') {
    antennaColor = ERROR_RED;
    leftEye = <circle cx="48" cy="52" r="4.2" fill={EYE_CYAN} />;
    rightEye = <circle cx="72" cy="48" r="5.8" fill={EYE_CYAN} />;
    mouth = (
      <path
        d="M52 68 Q56 65 60 68 T68 68"
        stroke={EYE_CYAN}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    );
  } else if (mood === 'concerned') {
    // Gentle, empathetic non-punitive expression when a learner encounters difficulty
    antennaColor = ERROR_RED;
    leftEye = (
      <g>
        <circle cx="48" cy="52" r="4.8" fill={EYE_CYAN} />
        <line
          x1="43"
          y1="44"
          x2="53"
          y2="46"
          stroke={EYE_CYAN}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    );
    rightEye = (
      <g>
        <circle cx="72" cy="52" r="4.8" fill={EYE_CYAN} />
        <line
          x1="67"
          y1="46"
          x2="77"
          y2="44"
          stroke={EYE_CYAN}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    );
    mouth = (
      <path
        d="M53 68 Q60 66 67 68"
        stroke={EYE_CYAN}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    );
  } else if (mood === 'encouraging') {
    antennaColor = SUCCESS_GREEN;
    leftEye = <rect x="43" y="46" width="10" height="12" rx="5" fill={EYE_CYAN} />;
    rightEye = <rect x="67" y="46" width="10" height="12" rx="5" fill={EYE_CYAN} />;
    mouth = (
      <path
        d="M50 65 Q60 74 70 65"
        stroke={EYE_CYAN}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    );
    armRight = (
      <rect
        x="98"
        y="38"
        width="12"
        height="26"
        rx="6"
        transform="rotate(24 104 51)"
        fill={PRIMARY_BODY}
        stroke={SECONDARY_BODY}
        strokeWidth="2"
      />
    );
  } else if (mood === 'explaining') {
    antennaColor = EYE_CYAN;
    leftEye = <rect x="44" y="46" width="9" height="13" rx="4.5" fill={EYE_CYAN} />;
    rightEye = <rect x="68" y="46" width="9" height="13" rx="4.5" fill={EYE_CYAN} />;
    mouth = (
      <path
        d="M53 67 Q60 72 67 67"
        stroke={EYE_CYAN}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
    );
    armRight = (
      <rect
        x="99"
        y="48"
        width="22"
        height="11"
        rx="5.5"
        transform="rotate(-14 99 54)"
        fill={PRIMARY_BODY}
        stroke={SECONDARY_BODY}
        strokeWidth="2"
      />
    );
  } else if (mood === 'waving' || mood === 'welcoming' || mood === 'exploring') {
    antennaColor = mood === 'exploring' ? ACHIEVEMENT_GOLD : EYE_CYAN;
    armRight = (
      <rect
        x="98"
        y="34"
        width="12"
        height="26"
        rx="6"
        transform="rotate(28 104 47)"
        fill={PRIMARY_BODY}
        stroke={SECONDARY_BODY}
        strokeWidth="2"
      />
    );
    mouth = (
      <path
        d="M50 65 Q60 74 70 65"
        stroke={EYE_CYAN}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    );
  }

  if (speaking) {
    mouth = (
      <rect
        x="53"
        y="65"
        width="14"
        height="5"
        rx="2.5"
        fill={mood === 'celebrating' ? ACHIEVEMENT_GOLD : EYE_CYAN}
        className={animate ? 'bloo-speak' : ''}
      />
    );
  }

  const rootMotionClass = !animate
    ? ''
    : mood === 'walking'
    ? 'bloo-walk'
    : mood === 'thinking'
    ? 'bloo-float'
    : 'bloo-float';

  const bodyMotionClass =
    animate && mood === 'thinking' ? 'bloo-think-tilt' : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`${rootMotionClass} ${className}`}
      role="img"
      aria-label={`Bloo mascot (${mood})`}
    >
      <g
        transform={facing === 'left' ? 'translate(120, 0) scale(-1, 1)' : undefined}
      >
        <g className={bodyMotionClass}>
          {showSparkles && (
            <>
              <circle cx="14" cy="24" r="3" fill={ACHIEVEMENT_GOLD} />
              <circle cx="106" cy="24" r="3" fill={ACHIEVEMENT_GOLD} />
              <circle cx="20" cy="14" r="2" fill={EYE_CYAN} />
              <circle cx="100" cy="14" r="2" fill={EYE_CYAN} />
            </>
          )}

          {/* Top Antenna */}
          <line
            x1="60"
            y1="22"
            x2="60"
            y2="11"
            stroke={SECONDARY_BODY}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy="9"
            r="5"
            fill={antennaColor}
            stroke={SECONDARY_BODY}
            strokeWidth="2"
          />

          {/* Short Rounded Legs */}
          <rect
            x="40"
            y="95"
            width="14"
            height="16"
            rx="7"
            fill={SECONDARY_BODY}
          />
          <rect
            x="66"
            y="95"
            width="14"
            height="16"
            rx="7"
            fill={SECONDARY_BODY}
          />

          {/* Short Rounded Arms */}
          {armLeft}
          {armRight}

          {/* Rounded Rectangular Sky-Blue Body with Subtle 3D Depth */}
          <rect
            x="24"
            y="22"
            width="72"
            height="77"
            rx="22"
            fill={PRIMARY_BODY}
            stroke={SECONDARY_BODY}
            strokeWidth="2.5"
          />
          {/* Subtle top specular highlight for 3D depth */}
          <rect
            x="29"
            y="25"
            width="62"
            height="8"
            rx="4"
            fill="#A9E8FF"
            opacity="0.45"
          />
          {/* Subtle bottom shadow rim */}
          <path
            d="M36 96 H84"
            stroke={SECONDARY_BODY}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.35"
          />

          {/* Dark Navy Digital Facial Screen */}
          <rect
            x="33"
            y="34"
            width="54"
            height="46"
            rx="14"
            fill={DIGITAL_FACE}
            stroke={SECONDARY_BODY}
            strokeWidth="1.5"
          />

          {/* Illuminated Digital Eyes */}
          <g className={shouldBlink ? 'bloo-blink' : ''}>
            {leftEye}
            {rightEye}
          </g>

          {/* Expressive Digital Mouth */}
          {mouth}

          {/* Subtle Chest Indicator Pill */}
          <rect
            x="50"
            y="86"
            width="20"
            height="4.5"
            rx="2.25"
            fill={EYE_CYAN}
            opacity="0.7"
          />
        </g>
      </g>
    </svg>
  );
}
