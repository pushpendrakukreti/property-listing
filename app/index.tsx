// import { Text } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/(root)/(tabs)" />
  // return (
  //   <SafeAreaView>
  //     <Text>Hello World!</Text>
  //   </SafeAreaView>
  // );
}
