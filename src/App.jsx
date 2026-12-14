
import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const App = () => {
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [information, setInformation] = useState("");
  const [voice, setVoice] = useState([]);

  const recognitionRef = useRef(null);

  // Website links
  const sitesMap = {
    youtube: "https://www.youtube.com",
    instagram: "https://www.instagram.com",
    facebook: "https://www.facebook.com",
    twitter: "https://www.x.com",
    google: "https://www.google.com",
    chatgpt: "https://chatgpt.com",
    whatsapp: "https://web.whatsapp.com",
    telegram: "https://web.telegram.org",
    linkedin: "https://www.linkedin.com",
    github: "https://www.github.com",
    amazon: "https://www.amazon.in",
    flipkart: "https://www.flipkart.com",
    netflix: "https://www.netflix.com",
    spotify: "https://open.spotify.com",
    gmail: "https://mail.google.com",
    yahoo: "https://www.yahoo.com",
    reddit: "https://www.reddit.com",
    pinterest: "https://www.pinterest.com",
    snapchat: "https://www.snapchat.com",
    wikipedia: "https://www.wikipedia.org",
    bing: "https://www.bing.com",
    canva: "https://www.canva.com",
    zoom: "https://zoom.us",
    discord: "https://discord.com",
    stackoverflow: "https://stackoverflow.com"
  };

  // Famous People with aliases
  const famousPeople = [
    { name: "Narendra Modi", aliases: ["narendra modi", "modi"] },
    { name: "Sachin Tendulkar", aliases: ["sachin tendulkar", "sachin"] },
    { name: "Virat Kohli", aliases: ["virat kohli", "virat"] },
    { name: "MS Dhoni", aliases: ["ms dhoni", "mahendra singh dhoni", "dhoni"] },
    { name: "Rohit Sharma", aliases: ["rohit sharma", "rohit"] },
    { name: "Amitabh Bachchan", aliases: ["amitabh bachchan", "amitabh"] },
    { name: "Shah Rukh Khan", aliases: ["shah rukh khan", "shahrukh khan", "srk"] },
    { name: "Salman Khan", aliases: ["salman khan", "salman"] },
    { name: "Akshay Kumar", aliases: ["akshay kumar", "akshay"] },
    { name: "A. P. J. Abdul Kalam", aliases: ["abdul kalam", "apj abdul kalam", "kalam"] },
    { name: "Elon Musk", aliases: ["elon musk", "elon"] },
    { name: "Bill Gates", aliases: ["bill gates"] },
    { name: "Mark Zuckerberg", aliases: ["mark zuckerberg"] },
    { name: "Steve Jobs", aliases: ["steve jobs"] },
    { name: "Sundar Pichai", aliases: ["sundar pichai", "sundar"] },
    { name: "Albert Einstein", aliases: ["albert einstein", "einstein"] },
    { name: "Isaac Newton", aliases: ["isaac newton", "newton"] },
    { name: "Cristiano Ronaldo", aliases: ["cristiano ronaldo", "ronaldo"] },
    { name: "Lionel Messi", aliases: ["lionel messi", "messi"] },
    { name: "Neymar", aliases: ["neymar jr", "neymar"] },
    { name: "Taylor Swift", aliases: ["taylor swift"] },
    { name: "Justin Bieber", aliases: ["justin bieber"] },
    { name: "Arijit Singh", aliases: ["arijit singh", "arijit"] },
    { name: "Lata Mangeshkar", aliases: ["lata mangeshkar", "lata"] },
    { name: "Mahatma Gandhi", aliases: ["mahatma gandhi", "gandhi"] },
    { name: "Chhatrapati Shivaji Maharaj", aliases: ["chhatrapati shivaji maharaj", "shivaji maharaj", "shivaji"] },
    { name: "B. R. Ambedkar", aliases: ["br ambedkar", "dr ambedkar", "babasaheb ambedkar", "ambedkar"] },
    { name: "Ratan Tata", aliases: ["ratan tata"] },
    { name: "Dhirubhai Ambani", aliases: ["dhirubhai ambani"] },
    { name: "Priyanka Chopra", aliases: ["priyanka chopra"] },
    { name: "Deepika Padukone", aliases: ["deepika padukone", "deepika"] },
    { name: "Ranbir Kapoor", aliases: ["ranbir kapoor", "ranbir"] },
    { name: "Ajay Devgn", aliases: ["ajay devgn", "ajay"] },
    { name: "Neeraj Chopra", aliases: ["neeraj chopra", "neeraj"] },
    { name: "P. V. Sindhu", aliases: ["pv sindhu", "p v sindhu", "sindhu"] },
    { name: "Hardik Pandya", aliases: ["hardik pandya", "hardik"] },
    { name: "Jasprit Bumrah", aliases: ["jasprit bumrah", "bumrah"] },
    { name: "Yuvraj Singh", aliases: ["yuvraj singh", "yuvraj"] },
    { name: "Virender Sehwag", aliases: ["virender sehwag", "sehwag"] },
    { name: "Shubman Gill", aliases: ["shubman gill", "shubman"] }
  ];

  // Normalize text
  const normalizeText = (text) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  // Load speech voices
  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setInformation("Speech synthesis is not supported.");
      return;
    }

    const loadVoice = () => {
      setVoice(window.speechSynthesis.getVoices());
    };

    loadVoice();

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      loadVoice
    );

    return () => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        loadVoice
      );

      window.speechSynthesis.cancel();
    };
  }, []);

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setInformation(
        "Speech Recognition is not supported in this browser."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    recognition.onresult = (event) => {
      const speech =
        event.results[event.resultIndex][0].transcript
          .toLowerCase()
          .trim();

      setTranscript(speech);
      handleVoiceCommand(speech);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      setIsListening(false);

      const errors = {
        network: "Network error. Check your internet connection.",
        "not-allowed": "Please allow microphone permission.",
        "no-speech": "No speech detected. Please speak again.",
        "audio-capture": "Microphone not found.",
        "service-not-allowed": "Speech service is not allowed."
      };

      setInformation(
        errors[event.error] ||
        "Speech recognition error: " + event.error
      );
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.abort();
      recognitionRef.current = null;
    };
  }, []);

  // Speak response
  const speakText = (text) => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    const englishVoice = voice.find((v) =>
      v.lang.toLowerCase().startsWith("en")
    );

    utterance.voice = englishVoice || null;
    utterance.lang = englishVoice?.lang || "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    window.speechSynthesis.speak(utterance);
  };

  // Start listening
  const startListening = () => {
    const recognition = recognitionRef.current;

    if (!recognition) {
      setInformation(
        "Speech Recognition is not supported in this browser."
      );
      return;
    }

    try {
      setTranscript("");
      setInformation("Listening...");

      recognition.start();
      setIsListening(true);
    } catch (error) {
      setIsListening(false);
      setInformation(
        "Unable to start microphone. Please try again."
      );
    }
  };

  // Google search
  const fromGoogleSearch = (query) => {
    const searchUrl =
      "https://www.google.com/search?q=" +
      encodeURIComponent(query);

    window.open(searchUrl, "_blank", "noopener,noreferrer");
  };

  // Fetch famous person information
  const fetchPersonData = async (person) => {
    try {
      const searchUrl =
        "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" +
        encodeURIComponent(person) +
        "&format=json&origin=*&srlimit=5";

      const searchResponse = await fetch(searchUrl);

      if (!searchResponse.ok) return null;

      const searchData = await searchResponse.json();

      const results = searchData.query?.search || [];

      if (results.length === 0) return null;

      const pageTitle = results[0].title;

      const summaryUrl =
        "https://en.wikipedia.org/api/rest_v1/page/summary/" +
        encodeURIComponent(pageTitle);

      const response = await fetch(summaryUrl);

      if (!response.ok) return null;

      const data = await response.json();

      if (data && data.title && data.extract) {
        return {
          name: data.title,
          extract: data.extract
        };
      }

      return null;

    } catch (error) {
      console.error("Wikipedia error:", error);
      return null;
    }
  };

  // Handle voice commands
  const handleVoiceCommand = async (command) => {
    const cleanedCommand = normalizeText(command);

    // Assistant name
    if (
      cleanedCommand.includes("what is your name") ||
      cleanedCommand.includes("who are you")
    ) {
      const response =
        "Hello sir, I am AI Voice, your voice assistant created by Sai Hivarkar.";

      setInformation(response);
      speakText(response);
      return;
    }

    // Greetings
    if (
      cleanedCommand === "hello" ||
      cleanedCommand === "hi" ||
      cleanedCommand === "hey"
    ) {
      const response = "Hello! How can I help you?";

      setInformation(response);
      speakText(response);
      return;
    }

    // Search famous people
    const person = famousPeople.find((item) =>
      item.aliases.some((alias) =>
        cleanedCommand.includes(normalizeText(alias))
      )
    );

    if (person) {
      setInformation("Searching information about " + person.name);

      const personData = await fetchPersonData(person.name);

      if (personData) {
        const infoText =
          personData.name + ". " + personData.extract;

        setInformation(infoText);
        speakText(infoText);
      } else {
        const fallbackMessage =
          "I couldn't find detailed information about " +
          person.name;

        setInformation(fallbackMessage);
        speakText(fallbackMessage);
      }

      fromGoogleSearch(person.name);
      return;
    }

    // Open websites
    const matchedSite = Object.keys(sitesMap).find((site) =>
      cleanedCommand.includes(site)
    );

    if (matchedSite) {
      const response = "Opening " + matchedSite;

      setInformation(response);
      speakText(response);

      window.open(
        sitesMap[matchedSite],
        "_blank",
        "noopener,noreferrer"
      );

      return;
    }

    // Default Google search
    const fallbackMessage =
      "Here is the information about " + command;

    setInformation(fallbackMessage);
    speakText(fallbackMessage);
    fromGoogleSearch(command);
  };

  return (
    <div className="voice-assistant">

      <img src="/AI.png" alt="AI" className="ai" />

      <h2>AI Voice Assistant</h2>

      <button
        className="btn"
        onClick={startListening}
        disabled={isListening}
      >
        <i className="fas fa-microphone"></i>

        {isListening ? "Listening..." : "Start Listening"}
      </button>

      <p className="transcript">
        {transcript}
      </p>

      <p className="information">
        {information}
      </p>

    </div>
  );
};

export default App;
