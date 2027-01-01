"use client";

import { motion, useReducedMotion, type TargetAndTransition, type Transition } from "motion/react";
import { ExplodingToolStack } from "@/components/ui/floating-icons";
import { CONTACT_URL } from "./contact";
import { TitlePeriod } from "./TitlePeriod";
import styles from "./workflow-home.module.css";

const titles = ["AI+Figma 효율화 교육", "워크플로우 효율화 교육", "업무 자동화 교육"];

// ── 헤드라인 등장: 위에서 중력으로 떨어져 바닥에 닿고, 살짝 되튀었다가 멈춘다(기울기 없음) ──
// Figma "Apps-explosion" 레퍼런스처럼 아래 줄이 먼저 닿고, 윗줄이 그 위에 이어서 떨어진다.
/** 아이콘이 궤도로 모이기 시작하는 시각(초) */
const ENTER_AT = 0.1;
/** 첫 줄이 떨어지기 시작하는 시각(초) */
const DROP_START = 0.35;
const FALL_SECONDS = 0.55;
const FALL_DISTANCE = 240; // px
const REBOUND_SECONDS = 0.2;
const REBOUND_HEIGHT = 12; // px. 레퍼런스의 되튐 높이
const DROP_STAGGER = 0.12; // 다음 줄이 늦게 떨어지는 시간(초)
const RISE_SECONDS = 0.6;
const RISE_STAGGER = 0.08;

/** 2차 곡선(중력 가속) — t²와 t(2−t)를 베지어로 옮긴 값 */
const EASE_IN_QUAD = [1 / 3, 0, 2 / 3, 1 / 3] as const;
const EASE_OUT_QUAD = [1 / 3, 2 / 3, 2 / 3, 1] as const;

/** order번째로 떨어지는 줄이 바닥에 닿는 시각(초) */
const landsAt = (order: number) => DROP_START + order * DROP_STAGGER + FALL_SECONDS;
/** 착지할 때마다 아이콘에 충격. 나중 줄은 조금 약하게 */
const BUMPS = [
  { at: landsAt(0), strength: 1 },
  { at: landsAt(1), strength: 0.6 },
];

const instant = { animate: { opacity: 1, y: 0, transition: { duration: 0 } } };

function drop(order: number, reduceMotion: boolean): { initial: TargetAndTransition; animate: TargetAndTransition; transition?: Transition } {
  const initial = { opacity: 0, y: -FALL_DISTANCE };
  if (reduceMotion) return { initial, ...instant };
  const delay = DROP_START + order * DROP_STAGGER;
  const total = FALL_SECONDS + REBOUND_SECONDS;
  const land = FALL_SECONDS / total;
  return {
    initial,
    animate: { opacity: [0, 1], y: [-FALL_DISTANCE, 0, -REBOUND_HEIGHT, 0] },
    transition: {
      y: { delay, duration: total, times: [0, land, (land + 1) / 2, 1], ease: [EASE_IN_QUAD, EASE_OUT_QUAD, EASE_IN_QUAD] },
      opacity: { delay, duration: FALL_SECONDS * 0.4, ease: "linear" },
    },
  };
}

/** 소개글·버튼은 글자가 다 떨어진 뒤 아래에서 짧게 올라온다 */
function rise(order: number, reduceMotion: boolean): { initial: TargetAndTransition; animate: TargetAndTransition; transition?: Transition } {
  const initial = { opacity: 0, y: 24 };
  if (reduceMotion) return { initial, ...instant };
  return {
    initial,
    animate: { opacity: 1, y: 0 },
    transition: { delay: landsAt(1) + order * RISE_STAGGER, duration: RISE_SECONDS, ease: [0.22, 1, 0.36, 1] },
  };
}

export function Hero() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className={styles.hero} aria-labelledby="home-heading">
      <ExplodingToolStack enterAt={ENTER_AT} bumps={BUMPS} className={styles.explodingStack} />
      <div className={styles.heroContent}>
        <h1 id="home-heading" className={styles.heroTitle}>
          <span className={styles.srOnly}>실무에 바로 적용하는 AI+Figma 효율화, 워크플로우 효율화, 업무 자동화 교육</span>
          <motion.span aria-hidden="true" className={styles.heroLead} {...drop(1, reduceMotion)}>
            실무에 바로 적용하는
          </motion.span>
          <motion.span aria-hidden="true" className={styles.heroSubjects} {...drop(0, reduceMotion)}>
            <span className={styles.rotatingWords}>
              {titles.map((title, index) => (
                <span key={title} className={styles.rotatingWord} style={{ animationDelay: `${-((titles.length - index) % titles.length) * 3}s` }}>{title}<TitlePeriod /></span>
              ))}
            </span>
          </motion.span>
        </h1>
        <motion.p className={styles.intro} {...rise(0, reduceMotion)}>
          <span className={styles.introLead}>반복 업무는 줄이고, 중요한 판단에 집중하도록.<br /></span>여러분과 팀의 실제 업무에 맞춰 배우고, 바로 적용합니다.
        </motion.p>
        <motion.div className={styles.actions} {...rise(1, reduceMotion)}>
          <a className={styles.primary} href={CONTACT_URL}>교육·컨설팅 문의</a>
          <a className={styles.secondary} href="#programs">교육 프로그램 살펴보기</a>
        </motion.div>
      </div>
    </section>
  );
}
