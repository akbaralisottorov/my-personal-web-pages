import { BlogPost, NavItem, Project, Skill } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Journal', href: '#blog' },
  { label: "Connect", href: '#contact' },
];

// Antigravity/Google inspired pastel palette
export const SKILLS: Skill[] = [
  { name: 'AI Engineering', bg: '#E8F0FE', text: '#1967D2' }, // Blue
  { name: 'Marketing', bg: '#FCE8E6', text: '#C5221F' },     // Red
  { name: 'Web Dev', bg: '#E6F4EA', text: '#137333' },      // Green
  { name: 'Prompting', bg: '#FEF7E0', text: '#EA8600' },    // Yellow
  { name: 'React', bg: '#F3E8FD', text: '#8430CE' },        // Purple
  { name: 'Strategy', bg: '#E8F0FE', text: '#1967D2' },
  { name: 'Innovation', bg: '#FCE8E6', text: '#C5221F' },
  { name: 'Automation', bg: '#E6F4EA', text: '#137333' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "ZenTimer App",
    category: "Productivity",
    description: "Diqqatni jamlash va unumdorlikni oshirish uchun maxsus ilova.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000",
    link: "https://zentimer-app.web.app/"
  },
  {
    id: 2,
    title: "Smart Coach AI",
    category: "AI & Health",
    description: "Sun'iy intellektga asoslangan shaxsiy murabbiy.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000",
    link: "https://smart-coach-ai-2025.web.app/"
  },
  {
    id: 3,
    title: "Marketing Analytics",
    category: "Data & Marketing",
    description: "Marketing kampaniyalarini tahlil qilish platformasi.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 4,
    title: "Personal Portfolio",
    category: "Creative Web",
    description: "O'zligimni va ko'nikmalarimni namoyish etuvchi zamonaviy veb-sahifa.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "AI va Dasturlash: Yangi davr",
    excerpt: "Dasturlashni endi boshlayotganlar uchun Sun'iy Intellekt imkoniyatlari.",
    content: `
      <p>Sun'iy intellekt (AI) dasturlash dunyosini tubdan o'zgartirmoqda. Ilgari yillar davomida o'rganilgan ko'nikmalar endi AI yordamida bir necha soniya ichida amalga oshirilishi mumkin. Biroq, bu dasturchilarning keraksiz bo'lib qolishini anglatmaydi.</p>
      <br/>
      <h3 class="text-2xl font-bold mb-2">Yangi Imkoniyatlar</h3>
      <p>Bugungi kunda dasturchilar kod yozishdan ko'ra, arxitektura va muammolarni hal qilishga ko'proq e'tibor qaratishlari kerak. AI bizga "hamkor" sifatida yordam beradi: kodni optimallashtiradi, xatolarni topadi va hatto testlarni yozadi.</p>
      <br/>
      <h3 class="text-2xl font-bold mb-2">Kelajakdagi Dasturchi</h3>
      <p>Kelajak dasturchisi - bu Prompt Engineering va tizimli fikrlashni birlashtira oladigan mutaxassisdir. Kod yozish sintaksisini bilishdan ko'ra, biznes mantiqini tushunish muhimroq bo'lib bormoqda.</p>
    `,
    date: "15 May",
    readTime: "5 min",
    category: "AI & Tech",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    title: "Marketing va IT simbiozi",
    excerpt: "Nega har bir dasturchi marketing asoslarini bilishi kerak?",
    content: `
      <p>Texnologiya va marketing o'rtasidagi chegara tobora yo'qolib bormoqda. Eng zo'r ilova ham, agar u to'g'ri bozorga olib chiqilmasa, muvaffaqiyatsizlikka uchrashi mumkin. Shu sababli, IT mutaxassislari marketing asoslarini tushunishi shart.</p>
      <br/>
      <h3 class="text-2xl font-bold mb-2">Data-Driven Marketing</h3>
      <p>Bugungi marketing hissiyotlarga emas, balki ma'lumotlarga (Data) asoslanadi. Dasturchilar bu ma'lumotlarni yig'ish, tahlil qilish va vizualizatsiya qilishda asosiy rol o'ynaydilar.</p>
      <br/>
      <h3 class="text-2xl font-bold mb-2">Personalizatsiya</h3>
      <p>Foydalanuvchi tajribasini shaxsiylashtirish - bu marketingning eng yuqori cho'qqisi. Bu esa faqat murakkab algoritmlar va mashinaviy o'qitish (Machine Learning) orqali amalga oshiriladi.</p>
    `,
    date: "10 May",
    readTime: "4 min",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    title: "Samaradorlik sirlari",
    excerpt: "Loyiha ustida ishlashda charchab qolmaslik va fokusni saqlash.",
    content: `
      <p>Ko'p ishla emas, aqlli ishla. Bu shior 21-asrning eng muhim qoidasidir. Samaradorlikni oshirish uchun bir nechta texnikalar mavjud.</p>
      <br/>
      <h3 class="text-2xl font-bold mb-2">Pomodoro Texnikasi</h3>
      <p>25 daqiqa ishlash va 5 daqiqa dam olish. Bu miyaning charchashini oldini oladi va diqqatni bir joyga jamlashga yordam beradi.</p>
      <br/>
      <h3 class="text-2xl font-bold mb-2">Deep Work (Chuqur Ish)</h3>
      <p>Chalg'ituvchi omillarni butunlay yo'qotib, 2-3 soat davomida faqat bitta vazifaga e'tibor qaratish. Bu usul orqali 8 soatlik ishni 3 soatda bajarish mumkin.</p>
    `,
    date: "05 May",
    readTime: "3 min",
    category: "Productivity",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=600"
  }
];

export const HERO_TEXT = {
  greeting: "Hello, I am",
  name: "Akbarali",
  role: "AI & Creative Dev",
  description: "Crafting digital gravity."
};

export const CONTACT_INFO = {
  email: "akbarali@example.com",
  telegram: "@akbarali_dev",
  phone: "+998 90 123 45 67"
};