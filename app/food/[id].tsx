import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../context/CartContext';
import { FOODS, formatRupiah } from '../../data/foods';

export default function FoodDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  const food = FOODS.find((item) => item.id === id);

  if (!food) {
    return (
      <View style={styles.center}>
        <Text>Data makanan tidak ditemukan.</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(food);
    Alert.alert('Berhasil', `${food.name} telah ditambahkan ke keranjang.`, [
      { text: 'Lanjut Belanja', style: 'cancel' },
      { text: 'Lihat Keranjang', onPress: () => router.push('/(tabs)/cart') },
    ]);
  };

  const handleDirectOrder = () => {
    addToCart(food);
    router.push('/checkout');
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: food.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.category}>{food.category}</Text>
        <Text style={styles.name}>{food.name}</Text>
        <Text style={styles.price}>{formatRupiah(food.price)}</Text>

        <Text style={styles.descLabel}>Deskripsi Menu</Text>
        <Text style={styles.description}>{food.description}</Text>

        <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
          <Text style={styles.cartBtnText}>+ Tambah ke Keranjang</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.orderBtn} onPress={handleDirectOrder}>
          <Text style={styles.orderBtnText}>Pesan Sekarang (Checkout)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Kembali ke Halaman Sebelumnya</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 260 },
  body: { padding: 20 },
  category: { color: '#EA580C', fontWeight: 'bold', fontSize: 13, marginBottom: 4 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 6 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#059669', marginBottom: 16 },
  descLabel: { fontSize: 15, fontWeight: 'bold', color: '#374151', marginBottom: 6 },
  description: { fontSize: 15, color: '#4B5563', lineHeight: 22, marginBottom: 24 },
  cartBtn: {
    backgroundColor: '#EA580C',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  cartBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
  orderBtn: {
    backgroundColor: '#059669',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  orderBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
  backBtn: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  backBtnText: { color: '#374151', fontWeight: '600', fontSize: 14 },
});