import React from 'react';
import { View, StyleSheet } from 'react-native';
import UserHeader from './UserHeader';
import UserDetails from './UserDetails';

// Definimos el tipo de los props que recibe UserProfile
interface UserProfileProps {
  user: {
    nombre: string;
    edad: number;
    ciudad: string;
    ocupacion: string;
  };
}

const UserProfile: React.FC<UserProfileProps> = ({ user }) => {
  return (
    <View style={styles.card}>
      <UserHeader nombre={user.nombre} ocupacion={user.ocupacion} />
      <UserDetails edad={user.edad} ciudad={user.ciudad} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default UserProfile;