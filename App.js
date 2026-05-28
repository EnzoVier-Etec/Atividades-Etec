import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button } from 'react-native';
import Componente_01 from '.Compenente_01';

import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, TouchableOpacity } from 'react-native';
import Componente_01 from './Componente_01';

export default function App() {

  const [etanol, setEtanol] = useState(3.49);
  const [gasolina, setGasolina] = useState(5.59);
  const [resultado, setResultado] = useState(null);

  function verificar() {
    const percentual = etanol / gasolina;

    if (percentual < 0.7) {
      setResultado({
        fuel: 'ETANOL',
        message: `O etanol está custando ${(percentual * 100).toFixed(1)}% da gasolina.`,
      });
    } else {
      setResultado({
        fuel: 'GASOLINA',
        message: `O etanol está custando ${(percentual * 100).toFixed(1)}% da gasolina. Não compensa.`,
      });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Álcool ou Gasolina?</Text>

      <Image
        source={{ uri: 'Posto Shell.png'}}
        style={styles.imagem}
      />

      {/* Controle do Etanol */}
      <Text style={styles.label}>Preço do Etanol (R$):</Text>
      <View style={styles.controle}>
        <TouchableOpacity style={styles.botao} onPress={() => setEtanol(v => parseFloat((v - 0.01).toFixed(2)))}>
          <Text style={styles.botaoTexto}>-</Text>
        </TouchableOpacity>

        <Text style={styles.valor}>R$ {etanol.toFixed(2)}</Text>

        <TouchableOpacity style={styles.botao} onPress={() => setEtanol(v => parseFloat((v + 0.01).toFixed(2)))}>
          <Text style={styles.botaoTexto}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Controle da Gasolina */}
      <Text style={styles.label}>Preço da Gasolina (R$):</Text>
      <View style={styles.controle}>
        <TouchableOpacity style={styles.botao} onPress={() => setGasolina(v => parseFloat((v - 0.01).toFixed(2)))}>
          <Text style={styles.botaoTexto}>-</Text>
        </TouchableOpacity>

        <Text style={styles.valor}>R$ {gasolina.toFixed(2)}</Text>

        <TouchableOpacity style={styles.botao} onPress={() => setGasolina(v => parseFloat((v + 0.01).toFixed(2)))}>
          <Text style={styles.botaoTexto}>+</Text>
        </TouchableOpacity>
      </View>

      <Button title="Verificar Vantagem" onPress={verificar} />

      {resultado && (
        <Componente_01
          fuel={resultado.fuel}
          message={resultado.message}
        />
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: 'white',
    backgroundColor: 'red',
  },
  imagem: {
    width: 150,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  controle: {
    flexDirection: 'row',      // coloca os 3 elementos lado a lado
    alignItems: 'center',
    marginBottom: 16,
  },
  botao: {
    backgroundColor: 'red',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoTexto: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  valor: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,      // espaço entre os botões e o valor
  },
});