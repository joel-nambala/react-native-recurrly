import { Text, View } from 'react-native';
import { styled } from 'nativewind';
import { SafeAreaView as RnSaveAreaView } from 'react-native-safe-area-context';

const SafeAreaView = styled(RnSaveAreaView);

const Settings = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>Settings</Text>
    </SafeAreaView>
  );
};

export default Settings;
