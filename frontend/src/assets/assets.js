// Forever E-Commerce Assets & Dataset (GreatStack Inspired)

export const assets = {
  logo: "FOREVER.",
  hero_img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop",
  about_img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop",
  contact_img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
  stripe_logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg",
  razorpay_logo: "https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg",
};

export const products = [
  {
    _id: "aaaaa",
    name: "Women Round Neck Cotton Top",
    description: "A lightweight, knitted, plain pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    price: 100,
    image: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 1716634345448,
    bestseller: true
  },
  {
    _id: "bbbbb",
    name: "Men Pure Cotton Casual T-Shirt",
    description: "Crafted from pure soft cotton, this casual t-shirt offers effortless everyday style and maximum breathability.",
    price: 200,
    image: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["M", "L", "XL"],
    date: 1716621345448,
    bestseller: true
  },
  {
    _id: "ccccc",
    name: "Girls Round Neck Cotton Top",
    description: "Cute and comfy cotton blend top for young girls, ideal for casual weekend outings.",
    price: 220,
    image: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "L", "XL"],
    date: 1716234545448,
    bestseller: true
  },
  {
    _id: "ddddd",
    name: "Men Relaxed Fit Denim Jacket",
    description: "Classic denim jacket featuring a relaxed silhouette, heavy wash finish, and durable metal hardware buttons.",
    price: 110,
    image: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    date: 1716621345448,
    bestseller: true
  },
  {
    _id: "eeeee",
    name: "Women High-Waist Tapered Trousers",
    description: "Sophisticated high-waist trousers tailored for modern elegance, featuring soft pleated front and comfortable stretch.",
    price: 130,
    image: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["M", "L", "XL"],
    date: 1716622245448,
    bestseller: false
  },
  {
    _id: "fffff",
    name: "Girls Soft Knit Winter Sweater",
    description: "Warm knitted sweater made from premium wool blend, designed to keep kids cozy during cold winter days.",
    price: 140,
    image: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Kids",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L"],
    date: 1716623345448,
    bestseller: false
  },
  {
    _id: "ggggg",
    name: "Men Slim Fit Chino Pants",
    description: "Versatile slim fit chinos featuring stretch cotton fabric for all-day flexibility and clean modern look.",
    price: 190,
    image: [
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "L", "XL"],
    date: 1716624445448,
    bestseller: true
  },
  {
    _id: "hhhhh",
    name: "Men Heavyweight Fleece Hoodie",
    description: "Premium fleece lined hoodie with kangaroo pocket, double-lined hood, and reinforced ribbed cuffs.",
    price: 140,
    image: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["M", "L", "XL", "XXL"],
    date: 1716625545448,
    bestseller: false
  },
  {
    _id: "iiiii",
    name: "Girls Floral Summer Sundress",
    description: "Charming floral printed sundress with lightweight fabric and gentle empire waist cut.",
    price: 100,
    image: [
      "https://images.unsplash.com/photo-1621452773781-0f992fd1f5cb?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["M", "L"],
    date: 1716626645448,
    bestseller: false
  },
  {
    _id: "jjjjj",
    name: "Women Oversized Trench Coat",
    description: "Timeless double-breasted trench coat with storm flap, waist belt, and water-repellent finish.",
    price: 260,
    image: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    date: 1716627745448,
    bestseller: true
  },
  {
    _id: "kkkkk",
    name: "Women Floral Printed Midi Dress",
    description: "Flowy viscose midi dress adorned with delicate floral patterns and vintage V-neckline.",
    price: 170,
    image: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 1716628845448,
    bestseller: false
  },
  {
    _id: "lllll",
    name: "Men Cargo Jogger Pants",
    description: "Urban utility cargo joggers with elasticated drawstring waist, multiple utility pockets, and tapered cuffs.",
    price: 150,
    image: [
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=800&auto=format&fit=crop"
    ],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    date: 1716629945448,
    bestseller: false
  }
];
