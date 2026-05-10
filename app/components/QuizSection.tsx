'use client';

import { useState } from 'react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: 'What is bookkeeping?',
    options: [
      'The process of spending money wisely',
      'The process of recording all financial transactions of a business or institution',
      'The process of borrowing money from banks',
      'The process of paying taxes to the government',
    ],
    correct: 1,
    explanation:
      'Bookkeeping is the systematic process of recording every financial transaction — every time money comes in or goes out — so that the institution always knows its financial position.',
  },
  {
    id: 2,
    question: 'What does "Income" mean in bookkeeping?',
    options: [
      'Money spent on expenses like stock and wages',
      'Money borrowed from friends or suppliers',
      'Money received by the institution (sales, fees, donations)',
      'Money owed to suppliers',
    ],
    correct: 2,
    explanation:
      'Income is money received. For a tuckshop it includes sales; for a school it includes fees and donations. Any money coming IN is income.',
  },
  {
    id: 3,
    question: 'If a tuckshop earns $500 in income and spends $320 in expenses, what is the result?',
    options: [
      'A loss of $820',
      'A profit of $820',
      'A loss of $180',
      'A profit of $180',
    ],
    correct: 3,
    explanation:
      'Profit = Income − Expenses = $500 − $320 = $180. Because income is higher than expenses, this is a profit of $180.',
  },
  {
    id: 4,
    question: 'A Cash Book is used to:',
    options: [
      'Store physical cash securely in the office',
      'Record all money coming in and going out of the institution',
      'Calculate and pay tax to the government',
      'Keep track of employee attendance',
    ],
    correct: 1,
    explanation:
      'A cash book records every single transaction — money in on one side, money out on the other. It helps you track your financial position at any time.',
  },
  {
    id: 5,
    question: 'What should you do when you receive money from a customer?',
    options: [
      'Spend it immediately on restocking',
      'Hide it in a safe place and record it later',
      'Issue a receipt and record the transaction in the cash book',
      'Return it to the customer until you have a receipt book',
    ],
    correct: 2,
    explanation:
      'Always issue a receipt immediately when money is received. This gives the customer proof of payment and gives you a record to enter in your cash book.',
  },
  {
    id: 6,
    question: 'Which of the following is an example of an expense?',
    options: [
      'School fees received from students',
      'Donations received from the community',
      'Buying stock from a supplier',
      'Sales income from the tuckshop',
    ],
    correct: 2,
    explanation:
      'Expenses are money spent. Buying stock from a supplier is money going out, making it an expense. Income is money coming in.',
  },
  {
    id: 7,
    question: 'A LOSS occurs when:',
    options: [
      'Income equals expenses exactly',
      'Income is higher than expenses',
      'Expenses are higher than income',
      'Profits are reinvested in the institution',
    ],
    correct: 2,
    explanation:
      'Loss = when expenses exceed income. For example, if income is $200 but expenses are $280, the institution has a loss of $80. This means it is spending more than it earns.',
  },
  {
    id: 8,
    question: 'Stock control involves:',
    options: [
      'Controlling employee behaviour and discipline',
      'Managing customer relationships and satisfaction',
      'Recording goods bought, goods sold, and goods remaining',
      'Filing tax returns with the government',
    ],
    correct: 2,
    explanation:
      'Stock control means tracking every item: how much you started with (opening), how much came in (bought), how much went out (sold), and what remains. This prevents theft and guides reordering.',
  },
];

