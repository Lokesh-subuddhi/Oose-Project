module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Institutional trust and governmental authority
        primary: {
          DEFAULT: "#2c3e50", // slate-800
          50: "#f8fafc", // slate-50
          100: "#f1f5f9", // slate-100
          200: "#e2e8f0", // slate-200
          300: "#cbd5e1", // slate-300
          400: "#94a3b8", // slate-400
          500: "#64748b", // slate-500
          600: "#475569", // slate-600
          700: "#334155", // slate-700
          800: "#2c3e50", // slate-800
          900: "#0f172a", // slate-900
        },
        // Secondary Colors - Supporting navigation and secondary actions
        secondary: {
          DEFAULT: "#34495e", // slate-700
          50: "#f8fafc", // slate-50
          100: "#f1f5f9", // slate-100
          200: "#e2e8f0", // slate-200
          300: "#cbd5e1", // slate-300
          400: "#94a3b8", // slate-400
          500: "#64748b", // slate-500
          600: "#475569", // slate-600
          700: "#34495e", // slate-700
          800: "#1e293b", // slate-800
          900: "#0f172a", // slate-900
        },
        // Accent Colors - Urgent actions and important notifications
        accent: {
          DEFAULT: "#e67e22", // orange-600
          50: "#fff7ed", // orange-50
          100: "#ffedd5", // orange-100
          200: "#fed7aa", // orange-200
          300: "#fdba74", // orange-300
          400: "#fb923c", // orange-400
          500: "#f97316", // orange-500
          600: "#e67e22", // orange-600
          700: "#c2410c", // orange-700
          800: "#9a3412", // orange-800
          900: "#7c2d12", // orange-900
        },
        // Background and Surface Colors
        background: "#ffffff", // white
        surface: "#f8f9fa", // gray-50
        // Text Colors
        text: {
          primary: "#2c3e50", // slate-800
          secondary: "#7f8c8d", // gray-500
        },
        // Status Colors
        success: {
          DEFAULT: "#27ae60", // green-600
          50: "#f0fdf4", // green-50
          100: "#dcfce7", // green-100
          200: "#bbf7d0", // green-200
          300: "#86efac", // green-300
          400: "#4ade80", // green-400
          500: "#22c55e", // green-500
          600: "#27ae60", // green-600
          700: "#15803d", // green-700
          800: "#166534", // green-800
          900: "#14532d", // green-900
        },
        warning: {
          DEFAULT: "#f39c12", // yellow-500
          50: "#fefce8", // yellow-50
          100: "#fef3c7", // yellow-100
          200: "#fde68a", // yellow-200
          300: "#fcd34d", // yellow-300
          400: "#fbbf24", // yellow-400
          500: "#f39c12", // yellow-500
          600: "#d97706", // yellow-600
          700: "#b45309", // yellow-700
          800: "#92400e", // yellow-800
          900: "#78350f", // yellow-900
        },
        error: {
          DEFAULT: "#e74c3c", // red-600
          50: "#fef2f2", // red-50
          100: "#fee2e2", // red-100
          200: "#fecaca", // red-200
          300: "#fca5a5", // red-300
          400: "#f87171", // red-400
          500: "#ef4444", // red-500
          600: "#e74c3c", // red-600
          700: "#b91c1c", // red-700
          800: "#991b1b", // red-800
          900: "#7f1d1d", // red-900
        },
        // Border Colors
        border: {
          DEFAULT: "#dee2e6", // gray-300
          light: "#e5e7eb", // gray-200
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        'roboto-mono': ['Roboto Mono', 'monospace'],
        sans: ['Source Sans Pro', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(44, 62, 80, 0.1)',
        modal: '0 10px 25px rgba(44, 62, 80, 0.15)',
      },
      transitionDuration: {
        smooth: '300ms',
      },
      transitionTimingFunction: {
        smooth: 'ease-in-out',
      },
      borderRadius: {
        DEFAULT: '0.5rem',
      },
    },
  },
  plugins: [],
}