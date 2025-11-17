import { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function Bai1() {
  const [text, setText] = useState("");

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <TextInput
            style={styles.input}
            placeholder="Nhập nội dung..."
            placeholderTextColor="#888"
            value={text}
            onChangeText={setText}
          />

          <Text style={styles.output}>
            {text.trim() === "" ? "Chưa có nội dung" : text}
          </Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#121212",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#555",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    color: "#fff",
    backgroundColor: "#1f1f1f",
    marginBottom: 20,
  },
  output: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
  },
});
