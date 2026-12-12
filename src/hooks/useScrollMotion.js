import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      // Hero entrance choreography
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      const heroHudCards = gsap.utils.toArray('.hero-hud-card');
      if (heroHudCards.length) {
        gsap.from(heroHudCards, {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          delay: 0.3,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }

      // Scroll-triggered section reveals
      gsap.utils.toArray('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Staggered cards / grid items
      gsap.utils.toArray('.reveal-stagger-group').forEach((group) => {
        const items = group.querySelectorAll('.reveal-stagger-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // Subtle scroll parallax on floating 3D artifacts
      gsap.utils.toArray('.parallax-visual').forEach((visual) => {
        gsap.to(visual, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: visual,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // Timeline spine progress fill in Syllabus
      const spineFill = document.querySelector('.timeline-spine__fill');
      const timelineContainer = document.querySelector('.syllabus-timeline');
      if (spineFill && timelineContainer) {
        gsap.to(spineFill, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineContainer,
            start: 'top 72%',
            end: 'bottom 80%',
            scrub: true,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [rootRef]);
}
