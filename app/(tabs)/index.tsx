import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FOODS, formatRupiah } from '../../data/foods';

const CATEGORIES = ['Semua', 'Makanan Utama', 'Minuman', 'Snack'];

export default function HomeScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const recommendedFoods = FOODS.filter((item) =>
    selectedCategory === 'Semua' ? item.isRecommended : item.category === selectedCategory
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="light" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80',
          }}
          style={styles.heroBackground}
          imageStyle={{ opacity: 0.42 }}
        >
          <View style={styles.topBar}>
            <TouchableOpacity onPress={() => router.push('/(tabs)/catalog')}>
              <Ionicons name="menu-outline" size={26} color="#E6C27A" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.topSearchPill}
              onPress={() => router.push('/(tabs)/profile')}
            >
              <Ionicons name="search" size={16} color="#6B7280" />
              <Text style={styles.topSearchText}>Nassar Afif • Member</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/(tabs)/catalog')}>
              <Ionicons name="search-outline" size={24} color="#E6C27A" />
            </TouchableOpacity>
          </View>

          <View style={styles.heroTextContainer}>
            <Text style={styles.premiumLabel}>PREMIUM</Text>
            <Text style={styles.heroTitle}>Rasa{'\n'}Nusantara</Text>
            <Text style={styles.heroDesc}>
              Sajian kuliner pilihan terbaik dengan cita rasa autentik dan bahan berkualitas tinggi.
            </Text>
          </View>

          <View style={styles.heroFooter}>
            <View style={styles.dotsRow}>
              <View style={[styles.dot, styles.dotActive]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>

            <TouchableOpacity
              style={styles.floatingHeroBtn}
              onPress={() => router.push('/(tabs)/catalog')}
            >
              <Ionicons name="ellipsis-horizontal" size={20} color="#121212" />
            </TouchableOpacity>
          </View>
        </ImageBackground>

        <View style={styles.whiteSheet}>
          <View style={styles.searchRow}>
            <TouchableOpacity
              style={styles.searchInputBox}
              onPress={() => router.push('/(tabs)/catalog')}
            >
              <Text style={styles.searchPlaceholder}>Cari menu makanan & minuman...</Text>
              <Ionicons name="search-outline" size={20} color="#121212" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.heartBtn}
              onPress={() => router.push('/(tabs)/cart')}
            >
              <Ionicons name="heart-outline" size={22} color="#121212" />
            </TouchableOpacity>
          </View>

          <View style={styles.menuHeaderRow}>
            <Text style={styles.menuHeading}>Menu</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setSelectedCategory(cat)}
                    style={styles.catTab}
                  >
                    <Text style={[styles.catTabText, isActive && styles.catTabTextActive]}>
                      {cat}
                    </Text>
                    {isActive && <View style={styles.catUnderline} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsScroll}
          >
            {recommendedFoods.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.darkFoodCard}
                onPress={() => router.push({ pathname: '/food/[id]', params: { id: item.id } })}
              >
                <View style={styles.cardImageWrapper}>
                  <Image source={{ uri: item.image }} style={styles.cardImage} />
                  <View style={styles.cardTopBadge}>
                    <Ionicons name="ellipsis-horizontal" size={14} color="#121212" />
                  </View>
                </View>

                <View style={styles.cardBottomInfo}>
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.cardSub} numberOfLines={1}>
                    {item.category}
                  </Text>
                  <Text style={styles.cardPrice}>{formatRupiah(item.price)}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.promoBanner}>
            <View style={styles.promoAvatar}>
              <Text style={styles.promoAvatarText}>NA</Text>
            </View>

            <View style={styles.promoMiddle}>
              <Text style={styles.promoTag}>Spesial Member ★</Text>
              <Text style={styles.promoTitle}>Promo Katalog Hari Ini</Text>
              <Text style={styles.promoSub}>Nikmati pilihan menu favoritmu</Text>
            </View>

            <TouchableOpacity
              style={styles.promoGoldBtn}
              onPress={() => router.push('/(tabs)/catalog')}
            >
              <Text style={styles.promoGoldBtnText}>Pesan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#121212' },
  container: { flex: 1, backgroundColor: '#121212' },
  heroBackground: {
    backgroundColor: '#121212',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 34,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 26,
  },
  topSearchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    width: '62%',
    gap: 8,
  },
  topSearchText: { color: '#4B5563', fontSize: 13, fontWeight: '500' },
  heroTextContainer: { marginBottom: 20 },
  premiumLabel: {
    color: '#E6C27A',
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: '700',
    marginBottom: 6,
  },
  heroTitle: {
    color: '#E6C27A',
    fontSize: 36,
    fontWeight: 'bold',
    lineHeight: 40,
    marginBottom: 10,
  },
  heroDesc: {
    color: '#D1D5DB',
    fontSize: 12,
    lineHeight: 18,
    maxWidth: '75%',
  },
  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dotsRow: { flexDirection: 'row', gap: 6, marginLeft: '38%' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#6B7280' },
  dotActive: { backgroundColor: '#E6C27A', width: 14 },
  floatingHeroBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  whiteSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -18,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  searchInputBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
  },
  searchPlaceholder: { color: '#6B7280', fontSize: 13 },
  heartBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 14,
  },
  menuHeading: { fontSize: 22, fontWeight: 'bold', color: '#121212' },
  catTab: { marginRight: 14, alignItems: 'center', paddingVertical: 4 },
  catTabText: { fontSize: 13, color: '#9CA3AF', fontWeight: '600' },
  catTabTextActive: { color: '#121212', fontWeight: 'bold' },
  catUnderline: {
    height: 2,
    width: '100%',
    backgroundColor: '#D4AF37',
    marginTop: 3,
    borderRadius: 2,
  },
  cardsScroll: { paddingBottom: 8, gap: 14 },
  darkFoodCard: {
    width: 150,
    backgroundColor: '#141414',
    borderRadius: 18,
    overflow: 'hidden',
    elevation: 3,
  },
  cardImageWrapper: { position: 'relative' },
  cardImage: { width: '100%', height: 125 },
  cardTopBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBottomInfo: { padding: 12 },
  cardTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold', marginBottom: 2 },
  cardSub: { color: '#9CA3AF', fontSize: 11, marginBottom: 8 },
  cardPrice: { color: '#E6C27A', fontSize: 15, fontWeight: 'bold' },
  promoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141414',
    borderRadius: 18,
    padding: 14,
    marginTop: 18,
    gap: 12,
  },
  promoAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#262626',
    borderWidth: 1.5,
    borderColor: '#E6C27A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  promoAvatarText: { color: '#E6C27A', fontWeight: 'bold', fontSize: 16 },
  promoMiddle: { flex: 1 },
  promoTag: { color: '#E6C27A', fontSize: 11, fontWeight: '600', marginBottom: 2 },
  promoTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  promoSub: { color: '#9CA3AF', fontSize: 11, marginTop: 2 },
  promoGoldBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  promoGoldBtnText: { color: '#121212', fontWeight: 'bold', fontSize: 12 },
});