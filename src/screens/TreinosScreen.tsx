import React, { useState } from 'react';
import { View, FlatList, Text, TouchableOpacity, StyleSheet, Modal, TextInput, Button } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler';

const TreinosScreen = ({ setTreinos }: { setTreinos: React.Dispatch<React.SetStateAction<{ name: string; date: string }[]>> }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [nomeTreino, setNomeTreino] = useState('');
  const [dataTreino, setDataTreino] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [treinos, setLocalTreinos] = useState<{ name: string; date: string }[]>([]);
  const [treinoEditIndex, setTreinoEditIndex] = useState<number | null>(null);

  const adicionarTreino = () => {
    const novoTreino = { name: nomeTreino, date: dataTreino.toISOString().split('T')[0] }; // Formato YYYY-MM-DD
    setLocalTreinos([...treinos, novoTreino]);
    setTreinos([...treinos, novoTreino]);
    setNomeTreino('');
    setDataTreino(new Date());
    setModalVisible(false);
  };

  const editarTreino = () => {
    if (treinoEditIndex !== null) {
      const updatedTreinos = [...treinos];
      updatedTreinos[treinoEditIndex] = { name: nomeTreino, date: dataTreino.toISOString().split('T')[0] };
      setLocalTreinos(updatedTreinos);
      setTreinos(updatedTreinos);
      setModalVisible(false);
      setTreinoEditIndex(null); // Resetando o índice de edição
    }
  };

  const excluirTreino = (index: number) => {
    const novosTreinos = treinos.filter((_, i) => i !== index);
    setLocalTreinos(novosTreinos);
    setTreinos(novosTreinos);
  };

  const abrirModalEdicao = (index: number) => {
    setTreinoEditIndex(index);
    setNomeTreino(treinos[index].name);
    setDataTreino(new Date(treinos[index].date));
    setModalVisible(true);
  };

  const renderRightActions = (index: number) => (
    <View style={styles.actionsContainer}>
      <TouchableOpacity style={[styles.button, styles.delete]} onPress={() => excluirTreino(index)}>
        <Text style={styles.actionText}>Excluir</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.edit]} onPress={() => abrirModalEdicao(index)}>
        <Text style={styles.actionText}>Editar</Text>
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item, index }: { item: { name: string; date: string }; index: number }) => (
    <Swipeable renderRightActions={() => renderRightActions(index)}>
      <View style={styles.item}>
        <Text style={styles.itemText}>{`${item.name} - ${item.date}`}</Text>
      </View>
    </Swipeable>
  );

  return (
    <GestureHandlerRootView style={styles.container}>
      <FlatList
        data={treinos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
      />
      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>Adicionar Treino</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <TextInput
            style={styles.input}
            placeholder="Nome do Treino"
            value={nomeTreino}
            onChangeText={setNomeTreino}
            placeholderTextColor="#fff"
          />
          <Button title="Selecionar Data" onPress={() => setShowDatePicker(true)} color="#FFA500" />
          {showDatePicker && (
            <DateTimePicker
              value={dataTreino}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                const currentDate = selectedDate || dataTreino;
                setShowDatePicker(false);
                setDataTreino(currentDate);
              }}
            />
          )}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.modalButton} onPress={treinoEditIndex === null ? adicionarTreino : editarTreino}>
              <Text style={styles.modalButtonText}>{treinoEditIndex === null ? 'Adicionar Treino' : 'Editar Treino'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.modalButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // Fundo branco
    padding: 10,
  },
  title: {
    fontSize: 24,
    color: '#FFA500', // Cor laranja
    marginBottom: 20,
    textAlign: 'center',
  },
  item: {
    padding: 20,
    marginBottom: 2,
    backgroundColor: '#F1F1F1',
    borderRadius: 5,
  },
  itemText: {
    fontSize: 15,
    fontWeight: '600',
  },
  actionsContainer: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  button: {
    width: 80,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  delete: {
    backgroundColor: '#ff1744',
  },
  edit: {
    backgroundColor: '#FFA500', // Laranja
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#FFA500', // Cor laranja
    width: '100%', // Ocupar toda a largura da página
    height: 60, // Altura do botão
    justifyContent: 'center', // Centralizar o texto
    alignItems: 'center', // Centralizar o texto
    position: 'absolute', // Posicionar absolutamente
    bottom: 10, // Posicionar no fundo da página
    left: 10, // Posicionar no lado esquerdo da página
    borderRadius: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 30,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ffffff', // Fundo branco
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    color: '#000', // Texto preto
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  modalButton: {
    backgroundColor: '#FFA500', // Cor laranja
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginHorizontal: 5,
  },
  modalButtonText: {
    color: '#fff',
    textAlign: 'center',
  },
});

export default TreinosScreen;
