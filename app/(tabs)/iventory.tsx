
import React from "react";
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  variants: { color: string; size: string; stock: number }[];
  image: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Kaos Basic Oversize",
    sku: "KAOS-BSC",
    price: 85000,
    image: "https://via.placeholder.com/80",
    variants: [
      { color: "Hitam", size: "L", stock: 3 },
      { color: "Putih", size: "M", stock: 8 },
      { color: "Navy", size: "S", stock: 0 },
    ],
  },
  {
    id: "2",
    name: "Kemeja Flanel",
    sku: "FLN-REG",
    price: 120000,
    image: "https://via.placeholder.com/80",
    variants: [
      { color: "Navy", size: "L", stock: 5 },
      { color: "Merah", size: "M", stock: 2 },
    ],
  },
  {
    id: "3",
    name: "Hijab Voal Square",
    sku: "HJB-VL",
    price: 45000,
    image: "https://via.placeholder.com/80",
    variants: [
      { color: "Cream", size: "15", stock: 15 },
      { color: "Dusty Pink", size: "12", stock: 12 },
    ],
  },
  {
    id: "4",
    name: "Celana Chino Slim",
    sku: "CHN-SLM",
    price: 175000,
    image: "https://via.placeholder.com/80",
    variants: [
      { color: "Khaki", size: "32", stock: 1 },
      { color: "Navy", size: "30", stock: 6 },
    ],
  },
];

export default function Inventory()  {
  return (
    <View style={{ flex: 1, backgroundColor: "#F8F9FA" }}>
      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: "600", color: "#0A0A0A" }}>Inventori</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name="notifications-outline" size={22} color="#0A0A0A" style={{ marginRight: 12 }} />
          <Image
            source={{ uri: "https://via.placeholder.com/32" }}
            style={{ width: 32, height: 32, borderRadius: 16 }}
          />
        </View>
      </View>

      {/* Search bar */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "white",
          marginHorizontal: 16,
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 8,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <Ionicons name="search-outline" size={20} color="#666" />
        <TextInput
          placeholder="Cari nama / SKU / scan barcode"
          style={{ flex: 1, marginLeft: 8, fontSize: 14 }}
        />
        <MaterialIcons name="qr-code-scanner" size={20} color="#666" />
      </View>

      {/* Filter */}
      <View style={{ flexDirection: "row", justifyContent: "center", marginVertical: 12 }}>
        <View style={{ backgroundColor: "#E9F7EF", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, marginHorizontal: 4 }}>
          <Text style={{ color: "#27AE60", fontSize: 13 }}>Semua</Text>
        </View>
        <View style={{ backgroundColor: "#FFF5E5", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, marginHorizontal: 4 }}>
          <Text style={{ color: "#F39C12", fontSize: 13 }}>Best Seller</Text>
        </View>
        <View style={{ backgroundColor: "#FDEDEC", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, marginHorizontal: 4 }}>
          <Text style={{ color: "#E74C3C", fontSize: 13 }}>Low Stock</Text>
        </View>
      </View>

      {/* Summary */}
      <View style={{ flexDirection: "row", justifyContent: "space-around", marginBottom: 8 }}>
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 16, fontWeight: "600" }}>156</Text>
          <Text style={{ fontSize: 12, color: "#666" }}>Total Produk</Text>
        </View>
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#E67E22" }}>12</Text>
          <Text style={{ fontSize: 12, color: "#666" }}>Low Stock</Text>
        </View>
      </View>

      {/* Product list */}
      <ScrollView style={{ flex: 1 }}>
        {products.map((item) => (
          <View
            key={item.id}
            style={{
              backgroundColor: "white",
              marginHorizontal: 16,
              marginBottom: 12,
              borderRadius: 12,
              padding: 12,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <View style={{ flexDirection: "row" }}>
              <Image source={{ uri: item.image }} style={{ width: 60, height: 60, borderRadius: 8, marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "600", fontSize: 14 }}>{item.name}</Text>
                <Text style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>{item.sku}</Text>
                <Text style={{ color: "#27AE60", fontWeight: "700", fontSize: 14 }}>
                  Rp{item.price.toLocaleString("id-ID")}
                </Text>
                <View style={{ marginTop: 6 }}>
                  {item.variants.map((v, idx) => (
                    <Text key={idx} style={{ fontSize: 12, color: "#444" }}>
                      {v.color} / {v.size}{" "}
                      <Text style={{ color: v.stock === 0 ? "#E74C3C" : "#27AE60" }}>Stok {v.stock}</Text>
                    </Text>
                  ))}
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={{
          position: "absolute",
          bottom: 80,
          right: 20,
          backgroundColor: "#16A085",
          borderRadius: 28,
          width: 56,
          height: 56,
          alignItems: "center",
          justifyContent: "center",
          elevation: 5,
        }}
      >
        <Ionicons name="add" size={28} color="#FFF" />
      </TouchableOpacity>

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
        <Ionicons name="cube-outline" size={22} color="#16A085" />
        <Ionicons name="cart-outline" size={22} color="#999" />
        <Ionicons name="stats-chart-outline" size={22} color="#999" />
      </View>
    </View>
  );
};

