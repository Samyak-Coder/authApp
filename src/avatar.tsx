//This file is generated with Chat GPT

import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

export default function AvatarRing({link}) {
  const size = 220;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2.3;
  const circumference = 2 * Math.PI * radius;

  return (
    <View style={styles.container}>
      {/* SVG Rings made with Chat GPT */}
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        
        {/* Purple Ring */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#a970ff"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={`${circumference * 0.7} ${circumference}`}
          strokeLinecap="round"
          rotation={-40}
          origin={`${size / 2}, ${size / 2}`}
        />

        {/* Pink Ring */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius - 20}
          stroke="#ff3ad4"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={`${circumference * 0.55} ${circumference}`}
          strokeLinecap="round"
          rotation={40}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>

      {/* Profile Image */}
      <Image
        source={{
          uri: `${link}`,
        }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: 100,
  height: 100,
  borderRadius: 50,
  },
});