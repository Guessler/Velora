import { notify } from "./notify";

export const authToasts = {
  registered() {
    notify.success("Аккаунт создан", "Войдите, чтобы продолжить");
  },

  signedIn() {
    notify.success("Вы вошли в аккаунт");
  },

  signedOut() {
    notify.success("Вы вышли из аккаунта");
  },

  failed(message: string) {
    notify.error(message);
  },
};
