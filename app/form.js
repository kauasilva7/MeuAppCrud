// app/form.js (Versão Completa com sua API)
import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, useNavigation } from 'expo-router';

// ✅ SUA URL DA API FOI INSERIDA AQUI!
const API_URL = 'https://69036e78d0f10a340b243d92.mockapi.io/api/v1/tasks';

export default function TaskFormScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const params = useLocalSearchParams(); 
  
  const [title, setTitle] = useState('');
  const [taskToEdit, setTaskToEdit] = useState(null);

  useEffect(() => {
    if (params.task) {
      const task = JSON.parse(params.task);
      setTaskToEdit(task);
      setTitle(task.title);
      navigation.setOptions({ title: 'Editar Tarefa' });
    } else {
      navigation.setOptions({ title: 'Nova Tarefa' });
    }
  }, [params.task, navigation]);

  const handleSave = async () => {
    if (title.trim() === '') {
      Alert.alert("Erro", "O título não pode estar vazio.");
      return;
    }

    const isEditing = !!taskToEdit;
    const method = isEditing ? 'PUT' : 'POST';
    // Usa a URL correta (com ID se for edição)
    const url = isEditing ? `${API_URL}/${taskToEdit.id}` : API_URL;

    try {
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title,
          ...(isEditing && { completed: taskToEdit.completed })
        }),
      });

      if (!response.ok) throw new Error("Falha ao salvar a tarefa.");

      router.back();

    } catch (error) {
      console.error("Erro ao salvar:", error);
      Alert.alert("Erro", "Não foi possível salvar a tarefa.");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Título da Tarefa"
        value={title}
        onChangeText={setTitle}
      />
      <Button title="Salvar" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
    fontSize: 16,
  },
});