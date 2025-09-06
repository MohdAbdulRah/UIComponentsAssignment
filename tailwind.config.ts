import type { Config } from 'tailwindcss';


export default {
darkMode: 'class',
content: [
'./index.html',
'./src/**/*.{ts,tsx}',
'./.storybook/**/*.{ts,tsx}'
],
theme: {
extend: {
keyframes: {
spin: {
'0%': { transform: 'rotate(0deg)' },
'100%': { transform: 'rotate(360deg)' }
}
},
animation: {
spin: 'spin 1s linear infinite'
}
}
},
plugins: []
} satisfies Config;