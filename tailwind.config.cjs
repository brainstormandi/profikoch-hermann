/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#003049',
                    dark: '#003049',
                    red: '#C1121F',
                },
                secondary: {
                    red: '#780000',
                },
                background: {
                    cream: '#FDF0D5',
                },
                support: {
                    blue: '#669BBC',
                }
            },
            fontFamily: {
                sans: ['Source Sans 3', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            fontSize: {
                xs: ['0.875rem', { lineHeight: '1.35rem' }],
                sm: ['1rem', { lineHeight: '1.5rem' }],
                base: ['1.125rem', { lineHeight: '1.65rem' }],
                lg: ['1.1875rem', { lineHeight: '1.75rem' }],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            }
        },
    },
    plugins: [],
}
