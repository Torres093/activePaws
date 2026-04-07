import { useState } from 'react'
import './App.css'
import InputText from './components/InputText'
import Boton from './components/Boton'
 
function App() {

  const [numero1, setnumero1] = useState(0);
  const [numero2, setnumero2] = useState(0);
  const [resultado, setResultado] = useState(0);

  const calcularSuma = () => {
    let suma = parseInt(numero1) + parseInt(numero2);
    setResultado(suma);
  }

  const calcularResta = () => {
    let resta = parseInt(numero1) - parseInt(numero2);
    setResultado(resta);
  }

  const calcularMultiplicacion = () => {
    let multiplicacion = parseInt(numero1) * parseInt(numero2);
    setResultado(multiplicacion);
  }

  const calcularDivision = () => {
    if (numero2 === 0) {
      setResultado("No se puede dividir por cero");
    } else {
      let division = parseInt(numero1) / parseInt(numero2);
      setResultado(division);
    }
  } 
  return (
    <>
      <h1>Sumatoria de dos numeros</h1>

      <InputText
        label="Ingrese el primer numero"
        placeholder="Primer numero"
        value={numero1}
        onChange={(e) => setnumero1(Number(e.target.value))}
        type="number"
      />

      <InputText
        label="Ingrese el segundo numero"
        placeholder="Segundo numero"
        value={numero2}
        onChange={(e) => setnumero2(Number(e.target.value))}
        type="number"
      />

      <Boton label="Sumar" onClick={calcularSuma} />
      <Boton label="Restar" onClick={calcularResta} />
      <Boton label="Multiplicar" onClick={calcularMultiplicacion} />
      <Boton label="Dividir" onClick={calcularDivision} />

      <h2>Resultado: {resultado}</h2>

      <h1></h1>
    </>
  )

}

export default App