/**
 * Interface text in English and Arabic. Page content (projects, education and so on)
 * lives in src/data; this file holds only the words of the interface itself.
 * `{n}` and `{time}` are filled in by the code that uses the string.
 */

export type Lang = 'en' | 'ar';

export const strings = {
  en: {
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
