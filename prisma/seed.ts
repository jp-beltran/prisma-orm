import { prisma } from "@/prisma";

async function seed() {
  await prisma.user.createMany({
    data: [
      {
        name: "Marina Vale",
        email: "marina.vale@example.test",
      },
      {
        name: "Caio Nogueira",
        email: "caio.nogueira@example.test",
      },
      {
        name: "Lívia Campos",
        email: "livia.campos@example.test",
      },
      {
        name: "Bruno Teles",
        email: "bruno.teles@example.test",
      },
      
    ],
  });
}

seed().then(() => {
  console.log("Database seeded")
  prisma.$disconnect
})
