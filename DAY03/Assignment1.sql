create database mern_web_db;

use mern_web_db;

-- Q1
create table department (
    department_id int primary key auto_increment,
    department_name varchar(50) unique not null,
    location varchar(50) not null
);

create table users (
    id int primary key auto_increment,
    first_name varchar(50) not null,
    last_name varchar(50) not null,
    email varchar(100) unique not null,
    phone varchar(15) unique,
    city varchar(50) not null,
    role enum('ADMIN', 'STAFF') default 'STAFF',
    is_active boolean default true,
    department_id int,
    foreign key (department_id) references department(department_id),
    created_at timestamp default current_timestamp
);

-- Q2
insert into department (department_id, department_name, location) 
values (1, 'IT', 'Pune'),
       (2, 'HR', 'Mumbai'),
       (3, 'Finance', 'Nashik'),
       (4, 'Marekting', 'Nagpur'),
       (5, 'Sales', 'Kolhapur');

insert into users (first_name, last_name, email, phone, city, role, department_id)
values ('Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'ADMIN', 1),
       ('Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF', 2),
       ('Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'STAFF', 1),
       ('Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'STAFF', 3),
       ('Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'ADMIN', 2),
       ('Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'STAFF', 1),
       ('Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'STAFF', 4),
       ('Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'STAFF', 5),
       ('Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'STAFF', 1),
       ('Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'ADMIN', 2);

-- Q3
select * from users;
select * from department;

-- Q4
select first_name, last_name, email, phone from users;

-- Q5
select * from users where city = 'Pune';

-- Q6
select * from users where role = 'STAFF' and is_active = true and city = 'Pune';

-- Q7
select * from users where city = 'Mumbai' or city = 'Nashik';

-- Q8
select * from users order by first_name asc;

-- Q9
select * from users order by id desc limit 5;

-- Q10
select u.first_name, u.last_name, d.department_name 
from users u 
inner join department d 
on u.department_id = d.department_id;

-- Q11
select first_name, last_name, email
from users 
where department_id = (select department_id from department where department_name = 'IT');

-- Q12
select u.first_name, u.last_name, d.location
from users u
inner join department d 
on u.department_id = d.department_id
where d.location = 'Mumbai';

-- Q13
select u.first_name, u.last_name, d.department_name
from users u
inner join department d
on u.department_id = d.department_id
where u.role = 'ADMIN';

-- Q14
select u.first_name, u.last_name, u.city, d.department_name
from users u
inner join department d
on u.department_id = d.department_id
where u.city = 'Pune';

-- Q15
select *, d.department_name
from users u
inner join department d
on u.department_id = d.department_id
order by d.department_name asc;