document.URL
document.body
document.header
document.links
// document.getElementById("special")
// document.getElementsByClassName('first')
// document.getElementsByTagName('h2')
// document.querySelector('#special')
document.querySelectorAll('.first')
 var first=document.querySelector('h1');
// first.style.color="red";
// first.style.backgroundColor="pink"
// first.style.borderRadius="20px"

var first=document.querySelector('.first');
first.style.color="red";
var first=document.querySelector('.second');
first.style.color="red";

var p=document.querySelector('p');
p.style.color="blue";
p.style.fontsize="20px";
p.textContent="This is a pragraph"
p.style.textAlign="justify";

var a=document.querySelector('a')
a.setAttribute('href','https://facebook.com')

const images=document.createElement('p');


p.textContent = "This is a new paragraph created using JavaScript.";
document.body.appendChild(p);

const img = document.createElement('img');
img.setAttribute('src', '/C:\Users\pulab\Desktop\gcf.js\scot.jfif');
img.setAttribute('alt', 'Placeholder Image');
img.style.width = "300px";
img.style.height = "200px";
document.body.appendChild(img);
