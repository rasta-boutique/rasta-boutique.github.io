// فقط همین فایل را ویرایش کنید. متن‌ها داخل " " و قیمت‌ها با عدد انگلیسی و بدون ویرگول.
const SHOP = {
  name: "رستا | Rasta",
  slogan: "شومیزهایی برای هر روزِ قشنگ",
  phone: "09000000000",
  instagram: "https://instagram.com/YOUR_PAGE",
  bale: "https://ble.ir/YOUR_ID",
  shipping: "شرایط ارسال و تعویض را اینجا بنویسید.",
  sizeGuide: "اندازه‌ی سایزها (دور سینه، قد و …) را اینجا بنویسید."
};

// price: null  یعنی ناموجود
// oldPrice: قیمت قبل از تخفیف (اختیاری)   isNew: true برچسب «جدید»
// image: اسم عکسی که آپلود کرده‌اید، مثلا "shomiz1.jpg"
const PRODUCTS = [
  {section:"clothes", category:"شومیز", name:"شومیز نمونه", price:690000, oldPrice:790000, isNew:true, image:"", sizes:["۳۸","۴۰","۴۲"], colors:["سفید","صورتی"], desc:"توضیحات محصول را اینجا بنویسید."},
  {section:"clothes", category:"شلوار", name:"شلوار نمونه", price:null, image:"", sizes:["۳۸","۴۰"], colors:["مشکی"], desc:"توضیحات محصول."},
  {section:"socks", category:"جوراب", name:"جوراب نمونه", price:75000, image:"", sizes:["فری‌سایز"], colors:["کرم","مشکی"], desc:"توضیحات محصول."}
];
