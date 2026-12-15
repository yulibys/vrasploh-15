export function Rules() {
  return (
    <section
      className="custom c3"
      aria-label="Границы игры"
      style={{ height: "39.75rem" }}
    >
      <svg
        aria-hidden="true"
        className="grid"
        viewBox="0 0 1512 636"
        preserveAspectRatio="none"
      >
        <path d="M51 0L51 636" />
        <path d="M1461 0L1461 636" />
        <path strokeDasharray="2 5" d="M756 0L756 636" />
        <path d="M0 52L1512 52" />
        <path d="M756 228L1461 228" />
        <path d="M756 406L1461 406" />
        <path d="M0 584L1512 584" />
      </svg>
      <i
        className="dot"
        style={{ left: "3.373015873015873%", top: "3.25rem" }}
      ></i>
      <i
        className="dot"
        style={{ left: "4.166666666666667%", top: "3.25rem" }}
      ></i>
      <div
        className="piece medium title headline"
        style={{
          left: "4.497354497354498%",
          top: "5.0rem",
          width: "43.32010582010582%",
          fontSize: "3.5rem",
          lineHeight: "3.6875rem",
        }}
      >
        Границы
      </div>
      <div
        className="piece medium title headline"
        style={{
          left: "10.780423280423282%",
          top: "8.5625rem",
          width: "34.39153439153439%",
          fontSize: "3.5rem",
          lineHeight: "3.6875rem",
        }}
      >
        игры
      </div>
      <div
        className="pic still"
        tabIndex="0"
        style={{
          left: "3.373015873015873%",
          top: "15.3125rem",
          width: "46.62698412698413%",
          height: "21.1875rem",
        }}
      >
        <span>За кадром</span>
      </div>
      <div
        className="piece medium title"
        style={{
          left: "51.91798941798942%",
          top: "5.625rem",
          width: "42.85714285714286%",
          fontSize: "1.5625rem",
          lineHeight: "1.9375rem",
        }}
      >
        Личные границы
      </div>
      <div
        className="piece "
        style={{
          left: "51.91798941798942%",
          top: "8.75rem",
          width: "39.682539682539684%",
          fontSize: "1.125rem",
          lineHeight: "1.5625rem",
        }}
      >
        Заранее исключаем места, людей и темы, которые нельзя затрагивать. Без
        испуга и унижения.
      </div>
      <div
        className="piece medium title"
        style={{
          left: "51.91798941798942%",
          top: "16.5625rem",
          width: "42.3941798941799%",
          fontSize: "1.5625rem",
          lineHeight: "1.9375rem",
        }}
      >
        Стоп-фраза
      </div>
      <div
        className="piece "
        style={{
          left: "51.91798941798942%",
          top: "19.6875rem",
          width: "40.01322751322751%",
          fontSize: "1.125rem",
          lineHeight: "1.5625rem",
        }}
      >
        Выбираете её сами. Как только прозвучит условленная фраза, актёры
        остановятся и представятся.
      </div>
      <div
        className="piece medium title"
        style={{
          left: "51.91798941798942%",
          top: "27.625rem",
          width: "41.66666666666667%",
          fontSize: "1.5625rem",
          lineHeight: "1.9375rem",
        }}
      >
        Камера по договорённости
      </div>
      <div
        className="piece "
        style={{
          left: "51.91798941798942%",
          top: "30.75rem",
          width: "40.145502645502646%",
          fontSize: "1.125rem",
          lineHeight: "1.5625rem",
        }}
      >
        Снимаем только с вашего согласия. Публикацию обсуждаем отдельно после
        просмотра.
      </div>
      <i className="guide" aria-hidden="true"></i>
    </section>
  );
}
