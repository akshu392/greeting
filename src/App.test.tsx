import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('Greeting app', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('renders label, input and button with correct text', () => {
    render(<App />)

    expect(
      screen.getByLabelText('Enter Your Name', { selector: 'input' }) != null,
    ).toBe(true)
    expect(screen.getByPlaceholderText('Type your name here') != null).toBe(
      true,
    )
    expect(screen.getByRole('button', { name: 'Greet' }) != null).toBe(true)
  })

  it('displays greeting text when the button is clicked', () => {
    render(<App />)

    const input = screen.getByPlaceholderText(
      'Type your name here',
    ) as HTMLInputElement
    const button = screen.getByRole('button', { name: 'Greet' })

    fireEvent.change(input, { target: { value: 'Akshitha' } })
    fireEvent.click(button)

    expect(screen.getByText('Hello Akshitha') != null).toBe(true)
  })

  it('triggers exactly one animation per click and clears it after timeout', () => {
    render(<App />)

    const input = screen.getByPlaceholderText(
      'Type your name here',
    ) as HTMLInputElement
    const button = screen.getByRole('button', { name: 'Greet' })

    fireEvent.change(input, { target: { value: 'Test' } })
    fireEvent.click(button)

    const layer = document.getElementById('animation-layer')!
    expect(layer.children.length).toBe(1)
    expect(layer.dataset.animationType != null).toBe(true)

    vi.advanceTimersByTime(2000)

    expect(layer.children.length).toBe(0)
    expect(layer.dataset.animationType).toBeUndefined()
  })

  it('does not let animations overlap between clicks', () => {
    render(<App />)

    const input = screen.getByPlaceholderText(
      'Type your name here',
    ) as HTMLInputElement
    const button = screen.getByRole('button', { name: 'Greet' })

    fireEvent.change(input, { target: { value: 'User' } })

    fireEvent.click(button)
    const layer = document.getElementById('animation-layer')!
    expect(layer.children.length).toBe(1)

    fireEvent.click(button)
    expect(layer.children.length).toBe(1)
    const secondType = layer.dataset.animationType

    expect(secondType != null).toBe(true)
    // It is acceptable that the same random animation appears again,
    // but there must never be more than 1 animation element at a time.
    expect(layer.children.length).toBe(1)
  })

  it('can randomly choose from four different animation types', () => {
    render(<App />)

    const input = screen.getByPlaceholderText(
      'Type your name here',
    ) as HTMLInputElement
    const button = screen.getByRole('button', { name: 'Greet' })

    fireEvent.change(input, { target: { value: 'User' } })

    const seen = new Set<string>()

    for (let i = 0; i < 25; i += 1) {
      fireEvent.click(button)
      const type = document.getElementById('animation-layer')?.dataset
        .animationType
      if (type) {
        seen.add(type)
      }
      vi.advanceTimersByTime(200)
    }

    const validTypes = [
      'confetti',
      'party-popper',
      'glow-burst',
      'water-bubbles',
    ]

    for (const type of seen) {
      expect(validTypes.includes(type)).toBe(true)
    }
  })
})

