import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TreinosScreen from './src/screens/TreinosScreen';
import MapaScreen from './src/screens/MapaScreen';
import CalendarioScreen from './src/screens/CalendarioScreen';
import { Ionicons } from '@expo/vector-icons';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = ({
  treinos,
  setTreinos,
}: {
  treinos: { name: string; date: string }[];
  setTreinos: React.Dispatch<React.SetStateAction<{ name: string; date: string }[]>>;
}) => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarPosition: 'top', // Posiciona o menu no topo
        tabBarStyle: { backgroundColor: '#ffffff' }, // Fundo branco
        tabBarActiveTintColor: '#FFA500', // Laranja para ativo
        tabBarInactiveTintColor: '#000', // Preto para inativo
      }}
      initialRouteName="Calendário" // Tela inicial
    >
      <Tab.Screen
        name="Calendário"
        children={() => <CalendarioScreen treinos={treinos} />}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="calendar" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Treinos"
        children={() => <TreinosScreen setTreinos={setTreinos} />}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="fitness" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Mapa"
        component={MapaScreen}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="flag" size={24} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default function App() {
  const [treinos, setTreinos] = useState<{ name: string; date: string }[]>([]);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          children={() => <TabNavigator treinos={treinos} setTreinos={setTreinos} />}
          options={{
            headerShown: true,
            title: 'FitCheck',
            headerStyle: { backgroundColor: '#ffffff' },
            headerTintColor: '#FFA500',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
