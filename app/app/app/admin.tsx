
import { useState } from 'react';
import {
  ScrollView, Text, View, TextInput,
  Pressable, Alert
} from 'react-native';

export default function Admin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [bookings, setBookings] = useState([
    {
      name: 'Sample Customer',
      service: 'Standard Haircut',
      time: '10:00 AM',
      status: 'Pending'
    }
  ]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#090909' }}
      contentContainerStyle={{ padding: 22 }}
    >
      <Text style={{
        color: '#D6B45A',
        fontSize: 25,
        fontWeight: 'bold'
      }}>
        GRACIOUS CUTZ
      </Text>

      <Text style={{
        color: 'white',
        fontSize: 27,
        fontWeight: 'bold',
        marginTop: 15
      }}>
        Admin Dashboard
      </Text>

      <Text style={{ color: '#aaa', marginTop: 8 }}>
        Manage your barber shop appointments.
      </Text>

      <TextInput
        placeholder="Admin email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{
          backgroundColor: '#191919',
          color: 'white',
          padding: 15,
          borderRadius: 9,
          marginTop: 25
        }}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          backgroundColor: '#191919',
          color: 'white',
          padding: 15,
          borderRadius: 9,
          marginTop: 12
        }}
      />

      <Pressable
        onPress={() => Alert.alert(
          'Demo dashboard',
          'Secure admin login will be connected to the database later.'
        )}
        style={{
          backgroundColor: '#D6B45A',
          padding: 16,
          borderRadius: 9,
          marginTop: 15
        }}
      >
        <Text style={{
          color: '#090909',
          textAlign: 'center',
          fontWeight: 'bold'
        }}>
          ADMIN SIGN IN
        </Text>
      </Pressable>

      <Text style={{
        color: '#D6B45A',
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 35
      }}>
        APPOINTMENTS
      </Text>

      {bookings.map((booking, index) => (
        <View key={index} style={{
          backgroundColor: '#191919',
          padding: 16,
          borderRadius: 10,
          marginTop: 14
        }}>
          <Text style={{
            color: 'white',
            fontSize: 17,
            fontWeight: 'bold'
          }}>
            {booking.name}
          </Text>

          <Text style={{ color: '#ccc', marginTop: 8 }}>
            {booking.service}
          </Text>

          <Text style={{ color: '#ccc', marginTop: 5 }}>
            {booking.time}
          </Text>

          <Text style={{
            color: '#D6B45A',
            marginTop: 8
          }}>
            Status: {booking.status}
          </Text>
        </View>
      ))}

      <Text style={{
        color: '#777',
        marginTop: 25,
        textAlign: 'center'
      }}>
        Gracious Cutz Management
      </Text>
    </ScrollView>
  );
        }
                     
