// sidebar code start
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('closeBtn');
const sidebarOverlay = document.getElementById('sidebarOverlay');

// Open sidebar
menuBtn.onclick = () => {
  sidebar.classList.add('active');
  sidebarOverlay.style.opacity = "1";
  sidebarOverlay.style.pointerEvents = "auto";
};

// Close sidebar on close button or overlay click
function closeSidebar() {
  sidebar.classList.remove('active');
  sidebarOverlay.style.opacity = "0";
  sidebarOverlay.style.pointerEvents = "none";
}

closeBtn.onclick = closeSidebar;
sidebarOverlay.onclick = closeSidebar;

// sidebar code end

  document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll('.scroll-animate');
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.2 });
  
    sections.forEach(section => observer.observe(section));
  });
  
