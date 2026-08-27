import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [showFindReplace, setShowFindReplace] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase!", "success");
  };

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to Lowercase!", "success");
  };

  const handleTitleCase = () => {
    let newText = text
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
    setText(newText);
    props.showAlert("Converted to Title Case!", "success");
  };

  const handleSentenceCase = () => {
    let newText = text
      .toLowerCase()
      .split(". ")
      .map((sentence) => sentence.charAt(0).toUpperCase() + sentence.slice(1))
      .join(". ");
    setText(newText);
    props.showAlert("Converted to Sentence Case!", "success");
  };

  const handleClearClick = () => {
    setText("");
    props.showAlert("Entered Text is cleared", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Entered Text is Copied!", "success");
  };

  const handleExtraSpace = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("Extra space is cleared!", "success");
  };

  const handleClearPunctuation = () => {
    let newText = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, "");
    setText(newText);
    props.showAlert("Punctuation cleared!", "success");
  };

  const handleUrlEncode = () => {
    setText(encodeURIComponent(text));
    props.showAlert("URL Encoded successfully!", "success");
  };

  const handleUrlDecode = () => {
    try {
      setText(decodeURIComponent(text));
      props.showAlert("URL Decoded successfully!", "success");
    } catch (e) {
      props.showAlert("Error decoding URL!", "danger");
    }
  };

  const handleBase64Encode = () => {
    try {
      setText(btoa(text));
      props.showAlert("Base64 Encoded successfully!", "success");
    } catch (e) {
      props.showAlert("Failed to Base64 encode: contains non-latin1 characters", "danger");
    }
  };

  const handleBase64Decode = () => {
    try {
      setText(atob(text));
      props.showAlert("Base64 Decoded successfully!", "success");
    } catch (e) {
      props.showAlert("Error: Invalid Base64 input!", "danger");
    }
  };

  const handleFindReplace = () => {
    if (!findText) return;
    const escapedFindText = findText.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    const regex = new RegExp(escapedFindText, "g");
    const newText = text.replace(regex, replaceText);
    setText(newText);
    props.showAlert(`Replaced all occurrences of "${findText}" with "${replaceText}"`, "success");
  };

  const handleSpeak = () => {
    if (!text.trim()) return;
    if ("speechSynthesis" in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        props.showAlert("Speech synthesis stopped", "success");
      } else {
        const msg = new SpeechSynthesisUtterance(text);
        msg.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(msg);
        setIsSpeaking(true);
        props.showAlert("Speech synthesis started", "success");
      }
    } else {
      props.showAlert("Your browser does not support Speech Synthesis!", "danger");
    }
  };

  // Text statistics computations
  const getWordCount = () => {
    return text.split(/\s+/).filter((e) => e.length !== 0).length;
  };

  const getCharCount = () => {
    return text.length;
  };

  const getSentenceCount = () => {
    return text.split(/[.!?]+/).filter((e) => e.trim().length !== 0).length;
  };

  const getParagraphCount = () => {
    return text.split(/\n+/).filter((e) => e.trim().length !== 0).length;
  };

  const getReadTime = () => {
    const words = getWordCount();
    return (0.008 * words).toFixed(2);
  };

  return (
    <div className="glass-card mb-4 mt-4">
      <h1 className="mb-4 text-center fw-bold">{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control form-control-premium"
          value={text}
          onChange={handleOnChange}
          placeholder="Type or paste your text here..."
          id="myBox"
          rows="8"
        ></textarea>
      </div>

      <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleUpClick}>
          Uppercase
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleLoClick}>
          Lowercase
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleTitleCase}>
          Title Case
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleSentenceCase}>
          Sentence Case
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleExtraSpace}>
          Clear Space
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleClearPunctuation}>
          Remove Punctuation
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleUrlEncode}>
          URL Encode
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleUrlDecode}>
          URL Decode
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleBase64Encode}>
          Base64 Encode
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleBase64Decode}>
          Base64 Decode
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleSpeak}>
          {isSpeaking ? "Stop Speaking 🔇" : "Text to Speech 🔊"}
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={() => setShowFindReplace(!showFindReplace)}>
          Find & Replace
        </button>
        <button disabled={text.length === 0} className="btn btn-premium" onClick={handleCopy}>
          Copy
        </button>
        <button disabled={text.length === 0} className="btn btn-premium btn-premium-danger" onClick={handleClearClick}>
          Clear
        </button>
      </div>

      {showFindReplace && (
        <div className="find-replace-panel mb-4">
          <h5 className="fw-bold mb-3">Find & Replace</h5>
          <div className="row g-3 align-items-center">
            <div className="col-sm-5">
              <input
                type="text"
                className="form-control form-control-premium"
                placeholder="Find text..."
                value={findText}
                onChange={(e) => setFindText(e.target.value)}
              />
            </div>
            <div className="col-sm-5">
              <input
                type="text"
                className="form-control form-control-premium"
                placeholder="Replace with..."
                value={replaceText}
                onChange={(e) => setReplaceText(e.target.value)}
              />
            </div>
            <div className="col-sm-2">
              <button className="btn btn-premium w-100" onClick={handleFindReplace} disabled={findText.length === 0}>
                Replace
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 pt-3 border-top border-secondary-subtle">
        <h3 className="fw-bold mb-3">Text Analyzer Metrics</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-val">{getWordCount()}</div>
            <div className="stat-label">Words</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">{getCharCount()}</div>
            <div className="stat-label">Characters</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">{getSentenceCount()}</div>
            <div className="stat-label">Sentences</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">{getParagraphCount()}</div>
            <div className="stat-label">Paragraphs</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">{getReadTime()}m</div>
            <div className="stat-label">Read Time</div>
          </div>
        </div>

        <div className="mt-4">
          <h4 className="fw-bold mb-2">Live Preview</h4>
          <div className="p-3 bg-body-tertiary border rounded-3 text-break" style={{ minHeight: "100px", color: "var(--text-primary)" }}>
            {text.length > 0 ? text : <span className="text-secondary">Nothing to preview. Start typing above to see your text here...</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
