import moment from 'moment';
import { useEffect, useState } from 'react';

const UseTimer = (epoch: number | undefined): string => {
  const [time, setTime] = useState('');

  // one epoch ~ 14 hour = 50400ms;
  const calcTime = () => {
    if (epoch === undefined) return '';
    const epochTime = 12;
    const currentTime = moment().unix();
    const endDate = Math.floor((epoch * epochTime) / 24);
    const deadline = moment().add(endDate, 'days').endOf('day').unix();

    const diff = deadline - currentTime;
    const days = diff > 0 ? Math.floor(diff / 60 / 60 / 24) : 0;
    const hours = diff > 0 ? Math.floor(diff / 60 / 60) % 24 : 0;
    const minutes = diff > 0 ? Math.floor(diff / 60) % 60 : 0;
    const seconds = diff > 0 ? Math.floor(diff) % 60 : 0;

    return `${days}d:${hours}h:${minutes}m:${seconds}s`;
  };

  useEffect(() => {
    if (epoch === undefined) return;
    setTime(calcTime());
    const t = setInterval(() => {
      setTime(calcTime());
    }, 5000);

    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [epoch]);

  return time;
};

export default UseTimer;
