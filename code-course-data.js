
const courses = [
    {
        id: 1,
        name: "JavaScript",
        price: 1500,
        capacity: 20,
        enrolled: 15
    },
    {
        id: 2,
        name: "Angular",
        price: 2500,
        capacity: 25,
        enrolled: 18
    },
    {
        id: 3,
        name: "Node.js",
        price: 2000,
        capacity: 15,
        enrolled: 15
    }
];

function remainingSeats(course){
    return course.capacity - course.enrolled;
}

const availableCourses = courses.filter(course => {
    return course.enrolled < course.capacity;
});

console.log("Available Courses:");
console.log(availableCourses);

const courseNames = courses.map(course => {
    return course.name;
});

console.log("Course Names:");
console.log(courseNames);

const totalStudents = courses.reduce((total, course)=>{
    return total + course.enrolled;
},0);
console.log("Total Students:");
console.log(totalStudents);
const courseSelect = document.getElementById("course");

courses.forEach(function(course){
    const option = document.createElement("option");
    option.value = course.name;
    option.textContent = course.name;
    courseSelect.appendChild(option);
});

const courseList = document.getElementById("courseList");
courses.forEach(function(course){
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
        <h3>${course.name}</h3>
        <p>Price: ${course.price}</p>
        <p>Available Seats: ${remainingSeats(course)}</p>
    `;
    courseList.appendChild(card);
});