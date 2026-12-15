import { createContext } from "react";

export type EnquiryForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  programme: string;
  message: string;
};

export type EnquiryFormKeys = keyof EnquiryForm;

type EnquiryContextType = {
  formData: EnquiryForm;
  updateEnquiryFormFiled: (key: EnquiryFormKeys, value: string) => void;
  setEnquiryProgramme: (programme: string, message: string) => void;
  resetForm: () => void;
};

export const EnquiryContext = createContext<EnquiryContextType | undefined>(
  undefined,
);
