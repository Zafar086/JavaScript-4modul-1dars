const contactList = document.getElementById("contactList");
let firstName = document.getElementById("name");
let number = document.getElementById("number");
let postDataBtn = document.getElementById("postDataBtn");

let modal = document.getElementById("editModal");
let editName = document.getElementById("editName");
let editNumber = document.getElementById("editNumber");
let editDataBtn = document.getElementById("editData");

let getData = async function () {
  contactList.innerHTML = "";
  let response = await fetch(
    "https://6895e063039a1a2b2890a5e8.mockapi.io/api/v1/shop",
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  let data = await response.json();

  data.map((item) => {
    const contactDiv = document.createElement("div");
    contactDiv.className = "contact";

    contactDiv.innerHTML = `
    <div class="info">
      <strong>${item.name}</strong><br />
      <small>${item.number}</small>
    </div>
    <div class="actions">
      <span onclick = "editData(${item.id})" class="edit">✏️</span>
      <span onclick = "deleteData(${item.id})" class="delete">🗑️</span>
    </div>
  `;

    contactList.prepend(contactDiv);
  });
};

getData();

let deleteData = async function (id) {
  let response = await fetch(
    "https://6895e063039a1a2b2890a5e8.mockapi.io/api/v1/shop/" + id,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  if (response.ok) {
    Toastify({
      text: "Delete Item",
      duration: 2000,
      destination: "https://github.com/apvarun/toastify-js",
      newWindow: true,
      close: true,
      gravity: "top", // `top` or `bottom`
      position: "left", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
        background: "red",
      },
    }).showToast();
  }

  getData();
};

let postData = async function () {
  let response = await fetch(
    "https://6895e063039a1a2b2890a5e8.mockapi.io/api/v1/shop",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: firstName.value,
        number: number.value,
      }),
    }
  );

  if (response.ok) {
    Toastify({
      text: "Success Post Data",
      duration: 2000,
      destination: "https://github.com/apvarun/toastify-js",
      newWindow: true,
      close: true,
      gravity: "top", // `top` or `bottom`
      position: "left", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
        background: "green",
      },
    }).showToast();

    getData();
  }

  // console.log(response)
};

let putData = async function (id, name, number) {
  let response = await fetch(
    "https://6895e063039a1a2b2890a5e8.mockapi.io/api/v1/shop/" + id,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        number,
      }),
    }
  );

  if (response.ok) {
    Toastify({
      text: "Success Edit Data",
      duration: 2000,
      destination: "https://github.com/apvarun/toastify-js",
      newWindow: true,
      close: true,
      gravity: "top", // `top` or `bottom`
      position: "left", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
        background: "orangered",
      },
    }).showToast();
    modal.style.display = "none";
    getData();
  }
};

postDataBtn.addEventListener("submit", (e) => {
  e.preventDefault();

  if (firstName.value.trim() !== "" && number.value.trim() !== "") {
    postData();
    firstName.value = "";
    number.value = "";
  }
});

let editID;

let editData = async function (id) {
  modal.style.display = "flex";
  editID = id;
};

editDataBtn.addEventListener("submit", function (e) {
  e.preventDefault();

  if (editName.value.trim() !== "" && editNumber.value.trim !== "") {
    putData(editID, editName.value, editNumber.value);
  }
});
