/* Điều hướng riêng của app Đảo Tiếng Việt 4 (tách từ «Học vui cùng học sinh lớp 4») */
function viewHome(){ if(typeof mStop==="function")mStop(); stopTick(); viewTV(); const b=document.querySelector(".top .back"); if(b) b.style.visibility="hidden"; }
function route(){
  const h=location.hash.slice(1)||"home", [name,...rest]=h.split("&"), p={};
  rest.forEach(kv=>{const [k,v]=kv.split("=");p[k]=decodeURIComponent(v||"");});
  STILL=p.chup==="1"; SEED=7; if(!name.startsWith("thi-lam")&&!name.startsWith("tthi-lam")&&!name.startsWith("vthi-lam")) stopTick(); if(name!=="mchoi") mStop(); document.body.classList.toggle("still",STILL);
  if(!STILL&&"speechSynthesis" in window) try{speechSynthesis.cancel()}catch(e){}
  window.scrollTo(0,0);
  const u=+p.u||1;
  switch(name){
    case"tv":return viewTV();
    case"tvcd":return viewTVCD(p.c);
    case"vchoi":vStart(p.c,p.g||"mc"); if(p.chon!=null){document.querySelectorAll(".aopt,.dsb,.bin")[+p.chon]?.click();} return;
    case"v-kq":return viewVResult(p);
    case"vviet":return viewVViet(p.c);
    case"vtudo":return viewVTudo(p.c,p.d||0);
    case"vtudo-kq":return viewVTudoKq(p);
    case"vthi":return viewVExams();
    case"vthi-lam":startVExam(p.e); if(p.q){VX.i=Math.min(+p.q,19); renderVExam();} return;
    case"vthi-kq":return viewVExamResult(p);
    default:return viewHome();
  }
}
addEventListener("hashchange",route);
route();
