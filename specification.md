# Specification
## Project overview
**Streaming platform for Educational Purpose**
We want to design a REST/RESTful API for an educational purpose streaming platform. The user can register and sign in, access available videos, save them and comment.
We chose this project firstly because we are interested about improving education. Additionally, we want to implement a system for adding small pinpoints(remiders, notes, etc.) to a specific moment in a video, as we noticed that this feature is often missing. However, due to the time constraints, we may not be able to complete it during this project phase. We hope to continue working on it afterward.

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
  + Register: The user should be able to register, sign in using email and password.
  + Profile manage: The user should be able to edit their profile like name,family name.

- Interact with video:
  + The user should be able to search for videos by name, keywords (tags), popularity or recent publish. The user can then check the video identifier, name and description and comments associated.
  + The user should be able to download videos.
  + The user can write comments on a video
  + The user should be able to like or dislike the video.

- Personalize:
  + The user can view video watch (or seach) history.
  + The user  can save the video into the folder.(**if time permits**)
  + The user can take screenshot within the platform and the screenshot is organized by the order of time. (**if time permits**)
  + The user can make pinpoint that he/she think important during the time length of the video. (**if time permits**)

#### NB: In our case we consider that search for a specific video is consider as watch that video.

### Administrator:
- User management:
  + The admin should be able to create and delete users.
  + The admin should be able to update the user profiles.

- Video management:
  + The admin can put, update or delete a video to the system.
  + The admin can delete comments of the video.

The corresponding Use Case diagram is showed below:
![Use case diagram](ngs_usecase_diagram.png)

And the corresponding class diagram and description are:

![Class diagram](ngs_class_diagram.jpeg)
Our API contains the following information: User,  Video, Comment, History, Tag.

User: A user can register and then search videos, leave comments or like videos. The user has an email, a password, a firstName and a lastName.

Video: The system has many videos. Each video has a name, description, number of likes and dislike, URL and number of viewed times.

Comment: The user can leave comments, each comment has a content, and correspond to a specific video.

Tag: Each video has zero to more Tags which can be used to search and classify for the video. For example a tag can be 'Physics', 'Beginners'.

User can watch videos and at a specific time. This will constitute de history of the user.
User can like or dislike videos.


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
