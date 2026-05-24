# Techorative Website

A modern, responsive website built using **React + Vite + Tailwind CSS** for showcasing 3D printing and laser cutting services.

---

## 🚀 Getting Started

Follow these steps to run the project locally:

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

The website will be available at:

```text
http://localhost:5173
```

---

## 📦 Build for Production

To generate optimized production files:

```bash
npm run build
```

The output will be created inside the `dist/` folder.
In the dist folder, i created a .htaccess file so that server knows react and doesn't break it. "Earlier had error with product and get a quaote page breaking resolved with this".

---

## 🌐 Deployment

You can deploy the contents of the `dist/` folder on any hosting server (e.g., ServerBytes VPS, shared hosting, or CDN).

### Steps

1. Run `npm run build`
2. Upload all files from the `dist/` folder to your server
3. Configure your server to serve `index.html` for all routes

---

## 🛠️ Tech Stack

* React (Frontend framework)
* Vite (Build tool)
* Tailwind CSS (Styling)
* Radix UI (UI components)
* React Query (State/data management)

---

## 📁 Project Structure

```text
src/
  components/     → UI components
  pages/          → Page-level components
  assets/         → Images and static assets
  lib/            → Utility functions
  hooks/          → Custom React hooks

public/           → Static files
```

---

## ⚙️ Configuration Notes

* Update business details (WhatsApp number, product info, etc.) inside the `src` folder as needed.
* Images can be modified inside `src/assets/` or `public/`.

---

## 📞 Support

For any technical assistance or updates, please contact the developer.

---

## 📄 License

This project is provided for business use.
