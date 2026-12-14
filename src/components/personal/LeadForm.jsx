export function LeadForm() {
  return (
    <section
      className="s6 form"
      aria-label="Личная беседа"
      style={{ height: "calc(var(--u)*880)" }}
    >
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 1512 880"
        className="grid"
      >
        <path
          transform="translate(0 0)"
          d="M 0 0 L 1512 0 M 51 0 L 51 880 M 1461 0 L 1461 880 M 623 0 L 623 880 M 650 0 L 650 880  M 0 242 L 1512 242 M 0 382 L 1512 382 M 650 530 L 1512 530 M 0 733 L 1512 733 M 0 808 L 1512 808"
        />
        <path
          className="line-draw"
          pathLength="1"
          transform="translate(0 0)"
          d="M 0 90 L 1512 90"
        />
      </svg>
      <div
        className="text t0  medium"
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
        className="text t1  medium"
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
        className="text t2  medium"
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
        Что точно исключить?
      </div>
      <div
        className="text t3  medium"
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
        Чем вы увлекаетесь?
      </div>
      <input
        className="field t4"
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
        className="field t5"
        placeholder="Телефон или телеграм "
        aria-label="Телефон или телеграм "
        autoComplete="off"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*334)",
          width: "50.66138%",
          height: "calc(var(--u)*34)",
        }}
      />
      <input
        className="field t6"
        placeholder="Например, бегаю по утрам и собираю винил"
        aria-label="Например, бегаю по утрам и собираю винил"
        autoComplete="off"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*479)",
          width: "50.66138%",
          height: "calc(var(--u)*34)",
        }}
      />
      <div
        className="text t7  dim"
        style={{
          left: "4.43122%",
          top: "calc(var(--u)*276)",
          width: "34.52381%",
          height: "calc(var(--u)*48)",
          fontSize: "1.0625rem",
          lineHeight: "1.5rem",
          letterSpacing: "-0.05em",
          textAlign: "left",
        }}
      >
        Оставьте контакт. На первой беседе обсудим ваши пожелания и границы.
      </div>
      <div
        className="text t8  medium title"
        style={{
          left: "4.2328%",
          top: "calc(var(--u)*116)",
          width: "16.79894%",
          height: "calc(var(--u)*54)",
          fontSize: "3.25rem",
          lineHeight: "3.375rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        Поговорим
      </div>
      <div
        className="text t9  medium title"
        style={{
          left: "9.52381%",
          top: "calc(var(--u)*170)",
          width: "11.30952%",
          height: "calc(var(--u)*54)",
          fontSize: "3.25rem",
          lineHeight: "3.375rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        о вас?
      </div>
      <input
        className="field t10"
        placeholder="Места, темы или ситуации, которые вам не подходят"
        aria-label="Места, темы или ситуации, которые вам не подходят"
        autoComplete="off"
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*646)",
          width: "50.66138%",
          height: "calc(var(--u)*34)",
        }}
      />
      <button
        className="abs btn medium"
        data-submit=""
        style={{
          left: "42.98942%",
          top: "calc(var(--u)*733)",
          width: "53.63757%",
          height: "calc(var(--u)*75)",
          fontSize: "1.1875rem",
        }}
      >
        Записаться на беседу
      </button>
      <div
        className="answer"
        role="status"
        style={{
          left: "42.98942%",
          top: "calc(var(--u)*826)",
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
          height: "calc(var(--u)*880)",
        }}
      ></i>
      <i className="guide" aria-hidden="true"></i>
    </section>
  );
}
