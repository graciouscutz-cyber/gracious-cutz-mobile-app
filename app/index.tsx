import { ScrollView, Text, View, Pressable } from 'react-native';

export default function Home() {
  return (
    <ScrollView style={{backgroundColor:'#090909', flex:1}}
      contentContainerStyle={{padding:24}}>

      <Text style={{color:'#D6B45A',fontSize:18,
        fontWeight:'bold',letterSpacing:4}}>
        GRACIOUS CUTZ
      </Text>

      <Text style={{color:'white',fontSize:36,
        fontWeight:'bold',marginTop:35}}>
        Look sharp.{"\n"}Feel confident.
      </Text>

      <Text style={{color:'#aaa',fontSize:16,
        marginTop:15,lineHeight:25}}>
        Professional grooming and clean haircuts.
        Book your next appointment with us.
      </Text>

      <Pressable style={{backgroundColor:'#D6B45A',
        padding:18,borderRadius:10,marginTop:30}}>
        <Text style={{color:'#000',textAlign:'center',
          fontWeight:'bold'}}>
          BOOK AN APPOINTMENT
        </Text>
      </Pressable>

      <View style={{marginTop:40}}>
        <Text style={{color:'#D6B45A',fontSize:22,
          fontWeight:'bold'}}>
          OUR SERVICES
        </Text>

        {['Standard Haircut','Beard Grooming',
        'Kids Haircut','Hair Dye','Braiding & Styling',
        'Home Service'].map(service => (
          <Text key={service} style={{
            color:'white',backgroundColor:'#191919',
            padding:18,marginTop:12,borderRadius:8
          }}>
            {service}
          </Text>
        ))}
      </View>

      <Text style={{color:'#D6B45A',fontSize:18,
        marginTop:35,fontWeight:'bold'}}>
        VISIT OUR SHOP
      </Text>

      <Text style={{color:'white',marginTop:12}}>
        50 INEC Road, Yenagoa, Bayelsa State.
      </Text>

      <Text style={{color:'white',marginTop:8}}>
        Opening hours: 10 AM – 10 PM
      </Text>

    </ScrollView>
  );
}
