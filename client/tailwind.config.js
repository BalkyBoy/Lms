
/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily:{
        Livvic:['Livvic-Regular', 'sans-serif'],
        "Livvic-Bold":['Livvic-Bold', 'sans-serif'],
        "Livvic-Medium":['Livvic-Medium', 'sans-serif'],
        "Livvic-SemiBold":['Livvic-SemiBold', 'sans-serif'],
      },
      colors:{
        "primary":{
          100:"#40B861",
        },
        secondary:{
          100:"#F69444",
        },
        accent:'#2278D4'
      }
    },
  },
  plugins: [],
}