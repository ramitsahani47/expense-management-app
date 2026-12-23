import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface SummaryCardProps {
  total: number;
  itemCount?: number;
}

export default function SummaryCard({ total, itemCount = 0 }: SummaryCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.cardHeader}>
        <View style={styles.labelContainer}>
          <Text style={styles.label}>Total Spending</Text>
          <Text style={styles.subLabel}>Active budget</Text>
        </View>
        <View style={styles.iconContainer}>
          <Ionicons name="wallet-outline" size={24} color="#fff" />
        </View>
      </View>
      
      <View style={styles.amountRow}>
        <Text style={styles.currencySymbol}>₹</Text>
        <Text style={styles.amount}>{total.toLocaleString("en-IN")}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {itemCount} {itemCount === 1 ? "expense" : "expenses"} logged
        </Text>
        <View style={styles.badge}>
          <Ionicons name="ellipse" size={8} color="#10B981" style={styles.pulseDot} />
          <Text style={styles.badgeText}>Live</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#6366F1", // Sleek modern indigo
    padding: 24,
    borderRadius: 24,
    marginBottom: 24,
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  labelContainer: {
    flexDirection: "column",
  },
  label: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  subLabel: {
    color: "rgba(255, 255, 255, 0.5)",
    fontSize: 10,
    marginTop: 2,
  },
  iconContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.18)",
    padding: 10,
    borderRadius: 14,
  },
  amountRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 16,
  },
  currencySymbol: {
    color: "rgba(255, 255, 255, 0.9)",
    fontSize: 24,
    fontWeight: "600",
    marginRight: 4,
  },
  amount: {
    color: "#fff",
    fontSize: 38,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.15)",
    paddingTop: 16,
  },
  footerText: {
    color: "rgba(255, 255, 255, 0.85)",
    fontSize: 13,
    fontWeight: "500",
  },
  badge: {
    backgroundColor: "rgba(16, 185, 129, 0.18)",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  pulseDot: {
    marginRight: 5,
  },
  badgeText: {
    color: "#34D399",
    fontSize: 11,
    fontWeight: "700",
  },
});