import * as Yup from "yup";
import { constants } from "@/shared/constants/constants";

const v = constants.validation;

export const registerSchema = Yup.object({
  correo: Yup.string()
    .matches(
      /^[^\s@]+@[a-zA-Z0-9-]{2,}(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/,
      v.correo_invalido,
    )
    .required(v.correo_requerido),
  password: Yup.string()
    .min(8, v.password_min)
    .matches(/[a-z]/, v.password_minuscula)
    .matches(/[A-Z]/, v.password_mayuscula)
    .matches(/[0-9]/, v.password_numero)
    .matches(/[^a-zA-Z0-9]/, v.password_especial)
    .required(v.password_requerido),
  confirmar_password: Yup.string()
    .oneOf([Yup.ref("password")], v.password_no_coincide)
    .required(v.password_requerido),
});
