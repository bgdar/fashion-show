
import React from 'react';
import {
  View,
  Image,
  FlatList,
  TouchableOpacity,
  TextInput,
  Dimensions,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { MaterialIcons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;

const products = [
  {
    id: '1',
    name: 'Kaos Basic Oversize',
    sku: 'KAOS-BSC',
    price: 85000,
    stock: 48,
    threshold: 5,
    image: require('@/assets/images/android-icon-foreground.png'),
    active: true,
  },
  {
    id: '2',
    name: 'Kemeja Flanel',
    sku: 'BR-002',
    price: 120000,
    stock: 12,
    threshold: 5,
    image: require('@/assets/images/android-icon-background.png'),
    active: true,
  }, {
    id: '2',
    name: 'Kemeja Flanel',
    sku: 'BR-002',
    price: 120000,
    stock: 12,
    threshold: 5,
    image: require('@/assets/images/android-icon-background.png'),
    active: true,
  }, {
    id: '2',
    name: 'Kemeja Flanel',
    sku: 'BR-002',
    price: 120000,
    stock: 12,
    threshold: 5,
    image: require('@/assets/images/android-icon-background.png'),
    active: true,
  }, {
    id: '2',
    name: 'Kemeja Flanel',
    sku: 'BR-002',
    price: 120000,
    stock: 12,
    threshold: 5,
    image: require('@/assets/images/android-icon-background.png'),
    active: true,
  },
];

const ProductScreen = () => {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F8F9FA', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }
    >
      <ScrollView style={styles.container}>

        <ThemedText type="title">Produk</ThemedText>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={20} color="#888" />
          <TextInput
            placeholder="Cari produk..."
            placeholderTextColor="#888"
            style={styles.searchInput}
          />
        </View>

        {/* Filter Tabs */}
        <View style={styles.tabs}>
          {['Semua', 'Tampil di katalog', 'Habis', 'Low Stock'].map((tab, i) => (
            <ThemedView
              key={i}
              style={[styles.tab, i === 0 && styles.tabActive]}
            >
              <ThemedText style={i === 0 ? styles.tabTextActive : styles.tabText}>
                {tab}
              </ThemedText>
            </ThemedView>
          ))}
        </View>

        {/* Product List */}
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ThemedView style={styles.productCard}>
              <Image source={item.image} style={styles.productImage} />
              <View style={{ flex: 1 }}>
                <ThemedText style={styles.productName}>{item.name}</ThemedText>
                <ThemedText style={styles.sku}>SKU: {item.sku}</ThemedText>
                <ThemedText style={styles.price}>
                  Rp{item.price.toLocaleString('id-ID')}
                </ThemedText>
                <ThemedText style={styles.stock}>
                  Stok: {item.stock} / Ambang: {item.threshold}
                </ThemedText>
              </View>
              <View style={styles.statusContainer}>
                <ThemedView style={styles.statusBadge}>
                  <ThemedText style={styles.statusText}>Aktif</ThemedText>
                </ThemedView>
                <MaterialIcons
                  name="toggle-on"
                  size={32}
                  color={item.active ? '#04B37F' : '#ccc'}
                />
              </View>
            </ThemedView>
          )}
          ListFooterComponent={
            <ThemedText style={styles.footerText}>
              Menampilkan 1–{products.length} dari {products.length} produk
            </ThemedText>
          }
        />

        {/* Floating Button */}
        <TouchableOpacity style={styles.fab}>
          <MaterialIcons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </ScrollView>
    </ParallaxScrollView>
  );
};

export default ProductScreen;

const styles = StyleSheet.create({
  reactLogo: {
    height: 150,
    width: 150,
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  container: {
    padding: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    height: 40,
    color: '#000',
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#EDEDED',
    marginRight: 8,
    marginBottom: 8,
  },
  tabActive: {
    backgroundColor: '#04B37F',
  },
  tabText: { color: '#555' },
  tabTextActive: { color: '#fff' },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  productName: { fontWeight: '600', fontSize: 16 },
  sku: { color: '#777', fontSize: 12, marginTop: 2 },
  price: { fontWeight: '600', fontSize: 14, marginTop: 4 },
  stock: { fontSize: 12, color: '#555' },
  statusContainer: { alignItems: 'center', justifyContent: 'center' },
  statusBadge: {
    backgroundColor: '#D1FAE5',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 4,
  },
  statusText: { color: '#04B37F', fontSize: 12 },
  footerText: {
    textAlign: 'center',
    marginVertical: 16,
    color: '#777',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#04B37F',
    borderRadius: 28,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
});
