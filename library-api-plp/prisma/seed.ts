
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // Create the three genres
  const fiction = await prisma.genre.upsert({
    where: { name: "Fiction" },
    update: {},
    create: { name: "Fiction" },
  });

  const technology = await prisma.genre.upsert({
    where: { name: "Technology" },
    update: {},
    create: { name: "Technology" },
  });

  const selfHelp = await prisma.genre.upsert({
    where: { name: "Self-help" },
    update: {},
    create: { name: "Self-help" },
  });

  // Add 10 books
  const books = [
    {
      title: "Things Fall Apart",
      author: "Chinua Achebe",
      isbn: "9780385474542",
      publishedYear: 1958,
      genreId: fiction.id,
    },
    {
      title: "Purple Hibiscus",
      author: "Chimamanda Ngozi Adichie",
      isbn: "9781616202415",
      publishedYear: 2003,
      genreId: fiction.id,
    },
    {
      title: "The River Between",
      author: "Ngugi wa Thiong'o",
      isbn: "9780435905484",
      publishedYear: 1965,
      genreId: fiction.id,
    },
    {
      title: "Petals of Blood",
      author: "Ngugi wa Thiong'o",
      isbn: "9780143106760",
      publishedYear: 1977,
      genreId: fiction.id,
    },
    {
      title: "Clean Code",
      author: "Robert C. Martin",
      isbn: "9780132350884",
      publishedYear: 2008,
      genreId: technology.id,
    },
    {
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt and David Thomas",
      isbn: "9780135957059",
      publishedYear: 2019,
      genreId: technology.id,
    },
    {
      title: "Introduction to Algorithms",
      author: "Thomas H. Cormen",
      isbn: "9780262046305",
      publishedYear: 2022,
      genreId: technology.id,
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      isbn: "9780735211292",
      publishedYear: 2018,
      genreId: selfHelp.id,
    },
    {
      title: "Deep Work",
      author: "Cal Newport",
      isbn: "9781455586691",
      publishedYear: 2016,
      genreId: selfHelp.id,
    },
    {
      title: "The 7 Habits of Highly Effective People",
      author: "Stephen Covey",
      isbn: "9781982137274",
      publishedYear: 1989,
      genreId: selfHelp.id,
    },
  ];

  // Insert books without creating duplicates
  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {},
      create: book,
    });
  }


  // Create or update the librarian account
  const librarianName = process.env.LIBRARIAN_NAME;
  const librarianEmail = process.env.LIBRARIAN_EMAIL;
  const librarianPassword = process.env.LIBRARIAN_PASSWORD;

  // Ensure all librarian credentials are provided
  if (!librarianName || !librarianEmail || !librarianPassword) {
    throw new Error("Missing librarian credentials in .env file");
  }

  // Hash the librarian password before saving it
  const hashedPassword = await bcrypt.hash(librarianPassword, 12);

  // Create or update the librarian
  await prisma.user.upsert({
    where: { email: librarianEmail },
    update: {
      name: librarianName,
      password: hashedPassword,
      role: "LIBRARIAN",
    },
    create: {
      name: librarianName,
      email: librarianEmail,
      password: hashedPassword,
      role: "LIBRARIAN",
    },
  });

  console.log("Librarian account created/verified successfully!");


  console.log("Seeding completed successfully!");
  console.log("Created/verified 3 genres ,10 books and 1 librarian.");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
