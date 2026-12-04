
import { useState } from 'react';
import {
  ScrollView, Text, TextInput, Pressable
} from 'react-native';

export default function MyBookings() {
  const [phone, setPhone] = useState('');

  return (
    <ScrollView style={{
      flex: 1,
      backgroundColor: '#090909'
    }} contentContainerStyle={{ padding: 22 }}>

      <Text style={{
        color: '#D6B45A',
        fontSize: 26,
        fontWeight: 'bold'
      }}>
        MY BOOKINGS
      </Text>

      <Text style={{
        color: '#aaa',
        marginTop: 12
      }}>
        Enter your phone number to find your appointments.
      </Text>

      <TextInput
        value={phone}
        onChangeText={setPhone}
        placeholder="Your phone number"
        placeholderTextColor="#888"
        keyboardType="phone-pad"
        style={{
          backgroundColor: '#191919',
          color: 'white',
          padding: 16,
          borderRadius: 9,
          marginTop: 22
        }}
      />

      <Pressable
        onPress={() => alert(
          'Booking history will be available after database connection.'
        )}
        style={{
          backgroundColor: '#D6B45A',
          padding: 17,
          borderRadius: 9,
          marginTop: 16
        }}>
        <Text style={{
          color: '#090909',
          fontWeight: 'bold',
          textAlign: 'center'
        }}>
          FIND MY BOOKINGS
        </Text>
      </Pressable>

    </ScrollView>
  );
}
