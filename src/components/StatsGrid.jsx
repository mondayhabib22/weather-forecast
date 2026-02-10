import React from "react";

export default function StatsGrid({ weatherData, units }) {
  if (!weatherData) return null;

  const feelsLike = Math.round(weatherData.main.feels_like);
  const humidity = weatherData.main.humidity;
  const windSpeed =
    units === "metric"
      ? Math.round(weatherData.wind.speed * 3.6)
      : Math.round(weatherData.wind.speed * 2.237);
  const windUnit = units === "metric" ? "km/h" : "mph";
  const pressure = weatherData.main.pressure;
  const unitSymbol = units === "metric" ? "°C" : "°F";

  const stats = [
    { label: "Feels like", value: `${feelsLike}${unitSymbol}` },
    { label: "Humidity", value: `${humidity}%` },
    { label: "Wind", value: `${windSpeed} ${windUnit}` },
    { label: "Pressure", value: `${pressure} hPa` },
  ];

  return (
    <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {stats.map((s) => (
        <div key={s.label} className="bg-[hsl(243,27%,20%)] p-4 rounded-lg">
          <p className="text-white text-sm">{s.label}</p>
          <h3 className="text-white text-xl">{s.value}</h3>
        </div>
      ))}
    </div>
  );
}
