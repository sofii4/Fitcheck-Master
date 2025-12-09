// src/screens/MapaScreen.tsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const MapaScreen = () => {
  const initialRegion = {
    latitude: -26.8752, // Latitude de São Paulo
    longitude: -52.4077, // Longitude de São Paulo
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
      >
        <Marker
          coordinate={{ latitude: -26.8752, longitude: -52.4077 }}
          title="Encontro"
          description="Descrição do encontro"
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});

export default MapaScreen;