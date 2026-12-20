/**
 * Interface text in English and Arabic. Page content (the About text, projects, education and
 * so on) lives in src/data; this file holds only the words of the interface itself.
 * `{n}`, `{time}`, `{side}` and `{link}` are filled in by the code that uses the string.
 * The notes themselves are in English only; the Arabic pages link to them.
 */

export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];

/** The address of a page in the given language: `/cv/` in English is `/ar/cv/` in Arabic. */
export function localPath(lang: Lang, path: string): string {
  return lang === 'ar' ? `/ar${path}` : path;
}

/** "3 notes" in English; in Arabic the noun takes the dual, plural or singular as the number asks. */
export function countNotes(lang: Lang, n: number): string {
  if (lang === 'en') return `${n} ${n === 1 ? 'note' : 'notes'}`;
  if (n === 1) return 'ملاحظة واحدة';
  if (n === 2) return 'ملاحظتان';
  if (n % 100 >= 3 && n % 100 <= 10) return `${n} ملاحظات`;
  return `${n} ملاحظة`;
}

export const strings = {
  en: {
    site: {
      name: 'Omar Abdalla',
      nav: { about: 'About', work: 'Work', notes: 'Notes', puzzles: 'Puzzles', cv: 'CV' },
      mainNav: 'Main',
      dark: 'Dark mode',
      light: 'Light mode',
      themeLabel: 'Switch between light and dark mode',
      otherLang: 'العربية',
      otherLangLabel: 'Read this page in Arabic',
    },
    home: {
      about: 'About me',
      notes: 'Notes, by topic',
      notesLead: 'Each subject starts with its story, then the chapters.',
      allNotes: 'All notes →',
      work: 'Selected work',
      workLead: 'Projects with code you can read.',
      moreProjects: 'More projects →',
      play: 'Take a break',
      cvLink: 'CV →',
    },
    optimizers: {
      legend: 'Your pointer is the minimum.',
      tips: [
        'Small steps along a noisy gradient',
        'Builds speed, overshoots, swings back',
        'Scales each coordinate by its own gradient history',
        'Adam plus weight decay, which pulls it back toward the cross at the centre',
        'Every step has the same length; only the direction is learned',
      ],
    },
    project: {
      all: 'All projects',
      problem: 'The problem',
      built: 'The work',
      result: 'The result',
      learned: 'What I took from it',
      code: 'Code and report on GitHub →',
    },
    cv: {
      title: 'CV',
      description: 'Education, experience, projects and honors of Omar Abdalla.',
      pdf: 'Download the PDF',
      education: 'Education',
      experience: 'Experience',
      projects: 'Projects',
      honors: 'Honors and activities',
      contact: 'Contact:',
    },
    notes: {
      title: 'Notes',
      description: 'Notes on the courses Omar Abdalla has taken, sorted by topic.',
      intro: 'What I write as I learn, sorted by topic. The KAUST subjects start with a story: the whole subject in one sitting, for someone new to it. The source is on',
      github: 'GitHub',
      language: '',
      startHere: 'Start here',
      storyLine: 'The whole subject as one story, for someone new to it',
      minRead: 'min read',
      min: 'min',
    },
    notFound: {
      title: 'Not found',
      text: 'This page doesn’t exist. Try the',
      home: 'home page',
      or: 'or the',
      notes: 'notes',
    },
    chess: {
      title: 'Chess puzzle',
      board: 'Chess board',
      level: 'Difficulty',
      levels: { easiest: 'Easiest', easier: 'Easier', normal: 'Normal', harder: 'Harder', hardest: 'Hardest' },
      loading: 'Loading a puzzle from Lichess…',
      white: 'White',
      black: 'Black',
      toMove: '{side} to move. Find the best move.',
      toMoveMany: '{side} to move. Find the best move ({n} moves to go).',
      wrong: 'Not that one. Try again.',
      illegal: 'That move isn’t legal here.',
      right: 'Right. Now the reply…',
      solved: 'Solved!',
      mate: 'Checkmate. Solved!',
      answer: 'Show the answer',
      next: 'New puzzle',
      rating: 'Rating {n}',
      open: 'open on Lichess',
      saved: 'Lichess could not be reached, so this one is from a saved set',
    },
    sudoku: {
      title: 'Sudoku',
      gridLabel: 'Sudoku board',
      level: 'Difficulty',
      easy: 'Easy',
      medium: 'Medium',
      hard: 'Hard',
      undo: 'Undo',
      erase: 'Erase',
      notes: 'Notes',
      off: 'off',
      on: 'on',
      fill: 'Fill notes',
      hint: 'Hint',
      newGame: 'New game',
      row: 'row',
      col: 'column',
      empty: 'empty',
      solved: 'Solved in {time}!',
      toGo: '{n} to go',
      mistakes: '{n} mistakes',
    },
  },
  ar: {
    site: {
      name: 'عمر عبدالله',
      nav: { about: 'نبذة', work: 'أعمالي', notes: 'ملاحظات', puzzles: 'ألغاز', cv: 'السيرة الذاتية' },
      mainNav: 'القائمة الرئيسية',
      dark: 'الوضع الداكن',
      light: 'الوضع الفاتح',
      themeLabel: 'التبديل بين الوضع الفاتح والداكن',
      otherLang: 'English',
      otherLangLabel: 'Read this page in English',
    },
    home: {
      about: 'نبذة عنّي',
      notes: 'الملاحظات حسب الموضوع',
      notesLead: 'يبدأ كل مقرر بقصته ثم تأتي الفصول. نص الملاحظات بالإنجليزية.',
      allNotes: 'كل الملاحظات ←',
      work: 'أعمال مختارة',
      workLead: 'مشاريع يمكنك قراءة شيفرتها.',
      moreProjects: 'مشاريع أخرى ←',
      play: 'خذ استراحة',
      cvLink: 'السيرة الذاتية ←',
    },
    optimizers: {
      legend: 'مؤشّرك هو النقطة الدنيا.',
      tips: [
        'خطوات صغيرة على gradient فيه ضجيج (noisy)',
        'يكتسب momentum، ثم يتجاوز الهدف ويعود',
        'يضبط الـ step size لكل إحداثي بحسب تاريخ الـ gradient فيه',
        'هو Adam مع weight decay يشدّه نحو العلامة في المنتصف',
        'كل الخطوات بالطول نفسه، والاتجاه وحده يتغيّر (sign)',
      ],
    },
    project: {
      all: 'كل المشاريع',
      problem: 'المشكلة',
      built: 'العمل',
      result: 'النتيجة',
      learned: 'ما خرجت به',
      code: 'الشيفرة والتقرير على GitHub (بالإنجليزية) ←',
    },
    cv: {
      title: 'السيرة الذاتية',
      description: 'تعليم عمر عبدالله وخبرته ومشاريعه وجوائزه.',
      pdf: 'تنزيل ملف PDF (بالإنجليزية)',
      education: 'التعليم',
      experience: 'الخبرة',
      projects: 'المشاريع',
      honors: 'الجوائز والأنشطة',
      contact: 'للتواصل:',
    },
    notes: {
      title: 'الملاحظات',
      description: 'ملاحظات عمر عبدالله على المقررات التي درسها، مرتّبة حسب الموضوع.',
      intro: 'ما أكتبه وأنا أتعلّم، مرتّبًا حسب الموضوع. تبدأ مقررات كاوست بقصة تروي المقرر كله في جلسة واحدة لمن هو جديد عليه. نص الملاحظات بالإنجليزية، ومصدرها على',
      github: 'GitHub',
      language: 'الملاحظات نفسها بالإنجليزية.',
      startHere: 'ابدأ من هنا',
      storyLine: 'المقرر كله في قصة واحدة لمن هو جديد عليه',
      minRead: 'دقيقة قراءة',
      min: 'د',
    },
    notFound: {
      title: 'الصفحة غير موجودة',
      text: 'هذه الصفحة غير موجودة. جرّب',
      home: 'الصفحة الرئيسية',
      or: 'أو',
      notes: 'الملاحظات',
    },
    chess: {
      title: 'لغز شطرنج',
      board: 'رقعة الشطرنج',
      level: 'المستوى',
      levels: { easiest: 'الأسهل', easier: 'سهل', normal: 'متوسط', harder: 'صعب', hardest: 'الأصعب' },
      loading: 'جارٍ تحميل لغز من Lichess…',
      white: 'الأبيض',
      black: 'الأسود',
      toMove: 'دور {side}. جد أفضل نقلة.',
      toMoveMany: 'دور {side}. جد أفضل نقلة (بقي {n} نقلات).',
      wrong: 'ليست هذه. حاول مرة أخرى.',
      illegal: 'هذه النقلة غير مسموحة هنا.',
      right: 'صحيح. والآن الرد…',
      solved: 'حُلّ اللغز!',
      mate: 'كش مات. حُلّ اللغز!',
      answer: 'أظهر الحل',
      next: 'لغز جديد',
      rating: 'التصنيف {n}',
      open: 'افتحه على Lichess',
      saved: 'تعذّر الوصول إلى Lichess، فهذا اللغز من مجموعة محفوظة',
    },
    sudoku: {
      title: 'سودوكو',
      gridLabel: 'لوحة السودوكو',
      level: 'المستوى',
      easy: 'سهل',
      medium: 'متوسط',
      hard: 'صعب',
      undo: 'تراجع',
      erase: 'مسح',
      notes: 'ملاحظات',
      off: 'إيقاف',
      on: 'تشغيل',
      fill: 'تعبئة الملاحظات',
      hint: 'تلميح',
      newGame: 'لعبة جديدة',
      row: 'الصف',
      col: 'العمود',
      empty: 'فارغة',
      solved: 'حُلّت في {time}!',
      toGo: 'بقي {n}',
      mistakes: 'الأخطاء: {n}',
    },
  },
} as const;

export type Strings = (typeof strings)['en'];
