import './App.css';
import { createBrowserRouter, Navigate, Outlet, RouterProvider, useLocation, useParams } from 'react-router-dom';
import BatchReport from './components/batchReport/BatchReport';
import Batch from './components/batchReport/Batch';
import RefreshDB from './components/refreshdb/RefreshDB';
import Home from './components/home/Home';
import Layout from './Layout';
import PlayGround from './components/Play/PlayGround';
import Play from './components/playground/Play';
import Compare from './components/compare/Compare';
import ContestAnalysis from './components/contestanalysis/ContestAnalysis';
import StudentReport from './components/studentReport/StudentReport';
import Student from './components/studentReport/Student';
import Rewind from './components/rewind/Rewind';
import Login from './components/auth/Login';
import Dashboard from './components/super/Dashboard';
import { AuthProvider } from './store/authContext';
import ProtectedRoutes from './components/protectedroutes/ProtectedRoute';
import StudentConfig from './components/super/studentconfig/StudentConfig';
import { Toaster } from 'react-hot-toast';
import ViewConfig from './components/super/viewconfig/ViewConfig';
import NotFound from './components/NotFound';
import Rewind25 from './components/rewind25/Rewind25';
import RewindStory from './components/rewind25/RewindStory';
import { getCurrentRewindYear, getRewindPath } from './components/rewind25/rewindConfig';

const RewindGate = () => {
  const { year } = useParams();
  const location = useLocation();
  const requestedYear = Number(year);
  const latestAvailableYear = getCurrentRewindYear();

  if (Number.isInteger(requestedYear) && requestedYear > latestAvailableYear) {
    return (
      <Navigate
        to={`${getRewindPath(latestAvailableYear, location.pathname.endsWith('/story'))}${location.search}`}
        replace
      />
    );
  }

  return <Outlet />;
};

function App() {
  const router = createBrowserRouter([
    {
      path: '',
      element: <Layout />,
      children: [
        { path: '', element: <Home /> },
        { path: 'studentreport', element: <StudentReport /> },
        { path: 'student/:rollNo', element: <Student /> },
        { path: 'batchreport', element: <BatchReport /> },
        {
          path: 'batch',
          children: [
            { path: '', element: <Batch /> },
            { path: ':year', element: <Batch /> },
            { path: ':year/:branch', element: <Batch /> }
          ]
        },
        {
          path:'view/:name',
          element:<Batch/>
        },
        { path: 'refreshdb', element: <RefreshDB /> },
        { path: 'playground', element: <Play /> },
        { path: 'compare', element: <Compare /> },
        { path: 'play', element: <PlayGround /> },
        { path: 'contestanalysis', element: <ContestAnalysis /> },
        { path: 'rewind24', element: <Rewind /> },
        {
          path: 'rewind/:year',
          element: <RewindGate />,
          children: [
            { index: true, element: <Rewind25 /> },
            { path: 'story', element: <RewindStory /> }
          ]
        },
        { path: 'rewind25', element: <Navigate to="/rewind/2025" replace /> },
        { path: 'rewind25/story', element: <Navigate to="/rewind/2025/story" replace /> },
        { path: 'login', element: <Login /> },
      ]
    },
    {
      path: '/super',
      element: <ProtectedRoutes/>,
      children:[
        {
          path:'',
          element:<Dashboard/>
        },
        {
          path:"edit/:year/:branch",          
          element:<StudentConfig/>
        },
        {
          path:"editview/:viewName",
          element:<ViewConfig/>
        }
      ]
    },
    {
      path: '*',
      element: <NotFound />
    }
    
  ]);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster/>
    </AuthProvider>
  );
}

export default App;