"use client";

import { Alert, AlertColor, Snackbar, Slide, SlideProps } from '@mui/material';
import { createContext, useState, ReactNode } from 'react';

/**
 * Types of alerts available
 * @param success - Success alert
 * @param error - Error alert
 * @param warning - Warning alert
 * @param info - Info alert
 */
export type AlertType = 'success' | 'error' | 'warning' | 'info';

/**
 * Interface to configure the alert
 * @param message - Alert message
 * @param type - Alert type
 * @param duration - Alert duration
 * @param position - Alert position
 * @param autoHide - Alert auto hide
 * @param action - Alert action
 */
export interface AlertConfig {
  message: string;
  type?: AlertType;
  duration?: number;
  position?: 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  autoHide?: boolean;
  action?: ReactNode;
}

/**
 * Interface to configure the alert context
 * @param showAlert - Function to show the alert
 * @param hideAlert - Function to hide the alert
 * @param currentAlert - Current alert
 * @param isVisible - If the alert is visible
 */
interface AlertContextType {
  showAlert: (config: AlertConfig) => void;
  hideAlert: () => void;
  currentAlert: AlertConfig | null;
  isVisible: boolean;
}

/**
 * Context to manage alerts
 * @param AlertContext - Context to manage alerts
 */
export const AlertContext = createContext<AlertContextType | undefined>(undefined);

/**
 * Component to manage the alert transition
 * @param props - Props to manage the alert transition
 */
function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

/**
 * Component to manage the alert
 * @param children - Children to manage the alert
 */
export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [currentAlert, setCurrentAlert] = useState<AlertConfig | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  /**
   * Function to show the alert
   * @param config - Config to show the alert
   */
  const showAlert = (config: AlertConfig) => {
    setCurrentAlert(config);
    setIsVisible(true);
  };

  const hideAlert = () => {
    setIsVisible(false);
    
    setTimeout(() => {
      setCurrentAlert(null);
    }, 300);
  };

  const handleAutoHide = () => {
    if (currentAlert?.autoHide !== false) {
      hideAlert();
    }
  };

  /**
   * Function to get the position for the anchorOrigin
   * @param position - Position to get the anchorOrigin
   * @returns {Object} - Object with the anchorOrigin
   */
  const getPosition = (position?: string) => {
    switch (position) {
      case 'top':
        return { vertical: 'top', horizontal: 'center' } as const;
      case 'bottom':
        return { vertical: 'bottom', horizontal: 'center' } as const;
      case 'top-left':
        return { vertical: 'top', horizontal: 'left' } as const;
      case 'top-right':
        return { vertical: 'top', horizontal: 'right' } as const;
      case 'bottom-left':
        return { vertical: 'bottom', horizontal: 'left' } as const;
      case 'bottom-right':
        return { vertical: 'bottom', horizontal: 'right' } as const;
      default:
        return { vertical: 'top', horizontal: 'center' } as const;
    }
  };

  /**
   * Function to get the color for the alert
   * @param type - Type to get the color
   * @returns {Object} - Object with the color
   */
  const getAlertColor = (type?: AlertType): AlertColor => {
    switch (type) {
      case 'success':
        return 'success';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'info';
    }
  };

  const contextValue: AlertContextType = {
    showAlert,
    hideAlert,
    currentAlert,
    isVisible,
  };

  return (
    <AlertContext.Provider value={contextValue}>
      {children}
      
      <Snackbar
        open={isVisible}
        autoHideDuration={currentAlert?.duration || 6000}
        onClose={handleAutoHide}
        anchorOrigin={getPosition(currentAlert?.position)}
        slots={{
          transition: SlideTransition,
        }}
        sx={{
          zIndex: 9999,
          '& .MuiSnackbar-root': {
            zIndex: 9999,
          },
        }}
      >
        {currentAlert ? (
          <Alert
            onClose={hideAlert}
            severity={getAlertColor(currentAlert.type)}
            variant="filled"
            action={currentAlert.action}
            sx={{
              width: '100%',
              minWidth: '300px',
              maxWidth: '500px',
              boxShadow: 3,
              '& .MuiAlert-message': {
                fontSize: '0.9rem',
                fontWeight: 500,
              },
            }}
          >
            {currentAlert.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </AlertContext.Provider>
  );
};

/**
 * Factory to create different types of alerts
 * @param message - Alert message
 * @param config - Config to create the alert
 * @returns {Object} - Object with the alert
 */
export const AlertFactory = {
  /**
   * Success alert
   * @param message - Alert message
   * @param config - Config to create the alert
   * @returns {Object} - Object with the alert
   */
  success: (message: string, config?: Partial<AlertConfig>): AlertConfig => ({
    message,
    type: 'success' as const,
    duration: 4000,
    ...config,
  }),

  /**
   * Error alert
   * @param message - Alert message
   * @param config - Config to create the alert
   * @returns {Object} - Object with the alert
   */
  error: (message: string, config?: Partial<AlertConfig>): AlertConfig => ({
    message,
    type: 'error' as const,
    duration: 8000,
    autoHide: false,
    ...config,
  }),

  /**
   * Warning alert
   * @param message - Alert message
   * @param config - Config to create the alert
   * @returns {Object} - Object with the alert
   */
  warning: (message: string, config?: Partial<AlertConfig>): AlertConfig => ({
    message,
    type: 'warning' as const,
    duration: 6000,
    ...config,
  }),

  /**
   * Info alert
   * @param message - Alert message
   * @param config - Config to create the alert
   * @returns {Object} - Object with the alert
   */
  info: (message: string, config?: Partial<AlertConfig>): AlertConfig => ({
    message,
    type: 'info' as const,
    duration: 5000,
    ...config,
  }),
};

export default AlertProvider;
