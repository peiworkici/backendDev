# <center> User manual </center>

## Description
**API**:
This document provides artifacts to centralize key information for developers, mainteners and teachers about our video Management API.

Streaming platform for Educational Purpose
We want to design a REST/RESTful API for an educational purpose streaming platform. The user can register and sign in,manage their own profile, search videos, like/dislike them and leave comments.<br>

However, due to the time constraints, we are not be able to complete all the features we planned in our specification, we listed them in technical debt section of this document. And due to financial constraints, there is no really useful videos exist in our api. We have provided inside our database with some example videos just to test the functionalities.<br>

**Document**: This is the user manual guide for using our API, including:
- **Contact**: Contact information of the developer.
- **API Provided**: Details of available endpoints and their usage.

## Contact
If anything is unclear or problems arise during use of the API after reading the user manual, please contact the developers:<br>
- madou.kone@grenoble-inp.org <br>
- xinpei.han@etu.univ-grenoble-alpes.fr <br>
- carmelle.meli-songuon@grenoble-inp.org <br>

## API Provided

### User

- **POST** `/register/`
  Register a new user.<br>
  To use other APIs, the first step is to register yourself. You will need to send a POST request with your first name, last name, email, and password information.<br>

  ```json
  {
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "password": "string"
  }
  ```

  - **201 User added successfully**: Registration was successful.
  - **400 Error originating from the client side**: Registration failed due to reasons like invalid email format, missing parameters, or an existing user with the same email.

- **POST** `/login/`
  User login, returns a token used for further requests upon successful login.<br>

  ```json
  {
    "email": "user@example.com",
    "password": "string"
  }
  ```

  - **200 User logged in successfully**: Login was successful, and a token is returned.
  - **400 Missing parameters**: Email or password is missing.
  - **401 Wrong email/password**: Incorrect credentials.

- **GET** `/api/users/`
  Retrieve a user's profile.<br>

  - **200 User's information returned successfully**:
    ```json
    {
      "email": "user@example.com",
      "firstName": "string",
      "lastName": "string"
    }
    ```

  - **401 Access token is missing or invalid**.

- **PUT** `/api/users/`
  Update a user's profile.<br>
  Include all parameters even if only one is being updated.

  ```json
  {
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "password": "string"
  }
  ```

  - **201 User information updated successfully**.
  - **400 Error originating from the client side**: Ensure all parameters are provided and the email format is correct.
  - **401 Access token is missing or invalid**.

- **DELETE** `/api/users/`
  Delete a user's account.<br>

  - **200 User deleted successfully**.
  - **401 Access token is missing or invalid**.

### Video

- **GET** `/api/videos/`
  Retrieve a list of all video IDs, with optional query parameters for filtering.<br>

  Parameters (optional):
  - `search` (string): Keyword for searching videos (e.g., by name or description).
  - `tagName` (string): Filter videos by a specific tag (e.g., "mathematics").
  - `sort` (string): Sorting order (e.g., by popularity).

  - **200 All video IDs retrieved successfully**:
    ```json
    [
      {
        "id": "string",
        "name": "string"
      }
    ]
    ```

  - **401 Access token is missing or invalid**.

- **GET** `/api/videos/{videoId}/`
  Retrieve detailed information about a specific video, including description and comments.<br>

  Parameters:
  - `videoId` (string): Unique ID of the video.

  - **200 Video retrieved successfully**:
    ```json
    {
      "name": "string",
      "description": "string",
      "url": "string",
      "addedAt": "string"
    }
    ```

  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Video not found**.

- **GET** `/api/videos/{tagName}/`
  Retrieve videos filtered by a specific tag.<br>

  Parameters:
  - `tagName` (string): Name of the tag.

  - **200 Videos filtered by tag retrieved successfully**:
    ```json
    [
      {
        "id": "string",
        "name": "string",
        "tag": "string"
      }
    ]
    ```

  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.

