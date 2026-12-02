// import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
import { ClerkProvider } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { Slot } from "expo-router";
import "../global.css";

// const properties = [
//   {
//     id: "1",
//     title: "Modern Villa",
//     city: "Dubai",
//     price: 2500000,
//   },
//   {
//     id: "2",
//     title: "Sea View Flat",
//     city: "Mumbai",
//     price: 18500000,
//   },
//   {
//     id: "3",
//     title: "Luxury Penthouse",
//     city: "Delhi",
//     price: 32000000,
//   },
//   {
//     id: "4",
//     title: "Studio Apartment",
//     city: "Bangalore",
//     price: 5500000,
//   },
//   {
//     id: "5",
//     title: "Garden View Flat",
//     city: "Pune",
//     price: 8500000,
//   },
//   {
//     id: "6",
//     title: "Duplex House",
//     city: "Hyderabad",
//     price: 14500000,
//   },
//   {
//     id: "7",
//     title: "Beachfront Villa",
//     city: "Goa",
//     price: 28000000,
//   },
//   {
//     id: "8",
//     title: "Lake View Apartment",
//     city: "Udaipur",
//     price: 12000000,
//   },
//   {
//     id: "9",
//     title: "Contemporary Townhouse",
//     city: "Chandigarh",
//     price: 16500000,
//   },
//   {
//     id: "10",
//     title: "Mountain View Cottage",
//     city: "Manali",
//     price: 9500000,
//   },
// ];

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <Slot />
    </ClerkProvider>
    // <SafeAreaView className="bg-white p-4">
    //   <View style={{ padding: 16 }}>
    //     <Text>Hello World!</Text>
    //     <TextInput placeholder="Search City" placeholderTextColor="#999" style={{
    //       borderWidth: 1,
    //       borderColor: "#ddd",
    //       borderRadius: 8,
    //       padding: 10,
    //       marginTop: 12
    //     }} />
    //     <TouchableOpacity onPress={() => alert("Searching!")} style={{ backgroundColor: "#2563EB", padding: 12, borderRadius: 8, marginTop: 10, alignItems: "center" }}>
    //       <Text style={{ color: "#fff", fontWeight: "bold" }}>Search</Text>
    //     </TouchableOpacity>
    //   </View>

    //   <FlatList data={properties} keyExtractor={(item) => item.id}
    //     contentContainerStyle={{ padding: 16 }}
    //     renderItem={({ item }) => (
    //       <View
    //         style={{
    //           backgroundColor: "#f9f9f9",
    //           padding: 12,
    //           borderRadius: 10,
    //           marginBottom: 10,
    //         }}>
    //         <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
    //         <Text style={{ color: "#666" }}>{item.city}</Text>
    //         <Text style={{ color: "#2563EB" }}>{item.price}</Text>
    //       </View>
    //     )}
    //   />
    // </SafeAreaView>
  );
}
