# Employee Management System

A modern, responsive Employee Management System built with React and Tailwind CSS. This application provides a beautiful and intuitive interface for managing employee data with full CRUD operations.

## Features

### Core Functionality
- **Authentication**: Secure login system with professional credentials
- **Employee Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Modern UI**: Beautiful, responsive design using Tailwind CSS
- **Enhanced UX**: Smooth animations and interactive feedback

### Employee Data Fields
- Personal Information (First Name, Last Name, Email)
- Professional Details (Department, Position, Salary)
- Contact Information (Phone Number)
- Employment Details (Start Date)

### Departments Supported
- Engineering
- Marketing
- Sales
- HR
- Finance
- Operations
- Design
- Executive

### UI/UX Enhancements
- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Elements**: Hover effects, transitions, and micro-interactions
- **Loading States**: Beautiful spinners and progress indicators
- **Toast Notifications**: Rich feedback for all user actions
- **Form Validation**: Comprehensive validation with helpful error messages

## Technologies Used

### Frontend
- **React 18**: Modern React with hooks and functional components
- **Tailwind CSS**: Utility-first CSS framework for modern styling
- **SweetAlert2**: Beautiful, responsive, and customizable alert dialogs
- **React Icons**: Professional SVG icons throughout the application

### Development Tools
- **Create React App**: React development environment
- **PostCSS**: CSS transformation tool
- **Autoprefixer**: CSS vendor prefixing

## Getting Started

### Prerequisites
- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (or yarn package manager)

### Node.js Version Compatibility
This project requires Node.js version 14.0.0 or higher for optimal performance and compatibility with all dependencies.

### Installation

#### Method 1: Using npm (Recommended)
1. **Clone the repository**
   ```bash
   git clone https://github.com/SafdarJamal/crud-app.git
   cd crud-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

#### Method 2: Using yarn
1. **Clone the repository**
   ```bash
   git clone https://github.com/SafdarJamal/crud-app.git
   cd crud-app
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   yarn start
   ```

### Troubleshooting

#### Common Issues and Solutions

**Issue**: Node.js version compatibility
- **Error**: `Unsupported engine` or similar npm errors
- **Solution**: Ensure you have Node.js v14.0.0 or higher installed
  ```bash
  node --version  # Should show v14.0.0 or higher
  ```

**Issue**: Port already in use
- **Error**: `Something is already running on port 3000`
- **Solution**: Kill the existing process or use a different port
  ```bash
  # Kill process on macOS/Linux
  lsof -ti:3000 | xargs kill -9
  # Or use different port
  PORT=3001 npm start
  ```

**Issue**: Dependencies not found
- **Error**: `module not found` errors
- **Solution**: Clear node_modules and reinstall
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

**Issue**: Build fails
- **Error**: Build compilation errors
- **Solution**: Check for syntax errors in components and ensure all dependencies are installed
  ```bash
  npm run build --verbose  # Shows detailed build information
  ```

### Available Scripts

| Script | Description | Node.js Version Used |
|--------|-------------|-------------------|
| `npm start` | Runs the app in development mode with hot reloading | v14.0.0+ |
| `npm test` | Launches the test runner in interactive watch mode | v14.0.0+ |
| `npm run build` | Builds the app for production to `build` folder | v14.0.0+ |
| `npm run eject` | Ejects from Create React App (one way operation) | v14.0.0+ |
| `npm run predeploy` | Runs build before deployment | v14.0.0+ |
| `npm run deploy` | Deploys app to GitHub Pages | v14.0.0+ |

### Development Commands

#### Starting Development Server
```bash
npm start
```
This command starts the development server on `http://localhost:3000` with hot module replacement.

#### Building for Production
```bash
npm run build
```
This creates an optimized production build in the `build` folder.

#### Running Tests
```bash
npm test
```
This runs the test suite in interactive watch mode.

#### Deployment
```bash
npm run deploy
```
This builds and deploys the application to GitHub Pages.

## Usage

### Login
- **Email**: `manager@company.com`
- **Password**: `Admin@2024`

### Adding Employees
1. Click the "Add Employee" button in the dashboard
2. Fill in all required fields including:
   - First Name and Last Name
   - Email Address
   - Department (from dropdown)
   - Position
   - Phone Number
   - Salary
   - Start Date
3. Click "Add Employee" to save

### Editing Employees
1. Click the "Edit" button next to any employee
2. Modify the desired fields
3. Click "Update Employee" to save changes

### Deleting Employees
1. Click the "Delete" button next to any employee
2. Confirm the deletion in the popup dialog
3. The employee will be permanently removed

### Logout
- Click the "Logout" button in the header
- Confirm the logout action
- You'll be redirected to the login page

## Project Structure

```
crud-app/
src/
  components/
    App/                 # Main application component
    Dashboard/           # Dashboard components
      Add.js            # Add employee form
      Edit.js           # Edit employee form
      Header.js         # Dashboard header
      Table.js          # Employee data table
      index.js          # Dashboard main component
    Login/               # Login component
    Logout/              # Logout component
  data/
    index.js            # Sample employee data
  index.css             # Global styles and Tailwind CSS
  index.js              # Application entry point
```

## Styling

### Design System
- **Color Palette**: Professional blue and gray tones
- **Typography**: Inter font family for modern readability
- **Spacing**: Consistent spacing using Tailwind's scale
- **Animations**: Smooth transitions and micro-interactions

### Custom Components
- **Buttons**: Primary, secondary, and danger variants
- **Cards**: Modern card layouts with shadows and borders
- **Forms**: Enhanced input fields with icons and validation states
- **Tables**: Responsive data tables with hover effects

### Responsive Design
- **Mobile-first approach**: Optimized for all screen sizes
- **Flexible layouts**: Grid and flexbox for adaptive designs
- **Touch-friendly**: Appropriate sizing for mobile interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **React Team** - For the amazing React framework
- **Tailwind CSS** - For the excellent utility-first CSS framework
- **SweetAlert2** - For the beautiful alert library
- **Unsplash** - For the beautiful cover image

## Contact

For any questions or suggestions, please feel free to open an issue or contact the project maintainers.

---

**Built with React and Tailwind CSS** - A modern approach to employee management.
