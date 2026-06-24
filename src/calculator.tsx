import { useState, useEffect } from "react";
import { Menubar } from "primereact/menubar";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function Next() {
  const navigate = useNavigate();
  const [formula, setFormula] = useState("(a+b)*c");
const [a, setA] = useState("");
const [b, setB] = useState("");
const [c, setC] = useState("");
  

  const [display, setDisplay] = useState("");
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operator, setOperator] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      if (/[0-9]/.test(key)) {
        handleClick(key);
      } else if (["+", "-", "*", "/"].includes(key)) {
        handleClick(key);
      } else if (key === "Enter") {
        handleClick("=");
      } else if (key === "Escape") {
        handleClick("C");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [num1, num2, operator]);

  const calculate = () => {
    const a = Number(num1);
    const b = Number(num2);

    let result = 0;

    switch (operator) {
      case "+":
        result = a + b;
        break;

      case "-":
        result = a - b;
        break;

      case "*":
        result = a * b;
        break;

      case "/":
        result = b !== 0 ? a / b : 0;
        break;

      default:
        return;
    }

    setDisplay(result.toString());

    setHistory((prev) => [
      ...prev,
      `${num1} ${operator} ${num2} = ${result}`,
    ]);
  };

  const handleClick = (value: string) => {
    if (/[0-9]/.test(value)) {
      if (operator === "") {
        setNum1((prev) => prev + value);
        setDisplay((prev) => prev + value);
      } else {
        setNum2((prev) => prev + value);
        setDisplay((prev) => prev + value);
      }
    } else if (["+", "-", "*", "/"].includes(value)) {
      setOperator(value);
      setDisplay((prev) => prev + value);
    } else if (value === "=") {
      calculate();
    } else if (value === "C") {
      setNum1("");
      setNum2("");
      setOperator("");
      setDisplay("");
    }
  };

  const end = (
    <div className="flex gap-2">
      <Button icon="pi pi-user" outlined />

      <Button
        icon="pi pi-history"
        label="History"
        outlined
        onClick={() => setShowHistory(!showHistory)}
      />

      <Button
        icon="pi pi-sign-out"
        label="Logout"
        severity="danger"
        onClick={() => navigate("/")}
      />
    </div>
  );

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", "=", "+"
  ];

  return (
    <>
      <Menubar model={[]} end={end} />

      <div className="calculator-layout">
        <div className="calculator">
          <input
            className="display"
            value={display}
            readOnly
          />

          <div className="buttons">
            <button onClick={() => handleClick("C")}>C</button>

            {buttons.map((btn) => (
              <button
                key={btn}
                onClick={() => handleClick(btn)}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>
        <div className="formula-box">
  <h3>Formula Calculator</h3>

  <input
    type="text"
    value={formula}
    onChange={(e) => setFormula(e.target.value)}
  />

 <p> <input
    type="number"
    placeholder="a"
    value={a}
    onChange={(e) => setA(e.target.value)}
  /></p>

  <p><input
    type="number"
    placeholder="b"
    value={b}
    onChange={(e) => setB(e.target.value)}
  /></p>

  <p><input
    type="number"
    placeholder="c"
    value={c}
    onChange={(e) => setC(e.target.value)}
  /></p>

  <Button
    label="Calculate Formula"
    onClick={() => {
      try {
        const expression = formula
          .replaceAll("a", a)
          .replaceAll("b", b)
          .replaceAll("c", c);

        const result = eval(expression).toString();

        setHistory((prev) => [
          ...prev,
          `${formula} → ${result}`
        ]);

        setDisplay(result);
      } catch {
        setDisplay("Error");
      }
    }}
  />
</div>
        <p><select
  value={formula}
  onChange={(e) => setFormula(e.target.value)}
>
  <option value="a+b+c">a+b+c</option>
  <option value="(a+b)*c">(a+b)*c</option>
  <option value="a*a+b*b+c*c">a²+b²+c²</option>
  <option value="((a+b+c)*(a-b+c))/c">
    ((a+b+c)*(a-b+c))/c
  </option>
  <option value="((a*a+b*b+c*c)*(a+b+c))/3">
    ((a²+b²+c²)*(a+b+c))/3
  </option>
</select></p>

        {showHistory && (
          <div className="history-panel">
            <h3>History</h3>

            {history.length === 0 ? (
              <p>No calculations yet</p>
            ) : (
              history.map((item, index) => (
                <div key={index}>{item}</div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}