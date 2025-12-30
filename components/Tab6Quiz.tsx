import React, { useState } from 'react';
import { Check, X, Award } from 'lucide-react';
import { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "In Client-Side Discovery, who is responsible for load balancing?",
    options: ["The Service Registry", "The Client", "The API Gateway", "The Database"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is the primary role of the Service Registry?",
    options: ["To store user passwords", "To act as a dynamic 'phonebook' of IPs", "To host the actual application code", "To encrypt network traffic"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "How does the Registry know if a service has crashed?",
    options: ["Manual user report", "It guesses", "Missing Heartbeats/Health Checks", "The Client tells it"],
    correctAnswer: 2
  }
];

export const Tab6Quiz: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (qId: number, optionIdx: number) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) score++;
    });
    return score;
  };

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Knowledge Check</h2>
        <p className="text-slate-400">Test your understanding of Service Discovery concepts.</p>
      </div>

      <div className="space-y-6">
        {questions.map((q, idx) => (
          <div key={q.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-lg font-medium text-white mb-4"><span className="text-blue-500 mr-2">{idx + 1}.</span> {q.question}</h3>
            <div className="space-y-2">
              {q.options.map((opt, optIdx) => {
                const isSelected = selectedAnswers[q.id] === optIdx;
                const isCorrect = q.correctAnswer === optIdx;
                let btnClass = "w-full text-left p-3 rounded-lg border transition-all ";
                
                if (showResults) {
                  if (isCorrect) btnClass += "bg-green-900/40 border-green-500 text-green-200";
                  else if (isSelected) btnClass += "bg-red-900/40 border-red-500 text-red-200";
                  else btnClass += "border-slate-700 opacity-50";
                } else {
                  if (isSelected) btnClass += "bg-blue-600 border-blue-500 text-white";
                  else btnClass += "bg-slate-900 border-slate-700 hover:bg-slate-800 text-slate-300";
                }

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelect(q.id, optIdx)}
                    className={btnClass}
                  >
                    <div className="flex justify-between items-center">
                      <span>{opt}</span>
                      {showResults && isCorrect && <Check size={18} className="text-green-400" />}
                      {showResults && isSelected && !isCorrect && <X size={18} className="text-red-400" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pb-8">
        {!showResults ? (
          <button 
            onClick={() => setShowResults(true)}
            disabled={Object.keys(selectedAnswers).length < questions.length}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold rounded-full shadow-lg transition-transform hover:scale-105"
          >
            Submit Answers
          </button>
        ) : (
          <div className="text-center animate-bounce-in">
             <div className="inline-block p-4 bg-slate-800 rounded-full border border-slate-600 mb-4">
               <Award size={48} className="text-yellow-400" />
             </div>
             <h3 className="text-2xl font-bold text-white mb-2">
               You scored {calculateScore()} / {questions.length}
             </h3>
             <button 
               onClick={() => { setShowResults(false); setSelectedAnswers({}); }}
               className="text-blue-400 hover:text-blue-300 underline"
             >
               Try Again
             </button>
          </div>
        )}
      </div>
    </div>
  );
};
