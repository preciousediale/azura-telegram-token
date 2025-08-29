<style>
.ctrl_btn {
    height: 200px;
    width: 100%;
    color: white;
    border-radius: 10px;
    padding-top: 20%;
    padding-left: 20%;
    padding-right: 20%;
}

.ctrl_btn:hover {
    box-shadow: 0 0 12px grey;
    transition: 200ms;
}

@media screen and (max-width:600px) {
    h5 {
        font-size: 100%;
    }

    .fa-2x {
        font-size: 130%
    }

    .ctrl_btn {

        padding-top: 20%;
        height: 135px;
    }

    .navbar {
        font-size: 12px;
    }
}
</style>
<div class="container mt-3 mt-lg-5">

    <div class="row ">

        <div class="col-6 col-md-4 col-lg-3">
            <div class=" mb-3 ">
                <a href="#">
                    <div class="ctrl_btn bg-success  text-center">
                        <i class="fa fa-2x fa-users"></i>

                        <hr class="border-1">
                        <h3><?php if($users!=null){
                            echo number_format(count($users));
                            }
                            else{
                                echo 0;
                            }
                            ?></h3>
                            <h5>Total Users</h5>
                    </div>
                </a>
            </div>
        </div>


        
        <div class="col-6 col-md-4 col-lg-3">
            <div class=" mb-3 ">
                <a href="#">
                    <div class="ctrl_btn bg-dark  text-center">
                        <i class="fa fa-2x fa-dollar"></i>

                        <hr class="border-1">
                        <h3><?=$earned->balance;?> AZR</h3>
                            <h5>Total Earned</h5>
                    </div>
                </a>
            </div>
        </div>


        <div class="col-6 col-md-4 col-lg-3">
            <div class=" mb-3 ">
                <a href="#">
                    <div class="ctrl_btn bg-info  text-center">
                        <i class="fa fa-2x fa-clock"></i>

                        <hr class="border-1">
                        <h3>
                            <?php if($activeTasks!=null){
                                echo number_format(count($activeTasks));
                                }
                                else{
                                    echo 0;
                                }
                                ?>
                            </h3>
                            <h5>Active Tasks</h5>

                    </div>
                </a>
            </div>
        </div>




        <div class="col-6 col-md-4 col-lg-3">
            <div class=" mb-3 ">
                <a href="#">
                    <div class="ctrl_btn  text-center" style="background:#8B1C62">
                        <i class="fa fa-2x fa-list"></i>

                        <hr class="border-1">
                        <h3><?php if($expiredTasks!=null){
                            echo number_format(count($expiredTasks));
                            }
                            else{
                                echo 0;
                            }
                            ?>
                            </h3>
                            
                            <h5>Expired Tasks</h5>

                    </div>
                </a>
            </div>
        </div>




    </div>
    </body>