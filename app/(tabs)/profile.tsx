import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>NA</Text>
        </View>
        <Text style={styles.name}>Nassar Afif</Text>
        <Text style={styles.email}>nassar.afif@student.stikompoltek.ac.id</Text>
        <Text style={styles.bio}>
          Mahasiswa Teknik Informatika (NRP 14524020) • Pecinta Kuliner Nusantara
        </Text>
      </View>

      <View style={styles.menuCard}>
        <Text style={styles.menuHeader}>Pengaturan & Informasi</Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Alamat Pengiriman', 'Kota Cirebon, Jawa Barat')}
        >
          <Text style={styles.menuText}>Alamat Tersimpan</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Notifikasi', 'Notifikasi promo dan status pesanan aktif.')}
        >
          <Text style={styles.menuText}>Pengaturan Notifikasi</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuItem, { borderBottomWidth: 0 }]}
          onPress={() =>
            Alert.alert('Tentang Aplikasi', 'RasaNusantara v1.0.0\nTugas PTM 7 Pemrograman Visual')
          }
        >
          <Text style={styles.menuText}>Tentang Aplikasi</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16 },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#9400D3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: { color: '#FFFFFF', fontSize: 26, fontWeight: 'bold' },
  name: { fontSize: 19, fontWeight: 'bold', color: '#111827' },
  email: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  bio: { fontSize: 13, color: '#4B5563', marginTop: 8, textAlign: 'center' },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
  },
  menuHeader: { fontSize: 15, fontWeight: 'bold', color: '#374151', marginBottom: 10 },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },
  menuText: { fontSize: 15, color: '#1F2937' },
  arrow: { fontSize: 18, color: '#9CA3AF' },
});