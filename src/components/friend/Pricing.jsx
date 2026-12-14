export function Pricing() {
  return (
    <section
      className="s5"
      aria-label="Бюджет постановки"
      style={{ height: "calc(var(--u)*692)" }}
    >
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 1512 692"
        className="grid"
      >
        <path
          transform="translate(0 0)"
          d="M 0 0 L 1512 0 M 51 0 L 51 692 M 1461 0 L 1461 692  M 0 226 L 1512 226 M 0 296 L 1512 296 M 0 370 L 1512 370 M 0 397 L 1512 397 M 0 640 L 1512 640 M 623 52 L 623 226 M 650 52 L 650 226 M 383 397 L 383 640 M 410 397 L 410 640 M 982 397 L 982 640 M 1009 397 L 1009 640"
        />
        <path
          className="line-draw"
          pathLength="1"
          transform="translate(0 0)"
          d="M 0 52 L 1512 52"
        />
      </svg>
      <div
        className="text t0  medium title"
        style={{
          left: "4.2328%",
          top: "calc(var(--u)*82)",
          width: "13.88889%",
          height: "calc(var(--u)*54)",
          fontSize: "4rem",
          lineHeight: "3.375rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        Бюджет
      </div>
      <div
        className="text t1  medium title"
        style={{
          left: "9.92063%",
          top: "calc(var(--u)*136)",
          width: "22.8836%",
          height: "calc(var(--u)*54)",
          fontSize: "4rem",
          lineHeight: "3.375rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        постановки
      </div>
      <div
        className="text t2 "
        style={{
          left: "44.11376%",
          top: "calc(var(--u)*112)",
          width: "45.7672%",
          height: "calc(var(--u)*54)",
          fontSize: "1.25rem",
          lineHeight: "1.6875rem",
          letterSpacing: "-0.05em",
          textAlign: "left",
        }}
      >
        Для каждого человека пишем свой сценарий. Во все суммы входят разработка
        идеи, репетиция и работа актёров.
      </div>
      <div
        className="text t3  dim"
        style={{
          left: "4.43122%",
          top: "calc(var(--u)*250)",
          width: "22.75132%",
          height: "calc(var(--u)*24)",
          fontSize: "1.125rem",
          lineHeight: "1.5rem",
          letterSpacing: "-0.06em",
          textAlign: "left",
        }}
      >
        Сравните, что входит в каждую сумму
      </div>
      <div
        className="text t4 "
        style={{
          left: "67.79101%",
          top: "calc(var(--u)*439)",
          width: "17.59259%",
          height: "calc(var(--u)*48)",
          fontSize: "1.125rem",
          lineHeight: "1.5rem",
          letterSpacing: "-0.06em",
          textAlign: "left",
        }}
      >
        Это ориентиры. Точную смету согласуем после беседы.
      </div>
      <button
        className="abs btn medium"
        data-go="8"
        style={{
          left: "66.7328%",
          top: "calc(var(--u)*552)",
          width: "29.89418%",
          height: "calc(var(--u)*62)",
          fontSize: "1.1875rem",
        }}
      >
        Обсудить бюджет
      </button>
      <button
        className="tab"
        data-tab="0"
        style={{
          left: "3.37302%",
          top: "calc(var(--u)*296)",
          width: "21.95767%",
          height: "calc(var(--u)*74)",
          fontSize: "1.625rem",
        }}
      >
        25–50 тыс. ₽
      </button>
      <button
        className="tab"
        data-tab="1"
        style={{
          left: "27.1164%",
          top: "calc(var(--u)*296)",
          width: "22.02381%",
          height: "calc(var(--u)*74)",
          fontSize: "1.625rem",
        }}
      >
        50–100 тыс. ₽
      </button>
      <button
        className="tab"
        data-tab="2"
        style={{
          left: "50.92593%",
          top: "calc(var(--u)*296)",
          width: "21.95767%",
          height: "calc(var(--u)*74)",
          fontSize: "1.625rem",
        }}
      >
        100–500 тыс. ₽
      </button>
      <button
        className="tab"
        data-tab="3"
        style={{
          left: "74.66931%",
          top: "calc(var(--u)*296)",
          width: "21.95767%",
          height: "calc(var(--u)*74)",
          fontSize: "1.625rem",
        }}
      >
        от 500 тыс. ₽
      </button>
      <i className="pointer" style={{ left: "38.13%" }}></i>
      <div
        className="pic"
        id="pricepic"
        style={{
          left: "3.37302%",
          top: "calc(var(--u)*397)",
          width: "21.95767%",
          height: "calc(var(--u)*243)",
        }}
      ></div>
      <div
        style={{
          left: "28.1746%",
          top: "calc(var(--u)*419)",
          width: "36.57407%",
          height: "calc(var(--u)*200)",
        }}
        id="offer"
        aria-live="polite"
      ></div>
      <i
        className="dot"
        style={{ left: "3.37302%", top: "calc(var(--u)*52)" }}
      ></i>
      <i
        className="pair"
        style={{ left: "42.09656%", top: "calc(var(--u)*226)" }}
      ></i>
      <i
        className="axis"
        aria-hidden="true"
        style={{
          left: "42.09656%",
          top: "calc(var(--u)*52)",
          height: "calc(var(--u)*174)",
        }}
      ></i>
      <i className="guide" aria-hidden="true"></i>
    </section>
  );
}
