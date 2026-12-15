import { useNavigate } from 'react-router'

export const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    // Solo se lee el correo. La contraseña no se lee ni se guarda: el acceso es de prueba.
    const email = new FormData(e.currentTarget).get('email').trim()
    onLogin(email)

    // Redirigimos a la zona privada. replace: «Atrás» no devuelve al formulario.
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className='col-md-6'>
      <h2>Iniciar sesión</h2>
      <p className='text-body-secondary'>
        Acceso de prueba: vale cualquier correo. No hay contraseña real ni servidor.
      </p>
      <form onSubmit={handleLogin}>
        <div className='mb-3'>
          <label htmlFor='email' className='form-label'>Email</label>
          <input id='email' name='email' type='email' className='form-control' required />
        </div>
        <div className='mb-3'>
          <label htmlFor='password' className='form-label'>Contraseña</label>
          <input id='password' type='password' className='form-control' />
        </div>
        <button type='submit' className='btn btn-primary'>
          Entrar al Dashboard
        </button>
      </form>
    </div>
  )
}
