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

export default function DailyForecast({ forecastData, units }) {
  if (!forecastData) return null;

  const dailyForecasts = {};
  forecastData.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString("en-US");
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = item;
    }
  });

  const uniqueDays = Object.values(dailyForecasts).slice(0, 7);
  const days = uniqueDays.map((item) => {
    const date = new Date(item.dt * 1000);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  });

  return (
    <div className="mt-20 w-full">
      <h6 className="text-white">Daily Forecast</h6>

      <div className="mt-4 flex gap-4 w-full overflow-x-auto md:grid md:grid-cols-7 md:gap-4">
        {uniqueDays.map((item, i) => {
          const icon = getWeatherIcon(item.weather[0].main);
          const maxTemp = Math.round(item.main.temp_max);
          const minTemp = Math.round(item.main.temp_min);
          const unitSymbol = units === "metric" ? "°C" : "°F";
          return (
            <div
              key={i}
              className="bg-[hsl(243,27%,20%)] p-4 rounded-lg min-w-[120px] md:w-full flex items-center flex-col gap-2"
            >
              <p className="text-white">{days[i]}</p>
              <img
                src={`/assets/images/${icon}`}
                alt={item.weather[0].main}
                className="w-10 h-10 rounded-full"
              />

              <div className="flex items-center gap-6">
                <p className="text-white">
                  {maxTemp}
                  {unitSymbol}
                </p>
                <p className="text-white">
                  {minTemp}
                  {unitSymbol}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
