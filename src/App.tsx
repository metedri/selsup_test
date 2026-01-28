import { useState } from 'react'
import './App.css'

interface Param {
  id: number
  name: string
  type: 'string'
}

interface ParamValue {
  paramId: number
  value: string
}

interface Color {
  id: number
  name: string
}

interface Model {
  paramValues: ParamValue[]
  colors: Color[]
}

interface ParamEditorProps {
  params: Param[]
  paramValues: Record<number, string>
  onChange: (paramId: number, value: string) => void
}

const ParamEditor = ({ params, paramValues, onChange }: ParamEditorProps) => {
  return (
    <div className='panel' data-testid='param-editor'>
      <div className='param-editor__fields'>
        {params.map(param => (
          <div key={param.id} className='param-editor__field'>
            <label htmlFor={`param-${param.id}`} className='param-editor__label'>
              {param.name}
            </label>
            <input
              id={`param-${param.id}`}
              type='text'
              data-testid={`param-input-${param.id}`}
              className='param-editor__input'
              value={paramValues[param.id] || ''}
              onChange={e => onChange(param.id, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  const params: Param[] = [
    {
      id: 1,
      name: 'Назначение',
      type: 'string',
    },
    {
      id: 2,
      name: 'Длина',
      type: 'string',
    },
  ]

  const model: Model = {
    paramValues: [
      {
        paramId: 1,
        value: 'повседневное',
      },
      {
        paramId: 2,
        value: 'макси',
      },
    ],
    colors: [],
  }

  const [paramValues, setParamValues] = useState<Record<number, string>>(() => {
    const initial: Record<number, string> = {}
    model.paramValues.forEach(pv => {
      initial[pv.paramId] = pv.value
    })
    params.forEach(param => {
      if (!(param.id in initial)) {
        initial[param.id] = ''
      }
    })
    return initial
  })

  const [displayModel, setDisplayModel] = useState<Model | null>(null)

  const handleParamChange = (paramId: number, value: string) => {
    setParamValues(prev => ({
      ...prev,
      [paramId]: value,
    }))
  }

  const getModel = (): Model => {
    return {
      paramValues: Object.entries(paramValues).map(([paramId, value]) => ({
        paramId: Number(paramId),
        value,
      })),
      colors: model.colors,
    }
  }

  const handleGetModel = () => {
    const updatedModel = getModel()
    setDisplayModel(updatedModel)
  }

  return (
    <div className='container'>
      <h2>Редактор параметров</h2>
      <div className='content'>
        <div className='content-left'>
          <ParamEditor params={params} paramValues={paramValues} onChange={handleParamChange} />
          <button onClick={handleGetModel} className='get-model-btn'>
            Получить модель
          </button>
        </div>

        <div className='panel content-right' data-testid='results-container'>
          <h3>Результаты:</h3>
          {displayModel && <pre className='results-content'>{JSON.stringify(displayModel, null, 2)}</pre>}
        </div>
      </div>
    </div>
  )
}

export default App
