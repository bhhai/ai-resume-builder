"use client";

import React, { useState } from "react";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { Textarea } from "../../../ui/textarea";
import { Card } from "../../../ui/card";
import { Label } from "../../../ui/label";
import {
  Plus,
  Trash2,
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
import { useFormContext } from "@/lib/context/FormProvider";

const HobbyForm = () => {
  const { formData, setFormData, updateFormData } = useFormContext();
  const [hobbies, setHobbies] = useState(formData?.hobbies || []);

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

  const addHobby = () => {
    const newHobby = {
      _id: Date.now().toString(),
      name: "",
      description: "",
      category: "Other",
      icon: "",
    };
    const updatedHobbies = [...hobbies, newHobby];
    setHobbies(updatedHobbies);
    updateFormData({ hobbies: updatedHobbies });
  };

  const updateHobby = (index: number, field: string, value: any) => {
    const updatedHobbies = hobbies.map((hobby: any, i: number) =>
      i === index ? { ...hobby, [field]: value } : hobby
    );
    setHobbies(updatedHobbies);
    updateFormData({ hobbies: updatedHobbies });
  };

  const removeHobby = (index: number) => {
    const updatedHobbies = hobbies.filter((_: any, i: number) => i !== index);
    setHobbies(updatedHobbies);
    updateFormData({ hobbies: updatedHobbies });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Hobbies & Interests</h3>
        <Button onClick={addHobby} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Hobby
        </Button>
      </div>

      {hobbies.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-gray-500 mb-4">No hobbies added yet</p>
          <Button onClick={addHobby} variant="outline">
            Add Your First Hobby
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {hobbies.map((hobby: any, index: number) => {
            const IconComponent =
              categoryIcons[hobby.category as keyof typeof categoryIcons] ||
              Heart;

            return (
              <Card key={hobby._id} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <IconComponent className="w-5 h-5 text-blue-600" />
                    <h4 className="font-medium">Hobby {index + 1}</h4>
                  </div>
                  <Button
                    onClick={() => removeHobby(index)}
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor={`hobby-name-${index}`}>Hobby Name *</Label>
                    <Input
                      id={`hobby-name-${index}`}
                      value={hobby.name}
                      onChange={(e) =>
                        updateHobby(index, "name", e.target.value)
                      }
                      placeholder="e.g., Photography, Basketball, Cooking"
                    />
                  </div>

                  <div>
                    <Label htmlFor={`hobby-category-${index}`}>
                      Category *
                    </Label>
                    <select
                      id={`hobby-category-${index}`}
                      value={hobby.category}
                      onChange={(e) =>
                        updateHobby(index, "category", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Sports">Sports</option>
                      <option value="Arts">Arts</option>
                      <option value="Technology">Technology</option>
                      <option value="Music">Music</option>
                      <option value="Travel">Travel</option>
                      <option value="Reading">Reading</option>
                      <option value="Gaming">Gaming</option>
                      <option value="Cooking">Cooking</option>
                      <option value="Photography">Photography</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <Label htmlFor={`hobby-description-${index}`}>
                    Description (Optional)
                  </Label>
                  <Textarea
                    id={`hobby-description-${index}`}
                    value={hobby.description}
                    onChange={(e) =>
                      updateHobby(index, "description", e.target.value)
                    }
                    placeholder="Describe your hobby, achievements, or why you enjoy it..."
                    rows={2}
                  />
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HobbyForm;
