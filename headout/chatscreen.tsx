import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, FlatList } from "react-native";
import { Message } from "../types";

export const ChatScreen = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      user: { name: "alex", id: "1" },
      text: "hello ",
      timestamp: 1234,
    },
    {
      id: "2",

      user: { name: "alex", id: "2" },
      text: "hello ",
      timestamp: 1234,
    },
    {
      id: "3",
      user: { name: "alex", id: "3" },

      text: "hello ",
      timestamp: 1234,
    },
    {
      id: "4",
      user: { name: "alex", id: "4" },
      text: "hello ",
      timestamp: 1234,
    },
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    // TODO: Subscribe to message stream
  }, []);

  // TODO: implement handleSend function

  function renterItems(item) {
    console.log(item);

    return <Text> {item.user.name} </Text>;
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renterItems(item)}
      />
      <Text>- Render scrollable messages</Text>
      <Text>- Render input box and send button</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
