import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../context/CartContext';
import { formatRupiah } from '../data/foods';

export default function CheckoutScreen() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleConfirmOrder = () => {
    clearCart();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <View style={styles.successContainer}>
        <Text style={styles.successIcon}>✓</Text>
        <Text style={styles.successTitle}>Pesanan Berhasil Dibuat!</Text>
        <Text style={styles.successDesc}>
          Terima kasih telah memesan di RasaNusantara. Pesananmu sedang disiapkan oleh dapur kami.
        </Text>
        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.homeBtnText}>Kembali ke Beranda</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Ringkasan Pesanan</Text>

      <View style={styles.card}>
        {items.map((item) => (
          <View key={item.food.id} style={styles.row}>
            <Text style={styles.itemText}>
              {item.food.name} x{item.quantity}
            </Text>
            <Text style={styles.itemPrice}>
              {formatRupiah(item.food.price * item.quantity)}
            </Text>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total Harga Pesanan</Text>
          <Text style={styles.totalValue}>{formatRupiah(totalPrice)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirmOrder}>
        <Text style={styles.confirmBtnText}>Konfirmasi & Buat Pesanan</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16 },
  header: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  itemText: { fontSize: 15, color: '#374151', flex: 1 },
  itemPrice: { fontSize: 15, fontWeight: '600', color: '#111827' },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 10 },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#059669' },
  confirmBtn: {
    backgroundColor: '#059669',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  confirmBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  successIcon: {
    fontSize: 48,
    color: '#FFFFFF',
    backgroundColor: '#059669',
    width: 80,
    height: 80,
    textAlign: 'center',
    lineHeight: 80,
    borderRadius: 40,
    marginBottom: 20,
    overflow: 'hidden',
  },
  successTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 8 },
  successDesc: { fontSize: 15, color: '#4B5563', textAlign: 'center', marginBottom: 24, lineHeight: 22 },
  homeBtn: {
    backgroundColor: '#EA580C',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 10,
  },
  homeBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
});