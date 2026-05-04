import { createContext, useState } from "react";
export const UserContext = createContext();


export const UserProvider = ({ children }) => {
  const [name, setname] = useState("Ayush");
  const [age ,setAge] = useState(25);
  const [hobby, setHobby] = useState("Coding");

  return (
    <UserContext.Provider value={{ name, setname, age, setAge, hobby, setHobby }}>
      {children}
    </UserContext.Provider>
  );
};






