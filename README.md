# To-Do App

A simple task management application built with vanilla JavaScript, webpack & date-fns library. This project focuses on practicing modular programming principles and learning to work with npm libraries.

## Live Demo

**[View Live Demo](https://shriyashzzz.github.io/to-do-app/)**

## Features

- **Task Management**: Create, edit, and delete tasks
- **Project Organization**: Organize tasks into different projects (Work, School, Fun, Leisure, or custom projects)
- **Priority Levels**: Set task priorities 
- **Due Dates**: Assign due dates to tasks using the date-fns library
- **Local Storage**: Tasks and projects are saved locally in your browser
- **Responsive Design**: Works on different screen sizes
- **Modal Interfaces**: Popups for adding tasks and projects
- **Custom Projects**: Add your own projects with custom names
- **Task State Management**: Track task completion status
- **Project Filtering**: View tasks by project or see all tasks in the Inbox

## Getting Started

### Prerequisites

- Node.js 
- npm 

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Shriyashzzz/to-do-app.git
   cd to-do-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm start
```

This will launch webpack-dev-server and open the app in your browser at `http://localhost:8080`.

### Building for Production

Create a production build:
```bash
npm run build
```

The optimized files will be generated in the `dist/` directory.

### Development Mode with Watch

For continuous development with file watching:
```bash
npm run watch
```

## Project Structure

```
to-do-app/
├── src/
│   ├── css/
│   │   └── styles.css          # Main stylesheet
│   ├── dom/
│   │   ├── addUserProject.js   # Project creation logic
│   │   ├── changeLabel.js      # Header label management
│   │   ├── navButton.js        # Navigation and task handling
│   │   ├── populateAside.js    # Sidebar population
│   │   ├── populatemain.js     # Main content injection
│   │   ├── populateProjectName.js  # Project navigation
│   │   └── todoCard.js         # Task card components
│   ├── icons/                  # SVG icons for UI
│   ├── defaultdata.js          # Default project data
│   ├── index.js               # Main application entry point
│   ├── template.html          # HTML template
│   ├── todoDatabase.js        # Data management
│   └── todoObject.js          # Task and project object constructors
├── webpack.config.js          # Webpack configuration
├── package.json              # Project dependencies and scripts
└── README.md                 # This file
```

## Technologies Used

- **JavaScript (ES6+)**: Uses modern JavaScript features and modules
- **Webpack 5**: For module bundling and development server
- **CSS3**: For styling and layout
- **HTML5**: Basic markup
- **date-fns**: Date formatting and manipulation
- **SVG Icons**: For UI elements
- **Local Storage**: Browser-based data persistence

## Dependencies

### Runtime Dependencies
- `date-fns`: Modern JavaScript date utility library

### Development Dependencies
- `webpack`: Module bundler
- `webpack-cli`: Command line interface for webpack
- `webpack-dev-server`: Development server with hot reloading
- `html-webpack-plugin`: Generates HTML files
- `css-loader`: CSS file processing
- `style-loader`: Injects CSS into the DOM
- `html-loader`: Processes HTML files

## Key Features Explained

### Project Management
- **Default Projects**: Inbox, School, Work, Fun, Leisure
- **Custom Projects**: Create your own projects with custom names
- **Project Icons**: Each project type has its own icon

### Task Operations
- **Add Tasks**: Click "Add Task" to open the task creation form
- **Task Properties**: 
  - Task name/description
  - Due date (using date picker)
  - Priority level (Low, Medium, High)
  - Project assignment
- **Task Completion**: Mark tasks as complete/incomplete
- **Task Deletion**: Remove tasks when no longer needed
- **Persistent Storage**: Data is saved to local storage and persists between sessions

### User Interface
- **Simple Design**: Basic interface for productivity
- **Modal Windows**: Popups for task and project creation
- **Responsive Layout**: Adapts to different screen sizes
- **Visual Feedback**: Basic indicators for task states and interactions

## Configuration

The project uses ES modules (`"type": "module"` in package.json) and is configured with:
- **Entry Point**: `./src/index.js`
- **Output**: `dist/main.js`
- **Development**: Source maps for debugging
- **Hot Reload**: Automatic browser refresh during development

## Deployment

The app can be deployed to any static hosting service:

1. Build the project: `npm run build`
2. Deploy the `dist/` folder to your hosting service
3. Ensure your server serves `index.html` for all routes

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Author

**Shriyash** - [GitHub Profile](https://github.com/Shriyashzzz)

## Learning Objectives

This project was built to practice:
- Modular JavaScript programming
- Webpack configuration and build tools
- DOM manipulation and event handling
- ES6 modules and JavaScript features
- CSS Grid and Flexbox layouts
- Package management with npm
- Project structure and organization
- Local storage implementation for data persistence

---

*A learning project to practice modular programming, object composition, webpack, and to dip my hands on npm libraries. Made as an assignment following The Odin Project. Cheers! Happy Learning*