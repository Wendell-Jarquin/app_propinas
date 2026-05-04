import * as Haptics from "expo-haptics";
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";

import { CalculatorButton } from "@/components/CalculatorButton";
import { useTipCalculator } from "@/hooks/useTipCalculator";

const TIP_PRESETS = [10, 15, 20];

const formatMoney = (value: number) => `$${value.toFixed(2)}`;

const formatPercent = (value: number) => {
  if (Number.isNaN(value)) {
    return "0%";
  }
  return value % 1 === 0 ? `${value.toFixed(0)}%` : `${value.toFixed(1)}%`;
};

type TipButtonProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

function TipButton({ label, active, onPress }: TipButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.tipButton,
        active ? styles.tipButtonActive : null,
        pressed ? styles.tipButtonPressed : null,
      ]}
    >
      <Text style={[styles.tipButtonText, active ? styles.tipButtonTextActive : null]}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function Index() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const {
    amountInput,
    tipPercent,
    isCustomTip,
    customTipInput,
    inputMode,
    peopleCount,
    tipAmount,
    totalAmount,
    perPerson,
    onKeyPress,
    selectTipPercent,
    activateCustomTip,
    focusAmount,
    focusCustomTip,
    incrementPeople,
    decrementPeople,
  } = useTipCalculator();

  const amountValue = Number.parseFloat(amountInput) || 0;
  const tipPercentValue = isCustomTip
    ? Number.parseFloat(customTipInput) || 0
    : tipPercent;

  const handleKeyPress = (key: string) => {
    Haptics.selectionAsync();
    onKeyPress(key);
  };

  const handleTipPress = (value: number) => {
    Haptics.selectionAsync();
    selectTipPercent(value);
  };

  const handleCustomTipPress = () => {
    Haptics.selectionAsync();
    activateCustomTip();
  };

  const handleIncrement = () => {
    Haptics.selectionAsync();
    incrementPeople();
  };

  const handleDecrement = () => {
    Haptics.selectionAsync();
    decrementPeople();
  };

  const renderKeyboard = () => (
    <View style={styles.keyboard}>
      {[["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"]].map(
        (row, rowIndex) => (
          <View key={`row-${rowIndex}`} style={styles.keyRow}>
            {row.map((key) => (
              <CalculatorButton
                key={key}
                label={key}
                onPress={() => handleKeyPress(key)}
              />
            ))}
          </View>
        )
      )}
      <View style={styles.keyRow}>
        <CalculatorButton label="." onPress={() => handleKeyPress(".")} />
        <CalculatorButton label="0" onPress={() => handleKeyPress("0")} />
        <CalculatorButton
          label="DEL"
          variant="danger"
          onPress={() => handleKeyPress("del")}
        />
      </View>
    </View>
  );

  const resultsSection = (
    <View style={styles.resultsSection}>
      <Text style={styles.appTitle}>Tip & Split</Text>
      <Text style={styles.heroLabel}>Total per Person</Text>
      <Text style={styles.heroValue}>{formatMoney(perPerson)}</Text>
      <Text style={styles.metaLine}>Bill: {formatMoney(amountValue)}</Text>
      <Text style={styles.metaLine}>
        Tip ({formatPercent(tipPercentValue)}): {formatMoney(tipAmount)}
      </Text>
    </View>
  );

  const controlsSection = (
    <View style={styles.controlsSection}>
      <View style={styles.controlRow}>
        <Text style={styles.controlLabel}>Tip</Text>
        <View style={styles.tipRow}>
          {TIP_PRESETS.map((value) => (
            <TipButton
              key={value}
              label={`${value}%`}
              active={!isCustomTip && tipPercent === value}
              onPress={() => handleTipPress(value)}
            />
          ))}
          <TipButton label="Custom" active={isCustomTip} onPress={handleCustomTipPress} />
        </View>
      </View>

      <View style={styles.controlRow}>
        <Text style={styles.controlLabel}>Split</Text>
        <View style={styles.counterRow}>
          <Pressable
            onPress={handleDecrement}
            style={({ pressed }) => [
              styles.counterButton,
              pressed ? styles.counterButtonPressed : null,
            ]}
          >
            <Text style={styles.counterButtonText}>-</Text>
          </Pressable>
          <Text style={styles.counterValue}>{peopleCount}</Text>
          <Pressable
            onPress={handleIncrement}
            style={({ pressed }) => [
              styles.counterButton,
              pressed ? styles.counterButtonPressed : null,
            ]}
          >
            <Text style={styles.counterButtonText}>+</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.modeRow}>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            focusAmount();
          }}
          style={({ pressed }) => [
            styles.modeChip,
            inputMode === "amount" ? styles.modeChipActive : null,
            pressed ? styles.modeChipPressed : null,
          ]}
        >
          <Text
            style={[
              styles.modeChipText,
              inputMode === "amount" ? styles.modeChipTextActive : null,
            ]}
          >
            Bill
          </Text>
          <Text style={styles.modeValue}>{amountInput || "0"}</Text>
        </Pressable>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            focusCustomTip();
          }}
          style={({ pressed }) => [
            styles.modeChip,
            inputMode === "customTip" ? styles.modeChipActive : null,
            pressed ? styles.modeChipPressed : null,
          ]}
        >
          <Text
            style={[
              styles.modeChipText,
              inputMode === "customTip" ? styles.modeChipTextActive : null,
            ]}
          >
            Tip
          </Text>
          <Text style={styles.modeValue}>{customTipInput || "0"}%</Text>
        </Pressable>
      </View>
    </View>
  );

  if (isLandscape) {
    return (
      <View style={styles.screen}>
        <View style={styles.landscapeRow}>
          {resultsSection}
          <View style={styles.landscapeRight}>
            {controlsSection}
            {renderKeyboard()}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {resultsSection}
      {controlsSection}
      {renderKeyboard()}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#2E2E31",
    padding: 18,
    gap: 14,
  },
  landscapeRow: {
    flex: 1,
    flexDirection: "row",
    gap: 16,
  },
  landscapeRight: {
    flex: 1.2,
    gap: 16,
  },
  resultsSection: {
    flex: 1,
    backgroundColor: "#1F1F22",
    borderRadius: 26,
    padding: 22,
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  controlsSection: {
    backgroundColor: "#2A2A2E",
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 14,
  },
  keyboard: {
    backgroundColor: "#2A2A2E",
    borderRadius: 22,
    padding: 12,
    gap: 10,
  },
  appTitle: {
    fontSize: 14,
    color: "#A1A1AA",
    letterSpacing: 0.6,
  },
  heroLabel: {
    fontSize: 22,
    color: "#E5E7EB",
    fontWeight: "600",
  },
  heroValue: {
    fontSize: 46,
    color: "#F8FAFC",
    fontWeight: "700",
  },
  metaLine: {
    fontSize: 15,
    color: "#C7C7CC",
  },
  controlRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  controlLabel: {
    fontSize: 16,
    color: "#E5E7EB",
    fontWeight: "600",
  },
  tipRow: {
    flexDirection: "row",
    gap: 8,
  },
  tipButton: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#3A3A3F",
  },
  tipButtonActive: {
    backgroundColor: "#F97316",
  },
  tipButtonPressed: {
    opacity: 0.8,
  },
  tipButtonText: {
    color: "#E5E7EB",
    fontWeight: "600",
  },
  tipButtonTextActive: {
    color: "#111827",
    fontWeight: "700",
  },
  modeRow: {
    flexDirection: "row",
    gap: 8,
  },
  modeChip: {
    flex: 1,
    borderRadius: 16,
    padding: 10,
    backgroundColor: "#333338",
    gap: 4,
  },
  modeChipActive: {
    backgroundColor: "#3F3F46",
  },
  modeChipPressed: {
    opacity: 0.85,
  },
  modeChipText: {
    fontSize: 12,
    color: "#A1A1AA",
  },
  modeChipTextActive: {
    color: "#F8FAFC",
    fontWeight: "700",
  },
  modeValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F8FAFC",
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  counterButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#3A3A3F",
    alignItems: "center",
    justifyContent: "center",
  },
  counterButtonPressed: {
    opacity: 0.85,
  },
  counterButtonText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#E5E7EB",
  },
  counterValue: {
    minWidth: 36,
    textAlign: "center",
    fontSize: 22,
    fontWeight: "700",
    color: "#F8FAFC",
  },
  keyRow: {
    flexDirection: "row",
    gap: 10,
  },
});
