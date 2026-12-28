import type { JSX } from 'react';

type ButtonProps = { label: string };

export const Button = ({ label }: ButtonProps): JSX.Element => <button type="button">{label}</button>;
