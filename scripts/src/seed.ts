import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import {
  db,
  adminUsersTable,
  settingsTable,
  seoMetaTable,
  servicesTable,
  testimonialsTable,
  projectsTable,
} from "@workspace/db";

async function seedAdmin() {
  const [existing] = await db.select().from(adminUsersTable).limit(1);
  if (existing) {
    console.log("Admin user already exists, skipping.");
    return;
  }

  const username = "admin";
  const password = crypto.randomBytes(9).toString("base64url");
  const passwordHash = await bcrypt.hash(password, 12);

  await db.insert(adminUsersTable).values({ username, passwordHash });

  console.log("=".repeat(60));
  console.log("ADMIN CREDENTIALS (save these now, shown only once):");
  console.log(`  Username: ${username}`);
  console.log(`  Password: ${password}`);
  console.log("  Login at: /admin-login");
  console.log("=".repeat(60));
}

async function seedSettings() {
  const [existing] = await db.select().from(settingsTable).limit(1);
  if (existing) {
    console.log("Settings already exist, skipping.");
    return;
  }

  await db.insert(settingsTable).values({
    nameAr: "المهندس المعماري",
    nameEn: "The Architect",
    titleAr: "مهندس معماري ومصمم داخلي",
    titleEn: "Architect & Interior Designer",
    taglineAr: "نصمم مساحات تحكي قصصاً",
    taglineEn: "We design spaces that tell stories",
    projectsCount: 48,
    yearsExperience: 12,
    clientsCount: 60,
    aboutAr: "نحن استوديو معماري متخصص في تصميم المساحات السكنية والتجارية.",
    aboutEn: "We are an architecture studio specializing in residential and commercial design.",
    philosophyAr: "نؤمن بأن العمارة الجيدة تبدأ بفهم عميق لاحتياجات الإنسان.",
    philosophyEn: "We believe good architecture starts with a deep understanding of human needs.",
    whatsappNumber: "",
    socialLinks: {},
  });
  console.log("Seeded default settings.");
}

async function seedSeo() {
  const pages = ["home", "about", "services", "portfolio", "testimonials", "contact"];
  const [existing] = await db.select().from(seoMetaTable).limit(1);
  if (existing) {
    console.log("SEO meta already exists, skipping.");
    return;
  }
  await db.insert(seoMetaTable).values(pages.map((page) => ({ page })));
  console.log("Seeded default SEO meta.");
}

async function seedServices() {
  const [existing] = await db.select().from(servicesTable).limit(1);
  if (existing) {
    console.log("Services already exist, skipping.");
    return;
  }

  await db.insert(servicesTable).values([
    {
      titleAr: "التصميم المعماري",
      titleEn: "Architectural Design",
      descriptionAr: "تصميم معماري متكامل يجمع بين الجمال والوظيفة.",
      descriptionEn: "Complete architectural design blending beauty and function.",
      icon: "building",
      sortOrder: 1,
    },
    {
      titleAr: "التصميم الداخلي",
      titleEn: "Interior Design",
      descriptionAr: "تصاميم داخلية عصرية تعكس شخصية العميل.",
      descriptionEn: "Modern interiors that reflect the client's personality.",
      icon: "sofa",
      sortOrder: 2,
    },
    {
      titleAr: "إدارة المشاريع",
      titleEn: "Project Management",
      descriptionAr: "إشراف كامل على تنفيذ المشروع من الفكرة حتى التسليم.",
      descriptionEn: "Full oversight from concept to handover.",
      icon: "clipboard-check",
      sortOrder: 3,
    },
  ]);
  console.log("Seeded default services.");
}

async function seedTestimonials() {
  const [existing] = await db.select().from(testimonialsTable).limit(1);
  if (existing) {
    console.log("Testimonials already exist, skipping.");
    return;
  }

  await db.insert(testimonialsTable).values([
    {
      name: "Sara Al-Amri",
      textAr: "تجربة رائعة وفريق محترف جداً، تجاوزوا توقعاتنا.",
      textEn: "A wonderful experience with a very professional team who exceeded expectations.",
      rating: 5,
      sortOrder: 1,
    },
    {
      name: "Omar Khalid",
      textAr: "دقة في المواعيد وجودة عالية في التنفيذ.",
      textEn: "On-time delivery and excellent execution quality.",
      rating: 5,
      sortOrder: 2,
    },
  ]);
  console.log("Seeded default testimonials.");
}

async function seedProjects() {
  const [existing] = await db.select().from(projectsTable).limit(1);
  if (existing) {
    console.log("Projects already exist, skipping.");
    return;
  }

  await db.insert(projectsTable).values([
    {
      slug: "modern-villa",
      titleAr: "فيلا عصرية",
      titleEn: "Modern Villa",
      category: "residential",
      descriptionAr: "فيلا سكنية بتصميم عصري يجمع بين الفخامة والبساطة.",
      descriptionEn: "A residential villa with a modern design blending luxury and simplicity.",
      problemAr: "الحاجة إلى مساحة عائلية مفتوحة مع خصوصية كافية.",
      problemEn: "Need for an open family space with adequate privacy.",
      solutionAr: "استخدام تصميم متعدد المستويات مع حدائق داخلية.",
      solutionEn: "Used a multi-level layout with internal courtyards.",
      area: "650 sqm",
      location: "Riyadh, KSA",
      duration: "8 months",
      roleAr: "التصميم المعماري والإشراف",
      roleEn: "Architectural design & supervision",
      featured: true,
      images: [],
      beforeImages: [],
      afterImages: [],
    },
    {
      slug: "urban-office",
      titleAr: "مكتب حضري",
      titleEn: "Urban Office",
      category: "commercial",
      descriptionAr: "مساحة مكتبية مبتكرة تعزز الإنتاجية والتعاون.",
      descriptionEn: "An innovative office space that boosts productivity and collaboration.",
      problemAr: "مساحة مكتبية قديمة غير فعالة.",
      problemEn: "An outdated, inefficient office layout.",
      solutionAr: "إعادة تصميم شاملة بمفهوم المساحات المفتوحة.",
      solutionEn: "A full redesign using an open-concept layout.",
      area: "1200 sqm",
      location: "Jeddah, KSA",
      duration: "5 months",
      roleAr: "التصميم الداخلي",
      roleEn: "Interior design",
      featured: true,
      images: [],
      beforeImages: [],
      afterImages: [],
    },
  ]);
  console.log("Seeded default projects.");
}

async function main() {
  await seedAdmin();
  await seedSettings();
  await seedSeo();
  await seedServices();
  await seedTestimonials();
  await seedProjects();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
