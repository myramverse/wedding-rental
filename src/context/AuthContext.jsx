import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../utils/storage";

// تنبيه: ده تسجيل دخول تجريبي للواجهة فقط. البيانات بتتخزن في المتصفح
// ومفيش تشفير ولا سيرفر، فمينفعش يتستخدم في موقع حقيقي.
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => load("user", null));

  useEffect(() => {
    save("user", user);
  }, [user]);

  const register = ({ name, email, password }) => {
    const users = load("users", []);
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { ok: false, error: "emailExists" };
    save("users", [...users, { name, email, password }]);
    setUser({ name, email });
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = load("users", []);
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: "invalidLogin" };
    setUser({ name: found.name, email: found.email });
    return { ok: true };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
