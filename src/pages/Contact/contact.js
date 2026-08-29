const contact = (content) => {
  const page = document.createElement("section");

  page.innerHTML = `
    <h1>Contact us</h1>
  `;

  content.append(page);
};

export default contact;