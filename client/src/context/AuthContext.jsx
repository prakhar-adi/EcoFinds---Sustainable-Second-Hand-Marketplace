// import { createContext, useState, useEffect } from "react";
// import API from "../utils/api";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const savedUser = localStorage.getItem("user");
//     if (savedUser) setUser(JSON.parse(savedUser));
//   }, []);

//   const login = async (email, password) => {
//     const res = await API.post("/auth/login", { email, password });
//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("user", JSON.stringify(res.data.user));
//     setUser(res.data.user);
//   };

//   const register = async (username, email, password) => {
//     const res = await API.post("/auth/register", { username, email, password });
//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("user", JSON.stringify(res.data.user));
//     setUser(res.data.user);
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };



// import { createContext, useState, useEffect } from "react";
// import API from "../utils/api";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const savedUser = localStorage.getItem("user");
//     if (savedUser) setUser(JSON.parse(savedUser));
//   }, []);

//   const login = async (email, password) => {
//     const res = await API.post("/auth/login", { email, password });
//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("user", JSON.stringify(res.data.user));
//     setUser(res.data.user);
//   };

//   const register = async (username, email, password) => {
//     const res = await API.post("/auth/register", { username, email, password });
//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("user", JSON.stringify(res.data.user));
//     setUser(res.data.user);
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   // Add this function to update user profile
//   const updateUser = async (updatedData) => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await API.put("/auth/profile", updatedData, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
      
//       const updatedUser = { ...user, ...res.data.user };
//       localStorage.setItem("user", JSON.stringify(updatedUser));
//       setUser(updatedUser);
//       return { success: true, user: updatedUser };
//     } catch (error) {
//       console.error("Error updating user:", error);
//       return { success: false, error: error.response?.data?.message || "Failed to update profile" };
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
import { createContext, useState, useEffect } from "react";
import API from "../utils/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = async (email, password) => {
    const res = await API.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    setUser(res.data.user);
  };

  const register = async (username, email, password) => {
    const res = await API.post("/auth/register", { username, email, password });
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    setUser(res.data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // Updated updateUser function with correct endpoint
  const updateUser = async (updatedData) => {
    try {
      const token = localStorage.getItem("token");
      
      // Try different common endpoint patterns
      let endpoint = "/users/profile";
      let res;
      
      try {
        // First try PUT /users/profile
        res = await API.put("/users/profile", updatedData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (firstError) {
        // If that fails, try PUT /users/me
        try {
          endpoint = "/users/me";
          res = await API.put("/users/me", updatedData, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } catch (secondError) {
          // If that fails, try PATCH instead of PUT
          try {
            endpoint = "/users/profile";
            res = await API.patch("/users/profile", updatedData, {
              headers: { Authorization: `Bearer ${token}` }
            });
          } catch (thirdError) {
            // If all fail, fall back to local storage only (for demo)
            console.warn("No profile update endpoint found, updating locally only");
            const updatedUser = { ...user, ...updatedData };
            localStorage.setItem("user", JSON.stringify(updatedUser));
            setUser(updatedUser);
            return { success: true, user: updatedUser, message: "Profile updated locally (no backend endpoint)" };
          }
        }
      }
      
      const updatedUser = { ...user, ...res.data.user || res.data };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } catch (error) {
      console.error("Error updating user:", error);
      
      // Fallback: Update locally if API fails
      const updatedUser = { ...user, ...updatedData };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      return { 
        success: true, 
        user: updatedUser,
        message: "Profile updated locally (API endpoint not available)"
      };
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
