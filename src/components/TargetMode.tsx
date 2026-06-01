/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { MeasurableItem } from "../types";
import { TARGET_CHALLENGES, speakText } from "../data";
import { Award, Trophy, Compass, ArrowRight, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TargetModeProps {
  itemsOnScale: MeasurableItem[];
  onSetQuizItems: (items: MeasurableItem[]) => void;
  onClearScale: () => void;
  isHiragana: boolean;
}

export const TargetMode: React.FC<TargetModeProps> = ({
  itemsOnScale,
  onSetQuizItems,
  onClearScale,
  isHiragana,
}) => {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const [challengesFinished, setChallengesFinished] = useState(false);

  const currentChallenge = TARGET_CHALLENGES[currentLevelIdx];
  const targetWeight = currentChallenge ? currentChallenge.targetWeight : 0;

  // Calculate current combined weight on scale
  const currentWeightOnScale = React.useMemo(() => {
    return itemsOnScale.reduce((sum, item) => sum + item.weight, 0);
  }, [itemsOnScale]);

  // Reset scale and states when level changes
  useEffect(() => {
    onClearScale();
    setHasCelebrated(false);
  }, [currentLevelIdx, onClearScale]);

  // Check goal match
  const isMatched = currentWeightOnScale === targetWeight;
  const isOver = currentWeightOnScale > targetWeight;
  const remainingWeight = targetWeight - currentWeightOnScale;

  // Sound and vocalization trigger when exact match is reached
  useEffect(() => {
    if (isMatched && !hasCelebrated) {
      setHasCelebrated(true);
      
      // Happy success synthesized sound chime
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const baseTime = audioCtx.currentTime;
        const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
        
        freqs.forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, baseTime + idx * 0.08);
          gain.gain.setValueAtTime(0.08, baseTime + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, baseTime + idx * 0.08 + 0.3);
          osc.start(baseTime + idx * 0.08);
          osc.stop(baseTime + idx * 0.08 + 0.35);
        });
      } catch (e) {}

      // Speech synthesis congrats
      const title = isHiragana ? currentChallenge.hiraganaTitle : currentChallenge.title;
      const speechText = isHiragana
        ? `すごいです！ぴったり ${targetWeight}グラムになりました！おめでとう！`
        : `素晴らしい！ぴったり ${targetWeight}グラムを作れました！おめでとうございます！`;
      
      speakText(speechText);
    }
  }, [isMatched, hasCelebrated, targetWeight, currentChallenge, isHiragana]);

  const handleNextLevel = () => {
    if (currentLevelIdx < TARGET_CHALLENGES.length - 1) {
      setCurrentLevelIdx((prev) => prev + 1);
    } else {
      setChallengesFinished(true);
      setTimeout(() => {
        const text = isHiragana
          ? "おめでとうございます！すべての重さチャレンジをクリアしました！素晴らしいはかりマスターです！"
          : "おめでとうございます！すべての重さチャレンジをクリアしました！素晴らしいはかりマスターです！";
        speakText(text);
      }, 500);
    }
  };

  const handleResetChallenge = () => {
    setCurrentLevelIdx(0);
    setChallengesFinished(false);
    onClearScale();
  };

  if (challengesFinished) {
    return (
      <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-3xl p-6 shadow-md border border-teal-100 text-center flex flex-col justify-center items-center py-10" id="challenge-finished-root">
        <motion.div
          initial={{ scale: 0.1, y: 100 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
          className="w-24 h-24 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center p-3 mb-4 shadow-md"
        >
          <Trophy className="w-16 h-16 text-yellow-600 animate-pulse" />
        </motion.div>

        <h2 className="text-2xl font-black text-emerald-950 mb-2">
          {isHiragana ? "すべて クリア！" : "オールクリア！"}
        </h2>
        
        <p className="text-slate-600 font-bold mb-6 text-sm max-w-xs leading-relaxed">
          {isHiragana 
            ? "すばらしい！すべての おもさ チャレンジを クリアできたよ！はかりマスターだね！" 
            : "おめでとうございます！すべての重さ合わせミッションを完璧にクリアしました！素晴らしいはかりマスターです！"}
        </p>

        <button
          onClick={handleResetChallenge}
          className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {isHiragana ? "もういちど あそぶ" : "もう一度あそぶ"}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex flex-col gap-3" id="target-mode-root">
      {/* 1. Header with Level Tracker */}
      <div className="flex justify-between items-center bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-105">
        <span className="text-[10px] sm:text-xs bg-teal-100 text-teal-700 px-2.5 py-0.5 rounded-lg font-bold">
          {isHiragana ? "ぴったりおもさ あわせ" : "重さ合わせチャレンジ"}
        </span>
        <span className="text-[10px] sm:text-xs text-slate-500 font-bold">
          レベル {currentLevelIdx + 1} / {TARGET_CHALLENGES.length}
        </span>
      </div>

      {/* 2. Compact Horizontal Status Board */}
      <div className="grid grid-cols-3 gap-2.5 items-stretch">
        
        {/* Goal Indicator */}
        <div className="bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl p-2 text-white text-center flex flex-col justify-center shadow-2xs">
          <span className="text-[8px] sm:text-[9px] font-bold tracking-wider opacity-90 uppercase">
            {isHiragana ? "もくひょう" : "目標"}
          </span>
          <h3 className="text-lg sm:text-xl font-black font-mono leading-tight">
            {targetWeight}g
          </h3>
          <span className="text-[8px] sm:text-[9px] block truncate font-medium opacity-85">
            {isHiragana ? currentChallenge.hiraganaTitle : currentChallenge.title}
          </span>
        </div>

        {/* Current State / Comparator */}
        <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 text-center flex flex-col justify-center">
          <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold mb-0.5">
            {isHiragana ? "いまのおさら" : "現在のお皿"}
          </span>
          <span className="text-base sm:text-lg font-black font-mono text-slate-800 leading-tight">
            {currentWeightOnScale}g
          </span>
          <span className="text-[8px] sm:text-[9px] text-slate-500 font-semibold leading-none truncate">
            {isHiragana ? "さいだい 1000g" : "最大 1000g"}
          </span>
        </div>

        {/* Progress / Goal match banner */}
        <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 text-center flex flex-col justify-center items-center">
          <AnimatePresence mode="wait">
            {isMatched ? (
              <motion.div
                key="matched"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center w-full"
              >
                <span className="text-[9px] sm:text-[10px] font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md leading-none mb-1 shadow-2xs">
                  🎉 {isHiragana ? "できた！" : "達成！"}
                </span>
                <button
                  onClick={handleNextLevel}
                  className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-slate-800 hover:bg-slate-900 text-white font-bold text-[9px] sm:text-[10px] rounded-md flex items-center gap-0.5 shadow-xs transition-colors cursor-pointer"
                >
                  {isHiragana ? "つぎへ" : "次へ"}
                  <ArrowRight className="w-2.5 h-2.5" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="not-matched"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center w-full"
              >
                <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold mb-0.5">
                  {isHiragana ? "あといくつ？" : "ゴールとの差"}
                </span>
                {isOver ? (
                  <span className="text-[9px] sm:text-xs font-black text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-md leading-none">
                    {isHiragana ? "おおいよ" : "多いよ"}
                  </span>
                ) : (
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-xs sm:text-sm font-black text-indigo-600 leading-none">
                      {remainingWeight}g
                    </span>
                    <span className="text-[8px] text-slate-400 font-bold leading-none mt-0.5">
                      {isHiragana ? "たりない" : "足りない"}
                    </span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* 3. Small context-appropriate micro-guidance instead of giant visual block */}
      <div className="bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-100/60 text-center">
        <p className="text-[10px] sm:text-xs font-bold text-slate-600 leading-tight">
          {isMatched ? (
            <span className="text-emerald-700 flex items-center justify-center gap-1">
              ⭐ {isHiragana ? "やったね！大せいかい！つぎの レベルに いこう！" : "すごい！ぴったり大正解です！次のレベルを始めましょう。"}
            </span>
          ) : isOver ? (
            <span className="text-rose-700">
              {isHiragana ? "🤔 のせすぎだよ。なにか はずして、かるくしてみよう。" : "🤔 載せすぎです。何かを降ろして、軽くしてみてください。"}
            </span>
          ) : (
            <span className="text-indigo-700">
              {isHiragana ? `💡 あと ${remainingWeight}g のせよう。なにをのせる？` : `💡 あと ${remainingWeight}g 載せよう。何を載せる？`}
            </span>
          )}
        </p>
      </div>

    </div>
  );
};
