"use client";

import { ReactNode, createContext, useContext } from "react";

interface ViewFormContextType {
  formData: any;
}

const ViewFormContext = createContext<ViewFormContextType>(
  {} as ViewFormContextType
);

export const ViewFormProvider = ({
  formData,
  children,
}: {
  formData: any;
  children: ReactNode;
}) => {
  return (
    <ViewFormContext.Provider value={{ formData }}>
      {children}
    </ViewFormContext.Provider>
  );
};

export const useViewFormContext = () => useContext(ViewFormContext);
