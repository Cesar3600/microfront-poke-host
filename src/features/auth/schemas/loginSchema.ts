import * as Yup from "yup";
import { constants } from "@/shared/constants/constants";

const validation = constants.validation;

export const loginSchema = Yup.object({
  correo: Yup.string()
    .matches(
      /^[^\s@]+@[a-zA-Z0-9-]{2,}(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/,
      validation.correo_invalido,
    )
    .required(validation.correo_requerido),
  password: Yup.string()
    .min(8, validation.password_min)
    .matches(/[a-z]/, validation.password_minuscula)
    .matches(/[A-Z]/, validation.password_mayuscula)
    .matches(/[0-9]/, validation.password_numero)
    .matches(/[^a-zA-Z0-9]/, validation.password_especial)
    .required(validation.password_requerido),
});
