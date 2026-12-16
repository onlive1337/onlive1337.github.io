import type * as React from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'md-ripple': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          for?: string;
          unbounded?: boolean;
          disabled?: boolean;
        },
        HTMLElement
      >;
    }
  }
}
