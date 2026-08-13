To create the project Run:

npm create vite/@latest

cd foldername

To install Tailwindcss Run

npm install tailwindcss @tailwindcss/vite

Replace vite.config.js with this:

import { defineConfig } from 'vite'

import react from '@vitejs/plugin-react'

import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/

export default defineConfig({

  plugins: [react(), tailwindcss()],
  
})

Replace index.css code with:

@import "tailwindcss";

