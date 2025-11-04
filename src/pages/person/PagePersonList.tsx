import { BiTrash, BiPencil } from 'react-icons/bi';
import { BsEye } from 'react-icons/bs';



function PagePersonList() {
  return (
    <>
      <h1 className="container">Lista de Personas</h1>
      <hr />
      <div >
        <table className="table table-bordered table-hover table-responsive w-100" >
          <tr>
            <th>Id</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>DNI</th>
            <th>Sexo</th>
            <th>Correo</th>
            <th>Opciones</th>
          </tr>
          <tr>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
              <span style={{ cursor: 'pointer' }}>[<BiTrash className="text-danger" /> Eliminar]</span>
              <a href="personas/edit/:id">
                [<BiPencil className="text-primary" /> Editar]
              </a>
              <a href="personas/view">
                [<BsEye className="text-primary" /> Ver datos de la persona]
              </a>
            </td>
          </tr>
        </table>
      </div>

    </>
  );
}

export default PagePersonList;
