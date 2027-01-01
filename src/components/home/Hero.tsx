"use client";

import { motion, useReducedMotion, type TargetAndTransition, type Transition } from "motion/react";
import { ExplodingToolStack, ToolStackGrid } from "@/components/ui/floating-icons";
import { CONTACT_URL } from "./contact";
import { TitlePeriod } from "./TitlePeriod";
import styles from "./workflow-home.module.css";

const titles = ["AI+Figma 효율화 교육", "워크플로우 효율화 교육", "업무 자동화 교육"];

// ── 헤드라인 등장: 떨어지지 않고 아래에서 짧게 올라온다(줄마다 조금씩 늦게) ──────────
const RISE_SECONDS = 0.6;
const RISE_STAGGER = 0.08;
/** 글자가 거의 자리 잡는 시각 = 아이콘이 터지는 순간 */
const IMPACT = 0.55;

const hidden = { opacity: 0, y: 24 };

function rise(order: number, reduceMotion: boolean): { animate: TargetAndTransition; transition?: Transition } {
  if (reduceMotion) return { animate: { opacity: 1, y: 0, transition: { duration: 0 } } };
  return {
    animate: { opacity: 1, y: 0 },
    transition: { delay: order * RISE_STAGGER, duration: RISE_SECONDS, ease: [0.22, 1, 0.36, 1] },
  };
}

export function Hero() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className={styles.hero} aria-labelledby="home-heading">
      <ExplodingToolStack impactAt={IMPACT} className={styles.explodingStack} />
      <div className={styles.heroContent}>
        <h1 id="home-heading" className={styles.heroTitle}>
          <span className={styles.srOnly}>실무에 바로 적용하는 AI+Figma 효율화, 워크플로우 효율화, 업무 자동화 교육</span>
          <motion.span aria-hidden="true" className={styles.heroLead} initial={hidden} {...rise(0, reduceMotion)}>
            실무에 바로 적용하는
          </motion.span>
          <motion.span aria-hidden="true" className={styles.heroSubjects} initial={hidden} {...rise(1, reduceMotion)}>
            <span className={styles.rotatingWords}>
              {titles.map((title, index) => (
                <span key={title} className={styles.rotatingWord} style={{ animationDelay: `${-((titles.length - index) % titles.length) * 3}s` }}>{title}<TitlePeriod /></span>
              ))}
            </span>
          </motion.span>
        </h1>
        <motion.p className={styles.intro} initial={hidden} {...rise(2, reduceMotion)}>
          반복 업무는 줄이고, 중요한 판단에 집중하도록.<br />여러분과 팀의 실제 업무에 맞춰 배우고, 바로 적용합니다.
        </motion.p>
        <motion.div className={styles.actions} initial={hidden} {...rise(3, reduceMotion)}>
          <a className={styles.primary} href={CONTACT_URL}>교육·컨설팅 문의</a>
          <a className={styles.secondary} href="#programs">교육 프로그램 살펴보기</a>
        </motion.div>
        <motion.div className={styles.toolStack} initial={hidden} {...rise(3, reduceMotion)}>
          <ToolStackGrid />
        </motion.div>
      </div>
    </section>
  );
}
