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

const TechLayout = () => {
  const formData = useFormData();

  return (
    <div
      className="shadow-lg bg-white w-[210mm] min-h-[297mm] print:shadow-none"
      style={{
        borderColor: formData?.themeColor || themeColors[0],
      }}
    >
      {/* Tech Header with Code-like Design */}
      <div className="px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-mono font-bold mb-2">
              {formData?.firstName} {formData?.lastName}
            </h1>
            <p className="text-lg text-gray-600 font-mono">
              {formData?.jobTitle}
            </p>
          </div>
          <div className="text-right text-sm font-mono">
            <div className="mb-1">
              <span className="text-gray-500">//</span> {formData?.email}
            </div>
            <div className="mb-1">
              <span className="text-gray-500">//</span> {formData?.phone}
            </div>
            <div>
              <span className="text-gray-500">//</span> {formData?.address}
            </div>
          </div>
        </div>

        {/* Code-style separator */}
        <div className="flex items-center mb-6">
          <div
            className="h-0.5 flex-1"
            style={{
              backgroundColor: formData?.themeColor || themeColors[0],
            }}
          ></div>
          <div className="px-4 text-xs font-mono text-gray-500">
            {'<div class="resume">'}
          </div>
          <div
            className="h-0.5 flex-1"
            style={{
              backgroundColor: formData?.themeColor || themeColors[0],
            }}
          ></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 pb-8">
        {/* Summary */}
        <SummaryPreview />

        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Experience */}
            {formData?.experience?.length > 0 && <ExperiencePreview />}

            {/* Projects */}
            {formData?.projects?.length > 0 && <ProjectPreview />}

            {/* Education */}
            {formData?.education?.length > 0 && <EducationalPreview />}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Skills */}
            {formData?.skills?.length > 0 && <SkillsPreview />}

            {/* Hobbies */}
            {formData?.hobbies?.length > 0 && <HobbyPreview />}

            {/* Additional Info */}
            <div>
              <h2
                className="text-lg font-mono font-bold mb-4 flex items-center"
                style={{
                  color: formData?.themeColor || themeColors[0],
                }}
              >
                <span className="mr-2">{"<info>"}</span>
                Additional
              </h2>
              <div className="bg-gray-50 p-4 rounded">
                <div className="text-xs text-gray-700 space-y-2 font-mono">
                  <p>• Available for remote work</p>
                  <p>• Open source contributor</p>
                  <p>• Continuous learner</p>
                  <p>• References available</p>
                </div>
              </div>
              <div className="text-xs font-mono text-gray-500 mt-2">
                {"</info>"}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <div className="text-xs font-mono text-gray-500">{"</div>"}</div>
        </div>
      </div>
    </div>
  );
};

export default TechLayout;
