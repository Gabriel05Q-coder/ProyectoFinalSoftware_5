import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../common/Header';
import {
  Gamepad2,
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

interface EducationalGameScreenProps {
  onOpenNotifications: () => void;
}

export const EducationalGameScreen: React.FC<EducationalGameScreenProps> = ({
  onOpenNotifications
}) => {
  const { triviaQuestions, setScreen } = useApp();

  const [gameState, setGameState] = useState<'intro' | 'playing' | 'finished'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(20);
  const [lives, setLives] = useState(3);

  const currentQ = triviaQuestions[currentQuestionIndex];

  // Timer countdown while playing
  useEffect(() => {
    if (gameState !== 'playing' || isAnswerSubmitted) return;

    if (timer <= 0) {
      handleTimeOut();
      return;
    }

    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState, isAnswerSubmitted, timer]);

  const handleStartGame = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setTimer(20);
    setLives(3);
  };

  const handleTimeOut = () => {
    setIsAnswerSubmitted(true);
    setLives(prev => {
      const nextLives = prev - 1;
      if (nextLives <= 0) {
        setTimeout(() => setGameState('finished'), 1500);
      }
      return nextLives;
    });
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(idx);
    setIsAnswerSubmitted(true);

    if (idx === currentQ.correctAnswer) {
      setScore(prev => prev + 100 + timer * 2);
    } else {
      setLives(prev => {
        const nextLives = prev - 1;
        if (nextLives <= 0) {
          setTimeout(() => setGameState('finished'), 1500);
        }
        return nextLives;
      });
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < triviaQuestions.length && lives > 0) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
      setTimer(20);
    } else {
      setGameState('finished');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBD4] pb-24 md:pb-12">
      <Header
        title="Comunidad Inteligente"
        showBack
        onBack={() => setScreen('home')}
        onOpenNotifications={onOpenNotifications}
      />

      <main className="max-w-2xl mx-auto px-4 pt-3 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-[#527B45] uppercase tracking-wider">
              Juego Educativo Comunitario (UTP)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#254C32] tracking-tight">
              Eco-Trivia & Cultura de Olá
            </h2>
          </div>
          <div className="p-2.5 rounded-2xl bg-[#527B45]/15 text-[#527B45]">
            <Gamepad2 className="w-6 h-6 stroke-[2.2]" />
          </div>
        </div>

        {/* State: INTRO / INSTRUCCIONES */}
        {gameState === 'intro' && (
          <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-card text-center space-y-4">
            <div className="w-20 h-20 rounded-3xl bg-[#A8BE83]/30 border border-[#A8BE83] flex items-center justify-center text-[#254C32] mx-auto shadow-sm">
              <Trophy className="w-10 h-10 stroke-[2]" />
            </div>

            <div>
              <h3 className="text-xl font-black text-[#254C32]">
                ¡Demuestra cuánto sabes sobre Olá y el medio ambiente!
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-md mx-auto leading-relaxed">
                Aprende sobre la historia de Coclé, los hermosos Picachos de Olá, la clasificación correcta de residuos y el funcionamiento de los servicios públicos municipales.
              </p>
            </div>

            {/* Instrucciones del juego */}
            <div className="bg-[#FDFBD4]/60 p-4 rounded-2xl border border-[#E3DFBA] text-left text-xs space-y-2">
              <h4 className="font-black text-[#254C32] uppercase tracking-wider">
                Instrucciones del Juego:
              </h4>
              <ul className="space-y-1.5 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#527B45]" />
                  <span>Tienes <strong>20 segundos</strong> por cada pregunta.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#527B45]" />
                  <span>Cuentas con <strong>3 vidas (❤️ ❤️ ❤️)</strong>.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#527B45]" />
                  <span>Recibirás retroalimentación educativa inmediata tras cada respuesta.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#527B45]" />
                  <span>Gana puntos extra por rapidez al responder.</span>
                </li>
              </ul>
            </div>

            <button
              onClick={handleStartGame}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#527B45] text-white text-sm font-extrabold hover:bg-[#436737] shadow-card transition-all active:scale-98 flex items-center justify-center gap-2"
            >
              <span>Comenzar Juego Ahora</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* State: PLAYING */}
        {gameState === 'playing' && currentQ && (
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E3DFBA] shadow-card space-y-4">
            {/* Top Score, Lives and Timer bar */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 text-xs font-bold">
              <div className="flex items-center gap-1.5">
                <span className="text-gray-400">Pregunta:</span>
                <span className="text-[#254C32]">{currentQuestionIndex + 1} de {triviaQuestions.length}</span>
              </div>

              <div className="flex items-center gap-1 text-rose-500">
                {Array.from({ length: 3 }).map((_, i) => (
                  <span key={i} className={`text-sm ${i < lives ? 'opacity-100' : 'opacity-20'}`}>
                    ❤️
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1 text-[#E69526]">
                <Clock className="w-4 h-4 animate-spin" />
                <span className="font-mono text-sm">{timer}s</span>
              </div>

              <div className="flex items-center gap-1 text-[#527B45]">
                <Trophy className="w-4 h-4" />
                <span>{score} pts</span>
              </div>
            </div>

            {/* Category badge */}
            <span className="px-2.5 py-0.5 rounded-full bg-[#A8BE83]/30 text-[#254C32] text-[10px] font-black uppercase tracking-wider inline-block">
              {currentQ.category}
            </span>

            {/* Question Text */}
            <h3 className="text-base sm:text-lg font-black text-[#254C32] leading-snug">
              {currentQ.question}
            </h3>

            {/* Options */}
            <div className="space-y-2 pt-1">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = 'bg-white hover:bg-[#F3F0D9] border-[#E3DFBA] text-[#254C32]';

                if (isAnswerSubmitted) {
                  if (idx === currentQ.correctAnswer) {
                    btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-900 font-extrabold';
                  } else if (idx === selectedAnswer) {
                    btnStyle = 'bg-rose-100 border-rose-400 text-rose-900 font-extrabold';
                  } else {
                    btnStyle = 'bg-gray-50 border-gray-200 text-gray-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswerSubmitted}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold transition-all flex items-center justify-between text-left ${btnStyle} shadow-2xs`}
                  >
                    <span>{opt}</span>
                    {isAnswerSubmitted && idx === currentQ.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />
                    )}
                    {isAnswerSubmitted && idx === selectedAnswer && idx !== currentQ.correctAnswer && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation / Feedback (UTP Requirement) */}
            {isAnswerSubmitted && (
              <div className="p-3.5 rounded-2xl bg-[#FDFBD4] border border-[#E3DFBA] text-xs space-y-2 animate-in fade-in">
                <span className="font-black text-[#527B45] uppercase tracking-wider block">
                  💡 Explicación Educativa:
                </span>
                <p className="text-gray-700 leading-relaxed">
                  {currentQ.explanation}
                </p>

                <button
                  onClick={handleNextQuestion}
                  className="w-full py-2.5 rounded-xl bg-[#527B45] text-white font-bold text-xs hover:bg-[#436737] transition-all flex items-center justify-center gap-1.5"
                >
                  <span>
                    {currentQuestionIndex + 1 < triviaQuestions.length && lives > 0
                      ? 'Siguiente Pregunta'
                      : 'Ver Resultados Finales'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* State: FINISHED */}
        {gameState === 'finished' && (
          <div className="bg-white rounded-3xl p-6 border border-[#E3DFBA] shadow-card text-center space-y-4 animate-in zoom-in-95">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-[#527B45] flex items-center justify-center mx-auto shadow-sm">
              <Trophy className="w-10 h-10 stroke-[2.2]" />
            </div>

            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45] bg-[#527B45]/10 px-3 py-1 rounded-full">
                ¡Juego Terminado!
              </span>
              <h3 className="text-2xl font-black text-[#254C32] mt-2">
                Puntaje Final: {score} Puntos
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                {score >= 400
                  ? '¡Excelente! Eres un ciudadano ejemplar y gran conocedor del Distrito de Olá.'
                  : '¡Buen intento! Sigue participando para aprender más sobre reciclaje y tu comunidad.'}
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleStartGame}
                className="flex-1 py-3 px-4 rounded-xl bg-[#527B45] text-white text-xs font-bold hover:bg-[#436737] shadow-sm flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Jugar de Nuevo</span>
              </button>
              <button
                onClick={() => setScreen('home')}
                className="flex-1 py-3 px-4 rounded-xl border border-[#E3DFBA] text-[#254C32] text-xs font-bold hover:bg-[#F3F0D9]"
              >
                Volver al Inicio
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
