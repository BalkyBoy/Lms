import {Stack} from "expo-router";
const Layout = () => {
    return(
        <Stack
        screenOptions={{
            headerShown:false
        }}
        >
            <Stack.Screen name="welcome"/>
            <Stack.Screen name="signUp"/>
            <Stack.Screen name="otp"/>
            <Stack.Screen name="login"/>
        </Stack>
    )
}
export default Layout;