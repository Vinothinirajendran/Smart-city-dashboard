let envChart, waterChart;

const cityData = {
  Chennai: { 
    image: "https://t4.ftcdn.net/jpg/04/84/47/27/360_F_484472702_acpl3SZTBwb2Al4ZiW8VusICp7Utl8ed.jpg", 
    description: "Capital of Tamil Nadu.", 
    stats: { Population: 11, AQI: 72, Water: 65, Health: 78 }, 
    places: ["Marina Beach","Kapaleeshwarar Temple"], 
    facts:["Gateway to South India"],
    bgColor: "linear-gradient(135deg, #fdfbfb, #ebedee)"
  },

  Bengaluru: { 
    image: "https://t3.ftcdn.net/jpg/04/36/67/54/360_F_436675446_jGWzkVDah3b6ONZxhhN13s6I4iFnjLGJ.jpg", 
    description: "India’s Silicon Valley.", 
    stats:{Population:13,AQI:65,Water:70,Health:80}, 
    places:["Lalbagh","Cubbon Park"], 
    facts:["Tech hub"],
    bgColor: "linear-gradient(135deg, #e0f7fa, #e8f5e9)"
  },

  Mumbai: {
    image: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Mumbai_City_Landscape_%28208839719%29.jpeg",
    description: "Financial capital and Bollywood city.",
    stats: { Population: 20, AQI: 95, Water: 75, Health: 70 },
    places: ["Gateway of India","Marine Drive"], 
    facts:["Never sleeps city"],
    bgColor: "linear-gradient(135deg, #e3f2fd, #fce4ec)"
  },

  Delhi: {
    image: "https://t3.ftcdn.net/jpg/04/01/43/06/360_F_401430617_QU5FmwCbN3oiysrAnVN2yXreAkbPOESe.jpg",
    description: "Capital of India with rich history.",
    stats: { Population: 19, AQI: 110, Water: 60, Health: 68 },
    places: ["India Gate","Red Fort"], 
    facts:["Historical monuments"],
    bgColor: "linear-gradient(135deg, #fff3e0, #fdecea)"
  },

  Hyderabad: {
    image: "https://t4.ftcdn.net/jpg/00/47/49/01/360_F_47490128_JLClMTbZyVdxl3OW2m8H4vJHW7hDZ8Jj.jpg",
    description: "City of pearls and IT hub.",
    stats: { Population: 10, AQI: 70, Water: 68, Health: 75 },
    places: ["Charminar","Golconda Fort"], 
    facts:["Pearl city"],
    bgColor: "linear-gradient(135deg, #f3e5f5, #ede7f6)"
  },

  Coimbatore: {
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Coimbatore-city-.jpg",
    description: "Manchester of South India.",
    stats: { Population: 3, AQI: 60, Water: 62, Health: 80 },
    places: ["Marudamalai","VOC Park"], 
    facts:["Textile hub"],
    bgColor: "linear-gradient(135deg, #e8f5e9, #e0f2f1)"
  },

  Madurai: {
    image: "https://smartcity.eletsonline.com/wp-content/uploads/2016/03/LtcImage14.jpg",
    description: "Ancient temple city.",
    stats: { Population: 2, AQI: 68, Water: 55, Health: 72 },
    places: ["Meenakshi Temple","Thirumalai Nayakar Palace"], 
    facts:["Cultural heritage"],
    bgColor: "linear-gradient(135deg, #fff8e1, #fce4ec)"
  },

  Kochi: {
    image: "https://upload.wikimedia.org/wikipedia/commons/3/34/Kochi-City.jpg",
    description: "Port city of Kerala.",
    stats: { Population: 3, AQI: 55, Water: 60, Health: 82 },
    places: ["Fort Kochi","Marine Drive"], 
    facts:["Tourism hub"],
    bgColor: "linear-gradient(135deg, #e0f7fa, #e3f2fd)"
  },

  Jaipur: {
    image: "https://t3.ftcdn.net/jpg/03/16/64/06/360_F_316640654_sKqqY9Owr8gmFcLHjlEAIaDAOEDDfBeN.jpg",
    description: "Pink City of India.",
    stats: { Population: 4, AQI: 85, Water: 50, Health: 70 },
    places: ["Hawa Mahal","Amber Fort"], 
    facts:["Royal heritage"],
    bgColor: "linear-gradient(135deg, #fce4ec, #f3e5f5)"
  },

  Pune: {
    image: "https://t3.ftcdn.net/jpg/03/20/46/64/360_F_320466451_lyuLhFiKxlcp2vBZk1bV3uPrJVLmaZSB.jpg",
    description: "Education and IT hub of Maharashtra.",
    stats: { Population: 6, AQI: 70, Water: 65, Health: 78 },
    places: ["Shaniwar Wada","Sinhagad Fort"], 
    facts:["Education city"],
    bgColor: "linear-gradient(135deg, #e8eaf6, #ede7f6)"
  },

  Lucknow: {
    image: "https://www.tourindiawithdriver.com/UPLOAD/1274_lucknow-India.jpg",
    description: "City of Nawabs and historical monuments.",
    stats: { Population: 4, AQI: 80, Water: 58, Health: 70 },
    places: ["Bara Imambara","Rumi Darwaza"], 
    facts:["Nawabi culture"],
    bgColor: "linear-gradient(135deg, #fff3e0, #fffde7)"
  },

  Ahmedabad: {
    image: "https://www.gujarattourism.com/content/gujrattourism/en/tours/suggested-tours/ahmedabad-one-day-tour/_jcr_content/root/responsivegrid/tourbanner.coreimg.jpeg/1594795067708/sabarmati-riverfront2.jpeg",
    description: "Largest city of Gujarat and textile hub.",
    stats: { Population: 8, AQI: 75, Water: 62, Health: 74 },
    places: ["Sabarmati Ashram","Kankaria Lake"], 
    facts:["Textile hub","Business city"],
    bgColor: "linear-gradient(135deg, #e1f5fe, #e8f5e9)"
  },

  Surat: {
    image: "https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2025/03/25152529/1620px-the_dutch_cemeteries.jpeg",
    description: "Diamond city of India.",
    stats: { Population: 6, AQI: 65, Water: 60, Health: 76 },
    places: ["Surat Castle","Dumas Beach"], 
    facts:["Diamond hub","Industrial city"],
    bgColor: "linear-gradient(135deg, #e0f2f1, #f1f8e9)"
  },

  Chandigarh: {
    image: "https://diplomatvisa.com/wp-content/uploads/2024/12/Best-Tourist-Places-to-Visit-in-Chandigarh.jpg",
    description: "Planned city and capital of Punjab & Haryana.",
    stats: { Population: 1, AQI: 50, Water: 70, Health: 80 },
    places: ["Rock Garden","Sukhna Lake"], 
    facts:["Planned city","Clean city"],
    bgColor: "linear-gradient(135deg, #fffde7, #fce4ec)"
  },

  Bhopal: {
    image: "https://www.shutterstock.com/image-photo/taj-ul-masajid-mosque-situated-600nw-2392718813.jpg",
    description: "City of lakes in Madhya Pradesh.",
    stats: { Population: 2, AQI: 68, Water: 65, Health: 75 },
    places: ["Upper Lake","Taj-ul-Masajid"], 
    facts:["City of lakes","Green city"],
    bgColor: "linear-gradient(135deg, #e3f2fd, #e0f7fa)"
  },

  Trivandrum: {
    image: "https://media.istockphoto.com/id/510698174/photo/beach-in-thiruvananthapuram.jpg?s=612x612&w=0&k=20&c=6XZx-h3IBycESwKMP5J-k-tlic741vPkGPQICM6vFuM=",
    description: "Capital of Kerala.",
    stats: { Population: 1, AQI: 55, Water: 68, Health: 82 },
    places: ["Padmanabhaswamy Temple","Shanghumugham Beach"], 
    facts:["Clean city","Tourism hub"],
    bgColor: "linear-gradient(135deg, #e0f7fa, #f1f8e9)"
  }
};



