/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { MeasurableItem } from "../types";
import { PRESET_ITEMS, speakText } from "../data";
import { ItemSvg } from "./ItemSvg";
import { Award, CheckCircle, HelpCircle, ArrowRight, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface QuizModeProps {
  onSetQuizItems: (items: MeasurableItem[]) => void;
  isHiragana: boolean;
}

export const QuizMode: React.FC<QuizModeProps> = ({ onSetQuizItems, isHiragana }) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Define structured questions for the quiz
  const quizQuestions = React.useMemo(() => {
    // Generate questions by drawing randomly or selecting a curated set of items with varied difficulty
    const items = [...PRESET_ITEMS].sort(() => 0.5 - Math.random());
    return items.slice(0, 5).map((secretItem) => {
      // Create interesting alternatives
      const correct = secretItem.weight;
      const alternatives = new Set<number>();
      alternatives.add(correct);

      // Simple heuristic for believable distracted weights with a safety limit
      let attempts = 0;
      while (alternatives.size < 4 && attempts < 100) {
        attempts++;
        const step = [10, 20, 50, 100][Math.floor(Math.random() * 4)];
        const multiplier = Math.floor(Math.random() * 9) - 4; // -4 to +4
        const randAlt = correct + multiplier * step;
        if (randAlt > 0 && randAlt <= 1000) {
          alternatives.add(randAlt);
        }
      }

      // If we still don't have 4 alternatives (e.g. if attempts maxed out),
      // let's fill manually with guaranteed safe values
      const fallbacks = [50, 100, 150, 200, 300, 400, 500, 600, 700, 800, 900];
      for (const val of fallbacks) {
        if (alternatives.size >= 4) break;
        alternatives.add(val);
      }

      return {
        item: secretItem,
        options: Array.from(alternatives).sort((a, b) => a - b),
        correctAnswer: correct,
      };
    });
  }, [quizFinished]);

  const currentQuestion = quizQuestions[currentQuestionIdx];

  // Load the secret item onto the scale when question changes
  useEffect(() => {
    if (currentQuestion && !quizFinished) {
      onSetQuizItems([currentQuestion.item]);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  }, [currentQuestionIdx, quizFinished, onSetQuizItems]);

  const handleSelectAnswer = (option: number) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    const isCorrect = option === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore((s) => s + 1);
      // Play a happy synthesizer ding sound
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
        osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.3); // C6
        
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.55);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.6);
      } catch (e) {}

      // Text to speech narration
      const itemName = isHiragana ? currentQuestion.item.hiragana : currentQuestion.item.name;
      const speechText = isHiragana
        ? `せいかいです！おもさは ${currentQuestion.correctAnswer}グラム。なかみは ${itemName} でした！`
        : `正解です！重さは ${currentQuestion.correctAnswer}グラム。中身は ${itemName} でした！`;
      speakText(speechText);
    } else {
      // Play an error/dull tone
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, audioCtx.currentTime); // A3
        osc.frequency.setValueAtTime(196, audioCtx.currentTime + 0.15); // G3
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } catch (e) {}

      const speechText = isHiragana
        ? `おしい！もういちど目もりを読んでみよう。`
        : `おしい！もう一度メモリを読んでみてください。`;
      speakText(speechText);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < quizQuestions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      // Final congratulations read out with delay
      setTimeout(() => {
        const text = isHiragana
          ? `クイズをクリアしました！ごうけいは ${score}点でした！素晴らしいです！`
          : `クイズをクリアしました！合計は ${score}点でした！素晴らしいです！`;
        speakText(text);
      }, 500);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIdx(0);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-6 shadow-md border border-indigo-100 text-center flex flex-col justify-center items-center py-10" id="quiz-finished-root">
        <motion.div
          initial={{ scale: 0.1, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
          className="w-24 h-24 bg-indigo-150 text-indigo-700 rounded-full flex items-center justify-center p-3 mb-4 shadow-md"
        >
          <Award className="w-16 h-16" />
        </motion.div>

        <h2 className="text-2xl font-black text-indigo-900 mb-2">
          {isHiragana ? "クイズ おわり！" : "クイズ終了！"}
        </h2>
        
        <p className="text-slate-600 font-bold mb-6">
          {isHiragana 
            ? `5もん ちゅう ${score}もん せいかい！` 
            : `5問中 ${score}問 正解でした！`}
        </p>

        {/* Evaluation star graphics */}
        <div className="flex gap-2.5 mb-8">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`text-4xl ${i < score ? "text-yellow-400" : "text-slate-300"}`}
            >
              ★
            </motion.div>
          ))}
        </div>

        <button
          onClick={restartQuiz}
          className="flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-base rounded-2xl shadow-md transition-all cursor-pointer hover:scale-105 active:scale-95"
        >
          <RotateCcw className="w-5 h-5" />
          {isHiragana ? "もういっかい やる！" : "もう一度プレイする"}
        </button>
      </div>
    );
  }

  const { item, options, correctAnswer } = currentQuestion;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 flex flex-col gap-5 h-full" id="quiz-active-root">
      
      {/* Quiz Header & Tracker */}
      <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
        <div>
          <span className="text-xs bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-xl font-bold font-sans">
            {isHiragana ? "おもさあて クイズ" : "重さ当てクイズ"}
          </span>
          <span className="text-xs text-slate-500 font-bold ml-2">
            {isHiragana ? `だい ${currentQuestionIdx + 1} 問` : `第 ${currentQuestionIdx + 1} 問`}
          </span>
        </div>
        <div className="text-xs font-mono font-bold text-slate-600 bg-white/80 border border-slate-200/50 px-2.5 py-1 rounded-xl">
          {isHiragana ? `ポイント: ${score} / 5` : `スコア: ${score} / 5`}
        </div>
      </div>

      {/* Main Question Display */}
      <div className="text-center py-2 flex-1 flex flex-col justify-center">
        <h3 className="text-lg font-extrabold text-slate-800 tracking-tight leading-snug">
          {isHiragana 
            ? "はかりの 赤い針を よく読んで、おもさを あててね！" 
            : "はかりの赤い針が指す目盛りを読み取って、重さを答えてね！"}
        </h3>
        
        {/* Helper label */}
        <p className="text-xs text-slate-400 mt-1 flex items-center justify-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" />
          {isHiragana
            ? "はかりの上には「なぞのプレゼント箱」がのっているよ。"
            : "はかりの上には謎のプレゼントボックスが載っています。"}
        </p>

        {/* Visual box indicator showing that the item on scale is hidden inside a surprise present box! */}
        <div className="my-5 flex justify-center items-center">
          <div className="relative w-44 h-44 bg-gradient-to-tr from-indigo-150 to-indigo-50 border-4 border-dashed border-indigo-200 rounded-3xl flex flex-col items-center justify-center shadow-inner overflow-hidden">
            <AnimatePresence mode="wait">
              {!isAnswered ? (
                <motion.div
                  key="mystery-box"
                  initial={{ scale: 0.8, rotate: -5 }}
                  animate={{ scale: [1, 1.05, 1, 1.05, 1], rotate: [-2, 2, -2, 2, -2] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="flex flex-col items-center"
                >
                  <span className="text-5xl drop-shadow-md select-none">🎁</span>
                  <span className="text-xs font-black text-indigo-700 bg-indigo-100/85 px-2.5 py-0.5 rounded-full mt-2 font-sans">
                    ? g
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.3, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="flex flex-col items-center p-3"
                >
                  <div className="w-20 h-20 bg-emerald-50 rounded-2xl p-1 shadow-sm border border-emerald-100 flex items-center justify-center mb-1">
                    <ItemSvg type={item.svgType} className="w-18 h-18" />
                  </div>
                  <span className="text-base font-black text-slate-800 leading-none mt-1">
                    {isHiragana ? item.hiragana : item.name}
                  </span>
                  <span className="text-xs bg-emerald-100 text-emerald-850 px-2 py-0.5 rounded-full font-mono font-bold mt-1.5">
                    {item.weight}g
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Choice Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => {
          const isSelected = selectedAnswer === opt;
          const isCorrect = opt === correctAnswer;
          let btnClass = "bg-slate-50 hover:bg-slate-100 border-2 border-slate-200/85 text-slate-800";

          if (isAnswered) {
            if (isCorrect) {
              btnClass = "bg-emerald-50 border-emerald-500 text-emerald-800 font-extrabold ring-4 ring-emerald-100";
            } else if (isSelected) {
              btnClass = "bg-rose-50 border-rose-500 text-rose-800 line-through opacity-80 shadow-inner";
            } else {
              btnClass = "bg-slate-100 border-slate-200 text-slate-400 opacity-50 cursor-not-allowed";
            }
          }

          return (
            <button
              key={opt}
              disabled={isAnswered}
              onClick={() => handleSelectAnswer(opt)}
              className={`py-4 px-3 rounded-2xl font-mono text-lg font-black transition-all cursor-pointer shadow-sm text-center tracking-wider flex items-center justify-center ${btnClass} ${
                !isAnswered ? "active:scale-95 active:shadow-inner" : ""
              }`}
            >
              {opt} g
            </button>
          );
        })}
      </div>

      {/* Answer feedback and Next Question controller */}
      <div className="min-h-[50px] flex items-center justify-center mt-1">
        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center"
            >
              {selectedAnswer === correctAnswer ? (
                <div className="text-center mb-3">
                  <span className="text-emerald-700 bg-emerald-50 font-black px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 text-sm mb-1.5 border border-emerald-100">
                    🎉 {isHiragana ? "大せいかい！" : "大正解！"}
                  </span>
                  <p className="text-xs text-slate-500">
                    {isHiragana
                      ? `中身は「${item.hiragana}」の「${item.weight}g」でした！`
                      : `中身は「${item.name}」の「${item.weight}g」でした！`}
                  </p>
                </div>
              ) : (
                <div className="text-center mb-3">
                  <span className="text-red-700 bg-red-50 font-black px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 text-sm mb-1.5 border border-red-100">
                    😢 {isHiragana ? "ざんねん！" : "残念！おしい！"}
                  </span>
                  <p className="text-xs text-slate-500">
                    {isHiragana
                      ? `答えは 「${correctAnswer}g」 でした！`
                      : `正解は 「${correctAnswer}g」 でした！`}
                  </p>
                </div>
              )}

              <button
                onClick={handleNext}
                className="w-full flex items-center justify-center gap-2 py-3 bg-slate-800 hover:bg-slate-900 active:bg-slate-950 text-white font-extrabold text-sm rounded-xl shadow-md transition-colors cursor-pointer"
              >
                {currentQuestionIdx < quizQuestions.length - 1 ? (
                  <>
                    {isHiragana ? "つぎの問題へ" : "次の問題へ"}
                    <ArrowRight className="w-4 h-4 ml-0.5" />
                  </>
                ) : (
                  <>
                    {isHiragana ? "けっか を みる！" : "結果を見る！"}
                    <ArrowRight className="w-4 h-4 ml-0.5" />
                  </>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
