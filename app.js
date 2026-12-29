const WHATSAPP_NUMBER = "265998717254";

const machines = [
  {
    id: 1,
    name: "Heavy-Duty 4WD Tractor (150 HP)",
    category: "Tractors",
    specs: "4WD • Diesel • PTO Ready",
    description: "Built for deep ploughing, harrowing, and hauling heavy farm trailers across large estates.",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Hydraulic Excavator (20 Ton)",
    category: "Excavators",
    specs: "20T • Tracked • Heavy Bucket",
    description: "Ideal for dam excavation, irrigation trenching, land clearing, and road construction.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Combine Harvester",
    category: "Harvesters",
    specs: "High-Capacity • Grain Tank",
    description: "Efficient harvesting for maize, soya, rice, and wheat with minimal grain loss.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Precision Multi-Row Planter",
    category: "Planters",
    specs: "6-Row • Fertiliser Hopper",
    description: "Delivers uniform seed spacing and depth for maximum germination and yield.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Utility Farm Tractor (90 HP)",
    category: "Tractors",
    specs: "2WD/4WD • Fuel Efficient",
    description: "Versatile everyday tractor suited for spraying, ridging, and light transport.",
    image: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Forage Harvester",
    category: "Harvesters",
    specs: "High Output • Heavy Chop",
    description: "Designed for fast silage cutting and livestock feed preparation at scale.",
    image: "https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?auto=format&fit=crop&w=800&q=80"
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
  const message = `Hello Smart Farmer, I would like to ${mode.toUpperCase()} the ${machineName}. Please share availability, pricing, and logistics details.`;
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
        <div class="relative h-52 bg-gray-100 overflow-hidden">
          <img src="${machine.image}" alt="${machine.name}" class="w-full h-full object-cover" />
          <span class="absolute top-3 left-3 bg-forest-900/90 text-limebrand-400 text-xs font-bold px-3 py-1 rounded-full">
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
