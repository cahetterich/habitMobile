// import React, { useState } from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import AuthStack from './AuthStack';
// import AppTabs from './AppTabs';

// export default function RootNavigator() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   // TODO: integrar com contexto/armazenamento real
//   // Por enquanto, vamos passar uma função de login via props

//   return (
//     <NavigationContainer>
//       {isAuthenticated ? (
//         <AppTabs />
//       ) : (
//         <AuthStack screenProps={{ setIsAuthenticated }} />
//       )}
//     </NavigationContainer>
//   );
// }

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './AuthStack';
import AppTabs from './AppTabs';
import { useAuth } from '../context/AuthContext';

export default function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
