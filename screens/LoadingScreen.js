import React, { useEffect, useRef } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Animated, Easing, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const LoadingScreen = ({ navigation }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // CRÉER 80 BULLES !!! 🎉
  const bubbles = Array.from({ length: 120 }, () => ({
    x: useRef(new Animated.Value(Math.random() * width)).current,
    y: useRef(new Animated.Value(Math.random() * height)).current,
    scale: useRef(new Animated.Value(0)).current,
    opacity: useRef(new Animated.Value(0)).current,
    vx: (Math.random() - 0.5) * 5, // Vitesse plus rapide
    vy: (Math.random() - 0.5) * 5,
  }));

  // PALETTE DE COULEURS GIGANTESQUE 🌈
  const bubbleColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA', '#F1948A', '#D7BDE2', '#F9E79F', '#ABEBC6',
    '#E8DAEF', '#FAD7A0', '#AED6F1', '#F5B7B1', '#A9DFBF', '#D2B4DE', '#A3E4D7', '#FF9FF3',
    '#54A0FF', '#00D2D3', '#FF9F43', '#10AC84', '#EE5A24', '#0984E3', '#00B894', '#FD79A8',
    '#6C5CE7', '#A29BFE', '#DFE6E9', '#B2BEC3', '#636E72', '#FF5252', '#FF4081', '#E040FB',
    '#7C4DFF', '#536DFE', '#448AFF', '#40C4FF', '#18FFFF', '#64FFDA', '#69F0AE', '#B2FF59',
    '#EEFF41', '#FFFF00', '#FFD740', '#FFAB40', '#FF6E40', '#4DB6AC', '#AED581', '#DCE775',
    '#FFF176', '#FFD54F', '#FFB74D', '#FF8A65', '#A1887F', '#90A4AE', '#80DEEA', '#CE93D8',
    '#F48FB1', '#9FA8DA', '#81C784', '#E6EE9C', '#FFCC80', '#FFAB91', '#BCAAA4', '#B0BEC5',
    '#80CBC4', '#EF9A9A', '#C5E1A5', '#FFE082', '#FFAB40', '#FF8A80', '#82B1FF', '#B388FF',
    '#EA80FC', '#B9F6CA', '#CCFF90', '#FFFF8D', '#FFD180', '#FF9E80'
  ];

  // Tailles variées de TRÈS petites à grandes
  const bubbleSizes = Array.from({ length: 120 }, () => 10 + Math.random() * 70);
  useEffect(() => {
    // Animation du logo
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.elastic(1.2),
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // APPARITION MASSIVE DES BULLES
    bubbles.forEach((bubble, index) => {
      Animated.sequence([
        Animated.delay(index * 30), // Apparition TRÈS rapide
        Animated.parallel([
          Animated.timing(bubble.scale, {
            toValue: 0.8 + Math.random() * 0.4, // Scale varié
            duration: 600 + Math.random() * 400,
            easing: Easing.out(Easing.circle),
            useNativeDriver: true,
          }),
          Animated.timing(bubble.opacity, {
            toValue: 0.6 + Math.random() * 0.4,
            duration: 500 + Math.random() * 300,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    });

    // MOUVEMENT CONTINU DES BULLES
    const moveBubbles = () => {
      bubbles.forEach(bubble => {
        const currentX = bubble.x._value;
        const currentY = bubble.y._value;
        
        let newX = currentX + bubble.vx;
        let newY = currentY + bubble.vy;

        // Rebonds sur les bords
        if (newX <= -50 || newX >= width + 50) {
          bubble.vx *= -0.9;
          newX = Math.max(-50, Math.min(width + 50, newX));
        }
        if (newY <= -50 || newY >= height + 50) {
          bubble.vy *= -0.9;
          newY = Math.max(-50, Math.min(height + 50, newY));
        }

        // Variation aléatoire de direction pour un mouvement organique
        if (Math.random() < 0.05) {
          bubble.vx += (Math.random() - 0.5) * 0.8;
          bubble.vy += (Math.random() - 0.5) * 0.8;
        }

        // Légère gravité/fluctuation
        bubble.vy += 0.02;

        // Limiter la vitesse maximale
        const maxSpeed = 8;
        const speed = Math.sqrt(bubble.vx * bubble.vx + bubble.vy * bubble.vy);
        if (speed > maxSpeed) {
          bubble.vx = (bubble.vx / speed) * maxSpeed;
          bubble.vy = (bubble.vy / speed) * maxSpeed;
        }

        bubble.x.setValue(newX);
        bubble.y.setValue(newY);
      });

      requestAnimationFrame(moveBubbles);
    };

    // Démarrer l'animation de mouvement
    const animationId = requestAnimationFrame(moveBubbles);

    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 4000);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animationId);
    };
  }, [navigation, scaleAnim, fadeAnim, bubbles]);

  return (
    <View style={styles.container}>
      {/* VAGUE MASSIVE DE BULLES 🌊 */}
      {bubbles.map((bubble, index) => (
        <Animated.View 
          key={index}
          style={[
            styles.bubble,
            {
              width: bubbleSizes[index],
              height: bubbleSizes[index],
              backgroundColor: bubbleColors[index % bubbleColors.length],
              transform: [
                { translateX: bubble.x },
                { translateY: bubble.y },
                { scale: bubble.scale }
              ],
              opacity: bubble.opacity,
              shadowColor: bubbleColors[index % bubbleColors.length],
            }
          ]} 
        />
      ))}

      {/* Overlay pour mieux voir le logo */}
      <View style={styles.overlay} />

      {/* Logo principal - BIEN VISIBLE */}
      <Animated.View 
        style={[
          styles.logoContainer,
          {
            transform: [{ scale: scaleAnim }],
            opacity: fadeAnim,
          }
        ]}
      >
        <View style={styles.logoBackground}>
          <Text style={styles.logoIcon}>📝</Text>
        </View>
        <Text style={styles.title}>MyNotes</Text>
        <Text style={styles.subtitle}>Tempête de créativité! 🌪️</Text>
      </Animated.View>

      <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      
      <Animated.Text style={[styles.loadingText, { opacity: fadeAnim }]}>
        {bubbles.length} bulles de bonheur chargées! ✨
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1b2a', // Fond bleu très foncé pour faire ressortir les couleurs
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Overlay plus foncé
    zIndex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
    zIndex: 10,
  },
  logoBackground: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 5,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 15,
  },
  logoIcon: {
    fontSize: 80,
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 15,
  },
  title: {
    fontSize: 46,
    color: '#fff',
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 15,
    marginBottom: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 20,
    color: 'rgba(255, 255, 255, 0.95)',
    fontStyle: 'italic',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
    textAlign: 'center',
  },
  loader: {
    marginTop: 35,
    zIndex: 10,
    transform: [{ scale: 1.3 }],
  },
  loadingText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 18,
    marginTop: 20,
    zIndex: 10,
    fontStyle: 'italic',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    textAlign: 'center',
  },
  bubble: {
    position: 'absolute',
    borderRadius: 100, // Parfaitement rond
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 20,
    elevation: 15,
    zIndex: 2,
  },
});

export default LoadingScreen;