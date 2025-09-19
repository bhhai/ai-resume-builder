"use client";

import React from "react";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { useFormContext } from "@/lib/context/FormProvider";
import { Check } from "lucide-react";
import {
  updateResume,
  addExperienceToResume,
  addEducationToResume,
  addSkillToResume,
  addProjectToResume,
  addHobbyToResume,
} from "@/lib/actions/resume.actions";
import { useToast } from "@/components/ui/use-toast";

const layouts = [
  {
    id: "classic",
    name: "Classic",
    description: "Traditional layout with clean lines",
    preview: (
      <div className="w-full h-32 bg-white border border-gray-200 p-2 text-xs">
        <div className="text-center mb-2">
          <div className="font-bold text-sm">John Doe</div>
          <div className="text-xs text-gray-600">Software Engineer</div>
          <div className="text-xs text-gray-500">
            john.doe@email.com | (555) 123-4567
          </div>
        </div>
        <div className="border-t border-gray-300 my-2"></div>
        <div className="space-y-1">
          <div className="font-semibold text-xs">Professional Summary</div>
          <div className="text-xs text-gray-600">
            Experienced software engineer...
          </div>
          <div className="font-semibold text-xs mt-2">Experience</div>
          <div className="text-xs">Tech Corp - Senior Software Engineer</div>
        </div>
      </div>
    ),
  },
  {
    id: "modern",
    name: "Modern",
    description: "Contemporary design with bold sections",
    preview: (
      <div className="w-full h-32 bg-white border border-gray-200 p-2 text-xs">
        <div className="flex h-full">
          <div className="w-1/3 bg-blue-500 text-white p-2">
            <div className="font-bold text-xs mb-1">John Doe</div>
            <div className="text-xs mb-2">Software Engineer</div>
            <div className="text-xs space-y-1">
              <div>john.doe@email.com</div>
              <div>(555) 123-4567</div>
              <div>New York, NY</div>
            </div>
          </div>
          <div className="w-2/3 p-2">
            <div className="font-semibold text-xs border-b-2 border-blue-500 pb-1 mb-2">
              Professional Summary
            </div>
            <div className="text-xs mb-2">Experienced software engineer...</div>
            <div className="font-semibold text-xs border-b-2 border-blue-500 pb-1 mb-1">
              Experience
            </div>
            <div className="text-xs">Tech Corp - Senior Software Engineer</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "creative",
    name: "Creative",
    description: "Unique design for creative professionals",
    preview: (
      <div className="w-full h-32 bg-white border border-gray-200 p-2 text-xs">
        <div className="h-6 bg-blue-500 relative mb-2">
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-white transform skew-y-1"></div>
        </div>
        <div className="text-center mb-2">
          <div className="font-bold text-sm text-blue-500">John Doe</div>
          <div className="text-xs text-gray-600 italic">Software Engineer</div>
          <div className="flex justify-center space-x-2 mt-1">
            <span className="text-xs">john.doe@email.com</span>
            <span className="text-xs">(555) 123-4567</span>
          </div>
        </div>
        <div className="flex items-center justify-center mb-2">
          <div className="h-0.5 w-4 bg-blue-500 rounded-full"></div>
          <div className="mx-2 text-blue-500">✦</div>
          <div className="h-0.5 w-4 bg-blue-500 rounded-full"></div>
        </div>
        <div className="text-center">
          <div className="font-semibold text-xs bg-gray-100 rounded px-2 py-1 inline-block">
            Experience
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "professional",
    name: "Professional",
    description: "Clean and modern design for business professionals",
    preview: (
      <div className="w-full h-32 bg-white border border-gray-200 p-2 text-xs">
        <div className="bg-blue-600 text-white p-2 mb-2">
          <div className="text-center">
            <div className="font-bold text-xs">John Doe</div>
            <div className="text-xs opacity-90">Software Engineer</div>
            <div className="text-xs mt-1">
              john.doe@email.com • (555) 123-4567
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="font-semibold text-xs border-b-2 border-blue-600 pb-1 mb-1">
              Professional Experience
            </div>
            <div className="text-xs">Tech Corp - Senior Software Engineer</div>
            <div className="text-xs text-gray-600">2020-Present</div>
          </div>
          <div>
            <div className="font-semibold text-xs border-b-2 border-blue-600 pb-1 mb-1">
              Core Competencies
            </div>
            <div className="text-xs">JavaScript, React, Node.js</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Clean and simple design focusing on content",
    preview: (
      <div className="w-full h-32 bg-white border border-gray-200 p-2 text-xs">
        <div className="text-center mb-3">
          <div className="font-light text-sm">John Doe</div>
          <div className="w-6 h-0.5 bg-gray-400 mx-auto my-1"></div>
          <div className="text-xs text-gray-600 font-light">
            Software Engineer
          </div>
          <div className="text-xs text-gray-500 mt-1">john.doe@email.com</div>
        </div>
        <div className="space-y-1">
          <div className="font-medium text-xs uppercase tracking-wide text-gray-700">
            Experience
          </div>
          <div className="text-xs text-gray-600 font-light">
            Tech Corp - Senior Software Engineer
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "executive",
    name: "Executive",
    description: "Sophisticated layout for senior management positions",
    preview: (
      <div className="w-full h-32 bg-white border border-gray-200 p-2 text-xs">
        <div className="flex h-full">
          <div className="w-2/5 bg-gray-800 text-white p-2">
            <div className="font-bold text-xs mb-1">John Doe</div>
            <div className="text-xs opacity-90 mb-2">Software Engineer</div>
            <div className="text-xs space-y-1">
              <div>john.doe@email.com</div>
              <div>(555) 123-4567</div>
            </div>
          </div>
          <div className="w-3/5 p-2">
            <div className="font-semibold text-xs border-b-2 border-gray-800 pb-1 mb-2">
              Professional Experience
            </div>
            <div className="text-xs">Tech Corp - Senior Software Engineer</div>
            <div className="text-xs text-gray-600">2020-Present</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "tech",
    name: "Tech",
    description: "Modern layout for technology professionals",
    preview: (
      <div className="w-full h-32 bg-white border border-gray-200 p-2 text-xs">
        <div className="flex justify-between items-start mb-2">
          <div>
            <div className="font-mono font-bold text-sm">John Doe</div>
            <div className="font-mono text-xs text-gray-600">
              Software Engineer
            </div>
          </div>
          <div className="text-right font-mono text-xs text-gray-500">
            <div>// john.doe@email.com</div>
            <div>// (555) 123-4567</div>
          </div>
        </div>
        <div className="flex items-center mb-2">
          <div className="h-0.5 flex-1 bg-blue-500"></div>
          <div className="px-2 text-xs font-mono text-gray-500">
            &lt;resume&gt;
          </div>
          <div className="h-0.5 flex-1 bg-blue-500"></div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="font-mono text-xs text-blue-600">
              &lt;experience&gt;
            </div>
            <div className="text-xs">Tech Corp - Senior Software Engineer</div>
          </div>
          <div>
            <div className="font-mono text-xs text-blue-600">
              &lt;skills&gt;
            </div>
            <div className="text-xs">JavaScript, React, Node.js</div>
          </div>
        </div>
      </div>
    ),
  },
];

const LayoutSelector = ({ params }: { params: { id: string } }) => {
  const { formData, setFormData, updateFormData } = useFormContext();
  const { toast } = useToast();

  const handleLayoutSelect = async (layoutId: string) => {
    // Add sample data for preview if no real data exists
    const sampleData = {
      ...formData,
      selectedLayout: layoutId,
      firstName: formData?.firstName || "John",
      lastName: formData?.lastName || "Doe",
      jobTitle: formData?.jobTitle || "Software Engineer",
      email: formData?.email || "john.doe@email.com",
      phone: formData?.phone || "(555) 123-4567",
      address: formData?.address || "New York, NY",
      summary:
        formData?.summary ||
        "Experienced software engineer with 5+ years of experience in full-stack development. Passionate about creating innovative solutions and leading technical teams.",
      experience: formData?.experience || [
        {
          position: "Senior Software Engineer",
          company: "Tech Corp",
          startDate: "2020",
          endDate: "Present",
          description:
            "Led development of scalable web applications using React and Node.js. Managed a team of 5 developers and improved system performance by 40%.",
        },
        {
          position: "Software Developer",
          company: "StartupXYZ",
          startDate: "2018",
          endDate: "2020",
          description:
            "Developed and maintained web applications using modern JavaScript frameworks. Collaborated with cross-functional teams to deliver high-quality software solutions.",
        },
      ],
      education: formData?.education || [
        {
          degree: "Bachelor of Science in Computer Science",
          institution: "University of Technology",
          startDate: "2014",
          endDate: "2018",
          gpa: "3.8",
        },
      ],
      skills: formData?.skills || [
        { name: "JavaScript" },
        { name: "React" },
        { name: "Node.js" },
        { name: "Python" },
        { name: "SQL" },
        { name: "AWS" },
      ],
      projects: formData?.projects || [
        {
          _id: "1",
          name: "E-commerce Platform",
          description:
            "Full-stack e-commerce website with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
          technologies: ["React", "Node.js", "MongoDB", "Stripe"],
          startDate: "2023",
          endDate: "Present",
          url: "https://example-store.com",
          githubUrl: "https://github.com/user/ecommerce",
          highlights: [
            "Increased conversion rate by 25%",
            "Handled 1000+ concurrent users",
            "Implemented secure payment processing",
          ],
        },
      ],
      hobbies: formData?.hobbies || [
        {
          _id: "1",
          name: "Photography",
          category: "Arts",
          description: "Landscape and portrait photography enthusiast",
        },
        {
          _id: "2",
          name: "Basketball",
          category: "Sports",
          description: "Played in local league for 3 years",
        },
        {
          _id: "3",
          name: "Cooking",
          category: "Cooking",
          description: "Love experimenting with new recipes",
        },
      ],
    };

    // Update form data in context
    updateFormData(sampleData);

    // Save sample data to database
    try {
      // Update basic resume info
      await updateResume({
        resumeId: params.id,
        updates: {
          firstName: sampleData.firstName,
          lastName: sampleData.lastName,
          jobTitle: sampleData.jobTitle,
          address: sampleData.address,
          phone: sampleData.phone,
          email: sampleData.email,
          summary: sampleData.summary,
          selectedLayout: sampleData.selectedLayout,
        },
      });

      // Save experience data
      if (sampleData.experience && sampleData.experience.length > 0) {
        await addExperienceToResume(params.id, sampleData.experience);
      }

      // Save education data
      if (sampleData.education && sampleData.education.length > 0) {
        await addEducationToResume(params.id, sampleData.education);
      }

      // Save skills data
      if (sampleData.skills && sampleData.skills.length > 0) {
        await addSkillToResume(params.id, sampleData.skills);
      }

      // Save projects data
      if (sampleData.projects && sampleData.projects.length > 0) {
        await addProjectToResume(params.id, sampleData.projects);
      }

      // Save hobbies data
      if (sampleData.hobbies && sampleData.hobbies.length > 0) {
        await addHobbyToResume(params.id, sampleData.hobbies);
      }

      toast({
        title: "Layout selected!",
        description: "Sample data has been loaded and saved to your resume.",
        className: "bg-white",
      });
    } catch (error) {
      console.error("Error saving sample data:", error);
      toast({
        title: "Error",
        description: "Failed to save sample data. Please try again.",
        variant: "destructive",
        className: "bg-white",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Choose Layout</h3>
        <p className="text-sm text-gray-600 mb-2">
          Select a layout that best represents your professional style
        </p>
        <p className="text-xs text-blue-600 bg-blue-50 px-3 py-2 rounded-md">
          💡 Sample data will be shown for preview. You can replace it with your
          own information in the next steps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {layouts.map((layout) => (
          <Card
            key={layout.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              formData?.selectedLayout === layout.id
                ? "ring-2 ring-blue-500 border-blue-500"
                : "hover:border-gray-300"
            }`}
            onClick={() => handleLayoutSelect(layout.id)}
          >
            <div className="p-4">
              <div className="mb-3">{layout.preview}</div>
              <div className="text-center">
                <h4 className="font-semibold text-sm mb-1">{layout.name}</h4>
                <p className="text-xs text-gray-600 mb-2">
                  {layout.description}
                </p>
                {formData?.selectedLayout === layout.id && (
                  <div className="flex items-center justify-center text-blue-500">
                    <Check className="w-4 h-4" />
                    <span className="ml-1 text-xs font-medium">Selected</span>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LayoutSelector;
