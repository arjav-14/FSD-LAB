<?php
include 'db.php';

$fname = $_POST['firstname'];
$lname = $_POST['lastname'];
$roll = $_POST['rollno'];
$pass = $_POST['password'];
$cpass = $_POST['confirm_password'];
$contact = $_POST['contact'];

if ($pass != $cpass) {
    echo "Passwords do not match!";
    exit();
}

$sql = "INSERT INTO students VALUES('$roll','$fname','$lname','$pass','$contact')";

if (mysqli_query($conn, $sql)) {
    echo "Student inserted successfully!";
} else {
    echo "Error inserting record!";
}
?>