<?php
include 'db.php';

$sql = "SELECT * FROM students";
$result = mysqli_query($conn, $sql);

echo "<h2>Student Records</h2>";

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
?>