import type { Pair } from "@/types";
import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY

export function useWeather() {
  const fetchWeather = async (pair: Pair) => {
    const { city, country } = pair
    try {
      const geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${city}, ${country}&appid=${API_KEY}`
      const { data: geoData } = await axios(geoUrl)
      const { lat, lon }= geoData[0]
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      const { data } = await axios(url)
      console.log(data);
      
    } catch (error) {
      console.log(error);
    }
  }
  return {
    fetchWeather
  }
}