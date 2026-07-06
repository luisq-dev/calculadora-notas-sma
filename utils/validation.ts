import { z } from 'zod';

function parseNumber(val: string): number {
  return parseFloat(val.replace(',', '.'));
}

const noteField = z
  .string()
  .trim()
  .min(1, 'Este campo es obligatorio')
  .refine((val) => !isNaN(parseNumber(val)), 'Ingrese un número válido')
  .refine((val) => parseNumber(val) >= 0, 'El valor mínimo es 0')
  .refine((val) => parseNumber(val) <= 5, 'El valor máximo es 5');

export const calculatorSchema = z.object({
  asignatura: z.string().trim().optional(),
  corte1: noteField,
  corte2: noteField,
  corte3: noteField,
  parcial: noteField,
});

export const needsSchema = z.object({
  asignatura: z.string().trim().optional(),
  corte1: noteField,
  corte2: noteField,
  corte3: noteField,
  target: noteField,
});

export type CalculatorFormData = z.infer<typeof calculatorSchema>;
export type NeedsFormData = z.infer<typeof needsSchema>;

export function parseFormNumber(val: string): number {
  return parseNumber(val);
}
