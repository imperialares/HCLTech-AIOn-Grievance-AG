# Project Algorithms and Pseudocode

This document outlines the formal algorithmic structure and corresponding pseudocode for the primary backend processing engines of the AIOn Grievance Redressal System.

---

## 1. AI Cognitive Triage Engine

### Algorithm 1: AI Heuristic Grievance Triage
**Objective:** To determine the intent, urgency score, and appropriate enterprise routing path for incoming grievance tickets based on localized natural language heuristics.
**Input:** Raw Ticket Description (String), User Role (String).
**Output:** Assigned Ticket Status, Escalation Queue Assignment.
**Steps:**
1. Start
2. Initialize array `Critical_Keywords` (e.g., "server down", "403").
3. Initialize array `Auto_Resolve_Keywords` (e.g., "password", "vpn link").
4. Read input variable `Description`.
5. `Sanitized_Description` ← Convert `Description` to lowercase and strip special characters.
6. Initialize `Urgency_Score` ← 0.0.
7. If `Sanitized_Description` matches any word within `Critical_Keywords`:
   Calculate `Urgency_Score` ← `Urgency_Score` + 0.9.
8. Else if `Sanitized_Description` matches any word within `Auto_Resolve_Keywords`:
   Calculate `Urgency_Score` ← 0.1.
9. Else assign `Urgency_Score` ← 0.5.
10. If `Urgency_Score` ≥ 0.8, assign `Status` ← "Escalated", `Queue` ← "L2_Admin".
11. Else if `Urgency_Score` ≤ 0.2, assign `Status` ← "Resolved", `Queue` ← "Bot_AutoResponder".
12. Else assign `Status` ← "Pending", `Queue` ← "L1_Admin".
13. Display `Status`, `Queue`.
14. Stop

### Pseudocode 1
```text
Algorithm AI_Heuristic_Grievance_Triage
Begin
    Declare Critical_Keywords as Array of Strings
    Declare Auto_Resolve_Keywords as Array of Strings
    Declare Urgency_Score as Float
    Declare Status as String
    Declare Queue as String
    
    Input Description
    
    Sanitized_Description = lowercase(Description)
    Urgency_Score = 0.0
    
    If HasMatch(Sanitized_Description, Critical_Keywords) then
        Urgency_Score = 0.9
    Else If HasMatch(Sanitized_Description, Auto_Resolve_Keywords) then
        Urgency_Score = 0.1
    Else
        Urgency_Score = 0.5
    End If
    
    If Urgency_Score >= 0.8 then
        Status = "Escalated"
        Queue = "L2_Admin"
    Else If Urgency_Score <= 0.2 then
        Status = "Resolved"
        Queue = "Bot_AutoResponder"
    Else
        Status = "Pending"
        Queue = "L1_Admin"
    End If
    
    Display Status, Queue
End
```

---

## 2. Immutable Audit Logging (Dual-Write Process)

### Algorithm 2: Cryptographic Dual-Write Logging
**Objective:** To eliminate the "Black-Box" AI dilemma by ensuring every automated or manual ticket status change generates an immutable, transparent timeline log explaining the action context.
**Input:** New Ticket ID, Status Object, Action Context String.
**Output:** Confirmation of successful database storage and audit verification.
**Steps:**
1. Start
2. Read input payload `Ticket_ID`, `Status`, `Context`.
3. Initialize `Audit_UUID` ← Generate globally unique identifier.
4. Establish connection to `JSON_Database`.
5. Execute Primary Write: Update `Ticket_ID` status inside the `Tickets_Collection`.
6. If Primary Write fails:
   Return "Error: Database Unreachable" and Terminate.
7. Prepare `Audit_Object` containing `Audit_UUID`, `Ticket_ID`, `Context`, and Current System Timestamp.
8. Execute Secondary Write: Insert `Audit_Object` into `Audit_Log_Collection`.
9. If Secondary Write fails:
   Rollback the Primary Write from `Tickets_Collection` to maintain data integrity.
10. Generate Success Confirmation Output.
11. Stop

### Pseudocode 2
```text
Algorithm Dual_Write_Audit_Log
Begin
    Declare Audit_UUID as String
    Declare Audit_Object as Object
    Declare Is_Primary_Success as Boolean
    
    Input Ticket_ID
    Input Status
    Input Context
    
    Audit_UUID = UUID()
    
    Is_Primary_Success = Database.Tickets.Update(Ticket_ID, Status)
    
    If Is_Primary_Success == False then
        Display "Error: Ticket write failed"
        Return False
    End If
    
    Audit_Object.auditId = Audit_UUID
    Audit_Object.ticketId = Ticket_ID
    Audit_Object.actionReason = Context
    Audit_Object.Time = CurrentTimestamp()
    
    Is_Secondary_Success = Database.Audit.Insert(Audit_Object)
    
    If Is_Secondary_Success == False then
        Database.Tickets.Revert(Ticket_ID)
        Display "Error: Audit failure, rolling back ticket state to preserve compliance"
    Else
        Display "Success: Verified AI Log Created"
    End If
End
```

---

## 3. Role-Based Access Control (RBAC) Dashboard Routing

### Algorithm 3: Edge Middleware Authentication
**Objective:** To securely parse frontend navigation requests and restrict unprivileged basic employees from viewing or editing global administrative analytics/manual review metrics.
**Input:** User Navigation Request URL, User Authorization Token.
**Output:** Access Granted (Next.js View) or Access Denied (403 Redirect).
**Steps:**
1. Start
2. Read `Target_URL` and `User_Token`.
3. If `User_Token` is Empty:
   Redirect to "Login Page".
4. Decrypt `User_Token` to fetch `User_Role`.
5. Check if `Target_URL` requires Admin elevation (e.g., "/analytics" or "/manual-review").
6. If `Target_URL` is Admin Restricted:
   Apply conditional logic to verify Authorization.
7. If `User_Role` == "Admin":
   Allow Next.js backend router execution to proceed.
8. Else:
   Block request and throw "403 Forbidden Redirect" to Standard Employee Dashboard.
9. Stop

### Pseudocode 3
```text
Algorithm Edge_Middleware_Auth
Begin
    Declare User_Role as String
    Declare Is_Protected_Route as Boolean
    
    Input Target_URL
    Input User_Token
    
    If User_Token is Null then
        Redirect("/login")
        Return Stop
    End If
    
    User_Role = Decode(User_Token)
    Is_Protected_Route = CheckRouteRestricted(Target_URL)
    
    If Is_Protected_Route then
        If User_Role == "Admin" then
            Execute Next()
        Else
            Execute Redirect("/dashboard", 403)
        End If
    Else
        Execute Next()
    End If
    
    Display Access State
End
```
