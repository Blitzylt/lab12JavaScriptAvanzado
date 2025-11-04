function PagePersonView() {
  return (
    <>

      <fieldset>
        <div className="row mb-3">
          <label htmlFor="inputiD codigo" className="col-sm-2 col-form-label" >Código</label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="codigo"
              value=""
              disabled={true} />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputNombres nombres" className="col-sm-2 col-form-label" >Nombres</label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="nombres"
              value=""
              disabled={true}
            />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputApellidos apellidos" className="col-sm-2 col-form-label" >Apellidos</label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="apellidos"
              value=""
              disabled={true}
            />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputDNI dni" className="col-sm-2 col-form-label" >DNI</label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="dni"
              value=""
              disabled={true} />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputSexo sexo" className="col-sm-2 col-form-label">Sexo</label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="sexo"
              value=""
              disabled={true} />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputEmail email" className="col-sm-2 col-form-label" >Email</label>
          <div className="col-sm-10">
            <input
              type="email"
              className="form-control"
              id="email"
              value=""
              disabled={true} />
          </div>
        </div>
      </fieldset>

    </>
  );


}



export default PagePersonView;
