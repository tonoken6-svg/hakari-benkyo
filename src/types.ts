/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MeasurableItem {
  id: string;
  name: string;
  hiragana: string;
  weight: number;
  color: string;
  borderColor: string;
  emoji: string; // fallback
  svgType: string; // for custom SVG rendering
}

export type AppMode = "free" | "quiz" | "target";

export interface QuizQuestion {
  id: string;
  secretItem: MeasurableItem;
  options: number[];
  correctAnswer: number;
  hint: string;
  hiraganaHint: string;
}

export interface TargetChallenge {
  id: string;
  targetWeight: number;
  title: string;
  hiraganaTitle: string;
}
