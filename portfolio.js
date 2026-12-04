const modal = document.getElementById("contactModal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeModalBtn");
const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");

const formSuccess = document.getElementById("formSuccess");

const validateName = () => {
  const value = nameInput.value.trim();
  if (value === "") {
    nameInput.classList.add("invalid");
    nameError.textContent = "Name is required.";
    return false;
  }
  if (!/^[A-Za-z\s]{2,}$/.test(value)) {
    nameInput.classList.add("invalid");
    nameError.textContent = "Enter at least 2 letters (letters and spaces only).";
    return false;
  }
  nameInput.classList.remove("invalid");
  nameError.textContent = "";
  return true;
};

const validateEmail = () => {
  const value = emailInput.value.trim();
  if (value === "") {
    emailInput.classList.add("invalid");
    emailError.textContent = "Email is required.";
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    emailInput.classList.add("invalid");
    emailError.textContent = "Enter a valid email address.";
    return false;
  }
  emailInput.classList.remove("invalid");
  emailError.textContent = "";
  return true;
};

const validatePhone = () => {
  const value = phoneInput.value.trim();
  if (value === "") {
    phoneInput.classList.add("invalid");
    phoneError.textContent = "Phone number is required.";
    return false;
  }
  if (!/^[0-9]{10}$/.test(value)) {
    phoneInput.classList.add("invalid");
    phoneError.textContent = "Enter a valid 10-digit phone number.";
    return false;
  }
  phoneInput.classList.remove("invalid");
  phoneError.textContent = "";
  return true;
};

const resetFormState = () => {
  nameInput.classList.remove("invalid");
  nameError.textContent = "";

  emailInput.classList.remove("invalid");
  emailError.textContent = "";

  phoneInput.classList.remove("invalid");
  phoneError.textContent = "";

  formSuccess.textContent = "";
};

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  resetFormState();
});

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();

  if (!isNameValid || !isEmailValid || !isPhoneValid) {
    formSuccess.textContent = "";
    return;
  }

  const submittedName = nameInput.value.trim();
  contactForm.reset();

  formSuccess.textContent = `Thank you, ${submittedName}! Your message has been sent.`;
});

const usersStatus = document.getElementById("usersStatus");
const usersList = document.getElementById("usersList");

const profileName = document.getElementById("profileName");
const profileAddress = document.getElementById("profileAddress");
const profilePhone = document.getElementById("profilePhone");
const profileEmail = document.getElementById("profileEmail");
const profileCompany = document.getElementById("profileCompany");

const defaultProfile = {
  name: "Chinthan M",
  address: { street: "Bengaluru", suite: "India", city: "560016", zipcode: "" },
  phone: "+91 9876543210",
  email: "chinthan.m@alshaya.com",
  company: { name: "Google" }
};

const applyUser = ({ name, address, phone, email, company }) => {
  profileName.textContent = name;
  profileAddress.textContent = [address.street, address.suite, address.city, address.zipcode]
    .filter(Boolean)
    .join(", ");
  profilePhone.textContent = phone;
  profileEmail.textContent = email;
  profileCompany.textContent = company.name;
};

const addCard = (user) => {
  const { name, email, company } = user;
  const card = document.createElement("div");
  card.className = "user-card";
  card.innerHTML = `<p class="user-name">${name}</p><p class="user-email">${email}</p><p class="user-company">${company.name}</p>`;
  card.addEventListener("click", () => {
    applyUser(user);
  });
  usersList.appendChild(card);
};

const loadUsers = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    usersStatus.textContent = "Click any user to apply their details to the portfolio:";

    addCard(defaultProfile);
    users.forEach((user) => addCard(user));
  } catch {
    usersStatus.textContent = "Failed to load users.";
  }
};

loadUsers();