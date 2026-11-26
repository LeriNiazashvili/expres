import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// მონაცემები (ჩაანაცვლეთ თქვენი ინფორმაციით)
const user = {
  id: 1,
  name: "ლერი ნიაზაშვილი",
  email: "leriniaza17@gmail.com",
  github: "LeriNiazashvili",
  role: "Frontend / Backend დეველოპერი (დამწყები)",
  skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express"],
};

const projects = [
  {
    id: 1,
    title: "პორტფოლიოს საიტი",
    description: "პირადი საიტი React-ზე, Users გვერდით და ძებნით.",
    technologies: ["React", "Vite", "CSS"],
    url: "https://github.com/LeriNiazashvili/oke",
  },
  {
    id: 2,
    title: "Express ბექენდი",
    description: "მარტივი REST API სამი GET მარშრუტით.",
    technologies: ["Node.js", "Express"],
    url: "https://github.com/LeriNiazashvili/express-backend",
  },
  {
    id: 3,
    title: "პირველი HTML/CSS გვერდი",
    description: "პირველი ვებ-გვერდი, შექმნილი სწავლის დასაწყისში.",
    technologies: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/LeriNiazashvili",
  },
];

// მთავარი გვერდი: არსებული მარშრუტების ჩამონათვალი
app.get("/", (req, res) => {
  res.json({
    message: "Express API მუშაობს",
    routes: ["GET /user", "GET /projects", "GET /time"],
  });
});

// 1) ინფორმაცია მომხმარებლის შესახებ
app.get("/user", (req, res) => {
  res.status(200).json(user);
});

// 2) პროექტების მასივი
app.get("/projects", (req, res) => {
  res.status(200).json(projects);
});

// 3) ჩემი არჩევანი: სერვერის მიმდინარე დრო (თბილისის დროით)
app.get("/time", (req, res) => {
  const now = new Date();
  res.status(200).json({
    iso: now.toISOString(),
    tbilisi: now.toLocaleString("ka-GE", { timeZone: "Asia/Tbilisi" }),
  });
});

// 404: ამ მისამართზე მარშრუტი არ არსებობს
app.use((req, res) => {
  res.status(404).json({ error: "მარშრუტი ვერ მოიძებნა", path: req.originalUrl });
});

// 500: მოულოდნელი შეცდომა სერვერზე
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "სერვერის შიდა შეცდომა" });
});

app.listen(PORT, () => {
  console.log(`სერვერი გაშვებულია: http://localhost:${PORT}`);
});
