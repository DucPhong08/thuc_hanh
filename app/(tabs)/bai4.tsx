import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function Bai4() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    if (!task.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập công việc!");
      return;
    }
    setTasks([...tasks, task]);
    setTask("");
  };

  const removeTask = (index: number) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Text style={styles.title}>To-Do App</Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập công việc..."
            placeholderTextColor="#aaa"
            value={task}
            onChangeText={setTask}
          />

          <TouchableOpacity style={styles.button} onPress={addTask}>
            <Text style={styles.buttonText}>Thêm việc</Text>
          </TouchableOpacity>

          <FlatList
            style={{ marginTop: 20 }}
            data={tasks}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item, index }) => (
              <TouchableOpacity
                onPress={() => removeTask(index)}
                style={styles.itemContainer}
              >
                <Text style={styles.item}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#121212",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#555",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
    fontSize: 16,
    backgroundColor: "#1f1f1f",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#1DB954",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  itemContainer: {
    backgroundColor: "#1e1e1e",
    borderRadius: 8,
    marginVertical: 5,
    padding: 10,
  },
  item: {
    fontSize: 16,
    color: "#fff",
  },
});
