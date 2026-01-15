const BUTTERFLY =
  "https://storage.googleapis.com/kaggle-datasets-images/456014/2387086/f53e5f904de85a8d8d1fd0fe603d8889/dataset-cover.jpg?t=2021-07-01-22-44-44";

setInterval(() => {
  const imgs = document.getElementsByTagName("img");

  for (let img of imgs) {
    img.src = BUTTERFLY;
    img.removeAttribute("srcset");
    img.removeAttribute("sizes");
  }
}, 1000);
