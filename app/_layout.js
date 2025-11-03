// app/_layout.js
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // Isso configura uma navegação em "pilha"
    // ...
    <Stack>
      <Stack.Screen 
        name="login" // Nova tela de Login
        options={{ headerShown: false }} // Oculta o cabeçalho na tela de login
      />
      <Stack.Screen 
        name="index" // Nova tela de Splash Screen
        options={{ headerShown: false }} // Oculta o cabeçalho na splash screen
      />
      <Stack.Screen 
        name="telainicial" // Refere-se a tela inicial
        options={{ title: 'Minhas Tarefas' }} 
      />
      <Stack.Screen 
        name="form" // Refere-se ao arquivo app/form.js
        options={{ title: 'Formulário de Tarefa' }} 
      />
    </Stack>
// ...

  );
}