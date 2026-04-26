import { startTransition, useState } from "react";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};



const submitContact = async (formData) => {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  };

  console.log("API CALL:", "/api/contact");
  // Use relative path to trigger Vercel proxy to Render backend
  return fetch("/api/contact", requestOptions);
};

export const useContactForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({
    type: "",
    message: "",
  });

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    // 1. CALL PREVENT DEFAULT IMMEDIATELY
    if (event && event.preventDefault) {
      event.preventDefault();
    }
    
    console.log("SUBMIT TRIGGERED");
    console.log("Form Data:", formData);
    
    setIsSubmitting(true);
    setSubmitState({ type: "", message: "" });

    try {
      console.log("CALLING API...");
      const response = await submitContact(formData);
      console.log("RESPONSE RECEIVED:", response);

      if (!response.ok) {
        console.error("API RESPONSE ERROR:", response.status, response.statusText);
        let message = "We could not send your message. Please try again.";
        try {
          const data = await response.json();
          console.log("ERROR DATA:", data);
          if (data?.message) message = data.message;
        } catch (_) {
          // Keep default message when server response is not JSON.
        }
        throw new Error(message);
      }

      console.log("SUCCESS: Message sent");
      startTransition(() => {
        setFormData(initialFormData);
        setSubmitState({
          type: "success",
          message: "Message sent successfully.",
        });
      });
    } catch (error) {
      console.error("SUBMISSION CATCH ERROR:", error);
      const networkError = error instanceof TypeError;
      setSubmitState({
        type: "error",
        message: networkError
          ? "Could not reach the server. Make sure backend is running on port 5000."
          : error instanceof Error
            ? error.message
            : "A server error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    isSubmitting,
    submitState,
    handleChange,
    handleSubmit,
  };
};
