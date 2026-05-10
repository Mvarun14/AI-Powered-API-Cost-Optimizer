import { Link } from 'react-router-dom'
import Button from '@/components/Button.jsx'
import * as Icon from '@/icons/index.jsx'
import { useAuth } from '@/lib/AuthContext.jsx'

export default function CTAStrip() {
  const { isAuthenticated } = useAuth()
  const target = isAuthenticated ? '/app/overview' : '/signup'

  return (
    <section className="dark-section py-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-accent mb-2">
            Closing dispatch
          </div>
          <h2 className="font-display text-4xl lg:text-6xl font-light tracking-tighter leading-tight">
            Ready to know your bill?
          </h2>
        </div>
        <Link to={target}>
          <Button variant="invert" size="lg">
            {isAuthenticated ? 'Open dashboard' : 'Start free'} <Icon.Arrow size={18} />
          </Button>
        </Link>
      </div>
    </section>
  )
}
