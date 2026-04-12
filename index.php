<!DOCTYPE html>
<html>
<head>
<title>Student CRUD System</title>

<script>
function validateInsertForm() {

    let pass = document.forms["insertForm"]["password"].value;
    let cpass = document.forms["insertForm"]["confirm_password"].value;
    let contact = document.forms["insertForm"]["contact"].value;

    if(pass !== cpass){
        alert("Passwords do not match!");
        return false;
    }

    if(contact.length != 10){
        alert("Contact number must be 10 digits!");
        return false;
    }

    return true;
}
</script>

</head>

<body>

<h1>Student Registration System</h1>

<hr>

<!-- INSERT STUDENT -->

<h2>Insert Student</h2>

<form name="insertForm" action="insert.php" method="post" onsubmit="return validateInsertForm()">

First Name:
<input type="text" name="firstname" required>
<br><br>

Last Name:
<input type="text" name="lastname" required>
<br><br>

Roll No:
<input type="text" name="rollno" required>
<br><br>

Password:
<input type="password" name="password" required>
<br><br>

Confirm Password:
<input type="password" name="confirm_password" required>
<br><br>

Contact:
<input type="text" name="contact" required>
<br><br>

<input type="submit" value="Insert Student">

</form>


<hr>

<!-- DELETE STUDENT -->

<h2>Delete Student</h2>

<form action="delete.php" method="post">

Enter Roll No:
<input type="text" name="rollno" required>

<input type="submit" value="Delete Student">

</form>


<hr>

<!-- UPDATE STUDENT -->

<h2>Update Contact Number</h2>

<form action="update.php" method="post">

Enter Roll No:
<input type="text" name="rollno" required>
<br><br>

Enter New Contact:
<input type="text" name="contact" required>
<br><br>

<input type="submit" value="Update Contact">

</form>


<hr>

<!-- SEARCH STUDENT -->

<h2>Search Student by Roll No</h2>

<form action="search.php" method="post">

Enter Roll No:
<input type="text" name="rollno" required>

<input type="submit" value="Search Student">

</form>


<hr>

<!-- VIEW RECORDS -->

<h2>View Student Records</h2>

<a href="view.php">
<button>Display Students Table</button>
</a>


</body>
</html>