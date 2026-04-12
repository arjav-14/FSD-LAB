<?php
include 'db.php';

$roll = $_POST['rollno'];

$sql = "DELETE FROM students WHERE rollno='$roll'";

if(mysqli_query($conn, $sql)){
    echo "Student record deleted successfully!";
} else {
    echo "Delete failed!";
}
?>