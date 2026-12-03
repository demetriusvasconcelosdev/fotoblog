document.querySelector("input").oninput = (e) => {
  for (const card of document.querySelectorAll("article"))
    card.hidden = !card.textContent
      .toLowerCase()
      .includes(e.target.value.toLowerCase());
};
