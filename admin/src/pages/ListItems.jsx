// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const API_URL = "http://localhost:5000/api/food"; // your backend

// const ListItems = () => {
//   const [foods, setFoods] = useState([]);

//   useEffect(() => {
//     // fetch all food items
//     axios.get(`${API_URL}/list`) // assuming backend has /list route
//       .then(res => {
//         setFoods(res.data);
//       })
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Food Items</h2>
//       <ul>
//         {foods.map(food => (
//           <li key={food._id}>
//             {food.name} - ₹{food.price}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default ListItems;