// ====== DOM Elements ======
const citySelect = document.getElementById("citySelect");
const statsSection = document.getElementById("statsSection");
const userName = document.getElementById("userName");
const editBtn = document.getElementById("editBtn");

// ====== User Info ======
const role = localStorage.getItem("role") || "guest";
const user = localStorage.getItem("user") || "Guest";
userName.innerText = user;

// Show edit button only for admin
if(role === "admin") editBtn.classList.remove("d-none");

// ====== Populate City Select ======
Object.keys(cityData).forEach(city => {
  citySelect.innerHTML += `<option value="${city}">${city}</option>`;
});

// ====== Display city on select ======
citySelect.addEventListener("change", () => {
  const city = citySelect.value;
  if(!city) return;
  displayCity(cityData[city]);
});

// ====== Display City Function ======
function displayCity(data){
  document.getElementById("cityIntro").classList.remove("d-none");
  document.getElementById("cityImage").src = data.image;
  document.getElementById("cityName").innerText = citySelect.value;
  document.getElementById("cityDesc").innerText = data.description;

  // ====== Change Background ======
  document.body.style.background = data.bgColor || "#ffffff";
  
  statsSection.innerHTML = `
    ${card("Population (M)", data.stats.Population)}
    ${card("AQI", data.stats.AQI)}
    ${card("Water Usage", data.stats.Water + "%")}
    ${card("Health Index", data.stats.Health + "%")}
  `;
  document.getElementById("placesList").innerHTML = data.places.map(p=>`<li>${p}</li>`).join("");
  document.getElementById("factsList").innerHTML = data.facts.map(f=>`<li>${f}</li>`).join("");

  drawCharts(data.stats);
}

// ====== Card Generator ======
function card(title,value){
  return `<div class="col-md-3"><div class="stat-card"><h4>${title}</h4><p>${value}</p></div></div>`;
}

// ====== Charts ======
function drawCharts(stats){
  if(envChart) envChart.destroy();
  if(waterChart) waterChart.destroy();

  envChart = new Chart(document.getElementById("envChart"), {
    type:"bar",
    data:{
      labels:["AQI","Health"],
      datasets:[{data:[stats.AQI,stats.Health], backgroundColor:["#FF6384","#36A2EB"]}]
    },
    options:{ responsive:true, plugins:{legend:{display:false}} }
  });

  waterChart = new Chart(document.getElementById("waterChart"), {
    type:"pie",
    data:{
      labels:["Used","Remaining"],
      datasets:[{data:[stats.Water,100-stats.Water], backgroundColor:["#4BC0C0","#FFCE56"]}]
    },
    options:{ responsive:true }
  });
}

// ====== Admin Edit Simulation ======
function editCity(){
  if(role !== "admin") return alert("Only admin can edit.");
  const city = citySelect.value;
  if(!city) return alert("Select a city first.");
  const newDesc = prompt("Enter new city description:", cityData[city].description);
  if(newDesc) cityData[city].description = newDesc;
  displayCity(cityData[city]);
}

// ====== Theme Toggle ======
function toggleTheme(){
  document.body.classList.toggle("dark-theme");
  document.body.classList.toggle("light-theme");
}

// ====== Logout ======
function logout(){
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("user");
  localStorage.removeItem("role");
  window.location.href = "login.html";
}
