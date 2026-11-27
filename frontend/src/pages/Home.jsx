
// const testimonials = [
//   {
//     quote: "The best dining Experience I've ever had!",
//     name: "Jainab Salih",
//   },
//   {
//     quote: "The ambiance is so cozy and intimate.",
//     name: "Michelle Gozum",
//   },
//   {
//     quote: "The staff are friendly and attentive.",
//     name: "Lyka Fernandez",
//   },
//   {
//     quote: "I love the variety of the dishes they offer.",
//     name: "Reanna Regodon",
//   },
//   {
//     quote: "Lami kaayo, Okay kaayoooooooo!",
//     name: "Erica Mae Baron",
//   },
//   {
//     quote: "Deliciosoooooo",
//     name: "Christian Nemaria",
//   },
// ];

// export default function Home() {
//   return (
//     <main>
//       <section className="hero-section relative isolate overflow-hidden py-20 text-center">
//         {/* Blurred background image */}
//         <div
//           className="absolute -inset-3 -z-20 scale-105 bg-cover bg-center blur-[8px]"
//           style={{ backgroundImage: "url('/img/images.jpeg')" }}
//         ></div>

//         {/* Dark overlay */}
//         <div className="absolute inset-0 -z-10 bg-black/25"></div>

//         <div className="site-container relative z-10">
//           <h1 className="mb-2 text-5xl font-bold text-[#4a148c] max-md:text-[2em]">
//             Welcome to Carla's Haven
//           </h1>

//           <p className="font-['Quicksand'] text-[1.2em] font-semibold text-white max-md:text-base">
//             Experience the best cuisine in the city. Enjoy our
//             signature dishes and cozy ambiance !
//           </p>
//         </div>
//       </section>

//       <section className="bg-[#c5b3e6] p-12 max-sm:p-6">
//         <div className="site-container">
//           <h2 className="mb-8 text-center text-3xl font-bold text-[#4a148c]">
//             Customer Testimonials
//           </h2>

//           {testimonials.map((item) => (
//             <div
//               key={item.name}
//               className="mb-6 border-l-[5px] border-[#7b1fa2] bg-[#f3e5f5] p-4"
//             >
//               <p className="italic text-[#3a0a5c]">
//                 "{item.quote}"
//               </p>

//               <span className="mt-2 block text-right font-bold text-[#6a1b9a]">
//                 - {item.name}
//               </span>
//             </div>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }


import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Home() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch testimonials from the backend.
  useEffect(() => {
    let active = true;

    const loadTestimonials = async () => {
      try {
        const result = await api.getTestimonials();

        if (active) {
          setTestimonials(result.testimonials || []);
          setError("");
        }
      } catch (err) {
        console.error("Loading testimonials error:", err);

        if (active) {
          setError("Unable to load customer testimonials.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    // Load immediately.
    loadTestimonials();

    // Check for updates every 5 seconds.
    const interval = setInterval(loadTestimonials, 5000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero-section relative isolate overflow-hidden py-20 text-center">
        {/* Blurred background image */}
        <div
          className="absolute -inset-3 -z-20 scale-105 bg-cover bg-center blur-[8px]"
          style={{ backgroundImage: "url('/img/images.jpeg')" }}
        ></div>

        {/* Dark overlay */}
        <div className="absolute inset-0 -z-10 bg-black/25"></div>

        <div className="site-container relative z-10">
          <h1 className="mb-2 text-5xl font-bold text-[#4a148c] max-md:text-[2em]">
            Welcome to Carla's Haven
          </h1>

          <p className="font-['Quicksand'] text-[1.2em] font-semibold text-white max-md:text-base">
            Experience the best cuisine in the city. Enjoy our
            signature dishes and cozy ambiance !
          </p>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="bg-[#c5b3e6] p-12 max-sm:p-6">
        <div className="site-container">

          <h2 className="mb-8 text-center text-3xl font-bold text-[#4a148c]">
            Customer Testimonials
          </h2>

          {/* Loading */}
          {loading && (
            <p className="text-center font-semibold text-[#4a148c]">
              Loading testimonials...
            </p>
          )}

          {/* Error */}
          {!loading && error && (
            <p className="text-center text-red-700">
              {error}
            </p>
          )}

          {/* Empty testimonials */}
          {!loading && !error && testimonials.length === 0 && (
            <p className="py-6 text-center italic text-[#4a148c]">
              No customer testimonials available yet.
            </p>
          )}

          {/* Display testimonials from backend */}
          {!loading && !error && testimonials.map((item) => (
            <div
              key={item.id}
              className="mb-6 border-l-[5px] border-[#7b1fa2] bg-[#f3e5f5] p-4"
            >
              <p className="italic text-[#3a0a5c]">
                "{item.message}"
              </p>

              <span className="mt-2 block text-right font-bold text-[#6a1b9a]">
                - {item.name}
              </span>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
}
