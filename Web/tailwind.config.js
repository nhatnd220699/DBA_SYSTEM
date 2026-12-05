
/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',

    content: [
        './Views/**/*.cshtml',
        './Areas/**/*.cshtml',
        './Scripts/**/*.js',
        './Content/**/*.js'
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-family-base)'],
                mono: ['var(--font-family-mono)']
            },
        },
    },

    plugins: [],
};
