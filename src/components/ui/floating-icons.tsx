"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// 데스크톱: ExplodingToolStack (Figma "Apps-explosion" 인터랙션), 모바일: ToolStackGrid.
// 로고 출처: GitHub·Claude Code·Figma·Cursor·Supabase·Vercel·Instagram·YouTube는 simple-icons(CC0),
// Codex는 openai.com 공식 마크, Higgsfield는 higgsfield.ai 공식 로고, Orca는 Orca 앱 번들의 logo.svg.
// 브랜드 고유색(hex)은 DESIGN.md 예외 규칙에 따름. 검정 계열 로고는 --color-ink를 쓴다.

export interface FloatingIcon {
  id: string;
  label: string;
  viewBox: string;
  /** 단색 로고 경로 */
  path?: string;
  /** 여러 색 로고 경로 (Figma 등). 있으면 path·color 대신 쓴다 */
  paths?: { d: string; fill: string }[];
  /** 브랜드 고유색. 없으면 --color-ink */
  color?: string;
  /** 가로로 긴 로고(Orca 등). 타일 안에서 한 단계 크게 그린다 */
  wide?: boolean;
}

export const toolStackIcons: FloatingIcon[] = [
  {
    id: "github",
    label: "GitHub",
    viewBox: "0 0 24 24",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    color: undefined,
  },
  {
    id: "claudecode",
    label: "Claude Code",
    viewBox: "0 0 24 24",
    path: "M21 10.5h3v3h-3v3h-1.5v3H18v-3h-1.5v3H15v-3H9v3H7.5v-3H6v3H4.5v-3H3v-3H0v-3h3v-6h18Zm-15 0h1.5v-3H6Zm10.5 0H18v-3h-1.5z",
    color: "#D97757",
  },
  {
    id: "figma",
    label: "Figma",
    viewBox: "0 0 38 57",
    // Figma 공식 5색 로고
    paths: [
      { d: "M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z", fill: "#1ABCFE" },
      { d: "M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z", fill: "#0ACF83" },
      { d: "M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z", fill: "#FF7262" },
      { d: "M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z", fill: "#F24E1E" },
      { d: "M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z", fill: "#A259FF" },
    ],
    color: undefined,
  },
  {
    id: "codex",
    label: "Codex",
    viewBox: "29.5 29.9 121 120",
    path: "M75.91 73.628V62.232c0-.96.36-1.68 1.199-2.16l22.912-13.194c3.119-1.8 6.838-2.639 10.676-2.639 14.394 0 23.511 11.157 23.511 23.032 0 .839 0 1.799-.12 2.758l-23.752-13.914c-1.439-.84-2.879-.84-4.318 0L75.91 73.627Zm53.499 44.383v-27.23c0-1.68-.72-2.88-2.159-3.719L97.142 69.55l9.836-5.638c.839-.48 1.559-.48 2.399 0l22.912 13.195c6.598 3.839 11.035 11.995 11.035 19.912 0 9.116-5.397 17.513-13.915 20.992v.001Zm-60.577-23.99-9.836-5.758c-.84-.48-1.2-1.2-1.2-2.16v-26.39c0-12.834 9.837-22.55 23.152-22.55 5.039 0 9.716 1.679 13.676 4.678L70.993 55.516c-1.44.84-2.16 2.039-2.16 3.719v34.787-.002Zm21.173 12.234L75.91 98.339V81.546l14.095-7.917 14.094 7.917v16.793l-14.094 7.916Zm9.056 36.467c-5.038 0-9.716-1.68-13.675-4.678l23.631-13.676c1.439-.839 2.159-2.038 2.159-3.718V85.863l9.956 5.757c.84.48 1.2 1.2 1.2 2.16v26.389c0 12.835-9.957 22.552-23.27 22.552v.001Zm-28.43-26.75L47.72 102.778c-6.599-3.84-11.036-11.996-11.036-19.913 0-9.236 5.518-17.513 14.034-20.992v27.35c0 1.68.72 2.879 2.16 3.718l29.989 17.393-9.837 5.638c-.84.48-1.56.48-2.399 0Zm-1.318 19.673c-13.555 0-23.512-10.196-23.512-22.792 0-.959.12-1.919.24-2.879l23.63 13.675c1.44.84 2.88.84 4.32 0l30.108-17.392v11.395c0 .96-.361 1.68-1.2 2.16l-22.912 13.194c-3.119 1.8-6.837 2.639-10.675 2.639Zm29.748 14.274c14.515 0 26.63-10.316 29.39-23.991 13.434-3.479 22.071-16.074 22.071-28.91 0-8.396-3.598-16.553-10.076-22.43.6-2.52.96-5.039.96-7.557 0-17.153-13.915-29.99-29.989-29.99-3.239 0-6.358.48-9.477 1.56-5.398-5.278-12.835-8.637-20.992-8.637-14.515 0-26.63 10.316-29.39 23.991-13.434 3.48-22.07 16.074-22.07 28.91 0 8.396 3.598 16.553 10.075 22.431-.6 2.519-.96 5.038-.96 7.556 0 17.154 13.915 29.989 29.99 29.989 3.238 0 6.357-.479 9.476-1.559 5.397 5.278 12.835 8.637 20.992 8.637Z",
    color: undefined,
  },
  {
    id: "higgsfield",
    label: "Higgsfield",
    viewBox: "0 0 20 20",
    path: "M18.3498 9.83713L18.3339 9.65759C18.1831 7.93447 17.0963 4.69261 14.0816 4.69261C11.8445 4.69261 10.1545 6.97097 8.66311 8.97967C7.47302 10.5883 6.4419 11.9683 5.3073 11.9683C5.00574 11.9357 4.61708 11.7805 4.3792 11.4294C4.16497 11.1108 4.10948 10.7026 4.22046 10.2126C4.39489 9.43684 5.39463 8.7182 6.44963 7.95063C7.02864 7.54238 7.6238 7.10955 8.03634 6.69311C9.22643 5.5091 9.82932 4.65164 9.82932 3.2717C9.82932 1.89176 9.09157 1.20565 8.47276 0.911636C7.23514 0.323844 5.41851 0.666781 4.26026 1.69583C4.08583 1.85922 3.91117 2.01418 3.75243 2.16119C2.58622 3.23097 1.80094 3.95781 0 3.40232V5.63972C2.38791 6.72588 4.39512 4.65164 5.15675 3.69633C5.74372 3.06758 6.36253 2.70006 6.82283 2.70006H6.84671C7.05298 2.70825 7.22741 2.78995 7.35454 2.93696C7.56081 3.18204 7.64018 3.46786 7.60038 3.78622C7.51305 4.45594 6.83875 5.23967 5.60113 6.09713C4.14928 7.10159 1.7218 8.78374 1.53122 10.8987C1.3884 12.4177 2.15003 13.9365 3.34012 14.5243C6.11669 15.8798 7.80665 13.5444 9.5994 11.0783C10.9719 9.1756 12.273 7.37103 14.0818 7.37103C15.7081 7.37103 16.311 8.75916 16.311 9.63301V9.80459L16.1523 9.83713C12.2095 10.5558 10.0595 14.3611 10.0595 16.1167C10.0595 17.8724 11.5034 19.375 13.2804 19.375C15.359 19.375 17.9293 17.5458 18.3419 12.4013L18.3578 12.2136H20V9.83737H18.3498V9.83713ZM16.1998 12.4746C15.8826 15.5531 14.3513 16.9904 13.4232 16.9904C13.0027 16.9904 12.4158 16.631 12.4158 15.9615C12.4158 15.2104 13.5026 12.932 15.946 12.2543L16.2316 12.1808L16.1998 12.4748V12.4746Z",
    color: undefined,
  },
  {
    id: "cursor",
    label: "Cursor",
    viewBox: "0 0 24 24",
    path: "M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23",
    color: undefined,
  },
  {
    id: "supabase",
    label: "Supabase",
    viewBox: "0 0 24 24",
    path: "M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z",
    color: "#3FCF8E",
  },
  {
    id: "vercel",
    label: "Vercel",
    viewBox: "0 0 24 24",
    path: "m12 1.608 12 20.784H0Z",
    color: undefined,
  },
  {
    id: "orca",
    label: "Orca",
    // Orca 앱 번들의 공식 logo.svg (원본은 흰색, 흰 타일 위라 --color-ink)
    viewBox: "6.6667 70.6667 318.6023 202.6667",
    wide: true,
    path: "m 177.81311,248.33334 c 23.82304,-41.29793 40.54045,-66.84626 49.51207,-75.66667 6.81685,-6.70196 10.07373,-8.7374 20.07265,-12.54475 34.57822,-13.16655 61.04674,-26.78733 72.37222,-37.24295 9.62924,-8.88966 9.34286,-9.01142 -23.43671,-9.964 -35.71756,-1.03796 -43.72989,0.42119 -62.17546,11.323 -16.72118,9.88265 -34.20103,30.11225 -42.74704,49.47157 -2.57353,5.82985 -14.81294,44.3056 -27.96399,87.90747 -2.86036,9.48343 -3.02466,11.71633 -0.86213,11.71633 0.44382,0 7.29659,-11.25 15.22839,-25 z m -65.14644,-8.32267 C 120,239.3326 130.5,237.50979 136,235.95998 c 5.5,-1.5498 12.25,-3.13783 15,-3.52895 2.75,-0.39111 5,-0.95485 5,-1.25275 0,-0.29789 2.15135,-7.58487 4.78078,-16.19328 8.49209,-27.80201 12.21334,-40.41629 21.13747,-71.65166 4.81891,-16.86667 11.23502,-39.185 14.25802,-49.596301 5.12803,-17.66103 5.74763,-23.07037 2.64253,-23.07037 -1.84887,0 -4.07048,6.908293 -16.72243,52.000001 -21.78975,77.65896 -20.80806,74.74393 -26.84794,79.72251 -7.5925,6.25838 -25.03916,14.82524 -36.10856,17.73044 -17.0947,4.48656 -33.410599,3.86724 -53.116765,-2.01622 -18.569242,-5.54403 -23.142662,-5.80284 -33.639754,-1.9037 -5.875424,2.18242 -9.864152,5.04363 -16.716684,11.99127 -4.95,5.0187 -9.0000001,10.02884 -9.0000001,11.13364 0,1.75174 5.9276921,2.00299 46.3333351,1.96383 25.483334,-0.0247 52.333338,-0.59969 59.666668,-1.27777 z M 252.69513,104.63708 c 12.18267,-3.48651 15.77304,-7.895503 9.63821,-11.835773 -10.19296,-6.546726 -36.19849,-1.77301 -41.19436,7.561863 -1.2556,2.3461 -0.98698,3.2037 1.68353,5.375 2.69471,2.19098 4.59991,2.47691 12.53928,1.88189 5.14899,-0.3859 12.94899,-1.72824 17.33334,-2.98298 z",
    color: undefined,
  },
  {
    id: "instagram",
    label: "Instagram",
    viewBox: "0 0 24 24",
    path: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    color: "#FF0069",
  },
  {
    id: "youtube",
    label: "YouTube",
    viewBox: "0 0 24 24",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    color: "#FF0000",
  },
];

