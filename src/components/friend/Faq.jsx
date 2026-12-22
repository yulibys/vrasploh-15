export function Faq() {
  return (
    <section
      className="s7"
      aria-label="Вопросы"
      style={{ height: "calc(var(--u)*745)" }}
    >
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 1512 745"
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
        <path d="M51 687v58 M623 687v58 M650 687v58 M1461 687v58" />
        <path strokeDasharray="2 5" d="M636.5 687v58" />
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
        data-go="8"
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
        <button aria-controls="a0-0" aria-expanded="false">
          О чём говорить на первой встрече?
        </button>
        <p id="a0-0" hidden>
          О друге и ваших общих историях. Специально готовиться не нужно. Если
          пока есть только идея, начнём с неё.
        </p>
        <button aria-controls="a0-1" aria-expanded="false">
          А если он сразу догадается?
        </button>
        <p id="a0-1" hidden>
          Можно подыграть или закончить сцену. Актёры умеют импровизировать, а в
          случае сомнений сразу откроют замысел.
        </p>
        <button aria-controls="a0-2" aria-expanded="false">
          Можно ли остановить постановку?
        </button>
        <p id="a0-2" hidden>
          Да. Если другу некомфортно, актёры сразу остановятся и объяснят, что происходит. В обычном финале они сами раскроют замысел.
        </p>
        <button aria-controls="a0-3" aria-expanded="false">
          Можно без камеры?
        </button>
        <p id="a0-3" hidden>
          Да. Снимаем только с предварительного согласия участника. После сцены показываем ему запись и отдельно спрашиваем разрешение на публикацию.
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
