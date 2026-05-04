import { useEffect, useState } from "react";

type InputMode = "amount" | "customTip";

type TipCalculatorState = {
    amountInput: string;
    tipPercent: number;
    isCustomTip: boolean;
    customTipInput: string;
    inputMode: InputMode;
    peopleCount: number;
    tipAmount: number;
    totalAmount: number;
    perPerson: number;
    onKeyPress: (key: string) => void;
    selectTipPercent: (value: number) => void;
    activateCustomTip: () => void;
    focusAmount: () => void;
    focusCustomTip: () => void;
    incrementPeople: () => void;
    decrementPeople: () => void;
};

const round2 = (value: number) => Math.round(value * 100) / 100;

const parseNumber = (input: string) => {
    if (!input || input === ".") {
        return 0;
    }
    const value = Number.parseFloat(input);
    return Number.isNaN(value) ? 0 : value;
};

const applyKey = (input: string, key: string, allowDecimal: boolean) => {
    if (key === "del") {
        return input.slice(0, -1);
    }

    if (key === ".") {
        if (!allowDecimal || input.includes(".")) {
            return input;
        }
        return input.length === 0 ? "0." : `${input}.`;
    }

    if (!/^[0-9]$/.test(key)) {
        return input;
    }

    if (input === "0" && !input.includes(".")) {
        return key;
    }

    return `${input}${key}`;
};

export function useTipCalculator(): TipCalculatorState {
    const [amountInput, setAmountInput] = useState("");
    const [tipPercent, setTipPercent] = useState(15);
    const [isCustomTip, setIsCustomTip] = useState(false);
    const [customTipInput, setCustomTipInput] = useState("");
    const [inputMode, setInputMode] = useState<InputMode>("amount");
    const [peopleCount, setPeopleCount] = useState(1);

    const [tipAmount, setTipAmount] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);
    const [perPerson, setPerPerson] = useState(0);

    const tipPercentValue = isCustomTip ? parseNumber(customTipInput) : tipPercent;

    useEffect(() => {
        const baseAmount = parseNumber(amountInput);
        const tip = baseAmount * (tipPercentValue / 100);
        const total = baseAmount + tip;
        const per = peopleCount > 0 ? total / peopleCount : 0;

        setTipAmount(round2(tip));
        setTotalAmount(round2(total));
        setPerPerson(round2(per));
    }, [amountInput, tipPercentValue, peopleCount]);

    const onKeyPress = (key: string) => {
        if (inputMode === "amount") {
            setAmountInput((current) => applyKey(current, key, true));
            return;
        }

        setCustomTipInput((current) => applyKey(current, key, true));
    };

    const selectTipPercent = (value: number) => {
        setTipPercent(value);
        setIsCustomTip(false);
        setInputMode("amount");
    };

    const activateCustomTip = () => {
        setIsCustomTip(true);
        setInputMode("customTip");
    };

    const focusAmount = () => {
        setInputMode("amount");
    };

    const focusCustomTip = () => {
        setIsCustomTip(true);
        setInputMode("customTip");
    };

    const incrementPeople = () => {
        setPeopleCount((current) => current + 1);
    };

    const decrementPeople = () => {
        setPeopleCount((current) => (current > 1 ? current - 1 : 1));
    };

    return {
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
    };
}
