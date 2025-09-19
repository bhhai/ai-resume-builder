import React from "react";
import { useFormData } from "@/lib/utils/formData";
import { themeColors } from "@/lib/utils";
import { ExternalLink, Github } from "lucide-react";

const ProjectPreview = () => {
  const formData = useFormData();

  if (!formData?.projects || formData.projects.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h2
        className="text-xl font-bold mb-4 pb-2 border-b-2"
        style={{
          borderColor: formData?.themeColor || themeColors[0],
        }}
      >
        Projects
      </h2>
      <div className="space-y-6">
        {formData.projects.map((project: any, index: number) => (
          <div
            key={project._id || index}
            className="border-l-4 pl-4"
            style={{
              borderLeftColor: formData?.themeColor || themeColors[0],
            }}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-sm mb-1">{project.name}</h3>
                <p className="text-xs text-gray-600 mb-2">
                  {project.startDate} - {project.endDate || "Present"}
                </p>
              </div>
              <div className="flex gap-2">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-800"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <p className="text-xs text-gray-700 leading-relaxed mb-3">
              {project.description}
            </p>

            {project.technologies && project.technologies.length > 0 && (
              <div className="mb-3">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map(
                    (tech: string, techIndex: number) => (
                      <span
                        key={techIndex}
                        className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <div>
                <ul className="text-xs text-gray-700 space-y-1">
                  {project.highlights.map(
                    (highlight: string, highlightIndex: number) => (
                      <li key={highlightIndex} className="flex items-start">
                        <span
                          className="mr-2"
                          style={{
                            color: formData?.themeColor || themeColors[0],
                          }}
                        >
                          •
                        </span>
                        {highlight}
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectPreview;
