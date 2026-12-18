/* ===========================================================
   بيانات الموقع — كل الصور والأزواج تتعدّل من هنا وبس
   ===========================================================

   ١) GALLERY = صور المعرض (٢٣ صورة)
      src   : مسار الصورة
      cat   : القسم — واحد من: "شلالات" | "نوافير" | "بحيرات" | "إضاءة"
              لو خليته فاضي "" الصورة تظهر في تبويب "الكل" بس
              (ده مكان أي صورة مش متأكدين من قسمها)
      label : النص الصغير اللي فوق العنوان (لو مش موجود بياخد cat)
      title : وصف قصير من الصورة نفسها — بدّله بأي اسم تحبه
      w / h : مقاس الصورة بالبكسل (يخلي الصفحة ما تهتز أثناء التحميل)
      pos   : اختياري — مكان القص للصور الطولية، مثال "center 40%"

   ٢) PAIRS = أزواج قبل/بعد
      before : صورة قبل
      after  : صورة بعد
      ar     : عرض الصورة ÷ طولها (1.33 للعرضية · 1 للمربعة)
      note   : اختياري — سطر صغير تحت المربع

   ترتيب الصور في المصفوفة هو ترتيب ظهورها في الصفحة.
   عايز تشيل صورة؟ امسح السطر بتاعها. عايز تبدّل صورة؟ غيّر src بس.
   =========================================================== */

var GALLERY = [
  { src: "assets/img/work/w02.jpg", w: 1000, h: 750, cat: "نوافير", title: "جدار بثلاث فتحات ماء" },
  { src: "assets/img/work/w15.jpg", w: 1000, h: 762, cat: "شلالات", title: "شلال صخري بقدور" },
  { src: "assets/img/work/w05.jpg", w: 750, h: 1000, cat: "شلالات", title: "شلال بحوض أزرق" },
  { src: "assets/img/work/w01.jpg", w: 1000, h: 750, cat: "شلالات", title: "شلال جداري داخلي" },
  { src: "assets/img/work/w18.jpg", w: 1000, h: 750, cat: "نوافير", title: "نافورة حجرية متدرجة" },
  { src: "assets/img/work/w11.jpg", w: 750, h: 1000, cat: "نوافير", title: "جدار حجري بثلاث فتحات" },
  { src: "assets/img/work/w09.jpg", w: 1000, h: 750, cat: "نوافير", title: "ثلاث فتحات على جدار أسود" },
  { src: "assets/img/work/w16.jpg", w: 750, h: 1000, cat: "بحيرات", title: "بحيرة في الحديقة" },
  { src: "assets/img/work/w12.jpg", w: 1000, h: 750, cat: "إضاءة", title: "جدار بإضاءة حمراء" },
  { src: "assets/img/work/w04.jpg", w: 1000, h: 750, cat: "شلالات", title: "شلال حجري بين النباتات" },
  { src: "assets/img/work/w21.jpg", w: 1000, h: 750, cat: "نوافير", title: "أربع فتحات على جدار أسود" },
  { src: "assets/img/work/w10.jpg", w: 1000, h: 750, cat: "بحيرات", title: "حوض بثلاث نوافير" },
  { src: "assets/img/work/w13.jpg", w: 1000, h: 750, cat: "إضاءة", title: "جدار بإضاءة بنفسجية" },
  { src: "assets/img/work/w20.jpg", w: 750, h: 1000, cat: "نوافير", title: "نافورة بإطار خشبي" },
  { src: "assets/img/work/w08.jpg", w: 1000, h: 750, cat: "نوافير", title: "جدار بفتحتين وإضاءة زرقاء" },
  { src: "assets/img/work/w24.jpg", w: 1000, h: 1000, cat: "نوافير", title: "خمس فتحات ماء على جدار" },
  { src: "assets/img/work/w17.jpg", w: 1000, h: 1000, cat: "شلالات", title: "شلال حجري على حوض أخضر" },
  { src: "assets/img/work/w19.jpg", w: 1000, h: 750, cat: "نوافير", title: "نافورة على جدار أخضر" },
  { src: "assets/img/work/w03.jpg", w: 1000, h: 750, cat: "إضاءة", title: "شلال بإضاءة خضراء" },
  { src: "assets/img/work/w25.jpg", w: 1000, h: 937, cat: "شلالات", title: "شلال جداري بإضاءة" },
  { src: "assets/img/work/w14.jpg", w: 1000, h: 750, cat: "بحيرات", title: "حوض طويل بين العشب" },
  { src: "assets/img/work/w06.jpg", w: 1000, h: 750, cat: "إضاءة", title: "جدار ماء بإضاءة ذهبية" },
  { src: "assets/img/work/w07.jpg", w: 1000, h: 750, cat: "", label: "تنسيق حديقة", title: "أحواض نباتات من جذوع الشجر" }
];

var PAIRS = [
  { before: "assets/img/ba/p1-before.jpg", after: "assets/img/ba/p1-after.jpg", ar: 1.33 },
  { before: "assets/img/ba/p2-before.jpg", after: "assets/img/ba/p2-after.jpg", ar: 1.33 },
  { before: "assets/img/ba/p3-before.jpg", after: "assets/img/ba/p3-after.jpg", ar: 1.33 },
  { before: "assets/img/ba/p4-before.jpg", after: "assets/img/ba/p4-after.jpg", ar: 1.13 },
  { before: "assets/img/ba/p5-before.jpg", after: "assets/img/ba/p5-after.jpg", ar: 1 }
];
