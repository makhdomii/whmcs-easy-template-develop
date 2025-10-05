{include file="$template/includes/header.tpl"}

<div class="container">
    <div class="page-header">
        <h1>My Invoices</h1>
        <p>View and manage your invoices and payments</p>
    </div>

    {if $invoices}
        <div class="invoices-section">
            <div class="row">
                {foreach from=$invoices item=invoice}
                    <div class="col-md-6 col-lg-4">
                        <div class="card invoice-card">
                            <div class="card-header">
                                <div class="invoice-header">
                                    <h3>Invoice #{$invoice.invoicenum}</h3>
                                    <span class="invoice-status status-{$invoice.status|lower}">{$invoice.status}</span>
                                </div>
                            </div>
                            <div class="card-body">
                                <div class="invoice-details">
                                    <div class="detail-row">
                                        <span class="detail-label">Date:</span>
                                        <span class="detail-value">{$invoice.date}</span>
                                    </div>
                                    <div class="detail-row">
                                        <span class="detail-label">Due Date:</span>
                                        <span class="detail-value">{$invoice.duedate}</span>
                                    </div>
                                    <div class="detail-row">
                                        <span class="detail-label">Amount:</span>
                                        <span class="detail-value">{$invoice.total}</span>
                                    </div>
                                    {if $invoice.paymentmethod}
                                        <div class="detail-row">
                                            <span class="detail-label">Payment Method:</span>
                                            <span class="detail-value">{$invoice.paymentmethod}</span>
                                        </div>
                                    {/if}
                                </div>
                                <div class="invoice-actions">
                                    <a href="viewinvoice.php?id={$invoice.id}" class="btn btn-primary">View Invoice</a>
                                    {if $invoice.status == 'Unpaid'}
                                        <a href="clientarea.php?action=invoices&pay={$invoice.id}" class="btn btn-success">Pay Now</a>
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
                    <div class="empty-icon">💰</div>
                    <h3>No Invoices Found</h3>
                    <p>You don't have any invoices yet.</p>
                    <a href="{$WEB_ROOT}/clientarea.php?action=services" class="btn btn-primary">View Services</a>
                </div>
            </div>
        </div>
    {/if}

    <!-- Invoice Summary -->
    {if $clientsstats}
        <div class="invoice-summary mt-4">
            <div class="row">
                <div class="col-md-3">
                    <div class="summary-card">
                        <div class="summary-icon">💰</div>
                        <div class="summary-content">
                            <h3>{$clientsstats.numdueinvoices}</h3>
                            <p>Due Invoices</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="summary-card">
                        <div class="summary-icon">✅</div>
                        <div class="summary-content">
                            <h3>{$clientsstats.numpaidinvoices}</h3>
                            <p>Paid Invoices</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="summary-card">
                        <div class="summary-icon">📊</div>
                        <div class="summary-content">
                            <h3>{$clientsstats.numoverdueinvoices}</h3>
                            <p>Overdue</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="summary-card">
                        <div class="summary-icon">💳</div>
                        <div class="summary-content">
                            <h3>{$clientsstats.creditbalance}</h3>
                            <p>Credit Balance</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    {/if}

    <!-- Payment Methods -->
    <div class="payment-methods mt-4">
        <div class="card">
            <div class="card-header">
                <h3>Payment Methods</h3>
            </div>
            <div class="card-body">
                <div class="payment-methods-list">
                    <div class="payment-method">
                        <div class="method-info">
                            <span class="method-icon">💳</span>
                            <div class="method-details">
                                <h5>Credit Card</h5>
                                <p>**** **** **** 1234</p>
                            </div>
                        </div>
                        <div class="method-actions">
                            <a href="#" class="btn btn-outline-primary">Edit</a>
                            <a href="#" class="btn btn-outline-danger">Remove</a>
                        </div>
                    </div>
                </div>
                <div class="add-payment-method">
                    <a href="#" class="btn btn-primary">Add Payment Method</a>
                </div>
            </div>
        </div>
    </div>
</div>

{include file="$template/includes/footer.tpl"}
