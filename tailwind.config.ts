import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        "card-foreground": "var(--card-foreground)",
        primary: "var(--primary)",
        "primary-foreground": "var(--primary-foreground)",
        secondary: "var(--secondary)",
        "secondary-foreground": "var(--secondary-foreground)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        accent: "var(--accent)",
        "accent-foreground": "var(--accent-foreground)",
        destructive: "var(--destructive)",
        "destructive-foreground": "var(--destructive-foreground)",
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        "background-elevated": "var(--background-elevated)",
        "background-subtle": "var(--background-subtle)",
        "text-secondary": "var(--text-secondary)",
        "text-tertiary": "var(--text-tertiary)",
        "text-quaternary": "var(--text-quaternary)",
        success: "var(--success)",
        "success-foreground": "var(--success-foreground)",
        warning: "var(--warning)",
        "warning-subtle": "var(--warning-subtle)",
        "accent-pink": "var(--accent-pink)",
        "accent-pink-light": "var(--accent-pink-light)",
        "accent-pink-mid": "var(--accent-pink-mid)",
        "accent-blue": "var(--accent-blue)",
        "chart-gradient-start": "var(--chart-gradient-start)",
        "chart-gradient-end": "var(--chart-gradient-end)",
        "toggle-off": "var(--toggle-off)",
      },
      borderRadius: {
        card: "var(--radius-card)",
        button: "var(--radius-button)",
      },
      boxShadow: {
        "elevation-sm": "var(--elevation-sm)",
      },
    },
  },
  plugins: [],
};
export default config;
