import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import { Calendar } from 'react-native-calendars';

const CalendarioScreen = ({ treinos }: { treinos: { name: string; date: string }[] }) => {
  const [selectedMonth, setSelectedMonth] = useState<string | undefined>(undefined);

  // Atualiza o mês ao navegar no calendário
  const onMonthChange = (month: any) => {
    setSelectedMonth(`${month.year}-${String(month.month).padStart(2, '0')}`); // Formato YYYY-MM
  };

  // Filtra os treinos do mês selecionado
  const treinosDoMes = treinos.filter(treino => treino.date.startsWith(selectedMonth || ''));

  return (
    <View style={styles.container}>
      <Calendar
        onMonthChange={onMonthChange} // Acompanhamento da mudança de mês
        markedDates={{
          // Marcação básica para o primeiro treino encontrado no mês
          ...(treinosDoMes.length > 0
            ? { [treinosDoMes[0].date]: { marked: true, dotColor: '#FFA500' } }
            : {}),
        }}
        theme={{
          backgroundColor: '#ffffff', // Fundo branco
          calendarBackground: '#ffffff', // Fundo branco
          textSectionTitleColor: '#000', // Texto preto
          todayTextColor: '#FFA500', // Cor laranja
          dayTextColor: '#000', // Texto preto
          textDisabledColor: '#555',
          arrowColor: '#FFA500', // Cor laranja
          monthTextColor: '#000', // Texto preto
          indicatorColor: '#FFA500', // Cor laranja
        }}
      />
      <View style={styles.treinosContainer}>
        <Text style={styles.treinosTitle}>
          {selectedMonth ? `Treinos do Mês: ${selectedMonth}` : 'Selecione um mês no calendário'}
        </Text>
        <FlatList
          data={treinosDoMes}
          renderItem={({ item }) => <Text style={styles.treinoItem}>{item.name}</Text>}
          keyExtractor={(item, index) => index.toString()}
          ListEmptyComponent={<Text style={styles.emptyText}>Nenhum treino agendado para este mês.</Text>}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // Fundo branco
  },
  treinosContainer: {
    padding: 20,
  },
  treinosTitle: {
    color: '#000', // Texto preto
    fontSize: 18,
    marginBottom: 10,
  },
  treinoItem: {
    color: '#fff',
    padding: 10,
    backgroundColor: '#FFA500', // Cor laranja
    marginVertical: 5,
  },
  emptyText: {
    color: '#000', // Texto preto
    textAlign: 'center',
  },
});

export default CalendarioScreen;
