const contact = (outlet) => {
  const page = document.createElement("section");

  page.innerHTML = `
    <h1>Contact us</h1>
  `;

  outlet.append(page);
};

export default contact;