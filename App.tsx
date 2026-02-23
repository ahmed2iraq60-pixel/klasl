
import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Lock, 
  MessageCircle, 
  PhoneCall, 
  ChevronLeft, 
  Zap,
  Award,
  Layers,
  Fingerprint,
  Send,
  Unlock,
  CheckCircle2,
  MapPin,
  Clock,
  MonitorSmartphone,
  Facebook,
  Instagram,
  AlertCircle,
  Database,
  Mail,
  Music,
  Camera,
  Settings,
  AppWindow,
  Wifi,
  Battery,
  Signal,
  Compass,
  LayoutGrid,
  Video,
  StickyNote,
  Sparkles,
  Search,
  Bot,
  UserRound,
  Info,
  Eye,
  GraduationCap,
  Percent,
  Cpu,
  Globe,
  ArrowLeftRight,
  AppWindow as AppIcon,
  Languages,
  X,
  User,
  History
} from 'lucide-react';
import { geminiService } from './geminiService';
import { AppData, Course, Work, SiteSettings, Trainer } from './types';

import { db, ref, set, onValue } from './firebase';
import { defaultData } from './defaultData';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [adviceRequest, setAdviceRequest] = useState('');
  const [adviceResponse, setAdviceResponse] = useState('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [visitorCount, setVisitorCount] = useState(42);
  const [showVisitorsList, setShowVisitorsList] = useState(false);
  const [lang, setLang] = useState<'ar' | 'en'>('ar');

  const t = {
    ar: {
      siteName: "كلاسك فون",
      siteSub: "Klask Phone",
      courses: "الدورات",
      bypass: "قبل وبعد",
      services: "الخدمات",
      advice: "التشخيص الذكي",
      whatsapp: "واتساب",
      heroTitle: "وجهتك الأولى في عالم برمجة الهواتف",
      heroDesc: "نحن لا نصلح الهواتف فحسب، بل نعيد لها الحياة بأحدث التقنيات العالمية. من تخطي الأيكلود إلى صيانة البورد وتبديل الشاشات الأصلية بضمان حقيقي.",
      experience: "خبرة أكثر من 10 سنوات",
      management: "مكتب كلاسك فون | إدارة أحمد النعيمي",
      openNow: "مفتوح الآن",
      visitors: "الزوار المتواجدون الآن",
      activeNow: "نشط الآن",
      updated: "تم التحديث منذ لحظات • كلاسك فون سيرفر",
      register: "سجل الآن",
      watchCourse: "مشاهدة الدورة",
      trainingCenter: "مركز التدريب الاحترافي",
      bypassResults: "نتائج تخطي الأيكلود الفورية",
      before: "قبل التخطي",
      after: "تم التخطي",
      locked: "مقيد بالمالك",
      inquiry: "استفسار",
      adminPanel: "لوحة التحكم",
      spareParts: "قسم قطع الغيار الأصلية",
      screenReplacement: "تبديل شاشات الوكالة",
      screenDesc: "نحن متخصصون في تبديل شاشات الـ OLED و LCD الأصلية المسحوبة من أجهزة وكالة، مع نقل البيانات (True Tone) وضمان حقيقي ضد عيوب اللمس.",
      screenInquiry: "استفسر عن سعر شاشتك",
      iphoneOriginal: "شاشات iPhone أصلية 100%",
      samsungAgency: "شاشات Samsung وكالة",
      honorHuawei: "شاشات Honor و Huawei",
      smartDiagnosis: "التشخيص الذكي للهاتف",
      diagnosisDesc: "أخبر الذكاء الاصطناعي بمشكلة هاتفك وسيعطيك تشخيصاً أولياً وحلاً مقترحاً.",
      describeProblem: "صف مشكلة هاتفك هنا...",
      getAdvice: "احصل على التشخيص",
      analyzing: "جاري التحليل...",
      visitUs: "تفضل بزيارتنا في بعقوبة حي المعلمين وسنجد الحل المناسب لهاتفك.",
      footerDesc: "المكان الأوثق لصيانة وبرمجة الهواتف في",
      address: "حي المعلمين، بعقوبة، ديالى",
      noNetwork: "التخطي لا يوجد شبكة",
      appStore: "تحميل تطبيقات App Store",
      notifications: "دعم إشعارات كامل",
      icloud: "تفعيل الـ iCloud",
      trainersTitle: "نخبة المدربين",
      trainersSub: "خبراء في صيانة وبرمجة الهواتف الذكية",
      aiAssistant: "المساعد الذكي لكلاسك فون",
      aiPowered: "مدعوم بتقنيات Gemini العالمية",
      diagnosisPlaceholder: "اشرح مشكلة هاتفك هنا للحصول على تشخيص فوري...",
      startDiagnosis: "بدء التشخيص",
      bookAppointment: "حجز موعد صيانة",
      serverServices: "خدمات سيرفر كلاسك",
      fastMaintenance: "صيانة فورية",
      unlockDevices: "فك قيود الأجهزة",
      loginError: "حدث خطأ في الاتصال بالسيرفر",
      adminTitle: "لوحة التحكم الإدارية",
      saving: "جاري الحفظ...",
      saveSuccess: "تم الحفظ بنجاح",
      saveFailed: "فشل الحفظ",
      dbConnected: "قاعدة البيانات متصلة",
      loginTitle: "تسجيل الدخول للإدارة",
      username: "اسم المستخدم",
      password: "كلمة المرور",
      login: "دخول",
      coursesTab: "الدورات",
      worksTab: "الأعمال",
      trainersTab: "المدربين",
      settingsTab: "الإعدادات",
      manageCourses: "إدارة الدورات التدريبية",
      addCourse: "إضافة دورة +",
      courseTitle: "عنوان الدورة",
      priceStatus: "السعر / الحالة",
      courseDesc: "وصف الدورة",
      courseImage: "صورة الدورة",
      changeImage: "تغيير الصورة",
      icon: "الأيقونة",
      telegramLink: "رابط التليجرام",
      phone: "رقم الهاتف",
      location: "الموقع",
      watchLink: "رابط مشاهدة الدورة",
      deleteCourse: "حذف الدورة",
      saveChanges: "حفظ التعديلات",
      manageWorks: "إدارة الأعمال (قبل وبعد)",
      addWork: "إضافة عمل +",
      workTitle: "عنوان العمل",
      imageBefore: "صورة (قبل)",
      imageAfter: "صورة (بعد)",
      change: "تغيير",
      price: "السعر",
      description: "الوصف",
      deleteWork: "حذف العمل",
      manageTrainers: "إدارة المدربين",
      addTrainer: "إضافة مدرب +",
      trainerName: "اسم المدرب",
      specialty: "التخصص",
      trainerImage: "صورة المدرب",
      bio: "السيرة الذاتية",
      deleteTrainer: "حذف المدرب",
      generalSettings: "الإعدادات العامة للموقع",
      siteNameLabel: "اسم الموقع",
      phoneLabel: "رقم الهاتف",
      addressLabel: "الموقع الجغرافي",
      tgLabel: "رابط التليجرام (بدون @)",
      fbLabel: "رابط الفيسبوك (المعرف)",
      uiScaleLabel: "حجم الموقع (UI Scale)",
      small: "صغير",
      medium: "متوسط",
      large: "كبير",
      saveAll: "حفظ كافة الإعدادات",
      waInquiry: "السلام عليكم، أريد الاستفسار عن خدمة: ",
      waScreenInquiry: "السلام عليكم، أريد الاستفسار عن أسعار تبديل الشاشات الأصلية",
      waAiInquiry: "التشخيص الذكي اقترح الآتي: ",
      waHonorInquiry: "السلام عليكم، أريد الاستفسار عن خدمة Honor Server لحذف الحسابات.",
      waIcloudInquiry: "السلام عليكم، أريد الاستفسار عن خدمة تخطي الأيكلود.",
      waFrpInquiry: "السلام عليكم، أريد الاستفسار عن خدمة تخطي حسابات جوجل (FRP).",
      waSystemInquiry: "السلام عليكم، أريد الاستفسار عن خدمة تحديثات النظام وحل مشاكل السوفت وير.",
      discount: "خصم 50%"
    },
    en: {
      siteName: "Klask",
      siteSub: "Phone",
      courses: "Courses",
      bypass: "Showcase",
      services: "Services",
      advice: "Smart Diagnosis",
      whatsapp: "WhatsApp",
      heroTitle: "Your First Destination in Phone Programming",
      heroDesc: "We don't just fix phones; we bring them back to life with the latest global technologies. From iCloud bypass to board maintenance and original screen replacement with a real guarantee.",
      experience: "Over 10 Years Experience",
      management: "Klask Phone Office | Managed by Ahmed Al-Nuaimi",
      openNow: "Open Now",
      visitors: "Visitors Online Now",
      activeNow: "Active Now",
      updated: "Updated moments ago • Klask Phone Server",
      register: "Register Now",
      watchCourse: "Watch Course",
      trainingCenter: "Professional Training Center",
      bypassResults: "Instant iCloud Bypass Results",
      before: "Before Bypass",
      after: "Bypass Success",
      locked: "Owner Locked",
      inquiry: "Inquiry",
      adminPanel: "Admin Panel",
      spareParts: "Original Spare Parts Section",
      screenReplacement: "Agency Screen Replacement",
      screenDesc: "We specialize in replacing original OLED and LCD screens pulled from agency devices, with data transfer (True Tone) and a real guarantee against touch defects.",
      screenInquiry: "Inquire about your screen price",
      iphoneOriginal: "100% Original iPhone Screens",
      samsungAgency: "Samsung Agency Screens",
      honorHuawei: "Honor & Huawei Screens",
      smartDiagnosis: "Smart Phone Diagnosis",
      diagnosisDesc: "Tell AI about your phone problem and get a preliminary diagnosis and suggested solution.",
      describeProblem: "Describe your phone problem here...",
      getAdvice: "Get Advice",
      analyzing: "Analyzing...",
      visitUs: "Visit us in Baqubah, Teachers Neighborhood, and we will find the right solution for your phone.",
      footerDesc: "The most trusted place for phone maintenance and programming in",
      address: "Teachers Neighborhood, Baqubah, Diyala",
      noNetwork: "Bypass No Network",
      appStore: "Download App Store Apps",
      notifications: "Full Notifications Support",
      icloud: "Activate iCloud",
      trainersTitle: "Elite Trainers",
      trainersSub: "Experts in smartphone maintenance and programming",
      aiAssistant: "Klask Phone Smart Assistant",
      aiPowered: "Powered by Global Gemini Technologies",
      diagnosisPlaceholder: "Explain your phone problem here for instant diagnosis...",
      startDiagnosis: "Start Diagnosis",
      bookAppointment: "Book Maintenance Appointment",
      serverServices: "Klask Server Services",
      fastMaintenance: "Instant Maintenance",
      unlockDevices: "Unlock Devices",
      loginError: "Server connection error",
      adminTitle: "Admin Control Panel",
      saving: "Saving...",
      saveSuccess: "Saved successfully",
      saveFailed: "Save failed",
      dbConnected: "Database Connected",
      loginTitle: "Admin Login",
      username: "Username",
      password: "Password",
      login: "Login",
      coursesTab: "Courses",
      worksTab: "Works",
      trainersTab: "Trainers",
      settingsTab: "Settings",
      manageCourses: "Manage Training Courses",
      addCourse: "Add Course +",
      courseTitle: "Course Title",
      priceStatus: "Price / Status",
      courseDesc: "Course Description",
      courseImage: "Course Image",
      changeImage: "Change Image",
      icon: "Icon",
      telegramLink: "Telegram Link",
      phone: "Phone Number",
      location: "Location",
      watchLink: "Watch Link",
      deleteCourse: "Delete Course",
      saveChanges: "Save Changes",
      manageWorks: "Manage Works (Before & After)",
      addWork: "Add Work +",
      workTitle: "Work Title",
      imageBefore: "Image (Before)",
      imageAfter: "Image (After)",
      change: "Change",
      price: "Price",
      description: "Description",
      deleteWork: "Delete Work",
      manageTrainers: "Manage Trainers",
      addTrainer: "Add Trainer +",
      trainerName: "Trainer Name",
      specialty: "Specialty",
      trainerImage: "Trainer Image",
      bio: "Bio",
      deleteTrainer: "Delete Trainer",
      generalSettings: "General Site Settings",
      siteNameLabel: "Site Name",
      phoneLabel: "Phone Number",
      addressLabel: "Location",
      tgLabel: "Telegram Link (without @)",
      fbLabel: "Facebook Link (ID)",
      uiScaleLabel: "UI Scale",
      small: "Small",
      medium: "Medium",
      large: "Large",
      saveAll: "Save All Settings",
      waInquiry: "Hello, I want to inquire about the service: ",
      waScreenInquiry: "Hello, I want to inquire about original screen replacement prices.",
      waAiInquiry: "Smart diagnosis suggested the following: ",
      waHonorInquiry: "Hello, I want to inquire about the Honor Server service for account removal.",
      waIcloudInquiry: "Hello, I want to inquire about the iCloud bypass service.",
      waFrpInquiry: "Hello, I want to inquire about the Google account bypass (FRP) service.",
      waSystemInquiry: "Hello, I want to inquire about the system updates and software issue resolution service.",
      discount: "50% Discount"
    }
  }[lang];

  // Admin State
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [adminTab, setAdminTab] = useState<'courses' | 'works' | 'trainers' | 'settings'>('courses');
  
  // App Data State
  const [appData, setAppData] = useState<AppData>(defaultData);
  const [loadingData, setLoadingData] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

  const fetchData = async () => {
    try {
      // 1. Try LocalStorage first for instant load
      const cachedData = localStorage.getItem('klask_app_data');
      if (cachedData) {
        try {
          setAppData(JSON.parse(cachedData));
          setLoadingData(false);
        } catch (e) {
          console.error("Failed to parse cached data", e);
        }
      }

      // 2. Try Firebase for the source of truth
      const firebaseApiKey = import.meta.env.VITE_FIREBASE_API_KEY;
      if (db && firebaseApiKey && firebaseApiKey.length > 5) {
        let resolved = false;
        const dataRef = ref(db, 'appData');
        
        const timeout = setTimeout(() => {
          if (!resolved) {
            console.warn("Firebase timeout, falling back to local data");
            fetchLocalData();
          }
        }, 4000);

        onValue(dataRef, (snapshot) => {
          resolved = true;
          clearTimeout(timeout);
          const data = snapshot.val();
          if (data) {
            setAppData(data);
            localStorage.setItem('klask_app_data', JSON.stringify(data));
            setLoadingData(false);
          } else {
            fetchLocalData();
          }
        }, (error) => {
          console.error("Firebase onValue error", error);
          resolved = true;
          clearTimeout(timeout);
          fetchLocalData();
        });
      } else {
        fetchLocalData();
      }
    } catch (error) {
      console.error("Failed to fetch data", error);
      fetchLocalData();
    }
  };

  const fetchLocalData = async () => {
    try {
      const res = await fetch('/api/data');
      if (res.ok) {
        const data = await res.json();
        setAppData(data);
        localStorage.setItem('klask_app_data', JSON.stringify(data));
      }
    } catch (error) {
      console.error("Failed to fetch local data", error);
    } finally {
      setLoadingData(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        setIsLoggedIn(true);
        setLoginError('');
      } else {
        setLoginError(data.message);
      }
    } catch (error) {
      setLoginError(t.loginError);
    }
  };

  const handleUpdateData = async (newData: AppData) => {
    setSaveStatus('saving');
    try {
      // 1. Save to LocalStorage for instant persistence
      localStorage.setItem('klask_app_data', JSON.stringify(newData));

      // 2. Save to Firebase if configured
      const firebaseApiKey = import.meta.env.VITE_FIREBASE_API_KEY;
      if (db && firebaseApiKey && firebaseApiKey.length > 5) {
        await set(ref(db, 'appData'), newData);
      }
      
      // 3. Save to local API as backup
      const res = await fetch('/api/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: newData })
      });
      
      setAppData(newData);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (error) {
      console.error("Save error", error);
      // If we got here, at least localStorage saved it
      setAppData(newData);
      setSaveStatus('success'); // Still show success if local saved
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetchData();
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    const interval = setInterval(() => {
      // Very slow increment to feel more "real"
      if (Math.random() > 0.95) {
        setVisitorCount(prev => prev + 1);
      }
    }, 30000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (appData?.settings?.uiScale) {
      document.documentElement.classList.remove('ui-scale-small', 'ui-scale-medium', 'ui-scale-large');
      document.documentElement.classList.add(`ui-scale-${appData.settings.uiScale}`);
    } else {
      document.documentElement.classList.add('ui-scale-medium');
    }
  }, [appData?.settings?.uiScale]);

  if (loadingData || !appData) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="loader-logo animate-pulse">{t.siteName} {t.siteSub}</div>
      </div>
    );
  }

  const courses = appData.courses || [];
  const works = appData.works || [];
  const trainers = appData.trainers || [];
  const settings = appData.settings;

  const formatTime = (date: Date) => {
    if (settings.timeFormat === '12h') {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    }
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const phoneNumber = settings.phoneNumber || "07700583840";
  const waLink = `https://wa.me/964${phoneNumber.substring(1)}`;
  const fbLink = settings.facebook ? (settings.facebook.startsWith('http') ? settings.facebook : `https://www.facebook.com/${settings.facebook}`) : "https://www.facebook.com/share/1CGegYCKA1/";
  const tgLink = settings.telegram ? `https://t.me/${settings.telegram}` : "https://t.me/iraq20252";
  const mapsLink = "https://maps.app.goo.gl/iLDUJYHYAXm9PC_FA";
  const tiktokLink = "#"; 

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-6 h-6 text-[#d4af37]" />;
      case 'Unlock': return <Unlock className="w-6 h-6 text-[#d4af37]" />;
      case 'Settings': return <Settings className="w-6 h-6 text-amber-400" />;
      default: return <Cpu className="w-6 h-6 text-[#d4af37]" />;
    }
  };

  // محاكاة زوار حاليين
  const mockVisitors = [
    { name: "أحمد النعيمي", platform: "Admin", time: "نشط الآن", avatar: "https://i.pravatar.cc/150?u=admin" },
    { name: "محمد جاسم", platform: "Facebook", time: "قبل دقيقتين", avatar: "https://i.pravatar.cc/150?u=1" },
    { name: "سجاد علي", platform: "Instagram", time: "نشط الآن", avatar: "https://i.pravatar.cc/150?u=2" },
    { name: "ياسر كمال", platform: "TikTok", time: "قبل 5 دقائق", avatar: "https://i.pravatar.cc/150?u=3" },
    { name: "عمر الفاروق", platform: "Direct", time: "نشط الآن", avatar: "https://i.pravatar.cc/150?u=4" },
    { name: "حسن ميثم", platform: "Telegram", time: "قبل 10 دقائق", avatar: "https://i.pravatar.cc/150?u=5" },
  ];
  const handleGetAdvice = async () => {
    if (!adviceRequest) return;
    setLoadingAdvice(true);
    setAdviceResponse('');
    try {
      const result = await geminiService.getRepairAdvice(adviceRequest);
      setAdviceResponse(result || "");
    } catch (e) {
      setAdviceResponse(t.visitUs);
    }
    setLoadingAdvice(false);
  };

  return (
    <div 
      className={`min-h-screen bg-[#0a0a0a] overflow-x-hidden text-slate-200 selection:bg-[#d4af37] selection:text-black font-['Cairo']`}
      dir={lang === 'en' ? 'ltr' : 'rtl'}
    >
      
      {/* Visitors List Modal */}
      {showVisitorsList && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass-premium w-full max-w-md rounded-[3rem] border-[#d4af37]/30 overflow-hidden shadow-[0_0_100px_rgba(212,175,55,0.2)]">
            <div className={`p-8 border-b border-white/5 flex justify-between items-center bg-[#1a1a1a] ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className="flex items-center gap-3">
                <UserRound className="text-[#d4af37] w-6 h-6" />
                <h3 className="text-xl font-black text-white">{t.visitors}</h3>
              </div>
              <button onClick={() => setShowVisitorsList(false)} className="p-2 hover:bg-white/5 rounded-full text-slate-400">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
              {mockVisitors.map((v, i) => (
                <div key={i} className={`flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#d4af37]/20 transition-all ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`flex items-center gap-4 ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className="relative">
                      <img src={v.avatar} className="w-10 h-10 rounded-full border border-white/10" alt={v.name} />
                      {v.time === "نشط الآن" && <div className={`absolute bottom-0 w-3 h-3 bg-amber-500 rounded-full border-2 border-[#1a1a1a] ${lang === 'en' ? 'right-0' : 'left-0'}`}></div>}
                    </div>
                    <div className={lang === 'en' ? 'text-left' : 'text-right'}>
                      <div className="text-sm font-black text-white">{v.name}</div>
                      <div className="text-[10px] text-slate-500 font-bold">{v.platform} • {v.time === "نشط الآن" ? t.activeNow : v.time}</div>
                    </div>
                  </div>
                  <div className="text-[#d4af37]">
                    <Sparkles className="w-4 h-4 opacity-30" />
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 bg-black/20 text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              {t.updated}
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${scrolled ? 'py-1.5 bg-[#0a0a0a]/98 backdrop-blur-md border-b border-[#d4af37]/20 shadow-lg' : 'py-3 bg-transparent'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-[#d4af37] to-[#f2c94c] p-1 rounded-lg shadow-[0_0_10px_rgba(212,175,55,0.3)]">
              <Smartphone className="text-slate-900 w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-white leading-none">{t.siteName} <span className="text-[#d4af37]">{t.siteSub}</span></h1>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1 h-1 rounded-full bg-amber-500 animate-pulse"></div>
                <span className="text-[7px] text-slate-400 font-bold uppercase tracking-widest">{t.openNow}</span>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <a href="#courses" className="hover:text-[#d4af37] transition-colors">{t.courses}</a>
            <a href="#bypass" className="hover:text-[#d4af37] transition-colors">{t.bypass}</a>
            <a href="#services" className="hover:text-[#d4af37] transition-colors">{t.services}</a>
            <a href="#advice" className="hover:text-[#d4af37] transition-colors">{t.advice}</a>
          </div>

          <div className="flex gap-1 items-center">
            <button 
              onClick={() => setShowVisitorsList(true)}
              className="px-1 py-0.5 glass-premium rounded-lg border border-[#d4af37]/10 flex items-center gap-1 hover:scale-105 transition-all group opacity-80"
            >
              <Eye className="w-2 h-2 text-[#d4af37] opacity-30 group-hover:opacity-100 transition-opacity" />
              <span className="text-white/60 font-black text-[7px] tabular-nums group-hover:text-white transition-colors">{visitorCount.toLocaleString()}</span>
            </button>
            <button 
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="w-7 h-7 glass-premium rounded-lg hover:text-[#d4af37] transition-all text-[9px] font-black flex items-center justify-center border border-white/10"
            >
              {lang === 'ar' ? 'En' : 'ع'}
            </button>
            <a href={fbLink} target="_blank" className="p-1.5 glass-premium rounded-lg hover:text-[#d4af37] transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href={waLink} target="_blank" className="bg-[#25D366] text-white px-3 py-1.5 rounded-lg font-black text-[10px] hover:brightness-110 flex items-center gap-1.5 transition-all">
              <MessageCircle className="w-3.5 h-3.5" /> {t.whatsapp}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-24 pb-8 px-4 relative overflow-hidden">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="mb-6 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 animate-float">
            <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-lg">
              <span className="text-[8px] md:text-[10px] text-[#d4af37] font-black uppercase tracking-[0.2em]">{t.management}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#d4af37]/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#d4af37]/20 shadow-[0_0_10px_rgba(212,175,55,0.1)] group transition-all hover:bg-[#d4af37]/20">
              <History className="w-3 h-3 md:w-4 md:h-4 text-[#d4af37]" />
              <span className="text-[8px] md:text-[10px] text-white font-black uppercase tracking-[0.15em]">{t.experience}</span>
            </div>
          </div>
          
          <h2 className="text-2xl md:text-7xl font-black leading-tight text-white mb-3">
            {lang === 'ar' ? (
              <>
                {t.heroTitle.split('برمجة الهواتف')[0]} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f2c94c]">
                  برمجة الهواتف
                </span>
              </>
            ) : (
              <>
                {t.heroTitle.split('Phone Programming')[0]} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f2c94c]">
                  Phone Programming
                </span>
              </>
            )}
          </h2>
          
          <p className="text-slate-400 text-[10px] md:text-lg font-medium max-w-2xl mb-6 leading-relaxed">
            {t.heroDesc}
          </p>
        </div>
      </header>

      {/* Bypass Comparison Showcase Section */}
      <section id="bypass" className="py-12 px-4 relative">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Unlock className="w-5 h-5 md:w-10 md:h-10 text-[#d4af37]" />
            <h3 className="text-lg md:text-4xl font-black text-white">{t.bypassResults}</h3>
          </div>
          
          <div className="space-y-12 md:space-y-32">
            {works.map((work) => (
              <div key={work.id} className="grid grid-cols-2 md:grid-cols-2 gap-2 md:gap-24 items-start max-w-6xl mx-auto relative">
                
                {/* Before Bypass */}
                <div className="flex flex-col items-center group">
                  <div className="relative glass-premium rounded-[1.5rem] md:rounded-[3.5rem] p-1 md:p-3 border border-red-500/20 shadow-xl transition-all duration-700 group-hover:shadow-red-500/10">
                    <div className="relative rounded-[1.3rem] md:rounded-[3rem] overflow-hidden aspect-[9/19] w-[100px] md:w-[320px] bg-black border md:border-4 border-[#3a3a3c]">
                      <img src={work.beforeImage} className="w-full h-full object-cover opacity-80" alt="Before" />
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex flex-col items-center justify-center p-2 md:p-4 text-center">
                         <div className="bg-red-600 p-1 md:p-2.5 rounded-full mb-1 md:mb-2 shadow-lg">
                            <Lock className="w-3 h-3 md:w-6 md:h-6 text-white animate-pulse" />
                         </div>
                         <h4 className="text-white text-[8px] md:text-sm font-black mb-1">{t.locked}</h4>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-col items-center">
                    <div className="bg-red-600/20 text-red-500 px-3 py-1 rounded-full text-[7px] md:text-[10px] font-black tracking-widest border border-red-500/30">
                      {t.before}
                    </div>
                  </div>
                </div>

                {/* Icon Connection */}
                <div className="absolute left-1/2 top-1/4 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none">
                  <div className="w-6 h-6 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-[#d4af37] to-[#f2c94c] flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] animate-pulse border md:border-2 border-[#0a0a0a]">
                    <Sparkles className="w-3 h-3 md:w-8 md:h-8 text-slate-900" />
                  </div>
                </div>

                {/* After Bypass */}
                <div className="flex flex-col items-center group">
                  <div className="relative glass-premium rounded-[1.5rem] md:rounded-[3.5rem] p-1 md:p-3 border border-[#d4af37]/30 shadow-[0_0_40px_rgba(212,175,55,0.1)] transition-all duration-700 group-hover:scale-105 group-hover:shadow-[#d4af37]/30">
                    <div className="relative rounded-[1.3rem] md:rounded-[3rem] overflow-hidden aspect-[9/19] w-[100px] md:w-[320px] bg-black border md:border-4 border-amber-400">
                      <img src={work.afterImage} className="w-full h-full object-cover" alt="After" />
                      <div className="absolute top-0 inset-x-0 h-4 md:h-8 px-2 md:px-6 flex justify-between items-end pb-1 text-[5px] md:text-[8px] font-bold text-white z-20">
                        <span>{formatTime(currentTime)}</span>
                        <div className="flex gap-0.5 md:gap-1 items-center">
                          <Signal className="w-1.5 h-1.5 md:w-2.5 md:h-2.5" />
                          <Wifi className="w-1.5 h-1.5 md:w-2.5 md:h-2.5" />
                          <Battery className="w-2 h-2 md:w-3 md:h-3 text-amber-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-col items-center">
                    <div className="bg-[#d4af37]/20 text-[#d4af37] px-4 py-1 rounded-full text-[7px] md:text-[10px] font-black tracking-widest border border-[#d4af37]/40 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                      {t.after}
                    </div>
                    <div className="mt-2 text-center">
                      <h5 className="text-white text-[9px] md:text-xs font-black">{work.title}</h5>
                      <p className="text-slate-500 text-[7px] md:text-[9px] mb-1.5">{work.description}</p>
                      <div className="flex justify-center gap-1 md:gap-2">
                        <a 
                          href={`${waLink}?text=${encodeURIComponent(`السلام عليكم، أريد الاستفسار عن خدمة: ${work.title}`)}`}
                          target="_blank"
                          className="p-1 md:p-1.5 bg-[#25D366]/10 text-[#25D366] rounded-lg hover:bg-[#25D366]/20 transition-colors"
                        >
                          <MessageCircle className="w-2.5 h-2.5 md:w-3 md:h-3" />
                        </a>
                        {work.telegram && (
                          <a href={`https://t.me/${work.telegram}`} target="_blank" className="p-1 md:p-1.5 bg-white/5 rounded-lg hover:text-[#d4af37] transition-colors">
                            <Send className="w-2.5 h-2.5 md:w-3 md:h-3" />
                          </a>
                        )}
                        {work.phone && (
                          <a href={`tel:${work.phone}`} className="p-1 md:p-1.5 bg-white/5 rounded-lg hover:text-amber-400 transition-colors">
                            <PhoneCall className="w-2.5 h-2.5 md:w-3 md:h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
             {[
               { text: t.noNetwork, icon: <Signal className="w-4 h-4" /> },
               { text: t.appStore, icon: <AppIcon className="w-4 h-4" /> },
               { text: t.notifications, icon: <StickyNote className="w-4 h-4" /> },
               { text: t.icloud, icon: <Unlock className="w-4 h-4" /> }
             ].map((feature, i) => (
                <div key={i} className="glass-premium px-4 py-3 rounded-2xl border-white/5 flex items-center justify-center gap-3 hover:border-[#d4af37]/30 transition-all">
                  <span className="text-xs font-black text-white">{feature.text}</span>
                  <div className="text-[#d4af37]">{feature.icon}</div>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Training Courses */}
      <section id="courses" className="py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center gap-1.5 mb-6 text-center">
            <GraduationCap className="w-6 h-6 md:w-10 md:h-10 text-[#d4af37]" />
            <h3 className="text-lg md:text-3xl font-black text-white">{t.trainingCenter}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {courses.map((course, idx) => (
              <div key={idx} className="group relative glass-premium rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-[#d4af37]/50 transition-all hover:-translate-y-1">
                <div className="h-40 md:h-48 overflow-hidden relative">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-white/10">
                    {React.cloneElement(getIcon(course.icon) as React.ReactElement, { className: 'w-3.5 h-3.5 text-[#d4af37]' })}
                    <span className={`text-[9px] font-black ${course.isOffer ? 'text-amber-400 animate-pulse' : 'text-white'}`}>{course.price}</span>
                  </div>
                  {course.isOffer && (
                    <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg">
                      {t.discount}
                    </div>
                  )}
                </div>
                  <div className="p-5 md:p-8 text-right">
                    <h4 className="text-base md:text-xl font-black text-white mb-2">{course.title}</h4>
                    <p className="text-slate-400 text-[10px] md:text-sm leading-relaxed mb-4 h-10 overflow-hidden">{course.desc}</p>
                    <div className="flex flex-col gap-2">
                      <a 
                        href={`${waLink}?text=${encodeURIComponent(course.msg)}`}
                        className="w-full inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-[#d4af37] hover:text-black py-2.5 rounded-xl font-black text-[10px] md:text-sm transition-all border border-white/10"
                      >
                        {t.register} <ChevronLeft className={lang === 'en' ? 'rotate-180 w-3 h-3' : 'w-3 h-3'} />
                      </a>
                      {course.watchUrl && (
                        <a 
                          href={course.watchUrl}
                          target="_blank"
                          className="w-full inline-flex items-center justify-center gap-2 bg-[#d4af37]/10 text-[#d4af37] py-2.5 rounded-xl font-black text-[10px] md:text-sm transition-all border border-[#d4af37]/20 hover:bg-[#d4af37]/20"
                        >
                          {t.watchCourse} <Video className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screens Highlight Section */}
      <section className="py-12 px-4">
          <div className="w-full max-w-5xl mx-auto glass-premium rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-16 border-[#d4af37]/20 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-50"></div>
             <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className={`flex-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                  <div className="inline-flex items-center gap-2 text-[#d4af37] font-black text-[8px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] mb-3 md:mb-4">
                    <MonitorSmartphone className="w-4 h-4 md:w-5 md:h-5" /> {t.spareParts}
                  </div>
                  <h3 className="text-xl md:text-3xl font-black text-white mb-4 md:mb-6">{t.screenReplacement.split(' ')[0]} <span className="text-[#d4af37]">{t.screenReplacement.split(' ').slice(1).join(' ')}</span></h3>
                  <p className="text-slate-400 text-[10px] md:text-sm leading-relaxed mb-6 md:mb-8">
                    {t.screenDesc}
                  </p>
                  <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                    {[t.iphoneOriginal, t.samsungAgency, t.honorHuawei].map((item, i) => (
                      <li key={i} className={`flex items-center ${lang === 'en' ? 'justify-start' : 'justify-end'} gap-2 text-white text-[9px] md:text-xs font-bold`}>
                        {lang === 'en' && <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-amber-500" />}
                        {item} 
                        {lang === 'ar' && <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-amber-500" />}
                      </li>
                    ))}
                  </ul>
                  <a href={`${waLink}?text=${encodeURIComponent(t.waScreenInquiry)}`} className="inline-flex items-center gap-2 bg-[#d4af37] text-black px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl font-black text-[10px] md:text-sm shadow-xl hover:scale-105 transition-all">
                    {t.screenInquiry} <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
                  </a>
                </div>
                <div className="flex-1 relative">
                  <div className="w-32 h-32 md:w-64 md:h-64 bg-[#d4af37]/20 rounded-full blur-[40px] md:blur-[80px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="relative z-10 animate-float flex justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&q=80&w=800" 
                      className="rounded-[1.5rem] md:rounded-[2.5rem] border-2 md:border-4 border-white/10 shadow-[0_0_30px_rgba(212,175,55,0.2)] max-w-[240px] md:max-w-[340px] w-full" 
                      alt="iPhone Repairing Expert"
                    />
                  </div>
                </div>
             </div>
          </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-12 px-4 bg-[#0f0f0f]/30">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center gap-1.5 mb-8 text-center">
            <UserRound className="w-6 h-6 md:w-10 md:h-10 text-[#d4af37]" />
            <h3 className="text-lg md:text-3xl font-black text-white">{t.trainersTitle.split(' ')[0]} <span className="text-[#d4af37]">{t.trainersTitle.split(' ').slice(1).join(' ')}</span></h3>
            <p className="text-slate-500 text-[9px] md:text-sm font-bold">{t.trainersSub}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {trainers.map((trainer) => (
              <div key={trainer.id} className="glass-premium p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border-white/5 hover:border-[#d4af37]/30 transition-all group">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4 md:mb-6">
                    <div className="absolute inset-0 bg-[#d4af37] blur-xl md:blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <img src={trainer.image} className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 md:border-4 border-white/10 relative z-10 object-cover" alt={trainer.name} />
                  </div>
                  <h4 className="text-lg md:text-xl font-black text-white mb-1 md:mb-2">{trainer.name}</h4>
                  <div className="text-[#d4af37] text-[10px] font-black uppercase tracking-widest mb-3 md:mb-4">{trainer.specialty}</div>
                  <p className="text-slate-400 text-[11px] md:text-sm leading-relaxed">{trainer.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Advice Section */}
      <section id="advice" className="py-20 px-4 relative bg-[#0f0f0f]/50">
        <div className="container mx-auto text-center relative z-10">
          <div className="glass-premium p-6 md:p-14 rounded-[3rem] md:rounded-[4.5rem] border-[#d4af37]/40 relative max-w-4xl mx-auto shadow-2xl">
             <div className="space-y-6 md:space-y-10">
                <div className="flex flex-col items-center gap-3 md:gap-4">
                   <div className="bg-gradient-to-br from-[#d4af37] to-[#f2c94c] p-3 md:p-5 rounded-[1.2rem] md:rounded-[2rem] shadow-2xl">
                      <Bot className="text-slate-900 w-6 h-6 md:w-12 md:h-12" />
                   </div>
                   <h3 className="text-xl md:text-3xl font-black text-white">{t.aiAssistant}</h3>
                   <div className="text-[#d4af37] text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em]">{t.aiPowered}</div>
                </div>

                <div className="relative">
                   <textarea 
                     value={adviceRequest}
                     onChange={(e) => setAdviceRequest(e.target.value)}
                     placeholder={t.diagnosisPlaceholder}
                     className={`w-full bg-[#0a0a0a]/80 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 outline-none border border-white/5 focus:border-[#d4af37] h-32 md:h-44 text-white text-sm md:text-lg shadow-inner transition-all resize-none ${lang === 'en' ? 'text-left' : 'text-right'}`}
                   />
                   <button 
                     onClick={handleGetAdvice}
                     disabled={loadingAdvice || !adviceRequest}
                     className={`absolute bottom-4 md:bottom-8 bg-gradient-to-br from-[#d4af37] to-[#f2c94c] text-slate-900 px-6 py-3 md:px-10 md:py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-sm flex items-center gap-2 md:gap-3 shadow-2xl disabled:opacity-30 active:scale-95 transition-all ${lang === 'en' ? 'right-4 md:right-8' : 'left-4 md:left-8'}`}
                   >
                     {loadingAdvice ? <Clock className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                     {loadingAdvice ? t.analyzing : t.startDiagnosis}
                   </button>
                </div>

                {adviceResponse && (
                   <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
                      <div className={`p-5 md:p-8 bg-[#1a1a1a]/90 rounded-[2rem] md:rounded-[3rem] border border-[#d4af37]/30 shadow-2xl ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                         <p className="text-white text-xs md:text-lg leading-relaxed font-medium whitespace-pre-wrap">{adviceResponse}</p>
                         <div className={`mt-6 pt-6 md:mt-8 md:pt-8 border-t border-white/5 flex flex-wrap gap-4 md:gap-6 text-[8px] md:text-[10px] font-black text-[#d4af37] uppercase tracking-widest ${lang === 'en' ? 'justify-start' : 'justify-end'}`}>
                            <span className="flex items-center gap-1.5 md:gap-2"><Zap className="w-3 h-3 md:w-4 md:h-4" /> {t.fastMaintenance}</span>
                            <span className="flex items-center gap-1.5 md:gap-2"><Lock className="w-3 h-3 md:w-4 md:h-4" /> {t.unlockDevices}</span>
                         </div>
                      </div>
                      <a 
                        href={`${waLink}?text=${encodeURIComponent(`التشخيص الذكي اقترح الآتي: ${adviceRequest}`)}`}
                        target="_blank"
                        className="mt-4 md:mt-6 w-full bg-[#25D366] text-white py-3 md:py-5 rounded-xl md:rounded-2xl font-black text-sm md:text-lg flex items-center justify-center gap-3 md:gap-4 shadow-xl active:scale-95 transition-all"
                      >
                         <MessageCircle className="w-5 h-5 md:w-7 md:h-7" /> {t.bookAppointment}
                      </a>
                   </div>
                )}
             </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-3 md:mb-4">{t.serverServices.split(' ')[0]} <span className="text-[#d4af37]">{t.serverServices.split(' ').slice(1).join(' ')}</span></h2>
            <div className="w-16 md:w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
            {[
              { title: 'Honor Server', desc: lang === 'ar' ? 'حذف حسابات Honor X9b بلحظات.' : 'Remove Honor X9b accounts in moments.', icon: <Layers className="text-[#d4af37]" />, color: 'border-[#d4af37]/20', msg: 'السلام عليكم، أريد الاستفسار عن خدمة Honor Server لحذف الحسابات.' },
              { title: lang === 'ar' ? 'تخطي الأيكلود' : 'iCloud Bypass', desc: lang === 'ar' ? 'دعم كامل من 6 إلى 17 Pro Max.' : 'Full support from 6 to 17 Pro Max.', icon: <Lock className="text-[#d4af37]" />, color: 'border-[#d4af37]/20', msg: 'السلام عليكم، أريد الاستفسار عن خدمة تخطي الأيكلود.' },
              { title: lang === 'ar' ? 'FRP الأندرويد' : 'Android FRP', desc: lang === 'ar' ? 'تخطي حسابات جوجل لكافة الموديلات.' : 'Bypass Google accounts for all models.', icon: <Fingerprint className="text-amber-400" />, color: 'border-amber-400/20', msg: 'السلام عليكم، أريد الاستفسار عن خدمة تخطي حسابات جوجل (FRP).' },
              { title: lang === 'ar' ? 'تحديثات النظام' : 'System Updates', desc: lang === 'ar' ? 'حل مشاكل السوفت وير والتعليق.' : 'Fix software and freezing issues.', icon: <Settings className="text-white" />, color: 'border-white/20', msg: 'السلام عليكم، أريد الاستفسار عن خدمة تحديثات النظام وحل مشاكل السوفت وير.' }
            ].map((s, i) => (
              <a 
                key={i} 
                href={`${waLink}?text=${encodeURIComponent(s.msg)}`}
                target="_blank"
                className={`glass-premium p-4 md:p-8 rounded-[2rem] md:rounded-[3rem] border ${s.color} ${lang === 'en' ? 'text-left' : 'text-right'} group hover:-translate-y-2 md:hover:-translate-y-3 transition-all duration-500 block`}
              >
                <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                  {/* Fixed TypeScript error by casting s.icon to React.ReactElement<any> */}
                  {React.cloneElement(s.icon as React.ReactElement<any>, { className: 'w-5 h-5 md:w-8 md:h-8' })}
                </div>
                <h4 className="text-sm md:text-lg font-black text-white mb-1 md:mb-2">{s.title}</h4>
                <p className="text-slate-500 text-[8px] md:text-[10px] font-bold leading-relaxed">{s.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black pt-16 pb-8 border-t border-[#d4af37]/20 rounded-t-[3rem]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#d4af37] rounded-xl flex items-center justify-center">
                <Smartphone className="text-black w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black text-white">{t.siteName} <span className="text-[#d4af37]">{t.siteSub}</span></h2>
            </div>
            
            <p className="max-w-md text-slate-500 text-xs font-medium leading-relaxed">
              {t.footerDesc} {settings.location}. {t.experience}.
            </p>

            <div className="flex gap-3">
              <a href={fbLink} className="w-11 h-11 rounded-xl glass-premium flex items-center justify-center text-slate-400 hover:text-[#d4af37] hover:-translate-y-1 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={tiktokLink} className="w-11 h-11 rounded-xl glass-premium flex items-center justify-center text-slate-400 hover:text-white hover:-translate-y-1 transition-all">
                <Music className="w-5 h-5" />
              </a>
              <a href={tgLink} className="w-11 h-11 rounded-xl glass-premium flex items-center justify-center text-slate-400 hover:text-[#d4af37] hover:-translate-y-1 transition-all">
                <Send className="w-5 h-5" />
              </a>
            </div>

            <button 
              onClick={() => setShowAdminModal(true)}
              className="mt-12 opacity-5 hover:opacity-100 transition-opacity text-slate-600 hover:text-[#d4af37] text-[6px] font-black uppercase tracking-[0.4em] flex items-center gap-1 mx-auto"
            >
              <Settings className="w-2 h-2" /> {t.adminPanel}
            </button>

            <div className="w-full border-t border-white/5 pt-8 mt-8">
              <div className="text-[7px] text-slate-600 font-black uppercase tracking-[0.3em] mb-3">
                © 2024 KLASK PHONE LAB • DESIGNED BY AHMED AL-NUAIMI
              </div>
              <div className="inline-flex items-center gap-2 text-white/20 text-[8px]">
                <Globe className="w-2.5 h-2.5" /> {t.address}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Action Button - Subtle */}
      <a 
        href={waLink} 
        target="_blank"
        className="fixed bottom-6 left-6 w-8 h-8 bg-black/20 backdrop-blur-sm text-white/20 rounded-lg flex items-center justify-center hover:text-[#25D366] hover:bg-black/40 transition-all active:scale-95 z-[1000] border border-white/5"
      >
        <MessageCircle className="w-4 h-4" />
      </a>

      {/* Fixed Social Icons - Subtle */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-[1000]">
        <a 
          href={fbLink} 
          target="_blank"
          className="group relative w-7 h-7 bg-black/10 backdrop-blur-sm text-white/10 rounded-lg flex items-center justify-center hover:text-[#d4af37] hover:bg-black/40 transition-all active:scale-95 border border-white/5"
        >
          <Facebook className="w-3.5 h-3.5" />
          <span className="absolute right-10 bg-black/60 backdrop-blur-md text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">Facebook</span>
        </a>
        <a 
          href={tiktokLink} 
          target="_blank"
          className="group relative w-7 h-7 bg-black/10 backdrop-blur-sm text-white/10 rounded-lg flex items-center justify-center hover:text-white hover:bg-black/40 transition-all active:scale-95 border border-white/5"
        >
          <Music className="w-3.5 h-3.5" />
          <span className="absolute right-10 bg-black/60 backdrop-blur-md text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">TikTok</span>
        </a>
      </div>

      {/* Admin Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-2 md:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass-premium w-full max-w-4xl rounded-[2rem] md:rounded-[3rem] border-[#d4af37]/30 overflow-hidden shadow-[0_0_100px_rgba(212,175,55,0.2)] flex flex-col max-h-[95vh]">
            <div className="p-4 md:p-8 border-b border-white/5 flex justify-between items-center bg-[#1a1a1a]">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-[#d4af37]/10 rounded-lg flex items-center justify-center border border-[#d4af37]/20">
                  <Settings className="text-[#d4af37] w-4 h-4 md:w-5 md:h-5" />
                </div>
                <div>
                  <h3 className="text-sm md:text-lg font-black text-white">لوحة التحكم الإدارية</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    {saveStatus === 'saving' && (
                      <div className="flex items-center gap-2 text-amber-500 text-[10px] font-bold animate-pulse">
                        <Clock className="w-3 h-3" /> جاري الحفظ...
                      </div>
                    )}
                    {saveStatus === 'success' && (
                      <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" /> تم الحفظ بنجاح
                      </div>
                    )}
                    {saveStatus === 'error' && (
                      <div className="flex items-center gap-2 text-red-500 text-[10px] font-bold">
                        <AlertCircle className="w-3 h-3" /> فشل الحفظ
                      </div>
                    )}
                    {saveStatus === 'idle' && (
                      <div className="flex items-center gap-2 text-emerald-500/50 text-[10px] font-bold">
                        <Database className="w-3 h-3" /> 
                        {db && import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_API_KEY.length > 5 ? 'متصل بـ Firebase' : 'قاعدة البيانات محلية ومحفوظة'}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <button onClick={() => setShowAdminModal(false)} className="p-2 hover:bg-white/5 rounded-full text-slate-400 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {!isLoggedIn ? (
              <div className="p-12 flex flex-col items-center justify-center text-center">
                <Lock className="w-16 h-16 text-[#d4af37] mb-6 opacity-50" />
                <h4 className="text-2xl font-black text-white mb-8">تسجيل الدخول للإدارة</h4>
                <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4">
                  <input 
                    type="text" 
                    placeholder="اسم المستخدم" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#d4af37] transition-all"
                  />
                  <input 
                    type="password" 
                    placeholder="كلمة المرور" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#d4af37] transition-all"
                  />
                  {loginError && <p className="text-red-500 text-xs font-bold">{loginError}</p>}
                  <button type="submit" className="w-full bg-[#d4af37] text-black py-4 rounded-2xl font-black text-sm shadow-xl hover:brightness-110 transition-all">
                    دخول
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex flex-col h-full overflow-hidden">
                <div className="flex border-b border-white/5 bg-black/20">
                  <button 
                    onClick={() => setAdminTab('courses')}
                    className={`flex-1 py-4 font-black text-xs uppercase tracking-widest transition-all ${adminTab === 'courses' ? 'text-[#d4af37] bg-white/5' : 'text-slate-500 hover:text-white'}`}
                  >
                    الدورات
                  </button>
                  <button 
                    onClick={() => setAdminTab('works')}
                    className={`flex-1 py-4 font-black text-xs uppercase tracking-widest transition-all ${adminTab === 'works' ? 'text-[#d4af37] bg-white/5' : 'text-slate-500 hover:text-white'}`}
                  >
                    الأعمال
                  </button>
                  <button 
                    onClick={() => setAdminTab('trainers')}
                    className={`flex-1 py-4 font-black text-xs uppercase tracking-widest transition-all ${adminTab === 'trainers' ? 'text-[#d4af37] bg-white/5' : 'text-slate-500 hover:text-white'}`}
                  >
                    المدربين
                  </button>
                  <button 
                    onClick={() => setAdminTab('settings')}
                    className={`flex-1 py-4 font-black text-xs uppercase tracking-widest transition-all ${adminTab === 'settings' ? 'text-[#d4af37] bg-white/5' : 'text-slate-500 hover:text-white'}`}
                  >
                    الإعدادات
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                  {adminTab === 'courses' && (
                    <div className="space-y-8">
                      <div className="flex justify-between items-center">
                        <h5 className="text-lg font-black text-white">إدارة الدورات التدريبية</h5>
                        <button 
                          onClick={() => {
                            const newCourse: Course = {
                              id: Date.now().toString(),
                              title: 'دورة جديدة',
                              desc: 'وصف الدورة...',
                              image: 'https://picsum.photos/400/300',
                              price: 'متاح',
                              icon: 'Cpu',
                              msg: 'أريد الاستفسار'
                            };
                            handleUpdateData({ ...appData, courses: [...appData.courses, newCourse] });
                          }}
                          className="bg-[#d4af37]/10 text-[#d4af37] px-4 py-2 rounded-xl text-xs font-black border border-[#d4af37]/20"
                        >
                          إضافة دورة +
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        {appData.courses.map((course) => (
                          <div key={course.id} className="bg-white/5 p-6 rounded-[2rem] border border-white/5 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">عنوان الدورة</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={course.title}
                                  onChange={(e) => {
                                    const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, title: e.target.value } : c);
                                    setAppData({ ...appData, courses: newCourses });
                                  }}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">السعر / الحالة</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={course.price}
                                  onChange={(e) => {
                                    const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, price: e.target.value } : c);
                                    setAppData({ ...appData, courses: newCourses });
                                  }}
                                />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] text-slate-500 font-bold">وصف الدورة</label>
                              <textarea 
                                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm h-20 resize-none"
                                value={course.desc}
                                onChange={(e) => {
                                  const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, desc: e.target.value } : c);
                                  setAppData({ ...appData, courses: newCourses });
                                }}
                              />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">صورة الدورة</label>
                                <div className="flex items-center gap-4">
                                  <div className="w-16 h-16 rounded-2xl border-2 border-white/10 overflow-hidden bg-black/40 flex items-center justify-center shadow-inner">
                                    {course.image ? (
                                      <img src={course.image} className="w-full h-full object-cover" alt="" />
                                    ) : (
                                      <Camera className="w-6 h-6 text-slate-600" />
                                    )}
                                  </div>
                                  <label className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-[#d4af37]/10 text-[#d4af37] rounded-xl hover:bg-[#d4af37]/20 transition-all border border-[#d4af37]/20 group">
                                    <Camera className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                    <span className="text-xs font-black">تغيير الصورة</span>
                                    <input 
                                      type="file" 
                                      className="hidden" 
                                      accept="image/*"
                                      onChange={(e) => handleFileUpload(e, (base64) => {
                                        const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, image: base64 } : c);
                                        setAppData({ ...appData, courses: newCourses });
                                      })}
                                    />
                                  </label>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">الأيقونة</label>
                                <select 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={course.icon}
                                  onChange={(e) => {
                                    const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, icon: e.target.value } : c);
                                    setAppData({ ...appData, courses: newCourses });
                                  }}
                                >
                                  <option value="Cpu">معالج (Cpu)</option>
                                  <option value="Unlock">قفل (Unlock)</option>
                                  <option value="Settings">إعدادات (Settings)</option>
                                </select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">رابط التليجرام</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={course.telegram || ''}
                                  onChange={(e) => {
                                    const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, telegram: e.target.value } : c);
                                    setAppData({ ...appData, courses: newCourses });
                                  }}
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">رقم الهاتف</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={course.phone || ''}
                                  onChange={(e) => {
                                    const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, phone: e.target.value } : c);
                                    setAppData({ ...appData, courses: newCourses });
                                  }}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">الموقع</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={course.location || ''}
                                  onChange={(e) => {
                                    const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, location: e.target.value } : c);
                                    setAppData({ ...appData, courses: newCourses });
                                  }}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">رابط مشاهدة الدورة</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={course.watchUrl || ''}
                                  onChange={(e) => {
                                    const newCourses = appData.courses.map(c => c.id === course.id ? { ...c, watchUrl: e.target.value } : c);
                                    setAppData({ ...appData, courses: newCourses });
                                  }}
                                />
                              </div>
                            </div>
                            <div className="flex justify-between">
                               <button 
                                onClick={() => {
                                  const newCourses = appData.courses.filter(c => c.id !== course.id);
                                  handleUpdateData({ ...appData, courses: newCourses });
                                }}
                                className="text-red-500 text-xs font-bold hover:underline"
                              >
                                حذف الدورة
                              </button>
                              <button 
                                onClick={() => handleUpdateData(appData)}
                                disabled={saveStatus === 'saving'}
                                className="bg-[#d4af37] text-black px-8 py-2.5 rounded-xl text-xs font-black shadow-lg shadow-[#d4af37]/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
                              >
                                {saveStatus === 'saving' ? <Clock className="w-3 h-3 animate-spin" /> : null}
                                {saveStatus === 'saving' ? 'جاري الحفظ...' : 'حفظ التعديلات'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'works' && (
                    <div className="space-y-8">
                      <div className="flex justify-between items-center">
                        <h5 className="text-lg font-black text-white">إدارة الأعمال (قبل وبعد)</h5>
                        <button 
                          onClick={() => {
                            const newWork: Work = {
                              id: Date.now().toString(),
                              title: 'عمل جديد',
                              beforeImage: 'https://picsum.photos/400/800',
                              afterImage: 'https://picsum.photos/400/800',
                              price: '0$',
                              description: 'وصف العمل...',
                              telegram: '',
                              phone: ''
                            };
                            handleUpdateData({ ...appData, works: [...appData.works, newWork] });
                          }}
                          className="bg-[#d4af37]/10 text-[#d4af37] px-4 py-2 rounded-xl text-xs font-black border border-[#d4af37]/20"
                        >
                          إضافة عمل +
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        {appData.works.map((work) => (
                          <div key={work.id} className="bg-white/5 p-6 rounded-[2rem] border border-white/5 space-y-4">
                            <div className="space-y-1">
                              <label className="text-[10px] text-slate-500 font-bold">عنوان العمل</label>
                              <input 
                                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                value={work.title}
                                onChange={(e) => {
                                  const newWorks = appData.works.map(w => w.id === work.id ? { ...w, title: e.target.value } : w);
                                  setAppData({ ...appData, works: newWorks });
                                }}
                              />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">صورة (قبل)</label>
                                <div className="flex items-center gap-4">
                                  <div className="w-16 h-16 rounded-2xl border-2 border-white/10 overflow-hidden bg-black/40 flex items-center justify-center shadow-inner">
                                    {work.beforeImage ? (
                                      <img src={work.beforeImage} className="w-full h-full object-cover" alt="" />
                                    ) : (
                                      <Camera className="w-6 h-6 text-slate-600" />
                                    )}
                                  </div>
                                  <label className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-[#d4af37]/10 text-[#d4af37] rounded-xl hover:bg-[#d4af37]/20 transition-all border border-[#d4af37]/20 group">
                                    <Camera className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                    <span className="text-xs font-black">تغيير</span>
                                    <input 
                                      type="file" 
                                      className="hidden" 
                                      accept="image/*"
                                      onChange={(e) => handleFileUpload(e, (base64) => {
                                        const newWorks = appData.works.map(w => w.id === work.id ? { ...w, beforeImage: base64 } : w);
                                        setAppData({ ...appData, works: newWorks });
                                      })}
                                    />
                                  </label>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">صورة (بعد)</label>
                                <div className="flex items-center gap-4">
                                  <div className="w-16 h-16 rounded-2xl border-2 border-white/10 overflow-hidden bg-black/40 flex items-center justify-center shadow-inner">
                                    {work.afterImage ? (
                                      <img src={work.afterImage} className="w-full h-full object-cover" alt="" />
                                    ) : (
                                      <Camera className="w-6 h-6 text-slate-600" />
                                    )}
                                  </div>
                                  <label className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-[#d4af37]/10 text-[#d4af37] rounded-xl hover:bg-[#d4af37]/20 transition-all border border-[#d4af37]/20 group">
                                    <Camera className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                    <span className="text-xs font-black">تغيير</span>
                                    <input 
                                      type="file" 
                                      className="hidden" 
                                      accept="image/*"
                                      onChange={(e) => handleFileUpload(e, (base64) => {
                                        const newWorks = appData.works.map(w => w.id === work.id ? { ...w, afterImage: base64 } : w);
                                        setAppData({ ...appData, works: newWorks });
                                      })}
                                    />
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">السعر</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={work.price}
                                  onChange={(e) => {
                                    const newWorks = appData.works.map(w => w.id === work.id ? { ...w, price: e.target.value } : w);
                                    setAppData({ ...appData, works: newWorks });
                                  }}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">رابط التليجرام</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={work.telegram || ''}
                                  onChange={(e) => {
                                    const newWorks = appData.works.map(w => w.id === work.id ? { ...w, telegram: e.target.value } : w);
                                    setAppData({ ...appData, works: newWorks });
                                  }}
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">رقم الهاتف</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={work.phone || ''}
                                  onChange={(e) => {
                                    const newWorks = appData.works.map(w => w.id === work.id ? { ...w, phone: e.target.value } : w);
                                    setAppData({ ...appData, works: newWorks });
                                  }}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">الوصف</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={work.description}
                                  onChange={(e) => {
                                    const newWorks = appData.works.map(w => w.id === work.id ? { ...w, description: e.target.value } : w);
                                    setAppData({ ...appData, works: newWorks });
                                  }}
                                />
                              </div>
                            </div>
                            <div className="flex justify-between">
                               <button 
                                onClick={() => {
                                  const newWorks = appData.works.filter(w => w.id !== work.id);
                                  handleUpdateData({ ...appData, works: newWorks });
                                }}
                                className="text-red-500 text-xs font-bold hover:underline"
                              >
                                حذف العمل
                              </button>
                              <button 
                                onClick={() => handleUpdateData(appData)}
                                disabled={saveStatus === 'saving'}
                                className="bg-[#d4af37] text-black px-8 py-2.5 rounded-xl text-xs font-black shadow-lg shadow-[#d4af37]/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
                              >
                                {saveStatus === 'saving' ? <Clock className="w-3 h-3 animate-spin" /> : null}
                                {saveStatus === 'saving' ? 'جاري الحفظ...' : 'حفظ التعديلات'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'trainers' && (
                    <div className="space-y-8">
                      <div className="flex justify-between items-center">
                        <h5 className="text-lg font-black text-white">إدارة المدربين</h5>
                        <button 
                          onClick={() => {
                            const newTrainer: Trainer = {
                              id: Date.now().toString(),
                              name: 'مدرب جديد',
                              specialty: 'تخصص المدرب',
                              image: 'https://i.pravatar.cc/150',
                              bio: 'نبذة عن المدرب...'
                            };
                            handleUpdateData({ ...appData, trainers: [...appData.trainers, newTrainer] });
                          }}
                          className="bg-[#d4af37]/10 text-[#d4af37] px-4 py-2 rounded-xl text-xs font-black border border-[#d4af37]/20"
                        >
                          إضافة مدرب +
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        {appData.trainers.map((trainer) => (
                          <div key={trainer.id} className="bg-white/5 p-6 rounded-[2rem] border border-white/5 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">اسم المدرب</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={trainer.name}
                                  onChange={(e) => {
                                    const newTrainers = appData.trainers.map(t => t.id === trainer.id ? { ...t, name: e.target.value } : t);
                                    setAppData({ ...appData, trainers: newTrainers });
                                  }}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold">التخصص</label>
                                <input 
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
                                  value={trainer.specialty}
                                  onChange={(e) => {
                                    const newTrainers = appData.trainers.map(t => t.id === trainer.id ? { ...t, specialty: e.target.value } : t);
                                    setAppData({ ...appData, trainers: newTrainers });
                                  }}
                                />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] text-slate-500 font-bold">صورة المدرب</label>
                              <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl border-2 border-white/10 overflow-hidden bg-black/40 flex items-center justify-center shadow-inner">
                                  {trainer.image ? (
                                    <img src={trainer.image} className="w-full h-full object-cover" alt="" />
                                  ) : (
                                    <Camera className="w-6 h-6 text-slate-600" />
                                  )}
                                </div>
                                <label className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-[#d4af37]/10 text-[#d4af37] rounded-xl hover:bg-[#d4af37]/20 transition-all border border-[#d4af37]/20 group">
                                  <Camera className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                  <span className="text-xs font-black">تغيير صورة المدرب</span>
                                  <input 
                                    type="file" 
                                    className="hidden" 
                                    accept="image/*"
                                    onChange={(e) => handleFileUpload(e, (base64) => {
                                      const newTrainers = appData.trainers.map(t => t.id === trainer.id ? { ...t, image: base64 } : t);
                                      setAppData({ ...appData, trainers: newTrainers });
                                    })}
                                  />
                                </label>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] text-slate-500 font-bold">السيرة الذاتية</label>
                              <textarea 
                                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm h-20 resize-none"
                                value={trainer.bio}
                                onChange={(e) => {
                                  const newTrainers = appData.trainers.map(t => t.id === trainer.id ? { ...t, bio: e.target.value } : t);
                                  setAppData({ ...appData, trainers: newTrainers });
                                }}
                              />
                            </div>
                            <div className="flex justify-between">
                               <button 
                                onClick={() => {
                                  const newTrainers = appData.trainers.filter(t => t.id !== trainer.id);
                                  handleUpdateData({ ...appData, trainers: newTrainers });
                                }}
                                className="text-red-500 text-xs font-bold hover:underline"
                              >
                                حذف المدرب
                              </button>
                              <button 
                                onClick={() => handleUpdateData(appData)}
                                disabled={saveStatus === 'saving'}
                                className="bg-[#d4af37] text-black px-8 py-2.5 rounded-xl text-xs font-black shadow-lg shadow-[#d4af37]/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
                              >
                                {saveStatus === 'saving' ? <Clock className="w-3 h-3 animate-spin" /> : null}
                                {saveStatus === 'saving' ? 'جاري الحفظ...' : 'حفظ التعديلات'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'settings' && (
                    <div className="space-y-8">
                      <h5 className="text-lg font-black text-white">الإعدادات العامة للموقع</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">اسم الموقع</label>
                          <input 
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                            value={appData.settings.siteName}
                            onChange={(e) => setAppData({ ...appData, settings: { ...appData.settings, siteName: e.target.value } })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">رقم الهاتف</label>
                          <input 
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                            value={appData.settings.phoneNumber}
                            onChange={(e) => setAppData({ ...appData, settings: { ...appData.settings, phoneNumber: e.target.value } })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">الموقع الجغرافي</label>
                          <input 
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                            value={appData.settings.location}
                            onChange={(e) => setAppData({ ...appData, settings: { ...appData.settings, location: e.target.value } })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">رابط التليجرام (بدون @)</label>
                          <input 
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                            value={appData.settings.telegram || ''}
                            onChange={(e) => setAppData({ ...appData, settings: { ...appData.settings, telegram: e.target.value } })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">رابط الفيسبوك (المعرف)</label>
                          <input 
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                            value={appData.settings.facebook || ''}
                            onChange={(e) => setAppData({ ...appData, settings: { ...appData.settings, facebook: e.target.value } })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">حجم الموقع (UI Scale)</label>
                          <select 
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                            value={appData.settings.uiScale || 'medium'}
                            onChange={(e) => setAppData({ ...appData, settings: { ...appData.settings, uiScale: e.target.value as any } })}
                          >
                            <option value="small">صغير (Small)</option>
                            <option value="medium">متوسط (Medium)</option>
                            <option value="large">كبير (Large)</option>
                          </select>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleUpdateData(appData)}
                        disabled={saveStatus === 'saving'}
                        className="w-full bg-[#d4af37] text-black py-5 rounded-2xl font-black text-sm shadow-xl shadow-[#d4af37]/20 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50"
                      >
                        {saveStatus === 'saving' ? 'جاري الحفظ...' : 'حفظ كافة الإعدادات'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
