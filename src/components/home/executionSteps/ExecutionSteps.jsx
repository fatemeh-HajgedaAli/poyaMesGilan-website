"use client";

import { useRef, useState } from "react";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";
import { useExecutionStepsAnimation } from "./useExecutionStepsAnimation";
import MobileExecutionStepsSlider from "./components/MobileExecutionStepsSlider";
import ExecutionStepsHeading from "./components/ExecutionStepsHeading";
import ExecutionStepsList from "./components/ExecutionStepsList";
import ExecutionStepDescription from "./components/ExecutionStepDescription";

export default function ExecutionSteps() {
  const params = useParams();

  const locale = params?.locale === "en" ? "en" : "fa";
  const isRTL = locale === "fa";

  const t = getDictionary(locale);
  const steps = t?.executionSteps?.steps ?? [];

  const [activeStep, setActiveStep] = useState(null);

  const sectionRef = useRef(null);
  const stepsRef = useRef(null);

  useExecutionStepsAnimation(sectionRef, stepsRef, steps.length);

  if (!steps.length) return null;

  const selectedStep = steps.find((step) => step.id === activeStep);

  const handleStepClick = (stepId) => {
    setActiveStep((current) => (current === stepId ? null : stepId));
  };

  const handleCloseDescription = () => {
    setActiveStep(null);
  };

  return (
    <section
      ref={sectionRef}
      id="process"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      aria-label={t.executionSteps.title}
      className="
        relative flex min-h-[100svh] items-center
        bg-white px-4 py-10
        sm:px-8 sm:py-12
        md:px-10
        lg:px-12 lg:py-12
        scroll-mt-20
      "
    >
      <div className="relative mx-auto w-full max-w-6xl">
        <ExecutionStepsHeading
          title={t.executionSteps.title}
          description={t.executionSteps.description}
        />
        <MobileExecutionStepsSlider
          steps={steps}
          locale={locale}
          isRTL={isRTL}
        />

     
        <ExecutionStepsList
          steps={steps}
          locale={locale}
          isRTL={isRTL}
          activeStep={activeStep}
          stepsRef={stepsRef}
          onStepClick={handleStepClick}
        />

        <ExecutionStepDescription
          selectedStep={selectedStep}
          locale={locale}
          isRTL={isRTL}
          onClose={handleCloseDescription}
        />
      </div>
    </section>
  );
}
