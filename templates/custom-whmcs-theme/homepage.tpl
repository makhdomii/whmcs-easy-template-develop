{include file="$template/includes/header.tpl"}

<!-- Client Portal Welcome -->
<section class="client-portal-welcome">
    <div class="container">
        <div class="welcome-content">
            {if $loggedin}
                <h1>Welcome back, {$clientname}!</h1>
                <p>Manage your services, invoices, and support tickets from your client portal.</p>
                <div class="quick-stats">
                    <div class="stat-item">
                        <span class="stat-number">{$clientsstats.productsnumactive}</span>
                        <span class="stat-label">Active Services</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">{$clientsstats.numdueinvoices}</span>
                        <span class="stat-label">Due Invoices</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">{$clientsstats.numactivetickets}</span>
                        <span class="stat-label">Open Tickets</span>
                    </div>
                </div>
            {else}
                <h1>Client Portal</h1>
                <p>Access your hosting services, manage invoices, and get support.</p>
                <div class="portal-actions">
                    <a href="{$WEB_ROOT}/clientarea.php" class="btn btn-primary btn-lg">Login to Portal</a>
                    <a href="{$WEB_ROOT}/register.php" class="btn btn-outline-primary btn-lg">Create Account</a>
                </div>
            {/if}
        </div>
    </div>
</section>

<!-- Portal Features -->
<section class="portal-features">
    <div class="container">
        <div class="grid grid-cols-3 gap-lg">
            <div>
                <div class="card portal-feature-card">
                    <div class="card-body">
                        <div class="feature-icon">🖥️</div>
                        <h3>Service Management</h3>
                        <p>View and manage your hosting services, domains, and server status.</p>
                        {if $loggedin}
                            <a href="{$WEB_ROOT}/clientarea.php?action=services" class="btn btn-outline-primary">Manage Services</a>
                        {else}
                            <a href="{$WEB_ROOT}/clientarea.php?action=services" class="btn btn-outline-primary">View Services</a>
                        {/if}
                    </div>
                </div>
            </div>
            
            <div class="col-md-4">
                <div class="card portal-feature-card">
                    <div class="card-body">
                        <div class="feature-icon">💰</div>
                        <h3>Billing & Payments</h3>
                        <p>View invoices, make payments, and manage your billing information.</p>
                        {if $loggedin}
                            <a href="{$WEB_ROOT}/clientarea.php?action=invoices" class="btn btn-outline-primary">View Invoices</a>
                        {else}
                            <a href="{$WEB_ROOT}/clientarea.php?action=invoices" class="btn btn-outline-primary">Billing Info</a>
                        {/if}
                    </div>
                </div>
            </div>
            
            <div class="col-md-4">
                <div class="card portal-feature-card">
                    <div class="card-body">
                        <div class="feature-icon">🎫</div>
                        <h3>Support Tickets</h3>
                        <p>Submit support tickets, track responses, and access knowledge base.</p>
                        {if $loggedin}
                            <a href="{$WEB_ROOT}/clientarea.php?action=supporttickets" class="btn btn-outline-primary">Support Center</a>
                        {else}
                            <a href="{$WEB_ROOT}/submitticket.php" class="btn btn-outline-primary">Get Support</a>
                        {/if}
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

{if $loggedin}
<!-- Dashboard Quick Stats -->
<section class="dashboard-stats">
    <div class="container">
        <div class="row">
            <div class="col-md-3">
                <div class="stat-card">
                    <div class="stat-icon">🖥️</div>
                    <div class="stat-content">
                        <h3>{$clientsstats.productsnumactive}</h3>
                        <p>Active Services</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stat-card">
                    <div class="stat-icon">💰</div>
                    <div class="stat-content">
                        <h3>{$clientsstats.numdueinvoices}</h3>
                        <p>Outstanding Invoices</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stat-card">
                    <div class="stat-icon">🎫</div>
                    <div class="stat-content">
                        <h3>{$clientsstats.numactivetickets}</h3>
                        <p>Open Tickets</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stat-card">
                    <div class="stat-icon">📧</div>
                    <div class="stat-content">
                        <h3>{$clientsstats.numunreadtickets}</h3>
                        <p>Unread Messages</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Recent Activity -->
<section class="recent-activity">
    <div class="container">
        <div class="row">
            <div class="col-md-8">
                <div class="card">
                    <div class="card-header">
                        <h3>Recent Activity</h3>
                    </div>
                    <div class="card-body">
                        <div class="activity-list">
                            {if $recentactivity}
                                {foreach from=$recentactivity item=activity}
                                    <div class="activity-item">
                                        <div class="activity-icon">
                                            {if $activity.type == 'Invoice'}
                                                💰
                                            {elseif $activity.type == 'Service'}
                                                🖥️
                                            {elseif $activity.type == 'Support'}
                                                🎫
                                            {else}
                                                📧
                                            {/if}
                                        </div>
                                        <div class="activity-content">
                                            <h5>{$activity.description}</h5>
                                            <span class="activity-time">{$activity.date}</span>
                                        </div>
                                    </div>
                                {/foreach}
                            {else}
                                <p class="text-center">No recent activity to display.</p>
                            {/if}
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="col-md-4">
                <div class="card">
                    <div class="card-header">
                        <h3>Quick Actions</h3>
                    </div>
                    <div class="card-body">
                        <div class="quick-actions">
                            <a href="{$WEB_ROOT}/clientarea.php?action=services" class="quick-action">
                                <span class="action-icon">🖥️</span>
                                <span class="action-text">View Services</span>
                            </a>
                            <a href="{$WEB_ROOT}/clientarea.php?action=invoices" class="quick-action">
                                <span class="action-icon">💰</span>
                                <span class="action-text">Pay Invoice</span>
                            </a>
                            <a href="{$WEB_ROOT}/submitticket.php" class="quick-action">
                                <span class="action-icon">🎫</span>
                                <span class="action-text">Submit Ticket</span>
                            </a>
                            <a href="{$WEB_ROOT}/clientarea.php?action=details" class="quick-action">
                                <span class="action-icon">👤</span>
                                <span class="action-text">Update Profile</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
{/if}

<!-- Portal Information -->
<section class="portal-info">
    <div class="container">
        <div class="row">
            <div class="col-md-6">
                <div class="info-item">
                    <h4>Need Help?</h4>
                    <p>Our support team is available 24/7 to assist you with any issues or questions.</p>
                    <a href="{$WEB_ROOT}/submitticket.php" class="btn btn-outline-primary">Submit Ticket</a>
                </div>
            </div>
            <div class="col-md-6">
                <div class="info-item">
                    <h4>Knowledge Base</h4>
                    <p>Find answers to common questions and learn how to use your services.</p>
                    <a href="{$WEB_ROOT}/knowledgebase.php" class="btn btn-outline-primary">Browse Articles</a>
                </div>
            </div>
        </div>
    </div>
</section>

{include file="$template/includes/footer.tpl"}
