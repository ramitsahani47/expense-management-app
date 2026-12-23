import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  icon?: string;
  variant?: "primary" | "secondary" | "danger" | "outline";
}

export default function CustomButton({ title, onPress, icon, variant = "primary" }: CustomButtonProps) {
  const buttonStyles = [styles.button];
  const textStyles = [styles.text];

  if (variant === "secondary") {
    buttonStyles.push(styles.secondaryButton);
    textStyles.push(styles.secondaryText);
  } else if (variant === "danger") {
    buttonStyles.push(styles.dangerButton);
    textStyles.push(styles.dangerText);
  } else if (variant === "outline") {
    buttonStyles.push(styles.outlineButton);
    textStyles.push(styles.outlineText);
  } else {
    buttonStyles.push(styles.primaryButton);
    textStyles.push(styles.primaryText);
  }

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={buttonStyles}
      onPress={onPress}
    >
      <View style={styles.contentContainer}>
        {icon && (
          <Ionicons
            name={icon as any}
            size={18}
            color={variant === "outline" ? "#4F46E5" : variant === "secondary" ? "#475569" : "#fff"}
            style={styles.icon}
          />
        )}
        <Text style={textStyles}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  contentContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    marginRight: 8,
  },
  primaryButton: {
    backgroundColor: "#4F46E5",
  },
  primaryText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: "#E2E8F0",
  },
  secondaryText: {
    color: "#1E293B",
    fontWeight: "600",
    fontSize: 16,
  },
  dangerButton: {
    backgroundColor: "#EF4444",
  },
  dangerText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: "#4F46E5",
    elevation: 0,
    shadowOpacity: 0,
  },
  outlineText: {
    color: "#4F46E5",
    fontWeight: "600",
    fontSize: 16,
  },
});