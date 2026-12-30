import React from 'react';
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  useLocation,
} from 'react-router-dom';
import { AreYouSavedScreen } from '../screens/AreYouSavedScreen';
import { AssuranceFaithVsSuperstitionScreen } from '../screens/AssuranceFaithVsSuperstitionScreen';
import {
  BibleAuthorityGodsWordScreen,
  BibleAuthorityScreen,
  BibleAuthorityTextReliableScreen,
} from '../screens/BibleAuthorityScreen';
import {
  BibleIntakeGraspingGodsWordScreen,
  BibleIntakeScreen,
  BibleIntakeWordHandScreen,
} from '../screens/BibleIntakeScreen';
import {
  EffectivePrayerAcceptablePrayerScreen,
  EffectivePrayerFriendshipWithGodScreen,
  EffectivePrayerScreen,
} from '../screens/EffectivePrayerScreen';
import {
  FellowshipChurchFamilyScreen,
  FellowshipDoNotWalkAloneScreen,
  FellowshipScreen,
} from '../screens/FellowshipScreen';
import BottomNav from '../components/layout/BottomNav';
import ShellFrame from '../components/layout/ShellFrame';
import { BridgeScreen, HumanResponseScreen } from '../screens/BridgeScreen';
import { CreationScreen } from '../screens/CreationScreen';
import {
  ForgivenessAssuranceScreen,
  ForgivenessConfessionAndForgivenessScreen,
  ForgivenessHowCanSinBeForgivenScreen,
} from '../screens/ForgivenessAssuranceScreen';
import { HomeScreen } from '../screens/HomeScreen';
import JourneyScreen from '../screens/JourneyScreen';
import { LibraryScreen } from '../screens/LibraryScreen';
import {
  PrayerAssuranceScreen,
  PrayerHowDoWePrayScreen,
  PrayerPourOutYourHeartScreen,
} from '../screens/PrayerAssuranceScreen';
import { ProblemScreen } from '../screens/ProblemScreen';
import { QuietTimeScreen } from '../screens/QuietTimeScreen';
import { QuietTimeNewToYouScreen } from '../screens/QuietTimeNewToYouScreen';
import { SalvationAssuranceScreen } from '../screens/SalvationAssuranceScreen';
import { SevenMinutesWithGodScreen } from '../screens/SevenMinutesWithGodScreen';
import {
  VictoryAssuranceScreen,
  VictoryGrowingThroughTemptationScreen,
  VictoryOvercomingTemptationScreen,
} from '../screens/VictoryAssuranceScreen';
import { WitnessingScreen } from '../screens/WitnessingScreen';
import { PersonalTestimonyScreen } from '../screens/PersonalTestimonyScreen';
import { LifeGoalScreen } from '../screens/LifeGoalScreen';
import { SpiritualGrowthScreen } from '../screens/SpiritualGrowthScreen';
import { ROUTE_REGISTRY } from './routes';
import { ContentProvider } from '../context/ContentContext';
import { AdminDashboardScreen } from '../screens/AdminDashboardScreen';
import { AuthProvider } from '../context/AuthContext';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { LoginScreen } from '../screens/LoginScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const BASE_TITLE = '基督門徒訓練 | IFU 互動學習';

