import { Stack } from "expo-router";
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { store } from "../src/store/store";
import { queryClient } from "../src/hooks/useQueryHooks";
import "../global.css";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </QueryClientProvider>
    </Provider>
  );
}
