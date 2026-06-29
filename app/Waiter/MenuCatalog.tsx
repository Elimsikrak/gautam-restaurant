import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useApp } from "../../context/AppContext"; // Ensure this path is correct for your AppContext

import {
  Dimensions,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const COLUMN_WIDTH = (width - 44) / 2;

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: string;
  desc: string;
}

const CATEGORIES: string[] = [
  "Appetizers",
  "Main Course",
  "Combos",
  "Desserts",
  "Fast Food",
  "Breakfast",
  "Drinks",
];

const MENU_DATA: MenuItem[] = [
  {
    id: "1",
    name: "Chicken Wings",
    category: "Appetizers",
    price: "Rs. 450",
    desc: "Crispy fried chicken wings with BBQ sauce",
  },
  {
    id: "2",
    name: "Momo (Chicken)",
    category: "Appetizers",
    price: "Rs. 280",
    desc: "Steamed chicken dumplings",
  },
  {
    id: "3",
    name: "Spring Rolls",
    category: "Appetizers",
    price: "Rs. 350",
    desc: "Vegetable spring rolls served with sweet chili sauce",
  },
  {
    id: "4",
    name: "Momo (Buff)",
    category: "Appetizers",
    price: "Rs. 250",
    desc: "Steamed chicken dumplings",
  },
  {
    id: "5",
    name: "Chicken Biryani",
    category: "Main Course",
    price: "Rs. 450",
    desc: "Aromatic basmati rice with tender chicken",
  },
  {
    id: "6",
    name: "Butter Chicken",
    category: "Main Course",
    price: "Rs. 280",
    desc: "Creamy tomato-based curry with tender chicken",
  },
  {
    id: "7",
    name: "Dal Bhat Set",
    category: "Main Course",
    price: "Rs. 350",
    desc: "Traditional Nepali meal with rice, lentils, and side",
  },
  {
    id: "8",
    name: "C. Chowmein",
    category: "Main Course",
    price: "Rs. 250",
    desc: "Stir-fried noodles with vegetables and chicken",
  },
  {
    id: "9",
    name: "Burger Combo",
    category: "Combos",
    price: "Rs. 650",
    desc: "Burger + Fries + Drink",
  },
  {
    id: "10",
    name: "Family Pack",
    category: "Combos",
    price: "Rs. 1850",
    desc: "Pizza + Wings + 2 Drinks",
  },
  {
    id: "11",
    name: "Gulab Jamun",
    category: "Desserts",
    price: "Rs. 180",
    desc: "Sweet milk dumplings in sugar syrup",
  },
  {
    id: "12",
    name: "Ice Cream",
    category: "Desserts",
    price: "Rs. 200",
    desc: "Vanilla, chocolate, or strawberry flavor",
  },
  {
    id: "13",
    name: "Chicken Burger",
    category: "Fast Food",
    price: "Rs. 420",
    desc: "Grilled chicken patty with cheese and mayo",
  },
  {
    id: "14",
    name: "French Fries",
    category: "Fast Food",
    price: "Rs. 200",
    desc: "Crispy golden fries",
  },
  {
    id: "15",
    name: "Pizza Margherita",
    category: "Fast Food",
    price: "Rs. 750",
    desc: "Classic pizza with tomato sauce and mozzarella",
  },
  {
    id: "16",
    name: "Pancakes",
    category: "Breakfast",
    price: "Rs. 320",
    desc: "Fluffy pancakes with maple syrup",
  },
  {
    id: "17",
    name: "English Breakfast",
    category: "Breakfast",
    price: "Rs. 550",
    desc: "Eggs, sausage, bacon, toast, and baked beans",
  },
  {
    id: "18",
    name: "Mango Lassi",
    category: "Drinks",
    price: "Rs. 450",
    desc: "Mango with curd",
  },
  {
    id: "19",
    name: "Coca Cola",
    category: "Drinks",
    price: "Rs. 280",
    desc: "Coca Cola with ice",
  },
  {
    id: "20",
    name: "Fresh Lime Soda",
    category: "Drinks",
    price: "Rs. 150",
    desc: "Refreshing lime soda",
  },
];

