const seed=[
{name:"University of Pavia — MIBE",country:"Italy",score:94,fit:"International Business & Entrepreneurship; management, digital transformation and project-management content.",finance:"EDiSU / regional support is a major priority; verify 2027/28 call.",risk:"B.Com curriculum/eligibility must be verified.",url:"https://en.unipv.it/"},
{name:"Japan scholarship & tuition-reduction radar",country:"Japan",score:86,fit:"English-taught Master's opportunities with university/private scholarships and tuition reductions.",finance:"Official Japanese database currently lists hundreds of support schemes.",risk:"Many awards are partial or post-enrolment; don't assume full funding.",url:"https://www.studyinjapan.go.jp/en/search-for-scholarships/tuition-reduction_search.php"},
{name:"Global low-cost management radar",country:"Europe / Japan",score:82,fit:"Public universities offering management, business operations, digital transformation or project-oriented Master's.",finance:"Prioritize fee waivers, low tuition and scholarships.",risk:"Every programme must pass subject-credit and language checks.",url:"https://www.studyinjapan.go.jp/en/"}
];
let saved=JSON.parse(localStorage.getItem("studyScoutSaved")||"[]");
let profile=JSON.parse(localStorage.getItem("studyScoutProfile")||"null")||{cgpa:7.24,employer:"Revolut",joined:"July 2026",previous:"Amazon",exp:"~2 years",degree:"B.Com (Hons), 2024",budget:1000000};
const toast=m=>{let t=document.querySelector("#toast");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",2200)};
function render(){
document.querySelector("#opps").innerHTML=seed.map((x,i)=>`<article class="card"><div class="op"><div><span class="pill">${x.country}</span><h3>${x.name}</h3><p>${x.fit}</p></div><div class="score">${x.score}</div></div><p><b>Funding:</b> ${x.finance}</p><p class="muted"><b>Watch:</b> ${x.risk}</p><div class="actions"><button onclick="save(${i})">★ ${saved.includes(i)?"Saved":"Shortlist"}</button><a href="${x.url}" target="_blank"><button class="secondary">Official source</button></a></div></article>`).join("");
document.querySelector("#saved").innerHTML=saved.length?saved.map(i=>`<div class="card"><b>${seed[i].name}</b><p>${seed[i].country} · ${seed[i].score}/100</p></div>`).join(""):"<div class='card'><p>No programmes shortlisted yet.</p></div>";
}
function save(i){if(!saved.includes(i))saved.push(i);else saved=saved.filter(x=>x!==i);localStorage.setItem("studyScoutSaved",JSON.stringify(saved));render();toast("Shortlist updated");}
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("active"));document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.getElementById(b.dataset.tab).classList.add("active")});
function loadProfile(){for(const k of Object.keys(profile)){let e=document.getElementById(k);if(e)e.value=profile[k]}}
document.getElementById("saveProfile").onclick=()=>{for(const k of Object.keys(profile)){let e=document.getElementById(k);if(e)profile[k]=e.value}profile.cgpa=Number(profile.cgpa);profile.budget=Number(profile.budget);localStorage.setItem("studyScoutProfile",JSON.stringify(profile));toast("Profile updated");};
render();loadProfile();
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
