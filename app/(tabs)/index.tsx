
// import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View, ScrollView, Image } from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

const dataSales = [
  { day: 'Sen', sales: 120 },
  { day: 'Sel', sales: 90 },
  { day: 'Rab', sales: 150 },
  { day: 'Kam', sales: 110 },
  { day: 'Jum', sales: 180 },
  { day: 'Sab', sales: 130 },
  { day: 'Min', sales: 95 },
];

const dataTopProduct = [
  { name: 'Produk A', sales: 80 },
  { name: 'Produk B', sales: 70 },
  { name: 'Produk C', sales: 60 },
  { name: 'Produk D', sales: 45 },
  { name: 'Produk E', sales: 30 },
];

const dataProduct = [
  { name: 'Beras 5kg', stock: 2, incoming: 0, status: 'alert' },
  { name: 'Minyak Goreng', stock: 5, incoming: 3, status: 'warning' },
];

const dataActivities = [
  { id: 1, text: 'Transaksi baru #1234', time: '2m yang lalu', status: 'bg-green-500' },
  { id: 2, text: 'Restok produk Beras 5kg', time: '10m yang lalu', status: 'bg-yellow-500' },
  { id: 3, text: 'Produk Minyak Goreng hampir habis', time: '20m yang lalu', status: 'bg-red-500' },
];

export default function index() {
  return (

    <ScrollView contentContainerStyle={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Dashboard</ThemedText>
      </ThemedView>
      <ThemedView style={styles.tabs}>
        <ThemedText  style={styles.tabActive}>Hari Ini</ThemedText>
        <ThemedText style={styles.tab}>7 Hari</ThemedText>
        <ThemedText style={styles.tab}>Bulan Ini</ThemedText>
      </ThemedView>


      <ThemedView style={styles.statsRow}>
        <View style={styles.card}>
          <ThemedText type="default">Omzet Hari Ini</ThemedText>
          <ThemedText type="title">Rp 320.000</ThemedText>
          <ThemedText style={{ color: '#057E7E' }}>+12% vs kemarin</ThemedText>
        </View>
        <View style={styles.card}>
          <ThemedText type="default">Transaksi Hari Ini</ThemedText>
          <ThemedText type="title">9</ThemedText>
          <ThemedText style={{ color: '#057E7E' }}>+2 transaksi</ThemedText>
        </View>
      </ThemedView>

      {/* Grafik Penjualan */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Penjualan 7 Hari Terakhir</ThemedText>
        <LineChart
          data={{
            labels: dataSales.map((d) => d.day),
            datasets: [{ data: dataSales.map((d) => d.sales) }],
          }}
          width={screenWidth - 50}
          height={220}
          chartConfig={{
            backgroundColor: '#fff',
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            color: () => '#057E7E',
          }}
          style={{ marginVertical: 8, borderRadius: 16 }}
        />
      </ThemedView>

      {/* Top Produk */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Top 5 Produk Terlaris</ThemedText>
        <BarChart
          data={{
            labels: dataTopProduct.map((d) => d.name),
            datasets: [{ data: dataTopProduct.map((d) => d.sales) }],
          }}
          width={screenWidth - 50}
          height={220}
          chartConfig={{
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            color: () => styles.tabActive.color,
          }}
          style={{ borderRadius: 16 }}
        />
      </ThemedView>

      {/* Produk Hampir Habis */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Produk Hampir Habis</ThemedText>
        {dataProduct.map((p, i) => (
          <View key={i} style={styles.productItem}>
            <ThemedText>{p.name}</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#555' }}>
              Sisa: {p.stock} | Antarang: {p.incoming}
            </ThemedText>
          </View>
        ))}
      </ThemedView>

      {/* Aktivitas Terbaru */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Aktivitas Terbaru</ThemedText>
        {dataActivities.map((a) => (
          <View key={a.id} style={styles.activityItem}>
            <View style={[styles.dot, { backgroundColor: a.status.includes('green') ? 'green' : a.status.includes('red') ? 'red' : 'orange' }]} />
            <View>
              <ThemedText>{a.text}</ThemedText>
              <ThemedText style={{ fontSize: 12, color: '#777' }}>{a.time}</ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  header: {
    marginBottom: 8,
  },
  tabs: {
    flexDirection: 'row',
    gap: 16,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingBottom: 8,
  },
  tabActive: {
    color: '#057E7E',
    borderBottomWidth: 2,
    borderColor: '#057E7E',
    paddingBottom: 4,
  },
  tab: {
    color: '#999',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    elevation: 2,
  },
  productItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 6,
  },
  activityItem: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginVertical: 4,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
});

//bawaan react native gak saya matikan karena masih beljar
// export default function Dashboard() {
//   return (
//     <ParallaxScrollView
//       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//       headerImage={
//         <Image
//           source={require('@/assets/images/partial-react-logo.png')}
//           style={styles.reactLogo}
//         />
//       }>
//       <ThemedView style={styles.titleContainer}>
//         <ThemedText type="title">Welcome!</ThemedText>
//         <HelloWave />
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 1: Try it</ThemedText>
//         <ThemedText>
//           Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
//           Press{' '}
//           <ThemedText type="defaultSemiBold">
//             {Platform.select({
//               ios: 'cmd + d',
//               android: 'cmd + m',
//               web: 'F12',
//             })}
//           </ThemedText>{' '}
//           to open developer tools.
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <Link href="/modal">
//           <Link.Trigger>
//             <ThemedText type="subtitle">Step 2: Explore</ThemedText>
//           </Link.Trigger>
//           <Link.Preview />
//           <Link.Menu>
//             <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
//             <Link.MenuAction
//               title="Share"
//               icon="square.and.arrow.up"
//               onPress={() => alert('Share pressed')}
//             />
//             <Link.Menu title="More" icon="ellipsis">
//               <Link.MenuAction
//                 title="Delete"
//                 icon="trash"
//                 destructive
//                 onPress={() => alert('Delete pressed')}
//               />
//             </Link.Menu>
//           </Link.Menu>
//         </Link>
//
//         <ThemedText>
//           {`Tap the Explore tab to learn more about what's included in this starter app.`}
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
//         <ThemedText>
//           {`When you're ready, run `}
//           <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
//           <ThemedText type="defaultSemiBold">app-example</ThemedText>.
//         </ThemedText>
//       </ThemedView>
//     </ParallaxScrollView>
//   );
// }
//
// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   stepContainer: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
// });