- **GET** `/api/users/likes/videos/`
  Retrieve the liked or disliked video IDs by the authenticated user.<br>

  - **200 Liked/disliked videos retrieved successfully**:
    ```json
    [
      {
        "videoId": "string",
        "status": "like" // or "dislike"
      }
    ]
    ```

  - **401 Access token is missing or invalid**.

- **GET** `/api/videos/{videoId}/like/`
  Retrieve the number of likes and dislikes for a specific video.<br>

  Parameters:
  - `videoId` (string): Unique ID of the video.

  - **200 Likes/dislikes count retrieved successfully**:
    ```json
    {
      "likes": 123,
      "dislikes": 45
    }
    ```

  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Video not found**.

- **POST** `/api/videos/{videoId}/like/`
  Create a new like or dislike node.<br>

  Parameters:
  - `videoId` (string): Unique ID of the video.

  Body:
  ```json
  {
    "action": "like" // or "dislike"
  }
  ```

  - **201 Like/dislike added successfully**.
  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Video not found**.

- **GET** `/api/videos/{videoId}/views/`
  Retrieve the number of views for a specific video.<br>

  Parameters:
  - `videoId` (string): Unique ID of the video.

  - **200 Video views retrieved successfully**:
    ```json
    {
      "views": 789
    }
    ```

  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Video not found**.

### Tag

- **GET** `/api/tags/`
  Retrieve a list of all tags for filtering videos.<br>

  - **200 Tags retrieved successfully**:
    ```json
    [
      {
        "id": "string",
        "name": "string"
      }
    ]
    ```

  - **401 Access token is missing or invalid**.

- **GET** `/api/tags/{tagId}/`
  Retrieve detailed information about a specific tag.<br>

  Parameters:
  - `tagId` (string): Unique ID of the tag.

  - **200 Tag details retrieved successfully**:
    ```json
    {
      "id": "string",
      "name": "string",
      "description": "string"
    }
    ```

  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Tag not found**.

- **GET** `/api/videos/{videoId}/tags/`
  Retrieve all tags associated with a specific video.<br>

  Parameters:
  - `videoId` (string): Unique ID of the video.

  - **200 Tags associated with video retrieved successfully**:
    ```json
    [
      {
        "name": "string"
      }
    ]
    ```

  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Video not found**.

### Comment

- **POST** `/api/videos/{videoId}/comments/`
  Add a comment to a specific video.<br>

  Parameters:
  - `videoId` (string): Unique ID of the video.

  Body:
  ```json
  {
    "comment": "string"
  }
  ```

  - **201 Comment added successfully**.
  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Video not found**.

- **GET** `/api/videos/{videoId}/comments/`
  Retrieve all comments for a specific video.<br>

  Parameters:
  - `videoId` (string): Unique ID of the video.

  - **200 Comments retrieved successfully**:
    ```json
    [
      {
        "id": "string",
        "user": "string",
        "comment": "string",
        "timestamp": "string"
      }
    ]
    ```

  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Video not found**.

- **GET** `/api/comments/{commentId}/`
  Retrieve detailed information about a specific comment.<br>

  Parameters:
  - `commentId` (string): Unique ID of the comment.

  - **200 Comment details retrieved successfully**:
    ```json
    {
      "id": "string",
      "user": "string",
      "comment": "string",
      "timestamp": "string"
    }
    ```

  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Comment not found**.

- **DELETE** `/api/comments/{commentId}/`
  Delete a specific comment.<br>

  Parameters:
  - `commentId` (string): Unique ID of the comment.

  - **200 Comment deleted successfully**.
  - **400 Error originating from the client side**.
  - **401 Access token is missing or invalid**.
  - **404 Comment not found**.

### History

- **GET** `/api/users/history/`
  Retrieve the authenticated user's viewing history.<br>

  - **200 History retrieved successfully**:
    ```json
    [
      {
        "videoId": "string",
        "name": "string",
        "viewedAt": "string"
      }
    ]
    ```

  - **401 Access token is missing or invalid**.

## Acknowledgment
We would like to thank our professors Nicolas Hili @hilin, Raquel Oliveira @oliveraq and Jean-Marie Favre @favreje for their teaching, support and monitoring throughout this project.
