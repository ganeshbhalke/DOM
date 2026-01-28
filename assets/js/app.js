
let cl = console.log;

 
 
 
 
 
 
 // 1
document.getElementById("title").textContent = "DOM Started Bhidu";

// 2
[...document.getElementsByClassName("item")].forEach(el => console.log(el.textContent));

// 3
[...document.getElementsByTagName("p")].forEach(p => p.style.color = "red");

// 4
document.querySelector(".box").style.background = "yellow";

// 5
document.querySelectorAll(".box").forEach(el => el.style.borderRadius = "10px");

// 6
console.log(document.querySelector("#nameInput").value);

// 7
document.querySelector("ul li").style.color = "blue";

// 8
document.querySelector("ul li:last-child").style.color = "green";

// 9
document.querySelector(".box.active").style.border = "3px solid red";

// 10
document.querySelectorAll(".container p").forEach(p => p.style.fontWeight = "bold");

// 11
document.querySelectorAll("[data-id]").forEach(el => console.log(el.textContent));

// 12
document.querySelectorAll("input[type='checkbox']:checked").forEach(cb => console.log(cb.value));

// 13
document.querySelectorAll("button").forEach(btn => btn.disabled = true);

// 14
document.querySelector(".box .title span").style.color = "purple";

// 16
let child = document.querySelector(".child");
console.log(child.parentElement);

// 17
console.log(document.querySelector(".parent").children);

// 18
console.log(document.querySelector(".parent").firstElementChild);

// 19
console.log(document.querySelector("#list").lastElementChild);

// 20
console.log(document.querySelectorAll(".child")[1].previousElementSibling);

// 21
console.log(document.querySelectorAll(".child")[1].nextElementSibling);

// 22
console.log(document.querySelector(".card-btn").closest(".card"));

// 23
[...document.querySelector(".parent").children].forEach(c => c.style.background = "lightblue");

// 24
console.log(document.querySelector(".title span").closest(".box"));

// 25
let parent = document.querySelector(".parent");
parent.removeChild(parent.lastElementChild);

// 26
console.log(parent.childNodes); // text + elements
console.log(parent.children);   // only elements

// 27
let el = document.querySelectorAll(".child")[0];
let index = [...el.parentElement.children].indexOf(el);
console.log(index);

// 28
let node = document.querySelector(".child");
while(node){
  console.log(node.tagName);
  node = node.parentElement;
}

// 29
[...document.querySelector("#list").children].forEach((li,i)=>{
  li.textContent = `${i+1}. ${li.textContent}`;
});

// 30
let clone = document.querySelector(".child").cloneNode(true);
document.querySelector(".parent").appendChild(clone);

// 31
let newDiv = document.createElement("div");

// 32
let newP = document.createElement("p");
newP.textContent = "New Paragraph Added";

// 33
document.body.appendChild(newP);

// 34
document.body.prepend(newDiv);

// 35
document.querySelector(".container").before(document.createElement("hr"));

// 36
document.querySelector(".container").after(document.createElement("hr"));

// 37
let fruits = ["Orange", "Grapes", "Pineapple"];
let ul = document.createElement("ul");

fruits.forEach(fruit => {
  let li = document.createElement("li");
  li.textContent = fruit;
  ul.appendChild(li);
});

document.body.appendChild(ul);

 


// 38. Image
const img = document.createElement("img");
img.src = "./assets/image/JavaScript-Logo-2.png";
img.alt = "Demo Image";
document.body.appendChild(img);

// 39. Button
const btn = document.createElement("button");
btn.textContent = "Click Me";
document.body.appendChild(btn);

// 40. Multiple cards
for(let i=1;i<=3;i++){
  const card = document.createElement("div");
  card.className = "card";
  card.textContent = "Card " + i;
  document.body.appendChild(card);
}

// 41. Table
const table = document.createElement("table");
table.border = "1";
for(let r=0;r<2;r++){
  const tr = document.createElement("tr");
  for(let c=0;c<2;c++){
    const td = document.createElement("td");
    td.textContent = `R${r+1}C${c+1}`;
    tr.appendChild(td);
  }
  table.appendChild(tr);
}
document.body.appendChild(table);

// 42. Nested div > p > span
const div = document.createElement("div");
const p = document.createElement("p");
const span = document.createElement("span");
span.textContent = "Nested Span Text";
p.appendChild(span);
div.appendChild(p);
document.body.appendChild(div);

