
<div class="content">
    <div class="container">
        <div class="page-title">
            <h3>Edit User</h3>
        </div>
        <div class="row">
            <div class="col-lg-6">
                <div class="card">
                    <div class="card-header">Edit User</div>
                    <div class="card-body">
                    <?=session()->get('flash_response');?>
                        <form method="post" action="">
                            
                            <div class="form-group">
                                <label for="name">Email <span class="text-danger">*</span></label>
                                <input name="email" required value="<?=$user_data->email?>" type="email"
                                    placeholder="Enter Email" class="form-control" required>
                                <?=alert_error($error,'email');?>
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

