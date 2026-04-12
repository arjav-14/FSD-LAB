<?php
include 'db.php';

$roll = $_POST['rollno'];

$sql = "SELECT * FROM students WHERE rollno='$roll'";
$result = mysqli_query($conn, $sql);

if(mysqli_num_rows($result) > 0){

    echo "<h2>Student Found</h2>";

    echo "<table border='1'>
    <tr>
    <th>Roll No</th>
    <th>First Name</th>
    <th>Last Name</th>
    <th>Contact</th>
    </tr>";

    while($row = mysqli_fetch_assoc($result)){
        echo "<tr>";
        echo "<td>".$row['rollno']."</td>";
        echo "<td>".$row['firstname']."</td>";
        echo "<td>".$row['lastname']."</td>";
        echo "<td>".$row['contact']."</td>";
        echo "</tr>";
    }

    echo "</table>";

} else {
    echo "No student found with this Roll No!";
}
?>