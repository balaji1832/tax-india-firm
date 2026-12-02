"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import taxIndiaFirmChennai from "../../public/images/tax-india-firm-chennai-1.png";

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

            <h2 className="mt-5 max-w-[650px] !text-[27px] !font-[700] !leading-[1.05] !tracking-[-0.048em] !text-[#112842] min-[380px]:!text-[30px] sm:!text-[40px] lg:!text-[42px] xl:!text-[46px]">
              <span className="block whitespace-nowrap">
                Helping businesses start,
              </span>
              <span className="block whitespace-nowrap !text-[#246EF1]">
                manage and grow.
              </span>
            </h2>

            <div className="mt-10 flex justify-center sm:mt-12 lg:mt-14">
              <Image
                src={taxIndiaFirmChennai}
                alt="Tax India Firm Chennai"
                className="h-auto max-w-full"
                sizes="200px"
                style={{ width: "200px", height: "auto" }}
              />
            </div>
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

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative mt-10 overflow-hidden rounded-[28px] bg-[#102F50] px-6 py-7 text-white shadow-[0_24px_60px_rgba(16,47,80,0.14)] sm:px-8 sm:py-8 lg:mt-12 lg:px-10"
        >
          <div className="pointer-events-none absolute -right-[110px] -top-[130px] h-[340px] w-[340px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-[50px] top-[20px] h-[180px] w-[180px] rounded-full border border-dashed border-white/10" />
          <div className="pointer-events-none absolute -left-[80px] bottom-[-100px] h-[260px] w-[260px] rounded-full bg-[#246EF1]/20 blur-[70px]" />

          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-white text-[#246EF1] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3L19 6V11C19 15.6 16.3 18.9 12 21C7.7 18.9 5 15.6 5 11V6L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M9 12L11.2 14.2L15.6 9.7"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.18em] !text-[#9CC7FF]">
                  Quality Framework
                </p>
                <p className="mt-2 !text-[25px] !font-[700] !tracking-[-0.035em] !text-white sm:!text-[30px]">
                  ISO 9001:2015 Certified
                </p>
                <p className="mt-3 max-w-[680px] text-[13px] leading-6 !text-white/60 sm:text-[14px] sm:leading-7">
                  Certified organisation with a structured approach to
                  professional support.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:max-w-[390px] lg:justify-end">
              {["Structured Process", "Professional Support", "Business Focused"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[9px] font-semibold !text-white/75 backdrop-blur-xl"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
