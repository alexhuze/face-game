let facePartsEn=['hair', 'eyebrow', 'eye', 'nose', 'mouth', 'ear', 'neck', 'cheek', 'teeth'];
let facePartsPl=['hair', 'eyebrow', 'eye', 'nose', 'mouth', 'ear', 'neck', 'cheek', 'teeth'];

let currentLanguage = 'en';

function changeLanguage(btn) {
  if (currentLanguage === 'en') {
    currentLanguage = 'pl';
    btn.textContent='Polska';
  }else{
    currentLanguage = 'en';
    btn.textContent='English';
  }

}
function partName(area) {
  let partName = area.className;
  let partNameSound = new Audio("sounds/" + currentLanguage + "/" + partName + ".mp3");
  partNameSound.play();
}

/*document.querySelectorAll('area').forEach(area => {
  const img = document.querySelector(`img[usemap="#${area.parentElement.name}"]`);
  const rect = area.coords.split(',').map(Number);

  const scaleX = img.clientWidth / img.naturalWidth;
  const scaleY = img.clientHeight / img.naturalHeight;

  const div = document.createElement('div');
  div.style.position = 'absolute';
  div.style.left = rect[0] * scaleX + 'px';
  div.style.top = rect[1] * scaleY + 'px';
  div.style.width = (rect[2] - rect[0]) * scaleX + 'px';
  div.style.height = (rect[3] - rect[1]) * scaleY + 'px';
  div.style.border = '2px solid red';
  div.style.pointerEvents = 'none';

  img.parentElement.style.position = 'relative';
  img.parentElement.appendChild(div);
});*/
