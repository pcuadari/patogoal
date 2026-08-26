import { useState } from "react";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);

  if (started) {
    return (
      <main>
        <h1>☀️ Good afternoon, Pilar</h1>

        <h2>Let's start your day.</h2>

        <div className="dashboard">
          <div className="card">
            <h3>🎯 Today's Focus</h3>
            <p>Choose one thing that would make today feel successful.</p>
          </div>

          <div className="card">
            <h3>📋 Tasks</h3>
            <p>Your daily tasks will live here.</p>
          </div>

          <div className="card">
            <h3>🧠 Future You</h3>
            <p>One small step toward the life you're building.</p>
          </div>
        </div>

        <button onClick={() => setStarted(false)}>
          ← Back
        </button>
      </main>
    );
  }

  return (
    <main>
      <h1>🐥 PatoGoal</h1>

      <h2>Your Personal Operating System</h2>

      <p className="welcome">
        Good afternoon, Pilar 👋
      </p>

      <p className="description">
        Every small step today builds the future you're working toward.
      </p>

      <button onClick={() => setStarted(true)}>
        Start My Day
      </button>
    </main>
  );
}

export default App;
