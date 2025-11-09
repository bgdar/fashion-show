
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { ThemedView } from "@/components/themed-view";

interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  image: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Kaos Basic Oversize",
    sku: "KAOS-BSC",
    price: 85000,
    image: "https://via.placeholder.com/100",
  },
  {
    id: "2",
    name: "Kemeja Flanel",
    sku: "FLN-REG",
    price: 120000,
    image: "https://via.placeholder.com/100",
  },
  {
    id: "3",
    name: "Hijab Voal Square",
    sku: "HJB-VL",
    price: 45000,
    image: "https://via.placeholder.com/100",
  },
  {
    id: "4",
    name: "Celana Chino Slim",
    sku: "CHN-SLM",
    price: 175000,
    image: "https://via.placeholder.com/100",
  },
];

interface CartItem extends Product {
  qty: number;
}

export default function Penjualan() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paid, setPaid] = useState<number>(350000);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const change = paid - subtotal;

  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <ThemedView style={{ flex: 1, backgroundColor: "#F8F9FA" }}>
      {/* Header */}
      <ThemedView
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 16,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "600" }}>Tambah Transaksi</Text>
        <Image
          source={{ uri: "https://via.placeholder.com/32" }}
          style={{ width: 32, height: 32, borderRadius: 16 }}
        />
      </ThemedView>

      <ThemedView
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginBottom: 12,
        }}
      >
        {["Hari ini", "7 hari", "Bulan ini"].map((label, i) => (
          <ThemedView
            key={i}
            style={{
              backgroundColor: i === 0 ? "#E9F7EF" : "#EEE",
              borderRadius: 16,
              paddingHorizontal: 14,
              paddingVertical: 6,
              marginHorizontal: 4,
            }}
          >
            <Text
              style={{
                color: i === 0 ? "#16A085" : "#666",
                fontSize: 13,
                fontWeight: "500",
              }}
            >
              {label}
            </Text>
          </ThemedView>
        ))}
      </ThemedView>

      <ScrollView>
        {/* Cari Produk */}
        <View
          style={{
            backgroundColor: "white",
            marginHorizontal: 16,
            padding: 12,
            borderRadius: 12,
            marginBottom: 16,
          }}
        >
          <TextInput
            placeholder="Cari nama / SKU / scan barcode"
            style={{
              backgroundColor: "#F2F4F5",
              padding: 8,
              borderRadius: 8,
              fontSize: 14,
              marginBottom: 10,
            }}
          />
          <ThemedView style={{ flexDirection: "row", marginBottom: 12 }}>
            <Text
              style={{
                backgroundColor: "#E9F7EF",
                color: "#27AE60",
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 12,
                marginRight: 6,
                fontSize: 12,
              }}
            >
              Semua
            </Text>
            <Text
              style={{
                backgroundColor: "#FFF5E5",
                color: "#F39C12",
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 12,
                marginRight: 6,
                fontSize: 12,
              }}
            >
              Best Seller
            </Text>
            <Text
              style={{
                backgroundColor: "#FDEDEC",
                color: "#E74C3C",
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 12,
                fontSize: 12,
              }}
            >
              Low Stock
            </Text>
          </ThemedView>

          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
            {products.map((item) => (
              <View
                key={item.id}
                style={{
                  width: "48%",
                  backgroundColor: "#FFF",
                  borderRadius: 12,
                  marginBottom: 12,
                  shadowColor: "#000",
                  shadowOpacity: 0.05,
                  shadowRadius: 3,
                  elevation: 1,
                  paddingBottom: 10,
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: "100%", height: 100, borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
                />
                <View style={{ paddingHorizontal: 8 }}>
                  <Text style={{ fontWeight: "600", fontSize: 13 }}>{item.name}</Text>
                  <Text style={{ fontSize: 11, color: "#888" }}>{item.sku}</Text>
                  <Text style={{ color: "#27AE60", fontWeight: "600", fontSize: 13 }}>
                    Rp{item.price.toLocaleString("id-ID")}
                  </Text>
                  <TouchableOpacity
                    onPress={() => addToCart(item)}
                    style={{
                      backgroundColor: "#16A085",
                      paddingVertical: 6,
                      borderRadius: 8,
                      marginTop: 4,
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ color: "#FFF", fontSize: 12 }}>Pilih Varian</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Keranjang */}
        <View
          style={{
            backgroundColor: "#FFF",
            marginHorizontal: 16,
            padding: 12,
            borderRadius: 12,
            marginBottom: 16,
          }}
        >
          <Text style={{ fontWeight: "600", fontSize: 15, marginBottom: 8 }}>
            Keranjang
          </Text>

          {cart.map((item) => (
            <View
              key={item.id}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingVertical: 6,
                borderBottomWidth: 0.5,
                borderColor: "#EEE",
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "500", fontSize: 13 }}>
                  {item.name}
                </Text>
                <Text style={{ fontSize: 12, color: "#777" }}>
                  Rp{item.price.toLocaleString("id-ID")}
                </Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <TouchableOpacity onPress={() => changeQty(item.id, -1)}>
                  <Ionicons name="remove-circle-outline" size={22} color="#16A085" />
                </TouchableOpacity>
                <Text style={{ marginHorizontal: 8, fontWeight: "600" }}>{item.qty}</Text>
                <TouchableOpacity onPress={() => changeQty(item.id, +1)}>
                  <Ionicons name="add-circle-outline" size={22} color="#16A085" />
                </TouchableOpacity>
              </View>
              <Text style={{ width: 70, textAlign: "right" }}>
                Rp{(item.price * item.qty).toLocaleString("id-ID")}
              </Text>
            </View>
          ))}
        </View>

        {/* Ringkasan Pembayaran */}
        <View
          style={{
            backgroundColor: "#FFF",
            marginHorizontal: 16,
            padding: 12,
            borderRadius: 12,
            marginBottom: 24,
          }}
        >
          <Text style={{ fontWeight: "600", fontSize: 15, marginBottom: 8 }}>
            Ringkasan Pembayaran
          </Text>
          <Text>Subtotal: Rp{subtotal.toLocaleString("id-ID")}</Text>
          <Text
            style={{
              fontWeight: "700",
              fontSize: 16,
              marginVertical: 4,
            }}
          >
            Grand Total: Rp{subtotal.toLocaleString("id-ID")}
          </Text>

          {/* Metode Bayar */}
          <View style={{ flexDirection: "row", marginBottom: 10 }}>
            {["Tunai", "QRIS", "Transfer"].map((method, i) => (
              <View
                key={i}
                style={{
                  backgroundColor: "#E9F7EF",
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 12,
                  marginRight: 6,
                }}
              >
                <Text style={{ color: "#27AE60", fontSize: 12 }}>{method}</Text>
              </View>
            ))}
          </View>

          <TextInput
            keyboardType="numeric"
            placeholder="Dibayar"
            value={paid.toString()}
            onChangeText={(v) => setPaid(Number(v) || 0)}
            style={{
              backgroundColor: "#F2F4F5",
              borderRadius: 8,
              padding: 8,
              fontSize: 14,
              marginBottom: 8,
            }}
          />
          <Text>Kembalian: Rp{change.toLocaleString("id-ID")}</Text>

          {/* Tombol aksi */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 12,
            }}
          >
            <TouchableOpacity
              style={{
                backgroundColor: "#16A085",
                flex: 1,
                padding: 10,
                borderRadius: 8,
                marginRight: 6,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#FFF", fontWeight: "600" }}>Simpan & Bayar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                backgroundColor: "#F2F4F5",
                flex: 1,
                padding: 10,
                borderRadius: 8,
                marginLeft: 6,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#555", fontWeight: "600" }}>Simpan Draft</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          paddingVertical: 12,
          borderTopWidth: 1,
          borderColor: "#eee",
          backgroundColor: "#fff",
        }}
      >
        <Ionicons name="grid-outline" size={22} color="#999" />
        <Ionicons name="cube-outline" size={22} color="#999" />
        <Ionicons name="cart-outline" size={22} color="#16A085" />
        <Ionicons name="stats-chart-outline" size={22} color="#999" />
      </View>
    </ThemedView>
  );
};

