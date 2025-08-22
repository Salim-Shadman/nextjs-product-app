# Next.js 15 & NextAuth.js Product Showcase App

This is a simple full-stack web application built with Next.js 15 (App Router) and styled with Shadcn/UI & Tailwind CSS. The app showcases a list of futuristic products, with public pages for browsing and protected pages for management. Authentication is handled using NextAuth.js with a Google provider.

**Live Site Link:** [https://next-js-project-beta-red.vercel.app/]

---

## ✨ Core Features

-   **Modern UI/UX:** Clean, responsive design built with Shadcn/UI and Tailwind CSS, featuring a dark/light mode toggle.
-   **Full-Stack Framework:** Utilizes Next.js App Router for both frontend (React Server Components) and backend (API Route Handlers).
-   **Authentication:** Secure social login implemented with NextAuth.js (Google Provider).
-   **Public & Protected Routes:** Openly accessible pages for browsing products and a protected dashboard for adding new items, secured by Next.js Middleware.
-   **API Handling:** Backend logic is handled entirely by Next.js Route Handlers, serving data from an in-memory mock database.
-   **User Feedback:** Features include loading spinners on forms and toast notifications for success or error messages.

## 🛠️ Technologies Used

-   **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
-   **Authentication:** [NextAuth.js](https://next-auth.js.org/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components:** [Shadcn/UI](https://ui.shadcn.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)
-   **Deployment:** [Vercel](https://vercel.com/)

---

## ⚙️ Setup & Installation

Follow these steps to get the project running on your local machine.

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn
-   Git

### 1. Clone the Repository

```bash
git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
cd your-repo-name


2. Install Dependencies
Bash

npm install
3. Set Up Environment Variables
Create a file named .env.local in the root of your project and add the following variables. You will need to get your Google OAuth credentials from the Google Cloud Console.

Code snippet


GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET


AUTH_SECRET=YOUR_GENERATED_AUTH_SECRET


NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
4. Run the Development Server
Bash

npm run dev
Open http://localhost:3000 with your browser to see the application.

🗺️ Route Summary
Public Routes
/: The main landing page with a hero section and product highlights.

/products: Displays a list of all available products.

/products/[id]: Shows the detailed information for a single product.

/login: The page where users can sign in using their Google account.

Protected Routes (Login Required)
/dashboard/add-product: A protected page with a form to add new products to the catalog. Accessing this route without being logged in will redirect to the /login page.

API Routes
/api/products: GET all products, POST a new product (protected).

/api/products/[id]: GET a single product by its ID.

/api/auth/*: Handled by NextAuth.js for all authentication-related logic.