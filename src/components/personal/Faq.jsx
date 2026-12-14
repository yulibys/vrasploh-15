export function Faq() {
  return (
    <section
      className="s5"
      aria-label="Вопросы"
      style={{ height: "calc(var(--u)*687)" }}
    >
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 1512 687"
        className="grid"
      >
        <path
          transform="translate(0 0)"
          d="M 0 0 L 1512 0 M 51 0 L 51 687 M 1461 0 L 1461 687 M 623 0 L 623 687 M 650 0 L 650 687 M 0 242 L 650 242  M 0 587 L 1512 587"
        />
        <path
          className="line-draw"
          pathLength="1"
          transform="translate(0 0)"
          d="M 0 91 L 1512 91"
        />
      </svg>
      <div
        className="text t0  medium title"
        style={{
          left: "4.36508%",
          top: "calc(var(--u)*121)",
          width: "32.87037%",
          height: "calc(var(--u)*48)",
          fontSize: "3.25rem",
          lineHeight: "3rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        Остались
      </div>
      <div
        className="text t1  medium title"
        style={{
          left: "11.90476%",
          top: "calc(var(--u)*167)",
          width: "27.6455%",
          height: "calc(var(--u)*48)",
          fontSize: "3.25rem",
          lineHeight: "3rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        вопросы?
      </div>
      <button
        className="abs btn medium"
        data-go="6"
        style={{
          left: "4.43122%",
          top: "calc(var(--u)*478)",
          width: "21.36243%",
          height: "calc(var(--u)*62)",
          fontSize: "1.125rem",
        }}
      >
        Записаться на беседу
      </button>
      <div className="faq">
        <button aria-controls="a1-0" aria-expanded="false">
          Я узнаю дату заранее?
        </button>
        <p id="a1-0" hidden>
          Нет. После оплаты у нас около двух недель. Место и время выберем сами
          с учётом вашего распорядка.
        </p>
        <button aria-controls="a1-1" aria-expanded="false">
          Можно ли отказаться от съёмки?
        </button>
        <p id="a1-1" hidden>
          Да. Обсудим это заранее. Снимать и публиковать запись будем только с
          вашего разрешения.
        </p>
        <button aria-controls="a1-2" aria-expanded="false">
          Как я узнаю, что всё закончилось?
        </button>
        <p id="a1-2" hidden>
          Актёры представятся и расскажут, с какой реплики начался розыгрыш.
        </p>
        <button aria-controls="a1-3" aria-expanded="false">
          Нужно ли придумывать сюжет?
        </button>
        <p id="a1-3" hidden>
          Нет. Расскажите, что вас смешит, а сценарий мы напишем сами.
        </p>
      </div>
      <i
        className="dot"
        style={{ left: "3.37302%", top: "calc(var(--u)*91)" }}
      ></i>
      <i
        className="axis"
        aria-hidden="true"
        style={{
          left: "42.09656%",
          top: "calc(var(--u)*0)",
          height: "calc(var(--u)*687)",
        }}
      ></i>
      <i className="guide" aria-hidden="true"></i>
    </section>
  );
}
