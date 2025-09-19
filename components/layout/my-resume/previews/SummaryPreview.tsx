import { useFormData } from "@/lib/utils/formData";
import React from "react";

const SummaryPreview = () => {
  const formData = useFormData();

  return <p className="text-xs text-justify">{formData?.summary}</p>;
};

export default SummaryPreview;
