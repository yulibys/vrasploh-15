export function Pricing() {
  return (
    <section
      className="custom c4"
      aria-label="Стоимость"
      style={{ height: "40.75rem" }}
    >
      <svg
        aria-hidden="true"
        className="grid"
        viewBox="0 0 1512 652"
        preserveAspectRatio="none"
      >
        <path d="M51 0L51 652" />
        <path d="M1461 0L1461 652" />
        <path strokeDasharray="2 5" d="M756 0L756 652" />
        <path d="M0 52L1512 52" />
        <path d="M0 600L1512 600" />
        <path d="M756 530L1461 530" />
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
          top: "6.5625rem",
          width: "44.179894179894184%",
          fontSize: "3.5rem",
          lineHeight: "3.6875rem",
        }}
      >
        Стоимость
      </div>
      <div
        className="piece medium title headline"
        style={{
          left: "10.846560846560847%",
          top: "10.125rem",
          width: "37.03703703703704%",
          fontSize: "3.5rem",
          lineHeight: "3.6875rem",
        }}
      >
        постановки
      </div>
      <div
        className="piece "
        style={{
          left: "51.91798941798942%",
          top: "5.4375rem",
          width: "41.9973544973545%",
          fontSize: "1.3125rem",
          lineHeight: "1.875rem",
        }}
      >
        Вы уже ждёте сюрприза. Поэтому мы изучаем ваш распорядок и репетируем
        несколько начал одной истории. Это занимает больше времени и стоит
        дороже.
      </div>
      <div className="budget13">
        <div
          className="choices13"
          role="group"
          aria-label="Ориентировочная стоимость"
        >
          <button type="button" aria-pressed="true">
            от 50 000 ₽
          </button>
          <button type="button" aria-pressed="false">
            от 100 000 ₽
          </button>
          <button type="button" aria-pressed="false">
            от 250 000 ₽
          </button>
        </div>
        <div className="summary13" aria-live="polite">
          <strong>Одна встреча</strong>
          <p>
            Один актёр в знакомом вам месте. Напишем личный сценарий и
            отрепетируем два варианта начала на случай, если вы сразу
            догадаетесь.
          </p>
        </div>
      </div>
      <div
        className="piece"
        style={{
          left: "4.7%",
          top: "33.4375rem",
          width: "42.33%",
          fontSize: "1.125rem",
          lineHeight: "1.5625rem",
        }}
      >
        Точную сумму согласуем после беседы. Сюжет останется в секрете.
      </div>
      <button
        className="piece btn medium"
        data-go="6"
        style={{
          left: "50.0%",
          top: "33.125rem",
          width: "46.62698412698413%",
          height: "4.375rem",
          fontSize: "1.125rem",
        }}
      >
        Обсудить стоимость
      </button>
      <i className="guide" aria-hidden="true"></i>
    </section>
  );
}
