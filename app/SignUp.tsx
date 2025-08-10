import Button from "@/components/core/Button";
import Input from "@/components/core/Input";
import axiosInstance from "@/config/axiosConfig";
import { useTheme } from "@/context/ThemeContext";
import { isAxiosError } from "axios";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const SignUp = () => {
  const { currentTheme } = useTheme();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccsessMessage] = useState("");

  const handleChange = (key: string, value: string) => {
    setData({ ...data, [key]: value });
  };

  const resetForm = () => {
    setData({
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    });
  };

  const handleSignup = async () => {
    setLoading(true);
    setErrors({
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    });

    try {
      await axiosInstance.post("/api/register", data);
      setSuccsessMessage(
        "Account created successfully! please check your email to verify your account"
      );
      resetForm();
    } catch (error) {
      if (isAxiosError(error)) {
        const responseData = error.response?.data;
        if (responseData) {
          setErrors(error?.response?.data?.errors);
        } else if (responseData?.message) {
          Alert.alert("Error", "An unexpected error occurred");
        }
      } else {
        console.log(error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0} // adjust as needed
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            padding: 20,
            backgroundColor: currentTheme === "dark" ? "#111827" : "#F9FAFB",
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="items-center mb-8">
            <Image
              source={require("../assets/images/landing.png")}
              className="w-32 h-32"
              resizeMode="contain"
            />
            <Text
              className={`text-2xl font-bold mt-4 ${
                currentTheme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Imaginary
            </Text>
            <Text
              className={`text-2xl font-bold mt-4 ${
                currentTheme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Sign Up
            </Text>

            {!!successMessage && (
              <Text className="bg-emerald-600 text-white rounded-lg py-3 px-4 mb-4 text-center">
                {successMessage}
              </Text>
            )}
          </View>

          <Input
            placeholder="Name"
            value={data.name}
            onChangeText={(value) => handleChange("name", value)}
            error={errors.name}
          />
          <Input
            placeholder="Email"
            value={data.email}
            onChangeText={(value) => handleChange("email", value)}
            error={errors.email}
          />
          <Input
            placeholder="Password"
            value={data.password}
            onChangeText={(value) => handleChange("password", value)}
            secureTextEntry
            error={errors.password}
          />
          <Input
            placeholder="Confirm Password"
            value={data.password_confirmation}
            onChangeText={(value) =>
              handleChange("password_confirmation", value)
            }
            secureTextEntry
            error={errors.password_confirmation}
          />

          <Button
            className="w-full bg-primary mb-4"
            onPress={handleSignup}
            loading={loading}
            disabled={loading}
          >
            <View className="flex-row items-center justify-center">
              {loading && (
                <ActivityIndicator
                  size="small"
                  color="#ffffff"
                  className="mr-3"
                />
              )}
              <Text className="text-white text-center">Sign Up</Text>
            </View>
          </Button>

          <Text
            className={`text-lg mt-5 ${
              currentTheme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Already have an account?{" "}
            <Link href="/SignIn">
              <Text className="text-primary">Sign In</Text>
            </Link>
          </Text>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default SignUp;
