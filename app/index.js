import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';

const SplashScreen = () => {
  const router = useRouter();

  useEffect(() => {
    // Simula o tempo de 3 segundos da splash screen
    const timer = setTimeout(() => {
      // Navega para a tela principal (index) após 3 segundos
      router.replace('/login');
    }, 3000); // 3000 milissegundos = 3 segundos

    // Limpa o timer se o componente for desmontado
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao MeuAppCRUD!</Text>
      <ActivityIndicator size="large" color="#0000ff" style={styles.indicator} />
      <Text style={styles.subtitle}>Carregando...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  subtitle: {
    fontSize: 18,
    marginTop: 10,
    color: '#666',
  },
  indicator: {
    marginTop: 20,
  }
});

export default SplashScreen;
