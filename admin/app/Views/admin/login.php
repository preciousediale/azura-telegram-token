<!doctype html>

<html lang="en">

<head>
    <title>User Login</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <link href="/a_assets/vendor/fontawesome/css/fontawesome.min.css" rel="stylesheet">
    <link href="/a_assets/vendor/fontawesome/css/solid.min.css" rel="stylesheet">
    <link href="/a_assets/vendor/fontawesome/css/brands.min.css" rel="stylesheet">
    <link href="/a_assets/vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet">
    <link href="/a_assets/css/master.css" rel="stylesheet">
    <link href="/a_assets/vendor/chartsjs/Chart.min.css" rel="stylesheet">
    <link href="/a_assets/vendor/flagiconcss/css/flag-icon.min.css" rel="stylesheet">


    <style>
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;700;900&display=swap');



    html,
    body {
        height: 100%;
        background-color: lightgrey;
        overflow: hidden;
    }


    .form-holder {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        min-height: 100vh;

    }

    .form-holder .form-content {
        position: relative;

        text-align: center;
        display: -webkit-box;
        display: -moz-box;
        display: -ms-flexbox;
        display: -webkit-flex;
        display: flex;
        -webkit-justify-content: center;
        justify-content: center;
        -webkit-align-items: center;
        align-items: center;
    }

    .form-content .form-items {
        border: 3px solid black;
        padding: 40px;
        display: inline-block;
        width: 100%;
        -webkit-border-radius: 10px;
        -moz-border-radius: 10px;
        border-radius: 10px;
        text-align: left;
        -webkit-transition: all 0.4s ease;
        transition: all 0.4s ease;

    }

    .form-content h3 {
        color: #000000;
        text-align: left;
        font-size: 28px;
        font-weight: 600;
        margin-bottom: 5px;
    }

    .form-content h3.form-title {
        margin-bottom: 30px;
    }

    .form-content input[type=text],
    .form-content input[type=password],
    .form-content input[type=email],
    .form-content select {
        width: 100%;
        padding: 9px 20px;
        text-align: left;
        border: 1px solid green;
        outline: 0;
        border-radius: 6px;
        background-color: #fff;
        font-size: 15px;
        font-weight: 300;
        color: black;
        -webkit-transition: all 0.3s ease;
        transition: all 0.3s ease;
        margin-top: 16px;
    }
    </style>
</head>


<body class="bg-secondary">

    <div class="row form-content d-flex align-items-stretch">
        <div class="col-sm-2 col-md-3 col-lg-4"></div>
        <div class="col-md-6 col-sm-8 col-lg-4">
            <div style="height:20%"></div>
            <h5 class="text-center text-white">WELCOME TO</h5>
            <h4 class="text-center text-white mb-3"><?=$sData->siteName;?> ADMIN</h4>
            <div class="border shadow py-5 mt-lg-5 px-3 rounded border-3" style="background-color:white;">
                <h3 class="text-center">User Login</h3>
                <p class="text-center">Submit Login Details below to access record</p>
                <form  method="post" action="">
                    <div class="text-center">
                        <?= session()->get('flash_response'); ?>
                    </div>

                    <div class="col-md-12">
                        <input class="form-control" required type="text" name="username" placeholder="Username/Email"
                            required>
                    </div>

                    <div class="col-12">
                        <input class="form-control" id="pword" style="width:100%;margin-right:0;" required
                            type="password" name="password" placeholder="Password" required>
                        <small class="text-primary" onclick="showPassword()">Show Password <i
                                class='fa fa-eye'></i></small>
                    </div>

                    <div class="form-button text-center mt-3">
                        <input name="submit" type="submit" class="btn btn-success px-5" value="Login" />
                    </div>
                </form>
            </div>
        </div>
    </div>

    </div>
    </div>
    </div>
    <script>
    function showPassword() {
        document.getElementById('pword').type = 'text'
    }
    </script>
</body>