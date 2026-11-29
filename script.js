const humbrgerbtn = document.querySelector(".humbrger")
const mobilemenu = document.querySelector(".mobile-menu")

humbrgerbtn.addEventListener("click", (event) => {
  event.preventDefault();
  mobilemenu.classList.toggle("mobile-menu-active");
});

document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      link.setAttribute("aria-label", target.id);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    mobilemenu.classList.remove("mobile-menu-active");
  });
});

const reviews = [
  {

    name: "Ahmed Ali",
    nameAr: "أحمد علي",
    text: `Foodie is the best. Besides the many delicious meals,
        the service is also very good, especially very fast
        delivery. I highly recommend Foodie to you.`,
    textAr: "فودي هو الأفضل. إلى جانب العديد من وجباته اللذيذة، تتميز الخدمة بالجودة وسرعة التوصيل. أنصحك بشدة بتجربة فودي.",
    stars: "★★★★★",


  },
  {
    name: "Mohammed Hassan",
    nameAr: "محمد حسن",
    text: `Delicious dishes, cozy ambiance, and exceptional service.
          A must-visit for food lovers seeking bold flavors and
           unforgettable dining experiences. Highly recommended,
         every bite delights`,
    textAr: "أطباق شهية وأجواء مريحة وخدمة استثنائية. مكان يجب زيارته لعشاق النكهات المميزة وتجارب الطعام التي لا تُنسى.",

    stars: "★★★★★",

  },
  {
    name: "Sara Omar",
    nameAr: "سارة عمر",

    text: `Fresh ingredients, creative menu, and warm service make this spot a hidden gem. Perfect for casual dinners or special nights out. Truly a foodie's paradise!`,
    textAr: "المكونات الطازجة والقائمة الإبداعية والخدمة الودية تجعل هذا المكان جوهرة مخفية. مثالي للعشاء العادي أو المناسبات الخاصة!",

    stars: "★★★★☆",

  }
];

let currentReview = 0;
let currentLanguage = localStorage.getItem("foodie-language") || "en";

const nameElement = document.getElementById("review-name");
const textElement = document.getElementById("review-text");
const starsElement = document.getElementById("review-stars");
const imageElement = document.getElementById("review-image");

function showReview(index) {
  nameElement.textContent = currentLanguage === "ar" ? reviews[index].nameAr : reviews[index].name;
  textElement.textContent = currentLanguage === "ar" ? reviews[index].textAr : reviews[index].text;
  starsElement.textContent = reviews[index].stars;

}
document.getElementById("next-btn").addEventListener("click", () => {
  currentReview++;

  if (currentReview >= reviews.length) {
    currentReview = 0;
  }

  showReview(currentReview);
});

document.getElementById("prev-btn").addEventListener("click", () => {
  currentReview--;

  if (currentReview < 0) {
    currentReview = reviews.length - 1;
  }

  showReview(currentReview);
});

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("foodie-language", language);

  document.documentElement.lang = language;
  document.body.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
    const icon = element.querySelector("i");
    if (icon) {
      const text = language === "ar" ? element.dataset.ar : element.dataset.en;
      element.innerHTML = text + icon.outerHTML;
    } else {
      element.textContent = language === "ar" ? element.dataset.ar : element.dataset.en;
    }
  });

  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.textContent = language === "ar" ? "English" : "العربية";
  });

  const prevIcon = document.querySelector("#prev-btn i");
  const nextIcon = document.querySelector("#next-btn i");
  if (prevIcon && nextIcon) {
    prevIcon.classList.toggle("fa-arrow-left", language !== "ar");
    prevIcon.classList.toggle("fa-arrow-right", language === "ar");
    nextIcon.classList.toggle("fa-arrow-right", language !== "ar");
    nextIcon.classList.toggle("fa-arrow-left", language === "ar");
  }

  showReview(currentReview);
  updateCartUI();
}

document.querySelectorAll(".language-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(currentLanguage === "ar" ? "en" : "ar");
  });
});

// 1. جلب العناصر من الصفحة
const cart_drawer = document.getElementById("cart-drawe")
const cart_list = document.querySelector(".cart-list")
const cart_total = document.getElementById("cart-total")
const cart_value = document.querySelectorAll(".cart-value")
const cart_icons = document.querySelectorAll(".cart-icon")
const close_cart = document.getElementById("close-cart")
const checkout_cart = document.getElementById("checkout-cart")
const menu_item = document.querySelectorAll(".menu-item")

