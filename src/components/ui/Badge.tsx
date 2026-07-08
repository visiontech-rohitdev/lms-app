import React from 'react';
import { View, Text, ViewProps } from 'react-native';
import { cn } from '../../utils/cn';

export interface BadgeProps extends ViewProps {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className,
  ...props
}) => {
  const variantStyles = {
    default: 'bg-primary border-primary',
    secondary: 'bg-accent border-accent',
    destructive: 'bg-destructive border-destructive',
    success: 'bg-success border-success',
    outline: 'bg-transparent border-input border-2',
  };

  const textVariantStyles = {
    default: 'text-primary-foreground',
    secondary: 'text-accent-foreground',
    destructive: 'text-destructive-foreground',
    success: 'text-success-foreground',
    outline: 'text-foreground',
  };

  return (
    <View
      className={cn(
        'items-center justify-center rounded-full px-2.5 py-0.5 border',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      <Text
        className={cn(
          'text-xs font-semibold',
          textVariantStyles[variant]
        )}
      >
        {children}
      </Text>
    </View>
  );
};
