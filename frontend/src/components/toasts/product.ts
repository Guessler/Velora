import { notify } from "./notify";

export const productToasts = {
  created(title: string) {
    notify.success("Товар создан", title);
  },

  createFailed(error: unknown) {
    notify.error("Не удалось создать товар", error);
  },

  imageRequired() {
    notify.error("Добавьте хотя бы одну фотографию товара");
  },
};
