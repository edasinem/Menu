let foods = [
    { title: "Dan Dan Mian", category: "China", price: "20 $", img: "image/China/Dan_Dan_Mian.png", desc: "El yapımı erişte, acılı Sichuan sosu, sotelenmiş dana/domuz kıyması, fermente hardal yaprağı (Ya Cai), yer fıstığı ve taze soğan." },
    { title: "Ma Yi Shang Shu", category: "China", price: "15.5 $", img: "image/China/Ma_Yi_Shang_Shu.png", desc: "Cam erişteler, ince kıyılmış sotelenmiş dana kıyması, fermente acı fasulye sosu, yeşil soğan ve taze zencefil." },
    { title: "Yangzhou Fried Rice", category: "China", price: "17.6 $", img: "image/China/Yangzhou_Fried_Rice.png", desc: "Yüksek ateşte sotelenmiş yasemin pirinci, karides, ince kıyılmış jambon/et, yumurta, bezelye ve taze soğan, soya sosu" },
    { title: "Chicken Ramen", category: "Japan", price: "22 $", img: "image/Japan/Chicken_Ramen.png", desc: "Tavuk suyu bazlı Shoyu çorbası, ramen eriştesi, ızgara tavuk göğsü, Ajitsuke Tamago (soya soslu yumurta), taze soğan ve nori yosunu." },
    { title: "Dorayaki", category: "Japan", price: "8 $", img: "image/Japan/Dorayaki.png", desc: "Geleneksel: Tatlı Kırmızı Fasulye (Anko), Modern: Matcha Kreması (Yeşil Çay), Popüler: Nutella ve Çilek" },
    { title: "Onigiri", category: "Japan", price: "15.4 $", img: "image/Japan/Onigiri.png", desc: "Sake: Izgara Somon ve Mayonez, Tuna Mayo: Ton Balığı ve Japon Mayonezi (Kewpie), Umeboshi: Ekşi Japon Eriği (Vejetal Seçenek), Yaki Onigiri: Dışı soya sosu ile fırınlanmış çıtır versiyon" },
    { title: "Bibimbap", category: "Korean", price: "21,7 $", img: "image/Korean/Bibimbap.png", desc: "Buharda pişmiş pirinç, sote dana eti, havuç, kabak, ıspanak, mantar, soya filizi, sahanda yumurta ve acı Gochujang sosu." },
    { title: "Jajangmyeon", category: "Korean", price: "14 $", img: "image/Korean/Jajangmyeon.png", desc: "Kalın buğday erişteleri, siyah fasulye sosu (Chunjang), sotelenmiş dana eti, soğan ve kabak parçaları." },
    { title: "Tteokbokki", category: "Korean", price: "10 $", img: "image/Korean/Tteokbokki.png", desc: "Baharatlı Gochujang sosu içerisinde sotelenmiş pirinç kekleri, balık keki dilimleri, haşlanmış yumurta ve taze soğan." },
]

let menuContainer = document.querySelector("#menuContainer")

window.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname

    if (path === "/" || path.includes("menu_home.html")) {
        loadAllFoods()
    }
    else if (path.includes("menu_korean.html")) {
        loadKoreanMenu()
    }
    else if (path.includes("menu_japan.html")) {
        loadJapanMenu()
    }
    else {
        loadChinaMenu()
    }
})

function loadAllFoods() {
    foods.forEach(allFoods => {
        foodCardDesign(allFoods)
    })
}

function loadKoreanMenu() {
    let koreanFoods = foods.filter(koreanItems => koreanItems.category === "Korean")
    koreanFoods.forEach(koreanFoods => {
        foodCardDesign(koreanFoods)
    })
}

function loadJapanMenu() {
    let japanFoods = foods.filter(japanItems => japanItems.category === "Japan")
    japanFoods.forEach(japanFoods => {
        foodCardDesign(japanFoods)
    })
}

function loadChinaMenu() {
    let chinaFoods = foods.filter(chinaItems => chinaItems.category === "China")
    chinaFoods.forEach(chinaFoods => {
        foodCardDesign(chinaFoods)
    })
}

function foodCardDesign(foods) {
    menuContainer.innerHTML += `
       <div class="col-md-6 mb-4">
            <div class="card h-100 shadow-sm border-0"> 
                 <div class="row g-0 h-100"> 
                     <div class="col-md-4">
                        <img src="${foods.img}" class="glass-img h-100" alt="${foods.title}">
                     </div>
                    <div class="col-md-8">
                        <div class="card-body d-flex flex-column h-100">
                            <div class="d-flex justify-content-between align-items-start">
                                <h5 class="card-title foodTitle mb-0">${foods.title}</h5>
                                <p class="card-text fw-bold foodTitle ms-2">${foods.price}</p>
                            </div>
                            <p class="card-text text-muted mt-3 small">${foods.desc}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>     
    `
}