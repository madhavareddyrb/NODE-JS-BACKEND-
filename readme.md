## NODE JS(PROJECT MANAGEMENT)

## Project Setup:

1. Create a new folder for the project.
2. npm init to start project and basic project details
3. we will see a package.json file and create a index.js file
4. Scripts is main purpose is to run our project based on dev or start command in package.json ("scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js"
  },)
5.  "dev" is for devlopment and "start" is for production
6. add type "module" in package.json
7. install prettier and it will automatically format our code and it add to devDependencies in package.json and configure it in .prettierrc and .prettierignore to ignore node_modules
8. We can't restart our project manually for every updtae to overcome this problem we can use "nodemon" which will restart our project automatically
9. now change the dev and start to "nodemon src/index.js" and "node src/index.js"
10. Now to security purpose to add safety to data like , url, apis, usernames, emails, password we can use .env file
11. import dotenv and add dotenv.config() in index.js (use docs)
12. Create an app.js file to write complex things
13. install dotenv and import dotenv and create and .env file
## Restructuring our Project:

1. create a src folder and inside src create a routes,validators,routes,db,models and middlewares folders to organize files 
2. create public folder to access statis images 
## Git Setup:
1. Same as has normal and create a .gitignore file to ignore node_modules and .env 

# Express setup:

1. npm install express and import express to app file
2. basic configuration for express app andapp.use methods, app.get etc
3. npm install cors (for cross origin resource sharing for security purpose and deploying project from multiple domains and frontend, backend seperate like that)

# Routes Error Handling:

1. In Utils folder create a apierror.js file and apiresponse.js file
2. for apierror.js create a class ApiError and for apiresponse.js create a class ApiResponse
3. export ApiError and ApiResponse

# user and task model and controller:

1. IN utils folder create a constraints.js file
2. create a user and task model and controller
3. create both uing object and values extraction from object like userroles, tasks, etc

# DataBase Connection:

1. In db folder create a index.js file
2. install mongoose and mongodb and import mongoose
3. create an async or try catch method to process edge cases and more secure
4. create an account in mongodb and create an culster for free and add ip address to allow anywhere and create an user with password and remeber that
5. Goto culster > security > network access > allow access from anywhere
6. Goto culster and see all connections(databases)
7. Goto cluster and connect > campas > done Copy url and paste in .env file because we give our details and connect to database and after copying URL add / databasename It will create basebase and don't create manually
8. connect to database with mongoose.connect(process.env.MONGO_URI);
9. create a connection to database and create a model for user and task and create a controller for user and task
