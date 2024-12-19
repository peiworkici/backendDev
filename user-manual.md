# <center> User manual </center>
## Description
**API**:
**Document**: This the user manual guide the user how to use our API, including:
+ Contact: Give the contact information of the developer.
+ API provide


## Contact
If anything not clear or problems meet during using the API after reading the User manual, please contact the developer:<br>
  madou.kone@grenoble-inp.org <br>
  xinpei.han@etu.univ-grenoble-alpes.fr <br>
  carmelle.meli-songuon@grenoble-inp.org <br>

## API provided
### User
+ POST      /register/                          Register a new user.<br>
To use other APIs, the first step is to register yourself. You will be asked to send the Post request together with your firstname, lastname, email, password information.<br>
``` json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "password": "string"
}
```
If you see **201 User add successfully**, it means you register yourself successfully.<br>
If you see **400 Error originating from the client side**, it means your registration failed, the possible reasons are: wrong email format; missing parameters; already exist user with this email address. (Your email address is your identifier.)<br>

+ POST      /login/                             User login, returns a token used for futher request upon successful login.<br>
After successful register, you should login with the email address and the password you used for register.<br>
``` json
{
  "email": "user@example.com",
  "password": "string"
}
```
If you see **200 User logged successfully**, it means you login successfully, and you also should be able to get the response contains your token, which you will use to authenticate yourself when using other APIs needed identify yourself.<br>
If you see **400 Missing parameters: you must specified the email and password**, it means parameters are missing.<br>
If you see **401 Wrong email/password**, it means you entered wrong email/password.<br>

+ GET       /api/users/                         Retrieve a user's profile .<br>
With the token generated after login, you will be able to get your own profile.<br>
If you see **200 User's information return successfully**, you should also have your profile retrived.<br>
``` json
{
  "email": "user@example.com",
  "firstname": "string",
  "lastname": "string"
}
```
+ PUT       /api/users/                         Update a user's profile.<br>
With the token generated after login, you will be able to update your own profile. Please put every parameter even if you only want to change one.<br>
``` json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "password": "string"
}
```
**201	User information updated successfully!**, your profile updated.<br>
**400	Error originating from the client side**, make sure don't miss any parameter and use correct email format.<br>
**401	Access token is missing or invalid**, it means you are using the wrong token or it is invalid.<br>
+ DELETE    /api/users/                         When a user decide to delete his account.<br>
With the token generated after login, you will be able to delete your own profile. 
**200	User Deleted!**,your account is deleted.<br>
**401	Access token is missing or invalid**, it means you are using the wrong token or it is invalid.<br>
	
### Video
+ GET       /api/videos/                        Retrieve a list of all videos id,  with optional query parameters for filtering. <br>
With the token generated after login, you will be able to get the list of all video ids.<br>
searching parameter(all of them are not mandatory):
search(string): The keyword when researching for videos (for instance search with a specific name, description, etc.)<br>
tagName(string): The tag when researching for videos (for instance search with a tag "mathematics")<br>
sort(string): The sorting order (for instance, sort by the most popular)<br>
offset(integer32): Number of elements to skip before starting to collect the result.<br>
limit(integer32): Max number of element to return.<br>

**200	All videos id were successfully retrieved** , should be able to see the video id and name.<br>
``` json
[
  {
    "id": "string",
    "name": "string"
  }
]
```
**401	Access token is missing or invalid**, invalid or wrong token.

+ GET       /api/videos/{videoId}/              Retrieve detailed information about a specific video, including description and comments. <br>
Parameter:
videoId(string): The unique Id of a video. Default value : 42 <br>
**200	The video specified was correctly retrieved**
``` json
{
  "name": "string",
  "description": "string",
  "url": "string",
  "addedAt": "string"
}
```
**400	Error originating from the client side**
**401	Access token is missing or invalid**
**404	Video not found**

+ GET       /api/videos/{tagName}/              Filter videos by specific tag. <br>
+ GET       /api/users/likes/videos/            Get the liked or disliked videos Id by one specific user. <br>
+ GET       /api/videos/{videoId}/like/         Get the number of likes or dislikes of a specific video. <br>
+ POST      /api/videos/{videoId}/like/         Create a new like or dislike node. <br>
+ GET       /api/videos/{videoId}/views/        Get the number of views of a specific video. <br>

### Tag
+ GET       /api/tags/                          Retrieve a list of all tags, which can be used for filtering videos. <br>
+ GET       /api/tags/{tagId}/                  Retrieve detailed information about a specific tag. <br>
+ GET       /api/videos/{videoId}/tags/         Get all the name of the tags associated to a specific video. <br>

### Comment
+ POST      /api/videos/{videoId}/comments/     Add a comment to a specific video (token required). <br>
+ GET       /api/videos/{videoId}/comments/     Get all the comments about a specific video. <br>
+ GET       /api/comments/{commentId}/          Get information about specific comment. <br>
+ DELETE    /api/comments/{commentId}/          Delete a specific comment.<br>
 
### History
+ GET       /api/users/history/                 Get the history of videos of the user authentified by the token bearer.<br>