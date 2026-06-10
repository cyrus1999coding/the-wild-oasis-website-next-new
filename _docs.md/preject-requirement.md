# Project Requirements

`Features, Categories` :

| #   | Description                                                                                                                                                                                              | Catergory      |
| :-- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------- |
| 1   | Users of the app are ptential guests and actual guests                                                                                                                                                   | About          |
| 2   | Guests should be able to learn all about the wild oasis Hotel                                                                                                                                            | About          |
| 3   | Guests should be able to get information about each cabin and see booked dates                                                                                                                           | Cabins         |
| 4   | Guest should filter cabins ny their maximum guest capacity                                                                                                                                               | Cabins         |
| 5   | Guest should be able to reserve a cabin for a certain data range                                                                                                                                         | Reservations   |
| 6   | Payments are not online. will be ,ade at the property upon arrival. therefore new reservation should be set to `unconfirmed` (booked but not yet checked in )                                            | Reservations   |
| 7   | Guests should be able to view all their past and future reservations                                                                                                                                     | Reservations   |
| 8   | Guests should be able to update or delete a reservation                                                                                                                                                  | Reservations   |
| 9   | Guests should be able sign up and log in before they can reserve a cabin and perform any operation ( delete or update ) reservation                                                                      | Authentication |
| 10  | On sign up, each guest should get a profile in the DB                                                                                                                                                    | Authentication |
| 11  | Guests should be able to set and update basic data about their profile to make check-in at the hotel faster ( if the hotel already has some data like the national ID or what country they coming from ) | Profile        |

`Features, Pages` :

| #   | Feature Categories | Necessary Pages   | Route                      |
| :-- | :----------------- | :---------------- | :------------------------- |
| 1   |                    | Homepage          | /                          |
| 2   | About              | About page        | /about                     |
| 3.1 | Cabins             | Cabin overview    | /cabins/                   |
| 3.2 | Cabins             | Cabin detail      | /cabins/:cabinId           |
| 4.1 | Reservations       |                   | /cabins/:cabinId           |
| 4.2 | Reservations       | Reservation List  | /account/reservations      |
| 4.3 | Reservations       | Edit reservations | /account/reservations/edit |
| 5   | Profile            | Update profile    | /account/profile           |

`Technology Decisions` :

| #                   | name        | Description                                                                                                                                                  |
| :------------------ | :---------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework           | Next.js     | Handling Routing, SSR, data fetching and even remote state management ( in a way ...) therefore replacing many tools we had to incluude before               |
| Ui state management | Context API | we might still need global UI state in a Next.js app, we can use the Context API, `Redux`,`Zustand`, or any other solutions. in this case the Context API will be enough |
|DB /API  |Supabase | We'll use the data and API we already built in the first Wild Oasis project|
|Styling| tialwindcss| Modern way of writing css|