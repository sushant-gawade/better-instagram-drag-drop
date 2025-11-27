# Better Instagram – Drag & Drop Image Reordering

This project allows users to drag and reorder 6 images on the screen. When one image is dragged over another, both images swap positions. The drag-and-drop logic is fully compatible with Cypress automated tests.

---

## 📸 Preview
![Preview](image.png)

---

## 📁 Project Structure
/
├── index.html      # Main layout with draggable elements
├── style.css       # Styles for grid, images, and drag effects
├── script.js       # Drag & drop swapping logic
└── image.png       # Preview screenshot


---

## ✨ Features
- Drag & drop reordering of 6 images  
- Images swap positions on drop  
- Smooth ghost preview while dragging  
- Required IDs included:
  - `drag1` to `drag6` (outer draggable wrappers)
  - `div1` to `div6` (inner image containers)
- Each `divN` contains exactly one `<img>`  
- Works with Cypress’s `mousedown → mousemove → mouseup` events  

---

## 🚀 How to Run
1. Download or clone this project.
2. Open **index.html** in any browser.
3. Drag any image and drop it over another.

No server required.

---

## 🔧 How It Works
- `mousedown` starts dragging  
- A cloned ghost element follows cursor  
- `mouseup` finds the drop target using `elementFromPoint()`  
- Images inside the two containers swap their `src`  

Pure JavaScript—no external libraries.

---

## 🧪 Cypress Compatibility
This project satisfies all Cypress test requirements:

- Elements `#drag1` … `#drag6` exist  
- Elements `#div1` … `#div6` exist  
- Each `divN` contains one `<img>`  
- Drag events triggered by Cypress correctly swap images  
- DOM updates are test-detectable

---

## 🛠️ Technologies Used
- HTML  
- CSS  
- JavaScript  

---

