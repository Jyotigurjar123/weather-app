
import {
  WiHumidity,
  WiStrongWind,
  WiBarometer,
  WiDaySunny,
  WiHorizon
} from "react-icons/wi";

function WeatherDetails({ weather }) {

  if (!weather) return null;

  const current = weather.current;

  const details = [
    {
      title: "Humidity",
      value: `${current.humidity}%`,
      icon: <WiHumidity />,
      description: "Air moisture"
    },
    {
      title: "Wind Speed",
      value: `${current.wind_kph} km/h`,
      icon: <WiStrongWind />,
      description: "Current wind speed"
    },
    {
      title: "Pressure",
      value: `${current.pressure_mb} hPa`,
      icon: <WiBarometer />,
      description: "Atmospheric pressure"
    },
    {
      title: "UV Index",
      value: current.uv,
      icon: <WiDaySunny />,
      description: "UV intensity"
    },
    {
      title: "Visibility",
      value: `${current.vis_km} km`,
      icon: <WiHorizon />,
      description: "Viewing distance"
    }
  ];

  return (
    <section className="mt-10">

      <h2 className="text-2xl font-semibold">
        Weather Details
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Important weather information for your location.
      </p>

<div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {details.map((item) => (

          <div
            key={item.title}
            className="rounded-2xl border border-gray-800 bg-[#151F32] p-5 transition hover:border-blue-500/50"
          >

            <div className="flex items-center justify-between">

              <p className="text-sm text-gray-400">
                {item.title}
              </p>

              <span className="text-3xl text-blue-400">
                {item.icon}
              </span>

            </div>

            <h3 className="mt-4 text-2xl font-bold">
              {item.value}
            </h3>

            <p className="mt-2 text-xs text-gray-500">
              {item.description}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default WeatherDetails;
