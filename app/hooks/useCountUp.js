import { useState, useEffect } from "react";

// We allow the user to pass in the target number and how long it should take (default 1.5s)
export function useCountUp(targetNumber, duration = 1500) {
  const [currentNumber, setCurrentNumber] = useState(0);

  useEffect(() => {
    let startTime = null;

    const updateNumber = (currentTimeTimestamp) => {
      // 1. Mark the starting line
      // On the very first frame, record the exact time we started.
      if (!startTime) {
        startTime = currentTimeTimestamp;
      }

      // 2. Calculate the progress (from 0.0 to 1.0)
      // Example: If 750ms have passed out of 1500ms, progress is 0.5 (50%)
      const timePassed = currentTimeTimestamp - startTime;
      let progress = timePassed / duration;
      
      // Make sure progress never accidentally goes over 100%
      if (progress > 1) progress = 1; 

      // 3. The "Ease-Out" Magic
      // If we just multiplied progress * targetNumber, the animation would be a straight, robotic line.
      // This specific formula (easeOutQuart) bends the line so it slows down right at the end.
      const easeProgress = 1 - Math.pow(1 - progress, 4);

      // 4. Update the React state
      // Multiply our curved progress by the target number, and round it to a whole number.
      const calculatedNumber = Math.floor(easeProgress * targetNumber);
      setCurrentNumber(calculatedNumber);

      // 5. The Brakes
      // Only ask for the next frame if we haven't reached 100% yet.
      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    };

    // The Ignition
    requestAnimationFrame(updateNumber);

  }, [targetNumber, duration]);

  // Finally, the hook just returns whatever the current number is
  return currentNumber;
}