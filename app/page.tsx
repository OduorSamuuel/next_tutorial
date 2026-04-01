"use client";
import { useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState<number>(0);
  const [input, setInput] = useState<number>(0);

  const calculateAmount = () => {
  
    let result = 0;

    if (input >= 12000 && input <= 30000) {
      result = (3 / 100) * input + 250 + 150;
      console.log(amount);
    } else if (input >= 30001 && input <= 50000) {
      result = (3 / 100) * input + 250 + 150;
      console.log("This is the amount ",amount);
    }

    setAmount(result);
  };

  return (
    <div>
      <h2>Loan Amount Calculator</h2>

      <input
        type="number"
        placeholder="Enter amount"
        value={input}
        onChange={(e) => setInput(Number(e.target.value))}
      />

      <button className="bg-red-50  cursor-pointer" onClick={calculateAmount}>
        Calculate
      </button>

      <p>Result: {amount}</p>
    </div>
  );
}