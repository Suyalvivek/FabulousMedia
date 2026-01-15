import { motion } from "framer-motion";

const brands = [
  { name: "Appolo", logo: "/brands/appolo.webp" },
  { name: "Fnp", logo: "/brands/fnp.webp" },
  { name: "Jewelsify", logo: "/brands/jewelsify.webp" },
  { name: "WakeUp", logo: "/brands/wakeup.webp" },
  { name: "Murugappa", logo: "/brands/murugappa.webp" },
];

export default function TrustedBrands() {
  return (
    <section className="
      py-28 overflow-hidden
      bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-950
      text-white
    ">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-4xl font-bold">
          Trusted Brands
        </h2>
        <p className="mt-2 text-white/60">
          Brands that have trusted us with their growth
        </p>
      </div>

      {/* Scroller */}
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="flex gap-20 w-max px-10"
      >
        {[...brands, ...brands].map((brand, i) => (
          <div key={i} className="group">
            <img
              src={brand.logo}
              alt={brand.name}
              className="
                h-12 w-auto
                grayscale opacity-60
                group-hover:grayscale-0
                group-hover:opacity-100
                group-hover:scale-105
                transition-all duration-300
              "
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}