function LogoPaths({ iconData }: { iconData: FloatingIcon }) {
  if (iconData.paths) {
    return iconData.paths.map((p) => <path key={p.d} d={p.d} fill={p.fill} />);
  }
  return <path d={iconData.path} />;
}

// ── 터지는 툴 아이콘 (Figma "Apps-explosion" 인터랙션) ──────────────────────
// 정해진 경로가 아니라 간단한 물리 계산으로 움직인다.
// 1) 글자가 자리 잡는 순간 타일이 제 궤도 자리보다 조금 바깥에서 서서히 나타나, 짧게 안쪽으로 들어온다.
// 2) 각자의 궤도 자리로 끌어당기는 스프링에 이끌려, 휘어지는 길을 그리며 궤도에 올라탄다(타일끼리 충돌).
// 3) 궤도는 기울어진 링 두 개(안쪽·바깥쪽, 서로 반대 방향). 앞쪽(아래)은 크고 선명, 뒤쪽(위)은 작고 흐리다.
// 마우스: 가까이 가면 밀려나고, 집어서 던질 수 있고, 움직임에 따라 깊이별로 살짝 따라온다(시차).
// 로고는 뒤집지 않는다. 빠르게 움직일 때만 속도만큼 살짝 기운다(최대 12°).

const TILE_SIZE = 80; // --spacing-4xl
/** 원의 중심: 히어로 안에서의 위치(%) — 헤드라인 묶음 한가운데쯤 */
const ORBIT_CENTER = { x: 0.5, y: 0.55 };
/** 링 설정. rx·ry: 히어로 너비·높이 대비 반지름, turn: 링을 기울이는 각도(°),
 *  seconds: 한 바퀴 시간, direction: 도는 방향, size: 타일 크기 배율 */
