var fullNameInput = document.getElementById("inputName");
var phoneNumberInput = document.getElementById("inputPhone");
var emailInput = document.getElementById("inputEmail");
var addressImput = document.getElementById("inputAddress");
var groupInput = document.getElementById("inputGroup");
var noteInput = document.getElementById("inputNotes");
var checkFAv = document.getElementById("toggleFav");
var checkEmergency = document.getElementById("toggleEmergency");
var imageInput = document.getElementById("photoInput");
var searchInput = document.getElementById("searchInput");

var contactsList = [];

contactsList = JSON.parse(localStorage.getItem("contactsList")) || [];
console.log(contactsList);
showContacts();
totalCount();
showSidebar();
function saveContact() {
  var name = fullNameInput.value;
  var phone = phoneNumberInput.value;
  if (name === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
    return;
  }

  var phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
  if (!phoneRegex.test(phone)) {
    Swal.fire({
      position: "center",
      icon: "error",
      title: "Enter a valid Egyptian phone number",
    });
    return;
  }


  var newContact = {
    name: fullNameInput.value,
    phone: phoneNumberInput.value,
    email: emailInput.value,
    address: addressImput.value,
    group: groupInput.value,
    note: noteInput.value,
    Fav: checkFAv.checked,
    Emergency: checkEmergency.checked,
    image: imageInput.files[0] ? `./images/${imageInput.files[0].name}` : null,
  };

  contactsList.push(newContact);
  localStorage.setItem("contactsList", JSON.stringify(contactsList));
  clearForm();
  showContacts();
  sucessAlert();
  totalCount();
}

function clearForm() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailInput.value = "";
  addressImput.value = "";
  groupInput.value = "";
  noteInput.value = "";
  checkEmergency.checked = false;
  checkFAv.checked = false;
  imageInput.value = "";
}

function showContacts() {
  var box = "";
  for (var i = 0; i < contactsList.length; i++) {


    var avatarContent =contactsList[i].image
  ? `<img src="${contactsList[i].image}" class="contact-avatar-img">`
  : `<div class="contact-avatar-placeholder ${getAvatarColor(contactsList[i].name)}">
       ${getInitials(contactsList[i].name)}
     </div>`;

    box += `
        
                       <div class="col-12 col-md-6">
        <div class="contact-card">
            <div class="d-flex align-items-start gap-3 mb-3 ">
            <div calss=" initialisPlaceholder "  >
                ${avatarContent}
                <div><i id="fBadge" class=" fa-solid fa-star favBadge d-none" ></i></div>
                <div> <i id="eBadge" class=" fa-solid fa-heart-pulse emergencyBadge d-none" ></i></div>
            </div>
                
                <div class="flex-grow-1">
                    <p class="contact-name">${contactsList[i].name}</p>
                    <div class="contact-info-chip phone-chip">
                        <i class="fa-solid fa-phone"></i>
                    </div>
                    <span class="text-secondary">${contactsList[i].phone}</span>
                </div>
            </div>
            <div class="d-flex flex-column gap-1">
                <div class="d-flex gap-2">
                    <div class="contact-info-chip email-chip mb-2">
                        <i class="fa-solid fa-envelope"></i>
                    </div>
                    <span class="text-secondary">${contactsList[i].email}</span>
                </div>

                <div class="d-flex gap-2">
                    <div class="contact-info-chip address-chip mb-2">
                        <i class="fa-solid fa-location-dot address-chip"></i>
                    </div>
                    <span class="text-secondary">${contactsList[i].address}</span>

                </div>
            </div>
            <div class="mb-3">
                <span class="group-badge">${contactsList[i].group}</span>
            </div>
            <div class="card-divider"></div>
            <div class="card-actions-row">
                <div class="d-flex gap-2">
                    <button class="card-icon-btn green-btn"><i class="fa-solid fa-phone"></i></button>
                    <button class="card-icon-btn purple-btn "><i class="fa-solid fa-envelope"></i></button>
                </div>
                <div class="d-flex gap-3 align-items-center">
            
                   
                   <button onclick="toggleFav(${i})" class="${contactsList[i].Fav ? 'checkedFav' : 'card-ghost-btn1'}">
                    ${contactsList[i].Fav ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>'}
                   </button>


                   <button onclick="toggleEmergency(${i})" class="${contactsList[i].Emergency ? 'checkedEmergency' : 'card-ghost-btn2'}">
                   ${contactsList[i].Emergency ? '<i class="fa-solid fa-heart-pulse"></i>' : '<i class="fa-regular fa-heart"></i>'}
                   </button>
                   <button onclick="updateContact(${i})" class="card-ghost-btn3"><i class="fa-solid fa-pencil"></i></button>
                    <button onclick="deleteContact( ${i} )" class="card-ghost-btn4"><i class="fa-regular fa-trash-can"></i></button>
                </div>
            </div>
        </div>
    </div>

        
        `;
  }


  if (checkFAv.checked) {
    showSidebar()
  }
    if (checkEmergency.checked) {
    showSidebar()   
  }


  document.getElementById("emptyState").classList.add("d-none");
  document.getElementById("contactsGrid").innerHTML = box;
}

