import React from "react";
import { useFormData } from "@/lib/utils/formData";
import { themeColors } from "@/lib/utils";
import {
  Heart,
  Music,
  Camera,
  Gamepad2,
  BookOpen,
  Plane,
  Utensils,
  Palette,
  Code,
} from "lucide-react";

const HobbyPreview = () => {
  const formData = useFormData();

  if (!formData?.hobbies || formData.hobbies.length === 0) {
    return null;
  }

  const categoryIcons = {
    Sports: Heart,
    Arts: Palette,
    Technology: Code,
    Music: Music,
    Travel: Plane,
    Reading: BookOpen,
    Gaming: Gamepad2,
    Cooking: Utensils,
    Photography: Camera,
    Other: Heart,
  };

  // Group hobbies by category
  const groupedHobbies = formData.hobbies.reduce((acc: any, hobby: any) => {
    const category = hobby.category || "Other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(hobby);
    return acc;
  }, {});

  return (
    <div className="mb-8">
      <h2
        className="text-xl font-bold mb-4 pb-2 border-b-2"
        style={{
          borderColor: formData?.themeColor || themeColors[0],
        }}
      >
        Hobbies & Interests
      </h2>

      <div className="space-y-4">
        {Object.entries(groupedHobbies).map(
          ([category, hobbies]: [string, any]) => {
            const IconComponent =
              categoryIcons[category as keyof typeof categoryIcons] || Heart;

            return (
              <div key={category}>
                <div className="flex items-center gap-2 mb-2">
                  <IconComponent
                    className="w-4 h-4"
                    style={{ color: formData?.themeColor || themeColors[0] }}
                  />
                  <h3 className="font-semibold text-sm text-gray-700 uppercase tracking-wide">
                    {category}
                  </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {hobbies.map((hobby: any, index: number) => (
                    <div
                      key={hobby._id || index}
                      className="bg-gray-50 p-3 rounded text-xs"
                    >
                      <div className="font-medium text-gray-800 mb-1">
                        {hobby.name}
                      </div>
                      {hobby.description && (
                        <div className="text-gray-600 text-xs leading-relaxed">
                          {hobby.description}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
};

export default HobbyPreview;
