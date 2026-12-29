const WHATSAPP_NUMBER = "265998717254";

const machines = [
  {
    id: 1,
    name: "John Deere 6150M 4WD Heavy Tractor (150 HP)",
    category: "Tractors",
    specs: "150 HP • 4WD • Heavy Drawbar & PTO",
    description: "Equipped with dual rear wheels and heavy ballasting. Built for continuous deep tillage, ripping, disk harrowing, and hauling heavy trailers across estates.",
    image: "https://imageshttps://pin.it/ynoTRzQq6.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "CAT 320 Heavy Hydraulic Excavator (20-Ton)",
    category: "Excavators",
    specs: "20 Ton • Heavy-Duty Bucket • Tracked",
    description: "Ideal for estate dam construction, irrigation canal trenching, bush clearing, rock handling, and access road construction.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Claas Lexion 670 Combine Harvester",
    category: "Harvesters",
    specs: "High-Capacity • 10,000L Grain Tank • Multi-Crop Header",
    description: "Equipped for large-scale maize, soy, rice, and wheat harvesting. High throughput, gentle grain threshing, and minimal field loss.",
    image: "https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Precision Multi-Row Seed & Fertiliser Planter",
    category: "Planters",
    specs: "6-Row Pneumatic • Variable-Rate Fertiliser Hopper",
    description: "Pneumatic precision planter for uniform seed placement, consistent depth, and integrated fertiliser application in maize, soybeans, and beans.",
    image: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Massey Ferguson 385 4WD Utility Tractor (85 HP)",
    category: "Tractors",
    specs: "85 HP • 4WD • Fuel-Efficient Perkins Engine",
    description: "The rugged standard for everyday estate operations. Perfect for ridge forming, boom spraying, planting, and utility farm hauling.",
    image: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "JCB 3CX Heavy Backhoe Loader",
    category: "Excavators",
    specs: "4WD • Front Loader Bucket • Rear Excavator Arm",
    description: "Versatile 2-in-1 heavy machine. Front loader for feed, grain, and aggregate handling; backhoe for drainage, trenching, and foundation works.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
  }
];

let activeCategory = "all";
let searchQuery = "";
const selectedModes = {};

const grid = document.getElementById("machine-grid");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".cat-btn");

document.getElementById("year").textContent = new Date().getFullYear();

function getWhatsAppUrl(machineName, mode) {
  const message = `Hello Smart Farmer, I would like to enquire about ${mode.toUpperCase()} options for: ${machineName}. Please share pricing, availability, and logistics details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderMachines() {
  const filtered = machines.filter(item => {
    const matchesCat = activeCategory === "all" || item.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-gray-200">
        <i class="fa-solid fa-tractor text-4xl text-gray-300 mb-3"></i>
        <p class="text-gray-600 font-medium">No machines match your search.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(machine => {
    const mode = selectedModes[machine.id] || "Hire";
    const waUrl = getWhatsAppUrl(machine.name, mode);

    return `
      <article class="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition flex flex-col">
        <div class="relative h-56 bg-gray-100 overflow-hidden">
          <img src="${machine.image}" alt="${machine.name}" class="w-full h-full object-cover transition duration-300 hover:scale-105" />
          <span class="absolute top-3 left-3 bg-forest-900/95 text-limebrand-400 text-xs font-bold px-3 py-1 rounded-full border border-limebrand-500/20">
            ${machine.category}
          </span>
        </div>

        <div class="p-5 flex-1 flex flex-col">
          <h3 class="text-lg font-extrabold text-forest-900 leading-snug">${machine.name}</h3>
          <p class="text-xs font-semibold text-limebrand-600 mt-1">${machine.specs}</p>
          <p class="text-sm text-gray-600 mt-2.5 flex-1">${machine.description}</p>

          <div class="grid grid-cols-2 gap-2 mt-5">
            <button
              onclick="setMode(${machine.id}, 'Hire')"
              class="option-btn ${mode === 'Hire' ? 'selected' : ''} py-2 rounded-xl border border-gray-300 text-sm font-bold transition">
              Hire
            </button>
            <button
              onclick="setMode(${machine.id}, 'Buy')"
              class="option-btn ${mode === 'Buy' ? 'selected' : ''} py-2 rounded-xl border border-gray-300 text-sm font-bold transition">
              Buy
            </button>
          </div>

          <a href="${waUrl}"
             target="_blank"
             class="mt-3 w-full bg-limebrand-500 hover:bg-limebrand-400 text-forest-900 font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 transition">
            <i class="fa-brands fa-whatsapp text-lg"></i>
            <span>Enquire to ${mode}</span>
          </a>
        </div>
      </article>
    `;
  }).join("");
}

window.setMode = function (id, mode) {
  selectedModes[id] = mode;
  renderMachines();
};

categoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMachines();
  });
});

searchInput.addEventListener("input", e => {
  searchQuery = e.target.value;
  renderMachines();
});

renderMachines();
