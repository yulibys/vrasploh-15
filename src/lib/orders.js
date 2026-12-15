export function bindOrders() {
  for (const button of document.querySelectorAll("[data-submit]")) {
    const form = button.closest(".form");
    const status = form.querySelector(".answer");
    button.onclick = async () => {
      const [name, contact, details, limits] = Array.from(
        form.querySelectorAll(".field"),
        (input) => input.value.trim(),
      );
      if (!name || !contact) {
        status.textContent = "Укажите имя и контакт для связи.";
        return;
      }
      const budget = form
        .querySelector("input:checked")
        ?.parentElement.textContent.trim();
      button.disabled = true;
      status.textContent = "Отправляем…";
      try {
        if (location.protocol === "file:" || !window.ordersEnabled) {
          status.textContent = "Демо. Отправка пока не подключена.";
          return;
        }
        const response = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            contact,
            details,
            limits,
            budget,
            personal: form.classList.contains("s6"),
          }),
        });
        if (response.status === 429) {
          status.textContent = "Подождите пару секунд и повторите.";
          return;
        }
        if (!response.ok) throw Error();
        status.textContent = "Заявка отправлена. Мы свяжемся с вами.";
        form.querySelectorAll(".field").forEach((field) => (field.value = ""));
      } catch {
        status.textContent = "Не удалось отправить. Попробуйте позже.";
      } finally {
        button.disabled = false;
      }
    };
  }
}
