import React, { Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary'
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';


import routes from './routes';
import AppComponent from './components/AppComponent';
import AppContextProvider from './context/AppContextProvider';
import UsersProvider from './context/UserContextProvider';
import AppTheme from './utils/theme/AppTheme'


function App() {

  // const muiTheme = createTheme({
  //   ...AppTheme
  // });

  return (
    <AppContextProvider>
      <UsersProvider>
        <AppTheme>
          <CssBaseline enableColorScheme />
          <AppComponent >
            <Suspense  >
              <Routes>
                {routes.map((route, id) => (route.component ? (
                  <Route
                    key={id}
                    name={route.name}
                    path={route.path}
                    exact={route.exact}
                    element={
                      <ErrorBoundary
                        onError={() => { <Navigate replace to='/error' /> }} // doesn't have to navigate to display fallbackcomponent
                      ><route.component />
                      </ErrorBoundary>}
                  />
                ) : (null)))}
                <Route path='/' element={<Navigate replace to='/home' />} />
              </Routes>
            </Suspense>
          </AppComponent>
        </AppTheme>
      </UsersProvider>
    </AppContextProvider>
  );
}

export default App;
