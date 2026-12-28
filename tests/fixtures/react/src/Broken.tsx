import { type JSX, useEffect, useState } from 'react';

type BrokenProps = { count: number };

export const Broken = ({ count }: BrokenProps): JSX.Element => {
  const [value, setValue] = useState(0);

  if (count > 1) {
    useEffect(() => {
      console.log(count);
    }, []);
  }

  return (
    <div
      onClick={() => {
        setValue(1);
      }}>
      {count && <img src="photo.png" />}
      {value}
    </div>
  );
};
