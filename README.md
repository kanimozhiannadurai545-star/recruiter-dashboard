
# Recruiter Dashboard

## 1. Project Overview

The Recruiter Dashboard is a simple web-based application developed to display and manage simulated recruitment application records.

It allows users to view application details, filter applications based on status, and review individual application information.

## 2. Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- CSV
- Visual Studio Code

## 3. Project Structure

recruiter-dashboard/
|
|-- data/
|   |-- practice-data.csv
|   |-- data-dictionary.csv
|   |-- validation-template.csv
|   |-- mock-input.json
|
|-- public/
|   |-- index.html
|   |-- style.css
|   |-- script.js
|
|-- src/
|   |-- server.js
|
|-- README.md
|-- package.json

## 4. Features

- Displays total application count.
- Displays Pending, Open and Closed application counts.
- Filters applications based on status.
- Displays application records in a table.
- Provides a View option to review individual application details.
- Validates application data through a POST API.
- Identifies missing fields and invalid application statuses.

## 5. Dataset Details

The project uses 24 synthetic application records.

Fields:
- application_id
- role
- status
- submitted_date
- reviewer_role

Status distribution:
- Pending: 10
- Open: 9
- Closed: 5

All records are fictional practice data.

## 6. API Endpoints

### GET /api/applications

Retrieves all application records from the CSV file.

### POST /api/applications/validate

Validates application data.

Validation rules:
- All required fields must be present.
- Status must be pending, open or closed.

## 7. Validation Testing

| Test ID | Test Case | Expected Result | Status |
|---|---|---|---|
| T01 | Normal Input | Valid data accepted | Passed |
| T02 | Missing Input | Missing field identified | Passed |
| T03 | Invalid Status | Invalid status identified | Passed |

All three validation tests passed.

## 8. How to Run the Project

1. Open the project folder in VS Code.
2. Install dependencies using:

   npm install

3. Start the server using:

   node src/server.js

4. Open the browser:

   http://localhost:3000

## 9. Assumptions and Limitations

- Only synthetic practice data is used.
- CSV is used for storing application records.
- The validation API checks data but does not save new records.
- This is a local demonstration project and not a production recruitment system.

## 10. Conclusion

The Recruiter Dashboard demonstrates basic full-stack development concepts, API creation, CSV data handling, frontend filtering, and input validation using Node.js and Express.js.
