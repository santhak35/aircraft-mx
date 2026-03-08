import { dbHealth } from "@aircraft-mx/db";

export default function HomePage() {
  const health = dbHealth();

  return (
    <div>
      <h1>Aircraft MX</h1>
      <p>Your maintenance tracking MVP is starting.</p>
      <p>Database package loaded: {health.ok ? "Yes" : "No"}</p>
    </div>
  );
}