import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack
        id={undefined}
        screenOptions={{
          headerStyle: { backgroundColor: '#121212' },
          headerTintColor: '#E6C27A',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="food/[id]" options={{ title: 'Detail Makanan' }} />
        <Stack.Screen name="checkout" options={{ title: 'Konfirmasi Pesanan' }} />
      </Stack>
    </CartProvider>
  );
}