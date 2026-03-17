@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700;900&family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;1,400&family=Barlow:wght@400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 4%;
    --foreground: 0 0% 92%;

    --card: 0 0% 10%;
    --card-foreground: 0 0% 92%;

    --popover: 0 0% 10%;
    --popover-foreground: 0 0% 92%;

    --primary: 0 72% 51%;
    --primary-foreground: 0 0% 100%;

    --secondary: 0 0% 15%;
    --secondary-foreground: 0 0% 92%;

    --muted: 0 0% 15%;
    --muted-foreground: 0 0% 40%;

    --accent: 43 72% 46%;
    --accent-foreground: 0 0% 0%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 0 0% 13%;
    --input: 0 0% 13%;
    --ring: 0 72% 51%;

    --radius: 0.5rem;

    /* Custom tokens */
    --bg-deep: 0 7% 5%;
    --red-main: 0 72% 51%;
    --red-dark: 0 72% 12%;
    --gold: 43 72% 46%;
    --txt-secondary: 0 0% 73%;
    --txt-tertiary: 0 0% 40%;
    --green: 142 69% 58%;
    --red-light: 0 90% 71%;
    --blue: 217 91% 60%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-family: 'Barlow', sans-serif;
    overflow-x: hidden;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Oswald', sans-serif;
  }
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: hsl(var(--primary)); border-radius: 4px; }

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 8px 3px rgba(220,38,38,0.6), 0 0 16px 8px rgba(220,38,38,0.18); }
  50% { box-shadow: 0 0 14px 6px rgba(220,38,38,0.8), 0 0 28px 12px rgba(220,38,38,0.25); }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease;
}
.animate-pulse-glow {
  animation: pulse-glow 2s infinite;
}

/* Section title gradient */
.section-title-gradient {
  background: linear-gradient(90deg, hsl(var(--primary)), hsl(var(--gold)));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Condensed font utility */
.font-condensed {
  font-family: 'Barlow Condensed', sans-serif;
}
.font-body {
  font-family: 'Barlow', sans-serif;
}
