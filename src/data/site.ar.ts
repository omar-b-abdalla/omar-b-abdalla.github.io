/**
 * The Arabic text of the site's own pages. Each list has the same entries in the same order
 * as its English twin in site.ts; links come from the English file, so they live in one place.
 * Names of software, datasets and courses stay in Latin letters, as Arabic technical writing does.
 */

export const personAr = {
  name: 'عمر عبدالله',
  role: 'طالب ماجستير · علوم الحاسب · كاوست',
  intro:
    'ما زلت أكتشف أي جزء من Machine Learning أريد أن أبحث فيه. وإلى ذلك الحين، هنا مشاريعي، والملاحظات التي أكتبها وأنا أذاكر، ولغزان لوقت الاستراحة.',
  about: [
    'بدأت الماجستير في كاوست في خريف 2026، في مجموعة Bayesian Deep Learning مع البروفيسور ماوريتسيو فيليبوني. لم أختر موضوعًا بحثيًا بعد. أقضي وقتي الآن في المقررات والقراءة في مجالات Machine Learning (تعلّم الآلة) المختلفة، خصوصًا الاحتمالات والإحصاء وReinforcement Learning (التعلّم المعزّز)، لأعرف ما المشكلات التي أريد فعلًا أن أعمل عليها.',
    'قبل ذلك درست هندسة البرمجيات في جامعة الملك فهد للبترول والمعادن مع تركيز في AI وMachine Learning، وتخرّجت عام 2026 بمعدل 4.0 ونلت ميدالية مدير الجامعة، أعلى تكريم يناله طالب فيها. أتعلّم كثيرًا حين أبني الأشياء بنفسي. من الأشياء التي بنيتها: Shell لنظام Unix بلغة C، وcompanion computer لطائرة مسيّرة، ومقارنة لفهارس Nearest Neighbor، وagent يلعب Super Mario Bros بالـ Reinforcement Learning، وفيه قدت فريقًا من خمسة ودرّبنا على Ibex في كاوست. وتدرّبت أيضًا في NEARMOTION في الرياض، وعملت على الملاحة في مشروع مطارات الرياض.',
    'أفهم الأشياء أفضل حين أكتبها. الملاحظات في هذا الموقع بدأت ملاحظاتي الخاصة للمقررات، ثم أعدت كتابتها ليتابعها غيري أيضًا. وعملت أربع سنوات في جامعة الملك فهد مساعدًا أكاديميًا ومصحّحًا، أغلبها في التفاضل والتكامل ومقررات علوم الحاسب. وكان شرح الفكرة لطالب آخر غالبًا هو الطريقة التي أعرف بها هل فهمتها فعلًا.',
    'خارج الدراسة أتدرّب على كاراتيه كيوكوشن، وأحمل فيها الحزام الأسود ونلت المركز الثالث في بطولة العالم للناشئين في طوكيو. وألعب الشطرنج، وكنت في فريق جامعة الملك فهد الذي فاز ببطولة الجامعات السعودية للفرق عامين متتاليين. إن أردت الحديث عن أي شيء من هذا، أو عن موقف على رقعة الشطرنج، فراسلني.',
  ],
};

