"use client";
import { useEffect, type CSSProperties } from 'react';

let rippleLoaded = false;

export function Ripple({
  disabled = false,
  color,
}: {
  disabled?: boolean;
  color?: string;
}) {
  useEffect(() => {
    if (!rippleLoaded) {
      rippleLoaded = true;
      void import('@material/web/ripple/ripple.js');
    }
  }, []);

  const style = color
    ? ({
        '--md-ripple-hover-color': color,
        '--md-ripple-pressed-color': color,
      } as CSSProperties)
    : undefined;

  return <md-ripple aria-hidden="true" style={style} {...(disabled ? { disabled: true } : {})} />;
}
