/**
 * Функция масштабирует число value из диапазона [inMin, inMax] в диапазон [outMin, outMax] с
 * использованием линейной интерполяции. При выходе числа value за пределы диапазона [inMin, inMax]
 * будет возвращен результат линейной экстраполяции
 */
export function mapValue(value: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  if (inMin === inMax) return outMin;
  if (outMin === outMax) return outMin;
  const ratio = (value - inMin) / (inMax - inMin);
  return outMin + ratio * (outMax - outMin);
}
