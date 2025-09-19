"use client";

import React, { useState } from "react";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { Textarea } from "../../../ui/textarea";
import { Card } from "../../../ui/card";
import { Label } from "../../../ui/label";
import { Plus, Trash2, ExternalLink, Github } from "lucide-react";
import { useFormContext } from "@/lib/context/FormProvider";

const ProjectForm = () => {
  const { formData, setFormData, updateFormData } = useFormContext();
  const [projects, setProjects] = useState(formData?.projects || []);

  const addProject = () => {
    const newProject = {
      _id: Date.now().toString(),
      name: "",
      description: "",
      technologies: [],
      startDate: "",
      endDate: "",
      url: "",
      githubUrl: "",
      highlights: [],
    };
    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    updateFormData({ projects: updatedProjects });
  };

  const updateProject = (index: number, field: string, value: any) => {
    const updatedProjects = projects.map((project: any, i: number) =>
      i === index ? { ...project, [field]: value } : project
    );
    setProjects(updatedProjects);
    updateFormData({ projects: updatedProjects });
  };

  const removeProject = (index: number) => {
    const updatedProjects = projects.filter((_: any, i: number) => i !== index);
    setProjects(updatedProjects);
    updateFormData({ projects: updatedProjects });
  };

  const addTechnology = (projectIndex: number) => {
    const project = projects[projectIndex];
    const newTech = prompt("Enter technology:");
    if (newTech) {
      updateProject(projectIndex, "technologies", [
        ...project.technologies,
        newTech,
      ]);
    }
  };

  const removeTechnology = (projectIndex: number, techIndex: number) => {
    const project = projects[projectIndex];
    const updatedTech = project.technologies.filter(
      (_: any, i: number) => i !== techIndex
    );
    updateProject(projectIndex, "technologies", updatedTech);
  };

  const addHighlight = (projectIndex: number) => {
    const project = projects[projectIndex];
    const newHighlight = prompt("Enter highlight:");
    if (newHighlight) {
      updateProject(projectIndex, "highlights", [
        ...project.highlights,
        newHighlight,
      ]);
    }
  };

  const removeHighlight = (projectIndex: number, highlightIndex: number) => {
    const project = projects[projectIndex];
    const updatedHighlights = project.highlights.filter(
      (_: any, i: number) => i !== highlightIndex
    );
    updateProject(projectIndex, "highlights", updatedHighlights);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Projects</h3>
        <Button onClick={addProject} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-gray-500 mb-4">No projects added yet</p>
          <Button onClick={addProject} variant="outline">
            Add Your First Project
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {projects.map((project: any, index: number) => (
            <Card key={project._id} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium">Project {index + 1}</h4>
                <Button
                  onClick={() => removeProject(index)}
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor={`project-name-${index}`}>
                    Project Name *
                  </Label>
                  <Input
                    id={`project-name-${index}`}
                    value={project.name}
                    onChange={(e) =>
                      updateProject(index, "name", e.target.value)
                    }
                    placeholder="e.g., E-commerce Website"
                  />
                </div>

                <div>
                  <Label htmlFor={`project-start-${index}`}>Start Date *</Label>
                  <Input
                    id={`project-start-${index}`}
                    value={project.startDate}
                    onChange={(e) =>
                      updateProject(index, "startDate", e.target.value)
                    }
                    placeholder="e.g., Jan 2023"
                  />
                </div>

                <div>
                  <Label htmlFor={`project-end-${index}`}>End Date</Label>
                  <Input
                    id={`project-end-${index}`}
                    value={project.endDate}
                    onChange={(e) =>
                      updateProject(index, "endDate", e.target.value)
                    }
                    placeholder="e.g., Mar 2023 or Present"
                  />
                </div>

                <div>
                  <Label htmlFor={`project-url-${index}`}>Project URL</Label>
                  <Input
                    id={`project-url-${index}`}
                    value={project.url}
                    onChange={(e) =>
                      updateProject(index, "url", e.target.value)
                    }
                    placeholder="https://yourproject.com"
                  />
                </div>

                <div>
                  <Label htmlFor={`project-github-${index}`}>GitHub URL</Label>
                  <Input
                    id={`project-github-${index}`}
                    value={project.githubUrl}
                    onChange={(e) =>
                      updateProject(index, "githubUrl", e.target.value)
                    }
                    placeholder="https://github.com/username/project"
                  />
                </div>
              </div>

              <div className="mt-4">
                <Label htmlFor={`project-description-${index}`}>
                  Description *
                </Label>
                <Textarea
                  id={`project-description-${index}`}
                  value={project.description}
                  onChange={(e) =>
                    updateProject(index, "description", e.target.value)
                  }
                  placeholder="Describe your project, its purpose, and key features..."
                  rows={3}
                />
              </div>

              <div className="mt-4">
                <Label>Technologies Used</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.technologies.map(
                    (tech: string, techIndex: number) => (
                      <span
                        key={techIndex}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                      >
                        {tech}
                        <button
                          onClick={() => removeTechnology(index, techIndex)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    )
                  )}
                  <button
                    onClick={() => addTechnology(index)}
                    className="text-blue-600 hover:text-blue-800 text-sm border border-blue-300 rounded-full px-3 py-1"
                  >
                    + Add Technology
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <Label>Key Highlights</Label>
                <div className="space-y-2 mt-2">
                  {project.highlights.map(
                    (highlight: string, highlightIndex: number) => (
                      <div
                        key={highlightIndex}
                        className="flex items-center gap-2 bg-gray-50 p-2 rounded"
                      >
                        <span className="flex-1 text-sm">{highlight}</span>
                        <button
                          onClick={() => removeHighlight(index, highlightIndex)}
                          className="text-red-600 hover:text-red-800"
                        >
                          ×
                        </button>
                      </div>
                    )
                  )}
                  <button
                    onClick={() => addHighlight(index)}
                    className="text-gray-600 hover:text-gray-800 text-sm border border-gray-300 rounded px-3 py-1"
                  >
                    + Add Highlight
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectForm;
