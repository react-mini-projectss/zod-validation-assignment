import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Next.js Zod Validation Assignment</h1>

      <p>This project demonstrates frontend and backend validation using Zod.</p>

      <ul>
        <li>Backend validation using Zod</li>
        <li>Frontend validation using same schema</li>
        <li>MongoDB Atlas integration</li>
        <li>Postman testing</li>
      </ul>

      <Link href="/register">
        <button style={{ padding: "10px 20px", marginTop: "20px" }}>
          Go to Register Page
        </button>
      </Link>
    </main>
  );
}
