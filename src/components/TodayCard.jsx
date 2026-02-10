import React from "react";

const getWeatherIcon = (description) => {
  const desc = description.toLowerCase();
  if (desc.includes("cloud")) return "icon-partly-cloudy.webp";
  if (desc.includes("rain")) return "icon-rain.webp";
  if (desc.includes("storm") || desc.includes("thunder"))
    return "icon-storm.webp";
  if (desc.includes("drizzle")) return "icon-drizzle.webp";
  if (desc.includes("snow")) return "icon-snow.webp";
  if (desc.includes("clear") || desc.includes("sunny"))
    return "icon-sunny.webp";
  if (desc.includes("fog") || desc.includes("mist")) return "icon-fog.webp";
  return "icon-sunny.webp";
};

export default function TodayCard({ weatherData, units }) {
  if (!weatherData) return null;

  const now = new Date();
  const timeString = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const dateString = now.toLocaleDateString("en-US", { weekday: "long" });
  const description = weatherData.weather[0].main;
  const icon = getWeatherIcon(description);
  const temp = Math.round(weatherData.main.temp);
  const unitSymbol = units === "metric" ? "°C" : "°F";

  return (
    <div className="rounded-lg overflow-hidden">
      <div className="relative">
        <img
          src="/assets/images/bg-today-large.svg"
          className="w-full h-64 md:h-96 object-cover"
          alt="background"
        />

        <div className="absolute inset-0 flex items-center justify-between px-4 md:px-8">
          <div>
            <h4 className="text-white text-2xl font-bold">
              {weatherData.name}, {weatherData.sys.country}
            </h4>
            <p className="text-white text-sm">
              {dateString}, {timeString}
            </p>
          </div>

          <div className="flex items-center">
            <img
              src={`/assets/images/${icon}`}
              alt={description}
              className="w-20 h-20"
            />
            <h2 className="text-white text-6xl font-bold">
              {temp}
              {unitSymbol}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
