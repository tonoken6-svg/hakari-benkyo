/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect } from "react";
import { AppMode, MeasurableItem } from "./types";
import { PRESET_ITEMS, speakText } from "./data";
import { KitchenScale } from "./components/KitchenScale";
import { Shelf } from "./components/Shelf";
import { QuizMode } from "./components/QuizMode";
import { TargetMode } from "./components/TargetMode";
import {
  Volume2,
  HelpCircle,
  GraduationCap,
  Sparkles,
  RefreshCw,
  Milestone,
  CheckCircle2,
  Info,
  Scale
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [mode, setMode] = useState<AppMode>("free");
  const [itemsOnScale, setItemsOnScale] = useState<MeasurableItem[]>([]);
  const [zeroOffset, setZeroOffset] = useState<number>(0);
  const [isHiragana, setIsHiragana] = useState<boolean>(true); // default to accessible Hiragana for special needs
  const [showDigitalHelper, setShowDigitalHelper] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  // Play a soft welcome speech on mount
  useEffect(() => {
    // delay slightly to allow voice engine initialization
    const timer = setTimeout(() => {
      speakText("はかりのおべんきょうアプリへようこそ！いっしょに重さをはかってみよう！");
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleAddItem = useCallback((item: MeasurableItem) => {
    setItemsOnScale((prev) => {
      const currentTotal = prev.reduce((sum, i) => sum + i.weight, 0);
      if (currentTotal + item.weight > 1200) {
        // synthesize simple buzz/warning
        try {
          const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.type = "square";
          osc.frequency.setValueAtTime(150, audioCtx.currentTime);
          gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.3);
        } catch (e) {}

        const text = isHiragana
          ? "はかりが いっぱいだよ！のせすぎると壊れちゃうから、すこしおろしてね。"
          : "はかりがいっぱいです！載せすぎるとはかりきれなくなるので、降ろしてください。";
        speakText(text);
        return prev;
      }
      return [...prev, item];
    });
  }, [isHiragana]);

  const handleRemoveItem = useCallback((id: string, index: number) => {
    setItemsOnScale((prev) => {
      const next = [...prev];
      next.splice(index, 1);
      return next;
    });
  }, []);

  const handleClearScale = useCallback(() => {
    setItemsOnScale([]);
    // swipe sound
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } catch (e) {}
  }, []);

  // Update scale items on quiz question updates or lockouts
  const handleSetQuizItems = useCallback((items: MeasurableItem[]) => {
    setItemsOnScale(items);
  }, []);

  // Vocalize instructions
  const readGlobalInstructions = () => {
    const text = isHiragana
      ? "３つのあそびかたがあります。じゆうにはかる、おもさあてクイズ、ぴったりおもさあわせ。好きなものを選んでね！"
      : "3つの遊び方があります。自由に重さをはかるモード、目盛りを読み取るクイズモード、目標の重さを組み立てるチャレンジモード。好きなものを選んでくださいね！";
    speakText(text);
  };

  const handleModeChange = (newMode: AppMode) => {
    setMode(newMode);
    handleClearScale();
    setZeroOffset(0);

    let modeSpeech = "";
    if (newMode === "free") {
      modeSpeech = isHiragana
        ? "じゆうにはかる モード！色々なものを のせてみよう！"
        : "自由に測るモード！色々なものを載せて、目盛りを読んでみよう！";
    } else if (newMode === "quiz") {
      modeSpeech = isHiragana
        ? "おもさあてクイズ！赤い針がさしている 数字をよく見て答えてね！"
        : "重さ当てクイズ！赤い針が指している数字をよく読み取ってね。中身は何かな？";
    } else if (newMode === "target") {
      modeSpeech = isHiragana
        ? "ぴったりおもさ合わせ チャレンジ！お皿のものを組み合わせて、もくひょうのおもさを作ってね！"
        : "重さ合わせチャレンジ！目標の重さになるように、品物をうまく組み合わせてのせてみてね。";
    }
    speakText(modeSpeech);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-3 sm:p-6" id="app-viewport">
      {/* Container Wrapper */}
      <div className="w-full max-w-5xl flex flex-col gap-5 flex-1">
        
        {/* A. Top Header Area */}
        <header className="flex flex-col md:flex-row justify-between items-center bg-white p-5 rounded-3xl border border-slate-100 shadow-sm gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-rose-500 rounded-2xl flex items-center justify-center p-2 shadow-md">
              <Scale className="w-8 h-8 text-white animate-spin" style={{ animationDuration: "12s" }} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-rose-900 tracking-tight flex items-center gap-1.5">
                {isHiragana ? "はかりの おべんきょう" : "台所のはかり（アナログ）の学習"}
              </h1>
              <p className="text-xs text-slate-500 font-bold">
                {isHiragana
                  ? "じっさいの はかりと おなじように、めもりが かちかち 動くよ！"
                  : "台所のレトロな1kgアナログはかりを画面の上でシミュレーション！"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Pronunciation helpful button */}
            <button
              onClick={readGlobalInstructions}
              className="p-2.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl transition-all font-bold text-xs flex items-center gap-1 shadow-xs border border-rose-100"
              title="おとで案内を聞く"
            >
              <Volume2 className="w-4 h-4" />
              {isHiragana ? "おとできく" : "音声案内"}
            </button>

            {/* General Guide Button */}
            <button
              onClick={() => {
                setShowGuide(prev => !prev);
                speakText(isHiragana ? "はかりの見かたガイドをひらくよ。" : "はかりの見方ガイドを切り替えます。");
              }}
              className={`p-2.5 rounded-xl text-xs font-bold font-sans flex items-center gap-1 shadow-xs border transition-all ${
                showGuide 
                  ? "bg-slate-800 text-white border-slate-700" 
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              {isHiragana ? "見かたガイド" : "はかりの使い方"}
            </button>

            {/* Kanji / Hiragana Accessibility Toggle */}
            <div className="bg-slate-100 rounded-xl p-1 flex border border-slate-200/50">
              <button
                onClick={() => {
                  setIsHiragana(true);
                  speakText("ひらがなモードにしました。やさしい言葉で お話しするよ！");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isHiragana 
                    ? "bg-white text-slate-850 shadow-xs" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                ひらがな
              </button>
              <button
                onClick={() => {
                  setIsHiragana(false);
                  speakText("日本語・漢字モードにしました。");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  !isHiragana 
                    ? "bg-white text-slate-850 shadow-xs" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                漢字
              </button>
            </div>
          </div>
        </header>

        {/* B. Game / Interactive Mode Selection Slider Tabs */}
        <nav className="grid grid-cols-3 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm gap-1">
          <button
            onClick={() => handleModeChange("free")}
            className={`py-3 px-2 sm:px-4 rounded-xl font-bold text-center text-xs sm:text-sm flex flex-col md:flex-row items-center justify-center gap-2 transition-all cursor-pointer ${
              mode === "free"
                ? "bg-rose-500 text-white shadow-md font-black"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Sparkles className={`w-4.5 h-4.5 ${mode === "free" ? "animate-bounce" : ""}`} />
            <span>{isHiragana ? "① じゆうにはかる" : "① 自由に測定する"}</span>
          </button>

          <button
            onClick={() => handleModeChange("quiz")}
            className={`py-3 px-2 sm:px-4 rounded-xl font-bold text-center text-xs sm:text-sm flex flex-col md:flex-row items-center justify-center gap-2 transition-all cursor-pointer ${
              mode === "quiz"
                ? "bg-indigo-600 text-white shadow-md font-black"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <HelpCircle className={`w-4.5 h-4.5 ${mode === "quiz" ? "animate-pulse" : ""}`} />
            <span>{isHiragana ? "② おもさあてクイズ" : "② 目盛り読みクイズ"}</span>
          </button>

          <button
            onClick={() => handleModeChange("target")}
            className={`py-3 px-2 sm:px-4 rounded-xl font-bold text-center text-xs sm:text-sm flex flex-col md:flex-row items-center justify-center gap-2 transition-all cursor-pointer ${
              mode === "target"
                ? "bg-teal-600 text-white shadow-md font-black"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Milestone className={`w-4.5 h-4.5 ${mode === "target" ? "animate-spin" : ""}`} style={{ animationDuration: "10s" }} />
            <span>{isHiragana ? "③ ぴったりおもさあわせ" : "③ 目標の重さ合わせ"}</span>
          </button>
        </nav>

        {/* C. Guide Expansion Panel if toggled */}
        <AnimatePresence>
          {showGuide && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-3xl"
            >
              <div className="p-5 flex flex-col md:flex-row gap-5">
                <div className="flex-1">
                  <h3 className="text-sm font-black text-amber-900 flex items-center gap-1.5 mb-2.5">
                    <Info className="w-4 h-4 text-amber-700" />
                    📐 {isHiragana ? "目もりの 見かた ガイド" : "てんびん・台所はかりの目盛りの読み方"}
                  </h3>
                  
                  <ul className="text-xs text-amber-950 space-y-2 leading-relaxed">
                    <li className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-extrabold select-none">•</span>
                      <span>
                        <strong>{isHiragana ? "① いちばん 太い線:" : "① 一番太い線（数字のところ）:"}</strong><br />
                        {isHiragana 
                          ? "100グラム、200グラムなどの 大きな数字が 書い て あるよ。" 
                          : "100gや200gなどの大分割。大きな黒い数字を目安にしましょう。"}
                      </span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-extrabold select-none">•</span>
                      <span>
                        <strong>{isHiragana ? "② 中くらいの長さの線:" : "② 中くらいの長さの線（中分割）:"}</strong><br />
                        {isHiragana 
                          ? "50g、150g、250g などの、ちょうど「はんぶん（50グラム）」の線のことだよ。"
                          : "50gや150gなど、100gの中間（半分）を表す目盛りです。"}
                      </span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-extrabold select-none">•</span>
                      <span>
                        <strong>{isHiragana ? "③ ちいさな 細い線:" : "③ 小さな極細の線（最小目盛り）:"}</strong><br />
                        {isHiragana 
                          ? "このはかりの ちいさな線は 1つで 10グラム のおもさをあらわしているよ！"
                          : "小さな線一目盛りは「10グラム」を表しています。ひとつずつ数えてね。"}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="flex-1 bg-white/70 rounded-2xl p-4 border border-amber-200/50 flex flex-col gap-2 shadow-inner text-xs text-amber-950">
                  <h4 className="font-extrabold text-amber-800">
                    💡 {isHiragana ? "0てん 調整（ちょうせい）って なに？" : "💡 特支援向け学習項目：0点調整とは？"}
                  </h4>
                  <p className="leading-relaxed">
                    {isHiragana
                      ? "本物のはかりは、つかっているうちに 針が「0」から ズレちゃうことがあるよ。重さをのせる前に「0点調整つまみ」を回して、針をぴったり「0」に合わせてから、正しい重さをはかろうね！"
                      : "リアルなアナログはかりは、お皿が乗った状態で針がちょうど0を指すように、上部や背面にあるつまみ（0点調整）でネジを回して補正します。このアプリでも同じ体験ができます！"}
                  </p>
                  <p className="font-bold text-[10px] text-amber-700/80 mt-1">
                    {isHiragana ? "※お皿に何も載っていないときに、針を「0」にあわせる練習をしてみよう。" : "※教育課程での『はかりの使い方』単元における指導に沿った仕様です。"}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* D. Main Dynamic Playground Layout */}
        <main className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch flex-1">
          
          {/* Left Block (Scale Section) - Col span is responsive */}
          <section className="md:col-span-5 flex flex-col items-center">
            <KitchenScale
              itemsOnScale={itemsOnScale}
              onRemoveItem={handleRemoveItem}
              zeroOffset={zeroOffset}
              onChangeZeroOffset={setZeroOffset}
              isHiragana={isHiragana}
              showDigitalHelper={showDigitalHelper}
              isQuizMode={mode === "quiz"}
              onDigitalHelperToggle={() => {
                setShowDigitalHelper(prev => !prev);
                speakText(isHiragana 
                  ? (showDigitalHelper ? "でじたるおたすけをかくしました" : "でじたるおたすけを表示しました。現在の重さをデジタルで表示します。")
                  : (showDigitalHelper ? "デジタルお助けを非表示にしました" : "デジタルお助けを表示しました。針を読み取るヒントにしてください。")
                );
              }}
            />
          </section>

          {/* Right Block (Control / Gameplay Modes container) */}
          <section className="md:col-span-7 flex flex-col h-full bg-transparent">
            <AnimatePresence mode="wait">
              {mode === "free" && (
                <motion.div
                  key="free"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  <Shelf
                    onAddItem={handleAddItem}
                    onClearScale={handleClearScale}
                    itemsOnScale={itemsOnScale}
                    isHiragana={isHiragana}
                  />
                </motion.div>
              )}

              {mode === "quiz" && (
                <motion.div
                  key="quiz"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  <QuizMode
                    onSetQuizItems={handleSetQuizItems}
                    isHiragana={isHiragana}
                  />
                </motion.div>
              )}

              {mode === "target" && (
                <motion.div
                  key="target"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col gap-4"
                >
                  {/* Top Goal Box */}
                  <TargetMode
                    itemsOnScale={itemsOnScale}
                    onSetQuizItems={handleSetQuizItems}
                    onClearScale={handleClearScale}
                    isHiragana={isHiragana}
                  />
                  
                  {/* Bottom selection shelf linked directly to current goal state */}
                  <div className="flex-1 min-h-[300px]">
                    <Shelf
                      onAddItem={handleAddItem}
                      onClearScale={handleClearScale}
                      itemsOnScale={itemsOnScale}
                      isHiragana={isHiragana}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

        </main>

        {/* E. Friendly informational footer */}
        <footer className="mt-2 text-center text-[11px] text-slate-450 font-normal leading-normal">
          <p>
            {isHiragana
              ? "特別支援教育用に 作られた、おだやかで 高コントラストな「アナログはかりおべんきょう」画面。マウスやタップで すべて遊べます。"
              : "特別支援学校・発達障害を抱える児童生徒向け：学習意欲を高める優しいUI設計、感覚刺激（Web Audio API）、拡大ルーペ（デジタル読取補助）、平仮名翻訳。"}
          </p>
        </footer>

      </div>
    </div>
  );
}
