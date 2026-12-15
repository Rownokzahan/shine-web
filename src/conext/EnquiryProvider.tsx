import { useState } from "react";
import {
  EnquiryContext,
  type EnquiryForm,
  type EnquiryFormKeys,
} from "./EnquiryContext";

const initialFormData: EnquiryForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  programme: "",
  message: "",
};

interface EnquiryProviderProps {
  children: React.ReactNode;
}

const EnquiryProvider = ({ children }: EnquiryProviderProps) => {
  const [formData, setFormData] = useState<EnquiryForm>(initialFormData);

  const updateEnquiryFormFiled = (key: EnquiryFormKeys, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const setEnquiryProgramme = (programme: string, admissionOption: string) => {
    setFormData((prev) => ({
      ...prev,
      programme,
      message: `I would like to enquire about the ${admissionOption} intake and available tuition discounts.`,
    }));

    document.getElementById("enquire")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const resetForm = () => {
    setFormData(initialFormData);
  };

  return (
    <EnquiryContext.Provider
      value={{
        formData,
        updateEnquiryFormFiled,
        setEnquiryProgramme,
        resetForm,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export default EnquiryProvider;
