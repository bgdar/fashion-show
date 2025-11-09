
import React from 'react';
import {
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
} from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { MaterialIcons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;

const ReportScreen = () => {
  const dataSales = [
    { day: 'Sen', sales: 120 },
    { day: 'Sel', sales: 220 },
    { day: 'Rab', sales: 180 },
    { day: 'Kam', sales: 260 },
    { day: 'Jum', sales: 200 },
    { day: 'Sab', sales: 300 },
    { day: 'Min', sales: 280 },
  ];

  const dataPayment = [
    { name: 'Transfer', population: 45, color: '#04B37F', legendFontColor: '#333', legendFontSize: 12 },
    { name: 'QRIS', population: 35, color: '#3B82F6', legendFontColor: '#333', legendFontSize: 12 },
    { name: 'Cash', population: 20, color: '#F59E0B', legendFontColor: '#333', legendFontSize: 12 },
  ];

  const dataChannel = {
    labels: ['POS Offline', 'Katalog Online'],
    datasets: [{ data: [18, 15] }],
  };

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
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <ThemedView style={styles.headerRow}>
          <View>
            <ThemedText type="title">Fashlytic</ThemedText>
          </View>
          <Image
            source={require('@/assets/images/android-icon-foreground.png')}
            style={styles.avatar}
          />
        </ThemedView>

        {/* Filter Tabs */}
        <View style={styles.tabs}>
          {['Hari', 'Minggu', 'Bulan', 'Custom'].map((tab, i) => (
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

        {/* Statistik Cards */}
        <View style={styles.statsGrid}>
          {[
            { label: 'Omzet', value: 'Rp 1.240.000', desc: '+10% vs periode lalu' },
            { label: 'Jumlah Transaksi', value: '38', desc: '+5 transaksi' },
            { label: 'AOV', value: 'Rp 32.600', desc: '+2% vs bulan lalu' },
            { label: 'Refund', value: 'Rp 80.000', desc: '-3% vs sebelumnya' },
            { label: 'COGS (Estimasi)', value: 'Rp 720.000', desc: '+4% vs periode lalu' },
            { label: 'Laba Kotor', value: 'Rp 520.000', desc: '+12% vs periode lalu' },
          ].map((item, i) => (
            <View key={i} style={styles.card}>
              <ThemedText style={styles.cardLabel}>{item.label}</ThemedText>
              <ThemedText style={styles.cardValue}>{item.value}</ThemedText>
              <ThemedText style={styles.cardDesc}>{item.desc}</ThemedText>
            </View>
          ))}
        </View>

        {/* Grafik Omzet */}
        <ThemedView style={styles.cardChart}>
          <ThemedText type="subtitle">Omzet per Hari</ThemedText>
          <LineChart
            data={{
              labels: dataSales.map((d) => d.day),
              datasets: [{ data: dataSales.map((d) => d.sales) }],
            }}
            width={screenWidth - 50}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chartStyle}
          />
        </ThemedView>

        {/* Metode Pembayaran */}
        <ThemedView style={styles.cardChart}>
          <ThemedText type="subtitle">Metode Pembayaran</ThemedText>
          <PieChart
            data={dataPayment}
            width={screenWidth - 50}
            height={200}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
          />
        </ThemedView>

        {/* Penjualan per Kanal */}
        <ThemedView style={styles.cardChart}>
          <ThemedText type="subtitle">Penjualan per Kanal</ThemedText>
          <BarChart
            data={dataChannel}
            width={screenWidth - 50}
            height={220}
            chartConfig={chartConfig}
            style={styles.chartStyle}
          />
        </ThemedView>

        {/* Laporan Standar */}
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Laporan Standar</ThemedText>
          <View style={styles.reportRow}>
            <ReportButton title="Laporan Penjualan" />
            <ReportButton title="Produk Terlaris" />
          </View>
          <View style={styles.reportRow}>
            <ReportButton title="Laporan Pajak" />
            <ReportButton title="Inventori" />
          </View>
        </ThemedView>

        {/* Order Terbaru */}
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Order Terbaru</ThemedText>
          <View style={styles.orderBox}>
            <ThemedText>#001234 — <ThemedText style={{ color: '#04B37F' }}>Paid</ThemedText></ThemedText>
            <ThemedText>26 Sep, 15:43 · FOD · Cash</ThemedText>
            <ThemedText>Hijau Vaal Square × 2, Kemeja Flanel × 1</ThemedText>
            <ThemedText>Rp 310.000</ThemedText>
          </View>

          <View style={styles.orderBox}>
            <ThemedText>#001235 — <ThemedText style={{ color: '#F59E0B' }}>Pending</ThemedText></ThemedText>
            <ThemedText>26 Sep, 15:45 · Online · QRIS</ThemedText>
            <ThemedText>Kaos Basic Oversize × 3</ThemedText>
            <ThemedText>Rp 225.000</ThemedText>
          </View>
        </ThemedView>
      </ScrollView>
    </ParallaxScrollView>
  );
};

const ReportButton = ({ title }: { title: string }) => (
  <TouchableOpacity style={styles.reportButton}>
    <MaterialIcons name="file-download" size={18} color="#fff" />
    <ThemedText style={styles.reportButtonText}>{title}</ThemedText>
  </TouchableOpacity>
);

// config untuk crat chart speerti BarChart atai PieChart
const chartConfig = {
  backgroundGradientFrom: '#fff',
  backgroundGradientTo: '#fff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(4, 179, 127, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
};

export default ReportScreen;

const styles = StyleSheet.create({
  reactLogo: { height: 150, width: 150, position: 'absolute', bottom: 0, right: 0 },
  container: { padding: 16, paddingBottom: 100 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  avatar: { width: 36, height: 36, borderRadius: 18 },
  tabs: { flexDirection: 'row', marginVertical: 12 },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#EDEDED',
    marginRight: 8,
  },
  tabActive: { backgroundColor: '#04B37F' },
  tabText: { color: '#555' },
  tabTextActive: { color: '#fff' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardLabel: { fontSize: 12, color: '#777' },
  cardValue: { fontWeight: '700', fontSize: 16 },
  cardDesc: { color: '#04B37F', fontSize: 12 },
  cardChart: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
  },
  chartStyle: { marginVertical: 8, borderRadius: 16 },
  reportRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  reportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#04B37F',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    width: '48%',
  },
  reportButtonText: { color: '#fff', marginLeft: 6, fontSize: 12 },
  orderBox: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingTop: 6,
  },
});