/** Title, kind and summary of each project, in the order of `projects` in site.ts. */
export const projectsAr = [
  { title: 'خوارزمية PQN للعبة Super Mario Bros', kind: 'مشروع مقرر',
    summary: 'قدت فريقًا من خمسة لمقارنة PQN بـ Double DQN: 33 تشغيلًا للتدريب على Ibex في كاوست، مع ablation لطبقة LayerNorm وتقييم على مرحلة لم يرها الـ agent أثناء التدريب.' },
  { title: 'مقارنة فهارس Nearest Neighbor (ANN)', kind: 'مشروع مقرر',
    summary: 'مقارنة LSH وIVF وPQ وHNSW في الـ recall مقابل السرعة، بـ seeds ثابتة وتشغيلات warm-up وground truth يراعي التعادل.' },
  { title: 'K-Shell', kind: 'مشروع مقرر',
    summary: 'Shell لنظام Unix بلغة C11: built-in commands وfork/exec والـ history والـ signals، ووضع فحص يعرض استهلاك كل عملية من المعالج والذاكرة والإدخال والإخراج، مع 32 unit test.' },
  { title: 'SkyLink', kind: 'مشروع التخرج',
    summary: 'Companion computer من نوع Raspberry Pi 5 يبثّ بيانات طائرة مسيّرة بصيغة MAVLink إلى لوحة متابعة سحابية.' },
  { title: 'ChartWise', kind: 'مدرسة كاوست الصيفية للذكاء الاصطناعي، المركز الثالث من بين أكثر من 50',
    summary: 'نظام RAG متعدد الوسائط (multimodal) يجيب عن الأسئلة من المستندات والرسوم البيانية والمواقع وقواعد البيانات، ضمن فريق من أربعة.' },
  { title: 'قراءة الشيكات البنكية العربية', kind: 'مشروع مقرر',
    summary: 'Detection للحقول بنموذج YOLOv8، وقراءة بـ CRNN مع CTC decoding، وإعادة بناء العبارات بالـ fuzzy matching.' },
  { title: 'ثغرات Hash functions ورموز MAC', kind: 'مشروع مقرر',
    summary: 'تزوير بـ length-extension attack على رموز MAC المبنية من Hash functions، والحماية بـ HMAC، مع التحقق بـ test vectors من NIST وRFC.' },
  { title: 'Zero-shot object insertion في الصور', kind: 'مشروع مقرر',
    summary: 'دراسة تشخيصية لنموذج AnyDoor على 100 حالة صعبة: خطوة erosion في الـ mask تجعل 22 حالة من 100 بعيدة عن أي إصلاح في الـ high-frequency map، وتدخّلان موجّهان، ضمن فريق من ثلاثة.' },
  { title: 'التعرّف على لغة الإشارة السعودية', kind: 'مشروع مقرر',
    summary: 'التعرّف على الجمل من الـ pose keypoints في مجموعة بيانات إشارة: نموذج pose-to-text باستخدام GPT-2، وإصلاح الـ padding mask في الـ Transformer الأساسي.' },
  { title: 'Fuzzing لبرنامج bzip2', kind: 'مشروع مقرر',
    summary: 'حملات AFL++ لأكثر من 24 ساعة على الضغط وفك الضغط، بلغت تغطية 66% من الأسطر، مع إسقاط التغطية على الـ control-flow graphs.' },
  { title: 'تصنيف بيانات غير متوازنة على Kaggle', kind: 'مشروع مقرر',
    summary: 'تسع عائلات من النماذج مع ضبط الـ decision threshold والـ stacking والـ blending لرفع F1 للفئة النادرة، ودراسة لـ Active Learning.' },
  { title: 'تزكية', kind: 'مشروع مقرر',
    summary: 'منصة دورات تعليمية ثنائية اللغة بأدوار للطالب والمدرّس والمشرف، مبنية بـ React وMongoDB ضمن فريق من ثلاثة.' },
  { title: 'نظام الخطوط الحديدية السعودية', kind: 'مشروع مقرر',
    summary: 'نظام متكامل لحجز رحلات القطار: الجداول والمقاعد وقوائم الانتظار والموظفون، مبني بـ React وExpress وPostgreSQL.' },
];

export const educationAr = [
  { place: 'جامعة الملك عبدالله للعلوم والتقنية (كاوست)', when: 'أغسطس 2026 – الآن',
    what: 'ماجستير في علوم الحاسب (برنامج الماجستير والدكتوراه)، مجموعة التعلّم العميق البايزي، بإشراف البروفيسور ماوريتسيو فيليبوني' },
  { place: 'جامعة الملك فهد للبترول والمعادن', when: 'مايو 2026',
    what: 'بكالوريوس هندسة البرمجيات، بمعدل 4.0 من 4.0، مع تركيز في الذكاء الاصطناعي وتعلّم الآلة' },
  { place: 'مدرسة أكاديمية كاوست الصيفية للذكاء الاصطناعي', when: 'يوليو – أغسطس 2024', what: 'كنت من المقبولين من بين أكثر من 3,000 متقدّم' },
];

