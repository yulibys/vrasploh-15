export function Reviews() {
  return (
    <section className="s4 reviews" aria-label="Отзывы участников">
      <div className="stage">
        <svg
          aria-hidden="true"
          preserveAspectRatio="none"
          viewBox="0 0 1512 948"
          className="grid"
        >
          <path
            transform="translate(0 0)"
            d="M 0 0 L 1512 0 M 51 0 L 51 948 M 1461 0 L 1461 948  M 0 207 L 1512 207 M 0 641 L 1512 641 M 0 919 L 1512 919 M 264 207 L 264 919 M 291 207 L 291 919 M 1222 207 L 1222 919 M 1249 207 L 1249 919 M 0 524 L 291 524 M 1222 524 L 1512 524 M 530 40 L 530 207 M 557 40 L 557 207 M 623 641 L 623 919 M 650 641 L 650 919 M 623 827 L 1249 827"
          />
          <path
            className="line-draw"
            pathLength="1"
            transform="translate(0 0)"
            d="M 0 40 L 1512 40"
          />
        </svg>
        <div
          className="p0 pic"
          aria-hidden="true"
          style={{
            left: "19.24603%",
            top: "calc(var(--u)*207)",
            width: "61.57407%",
            height: "calc(var(--u)*434)",
            "--tile": "7.25rem",
          }}
        ></div>
        <div
          className="p1 pic"
          aria-hidden="true"
          style={{
            left: "-44.11376%",
            top: "calc(var(--u)*207)",
            width: "61.57407%",
            height: "calc(var(--u)*317)",
            "--tile": "7.25rem",
          }}
        ></div>
        <div
          className="p2 pic"
          aria-hidden="true"
          style={{
            left: "82.60582%",
            top: "calc(var(--u)*207)",
            width: "61.57407%",
            height: "calc(var(--u)*317)",
            "--tile": "7.25rem",
          }}
        ></div>
        <div
          className="text t0  dim"
          style={{
            left: "38.0291%",
            top: "calc(var(--u)*121)",
            width: "25.99206%",
            height: "calc(var(--u)*46)",
            fontSize: "1.25rem",
            lineHeight: "1.4375rem",
            letterSpacing: "-0.07em",
            textAlign: "left",
          }}
        >
          Какие впечатления были у участников, которым заказали постановку
        </div>
        <div
          className="text t1  medium title"
          style={{
            left: "4.16667%",
            top: "calc(var(--u)*63)",
            width: "61.11111%",
            height: "calc(var(--u)*54)",
            fontSize: "4rem",
            lineHeight: "3.375rem",
            letterSpacing: "-0.07em",
            textAlign: "left",
          }}
        >
          Отзывы
        </div>
        <div
          className="text t2  medium title"
          style={{
            left: "11.24339%",
            top: "calc(var(--u)*109)",
            width: "36.70635%",
            height: "calc(var(--u)*54)",
            fontSize: "4rem",
            lineHeight: "3.375rem",
            letterSpacing: "-0.07em",
            textAlign: "left",
          }}
        >
          участников
        </div>
        <div
          className="text t3  dim"
          style={{
            left: "44.11376%",
            top: "calc(var(--u)*734)",
            width: "35.58201%",
            height: "calc(var(--u)*69)",
            fontSize: "1.125rem",
            lineHeight: "1.4375rem",
            letterSpacing: "-0.06em",
            textAlign: "left",
          }}
        >
          У подъезда расстелили ковровую дорожку. Портье берёт пакет, а консьерж
          протягивает ключ и спрашивает, как прошла ночь в номере с видом
          на двор.
        </div>
        <div
          className="text t4  medium title"
          style={{
            left: "20.30423%",
            top: "calc(var(--u)*671)",
            width: "20.7672%",
            height: "calc(var(--u)*74)",
            fontSize: "2.5rem",
            lineHeight: "2.3125rem",
            letterSpacing: "-0.07em",
            textAlign: "left",
          }}
        >
          «Выношу мусор, и тут...»
        </div>
        <div
          className="text t5  medium"
          style={{
            left: "70.50265%",
            top: "calc(var(--u)*850)",
            width: "9.3254%",
            height: "calc(var(--u)*34)",
            fontSize: "1.625rem",
            lineHeight: "2.125rem",
            letterSpacing: "-0.06em",
            textAlign: "right",
          }}
        >
          Даня, 22
        </div>
        <i
          className="dot"
          style={{ left: "3.37302%", top: "calc(var(--u)*40)" }}
        ></i>
        <i className="guide" aria-hidden="true"></i>
        <div className="reviewnav">
          <button aria-label="Предыдущий отзыв">←</button>
          <output aria-live="polite"></output>
          <button aria-label="Следующий отзыв">→</button>
        </div>
      </div>
    </section>
  );
}
