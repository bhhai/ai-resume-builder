import { useFormContext } from "@/lib/context/FormProvider";
import { useViewFormContext } from "@/lib/context/ViewFormProvider";

export const useFormData = () => {
  const formContext = useFormContext();
  const viewContext = useViewFormContext();

  // Return view context data if available (for view page), otherwise form context data (for edit page)
  return viewContext.formData || formContext.formData || {};
};
