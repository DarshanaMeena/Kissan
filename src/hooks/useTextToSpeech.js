// File: src/hooks/useTextToSpeech.jsx
import { useState, useEffect } from "react";

const useTextToSpeech = () => {
  const [speaking, setSpeaking] = useState(false);

  const speak = (text) => {
    if (!window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const cancel = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  useEffect(() => {
    return () => window.speechSynthesis.cancel(); // cleanup
  }, []);

  return { speak, cancel, speaking };
};

export default useTextToSpeech;
