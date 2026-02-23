import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, "data.json");

async function initData() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    const initialData = {
      courses: [
        {
          id: "1",
          title: 'دورة السوفت وير الشاملة',
          desc: 'تعلم التعامل مع كافة البوكسات والسيرفرات وحلول الـ FRP.',
          image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400',
          price: 'متاح الآن',
          icon: 'Cpu',
          msg: 'أريد التسجيل في دورة السوفت وير',
          telegram: "",
          phone: "",
          location: "",
          watchUrl: ""
        },
        {
          id: "2",
          title: 'دورة تخطي الأيكلود',
          desc: 'أسرار التخطي للأجهزة الحديثة من iPhone 6 إلى 17 Pro Max.',
          image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=400',
          price: 'احترافية',
          icon: 'Unlock',
          msg: 'أريد التسجيل في دورة تخطي الأيكلود',
          telegram: "",
          phone: "",
          location: "",
          watchUrl: ""
        },
        {
          id: "3",
          title: 'صيانة الهاردوير الاحترافية',
          desc: 'تشخيص الأعطال، تبديل الآيسيات، وشاشات الوكالة بدقة عالية.',
          image: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&q=80&w=400',
          price: 'خصم 50%',
          isOffer: true,
          icon: 'Settings',
          msg: 'أريد التسجيل في دورة الصيانة (عرض 50%)',
          telegram: "",
          phone: "",
          location: "",
          watchUrl: ""
        }
      ],
      works: [
        {
          id: "1",
          title: "تخطي أيكلود آيفون 13",
          beforeImage: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=400",
          afterImage: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=400",
          price: "50$",
          description: "تم التخطي بنجاح مع تفعيل كافة الخدمات",
          telegram: "",
          phone: ""
        }
      ],
      trainers: [
        {
          id: "1",
          name: "أحمد النعيمي",
          specialty: "خبير سوفت وير وتخطي أيكلود",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
          bio: "خبرة أكثر من 10 سنوات في مجال صيانة وبرمجة الهواتف الذكية."
        }
      ],
      settings: {
        siteName: "كلاسك فون",
        location: "حي المعلمين، بعقوبة، ديالى",
        phoneNumber: "07700583840",
        timeFormat: "12h",
        telegram: "iraq20252",
        facebook: "share/1CGegYCKA1/"
      }
    };
    await fs.writeFile(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
}

async function startServer() {
  await initData();
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // API Routes
  app.get("/api/data", async (req, res) => {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    res.json(JSON.parse(data));
  });

  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "ahmed_1990st" && password === "xasdqwer4") {
      res.json({ success: true, token: "fake-jwt-token" });
    } else {
      res.status(401).json({ success: false, message: "خطأ في اسم المستخدم أو كلمة المرور" });
    }
  });

  app.post("/api/update", async (req, res) => {
    // Simple auth check for demo (in real app use middleware)
    const { data } = req.body;
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
