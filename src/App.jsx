import { useEffect, useState } from "react";
import Description from "./components/Description/Description";
import Options from "./components/Options/Options";
import Feedback from "./components/Feedback/Feedback";
import Notification from "./components/Notification/Notification";
import styles from "./App.module.css";

const initialState = () => {
  const saved = localStorage.getItem("feedback");
  return saved ? JSON.parse(saved) : { good: 0, neutral: 0, bad: 0 };
};

export default function App() {
  const [feedback, setFeedback] = useState(initialState);

  useEffect(() => {
    localStorage.setItem("feedback", JSON.stringify(feedback));
  }, [feedback]);

  const updateFeedback = type => {
    console.log("clicked:", type);
    setFeedback(prev => ({
      ...prev,
      [type]: prev[type] + 1,
    }));
  };

  const resetFeedback = () => {
    setFeedback({ good: 0, neutral: 0, bad: 0 });
  };

  const { good, neutral, bad } = feedback;
  const total = good + neutral + bad;
  const positive = total ? Math.round((good / total) * 100) : 0;

  return (
    <div className={styles.app}>
      <Description />

      <Options
        onLeaveFeedback={updateFeedback}
        onReset={resetFeedback}
        total={total}
      />

      {total > 0 ? (
        <Feedback
          good={good}
          neutral={neutral}
          bad={bad}
          total={total}
          positive={positive}
        />
      ) : (
        <Notification />
      )}
    </div>
  );
}
