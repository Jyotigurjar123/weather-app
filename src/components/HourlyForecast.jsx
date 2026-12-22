import { formatTemp } from "../utils/temperature";

function HourlyForecast({ weather , unit}) {

  if (!weather) return null;

  const hourlyData = weather.forecast.forecastday.flatMap(
    (day) => day.hour
  );

  const currentTime = weather.location.localtime_epoch;

  const upcomingHours = hourlyData
    .filter((hour) => hour.time_epoch >= currentTime)
    .slice(0, 6);

  return (
    <section className="mt-10">

      <h2 className="text-2xl font-semibold">
        Hourly Forecast
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Weather forecast for the upcoming hours.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

        {upcomingHours.map((item) => (

          <div
            key={item.time_epoch}
            className="rounded-2xl border border-gray-800 bg-[#151F32] p-5 text-center transition hover:-translate-y-1 hover:border-blue-500/50"
          >

            <p className="text-sm text-gray-400">
              {item.time.split(" ")[1]}
            </p>

            <img
              src={`https:${item.condition.icon}`}
              alt={item.condition.text}
              className="mx-auto my-3 h-14 w-14"
            />

            <h3 className="text-2xl font-bold">
              {formatTemp(item.temp_c, unit)}
            </h3>

            <p className="mt-2 text-xs text-gray-500">
              {item.condition.text}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default HourlyForecast;
