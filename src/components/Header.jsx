import React from "react";

export default function Header({
  onCitySelect,
  theme,
  onThemeChange,
  notificationsEnabled,
  onNotificationsChange,
}) {
  const nigerianCities = [
    "Lagos",
    "Abuja",
    "Kano",
    "Ibadan",
    "Benin City",
    "Kaduna",
    "Katsina",
  ];

  const handleSettingsChange = (e) => {
    const value = e.target.value;
    if (value === "darkmode") {
      onThemeChange("dark");
    } else if (value === "lightmode") {
      onThemeChange("light");
    } else if (value === "notifications") {
      onNotificationsChange();
    }
    e.target.value = "settings";
  };

  const handleCityChange = (e) => {
    if (e.target.value && onCitySelect) {
      onCitySelect(e.target.value);
    }
  };

  const headerBg = theme === "dark" ? "bg-[hsl(243,27%,20%)]" : "bg-white border-b border-gray-300";
  const headerHover = theme === "dark" ? "hover:bg-[hsl(243,23%,30%)]" : "hover:bg-gray-100";
  const headerText = theme === "dark" ? "text-white" : "text-gray-900";

  return (
    <header className="pt-4 flex items-center justify-between gap-2 sm:gap-4 w-full">
      <div className="logo-image">
        <img
          src="/assets/images/logo.svg"
          alt="logo"
          className="h-6 sm:h-8 w-auto rounded-md"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className={`flex items-center p-1 sm:p-2 rounded-lg ${headerBg} ${headerHover} transition-colors`}>
          <img
            src="/assets/images/icon-search.svg"
            alt="cities"
            className="h-5 w-5 mx-2"
          />
          <select
            onChange={handleCityChange}
            defaultValue=""
            className={`bg-transparent ${headerText} outline-none text-sm sm:text-base cursor-pointer hover:text-[hsl(233,67%,56%)] transition-colors px-2`}
          >
            <option value="" disabled>
              Quick Cities
            </option>
            {nigerianCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className={`flex items-center p-1 sm:p-2 rounded-lg ${headerBg} ${headerHover} transition-colors`}>
          <img
            src="/assets/images/icon-units.svg"
            alt="settings"
            className="h-5 w-5 mx-2"
          />
          <select
            onChange={handleSettingsChange}
            defaultValue="settings"
            className={`bg-transparent ${headerText} outline-none text-sm sm:text-base cursor-pointer hover:text-[hsl(233,67%,56%)] transition-colors px-2`}
          >
            <option value="settings">Settings</option>
            <option value="darkmode">☀️ Dark Mode</option>
            <option value="lightmode">🌙 Light Mode</option>
            <option value="notifications">
              {notificationsEnabled ? "🔔" : "🔕"} Notifications
            </option>
          </select>
        </div>
      </div>
    </header>
  );
}
