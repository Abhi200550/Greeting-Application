import React, { useState, useEffect } from 'react';
import { Sun, Sunrise, Sunset, Moon, Clock } from 'lucide-react';

function App() {
  const [time, setTime] = useState(new Date());
  const [greeting, setGreeting] = useState('');
  const [icon, setIcon] = useState<React.ReactNode>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const hours = time.getHours();
    if (hours >= 5 && hours < 12) {
      setGreeting('Good Morning');
      setIcon(<Sunrise className="w-8 h-8 text-amber-500 animate-bounce" />);
    } else if (hours >= 12 && hours < 17) {
      setGreeting('Good Afternoon');
      setIcon(<Sun className="w-8 h-8 text-yellow-500 animate-spin-slow" />);
    } else if (hours >= 17 && hours < 21) {
      setGreeting('Good Evening');
      setIcon(<Sunset className="w-8 h-8 text-orange-500 animate-pulse" />);
    } else {
      setGreeting('Good Night');
      setIcon(<Moon className="w-8 h-8 text-blue-500 animate-pulse" />);
    }
  }, [time]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            {icon}
            <h1 className="text-3xl font-bold text-white">{greeting}</h1>
          </div>
          <Clock className="w-6 h-6 text-white animate-pulse" />
        </div>
        
        <div className="text-center">
          <p className="text-5xl font-bold text-white mb-4 tracking-wider">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
          <p className="text-white/80 font-medium">
            {time.toLocaleDateString(undefined, { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        <div className="mt-8 bg-white/5 rounded-xl p-4">
          <p className="text-white/90 text-center text-sm">
            Your daily companion for time-aware greetings
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;