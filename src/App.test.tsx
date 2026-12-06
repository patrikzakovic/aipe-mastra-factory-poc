import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Engineering Showcase', () => {
  it('renders all engineering capability cards', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Engineering Showcase' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'View Details' })).toHaveLength(6)
    expect(screen.getByText('AI-Powered Development')).toBeInTheDocument()
    expect(screen.getByText('Developer Experience')).toBeInTheDocument()
  })

  it('opens and closes an accessible details modal', async () => {
    const user = userEvent.setup()
    render(<App />)

    const detailsButtons = screen.getAllByRole('button', { name: 'View Details' })
    await user.click(detailsButtons[0])

    const dialog = screen.getByRole('dialog', { name: 'AI-Powered Development' })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByText('Additional information')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close details' }))
    expect(dialog).not.toBeInTheDocument()
    expect(detailsButtons[0]).toHaveFocus()
  })

  it('closes the modal with Escape', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getAllByRole('button', { name: 'View Details' })[1])
    expect(screen.getByRole('dialog', { name: 'Test Automation' })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
