# Dawn - Fashion E-commerce Landing Page

This project is a responsive and animated landing page for a fictional fashion brand named "DAWN". It is designed to replicate the clean, modern aesthetic of a high-end e-commerce store, like those built on Shopify. The page is built with pure HTML, CSS, and JavaScript, focusing on smooth animations, responsive layouts, and interactive UI elements.

## ✨ Features

- **Responsive Navigation**: A clean navbar that collapses into a hamburger menu on smaller screens.
- **Slide-In Sidebar**: A full-featured sidebar for mobile navigation, complete with links, social icons, and a smooth slide-in/out transition.
- **Hero Section**: A full-screen hero section with a parallax-like effect and centered text overlay.
- **Scroll-Triggered Animations**: Elements gracefully fade and slide into view as the user scrolls down the page.
- **Product Grid**: A responsive product display section with a two-image hover effect to showcase products from different angles.
- **Video Background Section**: An auto-playing, muted video with text overlays that appear on hover.
- **Multi-Column Footer**: A clean, organized footer with quick links, contact information, and a newsletter subscription form.
- **Modern CSS Techniques**: Extensive use of Flexbox, Grid, and media queries to ensure a fluid layout across all devices.

## 🛠️ Technologies Used

- **HTML5**: For the semantic structure of the web page.
- **CSS3**: For all styling, layout, and animations.
  - **Flexbox & Grid**: For creating complex, responsive layouts.
  - **Transitions & Transforms**: For smooth hover effects and animations.
  - **Media Queries**: To ensure the design is fully responsive on tablets and mobile devices.
- **JavaScript (ES6)**: For interactive functionality.
  - **DOM Manipulation**: To control the state of the sidebar.
  - **Intersection Observer API**: To efficiently trigger animations when elements enter the viewport.

---

## ⚙️ How It Works

The project is divided into logical components (`frames`) and uses a combination of CSS and JavaScript to create a dynamic user experience.

### 1. File Structure

```
project-root/
├── index.html      # The main HTML document
├── style.css       # All CSS styles for the project
└── script.js       # JavaScript for interactive features
```

### 2. Sidebar Navigation

The mobile sidebar is a key interactive feature.

- **HTML**: The sidebar (`<div class="sidebar">`) and its overlay (`<div class="sidebar-overlay">`) are present in `index.html`. The menu (`#menuBtn`) and close (`#closeBtn`) buttons have unique IDs.
- **CSS**:
  - The `.sidebar` is initially positioned off-screen to the right (`right: -100%`).
  - The `.sidebar.active` class is used to slide it into view (`right: 0`).
  - The `.sidebar-overlay` is hidden by default (`opacity: 0`). It becomes visible when the sidebar is active using the sibling combinator (`.sidebar.active ~ .sidebar-overlay`), creating a background dimming effect.
- **JavaScript (`script.js`)**:
  - Event listeners are attached to the menu button, close button, and the overlay.
  - Clicking the menu button adds the `.active` class to the sidebar, making it visible.
  - Clicking the close button or the overlay calls the `closeSidebar()` function, which removes the `.active` class and hides the sidebar.

### 3. Scroll Animations

Elements animate into view as you scroll, thanks to the Intersection Observer API.

- **HTML**: Sections that should be animated have the `.scroll-animate` class.
- **CSS**:
  - The `.scroll-animate` class sets the initial state of the elements (e.g., `opacity: 0`, `transform: translateY(-10px)`).
  - The `.show` class is added by JavaScript, which transitions the element to its final, visible state (e.g., `opacity: 1`, `transform: translateY(0)`).
- **JavaScript (`scriptjs`)**:
  - An `IntersectionObserver` is created to watch all elements with the `.scroll-animate` class.
  - When a target element intersects with the viewport (is at least 20% visible, as per `{ threshold: 0.2 }`), the observer's callback function adds the `.show` class to that element, triggering the CSS transition.

### 4. Product Image Hover Effect

The product cards in `frame2` show a different image on hover. This is achieved purely with CSS.

- **HTML**: Inside each `.product` container, there are two `<img>` tags.
- **CSS**:
  - The second image (`.product img:nth-child(2)`) is positioned absolutely on top of the first and is hidden by default (`opacity: 0`).
  - When the user hovers over the `.product` container, the opacity of the second image is changed to 1 (`.product:hover img:nth-child(2) { opacity: 1; }`), creating a seamless switch.

## 🚀 Getting Started

To run this project locally, simply follow these steps:

1. Clone the repository or download the files.
2. Open the `index.html` file in your web browser.

No special servers or build steps are required.