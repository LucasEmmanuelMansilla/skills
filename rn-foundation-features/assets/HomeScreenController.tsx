/**
 * Patrón extraído de JuntosPlus src/screens/Home/HomeScreenController.tsx
 */
import React from 'react';
import useFeatureFlags from '../starter/src/core/FeatureFlags/useFeatureFlags';
// import { ScrollContextProvider } from '../../context/ScrollQuickOrderContext';

// import HomeScreen from './HomeScreen';
// import LegacyHomeScreen from './LegacyHomeScreen';

const HomeScreenController: React.FC = () => {
  const [newDesignHome] = useFeatureFlags(['NewDesignHome' as 'NewCatalogDesign']);

  return newDesignHome.isEnabled ? (
    // <ScrollContextProvider>
    //   <HomeScreen />
    // </ScrollContextProvider>
    null // HomeScreen
  ) : (
    null // LegacyHomeScreen
  );
};

export default HomeScreenController;
