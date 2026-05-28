import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import Componente_01 from './Componente_01';

export default function App() {

  const [etanol, setEtanol] = useState(3.49);
  const [gasolina, setGasolina] = useState(5.59);

  function verificar() {
    const percentual = etanol / gasolina;

    if (percentual < 0.7) {
      alert('Abasteça com ETANOL!');
    } else {
      alert('Abasteça com GASOLINA!');
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Álcool ou Gasolina?</Text>

      <Text>Preço do Etanol: R$ {etanol.toFixed(2)}</Text>
      <Button title="+ Etanol" onPress={() => setEtanol(etanol + 0.01)} />
      <Button title="- Etanol" onPress={() => setEtanol(etanol - 0.01)} />

      <Text>Preço da Gasolina: R$ {gasolina.toFixed(2)}</Text>
      <Button title="+ Gasolina" onPress={() => setGasolina(gasolina + 0.01)} />
      <Button title="- Gasolina" onPress={() => setGasolina(gasolina - 0.01)} />

      <Button title="Verificar" onPress={verificar} />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});