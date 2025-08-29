import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles/styles';
import Counter from '../components/Counter';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Projeto Base (JS)</Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Starter simples em React Native + Expo.
        </Text>
        <Text style={styles.hint}>
          Substitua por suas telas/funcionalidades (lista, formulário, API, etc.).
        </Text>
      </View>

      <Counter />
    </View>
  );
}
