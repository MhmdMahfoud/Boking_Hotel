import React from 'react'
import allrooms_2 from '../assets/demo.png'
function MyBoking() {
    const userBookingsData = [
        {
          _id: "bkg_01xa9c7e4bf1452a8def33a1",
          user: "walaa",
           image:allrooms_2,
          hotel: "UrbanStay Central",
          checkInDate: "2025-06-10T15:00:00.000Z",
          checkOutDate: "2025-06-12T11:00:00.000Z",
          totalPrice: 620,
          guests: 2,
          status: "confirmed",
          paymentMethod: "PayPal",
          isPaid: true,
          createdAt: "2025-06-05T12:18:32.101Z",
          updatedAt: "2025-06-06T08:40:00.000Z",
          __v: 0,
        },
        {
          _id: "bkg_02dcbbf9c3fa4317bbac79f9",
          user: "malak",
          image:allrooms_2,
          hotel: "Garden Luxe Hotel",
          checkInDate: "2025-07-01T14:00:00.000Z",
          checkOutDate: "2025-07-03T11:00:00.000Z",
          totalPrice: 780,
          guests: 3,
          status: "cancelled",
          paymentMethod: "Cash",
          isPaid: false,
          createdAt: "2025-06-28T10:00:00.000Z",
          updatedAt: "2025-06-30T17:45:22.900Z",
          __v: 0,
        },
        
      ];
      
  return (
   <table>
    <thead className='flex flex-row  gap-16  w-full'>
<tr>user</tr>
<tr>image</tr>
<tr>total price</tr>
<tr>user</tr>
<tr>image</tr>
<tr>total price</tr>
<tr>user</tr>
<tr>image</tr>
<tr>total price</tr>
     
    </thead>
<tr>{userBookingsData.map((data,index)=>(
    <>
    <tr>{data.user}</tr>
   
    </>
)

)}</tr>
   </table>
  )
}

export default MyBoking