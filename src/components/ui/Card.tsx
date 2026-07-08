import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '../../utils/cn';

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className, ...props }) => {
  return (
    <View 
      className={cn(
        'bg-card rounded-2xl p-5 shadow-sm shadow-slate-200 border border-border',
        className
      )} 
      {...props}
    >
      {children}
    </View>
  );
};
