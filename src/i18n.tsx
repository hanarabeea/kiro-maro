import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

// Add new keys here and use them with t("key") in any component.
const translations = {
  en: {
    "hero.weAreGettingMarried": "We are getting married",
    "hero.explore": "Explore our wedding details",
    "hero.rsvp": "Confirm your attendance",
    "overlay.tapToOpen": "Tap to open",
    "lang.switchTo": "Switch language",
    "count.days": "Days",
    "count.hours": "Hours",
    "count.minutes": "Minutes",
    "count.seconds": "Seconds",
    "count.title": "Countdown",
    "count.subtitle": "To the most special day of our lives",
    "day.title": "Day details",
    "day.subtitle": "Everything you need to know",
    "loc.maps": "Open in Maps",
    "loc.calendar": "Add to calendar",
    "loc.calendarGoogle": "Use Google Calendar instead",
    "loc.calendarApple": "Use Apple Calendar or Outlook instead",
    "dress.title": "Dress Code",
    "dress.desc": "Your best outfit, your best moves, your best excuse to celebrate.",
    "acc.title": "Accommodation",
    "acc.subtitle": "Where to stay",
    "acc.optA": "Option A",
    "acc.optB": "Option B",
    "acc.locA": " Port Andratx · coast, seaside atmosphere",
    "acc.locB": " Inland Mallorca · 10 min from the wedding",
    "acc.aPre": "Type: ",
    "acc.aBold": "Aparthotel",
    "acc.aSuf": " (usually cheaper). There are apartments for 2 and for 4 people.",
    "acc.bPre": "Prettier and ",
    "acc.bBold": "with a pool",
    "tr.title": "Transport",
    "tr.subtitle": "How to get there",
    "tr.before": "We will provide a",
    "tr.bus": "round-trip bus",
    "tr.after": "so you don't have to worry about transportation.",
    "gift.title": "Gifts",
    "gift.subtitle": "A gift with love",
    "gift.desc": "Your presence is our greatest gift. For those who wish to give us a gift, you can do so in the following ways:",
    "gift.envelope": "Envelope",
    "gift.preferred": "preferred",
    "gift.bank": "Bank transfer",
    "credit.madeBy": "Made with love by",
    "credit.rights": "All rights reserved.",
    "photo.caption": "Happily Ever After",
    "rsvp.subtitle": "We hope to have you with us",
    "rsvp.attend": "Will you attend? *",
    "rsvp.yes": "Yes, I will attend",
    "rsvp.no": "No, I can't attend",
    "rsvp.name": "Full name *",
    "names.and": "&",
    "rsvp.namePh": "Your name",
    "rsvp.guests": "Number of guests (including you)",
    "rsvp.message": "Message for the couple (optional)",
    "rsvp.messagePh": "Write a few words...",
    "rsvp.send": "Send confirmation",
    "rsvp.thanks": "Thank you,",
    "rsvp.sentYes": "Your RSVP has been sent. We can't wait to celebrate with you!",
    "rsvp.sentNo": "Your RSVP has been sent. We will miss you!",
    "rsvp.sentMessage": "Your message has been sent to Kiro & Maro too.",
    "rsvp.another": "Send another RSVP",
    "rsvp.sending": "Sending...",
    "rsvp.error": "Your RSVP was not sent. Please check your connection and try again.",
    "rsvp.written": "Written message",
    "rsvp.drawn": "Handwritten message",
    "rsvp.undo": "Undo",
    "rsvp.clear": "Clear",
    "rsvp.penColor": "Pen color",
    "names.first": "Kiro",
    "names.second": "Maro",
    "hero.date": "Saturday, February 6, 2027",
    "church.title": "Wedding Ceremony",
    "church.name": "Saint Mary Church",
    "church.address": "Ard El-Golf, Heliopolis, Cairo",
    "church.time": "Saturday, 4:30 PM",
    "reception.title": "Reception",
    "reception.name": "Triumph Plaza Hotel",
    "reception.hall": "Ramses Hall",
    "reception.address": "Heliopolis, Cairo",
    "reception.time": "Saturday, 6:30 PM",
  },
  ar: {
    "hero.weAreGettingMarried": "نتشرف بدعوتكم لزفافنا",
    "hero.explore": "اكتشفوا تفاصيل زفافنا",
    "hero.rsvp": "أكد حضورك",
    "overlay.tapToOpen": "اضغط للفتح",
    "lang.switchTo": "تغيير اللغة",
    "count.days": "أيام",
    "count.hours": "ساعات",
    "count.minutes": "دقائق",
    "count.seconds": "ثوانٍ",
    "count.title": "العد التنازلي",
    "count.subtitle": "إلى أجمل يوم في حياتنا",
    "day.title": "تفاصيل اليوم",
    "day.subtitle": "كل ما تحتاج إلى معرفته",
    "loc.maps": "افتح في الخرائط",
    "loc.calendar": "أضف إلى التقويم",
    "loc.calendarGoogle": "أو استخدم تقويم Google",
    "loc.calendarApple": "أو استخدم تقويم Apple أو Outlook",
    "dress.title": "قواعد اللباس",
    "dress.desc": "أفضل إطلالة لك، وأجمل حركاتك، وأفضل عذر للاحتفال.",
    "acc.title": "الإقامة",
    "acc.subtitle": "أين تقيمون",
    "acc.optA": "الخيار أ",
    "acc.optB": "الخيار ب",
    "acc.locA": " بورت أندراتش · ساحلية بأجواء بحرية",
    "acc.locB": " داخل مايوركا · على بعد 10 دقائق من الحفل",
    "acc.aPre": "النوع: ",
    "acc.aBold": "شقق فندقية",
    "acc.aSuf": " (عادةً أوفر). تتوفر شقق لشخصين وأربعة أشخاص.",
    "acc.bPre": "أجمل و",
    "acc.bBold": "مع مسبح",
    "tr.title": "المواصلات",
    "tr.subtitle": "كيف تصلون",
    "tr.before": "سنوفر",
    "tr.bus": "حافلة ذهاب وإياب",
    "tr.after": "حتى لا تقلقوا بشأن المواصلات.",
    "gift.title": "الهدايا",
    "gift.subtitle": "هدية بكل محبة",
    "gift.desc": "حضوركم هو أعظم هدية لنا. ولمن يرغب في تقديم هدية، يمكنه ذلك بالطرق التالية:",
    "gift.envelope": "ظرف",
    "gift.preferred": "مفضّل",
    "gift.bank": "تحويل بنكي",
    "credit.madeBy": "صُنع بحب بواسطة",
    "credit.rights": "جميع الحقوق محفوظة.",
    "photo.caption": "في سعادة وهناء إلى الأبد",
    "rsvp.subtitle": "نأمل أن تكونوا معنا",
    "rsvp.attend": "هل ستحضر؟ *",
    "rsvp.yes": "نعم، سأحضر",
    "rsvp.no": "لا، لن أستطيع الحضور",
    "rsvp.name": "الاسم الكامل *",
    "names.and": "و",
    "rsvp.namePh": "اسمك",
    "rsvp.guests": "عدد الضيوف (بمن فيهم أنت)",
    "rsvp.message": "رسالة للعروسين (اختياري)",
    "rsvp.messagePh": "اكتب بضع كلمات...",
    "rsvp.send": "إرسال التأكيد",
    "rsvp.thanks": "شكرًا لك،",
    "rsvp.sentYes": "تم إرسال ردك بنجاح. ننتظرك بكل حب لنحتفل معًا!",
    "rsvp.sentNo": "تم إرسال ردك بنجاح. سنفتقدك كثيرًا!",
    "rsvp.sentMessage": "ووصلت رسالتك أيضًا إلى كيرو ومارو.",
    "rsvp.another": "إرسال رد آخر",
    "rsvp.sending": "جارٍ الإرسال...",
    "rsvp.error": "لم يتم إرسال ردك. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.",
    "rsvp.written": "رسالة مكتوبة",
    "rsvp.drawn": "رسالة بخط اليد",
    "rsvp.undo": "تراجع",
    "rsvp.clear": "مسح",
    "rsvp.penColor": "لون القلم",
    "names.first": "كيرو",
    "names.second": "مارو",
    "hero.date": "السبت، ٦ فبراير ٢٠٢٧",
    "church.title": "صلاة الإكليل",
    "church.name": "كنيسة السيدة العذراء مريم",
    "church.address": "أرض الجولف، مصر الجديدة، القاهرة",
    "church.time": "السبت، ٤:٣٠ م",
    "reception.title": "حفل الاستقبال",
    "reception.name": "فندق تريومف بلازا",
    "reception.hall": "قاعة رمسيس",
    "reception.address": "مصر الجديدة، القاهرة",
    "reception.time": "السبت، ٦:٣٠ م",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const readStoredLang = (): Lang => {
  try {
    return localStorage.getItem("lang") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // ignore storage errors
    }
  };

  const t = (key: TranslationKey) => translations[lang][key];

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
};
