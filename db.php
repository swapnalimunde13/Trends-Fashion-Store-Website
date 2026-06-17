<?php
    $servarname = "localhost";
    $username = "root";
    $password = "";
    $dbname ="order1";

    $conn = mysqli_connect($servarname ,$username ,$password ,$dbname );

    if($conn->connect_error)
    {
        die("Connection Failed" .$conn->connect_error);
    }
    else{
        echo "connection done";
    }

    if(isset($_POST['Submit'])){
        $id = $_POST['id'];
        $Name = $_POST['Name'];
        $Email = $_POST['Email'];
        $Phone_No = $_POST['Phone_No'];
        $Address = $_POST['Address'];
        $Quantity = $_POST['Quantity'];

        $sql = "INSERT INTO contact(id,Name,Email,Phone_No,Address,Quantity) VALUES ('$id','$Name','$Email','$Phone_No','$Address','$Quantity')";
        $run=mysqli_query($conn,$sql);
    
}

?>