const ROUTE_TITLES: Record<string, string> = {
  [ROUTE_REGISTRY.HOME]: BASE_TITLE,
  [ROUTE_REGISTRY.JOURNEY]: '初信栽培',
  [ROUTE_REGISTRY.LIBRARY]: '自修學習',
  [ROUTE_REGISTRY.CREATION]: '神的創造',
  [ROUTE_REGISTRY.PROBLEM]: '人的問題',
  [ROUTE_REGISTRY.BRIDGE]: '神的拯救',
  [ROUTE_REGISTRY.RESPONSE]: '人的回應',
  [ROUTE_REGISTRY.SALVATION_ASSURANCE]: '得救的確據',
  [ROUTE_REGISTRY.SALVATION_ASSURANCE_ARE_YOU_SAVED]: '你到底得救了嗎？',
  [ROUTE_REGISTRY.SALVATION_ASSURANCE_FAITH_VS_SUPERSTITION]: '確信 vs 迷信',
  [ROUTE_REGISTRY.QUIET_TIME]: '靈修',
  [ROUTE_REGISTRY.QUIET_TIME_SEVEN_MINUTES_WITH_GOD]: '七分鐘與神獨處',
  [ROUTE_REGISTRY.QUIET_TIME_NEW_TO_YOU]: 'If Quiet Time is New to You',
  [ROUTE_REGISTRY.PRAYER_ASSURANCE]: '禱告的確據',
  [ROUTE_REGISTRY.PRAYER_ASSURANCE_POUR_OUT_YOUR_HEART]: '向神傾心吐意',
  [ROUTE_REGISTRY.PRAYER_ASSURANCE_HOW_DO_WE_PRAY]: 'How Do We Pray?',
  [ROUTE_REGISTRY.FORGIVENESS_ASSURANCE]: '赦罪的確據',
  [ROUTE_REGISTRY.FORGIVENESS_ASSURANCE_CONFESSION_AND_FORGIVENESS]: '認罪與赦罪',
  [ROUTE_REGISTRY.FORGIVENESS_ASSURANCE_HOW_CAN_SIN_BE_FORGIVEN]: '罪怎能得赦免？',
  [ROUTE_REGISTRY.VICTORY_ASSURANCE]: '得勝的確據',
  [ROUTE_REGISTRY.VICTORY_ASSURANCE_GROWING_THROUGH_TEMPTATION]: '在試探中成長',
  [ROUTE_REGISTRY.VICTORY_ASSURANCE_OVERCOMING_TEMPTATION]: '戰勝試探',
  [ROUTE_REGISTRY.BIBLE_AUTHORITY]: '聖經的權威',
  [ROUTE_REGISTRY.BIBLE_AUTHORITY_IS_GODS_WORD]: '聖經是否神的話',
  [ROUTE_REGISTRY.BIBLE_AUTHORITY_TEXT_RELIABLE]: '聖經文獻可靠嗎',
  [ROUTE_REGISTRY.BIBLE_INTAKE]: '持守神的話',
  [ROUTE_REGISTRY.BIBLE_INTAKE_WORD_HAND]: '聖經手',
  [ROUTE_REGISTRY.BIBLE_INTAKE_GRASPING_GODS_WORD]: '掌握神的話',
  [ROUTE_REGISTRY.EFFECTIVE_PRAYER]: '有效的祈禱',
  [ROUTE_REGISTRY.EFFECTIVE_PRAYER_ACCEPTABLE_PRAYER]: '神悅納的禱告',
  [ROUTE_REGISTRY.EFFECTIVE_PRAYER_FRIENDSHIP_WITH_GOD]: '成為神的摯友',
  [ROUTE_REGISTRY.FELLOWSHIP]: '團契互助',
  [ROUTE_REGISTRY.FELLOWSHIP_DO_NOT_WALK_ALONE]: '不要獨行',
  [ROUTE_REGISTRY.FELLOWSHIP_CHURCH_FAMILY]: '教會家庭',
  [ROUTE_REGISTRY.WITNESSING]: '見證主',
  [ROUTE_REGISTRY.WITNESSING_PERSONAL_TESTIMONY]: '我的個人得救見證',
  [ROUTE_REGISTRY.LIFE_GOAL]: '人生目的',
  [ROUTE_REGISTRY.SPIRITUAL_GROWTH]: '屬靈生命的成長',
  [ROUTE_REGISTRY.PROFILE]: '個人檔案',
  [ROUTE_REGISTRY.LOGIN]: '登錄',
};

