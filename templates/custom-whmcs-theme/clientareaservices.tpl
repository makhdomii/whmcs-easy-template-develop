{include file="$template/includes/header.tpl"}

<div class="container">
    <div class="page-header">
        <h1>My Services</h1>
        <p>Manage your hosting services and domains</p>
    </div>

    {if $services}
        <div class="services-section">
            <div class="row">
                {foreach from=$services item=service}
                    <div class="col-md-6 col-lg-4">
                        <div class="card service-card">
                            <div class="card-header">
                                <div class="service-header">
                                    <h3>{$service.productname}</h3>
                                    <span class="service-status status-{$service.status|lower}">{$service.status}</span>
                                </div>
                            </div>
                            <div class="card-body">
                                <div class="service-details">
                                    <div class="detail-row">
                                        <span class="detail-label">Domain:</span>
                                        <span class="detail-value">
                                            {if $service.domain}
                                                {$service.domain}
                                            {else}
                                                N/A
                                            {/if}
                                        </span>
                                    </div>
                                    <div class="detail-row">
                                        <span class="detail-label">Status:</span>
                                        <span class="detail-value">{$service.status}</span>
                                    </div>
                                    <div class="detail-row">
                                        <span class="detail-label">Next Due Date:</span>
                                        <span class="detail-value">{$service.nextduedate}</span>
                                    </div>
                                    <div class="detail-row">
                                        <span class="detail-label">Amount:</span>
                                        <span class="detail-value">{$service.amount}</span>
                                    </div>
                                    {if $service.billingcycle}
                                        <div class="detail-row">
                                            <span class="detail-label">Billing Cycle:</span>
                                            <span class="detail-value">{$service.billingcycle}</span>
                                        </div>
                                    {/if}
                                </div>
                                <div class="service-actions">
                                    <a href="clientarea.php?action=productdetails&id={$service.id}" class="btn btn-primary">Manage</a>
                                    {if $service.status == 'Active'}
                                        <a href="clientarea.php?action=productdetails&id={$service.id}" class="btn btn-outline-primary">Renew</a>
                                    {/if}
                                    {if $service.upgradeavailable}
                                        <a href="upgrade.php?type=package&id={$service.id}" class="btn btn-outline-secondary">Upgrade</a>
                                    {/if}
                                </div>
                            </div>
                        </div>
                    </div>
                {/foreach}
            </div>
        </div>
    {else}
        <div class="empty-state">
            <div class="card">
                <div class="card-body text-center">
                    <div class="empty-icon">🖥️</div>
                    <h3>No Services Found</h3>
                    <p>You don't have any services yet.</p>
                    <a href="{$WEB_ROOT}/cart.php" class="btn btn-primary">Order Services</a>
                </div>
            </div>
        </div>
    {/if}

    <!-- Services Summary -->
    {if $clientsstats}
        <div class="services-summary mt-4">
            <div class="row">
                <div class="col-md-3">
                    <div class="summary-card">
                        <div class="summary-icon">🖥️</div>
                        <div class="summary-content">
                            <h3>{$clientsstats.productsnumactive}</h3>
                            <p>Active Services</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="summary-card">
                        <div class="summary-icon">⏳</div>
                        <div class="summary-content">
                            <h3>{$clientsstats.productsnumpending}</h3>
                            <p>Pending Services</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="summary-card">
                        <div class="summary-icon">🌐</div>
                        <div class="summary-content">
                            <h3>{$clientsstats.domainsnumactive}</h3>
                            <p>Active Domains</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="summary-card">
                        <div class="summary-icon">📅</div>
                        <div class="summary-content">
                            <h3>{$clientsstats.productsnumdue}</h3>
                            <p>Due for Renewal</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    {/if}

    <!-- Quick Actions -->
    <div class="quick-actions-section mt-4">
        <div class="card">
            <div class="card-header">
                <h3>Quick Actions</h3>
            </div>
            <div class="card-body">
                <div class="row">
                    <div class="col-md-4">
                        <div class="action-item">
                            <div class="action-icon">🛒</div>
                            <h4>Order Services</h4>
                            <p>Browse and order new hosting services and domains.</p>
                            <a href="{$WEB_ROOT}/cart.php" class="btn btn-primary">Order Now</a>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="action-item">
                            <div class="action-icon">🔄</div>
                            <h4>Upgrade Services</h4>
                            <p>Upgrade your existing services to higher plans.</p>
                            <a href="{$WEB_ROOT}/upgrade.php" class="btn btn-outline-primary">Upgrade</a>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="action-item">
                            <div class="action-icon">🎫</div>
                            <h4>Get Support</h4>
                            <p>Need help with your services? Contact our support team.</p>
                            <a href="{$WEB_ROOT}/submitticket.php" class="btn btn-outline-primary">Get Support</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Service Categories -->
    <div class="service-categories mt-4">
        <div class="row">
            <div class="col-md-6">
                <div class="card category-card">
                    <div class="card-body">
                        <div class="category-header">
                            <div class="category-icon">🖥️</div>
                            <div class="category-info">
                                <h4>Hosting Services</h4>
                                <p>Shared, VPS, and Dedicated hosting</p>
                            </div>
                        </div>
                        <div class="category-stats">
                            <span class="stat-item">Active: {$clientsstats.productsnumactive}</span>
                            <span class="stat-item">Pending: {$clientsstats.productsnumpending}</span>
                        </div>
                        <a href="{$WEB_ROOT}/cart.php?gid=1" class="btn btn-outline-primary">View Plans</a>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card category-card">
                    <div class="card-body">
                        <div class="category-header">
                            <div class="category-icon">🌐</div>
                            <div class="category-info">
                                <h4>Domain Services</h4>
                                <p>Domain registration and management</p>
                            </div>
                        </div>
                        <div class="category-stats">
                            <span class="stat-item">Active: {$clientsstats.domainsnumactive}</span>
                            <span class="stat-item">Pending: {$clientsstats.domainsnumpending}</span>
                        </div>
                        <a href="{$WEB_ROOT}/cart.php?gid=2" class="btn btn-outline-primary">Register Domain</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

{include file="$template/includes/footer.tpl"}
