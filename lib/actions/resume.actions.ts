"use server";

import { useUser } from "@clerk/nextjs";
import Education from "../models/education.model";
import Experience from "../models/experience.model";
import Resume from "../models/resume.model";
import Skill from "../models/skill.model";
import Project from "../models/project.model";
import Hobby from "../models/hobby.model";
import { connectToDB } from "../mongoose";
import { revalidatePath } from "next/cache";

export async function createResume({
  resumeId,
  userId,
  title,
}: {
  resumeId: string;
  userId: string;
  title: string;
}) {
  try {
    await connectToDB();

    const newResume = await Resume.create({
      resumeId,
      userId,
      title,
      projects: [],
      hobbies: [],
    });

    return { success: true, data: JSON.stringify(newResume) };
  } catch (error: any) {
    console.error(`Failed to create resume: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function fetchResume(resumeId: string) {
  try {
    await connectToDB();

    // First, ensure the resume has projects and hobbies fields
    await Resume.updateOne(
      { resumeId: resumeId },
      {
        $set: {
          projects: [],
          hobbies: [],
        },
      },
      { upsert: false }
    );

    const resume = await Resume.findOne({ resumeId: resumeId })
      .populate({
        path: "experience",
        model: Experience,
      })
      .populate({
        path: "education",
        model: Education,
      })
      .populate({
        path: "skills",
        model: Skill,
      });

    if (!resume) {
      throw new Error("Resume not found");
    }

    // Safely populate projects and hobbies
    // Ensure projects and hobbies fields exist
    if (!resume.projects) {
      resume.projects = [];
    }
    if (!resume.hobbies) {
      resume.hobbies = [];
    }

    try {
      await resume.populate({
        path: "projects",
        model: Project,
      });
    } catch (error) {
      console.log("Projects populate failed, keeping empty array:", error);
    }

    try {
      await resume.populate({
        path: "hobbies",
        model: Hobby,
      });
    } catch (error) {
      console.log("Hobbies populate failed, keeping empty array:", error);
    }

    return JSON.stringify(resume);
  } catch (error: any) {
    // If populate fails, try to migrate schema and retry
    try {
      await migrateResumeSchema();

      const resume = await Resume.findOne({ resumeId: resumeId })
        .populate({
          path: "experience",
          model: Experience,
        })
        .populate({
          path: "education",
          model: Education,
        })
        .populate({
          path: "skills",
          model: Skill,
        })
        .populate({
          path: "projects",
          model: Project,
        })
        .populate({
          path: "hobbies",
          model: Hobby,
        });

      if (!resume) {
        throw new Error("Resume not found after migration");
      }

      return JSON.stringify(resume);
    } catch (retryError: any) {
      console.error("fetchResume - retry error:", retryError);
      throw new Error(`Failed to fetch resume: ${retryError.message}`);
    }
  }
}

export async function fetchUserResumes(userId: string) {
  if (userId === "") {
    return [];
  }

  try {
    await connectToDB();

    const resumes = await Resume.find({ userId: userId });

    return JSON.stringify(resumes);
  } catch (error: any) {
    throw new Error(`Failed to fetch user resumes: ${error.message}`);
  }
}

export async function checkResumeOwnership(userId: string, resumeId: string) {
  if (userId === "") {
    return false;
  }

  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId: resumeId, userId: userId });

    return resume ? true : false;
  } catch (error: any) {
    throw new Error(`Failed to check resume ownership: ${error.message}`);
  }
}

export async function updateResume({
  resumeId,
  updates,
}: {
  resumeId: string;
  updates: Partial<{
    firstName: string;
    lastName: string;
    jobTitle: string;
    address: string;
    phone: string;
    email: string;
    summary: string;
    themeColor: string;
    selectedLayout: string;
  }>;
}) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      return { success: false, error: "Resume not found !" };
    }

    Object.keys(updates).forEach((key) => {
      const updateValue = updates[key as keyof typeof updates];

      if (updateValue !== undefined) {
        resume[key as keyof typeof updates] = updateValue;
      }
    });

    resume.updatedAt = new Date();

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error(`Failed to update resume: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function addExperienceToResume(
  resumeId: string,
  experienceDataArray: any
) {
  try {
    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const savedExperiences = await Promise.all(
      experienceDataArray.map(async (experienceData: any) => {
        if (experienceData._id) {
          const existingExperience = await Experience.findById(
            experienceData._id
          );
          if (existingExperience) {
            return await Experience.findByIdAndUpdate(
              experienceData._id,
              experienceData,
              { new: true }
            );
          }
        }
        const newExperience = new Experience(experienceData);
        return await newExperience.save();
      })
    );

    const experienceIds = savedExperiences.map((experience) => experience._id);
    resume.experience = experienceIds;

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error("Error adding or updating experience to resume: ", error);
    return { success: false, error: error?.message };
  }
}

export async function addEducationToResume(
  resumeId: string,
  educationDataArray: any
) {
  try {
    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const savedEducation = await Promise.all(
      educationDataArray.map(async (educationData: any) => {
        if (educationData._id) {
          const existingEducation = await Education.findById(educationData._id);
          if (existingEducation) {
            return await Education.findByIdAndUpdate(
              educationData._id,
              educationData,
              { new: true }
            );
          }
        }
        const newEducation = new Education(educationData);
        return await newEducation.save();
      })
    );

    const educationIds = savedEducation.map((education) => education._id);
    resume.education = educationIds;

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error("Error adding or updating education to resume: ", error);
    return { success: false, error: error?.message };
  }
}

export async function addSkillToResume(resumeId: string, skillDataArray: any) {
  try {
    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const savedSkills = await Promise.all(
      skillDataArray.map(async (skillData: any) => {
        if (skillData._id) {
          const existingSkill = await Skill.findById(skillData._id);
          if (existingSkill) {
            return await Skill.findByIdAndUpdate(skillData._id, skillData, {
              new: true,
            });
          }
        }
        const newSkill = new Skill(skillData);
        return await newSkill.save();
      })
    );

    const skillIds = savedSkills.map((skill) => skill._id);
    resume.skills = skillIds;

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error("Error adding or updating skill to resume: ", error);
    return { success: false, error: error?.message };
  }
}

export async function addProjectToResume(resumeId: string, projects: any[]) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId });
    if (!resume) {
      return { success: false, error: "Resume not found" };
    }

    // Clear existing projects if they exist
    if (resume.projects && resume.projects.length > 0) {
      await Project.deleteMany({ _id: { $in: resume.projects } });
    }

    // Create new projects
    const projectIds = [];
    for (const project of projects) {
      const newProject = new Project(project);
      await newProject.save();
      projectIds.push(newProject._id);
    }

    // Update resume with new project IDs
    resume.projects = projectIds;
    await resume.save();

    revalidatePath("/my-resume");
    return { success: true };
  } catch (error: any) {
    console.error(`Failed to add projects to resume: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function addHobbyToResume(resumeId: string, hobbies: any[]) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId });
    if (!resume) {
      return { success: false, error: "Resume not found" };
    }

    // Clear existing hobbies if they exist
    if (resume.hobbies && resume.hobbies.length > 0) {
      await Hobby.deleteMany({ _id: { $in: resume.hobbies } });
    }

    // Create new hobbies
    const hobbyIds = [];
    for (const hobby of hobbies) {
      const newHobby = new Hobby(hobby);
      await newHobby.save();
      hobbyIds.push(newHobby._id);
    }

    // Update resume with new hobby IDs
    resume.hobbies = hobbyIds;
    await resume.save();

    revalidatePath("/my-resume");
    return { success: true };
  } catch (error: any) {
    console.error(`Failed to add hobbies to resume: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function migrateResumeSchema() {
  try {
    await connectToDB();

    // Update all existing resumes to have projects and hobbies fields
    const result = await Resume.updateMany(
      {},
      {
        $set: {
          projects: [],
          hobbies: [],
        },
      }
    );

    console.log(
      `Migrated ${result.modifiedCount} resumes to include projects and hobbies fields`
    );
    return { success: true, modifiedCount: result.modifiedCount };
  } catch (error: any) {
    console.error(`Failed to migrate resume schema: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function deleteResume(resumeId: string, path: string) {
  try {
    await connectToDB();

    await Resume.findOneAndDelete({ resumeId: resumeId });

    revalidatePath(path);

    return { success: true };
  } catch (error: any) {
    console.error(`Failed to delete resume: ${error.message}`);
    return { success: false, error: error.message };
  }
}
