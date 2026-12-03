import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Box } from '@mui/material';
import { DataProvider } from './context/DataContext.jsx';
import NavigationBar from './components/NavigationBar.jsx';
import HomeContainer from './containers/HomeContainer.jsx';
import ImplementationContainer from './containers/ImplementationContainer.jsx';

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <NavigationBar />
          <Box component="main" sx={{ flexGrow: 1, pb: 6 }}>
            <Routes>
              <Route path="/" element={<HomeContainer />} />
              <Route path="/implementacion" element={<ImplementationContainer />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Box>
        </Box>
      </BrowserRouter>
    </DataProvider>
  );
}