const RINGS = [
  { rx: 0.3, ry: 0.3, turn: -7, seconds: 52, direction: 1, size: 1 },
  { rx: 0.42, ry: 0.37, turn: 6, seconds: 74, direction: -1, size: 0.86 },
] as const;

const SPRING = 14; // 궤도 자리로 당기는 힘
const DRAG_FLIGHT = 1.6; // 날아 들어오는 동안의 공기 저항
const DRAG_ORBIT = 5.8; // 궤도에 오른 뒤의 저항(거의 출렁이지 않고 멈춘다)
const CAPTURE_SECONDS = 1.1; // 출발한 뒤 스프링이 완전히 켜질 때까지(초). 처음엔 느슨해서 길이 휘어진다
const ENTRY_STAGGER = 0.3; // 타일마다 출발이 어긋나는 최대 시간(초)
const FADE_SECONDS = 0.5; // 나타나는 데 걸리는 시간(초)
const RESTITUTION = 0.6; // 충돌 때 남는 속도 비율
const PUSH_RADIUS = 120; // 마우스가 미는 범위(px)
const PUSH_FORCE = 450; // 마우스가 미는 세기. 타일이 커서 밑에서 달아나 버리면 집을 수 없으니 살짝만 민다
const PARALLAX = 22; // 마우스 시차 최대 이동(px)

