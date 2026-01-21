import { useState } from "react";

export default function stringOperations() {
  const [text, setText] = useState("");
  const [wordToReplace, setWordToReplace] = useState("");
  const [newWord, setNewWord] = useState("");
  const [result, setResult] = useState("");

  const handleOperation = (op) => {
    if (!text) return;
    switch(op) {
      case "Uppercase": setResult(text.toUpperCase()); break;
      case "Lowercase": setResult(text.toLowerCase()); break;
      case "Reverse": setResult(text.split("").reverse().join("")); break;
      case "Length": setResult(text.length); break;
      case "Palindrome":
        const cleaned = text.replace(/[^a-z0-9]/gi,'').toLowerCase();
        setResult(cleaned === cleaned.split("").reverse().join("") ? "Yes" : "No");
        break;
      case "Word Count": setResult(text.trim().split(/\s+/).length); break;
      case "Replace": setResult(text.replaceAll(wordToReplace, newWord)); break;
      default: break;
    }
  }

  return (
    <div className="card string-ops">
      <h2>String Operations</h2>
      <input 
        type="text" 
        placeholder="Enter string" 
        value={text} 
        onChange={(e)=>setText(e.target.value)} 
      />
      <input 
        type="text" 
        placeholder="Word to replace" 
        value={wordToReplace} 
        onChange={(e)=>setWordToReplace(e.target.value)} 
      />
      <input 
        type="text" 
        placeholder="New word" 
        value={newWord} 
        onChange={(e)=>setNewWord(e.target.value)} 
      />
      <div className="string-buttons">
        {["Uppercase","Lowercase","Reverse","Length","Palindrome","Word Count","Replace"].map(btn => (
          <button key={btn} onClick={()=>handleOperation(btn)}>{btn}</button>
        ))}
      </div>
      {result !== "" && <div className="result">Result: {result}</div>}
    </div>
  );
}
