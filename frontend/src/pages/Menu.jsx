const sections = [
  {
    title: "Appetizers",
    dishes: [
      {
        name: "Lumpia",
        price: "PHP 120",
        image: "/img/lumpia.jpeg",
        description:
          "Fried spring rolls with vegetables and sometimes meat or shrimp.",
      },
      {
        name: "Pancit Bihon",
        price: "PHP 125",
        image: "/img/pancit bihon.jpeg",
        description:
          "Stir-fried rice flour noodles with vegetables and sometimes meat or shrimp.",
      },
      {
        name: "Kwek-kwek",
        price: "PHP 60",
        image: "/img/kwek-kwek.jpeg",
        description: "Itlog nga naay harina.",
      },
    ],
  },
  {
    title: "Main Course",
    dishes: [
      {
        name: "Adobo",
        price: "PHP 300",
        image: "/img/adobo.jpeg",
        description:
          "Meat or seafood cooked in vinegar, soy sauce, garlic and bay leaves.",
      },
      {
        name: "Lechon Kawali",
        price: "PHP 1199.50",
        image: "/img/lechon kawali.jpeg",
        description:
          "Deep-fried pork belly served with liver sauce and vegetables.",
      },
      {
        name: "Sinigang",
        price: "PHP 460",
        image: "/img/sinigang.jpeg",
        description:
          "Sour soup made with tamarind broth and various vegetables and proteins.",
      },
    ],
  },
  {
    title: "Desserts",
    dishes: [
      {
        name: "Leche Flan",
        price: "PHP 90",
        image: "/img/leche flan.jpeg",
        description:
          "Creamy custard pudding topped with a caramel sauce.",
      },
      {
        name: "Maja Blanca",
        price: "PHP 80",
        image: "/img/maja.jpeg",
        description:
          "Coconut pudding flavored with vanilla and pandan.",
      },
      {
        name: "Halo-Halo",
        price: "PHP 100",
        image: "/img/halo-halo.jpeg",
        description:
          "Shaved ice dessert with sweetened beans, fruits, milk, and ice cream.",
      },
    ],
  },
];

function Menu() {
  return (
    <section className="py-12">
      <div className="w-[90%] max-w-[1200px] mx-auto">
        <h1 className="text-3xl font-bold text-center text-[#4B148C] mb-10">
          Our Menu
        </h1>

        {sections.map((section) => (
          <div key={section.title} className="mb-10">
            <h2 className="text-2xl font-bold text-[#4B148C] border-b-2 border-[#4B148C] pb-2 mb-5">
              {section.title}
            </h2>

            <ul className="list-none space-y-4">
              {section.dishes.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col md:flex-row items-center md:items-start bg-white p-4 rounded-lg shadow-md"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full md:w-[100px] h-[200px] md:h-[100px] object-cover rounded-md mb-4 md:mb-0 md:mr-4 flex-shrink-0"
                  />

                  <div className="flex-1 w-full">
                    <div className="flex justify-between items-center gap-4">
                      <span className="font-bold">
                        {item.name}
                      </span>

                      <span className="text-[#4B148C] font-semibold whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>

                    <p className="mt-2 text-gray-700">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
