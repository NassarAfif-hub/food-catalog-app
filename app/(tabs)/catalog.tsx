import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { FOODS, FoodItem, formatRupiah } from '../../data/foods';

export default function CatalogScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFoods = FOODS.filter((food) =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }: { item: FoodItem }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push({ pathname: '/food/[id]', params: { id: item.id } })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price}>{formatRupiah(item.price)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Cari nama makanan atau minuman..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FlatList
        data={filteredFoods}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Menu "{searchQuery}" tidak ditemukan.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16 },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  image: { width: 110, height: 120 },
  content: { flex: 1, padding: 12, justifyContent: 'space-between' },
  category: { fontSize: 11, fontWeight: 'bold', color: '#EA580C' },
  name: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  description: { fontSize: 12, color: '#6B7280', marginVertical: 4 },
  price: { fontSize: 15, fontWeight: 'bold', color: '#059669' },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#6B7280', fontSize: 15 },
});