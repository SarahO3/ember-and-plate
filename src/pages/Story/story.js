const story = (content) => {
  const page = document.createElement("section");

  page.innerHTML = `
    <h1>Our Story</h1>
  `;

  content.append(page);
};

export default story;