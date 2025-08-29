
<div class="content">
    <div class="container">
        <div class="page-title">
            <h3>Edit Admin Login</h3>
        </div>
        <div class="row">
            <div class="col-lg-8 offset-lg-2">
                <div class="card">
                    <div class="card-header">Edit Admin Login</div>
                    <div class="card-body">
                    <?=session()->get('flash_response');?>
                        <form method="post" action="">
                            
                            <div class="form-group">
                                <label for="name">Username <span class="text-danger">*</span></label>
                                <input name="username" required value="<?=$admin_data->username?>" type="text"
                                    placeholder="Enter Username" class="form-control" required>
                                <?=alert_error($error,'username');?>
                            </div>
 
                            <div class="form-group">
                                <label for="name">Password <span class="text-danger">*</span></label>
                                <input name="password" required value="<?=$admin_data->password?>" type="password"
                                    placeholder="Password" class="form-control" required>
                                <?=alert_error($error,'password');?>
                            </div>

                       

                            <div class="form-group">
                                <input type="submit" name="submit" class="btn btn-success" value="Update Data" />
                            </div>


                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

