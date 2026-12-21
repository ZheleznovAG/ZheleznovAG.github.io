// The example illustrates pinning only. The Unity client uses OSA for row reuse.
const demo = document.querySelector('.rank-demo');
if (demo) {
  const list = demo.querySelector('ol');
  const controls = demo.querySelector('.rank-actions');
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const me = list.querySelector('.mine');
    const before = me.previousElementSibling;
    const center = before.offsetTop + before.offsetHeight - (list.clientHeight - me.offsetHeight) / 2;
    list.scrollTop = [0, center, list.scrollHeight][Number(button.dataset.position)];
  });
}
