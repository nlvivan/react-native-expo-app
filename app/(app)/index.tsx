import Button from "@/components/core/Button";
import { useSession } from "@/context/AuthContext";
import React from "react";
import { Alert, Text, View } from "react-native";

const Main = () => {
  const { user, Signout } = useSession();

  const handleSignOut = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", style: "destructive", onPress: () => Signout() },
      ],
      {
        cancelable: true,
      }
    );
    // }
  };
  console.log(user);
  return (
    <View>
      <Text className="text-gray-300">Welcome, {user?.name}</Text>
      <Button
        onPress={handleSignOut}
        variant="danger"
        className="rounded-2xl shadow-lg"
      >
        <Text className="text-white text-center, font-semibold">Logout</Text>
      </Button>
    </View>
  );
};

export default Main;
