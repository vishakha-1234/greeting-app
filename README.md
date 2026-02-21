# Greeting App

A modern greeting web application with a centered UI and three random background animations (confetti, party popper, glowing burst) on each "Greet" click.

## Requirements Verified

- **Label**: "Enter Your Name" on load
- **Input**: Text input with placeholder "Type your name here"
- **Button**: "Greet" button
- **Greeting**: On click, displays "Hello, &lt;name&gt;!" below the button (or "Hello!" if empty); name is trimmed
- **Animations**: Three effects—confetti, party popper, glowing burst. One is chosen at random per click; they do not overlap and clear before the next run.
- **UI**: Centered, visually attractive layout

## Commands to Run and See Output

### Install dependencies (first time only)

```bash
npm install
```

### Run the app in development

```bash
npm run dev
```

Then open **http://localhost:5173** in your browser. You’ll see the greeting form; enter a name, click **Greet**, and see the message plus a random animation.

### Build for production

```bash
npm run build
```

Output is in the `dist/` folder. To preview the production build:

```bash
npm preview
```

Then open **http://localhost:4173** (or the URL shown in the terminal).

### Run tests

```bash
npm run test
```

Runs all tests once. For watch mode (re-run on file changes):

```bash
npm run test:watch
```

## Project Structure

```
GreetingApp/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── src/
│   ├── main.tsx
│   ├── App.tsx           # Main greeting UI and animation trigger
│   ├── App.css
│   ├── App.test.tsx      # Tests for all requirements
│   ├── index.css
│   ├── test/
│   │   └── setup.ts      # Test setup (jest-dom)
│   └── components/
│       └── animations/
│           ├── index.ts
│           ├── Confetti.tsx / Confetti.css
│           ├── PartyPopper.tsx / PartyPopper.css
│           └── GlowingBurst.tsx / GlowingBurst.css
└── dist/                 # After `npm run build`
```

## Tech Stack

- **Vite** + **React** + **TypeScript**
- **Vitest** + **React Testing Library** for tests
