# Specification
## Project overview
**Streaming platform for Educational Purpose**
We want to design a REST/RESTful API for an educational purpose streaming platform. The user can register and sign in, access available videos, save them and comment.
We chose this project firstly because we are interested about improving education. Additionally, we want to implement a system for adding small pinpoints(remiders, notes, etc.) to a specific moment in a vidéo, as we noticed that this feature is often missing. However, due to the time constraints, we may not be able to complete it during this project phase. We hope to continue working on it afterward.

## Objective
- Learn the processes of an API development flow, in particular for REST/RESTful APIs.
- Use git for the development.
- Deliver the system API with quality.
- Learn how to CI|CD.
- Learn how to cooperate in a team doing development.

## Target audience
Users who wants to learn courses through video, as well as other developers who wants to use the API.

## Scope
Our API is designed for basic management features such as retrieving videos, saving videos, commenting, adding pinpoints, or allowing administrators to upload new videos to the platform. Features such as real-time streaming or content recommendation are not include.


## Functional requirement
### User:
- User setting:
  + Register: The user should be able to register, sign in using email.
  + Profile manage: The user should be able to create and edit their profile like name,family name.

- Interact with video:
  + The user should be able to search for videos by name, keywords (tags), or popularity. The user can then check the video name and description and comments.
  + The user should be able to can download videos.
  + The user can write comments to video and like or dislike the video.

- Personalize:
  + The user can view video watch (or seach) history.
  + The user  can save the video into the folder.(**if time permits**)
  + The user can take screenshot within the platform and the screenshot is organized by the order of time. (**if time permits**)
  + The user can make pinpoint that he/she think important during the time length of the video. (**if time permits**)

### Administrator:
- User management:
  + The admin should be able to create and delete users.
  + The admin should be able to update the user profiles.

- Video management:
  + The admin can put, update or delete a video to the system.
  + The admin can delete comments of the video.

The corresponding Use Case diagram is showed below:
![Use case diagram](NGS-usecase-diagram.jpeg)

And the corresponding class diagram and description are:

![Class diagram](NGS-class-diagram.jpeg)
Our API contains the following information: Person, User, Admin,  Video, Comment, History, Tag.
Person: A person has a Pid, Accountname, Password, RoleId and . A person can either be a user or an administrator. The id should be unique.

User: A user can register and then search videos and leave comments. The user has a name, family name, gender.

Admin:The administrator can manage the system. An administrator can add or delete or update videos. And can also manage the users by adding or deleting or updating user information. The administrator can delete comments.

Video: The system has many videos. Each video has an id(unique), name, description, number of likes and dislike, URL and number of viewed times.

Comment:The user can leave comments, each comment has an id, content, and corresponding Videoid and userid.

History: Here store the watch history. Hid, Vid, Uid and time of generated.

Tag: Each video has zero to more Tags which can be used to search and classify for the video. For example a tag can be 'Physics', 'Beginners'.

## Non-functional requirement
1. Usability: The endpoints of the API should follow RESTful convention for ease of use.
2. The user account safety is not concerned in this project.
3. The reaction time is not promised.
4. The system scalibity under heavy user traffic is not considered.

## Constraint
- Time constraint: Limited delivery time. Even though is a team work by 3. There are other projects from the semester, so the fully delivery is not promised.
- Resource constraint: Since this project is a practical work for learning purpose. We don't have a huge amount of videos for supporting the system.

## Delivery
- System specification and analysis;
- OpenAPI specification;
- Test suites
- Pipeline
- SonarQube report
- Docker image
- User/Developer guides
- Scource code
