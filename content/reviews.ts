export type Review = {
  lang: "en" | "ar";
  name: string;
  role: string;
  place: string;
  service: string;
  text: string;
};

export const REVIEWS: Review[] = [
  { lang: "en", name: "Daniel Whitfield", role: "Operations Manager, Northgate Logistics", place: "Manchester, UK", service: "Mobile App Development",
    text: "Ahmed delivered our fleet-tracking app two weeks ahead of schedule. Communication was clear at every step, and the app has been rock solid since launch." },
  { lang: "ar", name: "أحمد الشمري", role: "مدير شركة نقل", place: "الرياض، السعودية", service: "برمجة الأجهزة",
    text: "تعامل احترافي جداً. برمج لنا حساسات المصنع وربطها بلوحة تحكم واضحة وسهلة الاستخدام. أنصح بالتعامل معه بدون تردد." },
  { lang: "en", name: "Priya Nair", role: "Founder, Bloom Home Automation", place: "Dubai, UAE", service: "Hardware Selection & installing",
    text: "He helped us choose components that cut our per-unit cost without hurting quality. Honest advice, not just what's most expensive." },
  { lang: "ar", name: "منى عبد الله", role: "صاحبة مقهى", place: "القاهرة، مصر", service: "تطوير المواقع",
    text: "موقع المقهى طلع أحلى من اللي كنت متخيلاه، وسريع جداً على الموبايل. والطلبات زادت من أول شهر." },
  { lang: "en", name: "Karim Saleh", role: "CTO, Nile Retail Tech", place: "Cairo, Egypt", service: "Design",
    text: "The prototype gave our whole team clarity before a single line of code was written. It saved us weeks of back-and-forth." },
  { lang: "ar", name: "سارة إبراهيم", role: "مؤسسة شركة ناشئة", place: "الإسكندرية، مصر", service: "الدعم الفني",
    text: "أي مشكلة بتظهر بيتعامل معها في نفس اليوم. الدعم الشهري وفّر علينا وجع دماغ كتير." },

  { lang: "ar", name: "خالد المطيري", role: "صاحب مشروع تجاري", place: "جدة، السعودية", service: "تطوير تطبيقات الموبايل",
    text: "طلبت تطبيق لإدارة المخزون مربوط بميزان ذكي، وسلّمه في الموعد وبجودة عالية. الشرح والمتابعة كانت ممتازة." },
  { lang: "en", name: "Sarah Mitchell", role: "Product Owner", place: "Toronto, Canada", service: "Website Development",
    text: "Fast, responsive, and exactly on brief. Ahmed suggested improvements we hadn't thought of, and the site loads in under two seconds." },
  { lang: "ar", name: "يوسف حداد", role: "مهندس إلكترونيات", place: "عمّان، الأردن", service: "اختيار الأجهزة وتركيبها",
    text: "استشارة موفّقة في اختيار المكونات وتركيبها، وفّرت علينا وقت وتكلفة. شغل مرتب وموثّق بالكامل." },
  { lang: "en", name: "Omar Farouk", role: "Owner, Delta Smart Farms", place: "Tanta, Egypt", service: "Hardware Coding",
    text: "The irrigation controller runs 24/7 with zero downtime. Setup was simple and the firmware is well documented." },
  { lang: "ar", name: "ليلى الزهراني", role: "مديرة تسويق", place: "الدمام، السعودية", service: "التصميم",
    text: "تصميم عصري ونظيف رفع مستوى هويتنا بالكامل. استمع لملاحظاتنا وعدّل بسرعة." },
  { lang: "en", name: "Tom Becker", role: "Startup Founder", place: "Berlin, Germany", service: "Help & Support",
    text: "Reliable support and quick fixes. Our app has stayed stable and secure since we joined the monthly plan." }
];
