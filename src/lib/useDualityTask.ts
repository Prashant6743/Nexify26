"use client";
import { useState, useEffect } from 'react';

const SESSION_KEY = "nexify26_duality_complete";

export function useDualityTask() {
  const [taskCompleted, setTaskCompleted] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const completed = sessionStorage.getItem(SESSION_KEY);
    if (completed === "1") {
      setTaskCompleted(true);
    }
  }, []);

  const markCompleted = () => {
    sessionStorage.setItem(SESSION_KEY, "1");
    setTaskCompleted(true);
  };

  return { taskCompleted, markCompleted, isMounted };
}
