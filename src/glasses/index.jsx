import { useState } from "react";

const glassesData = [
  {
        "id": 1,
        "price": 30,
        "name": "GUCCI G8850U",
        "url": "./glassesImage/v1.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    },
    {
        "id": 2,
        "price": 50,
        "name": "GUCCI G8759H",
        "url": "./glassesImage/v2.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    },
    {
        "id": 3,
        "price": 30,
        "name": "DIOR D6700HQ",
        "url": "./glassesImage/v3.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    },
    {
        "id": 4,
        "price": 70,
        "name": "DIOR D6005U",
        "url": "./glassesImage/v4.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    },
    {
        "id": 5,
        "price": 40,
        "name": "PRADA P8750",
        "url": "./glassesImage/v5.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    },
    {
        "id": 6,
        "price": 60,
        "name": "PRADA P9700",
        "url": "./glassesImage/v6.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    },
    {
        "id": 7,
        "price": 80,
        "name": "FENDI F8750",
        "url": "./glassesImage/v7.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    },
    {
        "id": 8,
        "price": 100,
        "name": "FENDI F8500",
        "url": "./glassesImage/v8.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    },
    {
        "id": 9,
        "price": 60,
        "name": "FENDI F4300",
        "url": "./glassesImage/v9.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
    }
];

export default function Glasses() {
  const [selectedGlass, setSelectedGlass] = useState(glassesData[0]);

  return (
    <div className="min-h-screen bg-gray-200 p-8">
      <h1 className="text-center text-2xl font-bold mb-8">
        TRY GLASSES APP ONLINE
      </h1>

      <div className="flex justify-center mb-10">
        <div className="relative w-64">
          <img
            src="./glassesImage/model.jpg"
            alt="model"
            className="w-full"
          />

          <img
            src={selectedGlass.url}
            alt={selectedGlass.name}
            className="absolute top-[25%] left-[22%] w-[55%]"
          />
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow max-w-4xl mx-auto">
        <div className="grid grid-cols-9 gap-4">
          {glassesData.map((glasses) => (
            <img
              key={glasses.id}
              src={glasses.url}
              alt={glasses.name}
              className="cursor-pointer hover:scale-110 transition"
              onClick={() => setSelectedGlass(glasses)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
