import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import HomeBelowFold from './components/HomeBelowFold.jsx'
import Apps from './pages/Apps.jsx'
import Blog from './pages/Blog.jsx'
import About from './pages/About.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Terms from './pages/Terms.jsx'
import { DeleteAccount } from './pages/DeleteAccount.tsx'
import FinishAiPrototype from './pages/FinishAiPrototype.jsx'
import ReactNativeDevelopment from './pages/ReactNativeDevelopment.jsx'
import WorkSoquit from './pages/WorkSoquit.jsx'
import Pricing from './pages/Pricing.jsx'
import { NotFound } from './pages/NotFound.jsx'

export function render(url) {
  const ssrRouteElements = {
    belowFold: <HomeBelowFold />,
    apps: <Apps />,
    blog: <Blog />,
    about: <About />,
    privacy: <PrivacyPolicy />,
    terms: <Terms />,
    deleteAccount: <DeleteAccount />,
    finishAi: <FinishAiPrototype />,
    reactNative: <ReactNativeDevelopment />,
    workSoquit: <WorkSoquit />,
    pricing: <Pricing />,
    notFound: <NotFound />
  }

  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App ssrRouteElements={ssrRouteElements} />
      </StaticRouter>
    </React.StrictMode>
  )
  return { html }
}
