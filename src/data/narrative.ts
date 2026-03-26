import type { NarrativeStep } from "../types";

export const JAN6_NARRATIVE: NarrativeStep[] = [
  {
    eventId: "rally-begins",
    cameraPosition: {
      lat: 38.8925,
      lng: -77.0375,
      altitude: 800,
      heading: 45,
      pitch: -30,
    },
    transitionDuration: 4,
    narration:
      "On the morning of January 6th, 2021, tens of thousands gathered on the Ellipse south of the White House for a rally that would set the day's events in motion.",
    pauseDuration: 8,
  },
  {
    eventId: "march-to-capitol",
    cameraPosition: {
      lat: 38.893,
      lng: -77.025,
      altitude: 1200,
      heading: 90,
      pitch: -35,
    },
    transitionDuration: 5,
    narration:
      "At noon, Trump urged the crowd to \"march to the Capitol.\" Thousands began moving east along Pennsylvania Avenue and the National Mall toward the Capitol building, 1.5 miles away.",
    pauseDuration: 10,
  },
  {
    eventId: "outer-perimeter-west",
    cameraPosition: {
      lat: 38.8888,
      lng: -77.0135,
      altitude: 400,
      heading: 70,
      pitch: -25,
    },
    transitionDuration: 4,
    narration:
      "By 12:53 PM, the first major breach occurred on the west side of the Capitol. Police lines were overwhelmed as crowd-control barriers were torn down.",
    pauseDuration: 8,
  },
  {
    eventId: "joint-session-convenes",
    cameraPosition: {
      lat: 38.8899,
      lng: -77.009,
      altitude: 300,
      heading: 0,
      pitch: -20,
    },
    transitionDuration: 3,
    narration:
      "Inside the Capitol, Congress had just convened the joint session to certify the 2020 election results. They were unaware of the scale of what was unfolding outside.",
    pauseDuration: 8,
  },
  {
    eventId: "capitol-building-breached",
    cameraPosition: {
      lat: 38.8891,
      lng: -77.0132,
      altitude: 200,
      heading: 60,
      pitch: -15,
    },
    transitionDuration: 4,
    narration:
      "At 2:11 PM, rioters breached the Capitol building itself on the west side. Windows were smashed and doors forced open. This was the first unauthorized entry into the building.",
    pauseDuration: 10,
  },
  {
    eventId: "senate-evacuated",
    cameraPosition: {
      lat: 38.8901,
      lng: -77.0089,
      altitude: 250,
      heading: 180,
      pitch: -20,
    },
    transitionDuration: 3,
    narration:
      "Two minutes later, the Senate chamber was evacuated. Senators and staff were rushed through underground tunnels to secure locations as rioters entered the building.",
    pauseDuration: 8,
  },
  {
    eventId: "babbitt-shot",
    cameraPosition: {
      lat: 38.8896,
      lng: -77.0108,
      altitude: 150,
      heading: 270,
      pitch: -10,
    },
    transitionDuration: 3,
    narration:
      "At 2:44 PM, Ashli Babbitt was fatally shot by a Capitol Police officer as she attempted to climb through a broken window into the Speaker's Lobby, where members were still being evacuated.",
    pauseDuration: 10,
  },
  {
    eventId: "capitol-cleared",
    cameraPosition: {
      lat: 38.8897,
      lng: -77.0091,
      altitude: 600,
      heading: 0,
      pitch: -30,
    },
    transitionDuration: 5,
    narration:
      "By 5:34 PM, law enforcement had cleared the Capitol building. Over 140 officers were injured during the siege. The building was secured and the damage assessment began.",
    pauseDuration: 8,
  },
  {
    eventId: "senate-reconvenes",
    cameraPosition: {
      lat: 38.8899,
      lng: -77.009,
      altitude: 400,
      heading: 0,
      pitch: -25,
    },
    transitionDuration: 4,
    narration:
      "At 8:06 PM, the Senate reconvened. Vice President Pence opened with \"Let's get back to work.\" The certification of the Electoral College results was completed in the early hours of January 7th.",
    pauseDuration: 12,
  },
];
