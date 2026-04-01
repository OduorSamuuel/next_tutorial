"use client";
import React, { createContext, useContext, useState } from "react";

type UserContextType = {
  name: string;
  email: string;
  age: number;
};
const UserContext = createContext<UserContextType[] | undefined>(undefined);
export const UseUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("context must be used within a provider");
  }
  return context;
};
export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user] = useState<UserContextType[]>([
    { name: "Samuel Onyango", email: "onyangos949@gmail.com", age: 23 },
    {
      name: "Kimberly Wangui",
      email: "kimberlywangui7@gmail.com",
      age: 21,
    },
  ]);
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};
