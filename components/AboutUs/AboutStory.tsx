"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export default function AboutStory() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFD] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-[180px] top-[40px] h-[420px] w-[420px] rounded-full bg-[#246EF1]/[0.05] blur-[110px]" />
      <div className="pointer-events-none absolute -right-[180px] bottom-[-80px] h-[420px] w-[420px] rounded-full bg-[#9BC5FF]/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-16 xl:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-9 rounded-full bg-[#246EF1]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#246EF1] sm:text-[10px]">
                About Tax India Firm
              </span>
            </div>

            <h2 className="mt-5 max-w-[650px] !text-[38px] !font-[700] !leading-[1.05] !tracking-[-0.048em] !text-[#112842] sm:!text-[48px] lg:!text-[56px]">
              Helping businesses start,
              <span className="block !text-[#246EF1]">manage and grow.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="relative overflow-hidden rounded-[24px] border border-[#DCE7F3] bg-white p-6 shadow-[0_22px_60px_rgba(31,67,112,0.07)] sm:rounded-[28px] sm:p-8 lg:p-10"
          >
            <span className="absolute bottom-8 left-0 top-8 w-[3px] rounded-r-full bg-[#246EF1]" />

            <div className="space-y-5 text-[14px] leading-7 text-[#5F748B] sm:space-y-6 sm:text-[15px] sm:leading-8">
              <p>
                Over the years, we&apos;ve seen many entrepreneurs struggle to
                start their dream businesses. They seek expert advice but often
                find professionals difficult to reach and too expensive. That&apos;s
                why we started with one simple goal: “Your Start-Up Success.”
                This commitment sets us apart from others.
              </p>

              <p>
                Since 2013, Tax India Firm has been a trusted ISO 9001:2015
                certified organisation based in Chennai. We have become the
                preferred choice for numerous businesses seeking support with
                start-up incorporation, licensing, accounting, taxation, legal
                compliance, and other professional services. Our strong team of
                experts—including Chartered Accountants, Company Secretaries,
                corporate lawyers, and accounting professionals—is dedicated to
                helping entrepreneurs start, manage, and grow their businesses
                successfully.
              </p>

              <p>
                We offer a single place where you can access a wide range of
                business services to achieve your goals quickly and affordably.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
