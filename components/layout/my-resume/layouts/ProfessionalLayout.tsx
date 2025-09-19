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

const ProfessionalLayout = () => {
  const formData = useFormData();

  return (
    <div
      className="shadow-lg bg-white w-[210mm] min-h-[297mm] print:shadow-none"
      style={{
        borderColor: formData?.themeColor || themeColors[0],
      }}
    >
      {/* Header Section */}
      <div
        className="px-8 py-6 text-white"
        style={{
          backgroundColor: formData?.themeColor || themeColors[0],
        }}
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">
            {formData?.firstName} {formData?.lastName}
          </h1>
          <p className="text-lg opacity-90 mb-4">{formData?.jobTitle}</p>

          {/* Contact Information */}
          <div className="flex justify-center space-x-6 text-sm">
            <span>{formData?.email}</span>
            <span>•</span>
            <span>{formData?.phone}</span>
            <span>•</span>
            <span>{formData?.address}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-6">
        {/* Professional Summary */}
        <SummaryPreview />

        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Experience */}
            {formData?.experience?.length > 0 && <ExperiencePreview />}

            {/* Skills */}
            {formData?.skills?.length > 0 && <SkillsPreview />}

            {/* Projects */}
            {formData?.projects?.length > 0 && <ProjectPreview />}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Education */}
            {formData?.education?.length > 0 && <EducationalPreview />}

            {/* Hobbies */}
            {formData?.hobbies?.length > 0 && <HobbyPreview />}

            {/* Additional Information */}
            <div>
              <h2
                className="text-lg font-bold mb-4 pb-2 border-b-2"
                style={{
                  borderColor: formData?.themeColor || themeColors[0],
                }}
              >
                Additional Information
              </h2>
              <div className="text-xs text-gray-700 space-y-2">
                <p>• Available for immediate start</p>
                <p>• Willing to relocate</p>
                <p>• Professional references available upon request</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalLayout;
