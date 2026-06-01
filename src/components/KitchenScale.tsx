/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MeasurableItem } from "../types";
import { ItemSvg } from "./ItemSvg";
import { ZoomIn, Eye, RotateCcw, HelpCircle } from "lucide-react";

interface KitchenScaleProps {
  itemsOnScale: MeasurableItem[];
  onRemoveItem: (id: string, index: number) => void;
  zeroOffset: number; // in grams (-50 to +50)
  onChangeZeroOffset: (val: number) => void;
  isHiragana: boolean;
  showDigitalHelper: boolean;
  onDigitalHelperToggle: () => void;
  isQuizMode: boolean;
}

export const KitchenScale: React.FC<KitchenScaleProps> = ({
  itemsOnScale,
  onRemoveItem,
  zeroOffset,
  onChangeZeroOffset,
  isHiragana,
  showDigitalHelper,
  onDigitalHelperToggle,
  isQuizMode,
}) => {
  // Calculate total weight of objects
  const rawTotalWeight = useMemo(() => {
    return itemsOnScale.reduce((sum, item) => sum + item.weight, 0);
  }, [itemsOnScale]);

  // Actual display weight on the mechanical spring scale is weight + zeroOffset
  const displayWeight = Math.max(0, rawTotalWeight + zeroOffset);

  // Compass needle rotation in degrees: 0g is at 0 deg (12 o'clock)
  // 1000g is 360 deg.
  const needleRotation = (displayWeight / 1000) * 360;

  // Let's draw scale marks for SVG
  const dialRadius = 120;
  const cx = 150;
  const cy = 150;

  const ticks = useMemo(() => {
    const list = [];
    for (let i = 0; i < 100; i++) {
      const weight = i * 10;
      const angleRad = ((weight / 1000) * 360 - 90) * (Math.PI / 180);
      
      let rOut = 100;
      let rIn = 92;
      let strokeWidth = 1.5;
      let color = "#475569"; // slate-600

      if (i % 10 === 0) {
        // 100g interval
        rIn = 80;
        strokeWidth = 3;
        color = "#1e293b"; // slate-800
      } else if (i % 5 === 0) {
        // 50g interval
        rIn = 86;
        strokeWidth = 2.2;
        color = "#334155"; // slate-700
      } else {
        // 10g interval
        rIn = 92;
        strokeWidth = 1.2;
        color = "#94a3b8"; // slate-400
      }

      const x1 = cx + rOut * Math.cos(angleRad);
      const y1 = cy + rOut * Math.sin(angleRad);
      const x2 = cx + rIn * Math.cos(angleRad);
      const y2 = cy + rIn * Math.sin(angleRad);

      list.push({ id: `tick-${i}`, x1, y1, x2, y2, strokeWidth, color });
    }
    return list;
  }, []);

  // Text values around dial
  const labels = useMemo(() => {
    const list = [];
    const radiusText = 66; // distance of text from center

    for (let i = 0; i < 10; i++) {
      const weight = i * 100;
      const angleRad = ((weight / 1000) * 360 - 90) * (Math.PI / 180);
      const x = cx + radiusText * Math.cos(angleRad);
      const y = cy + radiusText * Math.sin(angleRad);

      // Label styling: making 0, 500g and 1000g look unique
      let displayValue = weight === 0 ? "0" : weight.toString();
      let colorClass = "fill-slate-700 font-bold text-sm";
      let forceWeight = "font-bold";

      if (weight === 0) {
        displayValue = "0";
        colorClass = "fill-red-600 font-extrabold text-base";
      } else if (weight === 500) {
        colorClass = "fill-teal-700 font-extrabold text-base";
      }

      list.push({
        id: `label-${weight}`,
        x,
        y,
        value: displayValue,
        colorClass,
      });
    }
    return list;
  }, []);

  // Synthesis-like sound trigger when weight changes (synthesized simple click or spring stretch)
  React.useEffect(() => {
    if (rawTotalWeight > 0) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        if (audioCtx.state === "suspended") {
          // just ignore or let it resolve
        } else {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          // frequency changes with weight to mimic tension/sound
          osc.frequency.setValueAtTime(120 + Math.min(rawTotalWeight, 1000) / 4, audioCtx.currentTime);
          
          gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
          
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.16);
        }
      } catch (e) {
        // browser autoplay block bypass
      }
    }
  }, [rawTotalWeight]);

  return (
    <div className="flex flex-col items-center bg-white rounded-3xl p-6 shadow-md border border-slate-100 w-full max-w-md mx-auto" id="kitchen-scale-root">
      
      {/* 1. Scale Top Tray / Bowl Area */}
      <div className="relative w-full h-36 flex flex-col justify-end items-center mb-1">
        {/* Supporting Column underneath tray */}
        <div className="absolute bottom-0 w-8 h-12 bg-gradient-to-r from-slate-300 to-slate-200 border-x border-slate-400 z-0 shadow-inner" />

        {/* Dynamic sinking tray base depending on weight, max sinking is 12px */}
        <motion.div
          animate={{ y: Math.min(rawTotalWeight / 50, 14) }}
          transition={{ type: "spring", stiffness: 120, damping: 10 }}
          className="relative w-11/12 flex flex-col items-center z-10"
        >
          {/* Sinking Bowl/Basket */}
          <div className="relative w-full h-10 bg-slate-100 rounded-b-full border-b-4 border-slate-300 shadow-md flex justify-center items-end pb-1 overflow-visible">
            {/* Wide shiny metal lip for tray */}
            <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded-t-sm shadow-inner" />
            
            {/* Realistic visual pile of items currently sitting on the tray */}
            <div className="absolute bottom-2 flex flex-row flex-wrap justify-center items-end gap-1 px-4 max-h-24 overflow-visible">
              <AnimatePresence>
                {itemsOnScale.map((item, idx) => (
                  <motion.div
                    key={`${item.id}-${idx}`}
                    initial={{ opacity: 0, y: -80, scale: 0.3, rotate: (Math.random() - 0.5) * 20 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5, y: -20 }}
                    transition={{ type: "spring", stiffness: 150, damping: 12, delay: 0.05 }}
                    onClick={() => onRemoveItem(item.id, idx)}
                    className="relative cursor-pointer group select-none hover:scale-105 active:scale-95 transition-transform"
                    title={isHiragana ? "おろす (Click to remove)" : "クリックでおろす"}
                  >
                    {/* Item graphic representation */}
                    <div className="w-14 h-14 bg-white/95 rounded-xl p-1 shadow-md border-2 border-slate-200 flex items-center justify-center relative">
                      <ItemSvg type={item.svgType} className="w-12 h-12" />
                      
                      {/* Overlay small weight value (only show when not in quiz mode) */}
                      {!isQuizMode && (
                        <span className="absolute -bottom-1 -right-1 bg-slate-800 text-white text-[9px] px-1 rounded font-mono leading-none py-0.5">
                          {item.weight}g
                        </span>
                      )}

                      {/* Small hover "X" badge */}
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] rounded-full w-4 h-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        ✕
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. Scale Body (Retro design block) */}
      <div className="relative w-80 bg-rose-50 rounded-3xl pt-6 pb-8 px-6 shadow-xl border-t border-rose-100 flex flex-col items-center">
        {/* Soft elegant body gradient shadows */}
        <div className="absolute inset-0 bg-gradient-to-tr from-rose-100/50 via-transparent to-white/30 rounded-3xl pointer-events-none" />

        {/* Circular Dial Plate */}
        <div className="relative w-64 h-64 bg-slate-50 rounded-full shadow-inner border-8 border-rose-200 flex items-center justify-center overflow-visible select-none">
          {/* Subtle concentric circles for beauty/tactility */}
          <div className="absolute w-56 h-56 rounded-full border border-slate-200/50 pointer-events-none" />
          <div className="absolute w-44 h-44 rounded-full border border-slate-200/50 pointer-events-none" />

          {/* SVG Dial with Ticks and Labels */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 300 300">
            {/* Draw Ticks */}
            {ticks.map((t) => (
              <line
                key={t.id}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.color}
                strokeWidth={t.strokeWidth}
                strokeLinecap="round"
              />
            ))}

            {/* Draw Numeric Labels */}
            {labels.map((l) => (
              <text
                key={l.id}
                x={l.x}
                y={l.y}
                className={`${l.colorClass} text-center select-none`}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="sans-serif"
              >
                {l.value}
              </text>
            ))}

            {/* Unit 'g' label removed to keep the dial simple */}
          </svg>

          {/* 3. The Animated Needle (針) */}
          <motion.div
            className="absolute w-full h-full pointer-events-none z-20 flex items-center justify-center"
            style={{ originX: "50%", originY: "50%" }}
            animate={{ rotate: needleRotation }}
            transition={{
              type: "spring",
              stiffness: 85, // physical bounce
              damping: 12,
              mass: 0.8
            }}
          >
            {/* Red needle pointer pointing strictly up (0deg) */}
            <div className="relative w-full h-full flex justify-center items-center">
              {/* Pointer line */}
              <div
                className="absolute top-[28px] w-1.5 h-[122px] bg-red-600 rounded-full"
                style={{
                  clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                }}
              />
              <div className="absolute top-[26px] w-1.5 h-1.5 bg-red-700 rounded-full" />
              {/* Central Pivot circle cap */}
              <div className="absolute w-10.5 h-10.5 bg-slate-800 rounded-full shadow-md border-4 border-slate-300" />
              {/* Inner copper rivet */}
              <div className="absolute w-3.5 h-3.5 bg-yellow-600 rounded-full border border-yellow-700" />
            </div>
          </motion.div>
        </div>

        {/* 4. Zero-Point Adjustment Slider (0点調整つまみ) */}
        <div className="mt-6 w-full flex flex-col items-center bg-white/60 backdrop-blur-xs rounded-xl p-3 border border-rose-100/50 shadow-inner">
          <div className="flex justify-between w-full mb-1 text-slate-600 text-xs font-semibold">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block animate-pulse"></span>
              {isHiragana ? "らせん (0てん ちょうせい)" : "0点調整つまみ（キャリブレーション）"}
            </span>
            <span className="font-mono text-slate-500">
              {zeroOffset > 0 ? `+${zeroOffset}` : zeroOffset}g
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full">
            <button
              onClick={() => onChangeZeroOffset(Math.max(-50, zeroOffset - 5))}
              className="text-xs bg-slate-200 hover:bg-slate-300 active:bg-slate-400 text-slate-800 font-bold px-2 py-1 rounded transition-colors"
              title="-5g"
            >
              ◀
            </button>
            <input
              type="range"
              min="-50"
              max="50"
              step="5"
              value={zeroOffset}
              onChange={(e) => onChangeZeroOffset(parseInt(e.target.value))}
              className="flex-1 h-2 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-slate-600 focus:outline-none"
            />
            <button
              onClick={() => onChangeZeroOffset(Math.min(50, zeroOffset + 5))}
              className="text-xs bg-slate-200 hover:bg-slate-300 active:bg-slate-400 text-slate-800 font-bold px-2 py-1 rounded transition-colors"
              title="+5g"
            >
              ▶
            </button>
          </div>

          <p className="text-[10px] text-slate-400 mt-1 text-center font-normal leading-normal">
            {isHiragana
              ? "はかりにおく前に「0」をさすように ななめを かちかち まわしてみよう！"
              : "皿にのせる前に赤い針が「0」にそろうようにつまみで微調整してみよう！"}
          </p>
        </div>
      </div>

      {/* 5. Utility Overlay / Toggleable Digital Helper Gauge */}
      <div className="mt-4 w-full flex flex-col gap-2">
        <div className="flex gap-2">
          <button
            onClick={onDigitalHelperToggle}
            className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-all border ${
              showDigitalHelper
                ? "bg-teal-50 text-teal-700 border-teal-200"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <Eye className="w-4 h-4" />
            {isHiragana
              ? (showDigitalHelper ? "デジタルおたすけ を かたす" : "デジタルおたすけ を みせる")
              : (showDigitalHelper ? "デジタル補助を隠す" : "デジタル補助を表示")}
          </button>

          {zeroOffset !== 0 && (
            <button
              onClick={() => onChangeZeroOffset(0)}
              className="px-3 py-2.5 bg-amber-50 border border-amber-200 text-amber-700 rounded-xl text-xs font-bold font-sans hover:bg-amber-100 transition-colors flex items-center gap-1 shadow-xs"
              title={isHiragana ? "0てん に もどす" : "0点リセット"}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isHiragana ? "りせっと" : "リセット"}
            </button>
          )}
        </div>

        {/* Digital gauge helper with transition */}
        <AnimatePresence>
          {showDigitalHelper && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-slate-900 text-slate-100 p-3.5 rounded-2xl flex flex-col items-center justify-center shadow-md border-2 border-slate-700 font-mono tracking-wider mt-1">
                <span className="text-[10px] text-teal-400 font-sans tracking-widest uppercase font-bold mb-0.5">
                  {isHiragana ? "でじたる メーター" : "DIGITAL HELPER"}
                </span>
                
                {/* Simulated Segment-like display */}
                <span className="text-3xl font-extrabold text-teal-300">
                  {displayWeight} <span className="text-base font-normal">g</span>
                </span>

                <div className="text-[10px] text-slate-400 font-sans mt-1 text-center scale-95 origin-center">
                  {itemsOnScale.length > 0 ? (
                    <span>
                      {itemsOnScale.map((item, index) => (
                        <span key={index}>
                          {index > 0 && " + "}
                          {item.weight}g
                        </span>
                      ))}
                      {zeroOffset !== 0 && ` (${zeroOffset > 0 ? "+" : ""}${zeroOffset}g補正)`}
                      {` = ${displayWeight}g`}
                    </span>
                  ) : (
                    <span>{isHiragana ? "何も のっていません" : "何も載っていません"}</span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
