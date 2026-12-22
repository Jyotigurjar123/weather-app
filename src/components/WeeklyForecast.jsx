 import { formatTemp } from "../utils/temperature";

function WeeklyForecast({ weather , unit }) {

  if (!weather) return null;

  const forecast = weather.forecast.forecastday;

  return (
    <section className="mt-10">

      <h2 className="text-2xl font-semibold">
        Daily Forecast
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Upcoming weather conditions for your location.
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-800 bg-[#151F32]">

        {forecast.map((item, index) => {

          const date = new Date(`${item.date}T00:00:00`);

          const dayName =
            index === 0
              ? "Today"
              : date.toLocaleDateString("en-US", {
                  weekday: "long"
                });

          return (

            <div
              key={item.date}
              className={`grid grid-cols-[1fr_auto_auto] items-center gap-3 px-4 py-5 sm:grid-cols-[1fr_1fr_auto_auto_auto] sm:px-6 ${
                index !== forecast.length - 1
                  ? "border-b border-gray-800"
                  : ""
              }`}
            >

              {/* Day */}
              <div>
                <h3 className="font-medium">
                  {dayName}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {item.date}
                </p>
              </div>

              {/* Weather Icon and Condition */}
              <div className="flex items-center gap-2">

                <img
                  src={`https:${item.day.condition.icon}`}
                  alt={item.day.condition.text}
                  className="h-12 w-12"
                />

                <span className="hidden text-sm text-gray-400 sm:block">
                  {item.day.condition.text}
                </span>

              </div>

              {/* Maximum Temperature */}
              <div className="text-right">
                <p className="text-xs text-gray-500 sm:hidden">
                  High
                </p>

                <span className="font-semibold">
                  {formatTemp(item.day.maxtemp_c, unit)}
                </span>
              </div>

              {/* Minimum Temperature */}
              <div className="hidden text-right sm:block">
                <span className="text-gray-400">
                  {formatTemp(item.day.mintemp_c, unit)}
                </span>
              </div>

              {/* Rain Chance */}
              <div className="hidden text-right sm:block">
                <p className="text-xs text-gray-500">
                  Rain
                </p>

                <span className="text-sm text-blue-400">
                  {item.day.daily_chance_of_rain}%
                </span>
              </div>

            </div>

          );

        })}

      </div>

    </section>
  );
}

export default WeeklyForecast;
