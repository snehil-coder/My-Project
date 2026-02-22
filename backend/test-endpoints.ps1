# OppurtuNest API Endpoint Testing Script
# This script tests all backend endpoints

$BaseURL = "http://localhost:5000/api"
$Token = ""
$UserID = ""
$AdminToken = ""
$AdminUserID = ""
$OpportunityID = ""

# Color output helper
function Write-Status {
    param([string]$Message, [string]$Status = "INFO")
    $colors = @{
        "OK" = "Green"
        "ERROR" = "Red"
        "INFO" = "Cyan"
        "WARNING" = "Yellow"
    }
    Write-Host "[$Status] $Message" -ForegroundColor $colors[$Status]
}

function Write-Test {
    param([string]$TestName)
    Write-Host "`n========================================" -ForegroundColor Cyan
    Write-Host "TEST: $TestName" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
}

# 1. Health Check
Write-Test "Health Check"
try {
    $response = Invoke-RestMethod -Uri "$BaseURL/health" -Method Get
    Write-Status "Health check passed: $($response.status)" "OK"
    Write-Host ($response | ConvertTo-Json)
} catch {
    Write-Status "Health check failed: $_" "ERROR"
}

# 2. Register User (Regular User)
Write-Test "User Registration"
try {
    $registerData = @{
        email = "testuser@example.com"
        password = "TestPass123!"
        name = "Test User"
        role = "student"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$BaseURL/auth/register" -Method Post -ContentType "application/json" -Body $registerData
    $UserID = $response.userId
    $Token = $response.token
    Write-Status "User registered successfully: $($response.message)" "OK"
    Write-Host ($response | ConvertTo-Json)
} catch {
    if ($_.Exception.Response.StatusCode -eq 400) {
        Write-Status "User already exists (this is OK)" "WARNING"
        # Try login instead
        Write-Test "User Login (Existing User)"
        $loginData = @{
            email = "testuser@example.com"
            password = "TestPass123!"
        } | ConvertTo-Json
        
        $response = Invoke-RestMethod -Uri "$BaseURL/auth/login" -Method Post -ContentType "application/json" -Body $loginData
        $Token = $response.token
        $UserID = $response.user.id
        Write-Status "User logged in successfully" "OK"
        Write-Host ($response | ConvertTo-Json)
    } else {
        Write-Status "Registration failed: $_" "ERROR"
    }
}

# 3. Login User
if (-not $Token) {
    Write-Test "User Login"
    try {
        $loginData = @{
            email = "testuser@example.com"
            password = "TestPass123!"
        } | ConvertTo-Json

        $response = Invoke-RestMethod -Uri "$BaseURL/auth/login" -Method Post -ContentType "application/json" -Body $loginData
        $Token = $response.token
        $UserID = $response.user.id
        Write-Status "User logged in successfully" "OK"
        Write-Host ($response | ConvertTo-Json)
    } catch {
        Write-Status "Login failed: $_" "ERROR"
    }
}

# 4. Get All Opportunities
Write-Test "Get All Opportunities (No Auth)"
try {
    $response = Invoke-RestMethod -Uri "$BaseURL/opportunities" -Method Get
    if ($response -is [array]) {
        Write-Status "Retrieved $($response.Count) opportunities" "OK"
        if ($response.Count -gt 0) {
            $OpportunityID = $response[0].id
            Write-Host "First opportunity ID saved: $OpportunityID"
        }
    } else {
        Write-Status "Retrieved opportunities" "OK"
    }
    Write-Host ($response | ConvertTo-Json -Depth 2)
} catch {
    Write-Status "Get opportunities failed: $_" "ERROR"
}

# 5. Get Matched Opportunities (with Auth)
if ($Token) {
    Write-Test "Get Matched Opportunities (Protected)"
    try {
        $headers = @{
            "Authorization" = "Bearer $Token"
        }
        $response = Invoke-RestMethod -Uri "$BaseURL/opportunities/matched" -Method Get -Headers $headers
        Write-Status "Retrieved matched opportunities" "OK"
        Write-Host ($response | ConvertTo-Json -Depth 2)
    } catch {
        Write-Status "Get matched opportunities failed: $_" "ERROR"
    }
}

# 6. Register Admin User
Write-Test "Admin User Registration"
try {
    $adminData = @{
        email = "admin@example.com"
        password = "AdminPass123!"
        name = "Admin User"
        role = "admin"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$BaseURL/auth/register" -Method Post -ContentType "application/json" -Body $adminData
    $AdminUserID = $response.userId
    $AdminToken = ""
    Write-Status "Admin registered successfully" "OK"
    Write-Host ($response | ConvertTo-Json)
} catch {
    if ($_.Exception.Response.StatusCode -eq 400) {
        Write-Status "Admin already exists" "WARNING"
        # Login as admin
        $adminLoginData = @{
            email = "admin@example.com"
            password = "AdminPass123!"
        } | ConvertTo-Json
        
        try {
            $response = Invoke-RestMethod -Uri "$BaseURL/auth/login" -Method Post -ContentType "application/json" -Body $adminLoginData
            $AdminToken = $response.token
            $AdminUserID = $response.user.id
            Write-Status "Admin logged in successfully" "OK"
        } catch {
            Write-Status "Admin login failed: $_" "ERROR"
        }
    } else {
        Write-Status "Admin registration failed: $_" "ERROR"
    }
}

# 7. Login Admin User
if (-not $AdminToken) {
    Write-Test "Admin Login"
    try {
        $adminLoginData = @{
            email = "admin@example.com"
            password = "AdminPass123!"
        } | ConvertTo-Json

        $response = Invoke-RestMethod -Uri "$BaseURL/auth/login" -Method Post -ContentType "application/json" -Body $adminLoginData
        $AdminToken = $response.token
        $AdminUserID = $response.user.id
        Write-Status "Admin logged in successfully" "OK"
        Write-Host ($response | ConvertTo-Json)
    } catch {
        Write-Status "Admin login failed: $_" "ERROR"
    }
}

# 8. Add Opportunity (Admin Only)
if ($AdminToken) {
    Write-Test "Add Opportunity (Admin)"
    try {
        $opportunityData = @{
            title = "Test Software Engineer Position"
            description = "A great opportunity to join our team as a software engineer"
            company = "TechCorp"
            type = "internship"
            field = "tech"
            skillsRequired = @("JavaScript", "React", "Node.js")
            location = "Remote"
            stipend = 50000
            duration = "3 months"
            verified = $false
        } | ConvertTo-Json

        $headers = @{
            "Authorization" = "Bearer $AdminToken"
        }

        $response = Invoke-RestMethod -Uri "$BaseURL/admin/add" -Method Post -ContentType "application/json" -Headers $headers -Body $opportunityData
        if ($response.id) {
            $OpportunityID = $response.id
        } elseif ($response._id) {
            $OpportunityID = $response._id
        }
        Write-Status "Opportunity added successfully (ID: $OpportunityID)" "OK"
        Write-Host ($response | ConvertTo-Json)
    } catch {
        Write-Status "Add opportunity failed: $_" "ERROR"
    }
}

# 9. Update Verification (Admin Only)
if ($AdminToken -and $OpportunityID) {
    Write-Test "Update Verification (Admin)"
    try {
        $verifyData = @{
            status = "verified"
            score = 95
        } | ConvertTo-Json

        $headers = @{
            "Authorization" = "Bearer $AdminToken"
        }

        $response = Invoke-RestMethod -Uri "$BaseURL/admin/verify/$OpportunityID" -Method Put -ContentType "application/json" -Headers $headers -Body $verifyData
        Write-Status "Opportunity verified successfully" "OK"
        Write-Host ($response | ConvertTo-Json)
    } catch {
        Write-Status "Update verification failed: $_" "ERROR"
    }
}

# 10. Check Opportunity Fraud (Admin Only) — empty body triggers DB fetch
if ($AdminToken -and $OpportunityID) {
    Write-Test "Check Opportunity Fraud (Admin)"
    try {
        $headers = @{
            "Authorization" = "Bearer $AdminToken"
        }

        $fraudData = @{} | ConvertTo-Json

        $response = Invoke-RestMethod -Uri "$BaseURL/admin/fraud/check-opportunity/$OpportunityID" -Method Post -ContentType "application/json" -Headers $headers -Body $fraudData
        Write-Status "Fraud check completed" "OK"
        Write-Host ($response | ConvertTo-Json)
    } catch {
        Write-Status "Check opportunity fraud failed: $_" "ERROR"
    }
}

# 11. Check User Credibility (Admin Only) — empty body triggers DB fetch
if ($AdminToken -and $UserID) {
    Write-Test "Check User Credibility (Admin)"
    try {
        $headers = @{
            "Authorization" = "Bearer $AdminToken"
        }

        $credibilityData = @{} | ConvertTo-Json

        $response = Invoke-RestMethod -Uri "$BaseURL/admin/fraud/check-user/$UserID" -Method Post -ContentType "application/json" -Headers $headers -Body $credibilityData
        Write-Status "Credibility check completed" "OK"
        Write-Host ($response | ConvertTo-Json)
    } catch {
        Write-Status "Check user credibility failed: $_" "ERROR"
    }
}

# 12. Generate Admin Fraud Report (Admin Only) — empty body triggers fetch-all
if ($AdminToken) {
    Write-Test "Generate Admin Fraud Report (Admin)"
    try {
        $headers = @{
            "Authorization" = "Bearer $AdminToken"
        }

        $reportData = @{} | ConvertTo-Json

        $response = Invoke-RestMethod -Uri "$BaseURL/admin/fraud/report" -Method Post -ContentType "application/json" -Headers $headers -Body $reportData
        Write-Status "Fraud report generated successfully" "OK"
        Write-Host ($response | ConvertTo-Json -Depth 2)
    } catch {
        Write-Status "Generate fraud report failed: $_" "ERROR"
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "All tests completed!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
