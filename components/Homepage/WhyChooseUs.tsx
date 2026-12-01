"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const leftFeatures = [
  {
    id: 1,
    icon: "/icons/services.png",
    title: "300+ Services",
    description: "Relax at home while we take care of your tax and compliance requirements.",
  },
  {
    id: 2,
    icon: "/icons/reasonable.png",
    title: "Reasonable",
    description: "Affordable pricing with professional service delivery.",
  },
  {
    id: 3,
    icon: "/icons/satisfaction.png",
    title: "Customer Satisfaction",
    description: "We prioritise client satisfaction and expectations at every step.",
  },
];

const rightFeatures = [
  {
    id: 4,
    icon: "/icons/google-reviews.png",
    title: "Google Reviews",
    description: "99% of customers rated us five stars on Google.",
  },
  {
    id: 5,
    icon: "/icons/turnaround.png",
    title: "Turn Around Time",
    description: "99% of services are delivered within the committed timeline.",
  },
  {
    id: 6,
    icon: "/icons/compliance.png",
    title: "Compliance",
    description: "We manage 99.9% of compliance requirements within the due date.",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

type FeatureItemProps = {
  icon: string;
  title: string;
  description: string;
  side: "left" | "right";
};

function FeatureItem({ icon, title, description, side }: FeatureItemProps) {
  const reduceMotion = useReducedMotion();
  const isLeft = side === "left";

  return (
    <motion.article
      variants={itemVariants}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className={`group relative flex w-full items-center gap-4 rounded-[24px] border border-white/70 bg-white/50 px-4 py-4 shadow-[0_14px_40px_rgba(31,67,112,0.04)] backdrop-blur-md transition-all duration-500 hover:border-blue-200/90 hover:bg-white/80 hover:shadow-[0_20px_60px_rgba(24,57,108,0.09)] sm:gap-5 sm:px-5 sm:py-5 lg:max-w-[390px] ${
        isLeft ? "lg:flex-row lg:text-right" : "lg:flex-row lg:text-left"
      }`}
    >
      <div
        className={`relative flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-[19px] border border-white bg-white shadow-[0_10px_35px_rgba(25,62,118,0.08)] transition-transform duration-500 group-hover:scale-105 sm:h-[68px] sm:w-[68px] ${
          isLeft ? "lg:order-2" : ""
        }`}
      >
        <div className="absolute inset-2 rounded-[14px] bg-gradient-to-br from-blue-50 to-indigo-50" />
        <Image
          src={icon}
          alt=""
          width={46}
          height={46}
          className="relative z-10 h-[40px] w-[40px] object-contain sm:h-[44px] sm:w-[44px]"
        />
      </div>

      <div className={`min-w-0 flex-1 ${isLeft ? "lg:order-1" : ""}`}>
        <h3 className="text-[18px] font-bold leading-[1.2] tracking-[-0.02em] text-[#10233D] sm:text-[20px]">
          {title}
        </h3>
        <p className="mt-2 text-[13px] leading-[1.7] text-[#66758A] sm:text-[14px]">
          {description}
        </p>
      </div>
    </motion.article>
  );
}

function CenterImage() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduceMotion ? 0 : 0.9, ease }}
      className="relative mx-auto hidden h-[430px] w-full max-w-[440px] items-end justify-center lg:flex xl:h-[500px] xl:max-w-[500px]"
    >
      <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-[65%] w-[85%] -translate-x-1/2 rounded-full bg-[#AFC9FF]/25 blur-[70px]" />
      <Image
        src="/images/why-choose-center.png"
        alt="Business owner using a laptop"
        width={1240}
        height={1240}
        className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_24px_35px_rgba(28,57,100,0.16)]"
      />
    </motion.div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#F2F6FF] py-20 sm:py-24 lg:py-28 xl:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-180px] h-[420px] w-[750px] -translate-x-1/2 rounded-full bg-[#C7D9FF]/35 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(58,91,145,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(58,91,145,0.06)_1px,transparent_1px)] [background-size:46px_46px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-white/30" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease }}
          className="mx-auto max-w-[760px] text-center"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px w-[50px] bg-[#23446E]/30 sm:block" />
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              Why Choose Us
            </span>
            <span className="hidden h-px w-[50px] bg-[#23446E]/30 sm:block" />
          </div>
          <h2 className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.045em] text-[#10233D] sm:pt-3 sm:text-[38px] lg:text-[44px]">
            What Makes Us <span className="text-[#2D8CFF]">Different</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-14 grid grid-cols-1 items-center gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-[1fr_420px_1fr] lg:gap-7 xl:grid-cols-[1fr_500px_1fr] xl:gap-9"
        >
          <div className="flex flex-col gap-5 sm:gap-6 lg:items-end lg:gap-7">
            {leftFeatures.map((feature) => (
              <FeatureItem key={feature.id} {...feature} side="left" />
            ))}
          </div>

          <CenterImage />

          <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7">
            {rightFeatures.map((feature) => (
              <FeatureItem key={feature.id} {...feature} side="right" />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
