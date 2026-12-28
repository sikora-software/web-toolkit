import { type JSX, useState } from 'react';

import { title } from '@/title';

import { Button } from './Button';

export const Clean = (): JSX.Element => {
  const [count] = useState(0);

  return (
    <section>
      <h1>{title}</h1>
      <p>{count}</p>
      <Button label="Save" />
    </section>
  );
};
