export function Header() {
  return (
    <nav aria-label="Главное меню">
      <button aria-label="Включить тёмную тему" className="switch"></button>
      <button aria-expanded="false" className="hamb">
        Меню
      </button>
      <button
        className="abs link navlink"
        style={{ left: "33.3994708994709%" }}
        data-go="1"
      >
        Как это устроено
      </button>
      <button
        className="abs link navlink"
        style={{ left: "44.21296296296296%" }}
        data-go="2"
      >
        Ожидание
      </button>
      <button
        className="abs link navlink"
        style={{ left: "52.51322751322751%" }}
        data-go="3"
      >
        Границы игры
      </button>
      <button
        className="abs link navlink"
        style={{ left: "60.81349206349206%" }}
        data-go="4"
      >
        Стоимость
      </button>
      <button
        className="abs link navlink"
        style={{ left: "69.11375661375662%" }}
        data-go="5"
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
      <button className="abs btn medium" data-go="6">
        Записаться на беседу
      </button>
      <i className="needle"></i>
    </nav>
  );
}
