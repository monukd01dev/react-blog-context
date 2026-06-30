import { createContext, useContext, useState, useEffect } from 'react';

// 1. Context create kiya (Ye humara khali switchboard hai)
const ThemeContext = createContext();

// 2. Provider component (Ye actual wiring hai jo sab components ko data degi)
export const ThemeProvider = ({ children }) => {
    // Check karte hain ki browser me pehle se konsa theme save hai
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    // Jab bhi 'theme' state change hogi, ye useEffect automatically chalega
    useEffect(() => {
        const root = document.documentElement; // Ye tera <html> tag hai
        
        if (theme === 'dark') {
            root.classList.add('dark'); // HTML tag me class="dark" add kar dega
            localStorage.setItem('theme', 'dark'); // Agli baar aane ke liye browser me save kar liya
        } else {
            root.classList.remove('dark'); // HTML se dark hata diya
            localStorage.setItem('theme', 'light'); 
        }
    }, [theme]);

    // Ye function navbar wale button click pe chalega
    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        // value={{}} ke andar jo bhi likha, wo puri app me access ho jayega
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// 3. Custom Hook (Taaki har file me useContext import na karna pade)
export const useTheme = () => useContext(ThemeContext);