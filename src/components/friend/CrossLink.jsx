export function CrossLink() {
  return (
    <section
      className="s9"
      aria-label="Для себя"
      style={{ height: "calc(var(--u)*388)" }}
    >
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 1512 388"
        className="grid"
      >
        <path
          transform="translate(0 0)"
          d="M 0 0 L 1512 0 M 51 0 L 51 388 M 1461 0 L 1461 388  M 0 332 L 1512 332 M 623 54 L 623 332 M 650 54 L 650 332 M 650 208 L 1512 208"
        />
        <path
          className="line-draw"
          pathLength="1"
          transform="translate(0 0)"
          d="M 0 54 L 1512 54"
        />
      </svg>
      <div
        className="text t0  medium title"
        style={{
          left: "4.2328%",
          top: "calc(var(--u)*134)",
          width: "12.63228%",
          height: "calc(var(--u)*54)",
          fontSize: "3.625rem",
          lineHeight: "3.375rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        А если
      </div>
      <div
        className="text t1  medium title"
        style={{
          left: "8.73016%",
          top: "calc(var(--u)*188)",
          width: "28.90212%",
          height: "calc(var(--u)*54)",
          fontSize: "3.625rem",
          lineHeight: "3.375rem",
          letterSpacing: "-0.07em",
          textAlign: "left",
        }}
      >
        разыграть вас?
      </div>
      <div
        className="text t2 "
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*89)",
          width: "47.75132%",
          height: "calc(var(--u)*56)",
          fontSize: "1.3125rem",
          lineHeight: "1.75rem",
          letterSpacing: "-0.06em",
          textAlign: "left",
        }}
      >
        Закажите розыгрыш для себя. В ближайшие две недели после оплаты любая
        случайная встреча может оказаться частью сценария.
      </div>
      <button
        className="abs btn medium"
        data-swap=""
        style={{
          left: "44.17989%",
          top: "calc(var(--u)*241)",
          width: "26.19048%",
          height: "calc(var(--u)*58)",
          fontSize: "1.125rem",
        }}
      >
        Как заказать для себя →
      </button>
      <i
        className="dot"
        style={{ left: "3.37302%", top: "calc(var(--u)*54)" }}
      ></i>
      <i
        className="pair"
        style={{ left: "42.09656%", top: "calc(var(--u)*332)" }}
      ></i>
      <i
        className="axis"
        aria-hidden="true"
        style={{
          left: "42.09656%",
          top: "calc(var(--u)*0)",
          height: "calc(var(--u)*332)",
        }}
      ></i>
      <i className="guide" aria-hidden="true"></i>
    </section>
  );
}
