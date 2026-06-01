/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MeasurableItem, TargetChallenge } from "./types";

export const PRESET_ITEMS: MeasurableItem[] = [
  {
    id: "strawberry",
    name: "いちご",
    hiragana: "いちご",
    weight: 20,
    color: "bg-red-500",
    borderColor: "border-red-600",
    emoji: "🍓",
    svgType: "strawberry"
  },
  {
    id: "eraser",
    name: "消しゴム",
    hiragana: "けしごむ",
    weight: 40,
    color: "bg-blue-500",
    borderColor: "border-blue-600",
    emoji: "🧼",
    svgType: "eraser"
  },
  {
    id: "tennis_ball",
    name: "テニスボール",
    hiragana: "てにすぼーる",
    weight: 60,
    color: "bg-lime-400",
    borderColor: "border-lime-500",
    emoji: "🎾",
    svgType: "tennis_ball"
  },
  {
    id: "toy_car",
    name: "おもちゃの車",
    hiragana: "おもちゃのくるま",
    weight: 80,
    color: "bg-rose-500",
    borderColor: "border-rose-600",
    emoji: "🚗",
    svgType: "toy_car"
  },
  {
    id: "orange",
    name: "みかん",
    hiragana: "みかん",
    weight: 100,
    color: "bg-orange-400",
    borderColor: "border-orange-500",
    emoji: "🍊",
    svgType: "orange"
  },
  {
    id: "dorayaki",
    name: "どらやき",
    hiragana: "どらやき",
    weight: 120,
    color: "bg-amber-600",
    borderColor: "border-amber-700",
    emoji: "🍩",
    svgType: "dorayaki"
  },
  {
    id: "apple",
    name: "りんご",
    hiragana: "りんご",
    weight: 200,
    color: "bg-red-600",
    borderColor: "border-red-700",
    emoji: "🍎",
    svgType: "apple"
  },
  {
    id: "teddy_bear",
    name: "ぬいぐるみ",
    hiragana: "ぬいぐるみ",
    weight: 250,
    color: "bg-amber-500",
    borderColor: "border-amber-600",
    emoji: "🧸",
    svgType: "teddy_bear"
  },
  {
    id: "pencil_holder",
    name: "えんぴつ立て",
    hiragana: "えんぴつたて",
    weight: 300,
    color: "bg-indigo-400",
    borderColor: "border-indigo-500",
    emoji: "✏️",
    svgType: "pencil_holder"
  },
  {
    id: "bread",
    name: "食パン",
    hiragana: "しょくぱん",
    weight: 320,
    color: "bg-yellow-100",
    borderColor: "border-amber-200",
    emoji: "🍞",
    svgType: "bread"
  },
  {
    id: "book",
    name: "図鑑（本）",
    hiragana: "ずかん（ほん）",
    weight: 500,
    color: "bg-teal-600",
    borderColor: "border-teal-700",
    emoji: "📕",
    svgType: "book"
  },
  {
    id: "milk",
    name: "牛乳パック",
    hiragana: "ぎゅうにゅうぱっく",
    weight: 520,
    color: "bg-sky-100",
    borderColor: "border-sky-300",
    emoji: "🥛",
    svgType: "milk"
  },
  {
    id: "melon",
    name: "メロン",
    hiragana: "めろん",
    weight: 800,
    color: "bg-emerald-400",
    borderColor: "border-emerald-500",
    emoji: "🍈",
    svgType: "melon"
  }
];

export const TARGET_CHALLENGES: TargetChallenge[] = [
  {
    id: "target_1",
    targetWeight: 100,
    title: "ぴったり 100g にしよう！",
    hiraganaTitle: "ぴったり 100g に しよう！"
  },
  {
    id: "target_2",
    targetWeight: 200,
    title: "ぴったり 200g にしよう！",
    hiraganaTitle: "ぴったり 200g に しよう！"
  },
  {
    id: "target_3",
    targetWeight: 300,
    title: "ぴったり 300g にしよう！",
    hiraganaTitle: "ぴったり 300g に しよう！"
  },
  {
    id: "target_4",
    targetWeight: 500,
    title: "ぴったり 500g（半分）にしよう！",
    hiraganaTitle: "ぴったり 500g（はんぶん）に しよう！"
  },
  {
    id: "target_5",
    targetWeight: 240,
    title: "少しむずかしい！240g を作れるかな？",
    hiraganaTitle: "すこし むずかしい！240g を つくれるかな？"
  },
  {
    id: "target_6",
    targetWeight: 450,
    title: "あわせ技！450g を作ってみよう！",
    hiraganaTitle: "あわせわざ！450g を つくってみよう！"
  },
  {
    id: "target_7",
    targetWeight: 750,
    title: "おもたい！750g を作ってみてね！",
    hiraganaTitle: "おもたい！750g を つくってみてね！"
  },
  {
    id: "target_8",
    targetWeight: 1000,
    title: "限界にいどめ！1000g（1キロ）を作ろう！",
    hiraganaTitle: "げんかいにいどめ！1000g（1きろ）を つくろう！"
  }
];

// Helper to vocalize Japanese text using Web Speech API
export function speakText(text: string) {
  if ("speechSynthesis" in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 1.0; // speed
    window.speechSynthesis.speak(utterance);
  }
}
