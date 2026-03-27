
export const getTemperatureColor = (temp: number): string => {

  if (temp < 10) {
    return "#3498DB" // azul
  }

  if (temp >= 10 && temp < 25) {
    return "#F5A623" // laranja claro
  }

  if (temp >= 25 && temp < 35) {
    return "#E67E22" // laranja
  }

  return "#E74C3C" // vermelho
}