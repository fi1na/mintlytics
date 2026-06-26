import { useState, useCallback } from "react";
import { useAppDispatch } from "../store/hooks";
import { addEngineer } from "../store/settingsSlice";
import type { Role } from "../constants/roles";

interface FormState {
  name: string;
  email: string;
  phone: string;
  role: Role;
}

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  role: "secondary",
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string) {
  return /^\+?[\d\s\-]{8,}$/.test(phone);
}

export function useEngineerForm(onSuccess: () => void) {
  const dispatch = useAppDispatch();

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const update = useCallback(
    <K extends keyof FormState>(key: K, value: FormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: "" }));
    },
    [],
  );

  const validate = useCallback((): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!isValidEmail(form.email)) next.email = "Invalid email";
    if (!isValidPhone(form.phone)) next.phone = "Invalid phone number";
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [form]);

  const submit = useCallback(() => {
    if (!validate()) return;
    dispatch(addEngineer({ ...form, id: Date.now().toString() }));
    setForm(EMPTY_FORM);
    setErrors({});
    onSuccess();
  }, [form, validate, dispatch, onSuccess]);

  const reset = useCallback(() => {
    setForm(EMPTY_FORM);
    setErrors({});
  }, []);

  return { form, errors, update, submit, reset };
}
