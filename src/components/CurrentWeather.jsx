
import React from "react";
import {
  WiDaySunny,
  WiSunrise,
  WiSunset,
} from "react-icons/wi";
import { formatTemp } from "../utils/temperature";

const CurrentWeather = ({ weather,unit }) => {

  if(!weather) return null;

  const { location , current , forecast } = weather;

  const astro = forecast.forecastday[0].astro;

  return (
    <section className="mt-10 grid w-full grid-cols-1 gap-6 lg:grid-cols-3">

      {/* Current Weather Card */}
      <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gradient-to-br from-[#172B4D] to-[#111827] p-6 sm:p-8 lg:col-span-2">

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">
              CURRENT WEATHER
            </p>

            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
             {location.name}, {location.country}
            </h2>

            <p className="mt-2 text-sm text-gray-400 sm:text-base">
             {location.localtime}
            </p>


          </div>


          <img
            src={`https:${current.condition.icon}`}
            alt={current.condition.text}
            className="h-24 w-24"
          />

          <WiDaySunny className="text-6xl text-yellow-400 sm:text-7xl" />
        </div>

        <div className="mt-10 flex items-center justify-between">

          <div>
            <h1 className="text-6xl font-bold tracking-tighter sm:text-7xl">
              {formatTemp(current.temp_c, unit)}

              <span className="text-4xl text-gray-400"></span>
            </h1>
          

            <p className="mt-3 text-xl font-medium text-yellow-300">
              {current.condition.text}
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Feels like {formatTemp(current.feelslike_c, unit)}
            </p>
          </div>

          {/* <div className="hidden sm:block">
            <WiDaySunny className="text-[150px] text-yellow-400/80" />
          </div> */}

        </div>
      </div>

      {/* Sunrise & Sunset Cards */}
      <div className="flex flex-col gap-6">

        {/* Sunrise */}
        <div className="flex flex-1 items-center rounded-3xl border border-gray-800 bg-[#151F32] p-6 transition-all duration-300 hover:border-yellow-400/30 hover:bg-[#1a2940]">

          <div className="flex items-center gap-4">
            <WiSunrise className="shrink-0 text-4xl text-yellow-400 sm:text-5xl" />

            <div>
              <p className="text-sm text-gray-400">
                Sunrise
              </p>

              <h3 className="mt-1 text-xl font-semibold sm:text-2xl">
              {astro.sunrise}
              </h3>
            </div>
          </div>

        </div>

        {/* Sunset */}
        <div className="flex flex-1 items-center rounded-3xl border border-gray-800 bg-[#151F32] p-6 transition-all duration-300 hover:border-yellow-400/30 hover:bg-[#1a2940]">

          <div className="flex items-center gap-4">
            <WiSunset className="shrink-0 text-4xl text-yellow-400 sm:text-5xl" />

            <div>
              <p className="text-sm text-gray-400">
                Sunset
              </p>

              <h3 className="mt-1 text-xl font-semibold sm:text-2xl">
              {astro.sunset}
              </h3>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default CurrentWeather;
