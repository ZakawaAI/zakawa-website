// Zakawa local site — mobile menu, auto year, live search/filter, mailto contact form
(function(){
"use strict";
// Mobile menu
var btn=document.querySelector("[data-menu-btn]"),nav=document.querySelector("[data-nav]");
if(btn&&nav){btn.addEventListener("click",function(){
  var open=nav.classList.toggle("open");
  btn.setAttribute("aria-expanded",open?"true":"false");
});}
// Auto year
document.querySelectorAll("[data-year]").forEach(function(el){el.textContent=new Date().getFullYear();});
// Search + category filter (books / blog)
var input=document.querySelector("[data-search-input]");
var items=Array.prototype.slice.call(document.querySelectorAll("[data-filter-item]"));
var chips=Array.prototype.slice.call(document.querySelectorAll("[data-filter-btn]"));
var count=document.querySelector("[data-result-count]");
var empty=document.querySelector("[data-empty]");
var activeCat="الكل";
function apply(){
  var q=input?input.value.trim().toLowerCase():"";
  var shown=0;
  items.forEach(function(item){
    var okCat=(activeCat==="الكل"||item.getAttribute("data-category")===activeCat);
    var okQ=(!q||(item.getAttribute("data-search-text")||"").toLowerCase().indexOf(q)>-1);
    var show=okCat&&okQ;
    item.hidden=!show;
    if(show)shown++;
  });
  if(count)count.textContent=items.length?("عرض "+shown+" من "+items.length):"";
  if(empty)empty.hidden=shown!==0;
}
if(input)input.addEventListener("input",apply);
chips.forEach(function(chip){chip.addEventListener("click",function(){
  chips.forEach(function(c){c.classList.remove("active");});
  chip.classList.add("active");
  activeCat=chip.getAttribute("data-filter-btn");
  apply();
});});
if(items.length)apply();
// Contact form: opens visitor mail client addressed to Zakawa
var form=document.querySelector("[data-contact-form]");
if(form){form.addEventListener("submit",function(e){
  e.preventDefault();
  var msg=form.querySelector("[data-form-msg]");
  var name=form.elements.name.value.trim(),email=form.elements.email.value.trim(),topic=form.elements.topic.value,text=form.elements.message.value.trim();
  if(!name||!email||!text||email.indexOf("@")<1){
    if(msg)msg.textContent="من فضلك أكمل الاسم وبريدًا صحيحًا ورسالتك.";
    return;
  }
  var subject=encodeURIComponent("زكاوة — "+topic+" — "+name);
  var body=encodeURIComponent("الاسم: "+name+"\nالبريد: "+email+"\nالموضوع: "+topic+"\n\n"+text);
  window.location.href="mailto:farahatsanabl@gmail.com?subject="+subject+"&body="+body;
  if(msg)msg.textContent="فتحنا بريدك برسالة جاهزة إلى فريق زكاوة، اضغط إرسال هناك لإتمامها.";
});}
})();