function getInitials(name) {
  var parts = name.trim().split(" ");
  var initials = "";
  for (var i = 0; i < parts.length; i++) {
    initials += parts[i][0];
  }
  return initials.toUpperCase().slice(0, 2);
}

function getAvatarColor(name) {
  var colors = [
    "av-purple",
    "av-blue",
    "av-orange",
    "av-red",
    "av-green",
    "av-teal",
    "av-pink",
    "av-indigo",
  ];
  var sum = 0;
  for (var i = 0; i < name.length; i++) {
    sum += name.charCodeAt(i);
  }
  return colors[sum % colors.length];
}

function sucessAlert() {
  var modal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("addContactModal"),
  );
  modal.hide();
  Swal.fire({
    position: "center",
    icon: "success",
    title: "Added!",
    text: "Contact has been added successfully",
    showConfirmButton: false,
    timer: 1500,
  });
}

function totalCount() {
  var total = contactsList.length;

  document.getElementById("totalCount").innerHTML = total;
}

phoneNumberInput.addEventListener("input", function () {
    var phone = phoneNumberInput.value.trim();
    var phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
    if (phone.length > 0 && !phoneRegex.test(phone)) {
      document.getElementById("phoneMsg").style.display = "block";
      phoneNumberInput.style.borderColor = "#FD1B50";
      phoneNumberInput.style.boxShadow = "0 0 0 4px rgba(253, 27, 80, 0.1)";
    } else {
      document.getElementById("phoneMsg").style.display = "none";
      phoneNumberInput.style.borderColor = "";
      phoneNumberInput.style.boxShadow = "";
    }
  });


updatedIndex = 0;
function updateContact(index) {
  updatedIndex = index;
  var contact = contactsList[index];

  fullNameInput.value = contact.name;
  phoneNumberInput.value = contact.phone;
  emailInput.value = contact.email;
  addressImput.value = contact.address;
  groupInput.value = contact.group;
  noteInput.value = contact.note;
  imageInput.files = imageInput.files[0] ? `./images/${imageInput.files[0].name}` : null;
  checkEmergency.checked = contact.Emergency;
  checkFAv.checked = contact.Fav;

  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");

  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("addContactModal"),
  ).show();
}

function updatedContact() {
  var newContact = {
    name: fullNameInput.value,
    phone: phoneNumberInput.value,
    email: emailInput.value,
    address: addressImput.value,
    group: groupInput.value,
    note: noteInput.value,
    Fav: checkFAv.checked,
    Emergency: checkEmergency.checked,
    image:imageInput.files[0] ? `./images/${imageInput.files[0].name}` :  contactsList[updatedIndex].image ,
  };

  contactsList.splice(updatedIndex, 1, newContact);
  localStorage.setItem("contactsList", JSON.stringify(contactsList));
  showSidebar();
  showContacts();
  clearForm();

  document.getElementById("saveContactBtn").classList.remove("d-none");
  document.getElementById("updateContactBtn").classList.add("d-none");

  var modal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("addContactModal"),
  );
  modal.hide();

  Swal.fire({
    position: "center",
    icon: "success",
    title: "Updated!",
    text: "Contact has been updated successfully",
    showConfirmButton: false,
    timer: 1500,
  });
}

