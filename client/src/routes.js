import React from 'react';

const Home = React.lazy(() => import('./screens/Home'));
const Login = React.lazy(() => import('./screens/Login'));
const Error = React.lazy(() => import('./screens/Error'));


const routes = [
    { path: '/home', name: 'Home', component: Home },
    { path: '/login', name: 'Login', component: Login },
    { path: '/signup', name: 'SignUp', component: Login },
    { path: '/error', name: 'Error', component: Error }

]

export default routes;