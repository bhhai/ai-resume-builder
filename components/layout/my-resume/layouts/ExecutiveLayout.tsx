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

const ExecutiveLayout = () => {
  const formData = useFormData();

  return (
    <div
      className="shadow-lg bg-white w-[210mm] min-h-[297mm] print:shadow-none"
      style={{
        borderColor: formData?.themeColor || themeColors[0],
      }}
    >
      {/* Executive Header with Sidebar */}
      <div className="flex">
        {/* Left Sidebar - Executive Info */}
        <div
          className="w-2/5 p-8 text-white"
          style={{
            backgroundColor: formData?.themeColor || themeColors[0],
          }}
        >
          {/* Name and Title */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-2 leading-tight">
              {formData?.firstName} {formData?.lastName}
            </h1>
            <p className="text-sm opacity-90 font-light">
              {formData?.jobTitle}
            </p>
          </div>

          {/* Contact Information */}
          <div className="mb-8">
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-wide">
              Contact Information
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <p className="font-medium">Email</p>
                <p className="opacity-90">{formData?.email}</p>
              </div>
              <div>
                <p className="font-medium">Phone</p>
                <p className="opacity-90">{formData?.phone}</p>
              </div>
              <div>
                <p className="font-medium">Location</p>
                <p className="opacity-90">{formData?.address}</p>
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          <SummaryPreview />

          {/* Core Competencies */}
          {formData?.skills?.length > 0 && <SkillsPreview />}

          {/* Hobbies */}
          {formData?.hobbies?.length > 0 && <HobbyPreview />}
        </div>

        {/* Main Content Area */}
        <div className="w-3/5 p-8">
          {/* Professional Experience */}
          {formData?.experience?.length > 0 && <ExperiencePreview />}

          {/* Projects */}
          {formData?.projects?.length > 0 && <ProjectPreview />}

          {/* Education */}
          {formData?.education?.length > 0 && <EducationalPreview />}

          {/* Additional Information */}
          <div>
            <h2
              className="text-xl font-bold mb-6 pb-2 border-b-2"
              style={{
                borderColor: formData?.themeColor || themeColors[0],
              }}
            >
              Additional Information
            </h2>
            <div className="text-xs text-gray-700 space-y-2">
              <p>• Strategic leadership and team management experience</p>
              <p>• Proven track record of driving business growth</p>
              <p>• Professional references available upon request</p>
              <p>• Open to relocation and travel as required</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveLayout;
