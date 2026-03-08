import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const organizations = await prisma.organization.findMany({
    include: {
      users: true,
      aircraft: true,
    },
  });

  return (
    <main>
      <h1>Aircraft MX</h1>
      <p>Database is connected.</p>

      {organizations.map((org) => (
        <div key={org.id} style={{ marginBottom: "24px", padding: "16px", border: "1px solid #ccc" }}>
          <h2>{org.name}</h2>
          <p>Type: {org.orgType}</p>
          <p>Users: {org.users.length}</p>
          <p>Aircraft: {org.aircraft.length}</p>
        </div>
      ))}
    </main>
  );
}