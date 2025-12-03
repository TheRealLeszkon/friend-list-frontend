import defaultPic from "../assets/noPfp.jpeg";
function SummaryCard({
  name = "Unknown",
  age = 666,
  desc = "I don't Exist!",
  knownFromPlace = "No Where",
  knownFromYear = 2089,
  pic = defaultPic,
}) {
  return (
    <div className="flex h-60 w-full items-center gap-6 rounded-xl border border-gray-200 bg-white p-4 shadow-2xl">
      <div className="flex h-full w-40 items-center justify-center rounded-lg bg-indigo-200 text-4xl font-bold text-indigo-800">
        <img
          src={pic}
          alt="pfp"
          className="h-full w-full object-cover rounded-lg"
        />
      </div>
      <div className="h-full flex-grow space-y-2 p-2 text-gray-800">
        <h1 className="text-3xl font-extrabold text-indigo-700">{name}</h1>
        <h1 className="text-2xl font-semibold">{age} Yrs</h1>
        <h1 className="border-t border-gray-300 pt-2 text-xl font-medium">
          {desc}
        </h1>
        <h1 className="text-lg">
          Known from {knownFromPlace}, {knownFromYear}
        </h1>
      </div>
    </div>
  );
}

export default SummaryCard;
