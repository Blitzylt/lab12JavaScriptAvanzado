import { Outlet } from 'react-router-dom';

const PersonLayout = () => {
  return (

    <div className="container mt-12">
      <h2>Bienvenido al modulo personas</h2>
      <Outlet />
    </div>
  );
};



export default PersonLayout;
