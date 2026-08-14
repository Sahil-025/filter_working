const restaurants = [
  {
    "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "name": "Spice Garden",
    "rating": 4.2,
    "food_type": "North Indian",
    "price_for_two": 350,
    "location": "Pune, Maharashtra",
    "distance": "1.8 km",
    "offers": "20% OFF up to ₹100",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    "name": "South Spice",
    "rating": 4.9,
    "food_type": "South Indian",
    "price_for_two": 450,
    "location": "Mumbai, Maharashtra",
    "distance": "3.1 km",
    "offers": "Flat ₹150 OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    "name": "Dragon Wok",
    "rating": 4.1,
    "food_type": "Chinese",
    "price_for_two": 550,
    "location": "Kolhapur, Maharashtra",
    "distance": "4.4 km",
    "offers": "30% OFF up to ₹150",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    "name": "Bella Italia",
    "rating": 4.8,
    "food_type": "Italian",
    "price_for_two": 650,
    "location": "Bengaluru, Karnataka",
    "distance": "5.7 km",
    "offers": "Buy 1 Get 1 Free",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    "name": "Royal Mughlai",
    "rating": 4.0,
    "food_type": "Mughlai",
    "price_for_two": 750,
    "location": "Hyderabad, Telangana",
    "distance": "7.0 km",
    "offers": "15% OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "00:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "name": "Urban Harvest",
    "rating": 4.7,
    "food_type": "Continental",
    "price_for_two": 900,
    "location": "Delhi, Delhi",
    "distance": "8.3 km",
    "offers": "Free Delivery",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    "name": "Casa Mexicana",
    "rating": 3.9,
    "food_type": "Mexican",
    "price_for_two": 350,
    "location": "Jaipur, Rajasthan",
    "distance": "9.6 km",
    "offers": "₹100 OFF on ₹499",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
    "name": "Thai Basil",
    "rating": 4.6,
    "food_type": "Thai",
    "price_for_two": 450,
    "location": "Ahmedabad, Gujarat",
    "distance": "1.4 km",
    "offers": "25% OFF up to ₹125",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
    "name": "Street Bites",
    "rating": 3.8,
    "food_type": "Fast Food",
    "price_for_two": 550,
    "location": "Chennai, Tamil Nadu",
    "distance": "2.7 km",
    "offers": "20% OFF up to ₹100",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80",
    "name": "Punjabi Tadka",
    "rating": 4.5,
    "food_type": "Punjabi",
    "price_for_two": 650,
    "location": "Nagpur, Maharashtra",
    "distance": "4.0 km",
    "offers": "Flat ₹150 OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "00:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "name": "Shahi Zaika",
    "rating": 3.7,
    "food_type": "North Indian",
    "price_for_two": 750,
    "location": "Pune, Maharashtra",
    "distance": "5.3 km",
    "offers": "30% OFF up to ₹150",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    "name": "Madras Cafe",
    "rating": 4.4,
    "food_type": "South Indian",
    "price_for_two": 900,
    "location": "Mumbai, Maharashtra",
    "distance": "6.6 km",
    "offers": "Buy 1 Get 1 Free",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    "name": "Wok This Way",
    "rating": 3.6,
    "food_type": "Chinese",
    "price_for_two": 350,
    "location": "Kolhapur, Maharashtra",
    "distance": "7.9 km",
    "offers": "15% OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    "name": "Pasta Fresca",
    "rating": 4.3,
    "food_type": "Italian",
    "price_for_two": 450,
    "location": "Bengaluru, Karnataka",
    "distance": "9.2 km",
    "offers": "Free Delivery",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    "name": "Nawab's Kitchen",
    "rating": 3.5,
    "food_type": "Mughlai",
    "price_for_two": 550,
    "location": "Hyderabad, Telangana",
    "distance": "1.0 km",
    "offers": "₹100 OFF on ₹499",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "00:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "name": "The Green Table",
    "rating": 4.2,
    "food_type": "Continental",
    "price_for_two": 650,
    "location": "Delhi, Delhi",
    "distance": "2.3 km",
    "offers": "25% OFF up to ₹125",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    "name": "Taco Town",
    "rating": 4.9,
    "food_type": "Mexican",
    "price_for_two": 750,
    "location": "Jaipur, Rajasthan",
    "distance": "3.6 km",
    "offers": "20% OFF up to ₹100",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
    "name": "Bangkok Bowl",
    "rating": 4.1,
    "food_type": "Thai",
    "price_for_two": 900,
    "location": "Ahmedabad, Gujarat",
    "distance": "4.9 km",
    "offers": "Flat ₹150 OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
    "name": "Quick Crave",
    "rating": 4.8,
    "food_type": "Fast Food",
    "price_for_two": 350,
    "location": "Chennai, Tamil Nadu",
    "distance": "6.2 km",
    "offers": "30% OFF up to ₹150",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80",
    "name": "Amritsari Junction",
    "rating": 4.0,
    "food_type": "Punjabi",
    "price_for_two": 450,
    "location": "Nagpur, Maharashtra",
    "distance": "7.5 km",
    "offers": "Buy 1 Get 1 Free",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "00:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "name": "Masala House",
    "rating": 4.7,
    "food_type": "North Indian",
    "price_for_two": 550,
    "location": "Pune, Maharashtra",
    "distance": "8.8 km",
    "offers": "15% OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    "name": "Udupi Corner",
    "rating": 3.9,
    "food_type": "South Indian",
    "price_for_two": 650,
    "location": "Mumbai, Maharashtra",
    "distance": "0.6 km",
    "offers": "Free Delivery",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    "name": "Golden Wok",
    "rating": 4.6,
    "food_type": "Chinese",
    "price_for_two": 750,
    "location": "Kolhapur, Maharashtra",
    "distance": "1.9 km",
    "offers": "₹100 OFF on ₹499",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    "name": "Olive & Oregano",
    "rating": 3.8,
    "food_type": "Italian",
    "price_for_two": 900,
    "location": "Bengaluru, Karnataka",
    "distance": "3.2 km",
    "offers": "25% OFF up to ₹125",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    "name": "Deccan Darbar",
    "rating": 4.5,
    "food_type": "Mughlai",
    "price_for_two": 350,
    "location": "Hyderabad, Telangana",
    "distance": "4.5 km",
    "offers": "20% OFF up to ₹100",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "00:00"
  },
    {
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "name": "Harvest Kitchen",
    "rating": 3.7,
    "food_type": "Continental",
    "price_for_two": 450,
    "location": "Delhi, Delhi",
    "distance": "5.8 km",
    "offers": "Flat ₹150 OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    "name": "Chili Pepper",
    "rating": 4.4,
    "food_type": "Mexican",
    "price_for_two": 550,
    "location": "Jaipur, Rajasthan",
    "distance": "7.1 km",
    "offers": "30% OFF up to ₹150",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
    "name": "Siam Orchid",
    "rating": 3.6,
    "food_type": "Thai",
    "price_for_two": 650,
    "location": "Ahmedabad, Gujarat",
    "distance": "8.4 km",
    "offers": "Buy 1 Get 1 Free",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
    "name": "Food Street",
    "rating": 4.3,
    "food_type": "Fast Food",
    "price_for_two": 750,
    "location": "Chennai, Tamil Nadu",
    "distance": "9.7 km",
    "offers": "15% OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80",
    "name": "Lassi & Tandoor",
    "rating": 3.5,
    "food_type": "Punjabi",
    "price_for_two": 900,
    "location": "Nagpur, Maharashtra",
    "distance": "1.5 km",
    "offers": "Free Delivery",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "00:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "name": "Punjab Rasoi",
    "rating": 4.2,
    "food_type": "North Indian",
    "price_for_two": 350,
    "location": "Pune, Maharashtra",
    "distance": "2.8 km",
    "offers": "₹100 OFF on ₹499",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    "name": "Dakshin Delight",
    "rating": 4.9,
    "food_type": "South Indian",
    "price_for_two": 450,
    "location": "Mumbai, Maharashtra",
    "distance": "4.1 km",
    "offers": "25% OFF up to ₹125",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    "name": "Red Lantern",
    "rating": 4.1,
    "food_type": "Chinese",
    "price_for_two": 550,
    "location": "Kolhapur, Maharashtra",
    "distance": "5.4 km",
    "offers": "20% OFF up to ₹100",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    "name": "La Piazza",
    "rating": 4.8,
    "food_type": "Italian",
    "price_for_two": 650,
    "location": "Bengaluru, Karnataka",
    "distance": "6.7 km",
    "offers": "Flat ₹150 OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    "name": "Hyderabadi House",
    "rating": 4.0,
    "food_type": "Mughlai",
    "price_for_two": 750,
    "location": "Hyderabad, Telangana",
    "distance": "8.0 km",
    "offers": "30% OFF up to ₹150",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "00:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "name": "The Gourmet Plate",
    "rating": 4.7,
    "food_type": "Continental",
    "price_for_two": 900,
    "location": "Delhi, Delhi",
    "distance": "9.3 km",
    "offers": "Buy 1 Get 1 Free",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    "name": "Taco Fiesta",
    "rating": 3.9,
    "food_type": "Mexican",
    "price_for_two": 350,
    "location": "Jaipur, Rajasthan",
    "distance": "1.1 km",
    "offers": "15% OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
    "name": "Lemongrass Kitchen",
    "rating": 4.6,
    "food_type": "Thai",
    "price_for_two": 450,
    "location": "Ahmedabad, Gujarat",
    "distance": "2.4 km",
    "offers": "Free Delivery",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
    "name": "Burger Junction",
    "rating": 3.8,
    "food_type": "Fast Food",
    "price_for_two": 550,
    "location": "Chennai, Tamil Nadu",
    "distance": "3.7 km",
    "offers": "₹100 OFF on ₹499",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80",
    "name": "Tandoori Trails",
    "rating": 4.5,
    "food_type": "Punjabi",
    "price_for_two": 650,
    "location": "Nagpur, Maharashtra",
    "distance": "5.0 km",
    "offers": "25% OFF up to ₹125",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "00:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "name": "Zaika Junction",
    "rating": 3.7,
    "food_type": "North Indian",
    "price_for_two": 750,
    "location": "Pune, Maharashtra",
    "distance": "6.3 km",
    "offers": "20% OFF up to ₹100",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    "name": "Dosa Point",
    "rating": 4.4,
    "food_type": "South Indian",
    "price_for_two": 900,
    "location": "Mumbai, Maharashtra",
    "distance": "7.6 km",
    "offers": "Flat ₹150 OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    "name": "Oriental Pearl",
    "rating": 3.6,
    "food_type": "Chinese",
    "price_for_two": 350,
    "location": "Kolhapur, Maharashtra",
    "distance": "8.9 km",
    "offers": "30% OFF up to ₹150",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    "name": "Casa Bella",
    "rating": 4.3,
    "food_type": "Italian",
    "price_for_two": 450,
    "location": "Bengaluru, Karnataka",
    "distance": "0.7 km",
    "offers": "Buy 1 Get 1 Free",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    "name": "Biryani Boulevard",
    "rating": 3.5,
    "food_type": "Mughlai",
    "price_for_two": 550,
    "location": "Hyderabad, Telangana",
    "distance": "2.0 km",
    "offers": "15% OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "00:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "name": "Culinary Canvas",
    "rating": 4.2,
    "food_type": "Continental",
    "price_for_two": 650,
    "location": "Delhi, Delhi",
    "distance": "3.3 km",
    "offers": "Free Delivery",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "22:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    "name": "Mexican Fiesta",
    "rating": 4.9,
    "food_type": "Mexican",
    "price_for_two": 750,
    "location": "Jaipur, Rajasthan",
    "distance": "4.6 km",
    "offers": "₹100 OFF on ₹499",
    "alcohol_available": false,
    "restaurant_opening_hours": "11:00",
    "restaurant_closing_hours": "22:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
    "name": "Thai Orchid",
    "rating": 4.1,
    "food_type": "Thai",
    "price_for_two": 900,
    "location": "Ahmedabad, Gujarat",
    "distance": "5.9 km",
    "offers": "25% OFF up to ₹125",
    "alcohol_available": true,
    "restaurant_opening_hours": "12:00",
    "restaurant_closing_hours": "23:00"
  },
  {
    "image": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
    "name": "The Snack Hub",
    "rating": 4.8,
    "food_type": "Fast Food",
    "price_for_two": 350,
    "location": "Chennai, Tamil Nadu",
    "distance": "7.2 km",
    "offers": "20% OFF up to ₹100",
    "alcohol_available": false,
    "restaurant_opening_hours": "09:00",
    "restaurant_closing_hours": "23:30"
  },
  {
    "image": "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80",
    "name": "Sarson Da Dhaba",
    "rating": 4.0,
    "food_type": "Punjabi",
    "price_for_two": 450,
    "location": "Nagpur, Maharashtra",
    "distance": "8.5 km",
    "offers": "Flat ₹150 OFF",
    "alcohol_available": false,
    "restaurant_opening_hours": "10:00",
    "restaurant_closing_hours": "00:00"
  }


  
];

