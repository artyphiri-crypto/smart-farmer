const WHATSAPP_NUMBER = "265998717254";
const MARKET_CSV_URL = "";

const marketBenchmarks = [
  { crop: "White Maize (Grade A)", hub: "Lilongwe / Blantyre", benchmark: "MWK 850 / kg", shift: "+4.2%", forecast: "MWK 920 – 960 / kg", action: "Stagger sales in 2–3 tranches" },
  { crop: "Soya Beans (Non-GMO)", hub: "Central & Southern", benchmark: "MWK 1,450 / kg", shift: "+6.8%", forecast: "MWK 1,550 – 1,620 / kg", action: "Grade & moisture-check first" },
  { crop: "Groundnuts (CG7 Shelled)", hub: "Mchinji / Lilongwe", benchmark: "MWK 2,100 / kg", shift: "-1.5%", forecast: "MWK 2,050 – 2,180 / kg", action: "Sort & hold for export buyers" },
  { crop: "Rice (Kilombero / Milled)", hub: "Karonga / Lilongwe", benchmark: "MWK 1,850 / kg", shift: "+3.4%", forecast: "MWK 1,950 – 2,050 / kg", action: "Target urban & tender buyers" }
];

const machines = [
  {
    id: 1,
    name: "John Deere 6150M 4WD Heavy Tractor (150 HP)",
    category: "Tractors",
    specs: "150 HP • 4WD • Heavy Drawbar & PTO",
    description: "Equipped with dual rear wheels and heavy ballasting. Built for continuous deep tillage, ripping, disk harrowing, and hauling heavy trailers across estates.",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80"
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

const presets = {
  maize: { crop: "White Maize", ha: 2, yieldKg: 2800, inputHa: 950000, priceKg: 850, postHarvest: 180000 },
  soya:  { crop: "Soya Beans", ha: 3, yieldKg: 1800, inputHa: 720000, priceKg: 1450, postHarvest: 150000 },
  nuts:  { crop: "Groundnuts (CG7)", ha: 1.5, yieldKg: 1400, inputHa: 800000, priceKg: 2100, postHarvest: 140000 }
};

let activeCategory = "all";
let searchQuery = "";
const selectedModes = {};

const grid = document.getElementById("machine-grid");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".cat-btn");
const marketTableBody = document.getElementById("market-table-body");
const heroPulse = document.getElementById("hero-pulse");

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

function fmtMWK(val) {
  return "MWK " + Math.round(val).toLocaleString("en-US");
}

function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function renderMarket() {
  if (heroPulse) {
    heroPulse.innerHTML = marketBenchmarks.slice(0, 3).map(item => `
      <div class="flex items-center justify-between gap-3 py-2.5 border-b border-slate-100 last:border-none">
        <div>
          <p class="font-bold text-slate-900 text-sm">${item.crop}</p>
          <p class="text-xs text-slate-500">30d Forecast: ${item.forecast}</p>
        </div>
        <div class="text-right">
          <p class="font-extrabold text-[#064e3b] text-sm">${item.benchmark}</p>
          <span class="text-xs font-semibold ${item.shift.startsWith("-") ? "text-rose-600" : "text-emerald-700"}">${item.shift}</span>
        </div>
      </div>
    `).join("");
  }

  if (marketTableBody) {
    marketTableBody.innerHTML = marketBenchmarks.map(item => `
      <tr class="border-t border-slate-200 hover:bg-emerald-50/60">
        <td class="py-3.5 px-4">
          <p class="font-bold text-[#064e3b]">${item.crop}</p>
          <p class="text-xs text-slate-500">${item.hub}</p>
        </td>
        <td class="py-3.5 px-4 font-semibold text-slate-800 whitespace-nowrap">${item.benchmark}</td>
        <td class="py-3.5 px-4 whitespace-nowrap">
          <span class="px-2.5 py-1 rounded-full text-xs font-bold ${item.shift.startsWith("-") ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-800"}">${item.shift}</span>
        </td>
        <td class="py-3.5 px-4 text-slate-700 whitespace-nowrap">${item.forecast}</td>
        <td class="py-3.5 px-4 text-xs text-slate-600">${item.action}</td>
      </tr>
    `).join("");
  }
}

async function loadOptionalCSV() {
  if (!MARKET_CSV_URL) return;
  try {
    const res = await fetch(MARKET_CSV_URL);
    if (!res.ok) return;
    const rows = (await res.text()).trim().split("\n").slice(1);
    const parsed = rows.map(r => r.split(",").map(c => c.trim().replace(/^"|"$/g, "")))
      .filter(c => c.length >= 4 && c[0])
      .map(([crop, hub, benchmark, shift, forecast = "-", action = "Live feed"]) => ({ crop, hub, benchmark, shift, forecast, action }));
    if (parsed.length) {
      marketBenchmarks.splice(0, marketBenchmarks.length, ...parsed);
      renderMarket();
    }
  } catch {}
}

function renderMachines() {
  if (!grid) return;
  const filtered = machines.filter(item => {
    const matchesCat = activeCategory === "all" || item.category === activeCategory;
    const q = searchQuery.toLowerCase();
    return matchesCat && (
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-600 font-medium">No machines match your search.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(machine => {
    const mode = selectedModes[machine.id] || "Hire";
    const url = waLink(`Hello Smart Farmer, I would like to enquire about ${mode.toUpperCase()} options for: ${machine.name}. Please share pricing, availability, and logistics.`);
    return `
      <article class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition flex flex-col">
        <div class="relative h-56 bg-slate-100 overflow-hidden">
          <img src="${machine.image}" alt="${machine.name}" class="w-full h-full object-cover transition duration-300 hover:scale-105" />
          <span class="absolute top-3 left-3 bg-[#064e3b]/95 text-emerald-200 text-xs font-bold px-3 py-1 rounded-full">${machine.category}</span>
        </div>
        <div class="p-5 flex-1 flex flex-col">
          <h3 class="text-lg font-extrabold text-forest-900 leading-snug">${machine.name}</h3>
          <p class="text-xs font-semibold text-forest-600 mt-1">${machine.specs}</p>
          <p class="text-sm text-slate-600 mt-2.5 flex-1">${machine.description}</p>
          <div class="grid grid-cols-2 gap-2 mt-5">
            <button onclick="setMode(${machine.id}, 'Hire')" class="option-btn ${mode === 'Hire' ? 'selected' : ''} py-2 rounded-xl border border-slate-300 text-sm font-bold transition">Hire</button>
            <button onclick="setMode(${machine.id}, 'Buy')" class="option-btn ${mode === 'Buy' ? 'selected' : ''} py-2 rounded-xl border border-slate-300 text-sm font-bold transition">Buy</button>
          </div>
          <a href="${url}" target="_blank" rel="noopener" class="mt-3 w-full bg-limebrand-500 hover:bg-limebrand-400 text-forest-900 font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 transition">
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

if (searchInput) {
  searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    renderMachines();
  });
}

function calculateMargin() {
  const crop = document.getElementById("calc-crop").value || "Enterprise";
  const ha = Math.max(0, Number(document.getElementById("calc-ha").value) || 0);
  const yieldKg = Math.max(0, Number(document.getElementById("calc-yield").value) || 0);
  const inputHa = Math.max(0, Number(document.getElementById("calc-input").value) || 0);
  const priceKg = Math.max(0, Number(document.getElementById("calc-price").value) || 0);
  const postHarvest = Math.max(0, Number(document.getElementById("calc-post").value) || 0);

  const outputKg = ha * yieldKg;
  const revenue = outputKg * priceKg;
  const variableCost = ha * inputHa + postHarvest;
  const margin = revenue - variableCost;
  const breakEvenKg = priceKg > 0 ? variableCost / priceKg : 0;
  const ratio = revenue > 0 ? ((margin / revenue) * 100).toFixed(1) : "0.0";

  document.getElementById("res-output").textContent = `${Math.round(outputKg).toLocaleString("en-US")} kg`;
  document.getElementById("res-revenue").textContent = fmtMWK(revenue);
  document.getElementById("res-cost").textContent = fmtMWK(variableCost);
  document.getElementById("res-breakeven").textContent = `${Math.round(breakEvenKg).toLocaleString("en-US")} kg`;
  document.getElementById("res-margin").textContent = fmtMWK(margin);
  document.getElementById("res-ratio").textContent = `Gross Margin Ratio: ${ratio}%`;

  const advisorBtn = document.getElementById("calc-whatsapp-btn");
  if (advisorBtn) {
    advisorBtn.href = waLink(
      `Hello Smart Farmer Advisory, I ran a margin estimate for ${crop} (${ha} ha): Output ${Math.round(outputKg)} kg, Revenue ${fmtMWK(revenue)}, Costs ${fmtMWK(variableCost)}, Net Gross Margin ${fmtMWK(margin)}. Can we review this?`
    );
  }
}

window.applyPreset = function (key) {
  const p = presets[key];
  if (!p) return;
  document.getElementById("calc-crop").value = p.crop;
  document.getElementById("calc-ha").value = p.ha;
  document.getElementById("calc-yield").value = p.yieldKg;
  document.getElementById("calc-input").value = p.inputHa;
  document.getElementById("calc-price").value = p.priceKg;
  document.getElementById("calc-post").value = p.postHarvest;
  calculateMargin();
};

const calcBtn = document.getElementById("calc-run-btn");
if (calcBtn) calcBtn.addEventListener("click", calculateMargin);

renderMarket();
loadOptionalCSV();
renderMachines();
calculateMargin();
