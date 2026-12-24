import { notify } from "./notify";

export const sellerToasts = {
  requestSent() {
    notify.success(
      "Заявка отправлена",
      "Мы проверим данные и свяжемся с вами",
    );
  },

  requestFailed(error?: unknown) {
    notify.error("Не удалось отправить заявку", error);
  },
};
