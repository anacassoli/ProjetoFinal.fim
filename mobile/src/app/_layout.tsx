
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import LoginScreen from '@/components/login';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const [autenticado, setAutenticado] = useState(false);
  const [verificando, setVerificando] = useState(true);

 useEffect(() => {
  async function verificarToken() {
    try {
      const token = await AsyncStorage.getItem('jwtToken');
      setAutenticado(!!token);
    } catch (error) {
      console.log('Erro ao verificar token:', error);
      setAutenticado(false);
    } finally {
      setVerificando(false);
      await SplashScreen.hideAsync();
    }
  }

  verificarToken();
}, []);

  if (verificando) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {autenticado ? (
        <>
          <AnimatedSplashOverlay />
          <AppTabs />
        </>
      ) : (
        <LoginScreen onLogin={() => setAutenticado(true)} />
      )}
    </ThemeProvider>
  );
}
