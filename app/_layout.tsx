import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AppProvider, useApp } from '@/lib/AppContext';

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { isAuthenticated } = useApp();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Check if user is on the index route (Login)
    const isIndex = segments.length === 0;

    if (isAuthenticated && isIndex) {
      router.replace('/menu');
    } else if (!isAuthenticated && !isIndex) {
      router.replace('/');
    }
  }, [isAuthenticated, segments]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="menu" options={{ title: 'Menu', headerShown: false }} />
        <Stack.Screen name="inventario/index" options={{ title: 'Inventario' }} />
        <Stack.Screen name="ventas/index" options={{ title: 'Ventas' }} />
        <Stack.Screen name="ventas/historial" options={{ title: 'Historial de Ventas' }} />
        <Stack.Screen name="clientes/index" options={{ title: 'Clientes' }} />
        <Stack.Screen name="proveedores/index" options={{ title: 'Proveedores' }} />
        <Stack.Screen name="reportes" options={{ title: 'Reportes' }} />
        <Stack.Screen name="configuracion" options={{ title: 'Configuración' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootLayoutNav />
    </AppProvider>
  );
}
