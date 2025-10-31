import { User } from "../data/mockUsers";
import { Message } from "../types";

// This function should simulate a "message stream".
// It should call onMessage with a new random message
// from the provided users every 2–5 seconds.
export function createMessageStream(users: User[]) {
  return (onMessage: (msg: Message) => void) => {
    let random = Math.floor(Math.random() * users.length);

    const randomUser = users[random];

    const randomMes = {
      id: Date.now().toString(),
      user: randomUser,
      text: `hii i am ${randomUser.name}`,
      timestamp: Date.now(),
    };

    function randomtime() {
      let arr = [2, 3, 4, 5]; //

      let val = arr[Math.floor(Math.random() * 4)];
      return val;
    }
    let isActive = true;
    // TODO: Implement the stream function
    let timeout = randomtime() * 1000;

    let id = setTimeout(() => {
      let msg = randomMes;
    }, timeout);

    return;
    return () => {
      isActive = false;
    };
  };
}
