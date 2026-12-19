(function(){
  var C=window.APPVERSE_CONFIG||{};
  document.querySelectorAll("[data-href]").forEach(function(a){var v=C[a.dataset.href];if(v)a.href=v});
  document.querySelectorAll("[data-text]").forEach(function(e){var v=C[e.dataset.text];if(v)e.textContent=v});

  var drawer=document.getElementById("drawer"),scrim=document.getElementById("scrim"),
      openBtn=document.getElementById("menuBtn"),closeBtn=document.getElementById("closeBtn"),lastFocus=null;
  function setOpen(on){
    drawer.classList.toggle("on",on);scrim.classList.toggle("on",on);
    document.body.classList.toggle("lock",on);openBtn.setAttribute("aria-expanded",on);
    if(on){lastFocus=document.activeElement;closeBtn.focus()}else if(lastFocus){lastFocus.focus()}
  }
  openBtn.addEventListener("click",function(){setOpen(true)});
  closeBtn.addEventListener("click",function(){setOpen(false)});
  scrim.addEventListener("click",function(){setOpen(false)});
  drawer.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click",function(){lastFocus=null;setOpen(false)});
  });
  document.addEventListener("keydown",function(e){
    if(!drawer.classList.contains("on"))return;
    if(e.key==="Escape")setOpen(false);
    if(e.key==="Tab"){
      var f=drawer.querySelectorAll("a,button"),a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
      else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
    }
  });

  var els=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add("in")})}
})();
