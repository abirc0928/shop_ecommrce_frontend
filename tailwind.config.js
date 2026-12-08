/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ['"Archivo Black"', 'Impact', 'sans-serif'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                soft: '#F0EEED',
                hero: '#F2F0F1',
            },
        },
    },
    plugins: [],
};
