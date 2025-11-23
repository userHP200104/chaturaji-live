/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'board-light': '#f0d9b5',
                'board-dark': '#b58863',
                'p-red': '#ef4444',
                'p-green': '#22c55e',
                'p-yellow': '#eab308',
                'p-black': '#1f2937',
            }
        },
    },
    plugins: [],
}
