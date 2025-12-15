// import './App.css'
// import { Routes, Route } from 'react-router-dom';
// import React, { Suspense } from 'react';
// const Login = React.lazy(() => import('./components/login'));
// const UserInputComponent = React.lazy(() => import('./components/userInputComponent'));

// function App() {
//   return <Suspense fallback={<div>Loading...</div>}>
//     <Routes>
//       <Route path="/" element={<Login />} />
//       <Route path="/home" element={<UserInputComponent/>} />
//     </Routes>
//   </Suspense>
// }

// export default App
import React from "react";
import CornerstoneViewer from "./CornerstoneViewer";

const App: React.FC = () => {
  return (
    <div>
      <h1>CornerstoneJS + React 19 + TypeScript</h1>
      <CornerstoneViewer />
    </div>
  );
};

export default App;
