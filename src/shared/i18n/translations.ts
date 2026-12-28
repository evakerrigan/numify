export type Language = 'ru' | 'en';

export interface Translations {
  operations: {
    add: { label: string; numbersPrompt: string; rangePrompt: string };
    subtract: { label: string; numbersPrompt: string; rangePrompt: string };
    multiply: { label: string; numbersPrompt: string; rangePrompt: string };
    divide: { label: string; numbersPrompt: string; rangePrompt: string };
    all: { label: string; numbersPrompt: string; rangePrompt: string };
  };
  footer: {
    selectOperation: string;
    selectNumbersDefault: string;
    selectRangeDefault: string;
    enterAttemptsLine1: string;
    enterAttemptsLine2: string;
    start: string;
  };
  mobileSetup: {
    title: string;
    setupToggleAriaLabel: string;
    selectOperation: string;
    selectNumbersDefault: string;
    selectRangeDefault: string;
    attemptsCount: string;
    start: string;
    catHint: string;
  };
  numberSelector: {
    tabNumbers: string;
    tabRange: string;
    all: string;
    divideByZeroTitle: string;
  };
  stats: {
    total: string;
    success: string;
    failed: string;
  };
  header: {
    brandSubtitle: string;
    instructionAriaLabel: string;
    resetAriaLabel: string;
    switchLanguageAriaLabel: string;
  };
  instruction: {
    description: string;
    bullets: [string, string, string];
    guideTitle: string;
    steps: string[];
    contactPrefix: string;
  };
  successModal: {
    gifAlt: string;
    congratulations: { title: string; message: string }[];
  };
  notFound: {
    subtitle: string;
    description: string;
    backHome: string;
  };
  gameMessages: {
    selectOperation: string;
    selectAtLeastOneNumber: string;
    cannotDivideByZero: string;
    selectRange: string;
    divideRangeMustIncludePositive: string;
    enterPositiveAttempts: string;
    failedToCreateProblem: string;
    emptyAnswer: string;
    correctAnswer: (expression: string) => string;
    wrongAnswer: (expression: string, expected: number) => string;
  };
  errorBoundary: {
    title: string;
    tryAgain: string;
    reloadPage: string;
  };
}