type Body = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ring: 0 | 1;
  slot: number;
  depth: number;
  size: number;
  /** 출발 시각(터지는 순간 기준, 초) */
  delay: number;
  /** 화면 안으로 들어왔는지. 들어온 뒤에만 가장자리에서 튕긴다 */
  entered: boolean;
  /** 나타난 정도(0 안 보임 … 1 다 보임) */
  shown: number;
};

/** 순번으로 만든 고정 난수(서버/브라우저가 같도록 Math.random 대신) */
const noise = (index: number, salt: number) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
};
const smoothstep = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

/** 데스크톱용. 히어로 전체를 덮는 장식 레이어(글자 뒤). 위치·표시 여부는 부모(CSS 모듈)에서 정한다.
 *  impactAt: 글자가 자리 잡는 시각(초). 이때 터진다. */
export function ExplodingToolStack({
  icons = toolStackIcons,
  impactAt,
  className,
}: {
  icons?: FloatingIcon[];
  impactAt: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const containerRef = React.useRef<HTMLDivElement>(null);
  const tileRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const counts = [0, 0];
    const bodies: Body[] = icons.map((_, index) => {
      const ring = (index % 2) as 0 | 1;
      return { x: 0, y: 0, vx: 0, vy: 0, ring, slot: counts[ring]++, depth: 0, size: 1, delay: noise(index, 5) * ENTRY_STAGGER, entered: false, shown: 0 };
    });

    let width = 0;
    let height = 0;
    let fit = 1;
    const measure = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      fit = Math.min(1, Math.max(0.7, width / 1280)); // 좁은 화면에선 타일을 조금 작게
    };
    measure();

    /** 궤도 위 제 자리(중심 기준 px)와 깊이(-1 뒤 … 1 앞) */
    const orbitSpot = (body: Body, seconds: number) => {
      const ring = RINGS[body.ring];
      const angle = (body.slot / counts[body.ring]) * Math.PI * 2 + body.ring * 0.5 + ring.direction * (seconds / ring.seconds) * Math.PI * 2;
      const ex = ring.rx * width * Math.cos(angle);
      const ey = ring.ry * height * Math.sin(angle);
      const turn = (ring.turn * Math.PI) / 180;
      return { x: ex * Math.cos(turn) - ey * Math.sin(turn), y: ex * Math.sin(turn) + ey * Math.cos(turn), depth: Math.sin(angle) };
    };

    const paint = (body: Body, index: number, visible: boolean, parallaxX = 0, parallaxY = 0) => {
      const element = tileRefs.current[index];
      if (!element) return;
      const near = (body.depth + 1) / 2; // 0 뒤 … 1 앞
      body.size = fit * RINGS[body.ring].size * (0.78 + 0.22 * near);
      const tilt = Math.max(-12, Math.min(12, body.vx * 0.012));
      const shift = 0.35 + 0.65 * near; // 앞쪽일수록 시차가 크다
      element.style.transform = `translate3d(${body.x + parallaxX * shift}px, ${body.y + parallaxY * shift}px, 0) rotate(${tilt}deg) scale(${body.size})`;
      element.style.opacity = visible ? String((0.5 + 0.5 * near) * body.shown) : "0";
      element.style.zIndex = String(Math.round(near * 10));
    };

    // 모션 줄이기: 계산 없이 궤도 자리에 고정
    if (reduceMotion) {
      const place = () => {
        measure();
        bodies.forEach((body, index) => {
          const spot = orbitSpot(body, 0);
          Object.assign(body, { x: spot.x, y: spot.y, depth: spot.depth, shown: 1 });
          paint(body, index, true);
        });
      };
      place();
      window.addEventListener("resize", place);
      return () => window.removeEventListener("resize", place);
    }

    // ── 마우스: 위치(중심 기준), 집기·던지기 ──
    const pointer = { x: 0, y: 0, inside: false, smoothX: 0, smoothY: 0 };
    let grabbed = -1;
    const toLocal = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left - rect.width * ORBIT_CENTER.x;
      pointer.y = event.clientY - rect.top - rect.height * ORBIT_CENTER.y;
      pointer.inside = event.clientY >= rect.top && event.clientY <= rect.bottom;
    };
    const tileUnderPointer = () =>
      bodies.findIndex((body) => Math.hypot(pointer.x - body.x, pointer.y - body.y) < (TILE_SIZE / 2) * body.size);
    const isControl = (target: EventTarget | null) => target instanceof Element && target.closest("a, button, input, header") !== null;
    const setCursor = (value: string) => {
      document.documentElement.style.cursor = value;
    };
    const onMove = (event: PointerEvent) => {
      toLocal(event);
      if (grabbed < 0) setCursor(started && pointer.inside && !isControl(event.target) && tileUnderPointer() >= 0 ? "grab" : "");
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0 || !started || isControl(event.target)) return;
      toLocal(event);
      const hit = pointer.inside ? tileUnderPointer() : -1;
      if (hit < 0) return;
      grabbed = hit;
      setCursor("grabbing");
      event.preventDefault(); // 글자 선택 방지
    };
    const onUp = () => {
      if (grabbed < 0) return;
      grabbed = -1; // 놓는 순간의 속도 그대로 날아갔다가 궤도로 돌아온다
      setCursor("");
    };

    // ── 물리 계산 ──
    const startAt = performance.now() + impactAt * 1000;
    let started = false;
    let last = performance.now();
    let frame = 0;
    let running = true;

    const step = (now: number) => {
      if (!running) return;
      frame = requestAnimationFrame(step);
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      if (now < startAt) return;
      const seconds = (now - startAt) / 1000;

      if (!started) {
        started = true;
        // 제 궤도 자리에서 조금 바깥(35~55% 더 먼 곳), 도는 방향의 살짝 뒤쪽에 놓고 천천히 밀어 넣는다
        bodies.forEach((body, index) => {
          const ring = RINGS[body.ring];
          const spot = orbitSpot(body, 0);
          const far = 1.35 + noise(index, 2) * 0.2;
          const back = -ring.direction * (0.12 + noise(index, 1) * 0.16);
          const x = (spot.x * Math.cos(back) - spot.y * Math.sin(back)) * far;
          const y = (spot.x * Math.sin(back) + spot.y * Math.cos(back)) * far;
          const distance = Math.hypot(x, y) || 1;
          const speed = 120 + noise(index, 3) * 100;
          Object.assign(body, {
            x,
            y,
            vx: ((-x / distance) * 0.6 + (-y / distance) * ring.direction) * speed,
            vy: ((-y / distance) * 0.6 + (x / distance) * ring.direction) * speed,
          });
        });
      }

      const left = -width * ORBIT_CENTER.x;
      const right = width * (1 - ORBIT_CENTER.x);
      const top = -height * ORBIT_CENTER.y + 96; // 헤더 아래
      const bottom = height * (1 - ORBIT_CENTER.y);

      bodies.forEach((body, index) => {
        const spot = orbitSpot(body, seconds);
        body.depth = spot.depth;
        if (seconds < body.delay) return; // 아직 출발 전
        body.shown = smoothstep((seconds - body.delay) / FADE_SECONDS);
        const capture = smoothstep((seconds - body.delay) / CAPTURE_SECONDS);
        const drag = DRAG_FLIGHT + (DRAG_ORBIT - DRAG_FLIGHT) * capture;
        let ax = 0;
        let ay = 0;
        if (index === grabbed) {
          // 집은 타일은 마우스에 강하게 묶인다
          ax = (pointer.x - body.x) * 160 - body.vx * 20;
          ay = (pointer.y - body.y) * 160 - body.vy * 20;
        } else {
          ax = (spot.x - body.x) * SPRING * capture - body.vx * drag;
          ay = (spot.y - body.y) * SPRING * capture - body.vy * drag;
          if (pointer.inside) {
            const dx = body.x - pointer.x;
            const dy = body.y - pointer.y;
            const distance = Math.hypot(dx, dy) || 1;
            if (distance < PUSH_RADIUS) {
              const force = (1 - distance / PUSH_RADIUS) * PUSH_FORCE;
              ax += (dx / distance) * force;
              ay += (dy / distance) * force;
            }
          }
        }
        body.vx += ax * dt;
        body.vy += ay * dt;
        body.x += body.vx * dt;
        body.y += body.vy * dt;

        // 히어로 가장자리에서 튕긴다(바깥에서 들어오는 중에는 통과)
        const half = (TILE_SIZE / 2) * body.size;
        if (!body.entered) {
          body.entered = body.x > left + half && body.x < right - half && body.y > top + half && body.y < bottom - half;
          return;
        }
        if (body.x < left + half) { body.x = left + half; body.vx = Math.abs(body.vx) * RESTITUTION; }
        if (body.x > right - half) { body.x = right - half; body.vx = -Math.abs(body.vx) * RESTITUTION; }
        if (body.y < top + half) { body.y = top + half; body.vy = Math.abs(body.vy) * RESTITUTION; }
        if (body.y > bottom - half) { body.y = bottom - half; body.vy = -Math.abs(body.vy) * RESTITUTION; }
      });

      // 타일끼리 부딪히면 서로 밀어내고 속도를 주고받는다
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          if (seconds < a.delay || seconds < b.delay) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.hypot(dx, dy) || 0.01;
          const reach = (TILE_SIZE / 2) * (a.size + b.size) * 0.95;
          if (distance >= reach) continue;
          const nx = dx / distance;
          const ny = dy / distance;
          const overlap = (reach - distance) / 2;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;
          const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (closing < 0) {
            const impulse = (-(1 + RESTITUTION) * closing) / 2;
            a.vx -= nx * impulse;
            a.vy -= ny * impulse;
            b.vx += nx * impulse;
            b.vy += ny * impulse;
          }
        }
      }

      // 마우스 시차: 부드럽게 따라가고, 마우스 반대쪽으로 살짝 밀린다
      const targetX = pointer.inside ? -(pointer.x / (width / 2)) * PARALLAX : 0;
      const targetY = pointer.inside ? -(pointer.y / (height / 2)) * PARALLAX : 0;
      pointer.smoothX += (targetX - pointer.smoothX) * Math.min(1, dt * 4);
      pointer.smoothY += (targetY - pointer.smoothY) * Math.min(1, dt * 4);

      bodies.forEach((body, index) => paint(body, index, true, pointer.smoothX, pointer.smoothY));
    };

    // 히어로가 화면 밖이면 계산을 멈춘다
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      if (visible && !running) {
        running = true;
        last = performance.now();
        frame = requestAnimationFrame(step);
      } else if (!visible && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    observer.observe(container);

    bodies.forEach((body, index) => paint(body, index, false));
    frame = requestAnimationFrame(step);
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      setCursor("");
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [icons, impactAt, reduceMotion]);

  return (
    <div ref={containerRef} aria-hidden="true" className={cn("pointer-events-none", className)}>
      {icons.map((iconData, index) => (
        <div
          key={iconData.id}
          ref={(element) => {
            tileRefs.current[index] = element;
          }}
          style={{ left: `${ORBIT_CENTER.x * 100}%`, top: `${ORBIT_CENTER.y * 100}%`, opacity: 0 }}
          className="absolute -mt-[calc(var(--spacing-4xl)/2)] -ml-[calc(var(--spacing-4xl)/2)] flex size-[var(--spacing-4xl)] items-center justify-center rounded-[var(--radius-xl)] border border-[var(--color-line-soft)] bg-[var(--color-canvas)] shadow-[var(--shadow-float)] will-change-transform"
        >
          <svg
            viewBox={iconData.viewBox}
            fill="currentColor"
            role="img"
            aria-label={iconData.label}
            className={iconData.wide ? "size-[var(--spacing-xxl)]" : "size-[var(--spacing-2xl)]"}
            style={{ color: iconData.color ?? "var(--color-ink)" }}
          >
            <LogoPaths iconData={iconData} />
          </svg>
        </div>
      ))}
    </div>
  );
}

