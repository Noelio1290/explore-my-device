import { useFocusEffect } from '@react-navigation/native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useCallback, useState } from 'react';
import { BackHandler, Button, Pressable, Text, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (showCamera) {
          setShowCamera(false);
          return true;
        }
        return false;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [showCamera])
  );

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <Button title="Dar permiso" onPress={requestPermission} />
      </View>
    );
  }

  if (showCamera) {
    return (
      <View style={{ flex: 1 }}>
        <CameraView style={{ flex: 1 }} />
        <Pressable
          style={{
            position: 'absolute',
            bottom: 30,
            left: 30,
            right: 30,
            backgroundColor: '#FF6B6B',
            padding: 12,
            borderRadius: 8,
            alignItems: 'center',
          }}
          onPress={() => setShowCamera(false)}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Cerrar Cámara</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Abrir Cámara" onPress={() => setShowCamera(true)} />
    </View>
  );
}