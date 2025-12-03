import React from "react";
import { View, Text } from "react-native";
import Styles from "./Styles";
import { BatLogo } from "../../BatLogo/BatLogo";
import { BatTextInput } from "../../BatTextInput/BatTextInput";
import { BatButton } from "../../BatButton/BatButton";
import { StatusBar } from "expo-status-bar";
export default function Home() {
  return (
    <View style={Styles.Appcontainer}>

      <View style={Styles.logoContainer}>
        <BatLogo />
      </View>

      <View style={Styles.inputContainer}>        
        <BatButton />
      </View>

      <StatusBar style="light"></StatusBar>
    </View>
  );
}

