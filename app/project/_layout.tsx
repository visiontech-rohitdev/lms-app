import { Stack } from 'expo-router';
import React from 'react';

export default function ProjectLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="[id]" 
        options={{
          title: 'Project Details',
          headerShown: true,
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTintColor: '#0f172a',
          headerTitleStyle: {
            fontWeight: '600',
          },
          headerShadowVisible: false,
          headerBackTitleVisible: false,
        }} 
      />
    </Stack>
  );
}
