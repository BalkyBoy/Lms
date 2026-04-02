import { View, Text, Image, TouchableOpacity, ScrollView, SafeAreaView } from "react-native";
import { Bell, FileText, CreditCard } from "lucide-react-native";

const notifications = [
  {
    type: "course",
    message: 'Congratulations! You have successfully completed your course "Introduction to UI Design"',
    fileName: "Popoola Certificate.pdf",
    fileSize: "2.5 KB",
    avatar: '@/assets/images/Profile pattern.png',
  },
  {
    type: "course",
    message: 'New Course uploaded "Design for everyday life"',
    button: "View course",
    avatar: '@/assets/images/Profile pattern.png',
  },
  {
    type: "offer",
    message: "Popoola, check out today’s special offers! You get 50% discount promo today!",
    button: "Open offer",
    avatar: '@/assets/images/Profile pattern.png',
  },
  {
    type: "payment",
    message: "Payment card successfully Updated",
    subtext: "Your payment card has been linked",
    icon: <CreditCard color="blue" size={32} />,
  },
];

const NotificationScreen = () => {
  return (
    <SafeAreaView className="bg-white p-4">
      <View className="flex-row justify-between items-center mb-4">
        <TouchableOpacity>
          <Text className="text-orange-500 text-lg font-semibold">← Back</Text>
        </TouchableOpacity>
        <Text className="text-black text-xl font-bold">Notifications</Text>
        <TouchableOpacity>
          <Text className="text-orange-500 text-sm">Mark All As Read</Text>
        </TouchableOpacity>
      </View>

      <Text className="text-black text-lg font-bold mb-2">Today</Text>

      {notifications.map((item, index) => (
        <View key={index} className="flex-row items-start bg-white p-4 rounded-lg mb-4 shadow-sm">
          {item.icon ? (
            <View className="mr-3">{item.icon}</View>
          ) : (
            <Image source={{ uri: item.avatar }} className="w-10 h-10 rounded-full mr-3" />
          )}
          <View className="flex-1">
            <Text className="text-black">{item.message}</Text>
            {item.fileName && (
              <View className="flex-row items-center mt-2">
                <FileText color="orange" size={24} />
                <Text className="ml-2 text-black font-semibold">{item.fileName}</Text>
              </View>
            )}
            {item.button && (
              <TouchableOpacity className="bg-orange-500 mt-2 py-2 px-4 rounded-lg">
                <Text className="text-white text-center font-semibold">{item.button}</Text>
              </TouchableOpacity>
            )}
            {item.subtext && <Text className="text-gray-500 mt-1">{item.subtext}</Text>}
          </View>
        </View>
      ))}
    </SafeAreaView>
  );
};

export default NotificationScreen;
