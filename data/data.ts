// export interface Person {
//     id: string;
//     name: string;
//     type: "martyr" | "injured";
//     photo?: string;
//     division: string;
//     district: string;
//     union: string;
//     age: number;
//     gender: "male" | "female";
//     profession: string;
//     story: string;
//     coordinates: [number, number];
//     verified: boolean;
//     familyUpdate?: string;
//     donationReceived?: number;
//     donationGoal?: number;
//     recoveryUpdates?: Array<{
//       date: string;
//       update: string;
//     }>;
//     supportCount: number;
//     witnessStories: Array<{
//       id: string;
//       story: string;
//       anonymous: boolean;
//       author?: string;
//       approved: boolean;
//       date: string;
//     }>;
//     questions: Array<{
//       id: string;
//       question: string;
//       answer?: string;
//       anonymous: boolean;
//       author?: string;
//       status: "pending" | "answered";
//       date: string;
//     }>;
//   }

//   // Mock data
//   export const mockData: Person[] = [
//     {
//       id: "1",
//       name: "Abu Sayed",
//       type: "martyr",
//       photo: "/placeholder.svg?height=200&width=200",
//       division: "Dhaka",
//       district: "Dhaka",
//       union: "Ramna",
//       age: 25,
//       gender: "male",
//       profession: "Student",
//       story:
//         "Abu Sayed was a brave student who stood for justice during the July uprising. His sacrifice will never be forgotten.",
//       coordinates: [23.7465, 90.3763],
//       verified: true,
//       familyUpdate:
//         "His family is receiving support from the community. His mother says his sacrifice gives her strength to continue.",
//       supportCount: 1247,
//       witnessStories: [
//         {
//           id: "1",
//           story:
//             "I was there when Abu Sayed made his final stand. His courage inspired us all.",
//           anonymous: false,
//           author: "Rahman Ahmed",
//           approved: true,
//           date: "2024-08-15",
//         },
//       ],
//       questions: [
//         {
//           id: "1",
//           question: "How can we support his family?",
//           answer:
//             "The family has requested privacy but appreciates prayers and remembrance.",
//           anonymous: true,
//           status: "answered",
//           date: "2024-08-20",
//         },
//       ],
//     },
//     {
//       id: "2",
//       name: "Fatima Khatun",
//       type: "injured",
//       photo: "/placeholder.svg?height=200&width=200",
//       division: "Chittagong",
//       district: "Chittagong",
//       union: "Panchlaish",
//       age: 22,
//       gender: "female",
//       profession: "Teacher",
//       story:
//         "Fatima was injured while helping other protesters. She continues to recover with determination.",
//       coordinates: [22.3569, 91.7832],
//       verified: true,
//       donationReceived: 75000,
//       donationGoal: 150000,
//       recoveryUpdates: [
//         {
//           date: "2024-11-01",
//           update:
//             "Physical therapy is going well. Able to walk short distances now.",
//         },
//         {
//           date: "2024-10-15",
//           update: "Surgery was successful. Beginning rehabilitation process.",
//         },
//       ],
//       supportCount: 892,
//       witnessStories: [],
//       questions: [
//         {
//           id: "2",
//           question: "What type of medical support does she need?",
//           anonymous: true,
//           status: "pending",
//           date: "2024-11-20",
//         },
//       ],
//     },
//     {
//       id: "3",
//       name: "Mohammad Karim",
//       type: "martyr",
//       division: "Sylhet",
//       district: "Sylhet",
//       union: "Shahporan",
//       age: 28,
//       gender: "male",
//       profession: "Worker",
//       story:
//         "Mohammad was a factory worker who joined the movement for a better future for his children.",
//       coordinates: [24.8949, 91.8687],
//       verified: false,
//       familyUpdate:
//         "Family is struggling financially. Community support is needed.",
//       supportCount: 634,
//       witnessStories: [],
//       questions: [],
//     },
//   ];

export interface Person {
  id: string;
  name: string;
  type: "martyr" | "injured";
  photo?: string;
  division: string;
  district: string;
  union: string;
  age: number;
  gender: "male" | "female";
  profession: string;
  story: string;
  coordinates: [number, number];
  verified: boolean;
  familyUpdate?: string;
  donationReceived?: number;
  donationGoal?: number;
  recoveryUpdates?: Array<{
    date: string;
    update: string;
  }>;
  supportCount: number;
  witnessStories: Array<{
    id: string;
    story: string;
    anonymous: boolean;
    author?: string;
    approved: boolean;
    date: string;
  }>;
  questions: Array<{
    id: string;
    question: string;
    answer?: string;
    anonymous: boolean;
    author?: string;
    status: "pending" | "answered";
    date: string;
  }>;
}

