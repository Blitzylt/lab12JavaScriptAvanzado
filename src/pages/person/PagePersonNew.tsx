import { generos } from "../data/generos";


function PagePersonNew() {
  return (

    <>
      <form>
        <fieldset>
          <div><input type="hidden" id="id" /></div>
          <div className="row mb-3">
            <label htmlFor="inputNombres nombres" className="col-sm-2 col-form-label">Nombres</label>
            <div className="col-sm-10">
              <input type="text" className="form-control" id="nombres" required placeholder="Nombres" />
            </div>
          </div>
          <div className="row mb-3">
            <label htmlFor="inputApellidos apellidos" className="col-sm-2 col-form-label">Apellidos</label>
            <div className="col-sm-10">
              <input type="text" className="form-control" id="apellidos" required placeholder="Apellidos" />
            </div>
          </div>
          <div className="row mb-3">
            <label htmlFor="inputDNI dni" className="col-sm-2 col-form-label" >DNI</label>
            <div className="col-sm-10">
              <input type="text" className="form-control" id="dni" required placeholder="DNI" />
            </div>
          </div>
          <div className="row mb-3">
            <label htmlFor="inputSexo sexo" className="col-sm-2 col-form-label">Sexo</label>
            <div className="col-sm-10">
              <select className="form-select" id="sexo" required>
                {generos.map((sexo) => (
                  <option key={sexo.id} value={sexo.id}>
                    {sexo.desc}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="row mb-3">
            <label htmlFor="inputEmail email" className="col-sm-2 col-form-label">Email</label>
            <div className="col-sm-10">
              <input type="email" className="form-control" id="email" required placeholder="Correo" />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-sm-2"></div>
            <div className="col-sm-10 text-center">
              <button type="reset" className="btn btn-secondary">Borrar</button> &nbsp;&nbsp;
              <button type="submit" className="btn btn-primary">Guardar</button>
            </div>
          </div>
        </fieldset>
      </form>

    </>

  );
}

export default PagePersonNew;
