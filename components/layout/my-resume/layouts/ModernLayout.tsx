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

const ModernLayout = () => {
  const formData = useFormData();

  return (
    <div
      className="shadow-lg bg-white w-[210mm] min-h-[297mm] print:shadow-none"
      style={{
        borderColor: formData?.themeColor || themeColors[0],
      }}
    >
      {/* Header Section with Sidebar */}
      <div className="flex">
        {/* Left Sidebar */}
        <div
          className="w-1/3 p-8 text-white"
          style={{
            backgroundColor: formData?.themeColor || themeColors[0],
          }}
        >
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold mb-2">
              {formData?.firstName} {formData?.lastName}
            </h1>
            <p className="text-sm opacity-90">{formData?.jobTitle}</p>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-sm mb-2">Contact</h3>
              <div className="text-xs space-y-1">
                <p>{formData?.email}</p>
                <p>{formData?.phone}</p>
                <p>{formData?.address}</p>
              </div>
            </div>

            {formData?.skills?.length > 0 && <SkillsPreview />}
          </div>
        </div>

        {/* Main Content */}
        <div className="w-2/3 p-8">
          <SummaryPreview />
          {formData?.experience?.length > 0 && <ExperiencePreview />}
          {formData?.projects?.length > 0 && <ProjectPreview />}
          {formData?.education?.length > 0 && <EducationalPreview />}
          {formData?.hobbies?.length > 0 && <HobbyPreview />}
        </div>
      </div>
    </div>
  );
};

export default ModernLayout;
