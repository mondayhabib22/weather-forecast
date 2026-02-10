import React, { useState } from "react";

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
  if (desc.includes("overcast")) return "icon-overcast.webp";
  if (desc.includes("fog") || desc.includes("mist")) return "icon-fog.webp";
  return "icon-sunny.webp";
};

export default function HourlyForecast({ forecastData, units }) {
  const [selectedDay, setSelectedDay] = useState(0);
  const [hourlyInterval, setHourlyInterval] = useState("all");

  if (!forecastData) return null;

  const dailyForecasts = {};
  forecastData.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString("en-US");
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = [];
    }
    dailyForecasts[date].push(item);
  });

  const uniqueDays = Object.keys(dailyForecasts).slice(0, 7);
  let selectedDayHours = dailyForecasts[uniqueDays[selectedDay]] || [];

  if (hourlyInterval === "3hours") {
    selectedDayHours = selectedDayHours.filter((_, idx) => idx % 3 === 0);
  } else if (hourlyInterval === "6hours") {
    selectedDayHours = selectedDayHours.filter((_, idx) => idx % 6 === 0);
  }

  return (
    <div className="gap-4 w-full md:w-[500px] bg-[hsl(243,27%,20%)] p-4 rounded-lg shadow-lg">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center w-full flex-wrap gap-2">
          <h6 className="text-white font-semibold text-lg">Hourly Forecast</h6>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="flex-1 min-w-[150px]">
            <label className="text-white text-xs font-semibold mb-1 block">
              Select Day
            </label>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(Number(e.target.value))}
              className="w-full bg-[hsl(243,23%,30%)] text-white outline-none p-2 rounded-lg cursor-pointer hover:bg-[hsl(243,20%,35%)] transition-colors border border-[hsl(243,20%,35%)]"
            >
              {uniqueDays.map((day, idx) => (
                <option key={day} value={idx}>
                  {new Date(day).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="text-white text-xs font-semibold mb-1 block">
              Time Interval
            </label>
            <select
              value={hourlyInterval}
              onChange={(e) => setHourlyInterval(e.target.value)}
              className="w-full bg-[hsl(243,23%,30%)] text-white outline-none p-2 rounded-lg cursor-pointer hover:bg-[hsl(243,20%,35%)] transition-colors border border-[hsl(243,20%,35%)]"
            >
              <option value="all">All Hours</option>
              <option value="3hours">Every 3 Hours</option>
              <option value="6hours">Every 6 Hours</option>
            </select>
          </div>
        </div>
      </div>
      {selectedDayHours.length > 0 ? (
        selectedDayHours.map((item, idx) => {
          const time = new Date(item.dt * 1000);
          const hour = time.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          });
          const icon = getWeatherIcon(item.weather[0].main);
          const temp = Math.round(item.main.temp);
          const unitSymbol = units === "metric" ? "°C" : "°F";
          return (
            <div
              key={idx}
              className="flex items-center justify-between w-full mt-4 bg-[hsl(243,23%,30%)] p-4 rounded-lg hover:bg-[hsl(243,20%,35%)] transition-colors border border-[hsl(243,20%,35%)]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={`/assets/images/${icon}`}
                  alt={item.weather[0].main}
                  className="w-10 h-10 rounded-full"
                />
                <h6 className="text-white font-semibold">{hour}</h6>
              </div>
              <p className="text-white font-semibold text-lg">
                {temp}
                {unitSymbol}
              </p>
            </div>
          );
        })
      ) : (
        <p className="text-white text-center mt-4">No data available</p>
      )}
    </div>
  );
}
