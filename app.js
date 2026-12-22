// Фото товаров клади в папку images. Имена файлов указаны в поле image.
const products=[
{name:"Набор керамических тарелок",category:"Посуда",price:"Цена уточняется",image:"plates.jpg"},
{name:"Стеклянный чайник с фильтром",category:"Чайники",price:"Цена уточняется",image:"teapot.jpg"},
{name:"Набор столовых приборов",category:"Столовые приборы",price:"Цена уточняется",image:"cutlery.jpg"},
{name:"Керамическая ваза",category:"Для дома",price:"Цена уточняется",image:"vase.jpg"},
{name:"Чашки для завтрака",category:"Посуда",price:"Цена уточняется",image:"cups.jpg"},
{name:"Заварочный чайник",category:"Чайники",price:"Цена уточняется",image:"tea-pot-2.jpg"},
{name:"Поднос для сервировки",category:"Для дома",price:"Цена уточняется",image:"tray.jpg"},
{name:"Ложки и вилки",category:"Столовые приборы",price:"Цена уточняется",image:"spoons.jpg"}
];
const grid=document.getElementById("products"),search=document.getElementById("search"),filter=document.getElementById("filter");
function render(){
 const q=search.value.trim().toLowerCase(),cat=filter.value;
 const shown=products.filter(p=>(cat==="Все"||p.category===cat)&&(p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
 grid.replaceChildren();
 if(!shown.length){const e=document.createElement("p");e.textContent="Ничего не найдено.";grid.append(e);return}
 shown.forEach(p=>{
  const card=document.createElement("article"),pic=document.createElement("div"),img=document.createElement("img"),info=document.createElement("div");
  card.className="product-card";pic.className="product-image";img.src="images/"+p.image;img.alt=p.name;img.loading="lazy";
  img.onerror=()=>{img.remove();const s=document.createElement("span");s.className="placeholder";s.textContent="ДомА";pic.append(s)};
  pic.append(img);info.className="product-info";
  const c=document.createElement("div"),n=document.createElement("div"),price=document.createElement("div");
  c.className="product-category";c.textContent=p.category;n.className="product-name";n.textContent=p.name;price.className="price";price.textContent=p.price;
  info.append(c,n,price);card.append(pic,info);grid.append(card);
 });
}
search.addEventListener("input",render);filter.addEventListener("change",render);
document.querySelectorAll(".category-grid button").forEach(b=>b.addEventListener("click",()=>{filter.value=b.dataset.category;render();document.getElementById("catalog").scrollIntoView({behavior:"smooth"})}));
document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.getElementById("year").textContent=new Date().getFullYear();render();
