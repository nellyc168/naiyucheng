const citations = {
  taiwan: "Cheng, N.-Y., Wong, N., & Reddy, M. (2025). Understanding Mental Wellbeing and Tools for Support with Taiwanese Emerging Adults: An Eastern Cultural Perspective. Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems. https://doi.org/10.1145/3706598.3713143",
  spectrum: "Wong, N., Cheng, N.-Y., Oewel, B., Genuario, K. E., Stoeckl, S., Schueller, S. M., Ahmed, I., van der Hoek, A., & Reddy, M. (2025). 'It's a spectrum': Exploring Autonomy, Competence, and Relatedness in Software Development Processes and Tools. Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems. https://doi.org/10.1145/3706598.3713250"
};
const nav = document.getElementById("site-nav");
const toggle = document.querySelector(".menu-toggle");
function closeNav(){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}
toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));nav.classList.toggle("open",open)});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeNav));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNav()});
document.getElementById("year").textContent = new Date().getFullYear();
const toast = document.getElementById("copy-status");
let timer;
function notify(message){clearTimeout(timer);toast.textContent=message;toast.hidden=false;timer=setTimeout(()=>{toast.hidden=true},3000)}
async function copyText(text){
  if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(text);return true}catch{}}
  const el=document.createElement("textarea");el.value=text;el.style.position="fixed";el.style.opacity="0";document.body.appendChild(el);el.select();let ok=false;try{ok=document.execCommand("copy")}catch{}el.remove();return ok;
}
document.querySelectorAll("[data-citation]").forEach(button=>button.addEventListener("click",async()=>{
 const citation=citations[button.dataset.citation];
 if(!citation)return;
 const ok=await copyText(citation);
 if(ok){notify("Citation copied");const original=button.textContent;button.textContent="Copied";setTimeout(()=>button.textContent="Copy citation",1800)}else{notify("Could not copy. Open the DOI to access the citation.")}
}));
