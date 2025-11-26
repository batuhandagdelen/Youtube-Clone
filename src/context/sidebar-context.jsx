import { createContext, useContext, useState } from "react";

export const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <SidebarContext.Provider value={{ isCollapsed, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
};

// custom hook

export const useSidebar = () => {
  // context yapısına abone olma

  const context = useContext(SidebarContext);

  // veriler gelmediyse hata ver

  if (!context) {
    throw new Error("Veriler gelmedi");
  }
  // verileri return et
  return context;
};