/** 모바일(767px 이하)용: 버튼 아래 한 줄에 4개씩, 남는 줄은 가운데 정렬. 위아래로 아주 약하게만 움직인다.
 *  바깥 여백·정렬·표시 여부는 부모(CSS 모듈)에서 정한다. 기존 CSS가 레이어 밖이라 Tailwind 여백 유틸리티를 덮기 때문. */
export function ToolStackGrid({
  icons = toolStackIcons,
  className,
}: {
  icons?: FloatingIcon[];
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <ul
      aria-label="다루는 툴"
      className={cn(
        "flex max-w-[calc(var(--spacing-xxl)*4+var(--spacing-sm)*3)] list-none flex-wrap justify-center gap-[var(--spacing-sm)] p-0",
        className,
      )}
    >
      {icons.map((iconData, index) => (
        <motion.li
          key={iconData.id}
          className="flex size-[var(--spacing-xxl)] items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-line-soft)] bg-[var(--color-canvas)]"
          animate={reduceMotion ? undefined : { y: [0, -4, 0, 4, 0] }}
          transition={{
            duration: 4 + ((index * 37) % 20) / 10,
            delay: index * 0.15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            viewBox={iconData.viewBox}
            fill="currentColor"
            role="img"
            aria-label={iconData.label}
            className={iconData.wide ? "size-[var(--spacing-xl)]" : "size-[var(--spacing-lg)]"}
            style={{ color: iconData.color ?? "var(--color-ink)" }}
          >
            <LogoPaths iconData={iconData} />
          </svg>
        </motion.li>
      ))}
    </ul>
  );
}
