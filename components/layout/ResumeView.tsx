"use client";

import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { RWebShare } from "react-web-share";
import React from "react";
import ResumeViewLayout from "@/components/layout/my-resume/ResumeViewLayout";
import { usePathname } from "next/navigation";
import PageWrapper from "@/components/common/PageWrapper";
import { DownloadIcon, Share2Icon } from "lucide-react";

const FinalResumeView = ({
  params,
  isOwnerView,
  resumeData,
}: {
  params: { id: string };
  isOwnerView: boolean;
  resumeData: any;
}) => {
  const path = usePathname();

  const handleDownload = () => {
    window.print(); //print error yaha hai !
  };

  if (!resumeData || Object.keys(resumeData).length === 0) {
    return (
      <PageWrapper>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-700 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading resume...</p>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div id="no-print">
        <Header />
        <div className="my-10 mx-10 md:mx-20 lg:mx-36">
          {isOwnerView ? (
            <>
              <h2 className="text-center text-2xl font-bold">
                Congrats! Your AI-generated resume is ready!
              </h2>
              <p className="text-center text-gray-600">
                You can now download your resume or share its unique URL with
                your friends and others.
              </p>
              <p className="text-center text-sm text-gray-500 font-light">
                For better print quality, adjust your browser's print settings:
                save as PDF, disable headers and footers, set margins to none,
                and enable background graphics.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-center text-2xl font-bold">Resume Preview</h2>
              <p className="text-center text-gray-600">
                You are currently viewing a preview of someone else's resume.
              </p>
              <p className="text-center text-sm text-gray-500 font-light">
                For the ultimate experience, create your own AI-generated
                resume.
              </p>
            </>
          )}
          <div className="flex max-sm:flex-col justify-center gap-8 my-10">
            <Button
              className="flex px-12 py-6 gap-2 rounded-full bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-700/30 text-white"
              onClick={handleDownload}
            >
              <DownloadIcon className="size-6" /> Download
            </Button>

            <RWebShare
              data={{
                text: "Hello everyone, check out my resume by clicking the link!",
                url: `${process.env.BASE_URL}/${path}`,
                title: `${resumeData?.firstName} ${resumeData?.lastName}'s Resume`,
              }}
              onClick={() => console.log("Shared successfully!")}
            >
              <Button className="flex px-12 py-6 gap-2 rounded-full bg-slate-200 hover:bg-primary-700/20 focus:ring-4 focus:ring-primary-700/30 text-black">
                <Share2Icon className="size-6" /> Share URL
              </Button>
            </RWebShare>
          </div>
        </div>
      </div>
      <div className="px-10 pt-4 pb-16 max-sm:px-5 max-sm:pb-8 print:p-0">
        <div id="print-area">
          <ResumeViewLayout resumeData={resumeData} />
        </div>
      </div>
    </PageWrapper>
  );
};

export default FinalResumeView;
