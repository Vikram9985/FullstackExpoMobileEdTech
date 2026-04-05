import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  StyleSheet,
} from "react-native";

export default function App() {
  const [screen, setScreen] = useState("list");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  //  Fetch Data
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/randomproducts"
      );
      const json = await res.json();
      setProducts(json.data.data);
    } catch (err) {
      alert("Error loading data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  //  Wishlist toggle
  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((i) => i !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  //  Add to cart
  const addToCart = (item) => {
    setCart([...cart, item]);
    alert("Added to Cart 🛒");
  };


  if (screen === "details" && selectedItem) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={() => setScreen("list")}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Image
          source={{ uri: selectedItem.thumbnail }}
          style={styles.detailImage}
        />

        <Text style={styles.title}>{selectedItem.title}</Text>

        <Text style={styles.price}>₹ {selectedItem.price}</Text>

        <Text style={styles.rating}>⭐ {selectedItem.rating}</Text>

        <Text style={styles.desc}>{selectedItem.description}</Text>

        <TouchableOpacity
          style={styles.cartBtn}
          onPress={() => addToCart(selectedItem)}
        >
          <Text style={styles.cartText}>Add to Cart 🛒</Text>
        </TouchableOpacity>
      </View>
    );
  }

  //  LIST SCREEN
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerBox}>
        <Text style={styles.header}>📱 Device Store</Text>
        <Text style={styles.cartCount}>🛒 {cart.length}</Text>
      </View>

      {/* SEARCH */}
      <TextInput
        placeholder="Search devices..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* LIST */}
      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => {
                setSelectedItem(item);
                setScreen("details");
              }}
            >
              <Image source={{ uri: item.thumbnail }} style={styles.image} />

              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>

                <Text numberOfLines={2} style={styles.cardDesc}>
                  {item.description}
                </Text>

                <Text style={styles.price}>₹ {item.price}</Text>

                <Text style={styles.rating}>⭐ {item.rating}</Text>
              </View>

              {/* ❤️ Wishlist */}
              <TouchableOpacity onPress={() => toggleWishlist(item.id)}>
                <Text style={styles.heart}>
                  {wishlist.includes(item.id) ? "❤️" : "🤍"}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

// 🎨 STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#f2f4f7",
  },

  headerBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  header: {
    fontSize: 24,
    fontWeight: "bold",
  },

  cartCount: {
    fontSize: 16,
  },

  search: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginVertical: 10,
    elevation: 2,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 12,
    elevation: 3,
    alignItems: "center",
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10,
  },

  cardTitle: {
    fontWeight: "bold",
    fontSize: 16,
  },

  cardDesc: {
    fontSize: 12,
    color: "gray",
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "green",
    marginTop: 5,
  },

  rating: {
    fontSize: 12,
    color: "#444",
  },

  heart: {
    fontSize: 22,
    marginLeft: 10,
  },

  detailImage: {
    width: "100%",
    height: 250,
    borderRadius: 10,
    marginVertical: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  desc: {
    marginTop: 10,
    fontSize: 14,
    color: "#555",
  },

  back: {
    fontSize: 16,
    color: "blue",
    marginTop:50,
  },

  cartBtn: {
    marginTop: 20,
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  cartText: {
    color: "#fff",
    fontWeight: "bold",
  },
});