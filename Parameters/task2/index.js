let thread = {
    title: "Поделитесь книжкой",
    author: "RuBrick",
    total: 23,
    messages: [
        {
            id: 13201,
            date: "2018-01-09",
            text: "Посоветуйте, пожалуйста, с одной стороны подробную, а с другой доступную для понимания книгу по javascript. Спасибо",
            author: { name: "RuBrick", login: "ru_brick", reputation: 3, role: "user" }
        },
        {
            id: 13208,
            date: "2018-01-12",
            text: "Неужели нет хорошей литературы?",
            author: { name: "RuBrick", login: "ru_brick", reputation: 3, role: "user" }
        },
        {
            id: 13209,
            date: "2018-01-12",
            text: "в общем, NodeJS это JS + некоторые доп. модули и объекты. Тебе нужна литература по самому JS и дока на официальном сайте.",
            author: { name: "Popov", login: "popov_ma", reputation: 2310, role: "user" }
        },
        {
            id: 13219,
            date: "2018-01-14",
            text: "В сети много сайтов с хорошими объяснениями + есть курсы.",
            author: { name: "Void", login: "void", reputation: 5005, role: "user" }
        },
        {
            id: 13220,
            date: "2018-01-14",
            text: "Есть большая книга «JavaScript. Подробное руководство», потом смотришь документацию.",
            author: { name: "noname", login: "noname", reputation: 100, role: "user" }
        },
        {
            id: 13250,
            date: "2018-01-19",
            text: "Или можно посмотреть видеокурсы на YouTube! А самое главное — практика! И этот форум — лучшая тренировочная площадка!",
            author: { name: "noname", login: "noname", reputation: 110, role: "user" }
        },
        {
            id: 13259,
            date: "2018-01-20",
            text: "Понял, спасибо!",
            author: { name: "RuBrick", login: "ru_brick", reputation: 13, role: "user" }
        }
    ]
};

// thread — объект темы с массивом messages
// count — сколько сообщений напечатать

function printThreadMessages(thread, count) {
  // Если в теме нет сообщений — выводим ошибку 
  if (thread.messages.length === 0) {
    console.log('Ошибка формата! В теме нет сообщений');
    return;
  }

  let start = thread.messages.length - count;

  if (start < 0) {
    start = 0;
  }

  // Перебираем сообщения от start до конца массива
  for (let i = start; i < thread.messages.length; i++) {
    let msg = thread.messages[i];
    console.log(msg.author.name + ' (репутация: ' + msg.author.reputation + '): ' + msg.text);
  }
}

// Печатаем 5 последних сообщений (самые свежие)
printThreadMessages(thread, 5);

