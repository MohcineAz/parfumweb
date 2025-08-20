// const PRODUCTS = [
//   {
//     id: 1,
//     name: "Parfum Élégance",
//     price: "450 MAD",
//     brand: "Chanel",
//     notes: "Floral, Jasmin, Musc",
//     image: "/images/parfume-1.png",
//   },
//   {
//     id: 2,
//     name: "Mystic Oud",
//     price: "600 MAD",
//     brand: "Dior",
//     notes: "Oud, Ambre, Épices",
//     image: "/images/parfume-2.png",
//   },
//   {
//     id: 3,
//     name: "Fresh Breeze",
//     price: "300 MAD",
//     brand: "Versace",
//     notes: "Agrumes, Menthe, Bois",
//     image: "/images/parfume-3.png",
//   },
// ];

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="flex items-center justify-between px-8 py-4 shadow-md bg-white sticky top-0 z-50">
//         <h1 className="text-2xl font-bold text-gray-800">ParfumShop</h1>
//         <nav className="space-x-6 text-gray-600">
//           <a href="#products" className="hover:text-black">Produits</a>
//           <a href="#about" className="hover:text-black">À propos</a>
//           <a href="#contact" className="hover:text-black">Contact</a>
//         </nav>
//       </header>

//       {/* Hero */}
//       <section className="relative h-[60vh] flex items-center justify-center bg-gradient-to-r from-pink-100 to-purple-200">
//         <div className="text-center px-6">
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Découvrez Votre Parfum</h2>
//           <p className="text-gray-600 text-lg mb-6">Une collection unique de parfums élégants et authentiques.</p>
//           <a href="#products" className="px-6 py-3 bg-black text-white rounded-lg shadow hover:bg-gray-800">Voir la collection</a>
//         </div>
//       </section>

//       {/* Products */}
//       <section id="products" className="px-8 py-16">
//         <h3 className="text-3xl font-bold text-gray-800 mb-10 text-center">Nos Produits</h3>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
//           {PRODUCTS.map((product) => (
//             <div key={product.id} className="bg-white rounded-2xl shadow-lg p-4 hover:scale-105 transition">
//               <Image src={product.image} alt={product.name} width={400} height={400} className="rounded-lg object-cover w-full h-64" />
//               <div className="mt-4">
//                 <h4 className="text-xl font-semibold text-gray-800">{product.name}</h4>
//                 <p className="text-gray-500 text-sm">{product.brand}</p>
//                 <p className="text-gray-400 text-sm">{product.notes}</p>
//                 <p className="mt-2 text-lg font-bold text-black">{product.price}</p>
//                 <button className="mt-3 px-4 py-2 bg-black text-white rounded-lg w-full hover:bg-gray-800">Ajouter au panier</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* About */}
//       <section id="about" className="px-8 py-16 bg-gray-100">
//         <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Pourquoi Nous Choisir ?</h3>
//         <div className="grid md:grid-cols-3 gap-8">
//           <div className="p-6 bg-white rounded-xl shadow">
//             <h4 className="font-semibold text-lg mb-2">Authenticité</h4>
//             <p className="text-gray-600">Tous nos parfums sont 100% originaux, importés de marques reconnues.</p>
//           </div>
//           <div className="p-6 bg-white rounded-xl shadow">
//             <h4 className="font-semibold text-lg mb-2">Livraison Rapide</h4>
//             <p className="text-gray-600">Recevez votre parfum partout au Maroc dans les plus brefs délais.</p>
//           </div>
//           <div className="p-6 bg-white rounded-xl shadow">
//             <h4 className="font-semibold text-lg mb-2">Meilleurs Prix</h4>
//             <p className="text-gray-600">Nous offrons des prix compétitifs adaptés à tous les budgets.</p>
//           </div>
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="contact" className="px-8 py-16">
//         <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Restez Connectés</h3>
//         <div className="max-w-xl mx-auto text-center">
//           <p className="text-gray-600 mb-4">Abonnez-vous à notre newsletter pour recevoir les nouveautés et promotions.</p>
//           <div className="flex gap-2">
//             <input type="email" placeholder="Votre email" className="flex-1 px-4 py-2 border rounded-lg" />
//             <button className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800">S'abonner</button>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-black text-white text-center py-6 mt-10">
//         <p>&copy; 2025 ParfumShop. Tous droits réservés.</p>
//       </footer>
//     </div>
//   );
// }