export const translations: Record<Language, Translations> = {
  ru: {
    operations: {
      add: {
        label: 'Сложение',
        numbersPrompt: 'Выберите одно или несколько чисел для сложения',
        rangePrompt: 'Выберите диапазон чисел для сложения',
      },
      subtract: {
        label: 'Вычитание',
        numbersPrompt: 'Выберите одно или несколько чисел для вычитания',
        rangePrompt: 'Выберите диапазон чисел для вычитания',
      },
      multiply: {
        label: 'Умножение',
        numbersPrompt:
          'Выберите одно или несколько чисел, умножение на которые надо выучить',
        rangePrompt: 'Выберите диапазон чисел для умножения',
      },
      divide: {
        label: 'Деление',
        numbersPrompt:
          'Выберите одно или несколько чисел, деление на которые надо выучить',
        rangePrompt: 'Выберите диапазон чисел для деления',
      },
      all: {
        label: 'Все',
        numbersPrompt: 'Выберите одно или несколько чисел для тренировки',
        rangePrompt: 'Выберите диапазон чисел для тренировки',
      },
    },
    footer: {
      selectOperation: 'Выберите операцию',
      selectNumbersDefault: 'Выберите одно или несколько чисел',
      selectRangeDefault: 'Выберите диапазон чисел',
      enterAttemptsLine1: 'Введите количество',
      enterAttemptsLine2: 'успешных попыток:',
      start: 'Старт',
    },
    mobileSetup: {
      title: 'Настройка игры',
      setupToggleAriaLabel: 'Включить настройку игры',
      selectOperation: 'Выберите операцию',
      selectNumbersDefault: 'Выберите числа',
      selectRangeDefault: 'Выберите диапазон чисел',
      attemptsCount: 'Количество успешных попыток',
      start: 'Старт',
      catHint: 'Выбери задания и жми Старт!',
    },
    numberSelector: {
      tabNumbers: 'Числа',
      tabRange: 'Диапазон',
      all: 'Все',
      divideByZeroTitle: 'На ноль делить нельзя',
    },
    stats: {
      total: 'Всего:',
      success: 'Успешно:',
      failed: 'Неудачно:',
    },
    header: {
      brandSubtitle: 'Тренажёр устного счёта',
      instructionAriaLabel: 'Инструкция',
      resetAriaLabel: 'Сбросить игру',
      switchLanguageAriaLabel: 'Switch to English',
    },
    instruction: {
      description:
        'Приложение для заучивания сложения, вычитания, умножения и деления методом многократного повторения одних и тех же примеров',
      bullets: [
        'Первый раз вы посчитаете ответ.',
        'Второй раз - снова посчитаете.',
        'На последующие повторения этого же примера вы вспомните: "Я же 5 минут назад уже отвечал на этот пример, там было такое то число."',
      ],
      guideTitle: 'Инструкция:',
      steps: [
        'Выберите операцию (сложение, вычитание, умножение или деление).',
        'Выберите числа или диапазон чисел для тренировки.',
        'Укажите количество успешных попыток (рекомендую 100).',
        'Нажмите кнопку «Старт».',
      ],
      contactPrefix: 'tg для связи:',
    },
    successModal: {
      gifAlt: 'Поздравительная гифка',
      congratulations: [
        {
          title: 'Отличная работа!',
          message: 'Вы успешно справились с заданием! 🌟',
        },
        { title: 'Ура!', message: 'Ты справился на отлично! 🌟' },
        { title: 'Молодец!', message: 'Все примеры тебе покорились! 🎉' },
        { title: 'Вот это да!', message: 'Ты просто математический гений! ✨' },
        { title: 'Отличная работа!', message: 'Так держать! 💪' },
        {
          title: 'Ты – супер!',
          message: 'Столько примеров решено верно! 🚀',
        },
        { title: 'Браво!', message: 'Ты отлично потрудился! 👏' },
        {
          title: 'Вау!',
          message: 'Ты щёлкаешь примеры как орешки! 😊',
        },
        { title: 'Поздравляю!', message: 'Ты сегодня на высоте! 🌈' },
        {
          title: 'Ты решил всё!',
          message: 'Теперь можно идти покорять Эверест! 🏔',
        },
        {
          title: 'Готово!',
          message: 'Да ты — человеческий калькулятор! 🤖',
        },
        {
          title: 'Вот это да!',
          message: "Даже учительница сказала бы: 'Вау!' 👩‍🏫✨",
        },
        {
          title: 'Поздравляю!',
          message: 'Ты только что умножил свои навыки на 100! 💯',
        },
        {
          title: 'Шёпотом:',
          message: 'Он/она решает примеры быстрее всех! 😱',
        },
        {
          title: '5 из 5!',
          message: 'Где твоя корона, король/королева математики? 👑',
        },
        { title: 'Тыыыыщь!', message: 'Ты набрал комбо! 🎮' },
        {
          title: 'Ого!',
          message: 'Если бы математика была тортом, ты бы её уже съел! 🍰',
        },
        {
          title: 'Теперь можно отдохнуть... ',
          message: 'Шутка! Давай ещё! 😈',
        },
        {
          title: 'Поздравляем!',
          message: 'Ты только что спас планету от нашествия примеров! 🚀👾',
        },
        {
          title: 'Всё верно!',
          message: 'А теперь беги — твой кот украл пиццу! 🍕',
        },
      ],
    },
    notFound: {
      subtitle: 'Страница не найдена',
      description:
        'К сожалению, запрашиваемая страница не существует или была перемещена.',
      backHome: 'На главную',
    },
    gameMessages: {
      selectOperation: 'Выберите операцию',
      selectAtLeastOneNumber: 'Выберите хотя бы одно число для изучения',
      cannotDivideByZero: 'На ноль делить нельзя. Выберите число больше 0',
      selectRange: 'Выберите диапазон чисел',
      divideRangeMustIncludePositive:
        'Для деления диапазон должен включать числа больше 0',
      enterPositiveAttempts: 'Введите количество успешных попыток (больше 0)',
      failedToCreateProblem:
        'Не удалось составить пример для выбранных параметров',
      emptyAnswer: 'Ответ не может быть пустым',
      correctAnswer: (expression) => `${expression}. Ответ верный.`,
      wrongAnswer: (expression, expected) =>
        `${expression}. Ответ неверный. Правильный ответ: ${expected}`,
    },
    errorBoundary: {
      title: 'Что-то пошло не так.',
      tryAgain: 'Попробовать снова',
      reloadPage: 'Перезагрузить страницу',
    },
  },
  en: {
    operations: {
      add: {
        label: 'Addition',
        numbersPrompt: 'Select one or more numbers for addition',
        rangePrompt: 'Select a number range for addition',
      },
      subtract: {
        label: 'Subtraction',
        numbersPrompt: 'Select one or more numbers for subtraction',
        rangePrompt: 'Select a number range for subtraction',
      },
      multiply: {
        label: 'Multiplication',
        numbersPrompt: 'Select one or more numbers to practice multiplication',
        rangePrompt: 'Select a number range for multiplication',
      },
      divide: {
        label: 'Division',
        numbersPrompt: 'Select one or more numbers to practice division',
        rangePrompt: 'Select a number range for division',
      },
      all: {
        label: 'All',
        numbersPrompt: 'Select one or more numbers to practice',
        rangePrompt: 'Select a number range to practice',
      },
    },
    footer: {
      selectOperation: 'Select an operation',
      selectNumbersDefault: 'Select one or more numbers',
      selectRangeDefault: 'Select a number range',
      enterAttemptsLine1: 'Enter the number of',
      enterAttemptsLine2: 'successful attempts:',
      start: 'Start',
    },
    mobileSetup: {
      title: 'Game Setup',
      setupToggleAriaLabel: 'Toggle game setup',
      selectOperation: 'Select an operation',
      selectNumbersDefault: 'Select numbers',
      selectRangeDefault: 'Select a number range',
      attemptsCount: 'Number of successful attempts',
      start: 'Start',
      catHint: 'Pick your tasks and press Start!',
    },
    numberSelector: {
      tabNumbers: 'Numbers',
      tabRange: 'Range',
      all: 'All',
      divideByZeroTitle: 'Cannot divide by zero',
    },
    stats: {
      total: 'Total:',
      success: 'Correct:',
      failed: 'Wrong:',
    },
    header: {
      brandSubtitle: 'Mental math trainer',
      instructionAriaLabel: 'Instructions',
      resetAriaLabel: 'Reset game',
      switchLanguageAriaLabel: 'Переключить на русский',
    },
    instruction: {
      description:
        'An app for memorizing addition, subtraction, multiplication, and division through repeated practice of the same problems',
      bullets: [
        'The first time, you calculate the answer.',
        'The second time, you calculate it again.',
        'On later repetitions of the same problem, you will recall: "I already answered this 5 minutes ago, the answer was that number."',
      ],
      guideTitle: 'Instructions:',
      steps: [
        'Select an operation (addition, subtraction, multiplication, or division).',
        'Select numbers or a number range to practice.',
        'Enter the number of successful attempts (100 recommended).',
        'Press the "Start" button.',
      ],
      contactPrefix: 'Telegram:',
    },
    successModal: {
      gifAlt: 'Congratulation GIF',
      congratulations: [
        {
          title: 'Great job!',
          message: 'You have successfully completed the task! 🌟',
        },
        { title: 'Hooray!', message: 'You did an amazing job! 🌟' },
        { title: 'Well done!', message: 'You conquered every problem! 🎉' },
        { title: 'Whoa!', message: 'You are a true math genius! ✨' },
        { title: 'Great work!', message: 'Keep it up! 💪' },
        {
          title: 'You rock!',
          message: 'So many problems solved correctly! 🚀',
        },
        { title: 'Bravo!', message: 'You worked hard and nailed it! 👏' },
        { title: 'Wow!', message: 'You crack these problems like nuts! 😊' },
        { title: 'Congrats!', message: 'You are on fire today! 🌈' },
        {
          title: 'All done!',
          message: 'Now you are ready to climb Mount Everest! 🏔',
        },
        {
          title: 'Finished!',
          message: 'You are a human calculator! 🤖',
        },
        {
          title: 'Incredible!',
          message: "Even a math teacher would say: 'Wow!' 👩‍🏫✨",
        },
        {
          title: 'Congratulations!',
          message: 'You just multiplied your skills by 100! 💯',
        },
        {
          title: 'Whispering:',
          message: 'They solve math problems faster than anyone! 😱',
        },
        {
          title: '5 out of 5!',
          message: 'Where is your crown, math royalty? 👑',
        },
        { title: 'Boom!', message: 'You hit a winning combo! 🎮' },
        {
          title: 'Oh my!',
          message: 'If math were a cake, you would have eaten it all! 🍰',
        },
        {
          title: 'Time to rest... ',
          message: 'Just kidding! Let us do another round! 😈',
        },
        {
          title: 'Congratulations!',
          message: 'You just saved the planet from an invasion of math! 🚀👾',
        },
        {
          title: 'All correct!',
          message: 'Now run — your cat stole the pizza! 🍕',
        },
      ],
    },
    notFound: {
      subtitle: 'Page not found',
      description:
        'Sorry, the page you are looking for does not exist or has been moved.',
      backHome: 'Back to Home',
    },
    gameMessages: {
      selectOperation: 'Select an operation',
      selectAtLeastOneNumber: 'Select at least one number to practice',
      cannotDivideByZero:
        'Cannot divide by zero. Select a number greater than 0',
      selectRange: 'Select a number range',
      divideRangeMustIncludePositive:
        'For division, the range must include numbers greater than 0',
      enterPositiveAttempts:
        'Enter the number of successful attempts (greater than 0)',
      failedToCreateProblem:
        'Could not generate a problem for the selected options',
      emptyAnswer: 'Answer cannot be empty',
      correctAnswer: (expression) => `${expression}. Correct!`,
      wrongAnswer: (expression, expected) =>
        `${expression}. Wrong answer. Correct answer: ${expected}`,
    },
    errorBoundary: {
      title: 'Something went wrong.',
      tryAgain: 'Try again',
      reloadPage: 'Reload page',
    },
  },
};

export const getTranslations = (language: Language): Translations =>
  translations[language];
