{
  const picker = document.querySelector('.flowers');
  const choices = [...picker.querySelectorAll('button')];
  const images = [...document.querySelectorAll('.print img')];
  function selectFlower(index) {
    choices.forEach((choice, i) => {
      choice.setAttribute('aria-pressed', String(i === index));
      images[i].hidden = i !== index;
    });
    document.body.dataset.bloom = choices[index].dataset.flower;
  }
  choices.forEach((choice, index) => choice.addEventListener('click', () => selectFlower(index)));
  picker.hidden = false;
}
