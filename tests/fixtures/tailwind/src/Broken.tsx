import type { JSX } from 'react';

const titleClass = 'break-words';

export const Broken = (): JSX.Element => (
  <div className="mt-2 mt-2 flex">
    <p className="p-4 p-6">Text</p>
    <p className={titleClass}>Text</p>
  </div>
);
