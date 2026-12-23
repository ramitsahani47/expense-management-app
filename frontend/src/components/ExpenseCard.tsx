import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Expense } from "../types/expense";
import { useExpenses } from "../store/ExpenseContext";

interface Props {
  expense: Expense;
}

export default function ExpenseCard({ expense }: Props) {
  const { deleteExpense } = useExpenses();
  const details = getCategoryDetails(expense.category);

  return (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <View style={[styles.iconContainer, { backgroundColor: details.bgColor }]}>
          <Ionicons name={details.icon as any} size={22} color={details.color} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>{expense.title}</Text>
          <Text style={styles.category}>{expense.category}</Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.amount}>- ₹{expense.amount.toLocaleString("en-IN")}</Text>
        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.deleteButton}
          onPress={() => deleteExpense(expense.id)}
        >
          <Ionicons name="trash-outline" size={18} color="#EF4444" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const getCategoryDetails = (category: string) => {
  const normalized = category.toLowerCase();
  switch (normalized) {
    case "food":
      return { icon: "fast-food", color: "#FF7D00", bgColor: "#FFF5EC" };
    case "travel":
    case "transport":
      return { icon: "car", color: "#3B82F6", bgColor: "#EEF2F6" };
    case "entertainment":
      return { icon: "film", color: "#A855F7", bgColor: "#FAF5FF" };
    case "shopping":
      return { icon: "cart", color: "#EC4899", bgColor: "#FDF2F8" };
    case "bills":
      return { icon: "card", color: "#10B981", bgColor: "#ECFDF5" };
    default:
      return { icon: "pricetag", color: "#6B7280", bgColor: "#F3F4F6" };
  }
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#1E293B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: "#94A3B8",
    fontWeight: "500",
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  amount: {
    fontSize: 16,
    fontWeight: "800",
    color: "#EF4444",
    marginRight: 12,
  },
  deleteButton: {
    backgroundColor: "#FEF2F2",
    padding: 8,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
