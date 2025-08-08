import { Home } from '@/screens/home'
import { createStackNavigator } from '@react-navigation/stack'

export type PrivateStackParamsList = {
  Home: undefined
}

export const PrivateRoutes = () => {
  const PrivateStack = createStackNavigator<PrivateStackParamsList>()

  return (
    <PrivateStack.Navigator>
      <PrivateStack.Screen name="Home" component={Home} />
    </PrivateStack.Navigator>
  )
}