console.log(restaurants);


const root=document.getElementById("root");

function getrestaurent(restaurants) {

    root.innerHTML = "";

    restaurants.forEach((restaurant) => {

        const restaurantCard = document.createElement("div");
        restaurantCard.classList.add("restaurant-card");


        // =========================
        // IMAGE
        // =========================

        const restaurantImage = document.createElement("img");
        restaurantImage.classList.add("restaurant-image");

        restaurantImage.src = restaurant.image;
        restaurantImage.alt = restaurant.name;

        restaurantCard.appendChild(restaurantImage);


        // =========================
        // INFORMATION CONTAINER
        // =========================

        const restaurantInfo = document.createElement("div");
        restaurantInfo.classList.add("restaurant-info");


        // =========================
        // HEADER
        // =========================

        const restaurantHeader = document.createElement("div");
        restaurantHeader.classList.add("restaurant-header");


        // Restaurant Name

        const restaurantName = document.createElement("h2");
        restaurantName.textContent = restaurant.name;

        restaurantHeader.appendChild(restaurantName);


        // Rating

        const restaurantRating = document.createElement("span");
        restaurantRating.classList.add("rating");

        restaurantRating.textContent = `★ ${restaurant.rating}`;

        restaurantHeader.appendChild(restaurantRating);


        restaurantInfo.appendChild(restaurantHeader);


        // =========================
        // FOOD TYPE
        // =========================

        const restaurantFoodType = document.createElement("p");
        restaurantFoodType.classList.add("food-type");

        restaurantFoodType.textContent = restaurant.food_type;

        restaurantInfo.appendChild(restaurantFoodType);


        // =========================
        // PRICE + DISTANCE
        // =========================

        const details = document.createElement("div");
        details.classList.add("details");


        const price = document.createElement("span");

        price.textContent =
            `₹${restaurant.price_for_two} for two`;

        details.appendChild(price);


        const distance = document.createElement("span");

        distance.textContent =
            restaurant.distance;

        details.appendChild(distance);


        restaurantInfo.appendChild(details);


        // =========================
        // LOCATION
        // =========================

        const location = document.createElement("p");
        location.classList.add("location");

        location.textContent =
            `📍 ${restaurant.location}`;

        restaurantInfo.appendChild(location);


        // =========================
        // OFFER
        // =========================

        const offer = document.createElement("div");
        offer.classList.add("offer");

        offer.textContent =
            `🏷 ${restaurant.offers}`;

        restaurantInfo.appendChild(offer);


        // =========================
        // FOOTER
        // =========================

        const footer = document.createElement("div");
        footer.classList.add("restaurant-footer");


        // Alcohol

        const alcohol = document.createElement("span");

        alcohol.textContent =
            restaurant.alcohol_available
                ? "🍷 Alcohol Available"
                : "🚫 No Alcohol";

        footer.appendChild(alcohol);


        // Opening / Closing

        const timing = document.createElement("span");

        timing.textContent =
            `${restaurant.restaurant_opening_hours} - ${restaurant.restaurant_closing_hours}`;

        footer.appendChild(timing);


        restaurantInfo.appendChild(footer);


        // Add information to card

        restaurantCard.appendChild(restaurantInfo);


        // Add card to root

        root.appendChild(restaurantCard);

    });
}


