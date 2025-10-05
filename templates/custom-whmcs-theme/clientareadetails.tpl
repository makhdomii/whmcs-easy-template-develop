{include file="$template/includes/header.tpl"}

<div class="container">
    <div class="page-header">
        <h1>My Details</h1>
        <p>Manage your account information and preferences</p>
    </div>

    <div class="row">
        <div class="col-md-8">
            <div class="card">
                <div class="card-header">
                    <h3>Account Information</h3>
                </div>
                <div class="card-body">
                    <form method="post" action="{$smarty.server.PHP_SELF}" class="form-horizontal">
                        <input type="hidden" name="action" value="details">
                        
                        <div class="form-group">
                            <label for="firstname" class="form-label">First Name</label>
                            <input type="text" name="firstname" id="firstname" value="{$client.firstname}" class="form-control" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="lastname" class="form-label">Last Name</label>
                            <input type="text" name="lastname" id="lastname" value="{$client.lastname}" class="form-control" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="email" class="form-label">Email Address</label>
                            <input type="email" name="email" id="email" value="{$client.email}" class="form-control" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="phonenumber" class="form-label">Phone Number</label>
                            <input type="tel" name="phonenumber" id="phonenumber" value="{$client.phonenumber}" class="form-control">
                        </div>
                        
                        <div class="form-group">
                            <label for="companyname" class="form-label">Company Name</label>
                            <input type="text" name="companyname" id="companyname" value="{$client.companyname}" class="form-control">
                        </div>
                        
                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary">Update Details</button>
                        </div>
                    </form>
                </div>
            </div>
            
            <!-- Change Password -->
            <div class="card mt-4">
                <div class="card-header">
                    <h3>Change Password</h3>
                </div>
                <div class="card-body">
                    <form method="post" action="{$smarty.server.PHP_SELF}" class="form-horizontal">
                        <input type="hidden" name="action" value="changepw">
                        
                        <div class="form-group">
                            <label for="currentpw" class="form-label">Current Password</label>
                            <input type="password" name="currentpw" id="currentpw" class="form-control" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="newpw" class="form-label">New Password</label>
                            <input type="password" name="newpw" id="newpw" class="form-control" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="confirmpw" class="form-label">Confirm New Password</label>
                            <input type="password" name="confirmpw" id="confirmpw" class="form-control" required>
                        </div>
                        
                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary">Change Password</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        
        <div class="col-md-4">
            <!-- Account Summary -->
            <div class="card">
                <div class="card-header">
                    <h3>Account Summary</h3>
                </div>
                <div class="card-body">
                    <div class="account-summary">
                        <div class="summary-item">
                            <span class="summary-label">Client ID:</span>
                            <span class="summary-value">#{$client.id}</span>
                        </div>
                        <div class="summary-item">
                            <span class="summary-label">Member Since:</span>
                            <span class="summary-value">{$client.datecreated|date_format:"%B %Y"}</span>
                        </div>
                        <div class="summary-item">
                            <span class="summary-label">Last Login:</span>
                            <span class="summary-value">{$client.lastlogin|date_format:"%B %d, %Y"}</span>
                        </div>
                        <div class="summary-item">
                            <span class="summary-label">Status:</span>
                            <span class="summary-value status-{$client.status|lower}">{$client.status}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Security Settings -->
            <div class="card mt-4">
                <div class="card-header">
                    <h3>Security Settings</h3>
                </div>
                <div class="card-body">
                    <div class="security-settings">
                        <div class="setting-item">
                            <label class="checkbox-label">
                                <input type="checkbox" {if $client.emailnotifications}checked{/if}>
                                <span class="checkmark"></span>
                                Email Notifications
                            </label>
                        </div>
                        <div class="setting-item">
                            <label class="checkbox-label">
                                <input type="checkbox" {if $client.marketingemails}checked{/if}>
                                <span class="checkmark"></span>
                                Marketing Emails
                            </label>
                        </div>
                        <div class="setting-item">
                            <label class="checkbox-label">
                                <input type="checkbox">
                                <span class="checkmark"></span>
                                Two-Factor Authentication
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

{include file="$template/includes/footer.tpl"}
