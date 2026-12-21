function Cards({ image, desc, name }) {
  return (
    <div className=" w-[240px] m-6 p-3 rounded-xl overflow-hidden border border-gray-600 bg-white shadow-md ">
      <img
        src={image}
        alt="food item"
        className="w-full h-33 rounded-xl object-cover"
      />
      <div className="p-3 text-xs text-black-800 flex flex-col">
        <p className="text-lg mb-2 mr-2 text-black font-bold">{name}</p>
        <p>{desc}</p></div>
        <span className=" mt-2.5 inline-block text-xs text-gray-700 border-2 border-gray-200 rounded-2xl px-3 py-1 cursor-pointer">
          Read more
        </span>
      
    </div>
  );
}

export default Cards;