export default function MenuCatalog() {
  const router = useRouter();
  const { addToCart, cart } = useApp();
  const [selectedCategory, setSelectedCategory] =
    useState<string>("Appetizers");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredItems = MENU_DATA.filter((item) => {
    const matchesCategory = item.category === selectedCategory;
    const cleanSearchQuery = searchQuery.trim().toLowerCase();
    const matchesSearch = item.name.toLowerCase().includes(cleanSearchQuery);
    return matchesCategory && matchesSearch;
  });

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E88E5" />

      {/* Header Section from image_f55a01.png */}
      <View style={styles.headerSectionContainer}>
        <View style={styles.headerActionRow}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButtonIcon}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitleText}>Table 1</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.chipRowWrap}>
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  isActive && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(category)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    isActive && styles.categoryChipTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Search Input Bar Element */}
      <View style={styles.searchBarWrapper}>
        <Feather
          name="search"
          size={18}
          color="#94A3B8"
          style={styles.searchIconLens}
        />
        <TextInput
          style={styles.searchInputBox}
          placeholder="Search menu..."
          placeholderTextColor="#94A3B8"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Grid Menu Content */}
      <FlatList
        data={filteredItems}
        numColumns={2}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContentContainer}
        columnWrapperStyle={styles.gridColumnSplitRow}
        renderItem={({ item }) => (
          <View style={styles.foodCardItem}>
            <View style={styles.foodImageEmulationBox}>
              <Ionicons name="restaurant-outline" size={32} color="#94A3B8" />
            </View>

            <View style={styles.cardInfoWrapBlock}>
              <View style={styles.titleBadgeContainerRow}>
                <Text style={styles.foodItemHeadingText} numberOfLines={1}>
                  {item.name}
                </Text>
                <View style={styles.starIconWrapperBox}>
                  <Ionicons name="star" size={10} color="#FFD700" />
                </View>
              </View>
              <Text style={styles.foodCategorySubText}>{item.category}</Text>
              <Text style={styles.foodDescTextTruncate} numberOfLines={2}>
                {item.desc}
              </Text>

              <View style={styles.cardFooterActionSplit}>
                <Text style={styles.foodPriceTagText}>{item.price}</Text>
                <TouchableOpacity
                  style={styles.circlePlusIconButton}
                  activeOpacity={0.7}
                  onPress={() => {
                    addToCart({
                      id: Number(item.id),
                      name: item.name,
                      category: item.category,
                      price: Number(item.price.replace(/[^0-9.]/g, "")),
                      desc: item.desc,
                    });
                  }}
                >
                  <Ionicons name="add" size={18} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      {/* Sticky Bottom Cart Directing back to New Order Section */}
      {totalCartCount > 0 && (
        <TouchableOpacity
          style={styles.stickyCartFooterActionContainer}
          activeOpacity={0.9}
          onPress={() => router.push("/Waiter/OrderCart")}
        >
          <Text style={styles.stickyCartButtonLabelText}>
            Cart ({totalCartCount})
          </Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDF4FC",
  },
  headerSectionContainer: {
    backgroundColor: "#1E88E5",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  headerActionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  backButtonIcon: {
    padding: 4,
  },
  headerTitleText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  chipRowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryChip: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  categoryChipActive: {
    backgroundColor: "#0D47A1",
    borderColor: "#0D47A1",
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
  },
  categoryChipTextActive: {
    color: "#FFFFFF",
  },
  searchBarWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: -14,
    paddingHorizontal: 12,
    height: 44,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIconLens: {
    marginRight: 8,
  },
  searchInputBox: {
    flex: 1,
    fontSize: 14,
    color: "#1E293B",
  },
  gridContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 90,
  },
  gridColumnSplitRow: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
  foodCardItem: {
    width: COLUMN_WIDTH,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  foodImageEmulationBox: {
    height: 100,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  cardInfoWrapBlock: {
    padding: 12,
  },
  titleBadgeContainerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  foodItemHeadingText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E293B",
    flex: 1,
    marginRight: 4,
  },
  starIconWrapperBox: {
    backgroundColor: "#FFFBEB",
    padding: 3,
    borderRadius: 6,
    borderWidth: 0.5,
    borderColor: "#FDE68A",
  },
  foodCategorySubText: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 2,
    marginBottom: 6,
  },
  foodDescTextTruncate: {
    fontSize: 11,
    color: "#64748B",
    lineHeight: 14,
    height: 28,
    marginBottom: 12,
  },
  cardFooterActionSplit: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  foodPriceTagText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2196F3",
  },
  circlePlusIconButton: {
    backgroundColor: "#42A5F5",
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  stickyCartFooterActionContainer: {
    position: "absolute",
    bottom: 16,
    right: 16,
    backgroundColor: "#0D47A1",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  stickyCartButtonLabelText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
});
