import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export function useProspectusMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    const mm = gsap.matchMedia();
    let h1Split: SplitText | null = null;

    const ctx = gsap.context((self) => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. hero.enter — on mount, no ScrollTrigger
        const heroItems = root.querySelectorAll('[data-anim="hero-enter"]');
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 24,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.09,
            clearProps: 'transform,opacity',
          });
        }

        // 12. h1.lines — SplitText by line only, starting with hero.enter
        const h1 = root.querySelector<HTMLElement>('[data-anim="h1-lines"]');
        if (h1) {
          const runSplit = () => {
            if (cancelled || h1Split) return;
            self.add(() => {
              h1Split = SplitText.create(h1, { type: 'lines', linesClass: 'h1-line' });
              gsap.from(h1Split.lines, {
                y: 24,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
                stagger: 0.09,
                clearProps: 'transform,opacity',
              });
            });
          };
          if (document.fonts && document.fonts.status === 'loaded') {
            runSplit();
          } else if (document.fonts?.ready) {
            document.fonts.ready.then(runSplit);
          } else {
            runSplit();
          }
        }

        // 2. hero.photo — on mount, delay 0.15
        const heroPhoto = root.querySelector('[data-anim="hero-photo"]');
        if (heroPhoto) {
          gsap.from(heroPhoto, {
            scale: 1.06,
            opacity: 0.9,
            duration: 1.4,
            delay: 0.15,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          });
        }

        // 3. facts.rise
        const factsSection = root.querySelector('.facts');
        if (factsSection) {
          const factTargets = factsSection.querySelectorAll('[data-anim="fact-val"], [data-anim="fact-label"]');
          gsap.from(factTargets, {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.07,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: factsSection,
              start: 'top 88%',
              once: true,
            },
          });
        }

        // 4. head.reveal — each .sec__head
        root.querySelectorAll('.sec__head').forEach((head) => {
          const groups = head.querySelectorAll('[data-anim="head-left"], [data-anim="head-right"]');
          if (groups.length === 0) return;
          const isFees = Boolean(head.closest('#fees'));
          gsap.from(groups, {
            y: 18,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.1,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: head,
              start: isFees ? 'top bottom' : 'top 82%',
              once: true,
            },
          });
        });

        // 5. rule.draw — accent first-rule of each list
        const listSelectors = [
          '[data-anim="principles-list"]',
          '[data-anim="courses-list"]',
          '[data-anim="tt-list"]',
          '[data-anim="feedback-list"]',
          '[data-anim="terms-list"]',
        ];
        listSelectors.forEach((selector) => {
          const list = root.querySelector(selector);
          if (!list) return;
          const rules = list.querySelectorAll('[data-anim="accent-rule"]');
          if (rules.length === 0) return;
          const isFees = selector === '[data-anim="terms-list"]';
          gsap.from(rules, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.8,
            ease: 'power2.inOut',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: list,
              start: isFees ? 'top bottom' : 'top 85%',
              once: true,
            },
          });
        });

        // 6. rows.rise & 13. rules.draw — separate divider spans so row text is never delayed
        const rowGroups: Array<{ container: string; item: string }> = [
          { container: '[data-anim="principles-list"]', item: '[data-anim="principle-row"]' },
          { container: '[data-anim="courses-list"]', item: '[data-anim="spec-row"]' },
          { container: '[data-anim="tt-list"]', item: '[data-anim="tt-row"]' },
          { container: '[data-anim="terms-list"]', item: '[data-anim="term-row"]' },
        ];
        rowGroups.forEach(({ container, item }) => {
          const el = root.querySelector(container);
          if (!el) return;
          const isFees = container === '[data-anim="terms-list"]';
          const items = el.querySelectorAll(item);
          if (items.length > 0) {
            gsap.from(items, {
              y: 14,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out',
              stagger: { each: 0.06, amount: 0.4 },
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: isFees ? 'top bottom' : 'top 85%',
                once: true,
              },
            });
          }

          // 13. rules.draw — every row divider inside the list
          const rowRules = el.querySelectorAll('[data-anim="row-rule"]');
          if (rowRules.length > 0) {
            gsap.from(rowRules, {
              scaleX: 0,
              transformOrigin: 'left center',
              duration: 0.4,
              ease: 'power2.inOut',
              stagger: 0.06,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: isFees ? 'top bottom' : 'top 85%',
                once: true,
              },
            });
          }
        });

        // 7. daybar.fill — clip-path inset(0 100% 0 0) -> inset(0 0% 0 0)
        const daybar = root.querySelector('[data-anim="daybar"]');
        if (daybar) {
          const blocks = daybar.querySelectorAll('[data-anim="daybar-block"]');
          gsap.fromTo(
            blocks,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.7,
              ease: 'power3.inOut',
              stagger: 0.08,
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: daybar,
                start: 'top 80%',
                once: true,
              },
            },
          );
        }

        // 8. payplan.advance — timeline: months clip left->right, dash scaleX, stop slide+fade
        const payplan = root.querySelector('[data-anim="payplan"]');
        if (payplan) {
          const months = payplan.querySelectorAll('[data-anim="payplan-mo"]');
          const dash = payplan.querySelector('[data-anim="payplan-dash"]');
          const stop = payplan.querySelector('[data-anim="payplan-stop"]');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: payplan,
              start: 'top bottom',
              once: true,
            },
          });

          if (months.length > 0) {
            tl.fromTo(
              months,
              { clipPath: 'inset(0 100% 0 0)' },
              {
                clipPath: 'inset(0 0% 0 0)',
                duration: 0.55,
                ease: 'power2.out',
                stagger: 0.1,
                clearProps: 'clipPath',
              },
            );
          }

          if (dash) {
            tl.from(dash, {
              scaleX: 0,
              transformOrigin: 'left center',
              duration: 0.4,
              ease: 'power2.inOut',
              clearProps: 'transform',
            });
          }

          if (stop) {
            tl.from(stop, {
              x: -14,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });
          }
        }

        // 9. teachers.in
        const teachersGrid = root.querySelector('[data-anim="teachers-grid"]');
        if (teachersGrid) {
          const cards = teachersGrid.querySelectorAll('[data-anim="teacher-item"]');
          gsap.from(cards, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.07,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: teachersGrid,
              start: 'top 85%',
              once: true,
            },
          });
        }

        // 10. quotes.in
        const feedback = root.querySelector('[data-anim="feedback-list"]');
        if (feedback) {
          const quotes = feedback.querySelectorAll('[data-anim="quote-item"]');
          gsap.from(quotes, {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.07,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: feedback,
              start: 'top 85%',
              once: true,
            },
          });
        }

        // 11. close.in
        const closeSection = root.querySelector('.close');
        if (closeSection) {
          const closeTargets = closeSection.querySelectorAll('[data-anim="close-head"], [data-anim="close-form"]');
          gsap.from(closeTargets, {
            y: 18,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.08,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: closeSection,
              start: 'top bottom',
              once: true,
            },
          });
        }

        // 14. paper.grain — static CSS texture on .hero__copy::after (no tween, not animated)
      });
    }, root);

    document.fonts?.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      cancelled = true;
      h1Split?.revert();
      mm.revert();
      ctx.revert();
    };
  }, [rootRef]);
}
