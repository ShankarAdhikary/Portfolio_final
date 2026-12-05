import { afterEach, describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import Projects from '../Projects'

// Mock next/link
vi.mock('next/link', () => ({
    default: ({ children, href }: { children: ReactNode; href: string }) => <a href={href}>{children}</a>,
}))

describe('Projects Component', () => {
    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('renders the editorial projects heading', () => {
        render(<Projects />)
        expect(screen.getByRole('heading', { name: /Built to investigate/i })).toBeDefined()
    })

    it('renders the GitHub link', () => {
        render(<Projects />)
        expect(screen.getByRole('link', { name: /More on GitHub/i })).toBeDefined()
    })

    it('includes the selected work index and case-study anchors', () => {
        render(<Projects />)
        expect(screen.getByRole('link', { name: /CERBERUS/i }).getAttribute('href')).toBe('#cerberus')
        expect(screen.getByRole('link', { name: /ARGUS/i }).getAttribute('href')).toBe('#argus')
        expect(screen.getByRole('link', { name: /TRINETRA/i }).getAttribute('href')).toBe('#trinetra')
    })

    it('keeps project workflows and outcomes available before scroll animation', () => {
        render(<Projects />)
        expect(screen.getByText('Lockfile')).toBeDefined()
        expect(screen.getByText('Relationship graph')).toBeDefined()
        expect(screen.getByText('Warn or block')).toBeDefined()
        expect(screen.getAllByText('Outcome')).toHaveLength(3)
        expect(document.querySelectorAll('.project-case[style]')).toHaveLength(0)
        expect(screen.getByRole('list', { name: 'Cerberus workflow' }).children).toHaveLength(3)
    })

    it('activates workflow motion when a diagram enters the viewport', () => {
        let intersectionCallback: IntersectionObserverCallback | undefined
        const observed: Element[] = []

        class MockIntersectionObserver {
            constructor(callback: IntersectionObserverCallback) {
                intersectionCallback = callback
            }

            observe = vi.fn((target: Element) => {
                observed.push(target)
            })
            unobserve = vi.fn()
            disconnect = vi.fn()
        }

        vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)

        const { unmount } = render(<Projects />)
        const workflow = screen.getByRole('list', { name: 'Cerberus workflow' })

        expect(observed).toContain(workflow)
        expect(workflow.classList.contains('is-in-view')).toBe(false)

        const bounds = workflow.getBoundingClientRect()
        intersectionCallback?.(
            [{
                target: workflow,
                isIntersecting: true,
                boundingClientRect: bounds,
                intersectionRatio: 1,
                intersectionRect: bounds,
                rootBounds: null,
                time: 0,
            }],
            {} as IntersectionObserver,
        )

        expect(workflow.classList.contains('is-in-view')).toBe(true)
        unmount()
    })
})
