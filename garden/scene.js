{
  const button = document.querySelector('.plant');
  const bed = document.querySelector('.garden-bed');
  const status = document.querySelector('.planted');
  const positions = [[54,5,17],[88,16,20],[72,2,15],[94,23,12],[61,8,12],[81,9,17]];
  const colours = [0,12,-8,6,-12,9];
  let count = 0;
  button.hidden = false;
  button.addEventListener('click', () => {
    if (count === positions.length) {
      bed.replaceChildren();
      count = 0;
      button.querySelector('span').textContent = 'Plant a seed';
      status.textContent = 'The garden is ready to plant again.';
      return;
    }
    const [left,bottom,height] = positions[count];
    const bloom = new Image();
    bloom.alt = '';
    bloom.src = 'sprig.svg';
    bloom.style.cssText = 'left:'+left+'%;bottom:'+bottom+'%;height:'+height+'%;filter:hue-rotate('+colours[count]+'deg)';
    bed.append(bloom);
    count++;
    status.textContent = count === 1 ? 'A new flower has grown.' : count+' new flowers have grown.';
    if (count === positions.length) button.querySelector('span').textContent = 'Start again';
  });
}
