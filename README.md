# Signup Component

A React signup form component with client-side validation using React Hook Form and Zod.

## Tech Stack

- **React** 19 + TypeScript
- **Vite** (build tool)
- **Tailwind CSS** 4 (styling)
- **React Hook Form** (form state management)
- **Zod** (schema validation)

## Form Fields

- First Name (min 3 characters)
- Last Name (min 3 characters)
- Email (valid email format)
- Password (min 8 characters)

## Getting Started

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## Project Structure

```
src/
├── components/Form/
│   ├── Form.tsx           # Main form component
│   ├── components/        # Form subcomponents
│   ├── index.ts          # Export barrel
│   └── types/            # TypeScript types & schemas
├── App.tsx               # App component
├── main.tsx              # Entry point
└── index.css            # Global styles
```