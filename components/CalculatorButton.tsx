import { Pressable, StyleSheet, Text } from "react-native";

type CalculatorButtonProps = {
    label: string;
    onPress: () => void;
    variant?: "default" | "primary" | "danger";
};

export function CalculatorButton({
    label,
    onPress,
    variant = "default",
}: CalculatorButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.keyButton,
                variant === "primary" ? styles.keyPrimary : null,
                variant === "danger" ? styles.keyDanger : null,
                pressed ? styles.keyPressed : null,
            ]}
        >
            <Text style={[styles.keyLabel, variant === "primary" ? styles.keyLabelDark : null]}>
                {label}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    keyButton: {
        flex: 1,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#3A3A3F",
        alignItems: "center",
        justifyContent: "center",
    },
    keyPrimary: {
        backgroundColor: "#F97316",
    },
    keyDanger: {
        backgroundColor: "#4B5563",
    },
    keyPressed: {
        transform: [{ scale: 0.98 }],
    },
    keyLabel: {
        fontSize: 18,
        fontWeight: "600",
        color: "#F8FAFC",
    },
    keyLabelDark: {
        color: "#111827",
    },
});