const AppLayout: React.FC = () => {
  const location = useLocation();
  const routeViewportRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    routeViewportRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const title = ROUTE_TITLES[location.pathname];
    document.title =
      title && title !== BASE_TITLE ? `${title} — 基督門徒訓練` : BASE_TITLE;
  }, [location.pathname]);

  return (
    <ShellFrame>
      <main
        ref={routeViewportRef}
        className="ifu-route-viewport scrollbar-none min-h-0 w-full flex-1 overflow-y-auto overflow-x-hidden"
      >
        <Outlet />
      </main>
      <BottomNav />
    </ShellFrame>
  );
};

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: ROUTE_REGISTRY.HOME,
        element: <HomeScreen />,
      },
      {
        path: ROUTE_REGISTRY.JOURNEY,
        element: <JourneyScreen />,
      },
      {
        path: ROUTE_REGISTRY.LIBRARY,
        element: <LibraryScreen />,
      },
      {
        path: ROUTE_REGISTRY.CREATION,
        element: <CreationScreen />,
      },
      {
        path: ROUTE_REGISTRY.PROBLEM,
        element: <ProblemScreen />,
      },
      {
        path: ROUTE_REGISTRY.BRIDGE,
        element: <BridgeScreen />,
      },
      {
        path: ROUTE_REGISTRY.RESPONSE,
        element: <HumanResponseScreen />,
      },
      {
        path: ROUTE_REGISTRY.SALVATION_ASSURANCE,
        element: <SalvationAssuranceScreen />,
      },
      {
        path: ROUTE_REGISTRY.SALVATION_ASSURANCE_ARE_YOU_SAVED,
        element: <AreYouSavedScreen />,
      },
      {
        path: ROUTE_REGISTRY.SALVATION_ASSURANCE_FAITH_VS_SUPERSTITION,
        element: <AssuranceFaithVsSuperstitionScreen />,
      },
      {
        path: ROUTE_REGISTRY.QUIET_TIME,
        element: <QuietTimeScreen />,
      },
      {
        path: ROUTE_REGISTRY.QUIET_TIME_SEVEN_MINUTES_WITH_GOD,
        element: <SevenMinutesWithGodScreen />,
      },
      {
        path: ROUTE_REGISTRY.QUIET_TIME_NEW_TO_YOU,
        element: <QuietTimeNewToYouScreen />,
      },
      {
        path: ROUTE_REGISTRY.PRAYER_ASSURANCE,
        element: <PrayerAssuranceScreen />,
      },
      {
        path: ROUTE_REGISTRY.PRAYER_ASSURANCE_POUR_OUT_YOUR_HEART,
        element: <PrayerPourOutYourHeartScreen />,
      },
      {
        path: ROUTE_REGISTRY.PRAYER_ASSURANCE_HOW_DO_WE_PRAY,
        element: <PrayerHowDoWePrayScreen />,
      },
      {
        path: ROUTE_REGISTRY.FORGIVENESS_ASSURANCE,
        element: <ForgivenessAssuranceScreen />,
      },
      {
        path: ROUTE_REGISTRY.FORGIVENESS_ASSURANCE_CONFESSION_AND_FORGIVENESS,
        element: <ForgivenessConfessionAndForgivenessScreen />,
      },
      {
        path: ROUTE_REGISTRY.FORGIVENESS_ASSURANCE_HOW_CAN_SIN_BE_FORGIVEN,
        element: <ForgivenessHowCanSinBeForgivenScreen />,
      },
      {
        path: ROUTE_REGISTRY.VICTORY_ASSURANCE,
        element: <VictoryAssuranceScreen />,
      },
      {
        path: ROUTE_REGISTRY.VICTORY_ASSURANCE_GROWING_THROUGH_TEMPTATION,
        element: <VictoryGrowingThroughTemptationScreen />,
      },
      {
        path: ROUTE_REGISTRY.VICTORY_ASSURANCE_OVERCOMING_TEMPTATION,
        element: <VictoryOvercomingTemptationScreen />,
      },
      {
        path: ROUTE_REGISTRY.BIBLE_AUTHORITY,
        element: <BibleAuthorityScreen />,
      },
      {
        path: ROUTE_REGISTRY.BIBLE_AUTHORITY_IS_GODS_WORD,
        element: <BibleAuthorityGodsWordScreen />,
      },
      {
        path: ROUTE_REGISTRY.BIBLE_AUTHORITY_TEXT_RELIABLE,
        element: <BibleAuthorityTextReliableScreen />,
      },
      {
        path: ROUTE_REGISTRY.BIBLE_INTAKE,
        element: <BibleIntakeScreen />,
      },
      {
        path: ROUTE_REGISTRY.BIBLE_INTAKE_WORD_HAND,
        element: <BibleIntakeWordHandScreen />,
      },
      {
        path: ROUTE_REGISTRY.BIBLE_INTAKE_GRASPING_GODS_WORD,
        element: <BibleIntakeGraspingGodsWordScreen />,
      },
      {
        path: ROUTE_REGISTRY.EFFECTIVE_PRAYER,
        element: <EffectivePrayerScreen />,
      },
      {
        path: ROUTE_REGISTRY.EFFECTIVE_PRAYER_ACCEPTABLE_PRAYER,
        element: <EffectivePrayerAcceptablePrayerScreen />,
      },
      {
        path: ROUTE_REGISTRY.EFFECTIVE_PRAYER_FRIENDSHIP_WITH_GOD,
        element: <EffectivePrayerFriendshipWithGodScreen />,
      },
      {
        path: ROUTE_REGISTRY.FELLOWSHIP,
        element: <FellowshipScreen />,
      },
      {
        path: ROUTE_REGISTRY.FELLOWSHIP_DO_NOT_WALK_ALONE,
        element: <FellowshipDoNotWalkAloneScreen />,
      },
      {
        path: ROUTE_REGISTRY.FELLOWSHIP_CHURCH_FAMILY,
        element: <FellowshipChurchFamilyScreen />,
      },
      {
        path: ROUTE_REGISTRY.WITNESSING,
        element: <WitnessingScreen />,
      },
      {
        path: ROUTE_REGISTRY.WITNESSING_PERSONAL_TESTIMONY,
        element: <PersonalTestimonyScreen />,
      },
      {
        path: ROUTE_REGISTRY.LIFE_GOAL,
        element: <LifeGoalScreen />,
      },
      {
        path: ROUTE_REGISTRY.SPIRITUAL_GROWTH,
        element: <SpiritualGrowthScreen />,
      },
      {
        path: ROUTE_REGISTRY.PROFILE,
        element: (
          <ProtectedRoute>
            <ProfileScreen />
          </ProtectedRoute>
        ),
      },
      {
        path: ROUTE_REGISTRY.LOGIN,
        element: <LoginScreen />,
      },
    ],
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminDashboardScreen />
      </ProtectedRoute>
    ),
  },
  {
    path: '*',
    element: <Navigate to={ROUTE_REGISTRY.JOURNEY} replace />,
  },
]);

export const AppRouter: React.FC = () => (
  <AuthProvider>
    <ContentProvider>
      <RouterProvider router={router} />
    </ContentProvider>
  </AuthProvider>
);
export default AppRouter;