// 43. replaceWith
const newEl = document.createElement("h2");
newEl.textContent = "I replaced the old element";
document.getElementById("replaceMe").replaceWith(newEl);

// 44. remove()
document.getElementById("removeMe").remove();

// 45. Clear container children
document.getElementById("container").innerHTML = "";

// 46. DocumentFragment
const fragment = document.createDocumentFragment();
for(let i=1;i<=3;i++){
  const item = document.createElement("div");
  item.textContent = "Fragment Item " + i;
  fragment.appendChild(item);
}
document.body.appendChild(fragment);

// 47. Add class dynamically
const box = document.createElement("div");
box.classList.add("card");
box.textContent = "Class Added Dynamically";
document.body.appendChild(box);

// 48. setAttribute
const link = document.createElement("a");
link.setAttribute("href","https://example.com");
link.setAttribute("target","_blank");
link.textContent = "Visit Site";
document.body.appendChild(link);

// 49. innerHTML vs createElement
document.body.innerHTML += "<p>Added using innerHTML</p>";
const p2 = document.createElement("p");
p2.textContent = "Added using createElement";
document.body.appendChild(p2);

// 50. Navbar via JS
const nav = document.createElement("div");
nav.className = "navbar";
["Home","About","Contact"].forEach(text=>{
  const a = document.createElement("a");
  a.textContent = text;
  nav.appendChild(a);
});
document.body.prepend(nav);

//// BONUS /////

// 51. Product list UI
const products = ["Phone","Laptop","Watch"];
products.forEach(prod=>{
  const div = document.createElement("div");
  div.className="card";
  div.textContent = prod;
  document.body.appendChild(div);
});

// 52. Reusable card function
function createCard(title){
  const card = document.createElement("div");
  card.className="card";
  card.textContent=title;
  return card;
}
document.body.appendChild(createCard("Reusable Function Card"));

// 53. HTML to JS structure
const d = document.createElement("div");
const h3 = document.createElement("h3");
const p3 = document.createElement("p");
h3.textContent="Hello";
p3.textContent="World";
d.append(h3,p3);
document.body.appendChild(d);

// 54. Profile card from object
const user = {name:"Ganesh", age:22};
const profile = document.createElement("div");
profile.className="card";
profile.innerHTML=`<h2>${user.name}</h2><p>Age: ${user.age}</p>`;
document.body.appendChild(profile);

// 55. FAQ layout
const faqs=[
  {q:"What is JS?",a:"JavaScript is a programming language."},
  {q:"What is DOM?",a:"DOM is Document Object Model."}
];
faqs.forEach(f=>{
  const div=document.createElement("div");
  const h4=document.createElement("h4");
  const p=document.createElement("p");
  h4.textContent=f.q;
  p.textContent=f.a;
  div.append(h4,p);
  document.body.appendChild(div);
});

 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 // 1st task
// const info=document.getElementById('info');

// info.innerText = `Hello angular 21`

// info.style.backgroundColor='purple';
// info.style.color='#fff';
// info.style.border='2px solid red';
// info.style.fontSize='40px';

// 2nd task
// let info = document.getElementsByClassName("info");
// for (let el of info) {
  // console.log(el.textContent);
  
// }

// 3rd task 
// let para = document.getElementsByTagName("p");
// for (let p of para) {
  // p.style.color = "red";
  // p.style.fontSize = "20px";
  
// }

// 4th task

// const info1=document.querySelector(".info1")
// info1.style.backgroundColor = "yellow";
// cl(info1);

//5th task 
// const info2=document.querySelectorAll(".info2")
// info2.forEach(el => el.style.border = "1px solid black");

// 6 task 
// let val = document.querySelector("input").value;
// console.log(val);

//7th task 
// let listSection01=document.querySelector("ul li").style.color = "blue";
// cl(listSection01);

//8 task
// let  skill01= document.querySelector("ul li:last-child")
// skill01.style.color = "red";
// cl(skill01);

// let listSection01 = document.querySelector(".listSection01")
// listSection01.forEach(el => el.style.border = "1px solid black");
// box.style.backgroundColor='red';  // style property document obj ki hai
// box.style.width='600px';
// box.style.height='600px';
// cl(box);