// قائمة المنتجات تكون فارغة
let cart = []

// عملية فتح ايقونة السلة
cart_icons.forEach(icon => {
  icon.addEventListener("click", (e) => {
    e.preventDefault()
    cart_drawer.classList.add("open")
  });
});
// عملية غلق ايقونة السلة
close_cart.addEventListener("click", () => {
  cart_drawer.classList.remove("open")
});

// جلب بينانات المنتجات من حيث الاسم وسعر الوجبة والصورة الخاصة بها فبل اضافتها الى السلة 
// item: يمثل البطاقة التي  ضغط عليها المستخدم من على زر اضافة الى السلة 
// index:يمثل موقع البطاقة الحالية  مثل 0 او 1 او 2
menu_item.forEach((item, index) => {
  const addbutton = item.querySelector(".add-to-cart button");
  const name = item.querySelector("h3").textContent.trim();
  const nameAr = item.querySelector("h3").dataset.ar;
  const pricetext = item.querySelector(".price").textContent;
  const price = Number(pricetext.replace("$", ""));
  const img = item.querySelector("img").getAttribute("src");

  if (!addbutton) {
    return;
  }

  addbutton.addEventListener("click", function () {
    const existingitem = cart.find(function (product) {
      return product.id === index;
    });

    if (existingitem) {
      existingitem.qty = existingitem.qty + 1;
    } else {
      cart.push({
        id: index,
        name: name,
        nameAr: nameAr,
        price: price,
        img: img,
        qty: 1,
      });
    }

    updateCartUI();
  });
});
// عملية حساب اسعار الوجبات التي تمت اضافتها الى السلة
checkout_cart.addEventListener("click", () => {
  if (cart.length === 0) {
    // اذا كانت السلة فارغة وضغطة المستخدم على زر حساب الاسعر فسوف تظهر رسالة تخبره ان السلة الفارغة
    alert(currentLanguage === "ar" ? "السلة فارغة" : "The cart is empty");
    return;
  }

  alert((currentLanguage === "ar" ? "تم تأكيد الطلب. الإجمالي: " : "The order has been confirmed. Total: ") + cart_total.textContent);
  cart = [];
  updateCartUI();
  cart_drawer.classList.remove("open");
})
// عملية تحديث واجهة المستخدم الخاصة بالسلة
function updateCartUI() {
  cart_list.innerHTML = "";
  // سعر الوجبات الكلي التي تم اضافتها الى السلة
  let total = 0;
  // عدد الوجبات التي تم اضافتها الى السلة
  let totalcount = 0;
  // الذهاب الى كل عنصر من عناصر السلة وحساب السعر الكلي وعدد الوجبات
  cart.forEach((product) => {
    // سعر الوجبة مضروبة في عددها
    total += product.price * product.qty;
    // عدد الوجبات
    totalcount += product.qty;

    const div = document.createElement("div")
    div.classList.add("cart-item")
    div.innerHTML = `
  <img src="${product.img}" alt="${product.name}">
  <div class="item-info">
  <h4>${currentLanguage === "ar" ? product.nameAr : product.name}</h4>
  <span>$${(product.price * product.qty).toFixed(2)}</span>
  </div>
  <div class="qty-controls">
  <button class="decrease" data-id="${product.id}">-</button>
  <span>${product.qty}</span>
  <button class="increase" data-id="${product.id}">+</button>
  </div>
  `
    cart_list.appendChild(div)
  });

  // عدد العماصر او المنتجات في السلة
  cart_value.forEach((element) => {
    element.textContent = totalcount
  });
  // تحديث سعر الوجبات الكلي في السلة 
  cart_total.textContent = "$" + total.toFixed(2)

  cart_list.querySelectorAll(".increase").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      const target = cart.find((product) => product.id === id)
      if (target) {
        target.qty += 1;
        updateCartUI()
      }
    });
  });

  cart_list.querySelectorAll(".decrease").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      const target = cart.find((product) => product.id === id)
      if (!target) return;

      if (target.qty > 1) {
        target.qty -= 1;
      } else {
        cart = cart.filter((product) => product.id !== id);
      }
      updateCartUI()
    });
  });

}

setLanguage(currentLanguage);
