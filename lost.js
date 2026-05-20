circle.addEventListener('mousemove', (e) => {
  const rect = circle.getBoundingClientRect(); // מוצא איפה העיגול על המסך
  const centerX = rect.left + rect.width / 2;    // מרכז X
  const centerY = rect.top + rect.height / 2;    // מרכז Y

  // חישוב המרחק מהמרכז למיקום הסמן
  const deltaX = e.clientX - centerX;
  const deltaY = e.clientY - centerY;

  // הזזה של העיגול ב-30% מהמרחק הזה כדי ליצור אפקט של "מתיחה"
  circle.style.transform = `scale(1.2) translate(${deltaX * 0.3}px, ${deltaY * 0.3}px)`;
});















