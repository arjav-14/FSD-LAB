<?php
include 'db.php';

$roll = $_POST['rollno'];
$contact = $_POST['contact'];

$sql = "UPDATE students SET contact='$contact' WHERE rollno='$roll'";

if(mysqli_query($conn, $sql)){
    echo "Student record updated successfully!";
} else {
    echo "Update failed!";
}
?>