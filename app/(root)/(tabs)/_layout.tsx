
import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";

export default function TabLayout() {
    return (
        <NativeTabs tintColor="#2563EB">
            <NativeTabs.Trigger name="index">
                <Icon
                    sf="house.fill"
                    androidSrc={require("../../../assets/tab-icons/home.png")}
                />
                <Label>Home</Label>
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="search">
                <Icon
                    sf="magnifyingglass"
                    androidSrc={require("../../../assets/tab-icons/search.png")}
                />
                <Label>Search</Label>
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="saved">
                <Icon
                    sf="heart.fill"
                    androidSrc={require("../../../assets/tab-icons/heart.png")}
                />
                <Label>Saved</Label>
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="profile">
                <Icon
                    sf="person.fill"
                    androidSrc={require("../../../assets/tab-icons/profile.png")}
                />
                <Label>Profile</Label>
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}
