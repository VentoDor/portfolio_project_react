
'use client';
import React from 'react';
import styles from './Button.module.scss';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'default' };

export const Button: React.FC<Props> = ({ variant='default', className='', ...props }) => {
  const cn = [styles.button, variant === 'primary' ? styles.primary : '', className].filter(Boolean).join(' ');
  return <button className={cn} {...props} />;
};
export default Button;
