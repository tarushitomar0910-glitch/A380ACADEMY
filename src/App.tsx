import React from 'react';
import { AcademyProvider, useAcademy } from './store/useAcademyStore';
import { AppShell } from './components/Layout/AppShell';
import { HomeView } from './features/home/HomeView';
import { CockpitView } from './features/cockpit/CockpitView';
import { FlightSchoolView } from './features/flight-school/FlightSchoolView';
import { SimulationView } from './features/simulation/SimulationView';
import { InstructorView } from './features/instructor/InstructorView';
import { DashboardView } from './features/dashboard/DashboardView';

const ActiveRouteView: React.FC = () => {
  const { activeRoute } = useAcademy();
  switch (activeRoute) {
    case 'cockpit':
      return <CockpitView />;
    case 'school':
      return <FlightSchoolView />;
    case 'simulation':
      return <SimulationView />;
    case 'instructor':
      return <InstructorView />;
    case 'dashboard':
      return <DashboardView />;
    case 'home':
    default:
      return <HomeView />;
  }
};

export const App: React.FC = () => {
  return (
    <AcademyProvider>
      <AppShell>
        <ActiveRouteView />
      </AppShell>
    </AcademyProvider>
  );
};

export default App;
