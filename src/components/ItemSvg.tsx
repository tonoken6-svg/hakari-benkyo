/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface ItemSvgProps {
  type: string;
  className?: string;
  size?: number | string;
}

export const ItemSvg: React.FC<ItemSvgProps> = ({ type, className = "", size = "100%" }) => {
  const s = size;

  switch (type) {
    case "strawberry":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Green Leaf Stem */}
          <path d="M50,15 C45,5 35,15 35,25 C45,25 50,18 50,15 Z" fill="#22C55E" stroke="#166534" strokeWidth="2" />
          <path d="M50,15 C55,5 65,15 65,25 C55,25 50,18 50,15 Z" fill="#22C55E" stroke="#166534" strokeWidth="2" />
          <path d="M50,15 C48,22 52,22 50,28" fill="none" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
          {/* Strawberry Body */}
          <path
            d="M50,90 C15,75 10,40 25,25 C35,15 65,15 75,25 C90,40 85,75 50,90 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Seeds */}
          <circle cx="35" cy="35" r="2.5" fill="#FDE047" />
          <circle cx="50" cy="38" r="2.5" fill="#FDE047" />
          <circle cx="65" cy="35" r="2.5" fill="#FDE047" />
          <circle cx="42" cy="50" r="2.5" fill="#FDE047" />
          <circle cx="58" cy="50" r="2.5" fill="#FDE047" />
          <circle cx="50" cy="65" r="2.5" fill="#FDE047" />
          <circle cx="36" cy="60" r="2.5" fill="#FDE047" />
          <circle cx="64" cy="60" r="2.5" fill="#FDE047" />
          <circle cx="50" cy="78" r="2.5" fill="#FDE047" />
          {/* Highlight */}
          <path d="M30,30 Q25,45 32,55" fill="none" stroke="#FEE2E2" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    case "eraser":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          <g transform="rotate(-15 50 50)">
            {/* White Rubber head */}
            <rect x="25" y="15" width="50" height="25" rx="3" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="3" />
            {/* Blue and Red Card Sleeve */}
            <rect x="25" y="38" width="50" height="47" rx="3" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3" />
            <rect x="25" y="55" width="50" height="15" fill="#EF4444" />
            <line x1="25" y1="55" x2="75" y2="55" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="25" y1="70" x2="75" y2="70" stroke="#1E3A8A" strokeWidth="2.5" />
            {/* Sleeve Lines or Logo */}
            <circle cx="50" cy="46" r="5" fill="#FFFFFF" />
            <rect x="35" y="75" width="30" height="4" fill="#FFFFFF" rx="1" />
          </g>
        </svg>
      );

    case "tennis_ball":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Main Felt Ball */}
          <circle cx="50" cy="50" r="40" fill="#A3E635" stroke="#4D7C0F" strokeWidth="3.5" />
          {/* Curved white seams */}
          <path d="M22,22 Q38,50 22,78" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M78,22 Q62,50 78,78" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M22,22 Q38,50 22,78" fill="none" stroke="#4D7C0F" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
          <path d="M78,22 Q62,50 78,78" fill="none" stroke="#4D7C0F" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
        </svg>
      );

    case "toy_car":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Shadow */}
          <ellipse cx="50" cy="80" rx="40" ry="8" fill="#E5E7EB" />
          {/* Car Cabin Window */}
          <path d="M30,50 L40,30 L65,30 L72,50 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="3" strokeLinejoin="round" />
          <line x1="52" y1="30" x2="52" y2="50" stroke="#0369A1" strokeWidth="2.5" />
          {/* Car Pink/Red Body */}
          <path
            d="M15,50 C15,48 20,44 25,44 L77,44 C83,44 88,48 88,52 L88,68 C88,71 85,73 82,73 L18,73 C15,73 15,70 15,68 Z"
            fill="#F43F5E"
            stroke="#9F1239"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Wheels */}
          <circle cx="32" cy="74" r="13" fill="#1F2937" stroke="#111827" strokeWidth="2" />
          <circle cx="32" cy="74" r="5" fill="#9CA3AF" />
          <circle cx="68" cy="74" r="13" fill="#1F2937" stroke="#111827" strokeWidth="2" />
          <circle cx="68" cy="74" r="5" fill="#9CA3AF" />
          {/* Headlight & Bumper */}
          <circle cx="85" cy="56" r="4.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
          <rect x="85" y="65" width="4" height="6" rx="2" fill="#9CA3AF" />
        </svg>
      );

    case "orange":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Orange Circle */}
          <circle cx="50" cy="52" r="41.5" fill="#FB923C" stroke="#C2410C" strokeWidth="3.5" />
          {/* Dimple Marks */}
          <circle cx="28" cy="35" r="1.5" fill="#EA580C" opacity="0.5" />
          <circle cx="35" cy="65" r="1.5" fill="#EA580C" opacity="0.5" />
          <circle cx="65" cy="38" r="1.5" fill="#EA580C" opacity="0.5" />
          <circle cx="72" cy="60" r="1.5" fill="#EA580C" opacity="0.5" />
          <circle cx="54" cy="76" r="1.5" fill="#EA580C" opacity="0.5" />
          <circle cx="45" cy="30" r="1.5" fill="#EA580C" opacity="0.5" />
          {/* Stem & Leaf */}
          <path d="M50,12 Q48,6 45,5" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <path d="M50,11 Q53,4 62,5 Q58,11 50,11 Z" fill="#84CC16" stroke="#3F6212" strokeWidth="2" strokeLinejoin="round" />
          {/* Shine highlight */}
          <path d="M22,35 A28,28 0 0,1 42,21" fill="none" stroke="#FFEDD5" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    case "dorayaki":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Bottom pancake shape */}
          <ellipse cx="50" cy="62" rx="42" ry="17" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
          {/* Bean paste filling sandwiched */}
          <ellipse cx="50" cy="50" rx="38" ry="12" fill="#4C1D95" stroke="#2E1065" strokeWidth="3" />
          {/* Top pancake shape overlap */}
          <ellipse cx="50" cy="42" rx="42" ry="17" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          {/* Honey yellow glaze highlight on top pancake */}
          <path d="M20,38 Q50,22 80,38" fill="none" stroke="#FDE047" strokeWidth="2.5" opacity="0.4" strokeLinecap="round" />
        </svg>
      );

    case "apple":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Stem & Leaf */}
          <path d="M50,25 C50,12 55,10 52,5" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <path d="M51,15 C56,8 65,10 65,15 C58,18 53,16 51,15 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          {/* Apple Heart Shape */}
          <path
            d="M50,28 C42,22 18,22 18,52 C18,78 44,88 50,88 C56,88 82,78 82,52 C82,22 58,22 50,28 Z"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Highlight */}
          <path d="M30,38 A 20 20 0 0 1 45,28" fill="none" stroke="#FCA5A5" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <ellipse cx="32" cy="45" rx="3" ry="5" fill="#FFFFFF" transform="rotate(-15 32 45)" opacity="0.6" />
        </svg>
      );

    case "teddy_bear":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Ears */}
          <circle cx="28" cy="32" r="14" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <circle cx="28" cy="32" r="7" fill="#FDA4AF" />
          <circle cx="72" cy="32" r="14" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <circle cx="72" cy="32" r="7" fill="#FDA4AF" />
          {/* Head Body */}
          <circle cx="50" cy="56" r="32" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          {/* Muzzle */}
          <ellipse cx="50" cy="65" rx="14" ry="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          {/* Eyes */}
          <circle cx="38" cy="49" r="4.5" fill="#1F2937" />
          <circle cx="39" cy="47" r="1.5" fill="#FFFFFF" />
          <circle cx="62" cy="49" r="4.5" fill="#1F2937" />
          <circle cx="63" cy="47" r="1.5" fill="#FFFFFF" />
          {/* Nose & Smile */}
          <polygon points="46,59 54,59 50,64" fill="#1F2937" />
          <path d="M50,64 Q50,71 45,71" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M50,64 Q50,71 55,71" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
          {/* Rosy Cheeks */}
          <circle cx="26" cy="58" r="4.5" fill="#F43F5E" opacity="0.5" />
          <circle cx="74" cy="58" r="4.5" fill="#F43F5E" opacity="0.5" />
        </svg>
      );

    case "pencil_holder":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Colorful pencils sticking out */}
          {/* Red Pencil */}
          <path d="M40,35 L40,10 L44,5 L48,10 L48,35 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <polygon points="40,10 48,10 44,5" fill="#FCD34D" />
          <polygon points="42.5,7 45.5,7 44,5" fill="#EF4444" />
          {/* Yellow Pencil */}
          <path d="M52,35 L52,14 L56,9 L60,14 L60,35 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" transform="rotate(12 56 35)" />
          <polygon points="52,14 60,14 56,9" fill="#FCD34D" transform="rotate(12 56 35)" />
          {/* Blue Pencil */}
          <path d="M28,35 L28,16 L32,11 L36,16 L36,35 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" transform="rotate(-15 32 35)" />
          <polygon points="28,16 36,16 32,11" fill="#FCD34D" transform="rotate(-15 32 35)" />
          {/* Main pot cup container */}
          <rect x="25" y="32" width="50" height="52" rx="6" fill="#818CF8" stroke="#4F46E5" strokeWidth="3.5" />
          <ellipse cx="50" cy="32" rx="25" ry="5" fill="#6366F1" stroke="#4F46E5" strokeWidth="2.5" />
          {/* Pencil holder details/pattern */}
          <star-icon />
          <path d="M50,45 L53,52 L60,52 L55,56 L57,63 L50,59 L43,63 L45,56 L40,52 L47,52 Z" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.5" />
        </svg>
      );

    case "bread":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Loaf outline/back crust */}
          <path
            d="M20,40 C20,25 35,18 50,22 C65,18 80,25 80,40 L80,78 C80,83 75,87 70,87 L30,87 C25,87 20,83 20,78 Z"
            fill="#D97706"
            stroke="#78350F"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* White inner bread crumb */}
          <path
            d="M24,42 C24,29 36,23 50,26 C64,23 76,29 76,42 L76,76 C76,80 72,83 68,83 L32,83 C28,83 24,80 24,76 Z"
            fill="#FEFEE2"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Subtle details/crust shadow lines */}
          <path d="M40,50 Q50,45 60,50" fill="none" stroke="#FEFEE2" strokeWidth="2" opacity="0.5" />
        </svg>
      );

    case "book":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Thick hardcover textbook */}
          <g transform="rotate(5 50 50)">
            {/* White pages showing */}
            <path d="M22,25 L78,25 L78,75 L22,75 Z" fill="#FEFCE8" />
            <rect x="25" y="72" width="53" height="6" fill="#D1D5DB" />
            <rect x="73" y="25" width="5" height="50" fill="#E5E7EB" />
            <line x1="75" y1="25" x2="75" y2="75" stroke="#9CA3AF" strokeWidth="1" />
            <line x1="77" y1="25" x2="77" y2="75" stroke="#9CA3AF" strokeWidth="1" />
            {/* Front hardcover book spine */}
            <path d="M20,20 L75,20 L78,23 L78,78 L20,78 Z" fill="#0D9488" stroke="#115E59" strokeWidth="3.5" strokeLinejoin="round" />
            {/* Hardcover spine decoration */}
            <rect x="20" y="20" width="8" height="58" fill="#0F766E" />
            {/* Star Pattern on cover */}
            <path d="M48,34 L52,43 L61,43 L54,49 L56,58 L48,53 L40,58 L42,49 L35,43 L44,43 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
            <text x="48" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">図 鑑</text>
          </g>
        </svg>
      );

    case "milk":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* Shadow */}
          <ellipse cx="50" cy="85" rx="30" ry="6" fill="#F1F5F9" />
          <g transform="rotate(-5 50 50)">
            {/* Milk carton core */}
            <path d="M25,35 L50,15 L75,35 L75,85 L25,85 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
            {/* Roof fold line */}
            <path d="M25,35 L75,35" stroke="#0284C7" strokeWidth="3" />
            <path d="M50,15 L50,35" stroke="#0284C7" strokeWidth="3.5" />
            {/* Blue carton elements */}
            <path d="M25,50 L75,45 L75,65 L25,70 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
            {/* Milk cow pattern or teardrop milk */}
            <path d="M50,50 C46,50 43,54 43,58 C43,62 50,67 50,67 C50,67 57,62 57,58 C57,54 54,50 50,50 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
            {/* Writing labels */}
            <line x1="30" y1="76" x2="60" y2="76" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="30" y1="80" x2="48" y2="80" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
            <text x="40" y="32" fill="#0284C7" fontSize="8" fontWeight="black" fontFamily="sans-serif">MILK</text>
          </g>
        </svg>
      );

    case "melon":
      return (
        <svg viewBox="0 0 100 100" width={s} height={s} className={className}>
          {/* T-style stem */}
          <path d="M50,15 C50,5 60,6 63,4" fill="none" stroke="#15803D" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M50,13 C50,8 40,8 35,9" fill="none" stroke="#15803D" strokeWidth="4.5" strokeLinecap="round" />
          {/* Big Green Ball */}
          <circle cx="50" cy="54" r="38" fill="#34D399" stroke="#065F46" strokeWidth="4" />
          {/* Curly web/mesh lines on melon */}
          <path d="M50,16 Q40,54 50,91" fill="none" stroke="#D1FAE5" strokeWidth="2" opacity="0.8" />
          <path d="M50,16 Q60,54 50,91" fill="none" stroke="#D1FAE5" strokeWidth="2" opacity="0.8" />
          <path d="M12,54 Q50,44 88,54" fill="none" stroke="#D1FAE5" strokeWidth="2" opacity="0.8" />
          <path d="M12,54 Q50,64 88,54" fill="none" stroke="#D1FAE5" strokeWidth="2" opacity="0.8" />
          <path d="M22,30 Q50,54 78,30" fill="none" stroke="#D1FAE5" strokeWidth="2" opacity="0.8" />
          <path d="M22,78 Q50,54 78,78" fill="none" stroke="#D1FAE5" strokeWidth="2" opacity="0.8" />
          {/* Shiny overlay */}
          <path d="M22,36 A30,30 0 0,1 42,21" fill="none" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        </svg>
      );

    default:
      return (
        <div className="w-full h-full flex items-center justify-center text-4xl select-none">
          {type}
        </div>
      );
  }
};
