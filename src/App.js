// A complete React Quiz App (mobile friendly) without TailwindCSS
// Uses basic CSS and React Hooks

import React, { useState, useEffect,useRef } from "react";
import "./App.css";
import { db } from "./firebase";
import { ref, onValue, runTransaction } from "firebase/database";
const rawQuestions = [
  
  {
    "question": "What is gedit?",
    "options": [
      "A spreadsheet software",
      "A free and open-source text editor",
      "A programming language",
      "A file manager"
    ],
    "answer": "A free and open-source text editor"
  },
  {
    "question": "Which desktop environment is gedit primarily associated with?",
    "options": [
      "GNOME",
      "KDE",
      "XFCE",
      "Unity"
    ],
    "answer": "GNOME"
  },
  {
    "question": "Which of the following is not a feature of gedit?",
    "options": [
      "Undo and Redo",
      "Search and Replace",
      "Spreadsheet Formulas",
      "Line Numbering"
    ],
    "answer": "Spreadsheet Formulas"
  },
  {
    "question": "What is the default file format used by gedit?",
    "options": [
      ".doc",
      ".txt",
      ".exe",
      ".pdf"
    ],
    "answer": ".txt"
  },
  {
    "question": "What command is used to open gedit from the Linux terminal?",
    "options": [
      "open gedit",
      "gedit",
      "start gedit",
      "run gedit"
    ],
    "answer": "gedit"
  },
  {
    "question": "Which menu in gedit allows you to open, save, and print files?",
    "options": [
      "File Menu",
      "Edit Menu",
      "View Menu",
      "Tools Menu"
    ],
    "answer": "File Menu"
  },
  {
    "question": "Which of the following allows you to work on multiple files in gedit?",
    "options": [
      "Panels",
      "Split Windows",
      "Tabs",
      "Workspaces"
    ],
    "answer": "Tabs"
  },
  {
    "question": "What is the function of the \"Wrap Text\" option in gedit?",
    "options": [
      "Hides long lines",
      "Moves long lines to the next line automatically",
      "Deletes spaces in text",
      "Adds word wrapping manually"
    ],
    "answer": "Moves long lines to the next line automatically"
  },
  {
    "question": "The plugin that checks your spelling in gedit is called:",
    "options": [
      "Grammar Check",
      "Spell Checker",
      "Syntax Highlighter",
      "Word Corrector"
    ],
    "answer": "Spell Checker"
  },
  {
    "question": "Which plugin helps to arrange text alphabetically?",
    "options": [
      "Line Number",
      "Code Indent",
      "Sort Lines",
      "Tab Control"
    ],
    "answer": "Sort Lines"
  },
  {
    "question": "To insert current date and time automatically, which plugin is used?",
    "options": [
      "Time Logger",
      "Insert Date/Time",
      "Timestamp",
      "Clock Helper"
    ],
    "answer": "Insert Date/Time"
  },
  {
    "question": "What are snippets in gedit?",
    "options": [
      "Lines of code that run automatically",
      "Saved text files",
      "Small reusable pieces of code or text",
      "Hidden configuration files"
    ],
    "answer": "Small reusable pieces of code or text"
  },
  {
    "question": "How can you enable or disable plugins in gedit?",
    "options": [
      "Command Line",
      "Preferences → Plugins Tab",
      "File Menu",
      "Edit → Tools"
    ],
    "answer": "Preferences → Plugins Tab"
  },
  {
    "question": "Which of these shows the number of words and characters in a document?",
    "options": [
      "File Info",
      "Document Statistics Plugin",
      "Word Counter",
      "Status Bar"
    ],
    "answer": "Document Statistics Plugin"
  },
  {
    "question": "Which plugin provides code completion suggestions?",
    "options": [
      "Code Helper",
      "Intelligent Text Completion",
      "Snippet Manager",
      "Syntax Builder"
    ],
    "answer": "Intelligent Text Completion"
  },
  {
    "question": "What does \"Bracket Matching\" do in gedit?",
    "options": [
      "Deletes unmatched brackets",
      "Highlights matching pairs of brackets",
      "Counts all brackets",
      "Replaces brackets with parentheses"
    ],
    "answer": "Highlights matching pairs of brackets"
  },
  {
    "question": "Where can you find the status bar in gedit?",
    "options": [
      "Top of the window",
      "Bottom of the window",
      "Left side",
      "Hidden by default"
    ],
    "answer": "Bottom of the window"
  },
  {
    "question": "Which key combination is used to save a file in gedit?",
    "options": [
      "Ctrl + O",
      "Ctrl + S",
      "Ctrl + N",
      "Ctrl + P"
    ],
    "answer": "Ctrl + S"
  },
  {
    "question": "Which option should you use to revert a recent change?",
    "options": [
      "Redo",
      "Undo",
      "Reset",
      "Restart"
    ],
    "answer": "Undo"
  },
  {
    "question": "What is one advantage of enabling line numbers?",
    "options": [
      "Makes file size smaller",
      "Helps locate specific lines of code or text easily",
      "Adds comments automatically",
      "Improves spell checking"
    ],
    "answer": "Helps locate specific lines of code or text easily"
  },
  {
    "question": "gedit can be extended using:",
    "options": [
      "Shell scripts only",
      "Plugins",
      "Compilers",
      "Add-ons from browsers"
    ],
    "answer": "Plugins"
  },
  {
    "question": "To close gedit completely, you use:",
    "options": [
      "File → Exit",
      "Ctrl + W",
      "File → Quit or Ctrl + Q",
      "Alt + F4 only"
    ],
    "answer": "File → Quit or Ctrl + Q"
  },
  {
    "question": "What is the use of the \"Side Panel\" in gedit?",
    "options": [
      "Shows search results",
      "Allows browsing and opening files",
      "Shows clipboard history",
      "Opens the terminal"
    ],
    "answer": "Allows browsing and opening files"
  },
  {
    "question": "The gedit editor is mainly used for:",
    "options": [
      "Video editing",
      "Audio recording",
      "Text and code editing",
      "Image processing"
    ],
    "answer": "Text and code editing"
  },
  {
    "question": "What is the best practice while using gedit?",
    "options": [
      "Avoid saving files too often",
      "Save files frequently and use backups",
      "Keep all plugins active",
      "Disable line numbers for speed"
    ],
    "answer": "Save files frequently and use backups"
  },
  {
    "question": "Which of the following is true about gedit?",
    "options": [
      "It can only open one file at a time",
      "It supports opening multiple files using tabs",
      "It is available only on Windows",
      "It requires programming knowledge to use"
    ],
    "answer": "It supports opening multiple files using tabs"
  },
  {
    "question": "What is the default encoding format used by gedit?",
    "options": [
      "ASCII",
      "UTF-8",
      "ANSI",
      "Unicode-16"
    ],
    "answer": "UTF-8"
  },
  {
    "question": "Where can you find the \"Preferences\" option in gedit?",
    "options": [
      "File → Settings",
      "Edit → Preferences",
      "View → Options",
      "Help → Preferences"
    ],
    "answer": "Edit → Preferences"
  },
  {
    "question": "What does the \"Auto Indentation\" feature do?",
    "options": [
      "Automatically adds comments",
      "Automatically renames files",
      "Aligns code properly while typing",
      "Converts text to uppercase"
    ],
    "answer": "Aligns code properly while typing"
  },
  {
    "question": "Which plugin helps you automatically recover unsaved files after a crash?",
    "options": [
      "File Backup",
      "Automatic Backup",
      "File Recovery",
      "Auto Restore"
    ],
    "answer": "Automatic Backup"
  },
  {
    "question": "The toolbar in gedit can be customized to:",
    "options": [
      "Add or remove menu bars",
      "Show or hide frequently used commands",
      "Change background color",
      "Change text font"
    ],
    "answer": "Show or hide frequently used commands"
  },
  {
    "question": "What is the shortcut key to open a new tab in gedit?",
    "options": [
      "Ctrl + O",
      "Ctrl + T",
      "Ctrl + N",
      "Ctrl + Shift + N"
    ],
    "answer": "Ctrl + T"
  },
  {
    "question": "What will happen if you try to close a modified file without saving?",
    "options": [
      "gedit closes immediately",
      "gedit prompts you to save changes",
      "The file is auto-saved silently",
      "The changes are lost"
    ],
    "answer": "gedit prompts you to save changes"
  },
  {
    "question": "Which of these is a syntax highlighting feature used in gedit?",
    "options": [
      "Color Themes",
      "Highlight matching keywords in code",
      "Auto-formatting",
      "Spell-checking"
    ],
    "answer": "Highlight matching keywords in code"
  },
  {
    "question": "To print a document from gedit, you should use:",
    "options": [
      "Edit → Print",
      "File → Print or Ctrl + P",
      "Tools → Print",
      "View → Print Preview only"
    ],
    "answer": "File → Print or Ctrl + P"
  },
  {
    "question": "Which plugin displays the current line and column number?",
    "options": [
      "Editor Info",
      "Status Bar Plugin",
      "Line Tracker",
      "Text Info"
    ],
    "answer": "Status Bar Plugin"
  },
  {
    "question": "How can you increase or decrease the font size in gedit?",
    "options": [
      "Through the File Menu",
      "View → Zoom In / Zoom Out or Ctrl + Mouse Scroll",
      "Edit → Preferences → Save",
      "Change system display settings"
    ],
    "answer": "View → Zoom In / Zoom Out or Ctrl + Mouse Scroll"
  },
  {
    "question": "What does the \"Highlight Current Line\" feature do?",
    "options": [
      "Colors the line where the cursor is positioned",
      "Helps easily locate the cursor while editing",
      "Highlights all lines",
      "Automatically selects the current line"
    ],
    "answer": "Helps easily locate the cursor while editing"
  },
  {
    "question": "What is the shortcut key to find text in gedit?",
    "options": [
      "Ctrl + G",
      "Ctrl + H",
      "Ctrl + F",
      "Ctrl + S"
    ],
    "answer": "Ctrl + F"
  },
  {
    "question": "What does the \"Replace\" option in gedit do?",
    "options": [
      "Removes unwanted lines",
      "Deletes selected text",
      "Finds and substitutes a specified word or phrase",
      "Duplicates content"
    ],
    "answer": "Finds and substitutes a specified word or phrase"
  },
  {
    "question": "Which type of users mainly benefit from using gedit?",
    "options": [
      "Gamers",
      "Graphic Designers",
      "Programmers and general text editors",
      "Video Editors"
    ],
    "answer": "Programmers and general text editors"
  },
  {
    "question": "Which plugin allows you to quickly insert code snippets while typing?",
    "options": [
      "Text Expander",
      "Snippets Plugin",
      "Code Helper",
      "Macro Manager"
    ],
    "answer": "Snippets Plugin"
  },
  {
    "question": "What is the shortcut key to close a tab in gedit?",
    "options": [
      "Ctrl + S",
      "Ctrl + Q",
      "Ctrl + W",
      "Ctrl + E"
    ],
    "answer": "Ctrl + W"
  },
  {
    "question": "What is the function of the \"Bracket Completion\" feature?",
    "options": [
      "Deletes unmatched brackets",
      "Automatically inserts closing brackets when you type an opening one",
      "Changes brackets to parentheses",
      "Converts brackets to quotes"
    ],
    "answer": "Automatically inserts closing brackets when you type an opening one"
  },
  {
    "question": "Which of these statements is incorrect about gedit?",
    "options": [
      "It supports syntax highlighting",
      "It supports plugins and snippets",
      "It cannot edit programming files",
      "It is open-source"
    ],
    "answer": "It cannot edit programming files"
  },
  {
    "question": "In gedit, what does the status bar show?",
    "options": [
      "System notifications",
      "Line number, column number, and file status",
      "CPU usage",
      "Font size"
    ],
    "answer": "Line number, column number, and file status"
  },
  {
    "question": "Which keyboard shortcut opens the \"Replace\" dialog box?",
    "options": [
      "Ctrl + F",
      "Ctrl + H",
      "Ctrl + N",
      "Ctrl + Shift + F"
    ],
    "answer": "Ctrl + H"
  },
  {
    "question": "How can you enable \"Line Numbers\" in gedit?",
    "options": [
      "File → Save As",
      "Preferences → View → Display Line Numbers",
      "Edit → Enable Numbers",
      "Tools → Line Count"
    ],
    "answer": "Preferences → View → Display Line Numbers"
  },
  {
    "question": "What is the default theme color of gedit interface?",
    "options": [
      "Dark mode",
      "Light theme (white background)",
      "Blue tone",
      "High contrast"
    ],
    "answer": "Light theme (white background)"
  },
  {
    "question": "What is the main advantage of using gedit for programming?",
    "options": [
      "Built-in compiler",
      "Drag-and-drop coding",
      "Syntax highlighting and simplicity",
      "Auto error correction"
    ],
    "answer": "Syntax highlighting and simplicity"
  }
  

  
];
function shuffle(array) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}
function App() {
  // -------------------
  // State Declarations
  // -------------------
  const [startTime, setStartTime] = useState(null);
  const [pastScores, setPastScores] = useState(() => JSON.parse(localStorage.getItem("quizScores")) || []);
  const [endTime, setEndTime] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [quizMode, setQuizMode] = useState("welcome");
  const [questionsCount, setQuestionsCount] = useState(20);
  const [showHint, setShowHint] = useState(false);
  const [visits, setVisits] = useState(null);
  const [isFirebaseLoaded, setIsFirebaseLoaded] = useState(true);
  const hasIncremented = useRef(false);
  const incrementCompleted = useRef(false);

  // -------------------
  // Timer State
  // -------------------
  const [timeLeft, setTimeLeft] = useState(null);

  // -------------------
  // Effects
  // -------------------
  // Load scores
  useEffect(() => {
    const savedScores = localStorage.getItem("quizScores");
    if (savedScores) {
      setPastScores(JSON.parse(savedScores));
    }
  }, []);

  // Page visits: subscribe and increment once on mount
  useEffect(() => {
    const visitsRef = ref(db, "GeditVisits/total");
    let unsubscribe;
    let timeoutId;
    
    const initializeFirebase = async () => {
      try {
        console.log("Starting Firebase initialization...");
        
        // Set a timeout fallback in case Firebase is slow
        timeoutId = setTimeout(() => {
          console.warn("Firebase taking too long, showing app anyway");
          setIsFirebaseLoaded(true);
        }, 8000); // 8 second timeout
        
        // Start listening first
        unsubscribe = onValue(visitsRef, (snapshot) => {
          console.log("Firebase data received:", snapshot.val());
          const val = snapshot.val();
          
          // Only set visits and mark as loaded if increment is completed OR if we haven't incremented yet
          if (incrementCompleted.current || !hasIncremented.current) {
            setVisits(val == null ? 0 : val);
            
            // Clear timeout and mark as loaded
            if (timeoutId) {
              clearTimeout(timeoutId);
              timeoutId = null;
            }
            setIsFirebaseLoaded(true);
          } else {
            console.log("Ignoring initial value, waiting for increment to complete...");
          }
        }, (error) => {
          console.error("Firebase onValue error:", error);
          if (timeoutId) {
            clearTimeout(timeoutId);
            timeoutId = null;
          }
          setIsFirebaseLoaded(true);
        });
        
        // Check if we should increment based on local session (10 minutes)
        const shouldIncrement = () => {
          const lastVisit = localStorage.getItem('lastVisitTime');
          const now = Date.now();
          const tenMinutes = 10 * 60 * 1000; // 10 minutes in milliseconds
          
          if (!lastVisit) {
            console.log("First visit, will increment");
            return true;
          }
          
          const timeDiff = now - parseInt(lastVisit);
          if (timeDiff > tenMinutes) {
            console.log(`Last visit was ${Math.round(timeDiff / 1000 / 60)} minutes ago, will increment`);
            return true;
          }
          
          console.log(`Last visit was ${Math.round(timeDiff / 1000)} seconds ago, skipping increment`);
          return false;
        };
        
        // Only increment once, even in StrictMode, and only if session allows
        if (!hasIncremented.current && shouldIncrement()) {
          hasIncremented.current = true;
          console.log("Incrementing visit counter...");
          
          await runTransaction(visitsRef, (current) => {
            const newValue = (current || 0) + 1;
            console.log("Transaction: current =", current, "new =", newValue);
            return newValue;
          });
          
          // Store current timestamp for session tracking
          localStorage.setItem('lastVisitTime', Date.now().toString());
          incrementCompleted.current = true;
          console.log("Transaction completed, increment finished, session updated");
        } else {
          incrementCompleted.current = true; // Already incremented or within session time
          if (!shouldIncrement()) {
            console.log("Skipping increment due to recent visit (within 10 minutes)");
          }
        }
        
      } catch (error) {
        console.error("Firebase initialization error:", error);
        if (timeoutId) {
          clearTimeout(timeoutId);
        }
        setIsFirebaseLoaded(true);
      }
    };
    
    initializeFirebase();
    
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  // Timer effect
  useEffect(() => {
    if (quizMode === "quiz" && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (quizMode === "quiz" && timeLeft === 0) {
      setShowResults(true);
      setEndTime(Date.now());
      setQuizMode("results");
    }
  }, [timeLeft, quizMode]);

  // -------------------
  // startQuiz Function
  // -------------------
  const startQuiz = (count = 20) => {
    const shuffledQuestions = shuffle([...rawQuestions]);
    setQuestions(shuffledQuestions.slice(0, count));
    setCurrentQuestion(0);
    setUserAnswers([]);
    setShowResults(false);
    setStartTime(Date.now());
    setEndTime(null);
    setQuizMode("quiz");
    setTimeLeft(600); // Start with 10 minutes
    const secondsPerQuestion = 30; // 30 seconds per question (adjust this value)
  setTimeLeft(count * secondsPerQuestion);
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    
    const correctAnswer = questions[currentQuestion].answer;
    const isAnswerCorrect = selectedOption === correctAnswer;
    
    setIsCorrect(isAnswerCorrect);
    setShowFeedback(true);
    
    setTimeout(() => {
      setShowFeedback(false);
      setUserAnswers([...userAnswers, selectedOption]);
      setSelectedOption(null);
      
      const next = currentQuestion + 1;
      if (next < questions.length) {
        setCurrentQuestion(next);
      } else {
        setShowResults(true);
        const end = Date.now();
        setEndTime(end);
        setQuizMode("results");
        
        const newEntry = {
          score: score + (isAnswerCorrect ? 1 : 0),
          total: questions.length,
          time: Math.round((end - startTime) / 1000),
          date: new Date().toLocaleString()
        };
        
        const updatedScores = [newEntry, ...pastScores];
        setPastScores(updatedScores);
        localStorage.setItem("quizScores", JSON.stringify(updatedScores));
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setQuizMode("welcome");
  };

  const score = userAnswers.reduce((acc, ans, index) => {
    return ans === questions[index].answer ? acc + 1 : acc;
  }, 0);

  const wrongAnswers = questions.filter((q, i) => userAnswers[i] !== q.answer);

  // Calculate progress percentage
  const progressPercentage = (currentQuestion / questions.length) * 100;
  
  const renderQuizSection = () => {
    if (quizMode === "welcome") {
      return (
        <div className="welcome-screen">
          <h2>Welcome to 	
Gedit Text Editor Quiz</h2>
          <p>Practice assessment questions on 	
Gedit Text Editor Quiz</p>
          
          <div className="quiz-options">
            <div className="question-count">
              <h3>How many questions?</h3>
              <div className="count-buttons">
                <button 
                  className={questionsCount === 10 ? "selected" : ""} 
                  onClick={() => setQuestionsCount(10)}
                >
                  10
                </button>
                <button 
                  className={questionsCount === 20 ? "selected" : ""} 
                  onClick={() => setQuestionsCount(20)}
                >
                  20
                </button>
                <button 
                  className={questionsCount === 50 ? "selected" : ""} 
                  onClick={() => setQuestionsCount(50)}
                >
                  30
                </button>
                <button 
                  className={questionsCount === rawQuestions.length ? "selected" : ""} 
                  onClick={() => setQuestionsCount(rawQuestions.length)}
                >
                  All ({rawQuestions.length})
                </button>
              </div>
            </div>
            
            <button className="start-button" onClick={() => startQuiz(questionsCount)}>
              Start Quiz
            </button>
          </div>
          
          {pastScores.length > 0 && (
            <div className="past-scores-preview">
              <h3>Previous Best: {Math.max(...pastScores.map(score => (score.score/score.total) * 100)).toFixed(0)}%</h3>
              <p>You've taken this quiz {pastScores.length} times</p>
            </div>
          )}
        </div>
      );
    }
    
    if (quizMode === "quiz") {
      return (
        <div className="quiz-box">
          <div className="quiz-header">
            <div className="progress-container">
              <div 
                className="progress-bar" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="question-counter">
              Question {currentQuestion + 1} of {questions.length}
            </div>
          </div>
          
          {questions[currentQuestion] && (
            <div className={`question-container ${showFeedback ? (isCorrect ? "correct-feedback" : "incorrect-feedback") : ""}`}>
              <h2 className="question-text">{questions[currentQuestion].question}</h2>
              
              <div className="options-container">
                {questions[currentQuestion].options.map((opt) => (
                  <button
                    key={opt}
                    className={`option-button ${selectedOption === opt ? "selected" : ""}`}
                    onClick={() => handleOptionSelect(opt)}
                    disabled={showFeedback}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              
              {showFeedback && (
                <div className="feedback">
                  {isCorrect ? (
                    <div className="correct">Correct!</div>
                  ) : (
                    <div className="incorrect">
                      
                      <h>{questions[currentQuestion].answer} </h>
                    </div>
                  )}
                </div>
              )}
              
              {!showFeedback && (
                <div className="control-buttons">
                  <button 
                    className="hint-button"
                    onClick={() => setShowHint(!showHint)}
                  >
                    {showHint ? "Hide Hint" : "Need a Hint?"}
                  </button>
                  
                  <button
                    className={`submit-button ${selectedOption ? "active" : ""}`}
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                  >
                    Submit Answer
                  </button>
                </div>
              )}
              
              {showHint && (
                <div className="hint-box">
                    <h>{questions[currentQuestion].answer} </h>
                </div>
              )}
            </div>
          )}
        </div>
      );
    }
    
    if (quizMode === "results") {
      const percentage = (score / questions.length) * 100;
      let feedback;
      
      if (percentage >= 90) {
        feedback = "Outstanding! You're an expert in Gedit Text Editor!";
      } else if (percentage >= 70) {
        feedback = "Great job! You have a solid understanding of the subject.";
      } else if (percentage >= 50) {
        feedback = "Good effort! Keep learning to improve your knowledge.";
      } else {
        feedback = "You might want to review the material again.";
      }
      
      return (
        <div className="result-box">
          <div className="score-display">
            <div className="score-circle">
              <div className="score-number">{score}</div>
              <div className="score-total">/ {questions.length}</div>
            </div>
            <h2 className="score-percentage">{percentage.toFixed(1)}%</h2>
          </div>
          
          <p className="score-feedback">{feedback}</p>
          
          {startTime && endTime && (
            <p className="time-taken">
              Time Taken: {(() => {
                const totalSeconds = Math.round((endTime - startTime) / 1000); 
                const hours = Math.floor(totalSeconds / 3600);
                const minutes = Math.floor((totalSeconds % 3600) / 60);
                const seconds = totalSeconds % 60;
                return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
              })()}
            </p>
          )}
          
          {wrongAnswers.length > 0 && (
            <div className="wrong-answers">
              <h3>Questions to Review:</h3>
              <div className="wrong-answers-list">
                {wrongAnswers.map((q, i) => (
                  <div key={i} className="wrong-answer-item">
                    <div className="question">{q.question}</div>
                    <div className="answers">
                      <div className="user-answer">
                        Your Answer: <span className="incorrect">{userAnswers[questions.indexOf(q)]}</span>
                      </div>
                      <div className="correct-answer">
                        Correct Answer: <span className="correct">{q.answer}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="result-buttons">
            <button className="restart-button" onClick={restartQuiz}>
              Back to Menu
            </button>
            <button className="retry-button" onClick={() => startQuiz(questions.length)}>
              Try Again
            </button>
          </div>
          
          <div className="past-scores">
            <h3>Your History:</h3>
            <div className="scores-table">
              <div className="table-header">
                <div className="date-cell">Date</div>
                <div className="score-cell">Score</div>
                <div className="time-cell">Time</div>
              </div>
              {pastScores.slice(0, 5).map((entry, idx) => (
                <div key={idx} className="table-row">
                  <div className="date-cell">{entry.date}</div>
                  <div className="score-cell">{entry.score}/{entry.total} ({((entry.score/entry.total)*100).toFixed(0)}%)</div>
                  <div className="time-cell">{entry.time}s</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
  };

  // Show loading screen until Firebase data is loaded
  if (!isFirebaseLoaded) {
    return (
      <div className="quiz-app-container">
        <div className="loading-screen">
          <h1>Gedit Text Editor Quiz</h1>
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Connecting ....</p>
            {/* <small>Getting visit count from Firebase</small> */}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-app-container">
      <header>
        <h1> Gedit Text Editor Quizz</h1>
        
        <p>Note: if Answer is wrong <b>Correct Answer will be shown Bellow</b></p>
        <p><b>Hint </b> : Click on "Need a hint" button if you don't Know the Answer</p>
      </header>
      <main>
        {renderQuizSection()}
      </main>
      <footer>
        <p>Practice  Gedit Text Editor assignment Questions</p>
        <div className="disclaimer">
        {/* <p><em>Note: This quiz was generated using ChatGPT for educational and revision purposes. We are not responsible for any incorrect answers. Please verify with official sources when in doubt.</em></p> */}
      </div>

       <div className="visit-counter">Total visits: {visits === null ? "..." : visits}</div>
      
      </footer>
      
    </div>
    
  );
}

export default App;