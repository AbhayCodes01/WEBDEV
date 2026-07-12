use("CrudDB")

db.createCollection("Courses")
db.courses.insertOne({
    Name:"Abhay's webdev",
    price:12,
    projects:45
})