import { View, Text } from 'react-native'
import { AppButton } from '@/components/AppButton'
import { useNavigation } from '@react-navigation/native'
import type { StackNavigationProp } from '@react-navigation/stack'
import { PublicStackParamsList } from '@/screens/login'
import { DismissKeyboardView } from '@/components/DimissKeyboard'
import { AuthHeader } from '@/components/AuthHeader'
import { RegisterForm } from './register-form'

export const Register = () => {
  const navigation = useNavigation<StackNavigationProp<PublicStackParamsList>>()

  const handleBackToLogin = () => {
    navigation.navigate('Login')
  }

  return (
    <DismissKeyboardView>
      <View className="flex-1 w-[82%] self-center">
        <AuthHeader />
        <RegisterForm />
      </View>
    </DismissKeyboardView>
  )
}