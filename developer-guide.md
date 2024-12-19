# <center> Developer guide </center>
## Description
**API**:
This document provides artifacts to centralize key information for developers, mainteners and teachers about our video Management API.

## Contributors
+ carmelle.meli-songuon@grenoble-inp.org
+ madou.kone@grenoble-inp.org
+ xinpei.han@etu.univ-grenoble-alpes.fr

## Project Structure

The main implementation of the API is located in the backend folder. Below is its structure :
```bash
backend/
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
├── test/
├── .env
├── eslint.config.js
├── generate-badge.js
└── package.json
```
On the same level is the openapi folder, which contains the OpenAPI specification.

## Styling conventions

### Formating : 
- We use ES Modules 
- **ESLint** is configured with basics rules including: 
  + Always use semicolons
  + Use single quotes for string, except when escaping characters
  + Awlways define variables before using them.
  + No unused variables.
Additionally, in our coding practices, variables are always declared using let or const

### Naming :
  We follow the camelCase convention for variable and function names.

## Architectural Decision
-  Framework:
  + Server implementation: 
    **Express.js** was chosen for its simplicity and because it is based on Node.js, which we were learning in our course.
  + Testing:
    **Mocha** + **Chai** for unit testing. <br>
    **C8** for coverage measurement.
- Database
  + **MongoDB** was selected fot its flexibility and ease of use.
- Authentification:
  + **JWT** (JSON Web Token) was used to secure the API endpoints.

## Technical Debts
As of now, we have implemented 20 features, but a lot has to be done for improvement. 
- Improvements for existing features
  + Enhance the navigation through the api with the **HATEOAS** ( Hypermedia as the Engine of Application State)
  + Refine the definitions of our endpoints
  + Add **Transactions** for certain database operations:
  Transactions should be implemented to handle parallel executions, such as during user registration or when retrieving videos. Specifically, for the retrieve video operation, we currently update the user's history by adding the viewed video. Our system is designed to maintain a history of the 20 most recently viewed videos by removing the oldest entry whenever a new one is added. However, this process can fail under parallel execution scenarios if multiple requests occur simultaneously.
  + Enhance our case test with **mocking** when testing data retrieval, for it to not depends on the actual database. We had started implementing that but beacuse of time, we did not continue. This will also help to test scenarios like internal server errors or unauthorized access by simulating fake data, and cover uncovered code sections.
  + Deploy the API.

- New features
  + Allow user to download videos.
  + Add pinpoints at specific moment when watching a video.

## Setup and execution
Follow these steps for running our project locally, since it has been deploy:
1. Clone the project
```bash 
git clone https://gricad-gitlab.univ-grenoble-alpes.fr/ngs/team_01/project
```
2. Install dependencies
```bash 
npm install
```
3. Run the server
```bash 
npm start
```
### Testing the API
To test the API, you can use PostMan or Swagger Editor:
+ Open the Swagger editor: https://editor-next.swagger.io/
+ Copy the OpenAPI specification available in openapi/spec.yaml into the left section of the editor.
+ Test the HTTP requests in the right section.

Note: To access the core feautures, you need a token:
+ First register a new user and login to have your token; add the token in the **"Autorize"** part (green button in the top-right corner). Without a token, other features will not be accessible.
+ Alternatively, use this generic user to login:
```json 
{ "email": "abc@example.com",
  "password": "12345"
}
```

To Launch  the test suite : 
```bash 
npm test
```

## Acknowledgment
We would like to thank our professors Nicolas Hili @hilin, Raquel Oliveira @oliveraq and Jean-Marie Favre @favreje for their teaching, support and monitoring throughout this project.
