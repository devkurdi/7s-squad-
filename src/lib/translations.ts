import { Language } from '@/store/useAppStore';

type TranslationKey = keyof typeof translations.badini;

const translations = {
  badini: {
    // Navbar
    appName: '7S SQUAD PSYAR',
    login: 'خۆتۆمارکرن',
    logout: 'چوونەدەر',
    admin: 'ئەدمین',
    langBadini: 'بادینی',
    langSorani: 'سۆرانی',

    // Home
    welcomeTitle: 'بخێرهاتی بۆ 7S SQUAD PSYAR',
    welcomeSubtitle: 'تۆ بەرهەڤی بۆ تاقیکرنا زانیاریێن خۆ؟',
    startQuiz: 'دەست ب پرسیارکرنێ بکە',
    viewLeaderboard: 'ڕێزبەندییان ببینە',
    discordJoin: 'پەیوەندیێ ب مەکەن ل دیسکۆردێ',

    // Quiz
    chooseCategory: 'کیش قۆناغ یان جۆرێ پرسیار دڤێت？',
    startCategory: 'دەست پێ بکە',
    backToCategories: 'زڤڕین بۆ جۆران',
    questionOf: 'پرسیارا',
    timer: 'دەمژمێر',
    points: 'خاڵ',
    correctAnswers: 'بەرسڤێن درست',
    score: 'خاڵێن تە',
    nextQuestion: 'پرسیارا بهێت',
    finishQuiz: 'پرسیارکردن ب دوماهی هات',
    noQuestions: 'چ پرسیار د ڤی جۆری دا نینن',
    quizComplete: 'پرسیارکردن ب دوماهی هات!',
    yourScore: 'خاڵێن تە',
    correctCount: 'بەرسڤێن درست',
    totalQuestions: 'کۆیێ پرسیاران',
    playAgain: 'دووبارە یاری بکە',
    goHome: 'بزڤڕە مال',
    seconds: 'چرکە',
    timeLeft: 'دەمێ مای',

    // Answer validation
    correctAnswer: 'بەرسڤ دروسته',
    wrongAnswer: 'ببوورە بەرسڤ خەلەتە، بەرسڤا درست ئەڤەیە:',
    timeoutAnswer: 'دەم ب دوماهی هات! بەرسڤا درست ئەڤەیە:',

    // Admin
    adminPassword: 'پەیڤا نهێنی',
    enterPassword: 'پەیڤا نهێنی بنویسە...',
    loginAdmin: 'چوونەژوورێ',
    wrongPassword: 'پەیڤا نهێنی خەلەتە!',
    addQuestion: 'پرسیارەکا نوو زێدە بکە',
    addCategory: 'جۆرەکێ نوو زێدە بکە',
    deleteQuestion: 'پرسیارێ ژێببە',
    questionText: 'دەقێ پرسیارێ',
    optionA: 'هەلبژارتنا ئەی',
    optionB: 'هەلبژارتنا بی',
    optionC: 'هەلبژارتنا سی',
    optionD: 'هەلبژارتنا دی',
    correctOption: 'بەرسڤا درست',
    category: 'جۆرێ پرسیارێ',
    save: 'پاشکەفت بکە',
    cancel: 'هەلوەشاندن',
    categoryName: 'ناڤێ جۆری',
    questionsCount: 'ژمارا پرسیاران',
    manageQuestions: 'برێڤەبرنا پرسیاران',
    noCategories: 'چ جۆر نینن، بەری نوکا جۆرەکێ دروست بکە',

    // Leaderboard
    leaderboard: 'ڕێزبەندی',
    rank: 'پلە',
    name: 'ناڤ',
    totalScore: 'کۆیێ خاڵان',
    correct: 'درست',
    yourRank: 'پلە و ڕێزبەندییا تە',
    notInTop100: 'تۆ د ناڤ ١٠٠ کەسێن ئێکێ دا نینی',
    top100: '١٠٠ باشترین',

    // Profile
    enterName: 'ناڤێ خۆ بنویسە...',
    uploadAvatar: 'وێنەی باربکە',
    chooseAvatar: 'ئاڤاتارەکی هەلبژێرە',
    saveProfile: 'پڕۆفایلی پاشکەفت بکە',
    welcome: 'بخێرهاتی',

    // Category names
    science: 'زانستی',
    religious: 'ئایینی',
    general: 'گشتی',
    history: 'مێژوویی',
    geography: 'جوگرافی',
    sports: 'وەرزشی',
    technology: 'تەکنۆلۆژیا',
    literature: 'ئەدەبی',

    // Auth
    register: 'تۆمارکرن',
    loginMode: 'چوونەژوورێ',
    registerMode: 'تۆمارکرن',
    password: 'پەیڤا نهێنی',
    confirmPassword: 'دووبارە پەیڤا نهێنی',
    enterPassword: 'پەیڤا نهێنی بنویسە...',
    enterConfirmPassword: 'دووبارە پەیڤا نهێنی بنویسە...',
    deleteAccount: 'ژێبرنا ئەکاونتی',
    logoutBtn: 'دەرچوون',
    nameExists: 'ئەڤ ناڤە پێشتر هاتیە تۆمارکرن',
    passwordMismatch: 'پەیڤێن نهێنی وەک ئێک نینن',
    nameRequired: 'ناڤێ خۆ بنویسە',
    passwordRequired: 'پەیڤا نهێنی بنویسە',
    deleteConfirm: 'بۆ ژێبرنا ئەکاونتی ناڤ و پەیڤا نهێنی بنویسە',
    accountDeleted: 'ئەکاونت ژێچوو',
    loginSuccess: 'ب سەرکەفتیانە چوو د ژوور دا',
    registerSuccess: 'تۆمارکرن ب سەرکەفت',
    nameNotFound: 'ئەڤ ناڤە نینە',
    wrongPasswordAuth: 'پەیڤا نهێنی خەلەتە',

    // Admin Account Management
    createAccount: 'دروستکرنا ئەکاونتی',
    deleteAccountAdmin: 'ژێبرنا ئەکاونتی',
    accountName: 'ناڤێ ئەکاونتی',
    accountPassword: 'پەیڤا نهێنی',
    confirmAccountPassword: 'دووبارە پەیڤا نهێنی',
    createSuccess: 'ئەکاونت ب سەرکەفتیانە هاتە دروستکرن',
    deleteSuccess: 'ئەکاونت ب سەرکەفتیانە ژێچوو',
    allAccounts: 'هەمی ئەکاونت',
    noAccounts: 'چ ئەکاونت نینن',
 },

  sorani: {
    // Navbar
    appName: '7S SQUAD PSYAR',
    login: 'خۆتۆمارکردن',
    logout: 'چوونەدەر',
    admin: 'ئەدمین',
    langBadini: 'بادینی',
    langSorani: 'سورانی',

    // Home
    welcomeTitle: 'بەخێربێیت بۆ 7S SQUAD PSYAR',
    welcomeSubtitle: 'ئامادەیت بۆ تاقیکردنەوەی زانیارییەکانت؟',
    startQuiz: 'دەست بە پرسیارکردن بکە',
    viewLeaderboard: 'ڕێزبەندییەکان ببینە',
    discordJoin: 'پەیوەندیمان پێوە بکە لە دیسکۆرد',

    // Quiz
    chooseCategory: 'چ قۆناغ یان جۆرە پرسیار دەوێت؟',
    startCategory: 'دەست پێ بکە',
    backToCategories: 'گەڕانەوە بۆ جۆرەکان',
    questionOf: 'پرسیاری',
    timer: 'کاتژمێر',
    points: 'خاڵ',
    correctAnswers: 'وەڵامی دروست',
    score: 'خاڵەکانت',
    nextQuestion: 'پرسیاری داهاتوو',
    finishQuiz: 'پرسیارکردن تەواو بوو',
    noQuestions: 'هیچ پرسیارێک نییە لەم جۆرەدا',
    quizComplete: 'پرسیارکردن تەواو بوو!',
    yourScore: 'خاڵەکانت',
    correctCount: 'وەڵامی دروست',
    totalQuestions: 'کۆی پرسیارەکان',
    playAgain: 'دووبارە یاری بکە',
    goHome: 'بگەڕێوە ماڵەوە',
    seconds: 'چرکە',
    timeLeft: 'کاتی ماوە',

    // Answer validation
    correctAnswer: 'وەڵام دروستە',
    wrongAnswer: 'ببورە وەڵام هەڵەیە، وەڵامی دروست ئەمەیە:',
    timeoutAnswer: 'کات تەواو بوو! وەڵامی دروست ئەمەیە:',

    // Admin
    adminPassword: 'وشەی نهێنی',
    enterPassword: 'وشەی نهێنی بنووسە...',
    wrongPassword: 'وشەی نهێنی هەڵەیە!',
    addQuestion: 'پرسیارێکی نوێ زیاد بکە',
    addCategory: 'جۆرێکی نوێ زیاد بکە',
    deleteQuestion: 'پرسیارێک بسڕەوە',
    questionText: 'دەقی پرسیار',
    optionA: 'هەڵبژاردنی ئە',
    optionB: 'هەڵبژاردنی بە',
    optionC: 'هەڵبژاردنی جە',
    optionD: 'هەڵبژاردنی دە',
    correctOption: 'وەڵامی دروست',
    category: 'جۆری پرسیار',
    save: 'پاشەکەوت بکە',
    cancel: 'هەڵوەشاندنەوە',
    categoryName: 'ناوی جۆر',
    questionsCount: 'ژمارەی پرسیارەکان',
    manageQuestions: 'بەڕێوەبردنی پرسیارەکان',
    noCategories: 'هیچ جۆرێک نییە، سەرەتا جۆرێک دروست بکە',
    loginAdmin: 'چوونەژوورێ',

    // Leaderboard
    leaderboard: 'ڕێزبەندییەکان',
    rank: 'پلە',
    name: 'ناو',
    totalScore: 'کۆی خاڵ',
    correct: 'دروست',
    yourRank: 'پلە و ڕێزبەندییەکانت',
    notInTop100: 'تۆ لە ناو ١٠٠ کەسەکەدا نییت',
    top100: '١٠٠ باشترینەکان',

    // Profile
    enterName: 'ناوی خۆ بنووسە...',
    uploadAvatar: 'وێنە باربکە',
    chooseAvatar: 'ئاڤاتار هەڵبژێرە',
    saveProfile: 'پرۆفایل پاشەکەوت بکە',
    welcome: 'بەخێربێیت',

    // Category names
    science: 'زانستی',
    religious: 'ئایینی',
    general: 'گشتی',
    history: 'مێژوویی',
    geography: 'جۆگرافی',
    sports: 'وەرزشی',
    technology: 'تەکنۆلۆژیا',
    literature: 'ئەدەبی',

    // Auth
    register: 'تۆمارکردن',
    loginMode: 'چوونەژوورەوە',
    registerMode: 'تۆمارکردن',
    password: 'وشەی نهێنی',
    confirmPassword: 'دووبارە وشەی نهێنی',
    enterPassword: 'وشەی نهێنی بنووسە...',
    enterConfirmPassword: 'دووبارە وشەی نهێنی بنووسە...',
    deleteAccount: 'سڕینەوەی ئەکاونت',
    logoutBtn: 'دەرچوون',
    nameExists: 'ئەم ناوە پێشتر تۆمار کراوە',
    passwordMismatch: 'وشەی نهێنی یەک ناگرێتەوە',
    nameRequired: 'ناوی خۆ بنووسە',
    passwordRequired: 'وشەی نهێنی بنووسە',
    deleteConfirm: 'بۆ سڕینەوەی ئەکاونت ناو و وشەی نهێنی بنووسە',
    accountDeleted: 'ئەکاونت ژێ چوو',
    loginSuccess: 'بە سەرکەوتوویی چوونە ژوورەوە',
    registerSuccess: 'تۆمارکردن سەرکەوتوو بوو',
    nameNotFound: 'ئەم ناوە نییە',
    wrongPasswordAuth: 'وشەی نهێنی هەڵەیە',

    // Admin Account Management
    createAccount: 'دروستکردنی ئەکاونت',
    deleteAccountAdmin: 'سڕینەوەی ئەکاونت',
    accountName: 'ناوی ئەکاونت',
    accountPassword: 'وشەی نهێنی',
    confirmAccountPassword: 'دووبارە وشەی نهێنی',
    createSuccess: 'ئەکاونت بە سەرکەوتوویی دروستکرا',
    deleteSuccess: 'ئەکاونت بە سەرکەوتوویی سڕایەوە',
    allAccounts: 'هەموو ئەکاونتەکان',
    noAccounts: 'هیچ ئەکاونتێک نییە',
  },
};

export function t(key: TranslationKey, lang: Language): string {
  return translations[lang][key] || key;
}

export default translations;
