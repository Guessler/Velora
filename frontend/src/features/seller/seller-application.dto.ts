import * as z from "zod";

export const SELLER_TYPES = [
  "SELF_EMPLOYED",
  "SOLE_PROPRIETOR",
  "LEGAL_ENTITY",
] as const;

export const SELLER_CATEGORIES = [
  "clothing",
  "shoes",
  "accessories",
  "electronics",
  "home",
  "beauty",
  "other",
] as const;

const optionalText = z.preprocess(
  (value) =>
    typeof value === "string" && value.trim() === "" ? undefined : value,
  z.string().trim().max(200).optional(),
);

export const SellerApplicationSchema = z
  .object({
    sellerType: z.enum(SELLER_TYPES),
    fullName: z
      .string()
      .trim()
      .min(2, "Укажите ФИО")
      .max(200, "ФИО слишком длинное"),
    country: z
      .string()
      .trim()
      .min(2, "Укажите страну регистрации")
      .max(100),
    inn: z
      .string()
      .trim()
      .regex(/^\d{10}(\d{2})?$/, "ИНН должен содержать 10 или 12 цифр"),
    ogrnip: optionalText,
    ogrn: optionalText,
    legalName: optionalText,
    storeName: z
      .string()
      .trim()
      .min(2, "Укажите название магазина")
      .max(120),
    description: z
      .string()
      .trim()
      .min(30, "Описание должно содержать минимум 30 символов")
      .max(1000, "Описание должно содержать не более 1000 символов"),
    category: z.enum(SELLER_CATEGORIES),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s()-]{10,20}$/, "Укажите корректный номер телефона"),
    email: z.email({ error: "Укажите корректный email" }).trim(),
    consent: z
      .boolean()
      .refine((value) => value, "Необходимо согласие на обработку данных"),
  })
  .superRefine((value, context) => {
    if (value.sellerType === "SOLE_PROPRIETOR" && !value.ogrnip) {
      context.addIssue({
        code: "custom",
        path: ["ogrnip"],
        message: "Укажите ОГРНИП",
      });
    }

    if (value.sellerType === "LEGAL_ENTITY") {
      if (!value.ogrn) {
        context.addIssue({
          code: "custom",
          path: ["ogrn"],
          message: "Укажите ОГРН",
        });
      }

      if (!value.legalName) {
        context.addIssue({
          code: "custom",
          path: ["legalName"],
          message: "Укажите полное наименование организации",
        });
      }
    }
  });

export type SellerApplicationInput = z.infer<typeof SellerApplicationSchema>;

export type SellerApplicationErrors = Partial<
  Record<keyof SellerApplicationInput, string[]>
>;

export type SellerApplicationState =
  | { ok: true; id: string }
  | {
      ok: false;
      message?: string;
      errors?: SellerApplicationErrors;
    }
  | undefined;
