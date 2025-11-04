export const posts = [
  {
    id: 1,
    user: "Mark Stephens",
    time: "36 minutes ago",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    type: "text" as const,
    comments: [
      { id: 1, user: "María Gómez", time: "2 hours ago" },
      { id: 2, user: "Carlos López", time: "3 hours ago" },
    ],
  },
  {
    id: 2,
    user: "Lucas Todd",
    time: "2 hours ago",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    type: "image" as const,
    image:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400&h=250&fit=crop",
    comments: [
      { id: 1, user: "Ana Torres", time: "1 hour ago" },
      { id: 2, user: "Pedro Ruiz", time: "2 hours ago" },
      { id: 3, user: "Laura Martín", time: "3 hours ago" },
    ],
  },
  {
    id: 3,
    user: "Sarah Connor",
    time: "4 hours ago",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    type: "youtube" as const,
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=250&fit=crop",
    comments: [
      { id: 1, user: "Miguel Ángel", time: "30 minutes ago" },
      { id: 2, user: "Sofía García", time: "1 hour ago" },
      { id: 3, user: "David Pérez", time: "2 hours ago" },
      { id: 4, user: "Elena Fernández", time: "3 hours ago" },
    ],
  },
  {
    id: 4,
    user: "John Doe",
    time: "5 hours ago",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    type: "text" as const,
    comments: [],
  },
];
