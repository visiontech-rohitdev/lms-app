import React, { forwardRef, useState } from 'react';
import { TextInput, TextInputProps, View, Text } from 'react-native';
import { cn } from '../../utils/cn';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
      <View className="mb-4 w-full">
        {label && (
          <Text className="text-sm font-medium text-foreground mb-1.5 ml-1">
            {label}
          </Text>
        )}
        <View
          className={cn(
            'flex-row items-center border border-input bg-background rounded-xl px-4 py-3',
            isFocused && 'border-primary shadow-sm shadow-primary/20',
            error && 'border-destructive',
            props.editable === false && 'opacity-60 bg-slate-50 dark:bg-slate-900',
            className
          )}
        >
          <TextInput
            ref={ref}
            className="flex-1 text-base text-foreground"
            placeholderTextColor="#9ca3af"
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />
        </View>
        {error && (
          <Text className="text-sm text-destructive mt-1.5 ml-1">{error}</Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
