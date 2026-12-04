import { useState } from 'react';
import {
  ScrollView, Text, TextInput,
  Pressable, Alert
} from 'react-native';

export default function Book() {
  const [name,setName] = useState('');
  const [phone,setPhone] = useState('');
  const [service,setService] = useState('');
  const [date,setDate] = useState('');
  const [time,setTime] = useState('');

  return (
    <ScrollView style={{backgroundColor:'#090909',flex:1}}
      contentContainerStyle={{padding:22}}>

      <Text style={{color:'#D6B45A',fontSize:27,
        fontWeight:'bold'}}>
        BOOK YOUR CUT
      </Text>

      <Text style={{color:'#aaa',marginTop:10}}>
        Reserve your preferred appointment.
      </Text>

      {[
        ['Full name',name,setName],
        ['Phone number',phone,setPhone],
        ['Service',service,setService],
        ['Date (YYYY-MM-DD)',date,setDate],
        ['Time (e.g. 14:00)',time,setTime]
      ].map(([label,value,setter]:any) => (
        <TextInput
          key={label}
          placeholder={label}
          placeholderTextColor="#888"
          value={value}
          onChangeText={setter}
          style={{
            backgroundColor:'#191919',
            color:'white',
            padding:16,
            borderRadius:9,
            marginTop:18
          }}
        />
      ))}

      <Pressable
        onPress={() => Alert.alert(
          'Booking details',
          'Your booking form is ready. Database connection comes next.'
        )}
        style={{
          backgroundColor:'#D6B45A',
          padding:18,
          borderRadius:9,
          marginTop:25
        }}>
        <Text style={{color:'#000',fontWeight:'bold',
          textAlign:'center'}}>
          SUBMIT BOOKING
        </Text>
      </Pressable>

    </ScrollView>
  );
}
