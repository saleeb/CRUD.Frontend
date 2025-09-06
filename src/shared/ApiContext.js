import React, { createContext, useContext } from 'react';

const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
  const apiBaseUrl = process.env.REACT_APP_API_BASE_URL;
  return (
    <ApiContext.Provider value={apiBaseUrl}>
      {children}
    </ApiContext.Provider>
  );
};

export const useApi = () => {
  return useContext(ApiContext);
};
