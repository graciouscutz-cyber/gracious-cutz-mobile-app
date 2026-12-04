
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#090909'
          },
          headerTintColor: '#D6B45A',
          contentStyle: {
            backgroundColor: '#090909'
          }
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: 'Gracious Cutz' }}
        />
        <Stack.Screen
          name="book"
          options={{ title: 'Book Appointment' }}
        />
        <Stack.Screen
          name="admin"
          options={{ title: 'Admin Dashboard' }}
        />
        <Stack.Screen
          name="my-bookings"
          options={{ title: 'My Bookings' }}
        />
      </Stack>
    </>
  );
}
