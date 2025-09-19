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

const ClassicLayout = () => {
  const formData = useFormData();

  return (
    <div
      className="shadow-lg p-14 border-t-[20px] bg-white w-[210mm] min-h-[297mm] print:shadow-none"
      style={{
        borderColor: formData?.themeColor || themeColors[0],
      }}
    >
      <PersonalDetailsPreview />
      <SummaryPreview />
      {formData?.experience?.length > 0 && <ExperiencePreview />}
      {formData?.education?.length > 0 && <EducationalPreview />}
      {formData?.skills?.length > 0 && <SkillsPreview />}
      {formData?.projects?.length > 0 && <ProjectPreview />}
      {formData?.hobbies?.length > 0 && <HobbyPreview />}
    </div>
  );
};

export default ClassicLayout;