export default function QuizSection() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [current, setCurrent] = useState(0);

  const q = questions[current];
  const answered = answers[q.id] !== undefined;
  const isCorrect = answered && answers[q.id] === q.correct;

  function selectAnswer(optIdx: number) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
  }

  function handleNext() {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      setSubmitted(true);
    }
  }

  function handleReset() {
    setAnswers({});
    setSubmitted(false);
    setCurrent(0);
  }

  const score = Object.entries(answers).filter(
    ([id, ans]) => questions.find((q) => q.id === parseInt(id))?.correct === ans
  ).length;

  const scorePercent = Math.round((score / questions.length) * 100);

  function scoreLabel() {
    if (scorePercent >= 80) return { label: 'Excellent!', color: 'text-green-700', bg: 'bg-green-50 border-green-300' };
    if (scorePercent >= 60) return { label: 'Good Work!', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-300' };
    return { label: 'Keep Practising', color: 'text-red-600', bg: 'bg-red-50 border-red-300' };
  }

  if (submitted) {
    const { label, color, bg } = scoreLabel();
    return (
      <section id="quiz" className="section-anchor py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`rounded-3xl border-2 p-10 text-center ${bg}`}>
            <div className="text-6xl mb-4">{scorePercent >= 80 ? '🏆' : scorePercent >= 60 ? '⭐' : '📚'}</div>
            <h2 className={`text-4xl font-black mb-2 ${color}`}>{label}</h2>
            <p className="text-slate-600 mb-6">You scored</p>
            <div className={`text-6xl font-black mb-2 ${color}`}>{score}/{questions.length}</div>
            <div className="w-full bg-slate-200 rounded-full h-4 mb-8 max-w-xs mx-auto">
              <div
                className={`h-4 rounded-full ${scorePercent >= 80 ? 'bg-green-600' : scorePercent >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                style={{ width: `${scorePercent}%` }}
              />
            </div>
            <p className="text-slate-600 text-sm mb-8 max-w-md mx-auto">
              {scorePercent >= 80
                ? 'Outstanding! You have a strong understanding of bookkeeping for institutions. You are ready to start applying these skills.'
                : scorePercent >= 60
                ? 'Good effort! Review the modules on the concepts you missed and try again to achieve a higher score.'
                : 'Keep practising! Go back through the modules carefully and try the quiz again. Bookkeeping takes practice.'}
            </p>

            {/* Review answers */}
            <div className="text-left space-y-4 mb-8">
              {questions.map((q) => {
                const userAns = answers[q.id];
                const correct = userAns === q.correct;
                return (
                  <div key={q.id} className={`rounded-xl p-4 ${correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                    <p className="text-sm font-semibold text-slate-700 mb-2">
                      {correct ? '✓' : '✗'} Q{q.id}: {q.question}
                    </p>
                    {!correct && (
                      <p className="text-xs text-red-700 mb-1">
                        Your answer: <span className="font-medium">{q.options[userAns]}</span>
                      </p>
                    )}
                    <p className="text-xs text-green-700 mb-1">
                      Correct answer: <span className="font-medium">{q.options[q.correct]}</span>
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">{q.explanation}</p>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleReset}
              className="bg-green-600 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-green-700 transition-colors"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="section-anchor py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full">MODULE 06</div>
          <div className="h-px flex-1 bg-violet-100" />
        </div>

        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Knowledge Quiz
          </h2>
          <p className="text-lg text-slate-600">
            Test what you have learned. Answer all {questions.length} questions and get your score
            with detailed explanations.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-slate-500 mb-2">
            <span>Question {current + 1} of {questions.length}</span>
            <span>{Object.keys(answers).length} answered</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-violet-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((current + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 mb-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-violet-600 text-white w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0">
              {current + 1}
            </div>
            <h3 className="text-lg font-semibold text-slate-800 leading-snug pt-0.5">
              {q.question}
            </h3>
          </div>

          <div className="space-y-3">
            {q.options.map((option, idx) => {
              const selected = answers[q.id] === idx;
              const showResult = answered;
              const isRight = idx === q.correct;

              let optClass = 'border-slate-200 bg-slate-50 hover:border-violet-400 hover:bg-violet-50';
              if (showResult) {
                if (isRight) optClass = 'border-green-500 bg-green-50';
                else if (selected && !isRight) optClass = 'border-red-400 bg-red-50';
                else optClass = 'border-slate-200 bg-slate-50 opacity-60';
              } else if (selected) {
                optClass = 'border-violet-500 bg-violet-50';
              }

              return (
                <button
                  key={idx}
                  onClick={() => selectAnswer(idx)}
                  disabled={answered}
                  className={`quiz-option w-full text-left border-2 rounded-xl p-4 flex items-start gap-3 transition-all ${optClass}`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center text-xs font-bold ${
                      showResult
                        ? isRight
                          ? 'border-green-500 bg-green-500 text-white'
                          : selected
                          ? 'border-red-400 bg-red-400 text-white'
                          : 'border-slate-300'
                        : selected
                        ? 'border-violet-500 bg-violet-500 text-white'
                        : 'border-slate-300'
                    }`}
                  >
                    {showResult
                      ? isRight
                        ? '✓'
                        : selected
                        ? '✗'
                        : String.fromCharCode(65 + idx)
                      : selected
                      ? '●'
                      : String.fromCharCode(65 + idx)}
                  </div>
                  <span className="text-sm text-slate-700 leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {answered && (
            <div
              className={`mt-4 rounded-xl p-4 flex gap-3 ${
                isCorrect ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'
              }`}
            >
              <span className="text-xl">{isCorrect ? '🎉' : '💡'}</span>
              <div>
                <p className={`font-semibold text-sm mb-1 ${isCorrect ? 'text-green-700' : 'text-amber-700'}`}>
                  {isCorrect ? 'Correct!' : 'Not quite — here is why:'}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">{q.explanation}</p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            className="text-slate-500 hover:text-slate-700 disabled:opacity-30 flex items-center gap-1 text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!answered}
            className="bg-violet-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2 text-sm"
          >
            {current === questions.length - 1 ? 'View Results' : 'Next Question'}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Jump to any question */}
        <div className="mt-8 flex flex-wrap gap-2 justify-center">
          {questions.map((_, i) => {
            const isAns = answers[questions[i].id] !== undefined;
            const isCorrectAns = isAns && answers[questions[i].id] === questions[i].correct;
            return (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-9 h-9 rounded-lg text-sm font-bold transition-colors ${
                  i === current
                    ? 'bg-violet-600 text-white'
                    : isAns
                    ? isCorrectAns
                      ? 'bg-green-200 text-green-800'
                      : 'bg-red-200 text-red-800'
                    : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
