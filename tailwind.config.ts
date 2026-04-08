import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#081225",
        sapphire: "#2563eb",
        iris: "#7c3aed",
        skyglass: "#f3f7ff",
        mist: "#dbe7ff"
      },
      boxShadow: {
        glow: "0 24px 60px rgba(37, 99, 235, 0.16)",
        card: "0 20px 40px rgba(8, 18, 37, 0.08)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top left, rgba(124,58,237,0.22), transparent 32%), radial-gradient(circle at top right, rgba(37,99,235,0.22), transparent 34%), linear-gradient(135deg, #ffffff 0%, #f4f7ff 55%, #eef3ff 100%)"
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.8s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
