function send() {
  const cat = document.getElementById("category").value;
  const day = document.getElementById("day").value;

  if (!cat || !day) {
    alert("Bro select category and day");
    return;
  }

  const msg =
    "Bro welcome 🙌\n" +
    "Category: " + cat + "\n" +
    "Visit day: " + day + "\n" +
    "Location: Silibwet Market near Lalet Supermarket";

  window.open(
    "https://wa.me/254112880923?text=" + encodeURIComponent(msg),
    "_blank"
  );
}
