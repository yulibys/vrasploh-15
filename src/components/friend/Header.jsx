export function Header() {
  return (
    <nav aria-label="Главное меню">
      <button aria-label="Включить тёмную тему" className="switch"></button>
      <button aria-expanded="false" className="hamb">
        Меню
      </button>
      <button
        className="abs link navlink"
        style={{ left: "34.82142857142858%" }}
        data-go="1"
      >
        Как это устроено
      </button>
      <button
        className="abs link navlink"
        style={{ left: "45.07275132275132%" }}
        data-go="3"
      >
        Примеры
      </button>
      <button
        className="abs link navlink"
        style={{ left: "52.51322751322751%" }}
        data-go="5"
      >
        Бюджет
      </button>
      <button
        className="abs link navlink"
        style={{ left: "59.95370370370371%" }}
        data-go="6"
      >
        Команда
      </button>
      <button
        className="abs link navlink"
        style={{ left: "67.69179894179895%" }}
        data-go="7"
      >
        Вопросы
      </button>
      <button
        className="abs link brand"
        style={{ left: "3.1746%", letterSpacing: "-.07em" }}
        data-go="0"
      >
        ВРАСПЛОХ
      </button>
      <button className="abs btn medium" data-go="8">
        Записаться на беседу
      </button>
      <i className="needle"></i>
    </nav>
  );
}
