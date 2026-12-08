import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { scrollRange, useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { name: string; role?: string; meta?: string; imageSrc: string; imageAlt?: string };

type TeamTiltSpecimensProps = {
  label?: string;
  title?: string;
  button?: { text: string; href: string };
  items?: Member[];
  ariaLabel?: string;
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=800`;

const defaultItems: Member[] = [
  { name: "Grace Tan", role: "Research lead", meta: "Stockholm", imageSrc: photo(15780884) },
  { name: "Daniel Okafor", role: "Machine learning engineer", meta: "Lagos", imageSrc: photo(12311564) },
  { name: "Mara Voss", role: "Data scientist", meta: "Berlin", imageSrc: photo(3851165) },
];

const Specimen = ({ item, index, reduce }: { item: Member; index: number; reduce: boolean }) => {
  const kit = useKitMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);

  return (
    <DepthTiltCard maxTilt={8} className="w-full">
      <motion.div
        ref={ref}
        initial={reduce ? false : "hidden"}
        animate={reduce || (inView && ready) ? "shown" : "hidden"}
        className="kit-card relative p-[clamp(0.375rem,0.8vw,0.625rem)]"
      >
        <CornerTicks delay={(index % 3) * 0.08} />
        <div className="relative">
          <motion.div
            variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)" } }}
            transition={{ duration: 0.9, ease: kit.ease, delay: 0.25 + (index % 3) * 0.08 }}
            className="relative aspect-[3/4] overflow-hidden bg-card"
          >
            <MotionMedia
              variants={{ hidden: { scale: 1.06 }, shown: { scale: 1 } }}
              transition={{ duration: kit.slow, ease: kit.ease, delay: 0.25 + (index % 3) * 0.08 }}
              src={item.imageSrc}
              alt={item.imageAlt ?? item.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
          </motion.div>
          <motion.div
            aria-hidden="true"
            variants={{ hidden: { left: "0%", opacity: 1 }, shown: { left: "100%", opacity: [1, 1, 0] } }}
            transition={{ duration: 0.9, ease: kit.ease, delay: 0.25 + (index % 3) * 0.08 }}
            className="pointer-events-none absolute inset-y-0 w-px bg-accent"
          />
        </div>
      </motion.div>
    </DepthTiltCard>
  );
};

const TeamTiltSpecimens = ({ label = "Team", title = "The people behind the models", button, items = defaultItems, ariaLabel, className }: TeamTiltSpecimensProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const words = title ? title.split(/\s+/) : [];
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const tilt = useTransform(scrollYProgress, scrollRange(0, 0.5), [12, 0], { clamp: true });
  const drift = useTransform(scrollYProgress, [0, 1], ["3rem", "-3rem"]);

  if (!items.length) return null;

  return (
    <section aria-label={ariaLabel ?? title ?? label ?? "Team"} className={cn("relative z-10 overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <div className="flex flex-col gap-[clamp(1.25rem,2vw,1.75rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[44rem] flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)]">
            {label && <ScrambleLabel prefix="+ " text={label} duration={0.6} className="text-[length:var(--text-label)] uppercase leading-none text-muted-foreground" />}
            {title && (
              <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">
                {words.map((word, i) => (
                  <div key={i} className={cn("-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom", i < words.length - 1 && "mr-[0.25em]")}>
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: 0 }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 + i * 0.06 }}
                      className="inline-block"
                    >
                      {word}
                    </motion.div>
                  </div>
                ))}
              </h2>
            )}
          </div>
          {button && (
            <a href={button.href} className="btn-link self-start lg:self-auto">
              {button.text}
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[0.875rem]" fill="none" stroke="currentColor" strokeWidth="1.25">
                <path d="M2 8h12M9 3l5 5-5 5" />
              </svg>
            </a>
          )}
        </div>

        <div ref={ref} className="[perspective:1400px]">
          <motion.ul
            style={{ rotateX: reduce ? 0 : tilt, transformOrigin: "50% 0%", "--drift": reduce ? "0rem" : drift } as unknown as MotionStyle}
            className="grid grid-cols-2 items-start gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-3"
          >
            {items.map((item, index) => (
              <li
                key={index}
                className={cn(
                  "flex min-w-0 flex-col",
                  index % 2 === 1 ? "translate-y-[var(--drift)] pt-[clamp(2.5rem,8vw,4rem)]" : "translate-y-0 pt-0",
                  index % 3 === 1 ? "lg:translate-y-[var(--drift)] lg:pt-[clamp(4rem,8vw,7rem)]" : "lg:translate-y-0 lg:pt-0",
                )}
              >
                <Specimen item={item} index={index} reduce={reduce} />
                <div className="mt-[clamp(0.75rem,1.2vw,1rem)] flex flex-col gap-[0.375rem]">
                  <h3 className="text-[length:var(--text-h3)] leading-[1.1] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">{item.name}</h3>
                  {item.role && <p className="text-[length:var(--text-body)] leading-[1.35] text-muted-foreground">{item.role}</p>}
                  {item.meta && <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] text-muted-foreground">{item.meta}</p>}
                </div>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
};

export default TeamTiltSpecimens;
