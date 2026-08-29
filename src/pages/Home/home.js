const home = (content) => {
  const page = document.createElement("section");

  page.innerHTML = `
    <h1>Home</h1>
  `;

  content.append(page);
};

export default home;