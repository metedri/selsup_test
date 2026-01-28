import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import App from './App'

describe('ParamEditor Component', () => {
  it('should render ParamEditor with initial values', () => {
    render(<App />)

    expect(screen.getByText('Редактор параметров')).toBeInTheDocument()
    expect(screen.getByLabelText('Назначение')).toBeInTheDocument()
    expect(screen.getByLabelText('Длина')).toBeInTheDocument()
  })

  it('should display input fields with correct initial values', () => {
    render(<App />)

    const input1 = screen.getByTestId('param-input-1') as HTMLInputElement
    const input2 = screen.getByTestId('param-input-2') as HTMLInputElement

    expect(input1.value).toBe('повседневное')
    expect(input2.value).toBe('макси')
  })

  it('should update multiple input fields independently', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input1 = screen.getByTestId('param-input-1') as HTMLInputElement
    const input2 = screen.getByTestId('param-input-2') as HTMLInputElement

    await user.clear(input1)
    await user.type(input1, 'спортивное')

    await user.clear(input2)
    await user.type(input2, 'мини')

    expect(input1.value).toBe('спортивное')
    expect(input2.value).toBe('мини')
  })

  it('should handle empty inputs correctly', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input1 = screen.getByTestId('param-input-1') as HTMLInputElement

    await user.clear(input1)

    expect(input1.value).toBe('')
  })

  it('should render all param labels', () => {
    render(<App />)

    expect(screen.getByText('Назначение')).toBeInTheDocument()
    expect(screen.getByText('Длина')).toBeInTheDocument()
  })
})
