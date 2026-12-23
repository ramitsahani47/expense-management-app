import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Alert, TouchableOpacity, ScrollView } from "react-native";
import { useExpenses } from "../store/ExpenseContext";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import CustomButton from "../components/CustomButton";

const CATEGORY_CHIPS = [
  { name: "Food", icon: "fast-food", color: "#FF7D00", bgColor: "#FFF5EC" },
  { name: "Travel", icon: "car", color: "#3B82F6", bgColor: "#EEF2F6" },
  { name: "Entertainment", icon: "film", color: "#A855F7", bgColor: "#FAF5FF" },
  { name: "Shopping", icon: "cart", color: "#EC4899", bgColor: "#FDF2F8" },
  { name: "Bills", icon: "card", color: "#10B981", bgColor: "#ECFDF5" }
];

export default function AddExpenseScreen() {
  const { addExpense } = useExpenses();
  const navigation = useNavigation();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food"); // Default to Food

  const [titleFocused, setTitleFocused] = useState(false);
  const [amountFocused, setAmountFocused] = useState(false);

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Error", "Please enter an expense title.");
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert("Error", "Please enter a valid amount greater than 0.");
      return;
    }

    if (!category) {
      Alert.alert("Error", "Please select a category.");
      return;
    }

    addExpense({
      title: title.trim(),
      amount: parsedAmount,
      category,
    });

    Alert.alert("Success", "Expense Added Successfully", [
      { text: "OK", onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.titleLabel}>Add New Expense</Text>
      <Text style={styles.subtitleLabel}>Log your transaction details below</Text>

      {/* Title Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Title</Text>
        <TextInput
          placeholder="What did you buy?"
          placeholderTextColor="#94A3B8"
          value={title}
          onChangeText={setTitle}
          onFocus={() => setTitleFocused(true)}
          onBlur={() => setTitleFocused(false)}
          style={[styles.input, titleFocused && styles.inputFocused]}
        />
      </View>

      {/* Amount Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Amount (₹)</Text>
        <View style={styles.amountInputWrapper}>
          <Text style={styles.currencyPrefix}>₹</Text>
          <TextInput
            placeholder="0.00"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            onFocus={() => setAmountFocused(true)}
            onBlur={() => setAmountFocused(false)}
            style={[styles.amountInput, amountFocused && styles.inputFocused]}
          />
        </View>
      </View>

      {/* Category Selection */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Category</Text>
        <View style={styles.chipsContainer}>
          {CATEGORY_CHIPS.map((item) => {
            const isSelected = category === item.name;
            return (
              <TouchableOpacity
                key={item.name}
                activeOpacity={0.8}
                onPress={() => setCategory(item.name)}
                style={[
                  styles.chip,
                  isSelected
                    ? { backgroundColor: item.color, borderColor: item.color }
                    : { backgroundColor: "#fff", borderColor: "#E2E8F0" }
                ]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={16}
                  color={isSelected ? "#fff" : item.color}
                  style={styles.chipIcon}
                />
                <Text
                  style={[
                    styles.chipText,
                    isSelected ? styles.chipTextSelected : { color: "#475569" }
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonRow}>
        <View style={styles.buttonWrapper}>
          <CustomButton
            title="Cancel"
            variant="outline"
            onPress={() => navigation.goBack()}
          />
        </View>
        <View style={styles.buttonWrapper}>
          <CustomButton
            title="Save"
            variant="primary"
            icon="checkmark-circle"
            onPress={handleSave}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  content: {
    padding: 24,
  },
  titleLabel: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F172A",
  },
  subtitleLabel: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    fontSize: 15,
    color: "#0F172A",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  amountInputWrapper: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
  },
  currencyPrefix: {
    position: "absolute",
    left: 16,
    zIndex: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#475569",
  },
  amountInput: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    paddingVertical: 12,
    paddingLeft: 36,
    paddingRight: 16,
    borderRadius: 14,
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    flex: 1,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  inputFocused: {
    borderColor: "#6366F1",
    shadowColor: "#6366F1",
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  chipIcon: {
    marginRight: 6,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
  },
  chipTextSelected: {
    color: "#fff",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    gap: 12,
  },
  buttonWrapper: {
    flex: 1,
  },
});