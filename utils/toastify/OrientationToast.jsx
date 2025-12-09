import { FormContext } from "@/context/FormContext";
import { useContext, useEffect } from "react";
import { toast } from "react-toastify";

/**
 * A component that shows a toast notification on mobile devices
 * advising the user to rotate their device for a better experience.
 * 
 * @param {Object} formData - The form data object.
 */
function OrientationToast(formData) {
  const [_, setFormData] = useContext(FormContext);
  useEffect(() => {
    // Check if on mobile
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
    // Show toast only if on mobile and options are selected (customize as needed)
    if (isMobile && !formData.orientationNotification) {
      toast.info(
        "After selecting options, kindly rotate your device for best experience."
      );
      setFormData((prev) => ({ ...prev, orientationNotification: true }));
    }
  }, []);
}

export default OrientationToast;
