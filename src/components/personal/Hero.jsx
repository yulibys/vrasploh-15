export function Hero() {
  return (
    <section
      className="custom c0"
      aria-label="Розыгрыш для себя"
      style={{ height: "50.125rem" }}
    >
      <svg
        aria-hidden="true"
        className="grid"
        viewBox="0 0 1512 802"
        preserveAspectRatio="none"
      >
        <path d="M0 106L1512 106" />
        <path d="M0 697L1512 697" />
        <path d="M0 781L1512 781" />
        <path d="M51 106L51 802" />
        <path d="M1461 106L1461 802" />
        <path strokeDasharray="2 5" d="M756 106L756 802" />
        <path d="M51 627L756 627" />
      </svg>
      <i
        className="dot"
        style={{ left: "3.373015873015873%", top: "6.625rem" }}
      ></i>
      <i
        className="dot"
        style={{ left: "4.166666666666667%", top: "6.625rem" }}
      ></i>
      <div
        className="piece medium title headline"
        style={{
          left: "4.563492063492064%",
          top: "11.25rem",
          width: "43.91534391534392%",
          fontSize: "6.5625rem",
          lineHeight: "6.6875rem",
        }}
      >
        Постановка
      </div>
      <div
        className="piece medium title headline"
        style={{
          left: "13.624338624338625%",
          top: "17.8125rem",
          width: "33.2010582010582%",
          fontSize: "6.5625rem",
          lineHeight: "6.6875rem",
        }}
      >
        для себя
      </div>
      <div
        className="pic still"
        tabIndex="0"
        style={{
          left: "50.0%",
          top: "6.625rem",
          width: "46.62698412698413%",
          height: "36.9375rem",
        }}
      >
        <span>Время пошло</span>
      </div>
      <div
        className="piece "
        style={{
          left: "4.62962962962963%",
          top: "28.875rem",
          width: "38.955026455026456%",
          fontSize: "1.4375rem",
          lineHeight: "2.0rem",
        }}
      >
        Вы заказываете собственный розыгрыш. Мы узнаём вас, пишем сценарий и
        держим в секрете место и время встречи.
      </div>
      <button
        className="piece btn medium"
        data-go="1"
        style={{
          left: "3.373015873015873%",
          top: "39.1875rem",
          width: "46.62698412698413%",
          height: "4.375rem",
          fontSize: "1.125rem",
        }}
      >
        Как это устроено
      </button>
      <button
        className="piece link  "
        data-swap=""
        style={{
          left: "4.563492063492064%",
          top: "45.4375rem",
          width: "28.43915343915344%",
          fontSize: "1rem",
          lineHeight: "1.375rem",
        }}
      >
        Хочу разыграть друга →
      </button>
      <i className="guide" aria-hidden="true"></i>
    </section>
  );
}
