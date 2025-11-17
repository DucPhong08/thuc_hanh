import { useState } from "react";
import {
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

interface WeatherData {
  temperature: number;
  windspeed: number;
}

export default function Bai3() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (city.trim() === "") {
      setError("Vui lòng nhập tên thành phố");
      return;
    }

    setError("");
    setWeather(null);
    setLoading(true);

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("Không tìm thấy thành phố");
        setLoading(false);
        return;
      }

      const { latitude, longitude } = geoData.results[0];

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
      const weatherRes = await fetch(weatherUrl);
      const weatherData = await weatherRes.json();

      setWeather(weatherData.current_weather);
    } catch (e) {
      setError("Lỗi khi lấy dữ liệu");
    }

    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Text style={styles.title}>Weather App</Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập tên thành phố..."
            placeholderTextColor="#aaa"
            value={city}
            onChangeText={setCity}
          />

          <TouchableOpacity style={styles.button} onPress={fetchWeather}>
            <Text style={styles.buttonText}>Xem thời tiết</Text>
          </TouchableOpacity>

          {loading && <Text style={styles.loading}>Đang tải…</Text>}
          {error !== "" && <Text style={styles.error}>{error}</Text>}

          {weather && (
            <View style={styles.resultBox}>
              <Text style={styles.result}>
                🌡 Nhiệt độ: {weather.temperature}°C
              </Text>
              <Text style={styles.result}>
                💨 Gió: {weather.windspeed} km/h
              </Text>
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#121212",
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: "#555",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: "#1f1f1f",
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
  loading: {
    color: "#ccc",
    textAlign: "center",
    marginTop: 10,
  },
  error: {
    color: "tomato",
    textAlign: "center",
    marginTop: 10,
  },
  resultBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#1e1e1e",
    borderRadius: 10,
  },
  result: {
    color: "#fff",
    fontSize: 18,
    marginVertical: 4,
  },
});
