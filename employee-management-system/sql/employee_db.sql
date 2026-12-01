-- Optional: run this in MySQL Workbench / MySQL command line.
-- The application can also create the database and table automatically.

CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

CREATE TABLE IF NOT EXISTS employee (
    empno    INT            NOT NULL AUTO_INCREMENT,
    emp_name VARCHAR(100)   NOT NULL,
    doj      DATE           NOT NULL,
    gender   VARCHAR(10)    NOT NULL,
    bsalary  DECIMAL(10,2)  NOT NULL,
    PRIMARY KEY (empno)
);

-- Optional sample data for demo
INSERT INTO employee (emp_name, doj, gender, bsalary) VALUES
('Anita Rao',   '2019-06-10', 'Female', 45000.00),
('Arjun Shetty','2022-01-15', 'Male',   28000.00),
('Bhavana K',   '2024-03-01', 'Female', 22000.00),
('Charan Kumar','2020-08-20', 'Male',   35000.00);
