import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate: Date;
}

export const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +targetDate - +new Date();
    
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const formatNumber = (num: number) => String(num).padStart(2, "0");

  return (
    <div className="flex gap-4 md:gap-8 mb-8">
      <div className="flex flex-col items-center">
        <div className="bg-primary/5 backdrop-blur-md border border-primary/30 shadow-lg shadow-primary/20 rounded-lg px-6 py-4 md:px-10 md:py-6 min-w-[80px] md:min-w-[120px]">
          <div className="text-4xl md:text-6xl font-bold text-foreground">
            {timeLeft.days}
          </div>
        </div>
        <div className="text-sm md:text-base text-muted-foreground mt-2 uppercase tracking-wider">
          Day
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="bg-primary/5 backdrop-blur-md border border-primary/30 shadow-lg shadow-primary/20 rounded-lg px-6 py-4 md:px-10 md:py-6 min-w-[80px] md:min-w-[120px]">
          <div className="text-4xl md:text-6xl font-bold text-foreground">
            {formatNumber(timeLeft.hours)}
          </div>
        </div>
        <div className="text-sm md:text-base text-muted-foreground mt-2 uppercase tracking-wider">
          Hrs
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="bg-primary/5 backdrop-blur-md border border-primary/30 shadow-lg shadow-primary/20 rounded-lg px-6 py-4 md:px-10 md:py-6 min-w-[80px] md:min-w-[120px]">
          <div className="text-4xl md:text-6xl font-bold text-foreground">
            {formatNumber(timeLeft.minutes)}
          </div>
        </div>
        <div className="text-sm md:text-base text-muted-foreground mt-2 uppercase tracking-wider">
          Min
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="bg-primary/5 backdrop-blur-md border border-primary/30 shadow-lg shadow-primary/20 rounded-lg px-6 py-4 md:px-10 md:py-6 min-w-[80px] md:min-w-[120px]">
          <div className="text-4xl md:text-6xl font-bold text-foreground">
            {formatNumber(timeLeft.seconds)}
          </div>
        </div>
        <div className="text-sm md:text-base text-muted-foreground mt-2 uppercase tracking-wider">
          Sec
        </div>
      </div>
    </div>
  );
};
