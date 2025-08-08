import { useNavigation } from '@react-navigation/native'
import { DismissKeyboardView } from '@/components/DimissKeyboard'
import { LoginForm } from './login-form'
import { View } from 'react-native'
import type { StackNavigationProp } from '@react-navigation/stack'
import { AuthHeader } from '@/components/AuthHeader'

export type PublicStackParamsList = {
    Login: undefined
    Register: undefined
}

export const Login = () => {
    const navigation = useNavigation<StackNavigationProp<PublicStackParamsList>>()

    return (
        <DismissKeyboardView>
            <View className="flex-1 w-[82%] self-center">
                <AuthHeader />
                <LoginForm />
            </View>
        </DismissKeyboardView>
    )
}