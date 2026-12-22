import { useEffect, useState } from 'react';

const TOTAL_STEPS = 30;
const STEP_TIME = 30; 

// NOVA komponenta: broj koji pri učitavanju "odbroji" od 0 do target
export const CountUp = ({ target }) => {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    let step = 0;

    const intervalId = setInterval(() => {
      step = step + 1;
      setCurrentValue(Math.round((target * step) / TOTAL_STEPS));

      if (step >= TOTAL_STEPS) {
        clearInterval(intervalId);
      }
    }, STEP_TIME);

    return () => {
      clearInterval(intervalId);
    };
  }, [target]);

  return <span>{currentValue}</span>;
};