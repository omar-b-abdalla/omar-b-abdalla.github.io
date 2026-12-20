/**
 * The longer write-up behind each project, one page per project, in English and Arabic.
 * Every fact here comes from the project's own repository (README, report or results files).
 * Keys are the slugs in site.ts.
 */
import type { Lang } from '../i18n/strings';

export interface ProjectPage {
  /** Course or event, and who did the work. */
  context: string;
  problem: string;
  built: string;
  result: string;
  learned: string;
}

type Pages = Record<string, Record<Lang, ProjectPage>>;

export const projectPages: Pages = {
  'pqn-mario': {
    en: {
      context: 'CS224 Reinforcement Learning, KAUST, Fall 2026.',
      problem: 'Deep Q-learning usually needs a target network and a replay buffer to stay stable. PQN (Gallici et al., 2025) claims that LayerNorm, parallel environments and λ-returns can replace both. We tested that claim on the course’s Super Mario Bros environment.',
      built: 'PQN and the course’s Double DQN baseline, each trained from scratch for 5M environment steps with three seeds, plus three experiments: an ablation without LayerNorm, a λ sweep, and a test of where LayerNorm goes in the network. That came to 33 training runs on KAUST’s Ibex cluster. Stage 2-1 was held out from training and tuning, and the submitted checkpoint was picked by a rule written down before the runs.',
      result: 'Our submitted agent cleared two stages in the course evaluation. On the unseen stage 2-1, neither agent finished a single episode at its final checkpoint. PQN got farther on average. Across three seeds and ten episodes per seed, Mario’s average furthest x-coordinate was 839 for PQN and 493 for Double DQN. The gap varied by seed, and Double DQN got farther on one of the three.',
      learned: 'Fixing the decision rules before training is what let us report the experiments that did not go our way as plainly as the ones that did.',
    },
    ar: {
      context: 'مقرر CS224 في Reinforcement Learning، كاوست، خريف 2026.',
      problem: 'تحتاج خوارزميات Deep Q-learning عادةً إلى target network وreplay buffer كي تستقر. تقول طريقة PQN (Gallici وزملاؤه، 2025) إن طبقة LayerNorm والبيئات المتوازية وλ-returns تغني عنهما. اختبرنا هذا الادعاء في بيئة Super Mario Bros الخاصة بالمقرر.',
      built: 'درّبنا PQN وخوارزمية Double DQN الأساسية في المقرر من الصفر، كلٌّ منهما خمسة ملايين خطوة وبثلاث seeds، وأضفنا ثلاث تجارب: ablation لطبقة LayerNorm، وتغيير قيمة λ، واختبار موضع LayerNorm في الشبكة. بلغ ذلك 33 تشغيلًا للتدريب على حاسوب Ibex في كاوست. أبقينا المرحلة 2-1 خارج التدريب والضبط، واخترنا النموذج المسلَّم بقاعدة كتبناها قبل التشغيل.',
      result: 'اجتاز الوكيل الذي سلّمناه مرحلتين في تقييم المقرر. أمّا في المرحلة 2-1 التي لم يرها أيّ من الوكيلين أثناء التدريب، فلم يُكملها أيّ منهما في أي محاولة عند تقييم آخر checkpoint. حسبنا متوسط أقصى إحداثي أفقي وصل إليه ماريو على مدى عشر محاولات لكلّ من ثلاث seeds، فبلغ 839 مع PQN و493 مع Double DQN. تفاوت الفارق بين التجارب، وتفوّق Double DQN في واحدة من الثلاث.',
      learned: 'تثبيت قواعد القرار قبل التدريب هو ما سمح لنا بأن نعرض التجارب التي خالفت توقعاتنا بالوضوح نفسه الذي عرضنا به التجارب التي وافقتها.',
    },
  },
  'ann-benchmark': {
    en: {
      context: 'CS245 Databases, KAUST, Fall 2026. Individual project.',
      problem: 'A nearest-neighbor index trades recall against speed and memory, and a fair comparison between index types is harder to set up than it looks: caches, ties in the ground truth and run-to-run noise all move the numbers.',
      built: 'A benchmark package that runs LSH, IVF-Flat, IVF+PQ (with and without re-ranking) and HNSW on SIFT1M, with fixed seeds, warm-up passes and a ground truth that handles ties. Each run writes a CSV, a four-panel figure and a summary, and the report’s numbers are generated from those files.',
      result: 'On all one million vectors, at recall@10 of at least 0.95, HNSW (efSearch 64) reached 0.982 recall at 7,217 queries per second with a 784 MB index; an exact scan managed 115 queries per second. LSH and IVF+PQ without re-ranking never reached 0.95.',
      learned: 'Speed changed by up to about 20% between identical runs, so a throughput number means little without the conditions it was measured under.',
    },
    ar: {
      context: 'مقرر CS245 في Databases، كاوست، خريف 2026. مشروع فردي.',
      problem: 'يوازن فهرس Approximate Nearest Neighbor (ANN) بين الدقة والسرعة والذاكرة، والمقارنة العادلة بين أنواع الفهارس أصعب مما تبدو: الـ caching والتعادل (ties) في الـ ground truth والتذبذب بين التشغيلات كلها تغيّر الأرقام.',
      built: 'حزمة لقياس أداء LSH وIVF-Flat وIVF+PQ (مع إعادة الترتيب ومن دونها) وHNSW على مجموعة SIFT1M، ببذور ثابتة وتشغيلات warm-up وground truth يراعي التعادل. يكتب كل تشغيل ملف CSV وشكلًا من أربع لوحات وملخصًا، وتُولَّد أرقام التقرير من هذه الملفات.',
      result: 'على المليون متجه كاملة، وعند دقة recall@10 لا تقل عن 0.95، بلغ HNSW (efSearch 64) دقة 0.982 بسرعة 7,217 استعلامًا في الثانية وفهرس حجمه 784 ميغابايت، بينما بلغ البحث الشامل (brute force) ‏115 استعلامًا في الثانية. ولم يصل LSH ولا IVF+PQ دون إعادة ترتيب إلى 0.95.',
      learned: 'تغيّرت السرعة بنحو 20% بين تشغيلات متطابقة، فرقم السرعة لا يعني الكثير دون ظروف قياسه.',
    },
  },
  'k-shell': {
    en: {
      context: 'ICS 433 Operating Systems, KFUPM, spring 2026. A team of four.',
      problem: 'Writing a shell is a direct way to meet the operating-system calls behind every command: creating processes, replacing their program, waiting for them, and handling signals without the shell itself dying.',
      built: 'A POSIX-style shell in C11 with a dynamic prompt, four built-ins, external commands through fork, execvp and waitpid, a ring-buffer history and an --inspect mode that reports each child’s CPU time, memory and open files. My part was the parser and the main loop (tokenizing, input-length limits, Ctrl+C handling with sigaction), the unit tests for the parser, built-ins and history, and the Makefile.',
      result: '32 unit tests, a build under AddressSanitizer for memory-safety checks, and a benchmark of the fork-and-exec round trip.',
      learned: 'Ctrl+C has to stop the command in the foreground and leave the shell running, which means deciding who receives the signal, not just catching it.',
    },
    ar: {
      context: 'مقرر ICS 433 في Operating Systems، جامعة الملك فهد، ربيع 2026. فريق من أربعة.',
      problem: 'كتابة Shell طريق مباشر للتعرّف على الـ system calls وراء كل أمر: إنشاء الـ processes واستبدال برنامجها وانتظارها، والتعامل مع الـ signals دون أن يتوقف الـ Shell نفسه.',
      built: 'Shell بأسلوب POSIX بلغة C11، فيه prompt يعرض المجلد الحالي، وأربعة built-in commands، وتشغيل الأوامر الخارجية عبر fork وexecvp وwaitpid، وhistory في ring buffer، ووضع ‎--inspect‎ يعرض وقت المعالج والذاكرة والملفات المفتوحة لكل process. كان نصيبي الـ parser والحلقة الرئيسية (تقسيم الأوامر، وحدود طول الإدخال، ومعالجة Ctrl+C باستخدام sigaction)، والـ unit tests للـ parser والـ built-ins والـ history، وملف Makefile.',
      result: '32 unit test، ونسخة مبنية مع AddressSanitizer لفحص سلامة الذاكرة، وقياس لزمن دورة fork وexec.',
      learned: 'يجب أن يوقف Ctrl+C الأمر الجاري ويُبقي الـ Shell يعمل، وهذا يعني تحديد من يستقبل الـ signal، لا مجرد التقاطها.',
    },
  },
  skylink: {
    en: {
      context: 'Senior design project, KFUPM. A team project; this is my part of it.',
      problem: 'A road-inspection drone needs a computer on board that sits between the flight controller and the outside world: it reads the drone’s state, keeps it safe, and gets each flight’s data to the people who need it.',
      built: 'The Raspberry Pi 5 companion computer: a MAVProxy service that reads the Pixhawk 4 over USB and forwards its MAVLink stream; a safety monitor that sends the drone home when battery or wind crosses a limit and then checks that the flight controller obeyed; an uploader that sends each flight’s video and telemetry to the cloud database; heartbeat, UDP and GPS probes for field tests; and a small tool to start, stop and fetch camera recordings from a laptop.',
      result: 'In the team’s latest validated simulation run (PX4 SITL with Gazebo), the drone flew a six-waypoint mission and docked 0.075 m from the target, with the full regression suite of 51 tests passing.',
      learned: 'A safety command is not finished when it is sent: the monitor checks that the flight controller actually obeyed before it counts the return home as done.',
    },
    ar: {
      context: 'مشروع التخرج، جامعة الملك فهد. مشروع فريق، وهذا نصيبي منه.',
      problem: 'تحتاج طائرة فحص الطرق إلى حاسوب على متنها يقف بين الـ flight controller والعالم الخارجي: يقرأ حالة الطائرة، ويحافظ على سلامتها، ويوصل بيانات كل رحلة إلى من يحتاجها.',
      built: 'الـ companion computer، وهو Raspberry Pi 5: خدمة MAVProxy تقرأ وحدة Pixhawk 4 عبر USB وتمرّر بيانات MAVLink، وsafety monitor يعيد الطائرة إلى نقطة الانطلاق إذا تجاوزت البطارية أو الرياح حدًّا ثم يتحقق من أن الـ flight controller نفّذ الأمر، وبرنامج يرفع فيديو كل رحلة وبياناتها إلى قاعدة البيانات السحابية، وأدوات لفحص الـ heartbeat وUDP وGPS في الميدان، وأداة صغيرة لتشغيل تسجيل الكاميرا وإيقافه وجلبه من حاسوب محمول.',
      result: 'في آخر تشغيل محاكاة تحقق منه الفريق (PX4 SITL مع Gazebo)، نفّذت الطائرة مهمة من ست نقاط ورست على بعد 0.075 متر من الهدف، مع نجاح الاختبارات الـ51 كلها.',
      learned: 'أمر السلامة لا ينتهي بإرساله: يتحقق الـ safety monitor من أن الـ flight controller نفّذه فعلًا قبل أن يعدّ العودة إلى نقطة الانطلاق منجزة.',
    },
  },
  chartwise: {
    en: {
      context: 'KAUST AI Summer School, 2024. A team of four: Sameer, Abdullah, Omar H. and me (Omar B.).',
      problem: 'An analyst’s answers are spread across documents, chart images, web pages and databases, and a plain chatbot sees none of them.',
      built: 'A Streamlit assistant with a retrieval-augmented pipeline: it splits a complex question into parts, retrieves from a Chroma vector store with several rephrasings of each query, reads charts with the ChartGemma vision-language model, turns questions about a PostgreSQL database into SQL, and can add a web search.',
      result: 'Third place among more than 50 projects at the summer school.',
      learned: 'Different questions need different sources, so the pipeline first analyses each question and routes it (to the documents, the database or the web) before it retrieves anything.',
    },
    ar: {
      context: 'مدرسة كاوست الصيفية للذكاء الاصطناعي، 2024. فريق من أربعة: سمير وعبدالله وعمر ح. وأنا (عمر ب.).',
      problem: 'إجابات المحلّل موزعة بين المستندات وصور الرسوم البيانية وصفحات الويب وقواعد البيانات، والـ chatbot العادي لا يرى أيًّا منها.',
      built: 'مساعد مبني على Streamlit بخط RAG (Retrieval-Augmented Generation): يقسّم السؤال المركّب إلى أجزاء، ويسترجع من vector database هي Chroma بعدة صياغات لكل سؤال، ويقرأ الرسوم البيانية بنموذج ChartGemma، ويحوّل الأسئلة عن قاعدة PostgreSQL إلى استعلامات SQL، ويمكنه إضافة بحث على الويب.',
      result: 'المركز الثالث من بين أكثر من 50 مشروعًا في المدرسة الصيفية.',
      learned: 'الأسئلة المختلفة تحتاج إلى مصادر مختلفة، لذلك يحلّل الـ pipeline كل سؤال أولًا ويوجّهه (إلى المستندات أو قاعدة البيانات أو الويب) قبل أن يسترجع أي شيء.',
    },
  },
  'arabic-bank-check': {
    en: {
      context: 'ICS 472 Natural Language Processing, KFUPM, spring 2026. With my colleague Rashed.',
      problem: 'An Arabic bank check states its amount twice, in digits and in words, and both have to be found and read from a scanned image.',
      built: 'A YOLOv8s detector that boxes the two amounts, a CRNN with CTC decoding that reads the digits, and a reader for the amount in words that repairs its output by fuzzy matching against valid Arabic number phrases.',
      result: 'Detection accuracy of 0.953 at IoU 0.5, digit accuracy of 0.940 on the detector’s own crops, and a character error rate of 0.177 on the amount in words after phrase repair.',
      learned: 'The first digit model gave the same output for every check: padding made the inputs nearly constant and the CTC blank symbol won. Five small fixes did not break the pattern; a deeper CNN that pools only along the height did, lifting digit accuracy from 0.331 to 0.940.',
    },
    ar: {
      context: 'مقرر ICS 472 في NLP، جامعة الملك فهد، ربيع 2026. مع زميلي راشد.',
      problem: 'يكتب الشيك البنكي العربي المبلغ مرتين، بالأرقام وبالحروف، ويجب العثور على الاثنين وقراءتهما من صورة ممسوحة.',
      built: 'نموذج YOLOv8s للـ detection يحدد موضع المبلغين، وشبكة CRNN مع CTC decoding تقرأ الأرقام، وقارئ للمبلغ المكتوب بالحروف يصحّح ناتجه بالـ fuzzy matching مع عبارات الأعداد العربية الصحيحة.',
      result: 'دقة كشف 0.953 عند IoU 0.5، ودقة 0.940 في قراءة الأرقام على المقاطع التي قصّها الكاشف نفسه، وCER (نسبة الخطأ في الحروف) 0.177 للمبلغ المكتوب بعد التصحيح.',
      learned: 'أعطى أول نموذج للأرقام الناتج نفسه لكل شيك: جعل الـ padding المدخلات شبه ثابتة فغلب الـ blank token في CTC. لم تكسر خمسة إصلاحات صغيرة هذا النمط، وكسرته CNN أعمق لا تقلّص الصورة إلا في الارتفاع، فارتفعت دقة الأرقام من 0.331 إلى 0.940.',
    },
  },
  'hash-mac-pitfalls': {
    en: {
      context: 'CS 232 Applied Cryptography, KAUST, Fall 2026. With my colleague Saleh.',
      problem: 'SHA-256(secret ‖ message) looks like a message authentication code, but anyone who sees one valid tag can forge tags for longer messages through length extension.',
      built: 'SHA-256 from scratch using only the Python standard library, the length-extension forgery against the naive MAC, HMAC-SHA256 as the defense, a domain-separated Merkle tree with inclusion proofs, and an end-to-end forgery against a signed-request HTTP API.',
      result: 'The forgery succeeds against the naive MAC and fails against HMAC. The implementation passes the NIST SHA-256 test vectors, including the one-million-“a” message, and the fixed-seed experiments reproduce byte for byte.',
      learned: 'One prefix byte that tells leaves from inner nodes (0x00 against 0x01) is what keeps a Merkle tree from accepting a forged proof.',
    },
    ar: {
      context: 'مقرر CS 232 في Applied Cryptography، كاوست، خريف 2026. مع زميلي صالح.',
      problem: 'تبدو الصيغة SHA-256(secret ‖ message) صالحة كـ MAC، لكن من يرى tag صحيحًا واحدًا يستطيع تزوير tags لرسائل أطول بـ length-extension attack.',
      built: 'خوارزمية SHA-256 من الصفر بمكتبة بايثون القياسية وحدها، والـ length-extension attack على الـ MAC الساذج، وHMAC-SHA256 للحماية، وMerkle tree مع domain separation وinclusion proofs، وتزوير كامل ضد واجهة HTTP تعتمد على الطلبات الموقّعة.',
      result: 'ينجح التزوير ضد الـ MAC الساذج ويفشل ضد HMAC. يجتاز التنفيذ الـ test vectors من NIST لخوارزمية SHA-256، ومنها رسالة المليون حرف a، وتتكرر نتائج التجارب ذات البذرة الثابتة بايتًا ببايت.',
      learned: 'بايت واحد في البداية يميّز الـ leaves من الـ internal nodes (0x00 مقابل 0x01) هو ما يمنع الـ Merkle tree من قبول برهان مزوّر.',
    },
  },
  'zero-shot-object-insertion': {
    en: {
      context: 'ICS 483 final project, KFUPM, spring 2026. A team of three, supervised by a faculty member.',
      problem: 'AnyDoor places a reference object into a new scene without fine-tuning and scores well on average, but fails on visually hard cases. We wanted to know why those cases fail.',
      built: 'A 100-case stress benchmark scored with DINO, CLIP, LPIPS and harmony metrics, nine ablation runs, and two targeted interventions. The write-up is a short paper in the repository.',
      result: 'An erosion step in AnyDoor’s preprocessing empties the mask of thin objects, which leaves 22 of the 100 cases out of reach of any change to the high-frequency map. Interventions that each help do not add up: stacking two of them interfered destructively in 63 of the 100 cases.',
      learned: 'Below a certain score, metric gains often did not show up in the rendered image, so every claimed improvement had to be checked by eye.',
    },
    ar: {
      context: 'المشروع النهائي لمقرر ICS 483، جامعة الملك فهد، ربيع 2026. فريق من ثلاثة بإشراف عضو هيئة تدريس.',
      problem: 'يضع نموذج AnyDoor جسمًا مرجعيًّا في مشهد جديد zero-shot، أي دون fine-tuning، ونتائجه جيدة في المتوسط، لكنه يفشل في الحالات الصعبة بصريًّا. أردنا أن نعرف سبب فشلها.',
      built: 'مجموعة اختبار من 100 حالة صعبة تُقيَّم بمقاييس DINO وCLIP وLPIPS والانسجام، وتسع ablations، وتدخّلان موجّهان. والتقرير ورقة قصيرة في المستودع.',
      result: 'خطوة erosion في الـ preprocessing لنموذج AnyDoor تفرّغ الـ mask للأجسام الرفيعة، فتبقى 22 حالة من 100 بعيدة عن أي تعديل في الـ high-frequency map. والتدخلات التي يفيد كلٌّ منها وحده لا تتراكم: جمع اثنين منها أحدث تداخلًا ضارًّا في 63 حالة من 100.',
      learned: 'تحت درجة معينة، لم تظهر تحسينات المقاييس في الصورة الناتجة غالبًا، فكان لا بد من فحص كل تحسين بالعين.',
    },
  },
  'sign-language-recognition': {
    en: {
      context: 'ICS 471 Deep Learning, KFUPM, fall 2025. A group project; this is my part of it.',
      problem: 'Given the body, hand, face and lip keypoints of a person signing (86 points per frame), write out the Saudi Sign Language sentence, using the Isharah dataset.',
      built: 'AutoSign, a model that maps pose sequences straight to text with a GPT-2 decoder, and a set of fixes to the course’s transformer baseline, shared as a patch because the original code has no license.',
      result: 'AutoSign’s word error rate on the development set fell from 90.0% after the first epoch to 61.7% after 24 epochs. The baseline as published never got below 100%; the cause was padding that self-attention was never told to ignore.',
      learned: 'Both failures were the model ignoring its input, once through a decoder that wrote the same likely sentence and once through attention to padding, and both were found by reading what the model actually output.',
    },
    ar: {
      context: 'مقرر ICS 471 في Deep Learning، جامعة الملك فهد، خريف 2025. مشروع جماعي، وهذا نصيبي منه.',
      problem: 'انطلاقًا من الـ pose keypoints للجسم واليدين والوجه والشفتين لشخص يؤدي الإشارة (86 نقطة في كل frame)، اكتب جملة لغة الإشارة السعودية، باستخدام مجموعة بيانات إشارة.',
      built: 'نموذج AutoSign الذي يحوّل الـ pose sequence إلى نص مباشرة بـ decoder من GPT-2، ومجموعة إصلاحات لنموذج الـ Transformer الأساسي في المقرر، نُشرت على شكل patch لأن الشيفرة الأصلية بلا ترخيص.',
      result: 'انخفض الـ WER (نسبة الخطأ في الكلمات) لنموذج AutoSign على مجموعة الـ dev من 90.0% بعد أول epoch إلى 61.7% بعد 24 epoch. أما النموذج الأساسي كما نُشر فلم ينزل عن 100%، والسبب padding لم يُحجب عن الـ self-attention.',
      learned: 'كان الفشلان كلاهما تجاهلًا من النموذج لمدخلاته، مرة عبر decoder يكتب الجملة الأكثر احتمالًا نفسها، ومرة عبر الانتباه إلى الـ padding، واكتُشف كلاهما بقراءة ما يخرجه النموذج فعلًا.',
    },
  },
  'bzip2-fuzzing': {
    en: {
      context: 'SWE 326 Software Testing, KFUPM, fall 2025. A team of three.',
      problem: 'How much of bzip2’s code does a greybox fuzzer actually reach, and why does the rest stay dark?',
      built: 'Control-flow graphs of the single-file bzip2, two AFL++ campaigns of more than 24 hours each (compression and decompression), coverage reports with lcov, and a script that paints the coverage back onto the graphs.',
      result: 'Together the two campaigns reached 65.9% line coverage (1,986 of 3,013 lines) and 63.2% function coverage, against 41.8% and 28.5% line coverage for each campaign alone.',
      learned: 'Compression and decompression reach largely different code, so a campaign on one mode alone badly understates what fuzzing can reach.',
    },
    ar: {
      context: 'مقرر SWE 326 في Software Testing، جامعة الملك فهد، خريف 2025. فريق من ثلاثة.',
      problem: 'ما مقدار شيفرة bzip2 الذي يصل إليه الـ fuzzer فعلًا، ولماذا يبقى الباقي معتمًا؟',
      built: 'الـ control-flow graphs لنسخة bzip2 ذات الملف الواحد، وحملتا fuzzing بأداة AFL++ تجاوزت كلٌّ منهما 24 ساعة (للضغط وفك الضغط)، وتقارير تغطية بأداة lcov، وبرنامج يلوّن التغطية على الـ graphs.',
      result: 'بلغت الحملتان معًا تغطية 65.9% من الأسطر (1,986 من 3,013 سطرًا) و63.2% من الدوال، مقابل 41.8% و28.5% من الأسطر لكل حملة وحدها.',
      learned: 'يصل الضغط وفك الضغط إلى أجزاء مختلفة إلى حد كبير من الشيفرة، فحملة على وضع واحد وحده تقلّل كثيرًا من تقدير ما يمكن أن يصل إليه الـ fuzzing.',
    },
  },
  'kaggle-imbalanced-classification': {
    en: {
      context: 'ICS 485 Machine Learning, KFUPM, fall 2025. A class competition on Kaggle.',
      problem: 'A private Kaggle competition on an anonymised table: eleven features, missing values, and a binary label where one class is much rarer, scored by F1 on the rare class.',
      built: 'A full workflow in a notebook: inspection (one feature was another rescaled, and missingness itself was predictive), nine model families with tuned decision thresholds, stacking and blending. A second notebook asks how many labels the model needs, with active learning.',
      result: 'On out-of-fold predictions the best blend (70% XGBoost, 20% LightGBM, 10% CatBoost, threshold 0.39) reached F1 0.70. In the active-learning study, least-confidence and entropy sampling both reached minority-class F1 0.51 with 350 labels.',
      learned: 'With a rare class the decision threshold is a parameter to tune like any other: the best blend used 0.39, not the default 0.5.',
    },
    ar: {
      context: 'مقرر ICS 485 في Machine Learning، جامعة الملك فهد، خريف 2025. مسابقة للمقرر على Kaggle.',
      problem: 'مسابقة خاصة على Kaggle لجدول مجهول الأسماء: إحدى عشرة خاصية، وقيم مفقودة، وتصنيف ثنائي إحدى فئتيه أندر بكثير، والتقييم بمقياس F1 للفئة النادرة.',
      built: 'مسار عمل كامل في دفتر واحد: فحص البيانات (كانت إحدى الخواص نسخة مكبّرة من أخرى، وكان غياب القيمة نفسه مفيدًا للتنبؤ)، وتسع عائلات من النماذج بـ decision thresholds مضبوطة، ودمج النماذج بالـ stacking والـ blending. ودفتر ثانٍ يسأل كم label يحتاج النموذج، بالـ Active Learning.',
      result: 'على التنبؤات الـ out-of-fold بلغ أفضل مزيج (70% XGBoost و20% LightGBM و10% CatBoost، بعتبة 0.39) قيمة F1 تساوي 0.70. وفي دراسة الـ Active Learning بلغت طريقتا least-confidence وentropy كلتاهما F1 تساوي 0.51 للفئة النادرة بـ350 label.',
      learned: 'مع فئة نادرة يصبح الـ decision threshold معاملًا يُضبط كغيره: استخدم أفضل مزيج العتبة 0.39 لا القيمة الافتراضية 0.5.',
    },
  },
  tazkyah: {
    en: {
      context: 'SWE 363 Web Engineering, KFUPM. A team of three.',
      problem: 'A children’s education initiative needed one site to host its courses and explain its mission to parents.',
      built: 'A course platform with three roles: students sign up, enroll, attend lectures and get materials; instructors add courses, run online classes and share resources; admins manage users, content and the initiative’s details. React on the front end, Node.js with MongoDB behind it, and a documented REST API.',
      result: 'A working platform with authentication, enrollment and resource management, and data models for users, people, courses, resources and enrollments.',
      learned: 'The three roles set the shape of the whole system: each has its own routes in the API and its own permissions.',
    },
    ar: {
      context: 'مقرر SWE 363 في Web Engineering، جامعة الملك فهد. فريق من ثلاثة.',
      problem: 'احتاجت مبادرة لتعليم الأطفال موقعًا واحدًا تستضيف فيه دوراتها وتشرح رسالتها للآباء.',
      built: 'منصة دورات بثلاثة أدوار: الطلاب يسجّلون ويلتحقون بالدورات ويحضرون المحاضرات ويحصلون على المواد، والمدرّسون يضيفون الدورات ويقدّمون الحصص عبر الإنترنت ويشاركون الموارد، والمشرفون يديرون المستخدمين والمحتوى وبيانات المبادرة. واجهة React، وخادم Node.js مع MongoDB، وواجهة REST موثّقة.',
      result: 'منصة تعمل فيها المصادقة والالتحاق بالدورات وإدارة الموارد، مع نماذج بيانات للمستخدمين والأشخاص والدورات والموارد والالتحاقات.',
      learned: 'حدّدت الأدوار الثلاثة شكل النظام كله: لكل دور مساراته في الواجهة البرمجية وصلاحياته.',
    },
  },
  'saudi-railway-system': {
    en: {
      context: 'ICS 321 Database Systems, KFUPM, fall 2024. A team of three.',
      problem: 'A booking system for a Saudi rail network, starting from a database the team designed from an EER diagram.',
      built: 'A 12-table PostgreSQL schema, an Express back end with bcrypt passwords, JWT sessions and role-restricted routes, and a React front end. Passengers search trips, pick seats on a seat map, add dependents, pay and print tickets; staff book for passengers, manage waitlists and assign crews; managers read reports.',
      result: 'A complete booking flow with confirmation emails, plus reports such as trains running today, waitlisted loyalty passengers per class and average load factor per train.',
      learned: 'The schema came first, from an EER diagram, and every feature and report sits on top of it.',
    },
    ar: {
      context: 'مقرر ICS 321 في Database Systems، جامعة الملك فهد، خريف 2024. فريق من ثلاثة.',
      problem: 'نظام حجز لشبكة قطارات سعودية، يبدأ من قاعدة بيانات صمّمها الفريق من مخطط EER.',
      built: 'مخطط PostgreSQL من 12 جدولًا، وخادم Express بكلمات مرور مشفّرة بخوارزمية bcrypt وجلسات JWT ومسارات مقيّدة بالأدوار، وواجهة React. يبحث الركاب عن الرحلات ويختارون مقاعدهم من خريطة المقاعد ويضيفون المرافقين ويدفعون ويطبعون التذاكر، ويحجز الموظفون نيابة عن الركاب ويديرون قوائم الانتظار ويعيّنون الطواقم، ويقرأ المديرون التقارير.',
      result: 'مسار حجز كامل مع رسائل تأكيد بالبريد، وتقارير مثل القطارات العاملة اليوم، وركاب الولاء في قوائم الانتظار لكل درجة، ومتوسط نسبة الإشغال لكل قطار.',
      learned: 'جاء المخطط أولًا من مخطط EER، وكل الخصائص والتقارير مبنية فوقه.',
    },
  },
};
