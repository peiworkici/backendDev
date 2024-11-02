# Specification
## Project overview
**Streaming platform for Educational Purpose**
We want to design the api for an educational purpose streaming platform, the user can register and sign in and watch videos on it. 

## Objective
- Learn the processes of an API development flow.
- Use git for the development.
- Deliver the system API with quality.
- Learn how to CI|CD.
- Learn how to cooperate in a team doing development.

## Target audience
Users who wants to learn courses through video. 

## Functional requirement
#### User:
- User setting:
  + Register: The user should be able to register, sign in using email.
  + Profile manage: The user should be able to create and edit their profile like name,family name.

- Video query:
  + The user should be able to search for videos by type video names, and the user can check the video name and description and comments.
  + The user should be able to watch the video.

- Leave comment:
  + The user can write comments to video and like or dislike the video.

- Personalize:
  + The user can see the history.
  + The user  can save the video into the folder.(**not sure if to keep this one**)
  + The user can take screenshot inside the website and the screenshot is organized by the order of time. (**if time permits**)
  + The user can make pinpoint that he/she think important during the time length of the video (**if time permits**)

#### Administrator:
- User management:
  + The admin should be able to create and delete users.
  + The admin should be able to update the user profiles.

- Comment management:
  + The admin can delete comments.

- Video management:
  + The admin can put, update or delete a video to the system.

### UML
![Class diagram]

## Non-functional requirement
1.The user account safety is not concerned in this project.
2.The reaction time is not promised.
3.The system scalibity under heavy user traffic is not considered.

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