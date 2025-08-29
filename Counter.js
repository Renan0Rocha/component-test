import React, { useState } from 'react';
import { Text, View, Pressable } from 'react-native';
import { styles } from '../styles/styles';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.card}>
      <Text style={styles.resultLabel}>Exemplo</Text>
      <Text style={styles.resultValue}>Contador: {count}</Text>

      <View style={styles.row}>
        <Pressable
          onPress={() => setCount((c) => c + 1)}
          style={({ pressed }) => [
            styles.buttonPrimary,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonPrimaryText}>+1</Text>
        </Pressable>

        <Pressable
          onPress={() => setCount(0)}
          style={({ pressed }) => [
            styles.buttonSecondary,
            pressed && styles.buttonSecondaryPressed,
          ]}
        >
          <Text style={styles.buttonSecondaryText}>Resetar</Text>
        </Pressable>
      </View>
    </View>
  );
}
