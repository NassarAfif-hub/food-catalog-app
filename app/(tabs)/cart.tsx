import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../data/foods';

export default function CartScreen() {
  const router = useRouter();
  const { items, increaseQty, decreaseQty, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Keranjang Masih Kosong</Text>
        <Text style={styles.emptySub}>Yuk, pilih makanan favoritmu di katalog!</Text>
        <TouchableOpacity style={styles.browseBtn} onPress={() => router.push('/(tabs)/catalog')}>
          <Text style={styles.browseBtnText}>Lihat Katalog</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.food.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.info}>
              <Text style={styles.name}>{item.food.name}</Text>
              <Text style={styles.price}>{formatRupiah(item.food.price)} / porsi</Text>
              <Text style={styles.subtotal}>
                Subtotal: {formatRupiah(item.food.price * item.quantity)}
              </Text>
            </View>

            <View style={styles.actions}>
              <View style={styles.qtyRow}>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQty(item.food.id)}>
                  <Text style={styles.qtyBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => increaseQty(item.food.id)}>
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => removeFromCart(item.food.id)}>
                <Text style={styles.deleteText}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Pembayaran</Text>
          <Text style={styles.totalValue}>{formatRupiah(totalPrice)}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn} onPress={() => router.push('/checkout')}>
          <Text style={styles.checkoutBtnText}>Lanjut ke Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 6 },
  emptySub: { fontSize: 14, color: '#6B7280', marginBottom: 20 },
  browseBtn: { backgroundColor: '#EA580C', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  browseBtnText: { color: '#FFFFFF', fontWeight: 'bold' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 14,
    borderRadius: 12,
    justifyContent: 'space-between',
    elevation: 1,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  price: { fontSize: 13, color: '#6B7280', marginVertical: 2 },
  subtotal: { fontSize: 14, fontWeight: '700', color: '#059669', marginTop: 4 },
  actions: { alignItems: 'flex-end', justifyContent: 'space-between' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    backgroundColor: '#F3F4F6',
    width: 30,
    height: 30,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
  qtyText: { fontSize: 16, fontWeight: 'bold' },
  deleteText: { color: '#DC2626', fontSize: 13, fontWeight: '600', marginTop: 8 },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  totalLabel: { fontSize: 16, color: '#374151', fontWeight: '600' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  checkoutBtn: {
    backgroundColor: '#EA580C',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});