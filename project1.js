const form = document.getElementById("registerForm");
const message = document.getElementById("message");
const courseSelect = document.getElementById("course");
form.addEventListener("submit", function(event){
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const courseName = courseSelect.value;

    if(name === "" || email === ""){
        message.style.color = "red";
        message.textContent = "Please fill all fields";
        return;
    }
    const selectedCourse = courses.find(function(course){
        return course.name === courseName;
    });
    
    if(selectedCourse.enrolled >= selectedCourse.capacity){
        message.style.color = "red";
        message.textContent = "This course is full";
        return;
    }

    const enrollment = {
        studentName: name,
        studentEmail: email,
        course: courseName,
        status: "Pending"
    };
    console.log(enrollment);
    message.style.color = "green";
    message.textContent = "Registration Successful!";
    form.reset();


});