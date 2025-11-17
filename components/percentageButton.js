import { StyleSheet } from "react-native";
import TextButton from "./TextButton";

export default function PercentageButton(props) {
  return (
    <TextButton
      title={props.percentage + "%"} 
      buttonStyle={{
        backgroundColor: 'lightgreen',
        borderColor: 'lightgreen',
      }}
        onTab={() => props.onTab()}
      />
  );
}