import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

import Header from './Header';
import Table from './Table';
import Add from './Add';
import Edit from './Edit';

import { employeesData } from '../../data';

const Dashboard = ({ setIsAuthenticated }) => {
  const [employees, setEmployees] = useState(employeesData);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('employees_data'));
    if (data !== null && Object.keys(data).length !== 0) setEmployees(data);
  }, []);

  const handleEdit = id => {
    const [employee] = employees.filter(employee => employee.id === id);

    setSelectedEmployee(employee);
    setIsEditing(true);
  };

  const handleDelete = id => {
    const [employee] = employees.filter(employee => employee.id === id);
    
    Swal.fire({
      title: 'Delete Employee?',
      html: `<div class="text-center"><div class="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4"><svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z"></path></svg></div><p class="text-lg font-semibold text-gray-900">${employee.firstName} ${employee.lastName}</p><p class="text-sm text-gray-600 mb-4">from ${employee.department} department</p><p class="text-sm text-red-600 font-medium">This action cannot be undone!</p></div>`,
      icon: false,
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete Employee',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      reverseButtons: true,
      background: '#fef2f2',
      customClass: {
        popup: 'animate__animated animate__fadeInDown',
        confirmButton: 'btn-danger',
        cancelButton: 'btn-secondary'
      }
    }).then(result => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Deleting...',
          html: '<div class="flex flex-col items-center"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div><p class="text-gray-600">Removing employee from system</p></div>',
          showConfirmButton: false,
          allowOutsideClick: false,
          timer: 1500,
          didOpen: () => {
            Swal.showLoading();
          },
          willClose: () => {
            const employeesCopy = employees.filter(employee => employee.id !== id);
            localStorage.setItem('employees_data', JSON.stringify(employeesCopy));
            setEmployees(employeesCopy);

            Swal.fire({
              icon: 'success',
              title: 'Employee Deleted',
              html: `<div class="text-center"><div class="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4"><svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></div><p class="text-lg font-semibold text-gray-900">${employee.firstName} ${employee.lastName}</p><p class="text-sm text-gray-600">has been removed from the system</p></div>`,
              showConfirmButton: false,
              timer: 2500,
              timerProgressBar: true,
              background: '#f0fdf4',
              iconColor: '#16a34a',
              customClass: {
                popup: 'animate__animated animate__fadeInUp'
              }
            });
          }
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {!isAdding && !isEditing && (
            <>
              <Header
                setIsAdding={setIsAdding}
                setIsAuthenticated={setIsAuthenticated}
                employees={employees}
              />
              <Table
                employees={employees}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
              />
            </>
          )}
          {isAdding && (
            <Add
              employees={employees}
              setEmployees={setEmployees}
              setIsAdding={setIsAdding}
            />
          )}
          {isEditing && (
            <Edit
              employees={employees}
              selectedEmployee={selectedEmployee}
              setEmployees={setEmployees}
              setIsEditing={setIsEditing}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
