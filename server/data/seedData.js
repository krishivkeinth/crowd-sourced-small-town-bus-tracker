
export const buses = [
  {
    busCode: "BUS-CK",
    registrationNumber: "PB-10-AB-1010",
    routeCode: "R001"
  },
  {
    busCode: "BUS-KR",
    registrationNumber: "PB-10-CD-2020",
    routeCode: "R002"
  }
];

export const routes = [
  {
    routeCode: "R001",
    name: "Kurali To Chandigarh",
    assignedBus: "BUS-CK",
    stops: [
      {
        stopId: "R001-S1",
        name: "Kurali",
        sequence: 1,
        scheduledTime: "10:00"
      },
      {
        stopId: "R001-S2",
        name: "RBU",
        sequence: 2,
        scheduledTime: "10:10"
      },
      {
        stopId: "R001-S3",
        name: "Kharar",
        sequence: 3,
        scheduledTime: "10:20"
      },
      {
        stopId: "R001-S4",
        name: "Chandigarh",
        sequence: 4,
        scheduledTime: "10:30"
      }
    ]
  },
  {
    routeCode: "R002",
    name: "Kurali To Ropar",
    assignedBus: "BUS-KR",
    stops: [
      {
        stopId: "R002-S1",
        name: "Kurali",
        sequence: 1,
        scheduledTime: "10:15"
      },
      {
        stopId: "R002-S2",
        name: "Singh",
        sequence: 2,
        scheduledTime: "10:25"
      },
      {
        stopId: "R002-S3",
        name: "Toll Plaza",
        sequence: 3,
        scheduledTime: "10:35"
      },
      {
        stopId: "R002-S4",
        name: "Ropar",
        sequence: 4,
        scheduledTime: "10:45"
      }
    ]
  }
];
