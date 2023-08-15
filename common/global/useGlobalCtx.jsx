import React, { createContext, useState, useContext, useReducer } from "react";

const GlobalContext = createContext({});

const GlobalProvider = ({ children }) => {
  const [globalItems, setGlobalItems] = useState({});
  const [isShowSidebar, setIsShowSidebar] = useState(false);

  return (
    <GlobalContext.Provider
      value={{
        globalItems,
        setGlobalItems,
        isShowSidebar,
        setIsShowSidebar,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalCtx = () => useContext(GlobalContext);

export { GlobalContext, GlobalProvider };