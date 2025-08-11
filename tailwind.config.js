/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                zenda: {
                    mint: "#AFD1A9",
                    forest: "#1F8A5E",
                    beige: "#FAF6F0",
                },
            },
            borderRadius: { "2xl": "1rem", "3xl": "1.5rem" },
            fontFamily: {
                sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
                display: ["Poppins", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
            },
        },
    },
    plugins: [],
};
