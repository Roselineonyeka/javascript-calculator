import { useState } from "react";
import "./Calculator.css";

const buttons = [
  { id: "clear", value: "AC" },
  { id: "divide", value: "/" },
  { id: "multiply", value: "*" },
  { id: "subtract", value: "-" },

  { id: "seven", value: "7" },
  { id: "eight", value: "8" },
  { id: "nine", value: "9" },
  { id: "add", value: "+" },

  { id: "four", value: "4" },
  { id: "five", value: "5" },
  { id: "six", value: "6" },
  { id: "decimal", value: "." },

  { id: "one", value: "1" },
  { id: "two", value: "2" },
  { id: "three", value: "3" },

  { id: "equals", value: "=" },
  { id: "zero", value: "0" },
];

function App() {
  const [display, setDisplay] = useState("0");
  const [formula, setFormula] = useState("");

  function handleClick(value) {
    // CLEAR
    if (value === "AC") {
      setDisplay("0");
      setFormula("");
      return;
    }

    // EQUALS
    if (value === "=") {
      try {
        const result = eval(formula);

        setDisplay(Number(result).toLocaleString());
        setFormula(String(result));
      } catch {
        setDisplay("Error");
      }

      return;
    }

    // PREVENT MULTIPLE STARTING ZEROS
    if (display === "0" && value === "0") {
      return;
    }

    // DECIMAL CHECK
    if (value === ".") {
      const parts = formula.split(/[\+\-\*\/]/);
      const currentNumber = parts[parts.length - 1];

      if (currentNumber.includes(".")) {
        return;
      }
    }

    // BUILD FORMULA
    const newFormula =
      formula === "" && value !== "."
        ? value
        : formula + value;

    setFormula(newFormula);
    setDisplay(newFormula);
  }

  return (
    <div className="maindiv">
      <div className="calculator">
        <div id="screen">
          <div id="formula">{formula}</div>
          <div id="display">{display}</div>
        </div>

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn.id}
              id={btn.id}
              onClick={() => handleClick(btn.value)}
            >
              {btn.value}
            </button>
          ))}
        </div>
      </div>

      <div className="developerName">
        <p>Designed and coded by</p>
        <p id="name">Roseline Onyeka</p>
      </div>
    </div>
  );
}

export default App;