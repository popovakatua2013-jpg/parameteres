let allMessages = [
    {author: "zloy-zloy", text: "А у кого какой мобильный??", edited: true},
    {author: "zloy-zloy", text: "Я с андроидом. Уже 3 года живёт...", edited: false},
    {author: "МамаЗузу", text: "Айфон в своё время успешно сдох...", edited: false},
    {author: "void", text: "У меня андроид...", edited: false},
    {author: "mama", text: "Айфон.", edited: false},
    {author: "mama", text: "Почему не отвечаешь?", edited: false},
    {author: "void", text: "Дэвид Хэрман...", edited: false},
    {author: "void", text: "Marijn Haverbeke...", edited: false},
    {author: "void", text: "Ленюсь.", edited: false},
    {author: "void", text: "Пока оценивать нечего.", edited: false},
    {author: "void", text: "Не по-русски как-то...", edited: false},
    {author: "ivanov", text: "Чип и Дейл прикольно...", edited: false},
    {author: "ivanov", text: "hello, world", edited: true},
    {author: "void", text: "Сейчас напишу книгу по JS.", edited: false},
    {author: "ivanov", text: "Спасибо.", edited: false},
    {author: "ivanov", text: "Смысл такого видео?...", edited: true},
    {author: "void", text: "Поделитесь видеоканалами по js.", edited: false},
    {author: "void", text: "Ничего не понравилось.", edited: false}
];

function getMessagesStats(messages) {
  // Счётчики: начинаем с нуля
  let edited = 0;     // отредактированные
  let notEdited = 0;  // не отредактированные

  // Перебираем все сообщения в массиве
  for (let i = 0; i < messages.length; i++) {
    // messages[i].edited — true или false
    // Если edited === true — сообщение редактировалось
    if (messages[i].edited) {
      edited++;       // увеличиваем счётчик отредактированных
    } else {
      notEdited++;    // иначе — увеличиваем счётчик не отредактированных
    }
  }

  // total — общее количество сообщений (длина массива)
  // edited — сколько отредактировано
  // notEdited — сколько не отредактировано
  return {
    total: messages.length,
    edited: edited,
    notEdited: notEdited
  };
}

// Вызываем функцию и печатаем результат
console.log(getMessagesStats(allMessages));