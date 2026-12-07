
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import LoginScreen from '@/components/login';

// Impede que a tela de carregamento seja fechada automaticamente
SplashScreen.preventAutoHideAsync();

// Layout principal responsável pelo controle de acesso ao aplicativo
export default function TabLayout() {

  // Identifica o tema do dispositivo (claro ou escuro)
  const colorScheme = useColorScheme();

  // Controla o estado de autenticação e a verificação inicial
  const [autenticado, setAutenticado] = useState(false);
  const [verificando, setVerificando] = useState(true);

  // Verifica se existe um token salvo quando o aplicativo é iniciado
  useEffect(() => {
    async function verificarToken() {
      try {
        // Recupera o token de autenticação armazenado no dispositivo
        const token = await AsyncStorage.getItem('jwtToken');

        // Atualiza o estado conforme a existência do token
        setAutenticado(!!token);
      } catch (error) {
        // Exibe o erro caso não seja possível verificar o token
        console.log('Erro ao verificar token:', error);
        setAutenticado(false);
      } finally {
        // Finaliza a verificação e esconde a tela de carregamento
        setVerificando(false);
        await SplashScreen.hideAsync();
      }
    }

    verificarToken();
  }, []);

  // Aguarda a verificação antes de exibir a tela principal
  if (verificando) {
    return null;
  }

  return (
    // Define o tema visual utilizado pelo aplicativo
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>

      {/* Verifica se o usuário está autenticado */}
      {autenticado ? (
        <>
          {/* Exibe a animação de abertura e as abas de navegação */}
          <AnimatedSplashOverlay />
          <AppTabs />
        </>
      ) : (
        // Exibe a tela de login caso não exista autenticação
        <LoginScreen onLogin={() => setAutenticado(true)} />
      )}

    </ThemeProvider>
  );
}