const rating_filter=document.getElementById("rating_4.5_+");
rating_filter.addEventListener("click",()=>{
    const filtered_restaurants=restaurants.filter((restaurant)=>restaurant.rating>=4.5);
    root.innerHTML="";
    getrestaurent(filtered_restaurants);
});

const clear=document.getElementById("clear_filter");
clear.addEventListener("click",()=>{
  getrestaurent(restaurants);

  document
        .querySelectorAll('input[name="filter_option"]')
        .forEach(input => {
            input.checked = false;
        });
})

const alcohol=document.getElementById("alocolhol");

alcohol.addEventListener("click",()=>{

  const filtered_restaurants=restaurants.filter((restaurant)=>restaurant.alcohol_available===true);
  root.innerHTML="";
  getrestaurent(filtered_restaurants);

})

const filter_card=document.getElementById("filter_card");
const filter_button=document.getElementById("filter");
const close_button=document.getElementById("close_filter");

filter_button.addEventListener("click",()=>{
    filter_card.classList.remove("hidden")

})
close_button.addEventListener("click",()=>{
  filter_card.classList.add("hidden"); 

})


document.getElementById("apply_filter").addEventListener("click", () => {

    const selectedOption = document.querySelector(
        'input[name="filter_option"]:checked'
    );

    if (!selectedOption) {
        alert("Please select a filter option");
        return;
    }

    let filteredRestaurants = [...restaurants];

    if (selectedOption.value === "low") {

        filteredRestaurants.sort(
            (a, b) => a.price_for_two - b.price_for_two
        );

    } else if (selectedOption.value === "high") {

        filteredRestaurants.sort(
            (a, b) => b.price_for_two - a.price_for_two
        );
    }

    getrestaurent(filteredRestaurants);

    filter_card.classList.add("hidden");
});



getrestaurent(restaurants);