import React from "react";
import pic from "../assets/demo.png";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

function HotelCard() {
  const Hotels = [
    {
      name: "Grand",
      rating: 4.5,
      location: "saida",
      price: "120",
      Image: pic,
    },

    {
      name: "Grand",
      rating: 4.5,
      location: "saida",
      price: "120",
      Image: pic,
    },
    {
      name: "Grand",
      rating: 4.5,
      location: "saida",
      price: "120",
      Image: pic,
    },
    {
      name: "Grand",
      rating: 4.5,
      location: "saida",
      price: "120",
      Image:pic,
    },
  ];
  return (
    <>
      <section className="py-12 px-6">
        <h2 className=" text-3xl font-bold text-center mb-4 ">Features Hotels</h2>
        <div className="grid  lg:grid-cols-3 sm:grid-cols-1 md:grid-cols-2 gap-6">
          {Hotels.map((hotel, index) => (
            <div key={index} className='bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300'>
             <img className="h-48 w-full object-cover" src={hotel.Image} />
             
            <div className="p-4" >
              <div className="flex justify-between items-center">
                <h3 className="text-lg text-[#e89755]">{hotel.name}</h3>
              
              <div className="flex items-center text-yellow-500 text-sm">
                <span className="mr-1">{hotel.rating}</span>
                <FaStar />
                </div>
              </div>
              <div className="flex items-center text-gray-500 text-sm">


                <FaMapMarkerAlt className="mr-2" />
             <span>{hotel.location}</span>
             
              </div>
              <div className='flex justify-between items-center pt-2'>

<p className='font-bold text[#e89755]'>{hotel.price}/night</p>
 <button className='mt-4'>Book Now</button>


       </div>
       
       
        </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default HotelCard;
