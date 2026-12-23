/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  // hover: styles apply only on devices that can hover, so they never stick after a tap.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors:{
        'primary':'#09011B',
        'secondary':'#0091FF',
        'dark-blue':'#08153C', // Main dark blue from design
        'light-blue':'#E6F4FF', // Light blue background
        'lime-green':'#CCFF00', // Lime green background
        'white':'#FFFFFF',
      },
      fontFamily:{
        sans:['"Inter Display"', 'Inter', 'Inter Fallback', 'sans-serif'],
        fontspring:['"Inter Display"', 'Inter', 'Inter Fallback', 'sans-serif'],
        serif:['var(--HKGrotesk)']
      },
      fontSize:{
        xlClamp:"clamp(2rem,10vw,4rem)",
        lgClamp:"clamp(1.5rem,10vw,3.5rem)",
        mdClamp:"clamp(1rem, 10vw, 3rem)"
      },
      // Capped weight scale: 500 (wordmark + hero headlines) is the ceiling.
      // Everything below cascades down for clean hierarchy.
      fontWeight: {
        thin:        '200',
        extralight:  '240',
        light:       '280',
        normal:      '320',
        medium:      '380',
        semibold:    '420',
        bold:        '450',
        extrabold:   '480',
        black:       '500',
      },
     screens:{
      md2:'870px',
      sm2:'480px'
     },
     animation: {
       'spin-slow': 'spin 20s linear infinite',
     }
    },
  },
  plugins: [require('@tailwindcss/typography')],
  darkMode:'class',
}