export const experienceAr = [
  { place: 'NEARMOTION، الرياض', when: 'يونيو – أغسطس 2025', what: 'متدرّب في هندسة البرمجيات: الملاحة وإعادة تشغيل المسارات لمشروع مطارات الرياض، وإعادة هيكلة شيفرة من 3,000 سطر إلى أكثر من 30 وحدة.' },
  { place: 'جامعة الملك فهد للبترول والمعادن', when: 'سبتمبر 2022 – مايو 2026', what: 'مساعد أكاديمي ومصحّح: تدريس التفاضل والتكامل، وتصحيح البرمجة الكائنية وهياكل البيانات والشبكات.' },
];

export const honorsAr = [
  'ميدالية مدير جامعة الملك فهد، أعلى تكريم يناله طالب في الجامعة، لمعدل 4.0 طوال سنوات الدراسة.',
  'جائزة التفاضل والتكامل في المقررات الثلاثة، والجائزة الشاملة للمقررات الثلاثة (ضمن أفضل 5 من أكثر من 500).',
  'فريق الشطرنج في جامعة الملك فهد: المركز الأول في بطولة الجامعات السعودية للفرق، عامين متتاليين.',
  'كاراتيه كيوكوشن: المركز الثالث في بطولة العالم للناشئين في طوكيو. الحزام الأسود.',
];

/** Arabic names of the note topics and subjects. The notes themselves stay in English. */
export const topicsAr: Record<string, string> = {
  'Mathematics and statistics': 'الرياضيات والإحصاء',
  'Machine learning': 'تعلّم الآلة',
  'Systems and data': 'الأنظمة والبيانات',
  'Software engineering': 'هندسة البرمجيات',
};

export const subjectsAr: Record<string, { title: string; summary: string }> = {
  'stat220-probability-and-statistics': { title: 'الاحتمالات والإحصاء', summary: 'من مسلّمات الاحتمال إلى اختبار الفرضيات، حول سؤال واحد: هل الزر الجديد أفضل حقًّا؟' },
  'stat319-applied-statistics-and-probability': { title: 'الإحصاء التطبيقي', summary: 'الاحتمال والمتغيرات العشوائية والإحصاء الوصفي وفترات الثقة والاختبارات والانحدار.' },
  'ics253-discrete-mathematics': { title: 'الرياضيات المتقطعة', summary: 'المنطق والبراهين والمجموعات والدوال والمتتاليات والاستقراء والعدّ والاحتمال والعلاقات التكرارية: الرياضيات التي يقوم عليها علم الحاسب.' },
  'cs224-introduction-to-reinforcement-learning': { title: 'Reinforcement Learning', summary: 'التعلّم المعزّز: كيف نتصرّف حين تغيّر كل خطوة ما يأتي بعدها، من الـ MDPs إلى PPO وRLHF والـ tree search.' },
  'cs232-applied-cryptography': { title: 'التشفير التطبيقي', summary: 'ماذا يعني أن يكون التشفير آمنًا، وكيف تنكسر الشفرات الكلاسيكية، وكيف يعمل التشفير الحديث ورموز MAC وتبادل المفاتيح والتوقيعات.' },
  'cs245-databases': { title: 'قواعد البيانات', summary: 'من الـ relational model وSQL إلى التخزين والفهارس والـ column stores والـ vector search والـ graph databases.' },
  'swe216-software-requirements': { title: 'متطلبات البرمجيات', summary: 'ملخص لهندسة المتطلبات.' },
  'swe316-software-design-and-construction': { title: 'تصميم البرمجيات وبناؤها', summary: 'التصميم الكائني ومبادئ تصميم الأصناف وأنماط التصميم مع الشيفرة.' },
  'swe387-project-management': { title: 'إدارة مشاريع البرمجيات', summary: 'المشاريع والبرامج والمحافظ: كيف تُختار وتبدأ وتُدار.' },
  'the-complete-javascript-course': { title: 'JavaScript', summary: 'ملاحظات من دورة JavaScript.' },
};
