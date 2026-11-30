
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { login } from '../services/api';

type Props = {
  onLogin: () => void;
};

export default function LoginScreen({ onLogin }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      setMensagem('Preencha o e-mail e a senha.');
      return;
    }

    try {
      setCarregando(true);
      setMensagem('');

      await login(email, password);

      onLogin();
    } catch (error) {
      setMensagem('E-mail ou senha incorretos.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.logo}>
          Bio<Text style={styles.logoGreen}>Vest</Text>
        </Text>

        <Text style={styles.subtitle}>SEU UNIVERSO DE BIOLOGIA</Text>

        <Text style={styles.title}>Bem-vindo!</Text>

        <Text style={styles.description}>
          Entre na sua conta para continuar estudando.
        </Text>

        <Text style={styles.label}>E-mail</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#91A196"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#91A196"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {mensagem !== '' && (
          <Text style={styles.error}>{mensagem}</Text>
        )}

        <Pressable
          style={styles.button}
          onPress={handleLogin}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Entrar</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9F5',
    justifyContent: 'center',
    padding: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E5EEE6',
  },
  logo: {
    fontSize: 34,
    fontWeight: '900',
    color: '#183D2B',
    textAlign: 'center',
  },
  logoGreen: {
    color: '#36A66A',
  },
  subtitle: {
    fontSize: 9,
    letterSpacing: 2,
    color: '#789080',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 35,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#183D2B',
  },
  description: {
    fontSize: 13,
    color: '#829187',
    marginTop: 7,
    marginBottom: 25,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#254B34',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#DCE8DE',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 18,
    color: '#183D2B',
  },
  button: {
    backgroundColor: '#1F6542',
    height: 52,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  error: {
    color: '#C0392B',
    fontSize: 12,
    marginBottom: 10,
  },
});
