import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface UserDetailsProps {
  edad: number;
  ciudad: string;
}

const UserDetails: React.FC<UserDetailsProps> = ({ edad, ciudad }) => {
  return (
    <View style={styles.details}>
      <Text>📅 Edad: {edad} años</Text>
      <Text>📍 Ciudad: {ciudad}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  details: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 8,
  },
});

export default UserDetails;