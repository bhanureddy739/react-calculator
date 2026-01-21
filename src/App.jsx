import { useState } from "react";
import "./App.css";

function App() {
  const [calcValue, setCalcValue] = useState("");
  const [stringValue, setStringValue] = useState("");
  const [wordToReplace, setWordToReplace] = useState("");
  const [newWord, setNewWord] = useState("");

  // Calculator functions
  const handleCalcClick = (e) => {
    setCalcValue(calcValue + e.target.innerText);
  };

  const clearCalc = () => setCalcValue("");
  const calculate = () => {
    try {
      setCalcValue(eval(calcValue).toString());
    } catch {
      setCalcValue("Error");
    }
  };

  const square = () => setCalcValue((prev) => (prev ? `(${prev})**2` : ""));
  const sqrt = () => setCalcValue((prev) => (prev ? `Math.sqrt(${prev})` : ""));
  const trig = (fn) => setCalcValue((prev) => (prev ? `Math.${fn}(${prev})` : ""));

  // String operations
  const toUpper = () => setStringValue(stringValue.toUpperCase());
  const toLower = () => setStringValue(stringValue.toLowerCase());
  const reverseString = () => setStringValue(stringValue.split("").reverse().join(""));
  const getLength = () => setStringValue(`Length: ${stringValue.length}`);
  const checkPalindrome = () => {
    const cleaned = stringValue.replace(/\W/g, "").toLowerCase();
    setStringValue(cleaned === cleaned.split("").reverse().join("") ? "Palindrome" : "Not Palindrome");
  };
  const wordCount = () => setStringValue(`Words: ${stringValue.trim().split(/\s+/).length}`);
  const replaceWord = () => setStringValue(stringValue.replaceAll(wordToReplace, newWord));

  return (
    <div className="app-container">
      <h1>Scientific Calculator</h1>
      <div className="calculator">
        <input type="text" value={calcValue} readOnly />
        <div className="buttons">
          {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+","C","="]
            .map((btn) => (
              <button
                key={btn}
                onClick={
                  btn === "C" ? clearCalc :
                  btn === "=" ? calculate :
                  handleCalcClick
                }
              >
                {btn}
              </button>
            ))}
          <button onClick={sqrt}>√</button>
          <button onClick={square}>x²</button>
          <button onClick={() => trig("sin")}>sin</button>
          <button onClick={() => trig("cos")}>cos</button>
          <button onClick={() => trig("tan")}>tan</button>
        </div>
      </div>

      <h1>String Operations</h1>
      <div className="string-ops">
        <input 
          type="text" 
          placeholder="Enter string" 
          value={stringValue} 
          onChange={(e) => setStringValue(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Word to replace" 
          value={wordToReplace} 
          onChange={(e) => setWordToReplace(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="New word" 
          value={newWord} 
          onChange={(e) => setNewWord(e.target.value)} 
        />
        <div className="string-buttons">
          <button onClick={toUpper}>Uppercase</button>
          <button onClick={toLower}>Lowercase</button>
          <button onClick={reverseString}>Reverse</button>
          <button onClick={getLength}>Length</button>
          <button onClick={checkPalindrome}>Palindrome</button>
          <button onClick={wordCount}>Word Count</button>
          <button onClick={replaceWord}>Replace</button>
        </div>
      </div>
    </div>
  );
}

export default App;
