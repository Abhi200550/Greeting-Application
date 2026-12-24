import { useClock } from './hooks/useClock';
import { greetingFor } from './domain/greeting';
import { Sun, Sunrise, Sunset, Moon, Clock } from 'lucide-react';

function App() {
  const time = useClock();
  const greeting = greetingFor(time.getHours());
  const icon = {
    'Good Morning': <Sunrise className="w-8 h-8 text-amber-500 animate-bounce" />,
    'Good Afternoon': <Sun className="w-8 h-8 text-yellow-500 animate-spin-slow" />,
    'Good Evening': <Sunset className="w-8 h-8 text-orange-500 animate-pulse" />,
    'Good Night': <Moon className="w-8 h-8 text-blue-500 animate-pulse" />,
  }[greeting];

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