// Tailwind CSS Configuration
tailwind.config = {
    theme: {
        extend: {
            colors: {
                base: '#f4f5f8',
                surface: '#ffffff',
                surfaceHover: '#f9f9fb',
                borderSubtle: '#e2e4e9',
                borderStrong: '#cbd0dc',
                accent: '#6b4d96',
                accentHover: '#5a3f82',
                accentLight: '#f0eaff',
                textMain: '#1e162b',
                textMuted: '#685f78',
                danger: '#d94b4b',
                dangerLight: '#fdecec',
                success: '#2e8c68',
                successLight: '#e4f5ee',
                warning: '#d99026',
                warningLight: '#fff6e5',
                goldText: '#b38234',
                goldLight: '#fcf3e3'
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(107, 77, 150, 0.05)',
                'card': '0 2px 8px -2px rgba(30, 22, 43, 0.05)',
                'nav': '0 -4px 20px -2px rgba(30, 22, 43, 0.05)',
            },
            animation: {
                'bounce-slow': 'bounce 1.4s infinite ease-in-out both',
            }
        }
    }
};