function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: `Are you sure you want to delete ${contactsList[index].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6B7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactsList.splice(index, 1);
      localStorage.setItem("contactsList", JSON.stringify(contactsList));
      showContacts();
      totalCount();
      showSidebar();
      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  });

}


function showSidebar() {
  var favBox = "";
  var emergencyBox = "";
  var favCount = 0;
  var emergencyCount = 0;



  for (var i = 0; i < contactsList.length; i++) {
    var c = contactsList[i];
    var avatarContent = c.image ? `<img src="${c.image}" class=" sidebar-avatar">`
  : `<div class="contact-avatar-placeholder ${getAvatarColor(c.name)} sidebar-avatar">
       ${getInitials(c.name)}
     </div>`;

    if (c.Fav) {
      favCount++;
      favBox += `
            <div class="favContact col-12 d-flex justify-content-between align-items-center rounded-4 p-2">
                <div class="d-flex justify-content-center align-items-center gap-2">
                    ${avatarContent}
                     <div class="p-0 d-flex flex-column">
                        <p class="contact-name m-0">${c.name}</p>
                        <span class="text-secondary">${c.phone}</span>
                    </div>
                </div>
                <button class="card-icon-btn green-btn"><i class="fa-solid fa-phone"></i></button>
            </div>`;
    }

    if (c.Emergency) {
      emergencyCount++;
      emergencyBox += `
            <div class="emergencyContact col-12 d-flex justify-content-between align-items-center rounded-4 p-2">
                <div class="d-flex justify-content-center align-items-center gap-2">
                  ${avatarContent}
                    <div class="p-0 d-flex flex-column">
                        <p class="contact-name m-0">${c.name}</p>
                        <span class="text-secondary">${c.phone}</span>
                    </div>
                </div>
                <button class="card-icon-btn red-btn"><i class="fa-solid fa-phone"></i></button>
            </div>`;
    }
  }

    localStorage.getItem("contactsList", JSON.stringify(contactsList));


  document.getElementById("favList").innerHTML =
    favBox ||
    '<p class="text-secondary text-center small py-3 m-0">No favorites yet</p>';
  document.getElementById("emergencyList").innerHTML =
    emergencyBox ||
    '<p class="text-secondary text-center small py-3 m-0">No emergency contacts</p>';
  document.getElementById("favCount").innerHTML = favCount;
  document.getElementById("emergencyCount").innerHTML = emergencyCount;



}

function toggleFav(index) {
    contactsList[index].Fav = !contactsList[index].Fav;
    localStorage.setItem("contactsList", JSON.stringify(contactsList));
    showContacts();
    showSidebar();
    totalCount();
}

function toggleEmergency(index) {
    contactsList[index].Emergency = !contactsList[index].Emergency;
    localStorage.setItem("contactsList", JSON.stringify(contactsList));
    showContacts();
    showSidebar();
    totalCount();
}

function search(){

console.log(searchInput.value);
userInput = searchInput.value;
box = "";

for( var i = 0; i < contactsList.length ; i++ ){


  if ( contactsList[i].name.toLowerCase().includes(userInput.toLowerCase()) ){
    
    
    var avatarContent =contactsList[i].image
  ? `<img src="${contactsList[i].image}" class="contact-avatar-img">`
  : `<div class="contact-avatar-placeholder ${getAvatarColor(contactsList[i].name)}">
       ${getInitials(contactsList[i].name)}
     </div>`;


      box += `
        
                       <div class="col-12 col-md-6">
        <div class="contact-card">
            <div class="d-flex align-items-start gap-3 mb-3 ">
            <div calss=" initialisPlaceholder "  >
            ${avatarContent}
                <div><i id="fBadge" class=" fa-solid fa-star favBadge d-none" ></i></div>
                <div> <i id="eBadge" class=" fa-solid fa-heart-pulse emergencyBadge d-none" ></i></div>
            </div>
                
                <div class="flex-grow-1">
                    <p class="contact-name">${contactsList[i].name}</p>
                    <div class="contact-info-chip phone-chip">
                        <i class="fa-solid fa-phone"></i>
                    </div>
                    <span class="text-secondary">${contactsList[i].phone}</span>
                </div>
            </div>
            <div class="d-flex flex-column gap-1">
                <div class="d-flex gap-2">
                    <div class="contact-info-chip email-chip mb-2">
                        <i class="fa-solid fa-envelope"></i>
                    </div>
                    <span class="text-secondary">${contactsList[i].email}</span>
                </div>

                <div class="d-flex gap-2">
                    <div class="contact-info-chip address-chip mb-2">
                        <i class="fa-solid fa-location-dot address-chip"></i>
                    </div>
                    <span class="text-secondary">${contactsList[i].address}</span>

                </div>
            </div>
            <div class="mb-3">
                <span class="group-badge">${contactsList[i].group}</span>
            </div>
            <div class="card-divider"></div>
            <div class="card-actions-row">
                <div class="d-flex gap-2">
                    <button class="card-icon-btn green-btn"><i class="fa-solid fa-phone"></i></button>
                    <button class="card-icon-btn purple-btn "><i class="fa-solid fa-envelope"></i></button>
                </div>
                <div class="d-flex gap-3 align-items-center">
            
                   
                   <button onclick="toggleFav(${i})" class="${contactsList[i].Fav ? 'checkedFav' : 'card-ghost-btn1'}">
                    ${contactsList[i].Fav ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>'}
                   </button>


                   <button onclick="toggleEmergency(${i})" class="${contactsList[i].Emergency ? 'checkedEmergency' : 'card-ghost-btn2'}">
                   ${contactsList[i].Emergency ? '<i class="fa-solid fa-heart-pulse"></i>' : '<i class="fa-regular fa-heart"></i>'}
                   </button>
                   <button onclick="updateContact(${i})" class="card-ghost-btn3"><i class="fa-solid fa-pencil"></i></button>
                    <button onclick="deleteContact( ${i} )" class="card-ghost-btn4"><i class="fa-regular fa-trash-can"></i></button>
                </div>
            </div>
        </div>
    </div>

        
        `;
  }

}

document.getElementById("contactsGrid").innerHTML = box;
}

