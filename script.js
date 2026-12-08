const slides = [
{
    image:"Images/img1.jpg",
    title:"Reading",
    text:"Explore beautiful trails, enjoy fresh air, and experience fun outdoor adventures with exciting activities in the park."
},
{
    image:"Images/img2.jpg",
    title:"Biking",
    text:"Relax beside the lake while enjoying your favorite books in a peaceful natural setting."
},
{
    image:"Images/img3.jpg",
    title:"Bubbles",
    text:"Share wonderful stories with friends under the shade of beautiful trees."
},
{
    image:"Images/img4.jpg",
    title:"Sitting by the Lake",
    text:"Play with colorful bubbles while enjoying the sunshine and fresh park air."
}
];

let current = 0;

const bg = document.querySelector(".background");
const title = document.getElementById("activity");
const text = document.getElementById("description");
const thumbs = document.querySelectorAll(".thumb");

function showSlide(index){

    current = index;

    bg.src = slides[index].image;
    title.innerHTML = slides[index].title;
    text.innerHTML = slides[index].text;

    thumbs.forEach((thumb,i)=>{
        thumb.classList.remove("active");

        if(i===0 && index===3) thumb.classList.add("active");
        if(i===1 && index===1) thumb.classList.add("active");
        if(i===2 && index===2) thumb.classList.add("active");
        if(i===3 && index===0) thumb.classList.add("active");
    });

}

document.getElementById("next").onclick=()=>{

    current++;

    if(current>=slides.length)
        current=0;

    showSlide(current);

}

document.getElementById("prev").onclick=()=>{

    current--;

    if(current<0)
        current=slides.length-1;

    showSlide(current);

}

thumbs[0].onclick=()=>showSlide(3);
thumbs[1].onclick=()=>showSlide(1);
thumbs[2].onclick=()=>showSlide(2);
thumbs[3].onclick=()=>showSlide(0);