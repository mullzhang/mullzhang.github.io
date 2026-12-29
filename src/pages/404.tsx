import * as React from "react"
import type { PageProps } from "gatsby"

// The theme ships raw TSX that targets its own Theme UI compiler settings.
const Layout: (props: { children: React.ReactNode, className?: string }) => React.ReactElement =
  require("@lekoarts/gatsby-theme-minimal-blog/src/components/layout").default

const NotFound = (_props: PageProps) => (
  <Layout>
    <h1>404 - Page Not Found</h1>
    <p>Unfortunately we couldn't find what you were looking for :(</p>
  </Layout>
)

export default NotFound
