"use client";

import React from "react";
import { ViewFormProvider } from "@/lib/context/ViewFormProvider";
import ClassicLayout from "./layouts/ClassicLayout";
import ModernLayout from "./layouts/ModernLayout";
import CreativeLayout from "./layouts/CreativeLayout";
import ProfessionalLayout from "./layouts/ProfessionalLayout";
import MinimalistLayout from "./layouts/MinimalistLayout";
import ExecutiveLayout from "./layouts/ExecutiveLayout";
import TechLayout from "./layouts/TechLayout";

interface ResumeViewLayoutProps {
  resumeData: any;
}

const ResumeViewLayout = ({ resumeData }: ResumeViewLayoutProps) => {
  if (!resumeData || Object.keys(resumeData).length === 0) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-[210mm] min-h-[297mm] rounded-sm shadow-lg bg-gray-100 animate-pulse flex items-center justify-center">
          <div className="text-gray-500">Loading resume...</div>
        </div>
      </div>
    );
  }

  const renderLayout = () => {
    const selectedLayout = resumeData?.selectedLayout || "classic";
    switch (selectedLayout) {
      case "modern":
        return <ModernLayout />;
      case "creative":
        return <CreativeLayout />;
      case "professional":
        return <ProfessionalLayout />;
      case "minimalist":
        return <MinimalistLayout />;
      case "executive":
        return <ExecutiveLayout />;
      case "tech":
        return <TechLayout />;
      default:
        return <ClassicLayout />;
    }
  };

  return (
    <ViewFormProvider formData={resumeData}>
      <div className="flex items-center justify-center">{renderLayout()}</div>
    </ViewFormProvider>
  );
};

export default ResumeViewLayout;
