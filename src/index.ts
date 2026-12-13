import AareGuru from "./components/AareGuru.vue";

export default AareGuru;

export type {
  CityData,
  ForecastData,
  HistoryData,
  HistoryDataPoint,
  HistoryRange
} from "./composables";
// Export composables
export { useCities, useForecast, useHistory } from "./composables";
// Export types
export type {
  AareData,
  AareGuruEmits,
  AareGuruExposed,
  AareGuruProps,
  AllowedCity,
  RetryEvent,
  WeatherCurrent,
  WeatherForecast,
  WeatherPeriod,
  WeatherToday
} from "./types";