// Mock data
export const mockData: Person[] = [
  {
    id: "1",
    name: "Abu Sayed",
    type: "martyr",
    photo: "/placeholder.svg?height=200&width=200",
    division: "Dhaka",
    district: "Dhaka",
    union: "Ramna",
    age: 25,
    gender: "male",
    profession: "Student",
    story:
      "Abu Sayed was a brave student who stood for justice during the July uprising. His sacrifice will never be forgotten.",
    coordinates: [23.7465, 90.3763],
    verified: true,
    familyUpdate:
      "His family is receiving support from the community. His mother says his sacrifice gives her strength to continue.",
    supportCount: 1247,
    witnessStories: [
      {
        id: "1",
        story:
          "I was there when Abu Sayed made his final stand. His courage inspired us all.",
        anonymous: false,
        author: "Rahman Ahmed",
        approved: true,
        date: "2024-08-15",
      },
    ],
    questions: [
      {
        id: "1",
        question: "How can we support his family?",
        answer:
          "The family has requested privacy but appreciates prayers and remembrance.",
        anonymous: true,
        status: "answered",
        date: "2024-08-20",
      },
    ],
  },
  {
    id: "2",
    name: "Fatima Khatun",
    type: "injured",
    photo: "/placeholder.svg?height=200&width=200",
    division: "Chittagong",
    district: "Chittagong",
    union: "Panchlaish",
    age: 22,
    gender: "female",
    profession: "Teacher",
    story:
      "Fatima was injured while helping other protesters. She continues to recover with determination.",
    coordinates: [22.3569, 91.7832],
    verified: true,
    donationReceived: 75000,
    donationGoal: 150000,
    recoveryUpdates: [
      {
        date: "2024-11-01",
        update:
          "Physical therapy is going well. Able to walk short distances now.",
      },
      {
        date: "2024-10-15",
        update: "Surgery was successful. Beginning rehabilitation process.",
      },
    ],
    supportCount: 892,
    witnessStories: [],
    questions: [
      {
        id: "2",
        question: "What type of medical support does she need?",
        anonymous: true,
        status: "pending",
        date: "2024-11-20",
      },
    ],
  },
  {
    id: "3",
    name: "Mohammad Karim",
    type: "martyr",
    division: "Sylhet",
    district: "Sylhet",
    union: "Shahporan",
    age: 28,
    gender: "male",
    profession: "Worker",
    story:
      "Mohammad was a factory worker who joined the movement for a better future for his children.",
    coordinates: [24.8949, 91.8687],
    verified: false,
    familyUpdate:
      "Family is struggling financially. Community support is needed.",
    supportCount: 634,
    witnessStories: [],
    questions: [],
  },
  {
    id: "4",
    name: "Rashida Begum",
    type: "injured",
    division: "Rajshahi",
    district: "Rajshahi",
    union: "Boalia",
    age: 30,
    gender: "female",
    profession: "Nurse",
    story:
      "Rashida was providing medical aid to protesters when she was injured. Her dedication to helping others continues.",
    coordinates: [24.3745, 88.6042],
    verified: true,
    donationReceived: 45000,
    donationGoal: 100000,
    recoveryUpdates: [
      {
        date: "2024-11-15",
        update:
          "Recovering well from surgery. Expected to return to work next month.",
      },
    ],
    supportCount: 567,
    witnessStories: [],
    questions: [],
  },
  {
    id: "5",
    name: "Aminul Islam",
    type: "martyr",
    division: "Khulna",
    district: "Khulna",
    union: "Khalishpur",
    age: 24,
    gender: "male",
    profession: "Rickshaw Puller",
    story:
      "Aminul joined the protests hoping for a better future for working people like himself.",
    coordinates: [22.8456, 89.5403],
    verified: true,
    familyUpdate:
      "His wife and two young children are being supported by the local community.",
    supportCount: 823,
    witnessStories: [
      {
        id: "2",
        story:
          "Aminul was always helping others. He gave his life for justice.",
        anonymous: true,
        approved: true,
        date: "2024-09-01",
      },
    ],
    questions: [],
  },
];
