import { Text, View } from "react-native";

export default function IndexScreen() {
	return (
		<View className="flex-1 items-center justify-center bg-blue-50 mt-40">
			<Text className="text-2xl font-bold text-blue-600 mb-4">Welcome to NativeWind!</Text>
			<Text className="text-gray-600 text-center px-4 text-9xl text">
				If you can see this styled text, NativeWind is working correct 🎉
			</Text>
		</View>
	);
}
