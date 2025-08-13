import { useContext } from "react";
import { AlertContext } from "./AlertContextProvider";

/**
 * Hook to use the AlertContext
 * @returns {Object} - Object with the alert and the function to display the alert
 */
export const useAlert = () => {
    const context = useContext(AlertContext);
    if (!context) {
      throw new Error('useAlert must be used within an AlertProvider');
    }
    return context;
  };