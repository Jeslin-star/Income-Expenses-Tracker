# FinanceFlow | Personal Income & Expense Management System

**A Responsive Frontend Application for Personal Financial Tracking and Transaction Management**

## 1. Project Overview

FinanceFlow is a web-based personal finance management application designed to simplify the process of recording, organizing and monitoring financial transactions. It provides users with a centralized dashboard to track income, expenses and available balance through an intuitive and responsive interface.

The application enables users to perform essential transaction management operations, analyse their financial activity through categorized records, and maintain transaction data using browser-based storage.

FinanceFlow is developed using **HTML5, CSS3 and Vanilla JavaScript (ES6+)**, with an emphasis on responsive interface design, client-side functionality, data persistence and maintainable code organization.

## 2. Project Objectives

- Develop a responsive interface for personal income and expense management.
- Implement dynamic transaction operations using JavaScript.
- Provide real-time financial summaries.
- Organize transactions through predefined categories and filtering options.
- Maintain records using browser LocalStorage.
- Enable transaction data export in CSV format.
- Apply version control practices using Git and GitHub.

## 3. Core Functionalities

| Module | Description |
|---|---|
| Financial Dashboard | Presents consolidated income, expense and balance summaries. |
| Transaction Management | Supports creating, viewing, editing and deleting financial transactions. |
| Transaction Categorization | Organizes financial records using predefined categories. |
| Search and Filtering | Provides transaction search and filtering by relevant criteria. |
| Data Persistence | Stores transaction records in browser LocalStorage. |
| Theme Management | Provides light and dark interface modes. |
| CSV Export | Generates downloadable transaction records in CSV format. |
| Input Validation | Validates transaction details before processing. |
| Responsive Interface | Adapts the application layout to desktop, tablet and mobile screens. |

## 4. Technology Stack

**Frontend**
- HTML5 – Semantic page structure and accessible interface elements.
- CSS3 – Responsive layouts, visual styling and theme management.
- JavaScript (ES6+) – Dynamic rendering, event handling, validation and transaction operations.

**Data Storage**
- Browser LocalStorage – Client-side persistence of transaction records.

**Development and Version Control**
- Visual Studio Code – Development environment.
- Git – Source code version control.
- GitHub – Repository hosting and project documentation.

## 5. Application Architecture

FinanceFlow follows a lightweight client-side architecture in which the presentation layer, styling layer and application logic are maintained separately.

```text
                 FinanceFlow
                      |
          -------------------------
          |           |           |
        HTML5        CSS3      JavaScript
          |           |           |
       Structure   Interface   Application Logic
                                  |
                     -------------------------
                     |           |           |
                 Transactions  Validation  Calculations
                     |
                 LocalStorage
                     |
              Persistent Records
                     |
                 CSV Export
```

## 6. Project Structure

```text
FinanceFlow/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
├── z - milestone_1.docx
└── Dashboard - Finance Flow.jpg
└── screenshot.png
```

*The screenshot filenames above are illustrative. Update this structure to match the actual files in the repository.*

## 7. Installation and Execution

FinanceFlow is a standalone frontend application and does not require a backend server or package installation.

**Execution Procedure**

1. Clone or download the repository.
2. Open the project directory in Visual Studio Code.
3. Locate the `index.html` file.
4. Open the file in a web browser.
5. Use the dashboard to add, manage and review financial transactions.

## 8. Data Management and Persistence

The application uses the browser's LocalStorage API to preserve transaction information between browser sessions.

Key characteristics:

- Transaction records are stored locally within the browser.
- Previously saved records are retrieved when the application is reopened on the same browser and origin.
- Data is not automatically synchronized across devices.
- Clearing the browser's site data may permanently remove locally stored records.

## 9. Application Screenshots

The repository includes screenshots of the implemented FinanceFlow application.

### Dashboard Overview 
<img width="1900" height="922" alt="FinanceFlow - personal finance" src="https://github.com/user-attachments/assets/f9912877-a750-4631-89cd-8040f1158ed6" />

### Financial Overview
<img width="1896" height="925" alt="financial overview" src="https://github.com/user-attachments/assets/84129deb-62be-4f9e-af4a-e77ce5eac394" />

These screenshots provide visual documentation of the user interface, dashboard layout and transaction management functionality.

Refer to the **Screenshots** section or folder in the repository for visual references.

## 10. Project Documentation

The repository includes the supporting milestone document:

**File:** `milestone_1.docx`

This document contains the milestone-related project information and supporting documentation.

## 11. Testing and Verification

The application should be verified through functional testing of its principal operations, including:

- Creating income and expense transactions.
- Editing and deleting existing records.
- Verifying financial summary calculations.
- Checking input validation.
- Testing LocalStorage persistence after refreshing the browser.
- Applying search and filtering options.
- Switching between light and dark themes.
- Exporting transaction records to CSV.
- Checking layout responsiveness across different screen sizes.

## 12. Learning Outcomes

This project provides practical experience in:

- Frontend web application development.
- Semantic HTML and responsive CSS.
- JavaScript ES6+ programming.
- DOM manipulation and event-driven programming.
- CRUD operations and client-side data management.
- Browser storage mechanisms.
- Data filtering, searching and CSV generation.
- Git-based version control and GitHub repository management.

## 13. Future Development Scope

Potential enhancements for subsequent versions include:

- Interactive financial visualization and charts.
- Monthly and annual financial reporting.
- Budget allocation and expense monitoring.
- Advanced financial insights and analytics.
- Secure user authentication.
- Backend integration and cloud-based synchronization.

These capabilities represent future development opportunities and are not claimed as implemented features of the current version.

## 14. Development Acknowledgement

AI-based tools were used as learning and development support for technical explanations, debugging guidance and implementation suggestions. The application was reviewed, tested and adapted during the development process.

## 15. Project Status

**Current Version:** 1.0

**Development Status:** Core frontend functionality implemented.

**Application Type:** Client-side web application.

**Project Category:** Personal Finance Management / Frontend Web Development.

---

**FinanceFlow – Organize Transactions. Monitor Finances. Make Informed Decisions.**
