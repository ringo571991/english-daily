// Registry of topics that have full lesson content, in road-map order.
// To add a topic: create its file (copy an existing one) and add an import and a list entry below.
import topic45IntroducingMyself from './topic-45-introducing-myself.js';
import topic41HowDoIFeelToday from './topic-41-how-do-i-feel-today.js';
import topic44PleaseThankYouSorry from './topic-44-please-thank-you-sorry.js';
import topic01MyMorningRoutine from './topic-01-my-morning-routine.js';
import topic03MyPersonalHygiene from './topic-03-my-personal-hygiene.js';
import topic04ChoosingMyClothes from './topic-04-choosing-my-clothes.js';
import topic05GettingReadyForSchool from './topic-05-getting-ready-for-school.js';
import topic02GettingReadyForBed from './topic-02-getting-ready-for-bed.js';
import topic23MyFavoriteSubject from './topic-23-my-favorite-subject.js';
import topic24MySchoolLunch from './topic-24-my-school-lunch.js';
import topic37WhatIsTheWeatherLikeToday from './topic-37-what-is-the-weather-like-today.js';
import topic36MyFavoriteSeason from './topic-36-my-favorite-season.js';
import topic28PlayingWithToys from './topic-28-playing-with-toys.js';
import topic27DrawingAndColoring from './topic-27-drawing-and-coloring.js';
import topic30MyFavoriteSport from './topic-30-my-favorite-sport.js';
import topic06CleaningMyRoom from './topic-06-cleaning-my-room.js';
import topic07HelpingMomCleanTheHouse from './topic-07-helping-mom-clean-the-house.js';
import topic08DoingTheLaundry from './topic-08-doing-the-laundry.js';
import topic09WashingTheDishes from './topic-09-washing-the-dishes.js';
import topic10TakingCareOfPlants from './topic-10-taking-care-of-plants.js';
import topic11CookingWithMyMom from './topic-11-cooking-with-my-mom.js';
import topic12WashingAndPreparingVegetables from './topic-12-washing-and-preparing-vegetables.js';
import topic13MakingMyOwnBreakfast from './topic-13-making-my-own-breakfast.js';
import topic14BakingCookiesWithMyFamily from './topic-14-baking-cookies-with-my-family.js';
import topic15DecoratingABirthdayCake from './topic-15-decorating-a-birthday-cake.js';
import topic16PlayingWithMySister from './topic-16-playing-with-my-sister.js';
import topic17TeachingMyLittleSister from './topic-17-teaching-my-little-sister.js';
import topic18HavingDinnerWithMyFamily from './topic-18-having-dinner-with-my-family.js';
import topic19WatchingTvWithMyFamily from './topic-19-watching-tv-with-my-family.js';
import topic20MyFavoriteFamilyActivity from './topic-20-my-favorite-family-activity.js';
import topic21PlayingWithMyFriends from './topic-21-playing-with-my-friends.js';
import topic22PlayingGamesAtSchool from './topic-22-playing-games-at-school.js';
import topic25HelpingMyFriends from './topic-25-helping-my-friends.js';
import topic26ReadingMyFavoriteBooks from './topic-26-reading-my-favorite-books.js';
import topic29SingingAndDancing from './topic-29-singing-and-dancing.js';
import topic38MyLittleGarden from './topic-38-my-little-garden.js';
import topic39TakingCareOfMyPet from './topic-39-taking-care-of-my-pet.js';
import topic40KeepingOurEnvironmentClean from './topic-40-keeping-our-environment-clean.js';
import topic43TalkingToMyTeacher from './topic-43-talking-to-my-teacher.js';
import topic31GoingShoppingWithMom from './topic-31-going-shopping-with-mom.js';
import topic32ADayAtThePark from './topic-32-a-day-at-the-park.js';
import topic33HavingAPicnic from './topic-33-having-a-picnic.js';
import topic34VisitingTheZoo from './topic-34-visiting-the-zoo.js';
import topic35MyLastFamilyTrip from './topic-35-my-last-family-trip.js';
import topic42MyBestBirthdayEver from './topic-42-my-best-birthday-ever.js';
import topic46WhenIGrowUp from './topic-46-when-i-grow-up.js';
import topic47MyDreamHouse from './topic-47-my-dream-house.js';
import topic48APrincessForOneDay from './topic-48-a-princess-for-one-day.js';
import topic49MyPerfectDay from './topic-49-my-perfect-day.js';
import topic50MakeUpMyOwnStory from './topic-50-make-up-my-own-story.js';

const TOPICS = new Map([
  topic45IntroducingMyself,
  topic41HowDoIFeelToday,
  topic44PleaseThankYouSorry,
  topic01MyMorningRoutine,
  topic03MyPersonalHygiene,
  topic04ChoosingMyClothes,
  topic05GettingReadyForSchool,
  topic02GettingReadyForBed,
  topic23MyFavoriteSubject,
  topic24MySchoolLunch,
  topic37WhatIsTheWeatherLikeToday,
  topic36MyFavoriteSeason,
  topic28PlayingWithToys,
  topic27DrawingAndColoring,
  topic30MyFavoriteSport,
  topic06CleaningMyRoom,
  topic07HelpingMomCleanTheHouse,
  topic08DoingTheLaundry,
  topic09WashingTheDishes,
  topic10TakingCareOfPlants,
  topic11CookingWithMyMom,
  topic12WashingAndPreparingVegetables,
  topic13MakingMyOwnBreakfast,
  topic14BakingCookiesWithMyFamily,
  topic15DecoratingABirthdayCake,
  topic16PlayingWithMySister,
  topic17TeachingMyLittleSister,
  topic18HavingDinnerWithMyFamily,
  topic19WatchingTvWithMyFamily,
  topic20MyFavoriteFamilyActivity,
  topic21PlayingWithMyFriends,
  topic22PlayingGamesAtSchool,
  topic25HelpingMyFriends,
  topic26ReadingMyFavoriteBooks,
  topic29SingingAndDancing,
  topic38MyLittleGarden,
  topic39TakingCareOfMyPet,
  topic40KeepingOurEnvironmentClean,
  topic43TalkingToMyTeacher,
  topic31GoingShoppingWithMom,
  topic32ADayAtThePark,
  topic33HavingAPicnic,
  topic34VisitingTheZoo,
  topic35MyLastFamilyTrip,
  topic42MyBestBirthdayEver,
  topic46WhenIGrowUp,
  topic47MyDreamHouse,
  topic48APrincessForOneDay,
  topic49MyPerfectDay,
  topic50MakeUpMyOwnStory,
].map((topic) => [topic.number, topic]));

export const getTopic = (number) => TOPICS.get(number) || null;
export const hasTopic = (number) => TOPICS.has(number);
export const availableTopics = () => [...TOPICS.values()];
