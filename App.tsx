import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import UserProfile from './components/UserProfile';

// Arreglo de usuarios (cada uno cumple la misma estructura)
const usuarios = [
  {
    nombre: 'Ana García',
    edad: 28,
    ciudad: 'Madrid',
    ocupacion: 'Diseñadora UI/UX',
  },
  {
    nombre: 'Carlos López',
    edad: 34,
    ciudad: 'Barcelona',
    ocupacion: 'Desarrollador React',
  },
  {
    nombre: 'María Fernández',
    edad: 25,
    ciudad: 'Valencia',
    ocupacion: 'Estudiante',
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {usuarios.map((usuario, index) => (
          <UserProfile key={index} user={usuario} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
});
