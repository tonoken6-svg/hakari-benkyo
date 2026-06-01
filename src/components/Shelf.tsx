/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { MeasurableItem } from "../types";
import { PRESET_ITEMS } from "../data";
import { ItemSvg } from "./ItemSvg";
import { Plus, SlidersHorizontal, Trash2 } from "lucide-react";

interface ShelfProps {
  onAddItem: (item: MeasurableItem) => void;
  onClearScale: () => void;
  itemsOnScale: MeasurableItem[];
  isHiragana: boolean;
}

type FilterGroup = "all" | "light" | "medium" | "heavy";

export const Shelf: React.FC<ShelfProps> = ({
  onAddItem,
  onClearScale,
  itemsOnScale,
  isHiragana,
}) => {
  const [filter, setFilter] = useState<FilterGroup>("all");

  // Filtered items
  const filteredItems = useMemo(() => {
    return PRESET_ITEMS.filter((item) => {
      if (filter === "light") return item.weight < 100;
      if (filter === "medium") return item.weight >= 100 && item.weight <= 350;
      if (filter === "heavy") return item.weight > 350;
      return true; // "all"
    });
  }, [filter]);

  // Keep a map of how many of each id are currently on the scale
  const countsOnScale = useMemo(() => {
    const counts: Record<string, number> = {};
    itemsOnScale.forEach((it) => {
      counts[it.id] = (counts[it.id] || 0) + 1;
    });
    return counts;
  }, [itemsOnScale]);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-md border border-slate-100 flex flex-col h-full" id="shelf-root">
      {/* Shelf Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3.5">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-1.5">
            <span className="p-0.5 px-2 bg-rose-100 text-rose-700 rounded-lg text-xs font-black">
              {isHiragana ? "ものだな" : "品物だな"}
            </span>
            {isHiragana ? "のせるもの を え選ぼう" : "載せるものを選ぼう"}
          </h2>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {isHiragana
              ? "ぽちっとおすと、はかりに のるよ！"
              : "クリックするとテーブルの上の皿に品物を載せます。"}
          </p>
        </div>

        {itemsOnScale.length > 0 && (
          <button
            onClick={onClearScale}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-[11px] font-bold font-sans transition-colors self-end sm:self-auto shadow-xs border border-red-100"
          >
            <Trash2 className="w-3 h-3" />
            {isHiragana ? "ぜんぶ おろす" : "全部おろす"}
          </button>
        )}
      </div>

      {/* Structured Category Buttons / Filters for cognitive simplification */}
      <div className="flex flex-wrap gap-1 mb-3.5 bg-slate-50 p-1 rounded-2xl border border-slate-100">
        <button
          onClick={() => setFilter("all")}
          className={`flex-1 min-w-[60px] text-center px-1.5 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
            filter === "all"
              ? "bg-white text-slate-850 shadow-xs"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {isHiragana ? "すべて" : "すべて"}
        </button>

        <button
          onClick={() => setFilter("light")}
          className={`flex-1 min-w-[60px] text-center px-1.5 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
            filter === "light"
              ? "bg-white text-blue-600 shadow-xs"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {isHiragana ? "かるい" : "軽い"}
          <span className="block text-[8px] opacity-80 font-normal">(&lt;100g)</span>
        </button>

        <button
          onClick={() => setFilter("medium")}
          className={`flex-1 min-w-[60px] text-center px-1.5 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
            filter === "medium"
              ? "bg-white text-amber-600 shadow-xs"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {isHiragana ? "ふつう" : "ふつう"}
          <span className="block text-[8px] opacity-80 font-normal">(100-350g)</span>
        </button>

        <button
          onClick={() => setFilter("heavy")}
          className={`flex-1 min-w-[60px] text-center px-1.5 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
            filter === "heavy"
              ? "bg-white text-emerald-600 shadow-xs"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {isHiragana ? "おもい" : "重い"}
          <span className="block text-[8px] opacity-80 font-normal">(&gt;350g)</span>
        </button>
      </div>

      {/* Grid Shelf list */}
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-2.5 overflow-y-auto max-h-[250px] pr-1.5 py-0.5 flex-1 select-none">
        {filteredItems.map((item) => {
          const itemQuantity = countsOnScale[item.id] || 0;

          return (
            <button
              key={item.id}
              onClick={() => onAddItem(item)}
              className="group relative flex flex-col items-center bg-slate-50 hover:bg-slate-100/80 active:bg-slate-200 border-2 hover:border-slate-300 border-slate-200/60 p-2 sm:p-2.5 rounded-xl transition-all hover:scale-[1.01] cursor-pointer"
            >
              {/* Floating count tag if they are on scale */}
              {itemQuantity > 0 && (
                <span className="absolute -top-1 -right-1 bg-teal-600 text-white font-extrabold text-[10px] px-1.5 py-0.5 rounded-full shadow-md animate-bounce">
                  {itemQuantity}
                </span>
              )}

              {/* Vector Logo render */}
              <div className="w-11 h-11 mb-1.5 bg-white p-0.5 rounded-lg shadow-xs border border-slate-105 flex items-center justify-center">
                <ItemSvg type={item.svgType} className="w-9 h-9" />
              </div>

              {/* Title & Hiragana */}
              <span className="text-xs font-bold text-slate-800 leading-tight">
                {isHiragana ? item.hiragana : item.name}
              </span>

              {/* Weight value banner */}
              <span className="mt-0.5 px-2 py-0.5 bg-slate-200 group-hover:bg-slate-300 text-slate-700 rounded-full text-[10px] font-bold font-mono tracking-wide">
                {item.weight}g
              </span>

              {/* Quick helper add icon */}
              <div className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 bg-white rounded-full text-slate-500 shadow-2xs border border-slate-100">
                <Plus className="w-3 h-3 stroke-[3]" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
