// app/index.js (Versão Completa com DELETE e sua API)
import React, { useState, useCallback } from 'react';
import { 
  View, Text, FlatList, Button, StyleSheet, 
  ActivityIndicator, TouchableOpacity, Modal, Alert 
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { GROUP_MEMBERS } from '../constants/group'; // <-- Adicione esta linha


// ✅ SUA URL DA API FOI INSERIDA AQUI!
const API_URL = 'https://69036e78d0f10a340b243d92.mockapi.io/api/v1/tasks';

export default function TaskListScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const router = useRouter();

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL); // Usa a URL
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Erro ao buscar tarefas:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchTasks();
    }, [])
  );

  // --- Lógica de Exclusão (G2) ---
  const handleDelete = (task) => {
    setTaskToDelete(task);
    setModalVisible(true);
  };

  const confirmDelete = async () => {
    if (!taskToDelete) return;

    try {
      // Usa a URL com o ID
      const response = await fetch(`${API_URL}/${taskToDelete.id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error("Falha ao deletar.");

      setModalVisible(false);
      setTaskToDelete(null);
      
      await fetchTasks(); 
      
    } catch (error) {
      console.error("Erro ao deletar:", error);
      Alert.alert("Erro", "Não foi possível deletar a tarefa.");
      setModalVisible(false);
      setTaskToDelete(null);
    }
  };

  const cancelDelete = () => {
    setModalVisible(false);
    setTaskToDelete(null);
  };
  // --- Fim da Lógica de Exclusão ---

  const handleEdit = (task) => {
    router.push({
      pathname: '/form',
      params: { task: JSON.stringify(task) }
    });
  };
  
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.itemContainer} onPress={() => handleEdit(item)}>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <TouchableOpacity onPress={() => handleDelete(item)} style={styles.deleteButton}>
          <Text style={styles.deleteButtonText}>X</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }

  return (
    <View style={styles.container}>
      {/* Modal de Confirmação */}
      <Modal
        transparent={true}
        animationType="fade"
        visible={modalVisible}
        onRequestClose={cancelDelete}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Confirmar Exclusão</Text>
            <Text>Tem certeza que deseja excluir a tarefa "{taskToDelete?.title}"?</Text>
            <View style={styles.modalButtons}>
              <Button title="Cancelar" onPress={cancelDelete} color="#999" />
              <Button title="Excluir" onPress={confirmDelete} color="#ff0000" />
            </View>
          </View>
        </View>
      </Modal>

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.list}
      />
            <Button
        title="Adicionar Nova Tarefa"
        onPress={() => router.push('/form')}
      />
      <View style={styles.groupInfo}>
        <Text style={styles.groupTitle}>Desenvolvido por (Grupo 7):</Text>
        {GROUP_MEMBERS.map((member, index) => (
          <Text key={index} style={styles.groupMember}>{member}</Text>
        ))}
      </View>
    </View>
  );
}
  

// Estilos
const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  groupInfo: {
    marginTop: 15,
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    alignItems: 'center',
  },
  groupTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  groupMember: {
    fontSize: 12,
    color: '#666',
  },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { flex: 1 },
  itemContainer: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    marginVertical: 5,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: { fontSize: 18, flex: 1 },
  deleteButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
});
