import React from 'react';
import { cn } from '../../utils/cn';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: 'default' | 'narrow' | 'wide' | 'full' | 'xosol';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  size = 'default',
  className,
  ...props
}) => {
  const sizeStyles = {
    narrow: 'max-w-4xl',
    xosol: 'max-w-[1170px]',
    default: 'max-w-7xl 2xl:max-w-[1380px]',
    wide: 'max-w-[1440px]',
    full: 'max-w-full',
  };

  return (
    <div
      className={cn('mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 w-full', sizeStyles[size], className)}
      {...props}
    >
      {children}
    </div>
  );
};
