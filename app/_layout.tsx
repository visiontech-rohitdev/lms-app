import { useEffect } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { store } from "../src/store/store";
import { queryClient } from "../src/hooks/useQueryHooks";
import { useAppSelector, useAppDispatch } from "../src/store/hooks";
import { setAuthLoading, setCredentials, logout } from "../src/store/slices/authSlice";
import { fetchSession } from "../src/api/auth";
import { storage } from "../src/store/mmkv";
import "../global.css";

// Prevent the splash screen from auto-hiding until session check is complete
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const token = storage.getString('auth_token');
        if (token) {
          const data = await fetchSession();
          dispatch(setCredentials({ user: data.user, token }));
        } else {
          dispatch(logout());
        }
      } catch (error) {
        console.error('Session check failed', error);
        dispatch(logout());
      } finally {
        dispatch(setAuthLoading(false));
      }
    };

    checkSession();
  }, [dispatch]);

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = (segments[0] as string) === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      // Redirect to the login page.
      router.replace('/(auth)/login' as any);
    } else if (isAuthenticated && (inAuthGroup || segments.length === 0)) {
      // Redirect away from the login page or root.
      router.replace('/(tabs)' as any);
    }
  }, [isAuthenticated, isLoading, segments, router]);

  if (isLoading) {
    return null;
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <RootLayoutNav />
      </QueryClientProvider>
    </Provider>
  );
}
