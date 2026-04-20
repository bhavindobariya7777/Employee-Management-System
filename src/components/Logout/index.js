import React from 'react';
import Swal from 'sweetalert2';

const Logout = ({ setIsAuthenticated }) => {
  const handleLogout = () => {
    Swal.fire({
      title: 'Logout?',
      html: '<div class="text-center"><div class="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4"><svg class="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg></div><p class="text-gray-600">Are you sure you want to logout?</p><p class="text-sm text-gray-500">You will need to login again to access the dashboard</p></div>',
      icon: false,
      showCancelButton: true,
      confirmButtonText: 'Yes, Logout',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#6b7280',
      cancelButtonColor: '#3b82f6',
      reverseButtons: true,
      background: '#f9fafb',
      customClass: {
        popup: 'animate__animated animate__fadeInDown',
        confirmButton: 'btn-secondary',
        cancelButton: 'btn-primary'
      }
    }).then(result => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Logging Out...',
          html: '<div class="flex flex-col items-center"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mb-4"></div><p class="text-gray-600">Securing your session</p></div>',
          showConfirmButton: false,
          allowOutsideClick: false,
          timer: 2000,
          didOpen: () => {
            Swal.showLoading();
          },
          willClose: () => {
            localStorage.setItem('is_authenticated', false);
            setIsAuthenticated(false);

            Swal.fire({
              icon: 'success',
              title: 'Logged Out Successfully',
              text: 'You have been securely logged out. Redirecting to login...',
              showConfirmButton: false,
              timer: 2000,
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
    <button
      onClick={handleLogout}
      className="btn-secondary flex items-center space-x-2"
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
      <span>Logout</span>
    </button>
  );
};

export default Logout;
