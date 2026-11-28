import { getTodayDateString, formatFriendlyDate } from '../utils/storage';

export default function Header({ menuLocation, menuDate } = {}) {
  const todayFriendly = formatFriendlyDate(getTodayDateString());

  return (
    <header className="font-sans mb-7 sm:mb-9">

      <div className="bg-[#ACCFA3] border border-[#91b587] rounded-lg px-5 py-5 sm:px-6">

        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <span className="text-sm font-medium text-[#40583b]">
            Purdue University
            {menuLocation ? ` / ${menuLocation}` : ''}
          </span>

          <span className="bg-[#F0E9B6] text-[#40583b] border border-[#c9bf89] px-3 py-1 rounded text-xs -rotate-2">
            {menuDate || todayFriendly}
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-[#29483d]">
          Boil<span className="text-[#744577]">It.</span>
        </h1>

        <p className="text-sm sm:text-base text-[#40583b] mt-3 max-w-xs">
          A little less guessing, a little better eating.
        </p>

        <div className="w-16 h-1 bg-[#744577] rounded-sm mt-4 -rotate-2" />

      </div>

    </header>
  );
}