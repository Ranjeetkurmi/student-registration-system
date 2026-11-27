const API_URL = "/api/students";

// Save student
document.getElementById("studentForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const student = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            course: document.getElementById("course").value
        };

        try {

            const response = await fetch(API_URL, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(student)
            });

            if (!response.ok) {
                throw new Error("Unable to register student");
            }

            const savedStudent = await response.json();

            document.getElementById("message").innerText =
                "Student registered successfully!";

            document.getElementById("studentForm").reset();

            loadStudents();

        } catch (error) {

            document.getElementById("message").innerText =
                error.message;

        }
    });


// Get all students
async function loadStudents() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();

        const studentList =
            document.getElementById("studentList");

        studentList.innerHTML = "";

        students.forEach(student => {

            const div = document.createElement("div");

            div.className = "student";

            const details = document.createElement("p");

            details.textContent =
                `ID: ${student.id} | Name: ${student.name} | Email: ${student.email} | Course: ${student.course}`;

            const deleteButton = document.createElement("button");

            deleteButton.innerText = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteStudent(student.id);
            });

            div.appendChild(details);
            div.appendChild(deleteButton);

            studentList.appendChild(div);

        });

    } catch (error) {

        document.getElementById("studentList").innerText =
            error.message;

    }
}


// Delete student
async function deleteStudent(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete student");
        }

        document.getElementById("message").innerText =
            "Student deleted successfully!";

        loadStudents();

    } catch (error) {

        document.getElementById("message").innerText =
            error.message;

    }
}


// Load students when page opens
loadStudents();