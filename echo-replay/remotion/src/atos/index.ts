import React from 'react';
import * as A12 from './ato1-2';
import * as A34 from './ato3-4';
import * as A56 from './ato5-6';
import * as A79 from './ato7-9';
export const CENA: Record<string, React.FC<{ d: number }>> = { ...A12, ...A34, ...A56, ...A79 } as any;
