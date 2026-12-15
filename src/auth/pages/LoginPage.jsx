import { useNavigate } from 'react-router'

export const LoginPage = () => {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    // Aquí iría la validación / petición al backend (tema siguiente). Por ahora no se guarda nada.
    // Tras la acción, navigate(): replace evita que «Atrás» devuelva al formulario.
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className='col-md-6'>
      <h2>Iniciar sesión</h2>
      <p className='text-body-secondary'>
        Acceso de prueba: no se comprueba nada todavía. No hay contraseña real ni servidor.
      </p>
      <form onSubmit={handleLogin}>
        <div className='mb-3'>
          <label htmlFor='email' className='form-label'>Email</label>
          <input id='email' type='email' className='form-control' required />
        </div>
        <div className='mb-3'>
          <label htmlFor='password' className='form-label'>Contraseña</label>
          <input id='password' type='password' className='form-control' required />
        </div>
        <button type='submit' className='btn btn-primary'>
          Entrar al Dashboard
        </button>
      </form>
    </div>
  )
}
