export function LeadForm() {
  return (
    <section
      className="s8 form"
      aria-label="Беседа"
      style={{ height: "calc(var(--u)*1048)" }}
    >
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 1512 1048"
        className="grid"
      >
        <path
          transform="translate(0 0)"
          d="M 0 0 L 1512 0 M 51 0 L 51 990 M 1461 0 L 1461 990 M 623 0 L 623 990 M 650 0 L 650 990  M 0 242 L 1512 242 M 0 382 L 1512 382 M 650 530 L 1512 530 M 0 843 L 1512 843 M 0 918 L 1512 918"
        />
        <path
          className="line-draw"
          pathLength="1"
          transform="translate(0 0)"
          d="M 0 90 L 1512 90"
        />
        <path d="M51 990v58 M623 990v58 M650 990v58 M1461 990v58" />
        <path strokeDasharray="2 5" d="M636.5 990v58" />
      </svg>
      <div
        className="text t0  medium title"
        style={{
          left: "4.36508%",
          top: "calc(var(--u)*117)",
          width: "32.87037%",
          height: "calc(var(--u)*48)",
          fontSize: "3.25rem",
          lineHeight: "3rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        Поговорим
      </div>
      <div
        className="text t1  medium title"
        style={{
          left: "6.81217%",
          top: "calc(var(--u)*163)",
          width: "32.34127%",
          height: "calc(var(--u)*48)",
          fontSize: "3.25rem",
          lineHeight: "3rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        о вашем друге?
      </div>
      <div
        className="text t2  medium"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*129)",
          width: "50.72751%",
          height: "calc(var(--u)*29)",
          fontSize: "1.375rem",
          lineHeight: "1.8125rem",
          letterSpacing: "-0.06em",
          textAlign: "left",
        }}
      >
        Как к вам обращаться?
      </div>
      <div
        className="text t3  medium"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*280)",
          width: "50.72751%",
          height: "calc(var(--u)*29)",
          fontSize: "1.375rem",
          lineHeight: "1.8125rem",
          letterSpacing: "-0.06em",
          textAlign: "left",
        }}
      >
        Как с вами связаться?
      </div>
      <div
        className="text t4  medium"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*578)",
          width: "50.72751%",
          height: "calc(var(--u)*29)",
          fontSize: "1.375rem",
          lineHeight: "1.8125rem",
          letterSpacing: "-0.06em",
          textAlign: "left",
        }}
      >
        Примерный бюджет проекта <span className="optional">(необязательно)</span>
      </div>
      <div
        className="text t5  medium"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*422)",
          width: "50.72751%",
          height: "calc(var(--u)*29)",
          fontSize: "1.375rem",
          lineHeight: "1.8125rem",
          letterSpacing: "-0.06em",
          textAlign: "left",
        }}
      >
        Кого и с каким поводом поздравляем?{" "}
        <span className="optional">(необязательно)</span>
      </div>
      <input
        className="field t6"
        placeholder="Имя"
        aria-label="Имя"
        autoComplete="off"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*183)",
          width: "50.66138%",
          height: "calc(var(--u)*34)",
        }}
      />
      <input
        className="field t7"
        placeholder="Телефон или Telegram "
        aria-label="Телефон или Telegram "
        autoComplete="off"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*334)",
          width: "50.66138%",
          height: "calc(var(--u)*34)",
        }}
      />
      <input
        className="field t8"
        placeholder="Например, день рождения. Можно оставить пустым"
        aria-label="Повод и несколько слов о друге, необязательно"
        autoComplete="off"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*479)",
          width: "50.66138%",
          height: "calc(var(--u)*34)",
        }}
      />
      <div
        className="text t9  dim"
        style={{
          left: "4.43122%",
          top: "calc(var(--u)*276)",
          width: "34.25926%",
          height: "calc(var(--u)*72)",
          fontSize: "1.0625rem",
          lineHeight: "1.5rem",
          letterSpacing: "-0.05em",
          textAlign: "left",
        }}
      >
        Запишитесь на бесплатную консультацию. Оставьте контакт. Мы договоримся
        о времени беседы. Заказывать розыгрыш сразу не нужно.
      </div>
      <button
        className="abs btn medium"
        data-submit=""
        style={{
          left: "42.98942%",
          top: "calc(var(--u)*843)",
          width: "53.63757%",
          height: "calc(var(--u)*75)",
          fontSize: "1.1875rem",
        }}
      >
        Записаться на беседу
      </button>
      <label
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*637)",
          width: "27.1164%",
          height: "calc(var(--u)*30)",
        }}
      >
        <input type="radio" name="budget" value="0" />
        25–50 тысяч ₽
      </label>
      <label
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*680)",
          width: "27.1164%",
          height: "calc(var(--u)*30)",
        }}
      >
        <input type="radio" name="budget" value="1" />
        50–100 тысяч ₽
      </label>
      <label
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*723)",
          width: "27.1164%",
          height: "calc(var(--u)*30)",
        }}
      >
        <input type="radio" name="budget" value="2" />
        100–500 тысяч ₽
      </label>
      <label
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*766)",
          width: "27.1164%",
          height: "calc(var(--u)*30)",
        }}
      >
        <input type="radio" name="budget" value="3" />
        от 500 тысяч ₽
      </label>
      <label className="budget-unknown" style={{
        left: "74.66931%",
        top: "calc(var(--u)*766)",
        width: "21.95767%",
        height: "calc(var(--u)*30)",
      }}>
        <input type="radio" name="budget" value="unknown" />
        Пока не знаю
      </label>
      <div
        className="answer"
        role="status"
        style={{
          left: "42.98942%",
          top: "calc(var(--u)*934)",
          width: "53.63757%",
          height: "calc(var(--u)*44)",
        }}
      ></div>
      <i
        className="dot"
        style={{ left: "3.37302%", top: "calc(var(--u)*90)" }}
      ></i>
      <i
        className="axis"
        aria-hidden="true"
        style={{
          left: "42.09656%",
          top: "calc(var(--u)*0)",
          height: "calc(var(--u)*990)",
        }}
      ></i>
      <i className="guide" aria-hidden="true"></i>
    </section>
  );
}
