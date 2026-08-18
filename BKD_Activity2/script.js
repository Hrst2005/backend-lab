// 1. Array to store all registration objects
const registrations = [];

// DOM Elements
const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("studentName");
const sapInput = document.getElementById("sapId");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");
const semesterInput = document.getElementById("semester");
const eventInput = document.getElementById("event");
const alertBox = document.getElementById("statusAlert");
const tableBody = document.getElementById("registrationsTableBody");
const countBadge = document.getElementById("regCount");

// 2. Validation Helper Functions
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validateMobile(mobile) {
  // 10 digits starting with 6, 7, 8, or 9
  const re = /^[6-9]\d{9}$/;
  return re.test(mobile);
}

function validateSAP(sap) {
  // 8 to 11 digits numeric ID
  const re = /^\d{8,11}$/;
  return re.test(sap);
}

function clearErrors() {
  document.querySelectorAll(".error-msg").forEach((span) => {
    span.textContent = "";
  });
}

function showStatusMessage(message, isSuccess = true) {
  alertBox.textContent = message;
  alertBox.className = `alert ${isSuccess ? "alert-success" : "alert-error"}`;
  alertBox.style.display = "block";

  setTimeout(() => {
    alertBox.style.display = "none";
  }, 5000);
}

// 3. Form Validation Function
function validateForm() {
  let isValid = true;
  clearErrors();

  // Validate Student Name
  if (nameInput.value.trim() === "") {
    document.getElementById("nameError").textContent = "Name is required.";
    isValid = false;
  } else if (nameInput.value.trim().length < 3) {
    document.getElementById("nameError").textContent = "Name must be at least 3 characters.";
    isValid = false;
  }

  // Validate SAP ID
  if (sapInput.value.trim() === "") {
    document.getElementById("sapError").textContent = "SAP ID is required.";
    isValid = false;
  } else if (!validateSAP(sapInput.value.trim())) {
    document.getElementById("sapError").textContent = "Enter a valid 8-11 digit SAP ID.";
    isValid = false;
  }

  // Validate Email
  if (emailInput.value.trim() === "") {
    document.getElementById("emailError").textContent = "Email is required.";
    isValid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    isValid = false;
  }

  // Validate Mobile Number
  if (mobileInput.value.trim() === "") {
    document.getElementById("mobileError").textContent = "Mobile number is required.";
    isValid = false;
  } else if (!validateMobile(mobileInput.value.trim())) {
    document.getElementById("mobileError").textContent = "Enter a valid 10-digit mobile number.";
    isValid = false;
  }

  // Validate Semester
  if (semesterInput.value === "") {
    document.getElementById("semesterError").textContent = "Please select your semester.";
    isValid = false;
  }

  // Validate Event
  if (eventInput.value === "") {
    document.getElementById("eventError").textContent = "Please select an event.";
    isValid = false;
  }

  // Validate Skills (Checkboxes)
  const selectedSkills = Array.from(document.querySelectorAll("input[name='skills']:checked"))
    .map((cb) => cb.value);

  if (selectedSkills.length === 0) {
    document.getElementById("skillsError").textContent = "Select at least one skill.";
    isValid = false;
  }

  return { isValid, selectedSkills };
}

// 4. Function to Render Registrations to the Table
function renderTable() {
  countBadge.textContent = registrations.length;

  if (registrations.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; color: var(--text-muted);">No registrations yet.</td>
      </tr>`;
    return;
  }

  tableBody.innerHTML = registrations
    .map((reg, index) => `
      <tr>
        <td><strong>${index + 1}</strong></td>
        <td>${reg.studentName}</td>
        <td>${reg.sapId}</td>
        <td>${reg.email}</td>
        <td>${reg.mobile}</td>
        <td>Sem ${reg.semester}</td>
        <td><strong>${reg.event}</strong></td>
        <td>${reg.skills.join(", ")}</td>
      </tr>
    `)
    .join("");
}

// 5. Submit Event Listener
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const { isValid, selectedSkills } = validateForm();

  if (!isValid) {
    showStatusMessage("Please resolve the errors highlighted below.", false);
    return;
  }

  // Create JavaScript Object
  const studentRegistration = {
    studentName: nameInput.value.trim(),
    sapId: sapInput.value.trim(),
    email: emailInput.value.trim(),
    mobile: mobileInput.value.trim(),
    semester: semesterInput.value,
    event: eventInput.value,
    skills: selectedSkills,
    registeredAt: new Date().toISOString()
  };

  // Push the object into the registrations array
  registrations.push(studentRegistration);

  // Debugging logs
  console.log("New Registration Object:", studentRegistration);
  console.log("All Registrations Array:", registrations);

  // Update UI and show confirmation
  renderTable();
  showStatusMessage(`Success! ${studentRegistration.studentName} has been registered for ${studentRegistration.event}.`, true);

  // Reset the form fields
  form.reset();
});