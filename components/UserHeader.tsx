import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Props específicas para el header
interface UserHeaderProps {
  nombre: string;
  ocupacion: string;
}

const UserHeader: React.FC<UserHeaderProps> = ({ nombre, ocupacion }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.nombre}>{nombre}</Text>
      <Text style={styles.ocupacion}>{ocupacion}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 8,
  },
  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  ocupacion: {
    fontSize: 16,
    color: '#555',
    fontStyle: 'italic',
  },
});

export default UserHeader;