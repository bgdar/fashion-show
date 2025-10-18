import type{ JSX } from "react"

import { Outlet } from "react-router";

const DashboardLayout = () : JSX.Element => {

    return (
        <>
      <main>

        <Outlet/>

      </main>
              </>
    )
}

export default DashboardLayout;
