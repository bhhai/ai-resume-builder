import React from "react";
import PersonalDetailsPreview from "../previews/PersonalDetailsPreview";
import SummaryPreview from "../previews/SummaryPreview";
import ExperiencePreview from "../previews/ExperiencePreview";
import EducationalPreview from "../previews/EducationalPreview";
import SkillsPreview from "../previews/SkillsPreview";
import ProjectPreview from "../previews/ProjectPreview";
import HobbyPreview from "../previews/HobbyPreview";
import { useFormData } from "@/lib/utils/formData";
import { themeColors } from "@/lib/utils";

const MinimalistLayout = () => {
  const formData = useFormData();

  return (
    <div
      className="shadow-lg bg-white w-[210mm] min-h-[297mm] print:shadow-none"
      style={{
        borderColor: formData?.themeColor || themeColors[0],
      }}
    >
      {/* Minimalist Header */}
      <div className="px-12 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-light mb-2 tracking-wide">
            {formData?.firstName} {formData?.lastName}
          </h1>
          <div
            className="w-16 h-0.5 mx-auto mb-4"
            style={{
              backgroundColor: formData?.themeColor || themeColors[0],
            }}
          ></div>
          <p className="text-lg text-gray-600 font-light">
            {formData?.jobTitle}
          </p>
        </div>

        {/* Contact - Minimalist Style */}
        <div className="text-center text-sm text-gray-600 space-y-1 mb-12">
          <p>{formData?.email}</p>
          <p>{formData?.phone}</p>
          <p>{formData?.address}</p>
        </div>
      </div>

      {/* Main Content - Clean and Spacious */}
      <div className="px-12 pb-8">
        {/* Summary */}
        <SummaryPreview />

        {/* Experience */}
        {formData?.experience?.length > 0 && <ExperiencePreview />}

        {/* Projects */}
        {formData?.projects?.length > 0 && <ProjectPreview />}

        {/* Education and Skills in Two Columns */}
        <div className="grid grid-cols-2 gap-12">
          {/* Education */}
          {formData?.education?.length > 0 && <EducationalPreview />}

          {/* Skills */}
          {formData?.skills?.length > 0 && <SkillsPreview />}
        </div>

        {/* Hobbies */}
        {formData?.hobbies?.length > 0 && <HobbyPreview />}
      </div>
    </div>
  );
};

export default MinimalistLayout;
