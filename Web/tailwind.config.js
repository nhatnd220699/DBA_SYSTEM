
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
            transitionTimingFunction: {
                'soft-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
                'soft-in': 'cubic-bezier(0.4, 0, 0.2, 1)',
            }
        },
    },

    plugins: [],
};
