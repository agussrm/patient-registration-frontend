import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import PatientList from '../features/patients/PatientList';
import PatientCreation from '../features/patients/PatientCreation';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <PatientList /> },
      { path: 'patients/new', element: <PatientCreation /> },
    ],
  },
]);