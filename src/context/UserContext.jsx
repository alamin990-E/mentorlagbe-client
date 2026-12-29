"use client";

import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [updatedUser, setUpdatedUser] = useState(null);

  return (
    <UserContext.Provider value={{ updatedUser, setUpdatedUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  return useContext(UserContext);
};