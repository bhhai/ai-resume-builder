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

const CreativeLayout = () => {
  const formData = useFormData();

  return (
    <div
      className="shadow-lg bg-white w-[210mm] min-h-[297mm] print:shadow-none relative overflow-hidden"
      style={{
        borderColor: formData?.themeColor || themeColors[0],
      }}
    >
      {/* Decorative Header */}
      <div
        className="h-24 relative"
        style={{
          backgroundColor: formData?.themeColor || themeColors[0],
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white opacity-10"></div>
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-white transform skew-y-1"></div>
      </div>

      {/* Main Content */}
      <div className="px-8 pb-8 -mt-4">
        {/* Name and Title */}
        <div className="text-center mb-8">
          <h1
            className="text-3xl font-bold mb-2"
            style={{
              color: formData?.themeColor || themeColors[0],
            }}
          >
            {formData?.firstName} {formData?.lastName}
          </h1>
          <p className="text-lg italic text-gray-600 mb-4">
            {formData?.jobTitle}
          </p>

          {/* Contact Info with decorative elements */}
          <div className="flex justify-center space-x-6 text-sm">
            <span className="flex items-center">
              <span
                className="w-2 h-2 rounded-full mr-2"
                style={{
                  backgroundColor: formData?.themeColor || themeColors[0],
                }}
              ></span>
              {formData?.email}
            </span>
            <span className="flex items-center">
              <span
                className="w-2 h-2 rounded-full mr-2"
                style={{
                  backgroundColor: formData?.themeColor || themeColors[0],
                }}
              ></span>
              {formData?.phone}
            </span>
            <span className="flex items-center">
              <span
                className="w-2 h-2 rounded-full mr-2"
                style={{
                  backgroundColor: formData?.themeColor || themeColors[0],
                }}
              ></span>
              {formData?.address}
            </span>
          </div>
        </div>

        {/* Decorative separator */}
        <div className="flex items-center justify-center mb-8">
          <div
            className="h-1 w-16 rounded-full"
            style={{
              backgroundColor: formData?.themeColor || themeColors[0],
            }}
          ></div>
          <div
            className="mx-4 text-2xl"
            style={{ color: formData?.themeColor || themeColors[0] }}
          >
            ✦
          </div>
          <div
            className="h-1 w-16 rounded-full"
            style={{
              backgroundColor: formData?.themeColor || themeColors[0],
            }}
          ></div>
        </div>

        {/* Summary */}
        <SummaryPreview />

        {/* Two Column Layout for Experience and Education */}
        <div className="grid grid-cols-2 gap-8">
          {/* Experience */}
          {formData?.experience?.length > 0 && <ExperiencePreview />}

          {/* Education */}
          {formData?.education?.length > 0 && <EducationalPreview />}
        </div>

        {/* Projects */}
        {formData?.projects?.length > 0 && <ProjectPreview />}

        {/* Skills */}
        {formData?.skills?.length > 0 && <SkillsPreview />}

        {/* Hobbies */}
        {formData?.hobbies?.length > 0 && <HobbyPreview />}
      </div>
    </div>
  );
};

export default CreativeLayout;
