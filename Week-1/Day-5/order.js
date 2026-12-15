console.log("A");

setTimeout(function () {
  console.log("B");
  Promise.resolve().then(function () {
    console.log("C");
  });
}, 0);

Promise.resolve().then(function () {
  console.log("D");
  setTimeout(function () {
    console.log("E");
  }, 0);
});

queueMicrotask(function () {
  console.log("F");
});

async function load() {
  console.log("G");
  await null;
  console.log("H");
}
load();

console.log("I");
