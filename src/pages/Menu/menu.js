const menu = (content) => {
  const page = document.createElement("section");

  page.innerHTML = `
    <h1>Our Menu</h1>
  `;

  content.append(page);
};

export default menu;