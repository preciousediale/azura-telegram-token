<!doctype html>
<html lang="en" class="h-100">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <title>Admin Control Panel</title>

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

    <!--
    <link href="https://cdn.datatables.net/1.10.25/css/jquery.dataTables.min.css" rel="stylesheet">
    <link href="https://cdn.datatables.net/buttons/1.7.1/css/buttons.dataTables.min.css" rel="stylesheet">
    -->


    <style>
    @media screen and (max-width:600px) {
        * {
            font-size: 12px;
        }

    }
    </style>
</head>

<body class="">
    <div class="wrapper">

    <nav id="sidebar" class="active bg-dark">
            <div class="sidebar-header">
              <h5>Menu </h5></hr>
            </div>
            <ul class="list-unstyled components text-secondary">
                <li>
                    <a class="text-light" href="/admin/admin/"><i class="fas fa-home"></i> Dashboard</a>
                </li>
                
                <li>
                    <a class="text-light" href="/admin/admin/users"><i class="fas fa-users"></i> All Users</a>
                </li>
                <li>
                    <a class="text-light" href="/admin/admin/tasks"><i class="fas fa-list"></i> Tasks</a>
                </li>
                
                <li>
                    <a class="text-light" href="/admin/admin/addtask"><i class="fas fa-plus-circle"></i> Add Task</a>
                </li>
                <li>
                    <a class="text-light" href="/admin/admin/notifier"><i class="fas fa-bell"></i> Notifiers</a>
                </li>
                
                <li>
                    <a class="text-light" href="/admin/admin/addnotifier"><i class="fas fa-plus-circle"></i> Add Notifier</a>
                </li>

                <li>
                    <a class="text-light" href="/admin/admin/mailer"><i class="fas fa-funnel-dollar"></i> Mailer Control</a>
                </li>
                
                <li>
                    <a class="text-light" href="/admin/admin/editsite"><i class="fas fa-pen"></i> Edit Login</a>
                </li>
                <li>
                    <a class="text-light" href="/admin/admin/logout"><i class="fas fa-times"></i> Logout</a>
                </li>
             
            </ul>
        </nav>


        <div id="body" class="active">

            <nav class="navbar navbar-expand-lg navbar-white bg-dark text-white">
                <button type="button" id="sidebarCollapse" class="btn btn-light"><i
                        class="fas fa-bars"></i><span></span></button>
                <span class="text-light ml-3">Admin Section</span>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="nav navbar-nav ml-auto">

                        <li class="nav-item dropdown">
                            <div class="nav-dropdown">
                                <a href="/admin/admin/logout" class="nav-item nav-link text-light"><i
                                        class="fa fa-sign-out-alt"></i> <span>Log Out</span></a>

                            </div>
                        </li>
                    </ul>
                </div>
            </nav>
            <br>