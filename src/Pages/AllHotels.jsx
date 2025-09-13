import React from 'react'
import allrooms_1 from '../assets/demo.png'
import { useNavigate } from 'react-router';
import { FaStar } from 'react-icons/fa';

function AllHotels() {
    const navigate=useNavigate()
    const roomsData = [
        {
          _id: "a1f64c7197bc1234abcd9012",
          hotel: "Alpine View Lodge",
          city: "ggSA",
          address: "112 Mountain Rd, Aspen, Colorado, USA",
          roomType: "King Suite",
          pricePerNight: 450,
          rating: 2,
          amenities: ["Balcony", "Sea View", "High-Speed WiFi"],
          images: allrooms_1,
          isAvailable: true,
          createdAt: "2025-04-12T09:15:00.000Z",
          updatedAt: "2025-04-12T09:15:00.000Z",
          __v: 0,
        },
        {
          _id: "a1f64c7197bc1234abcd9011111111",
          hotel: "Alpine View Lodge",
          city: "USA",
          address: "112 Mountain Rd, Aspen, Colorado, USA",
          roomType: "King Suite",
          pricePerNight: 450,
          rating: 2,
          amenities: ["Balcony", "Sea View", "High-Speed WiFi"],
          images: allrooms_1,
          isAvailable: true,
          createdAt: "2025-04-12T09:15:00.000Z",
          updatedAt: "2025-04-12T09:15:00.000Z",
          __v: 0,
        },
      ];
  return (
 <>
<div className='grid  gap-8 pl-10 '>

     {roomsData.map((roomData,index)=>(
        <>
      
<img  onClick={ ()=>navigate(`/rooms/${roomData._id}`)}


src={roomData.images} key={index} className=' max-h-65 rounded-2xl shadow-lg object-cover cursor-pointer'/>
    <p>{roomData.city}</p>
    <p>{roomData.hotel}</p>
      <div  className="flex items-center text-yellow-400 mb-2">
                      {Array.from({length:roomsData.rating}).map((_,i)=>(<FaStar key={i} />))}
                              
                            </div>
  
    </>
)
    ) 
      

     }
</div>
 </>
  )
}

export default AllHotels