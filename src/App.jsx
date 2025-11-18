import { useState } from "react"
import Content from "./Components/Content"
import FilterCategory from "./Components/FilterCategory"
import Header from "./Components/Header"
import Sidebar from "./Components/Sidebar"

function App() {

  const [isOpen, setOpen] = useState(true);
  console.log(isOpen)

  return (
    <div>

      <div>
        <div className="flex flex-col">
          {/* header section  */}
          <Header isOpen={isOpen} setOpen={setOpen} />

          <div className="flex justify-between">
            {/* side bar  */}
            {
              isOpen && <div>
                <Sidebar />
              </div>
            }

            {/* content wrapper  */}
            <div className={`flex flex-col ${isOpen ? 'w-[calc(100%-250px)]' : 'w-full'} `}>
              {/* filter category  */}
              <FilterCategory />

              {/* contents  */}
              <div className="px-8 bg-[#121212] py-8">

                <Content />
              </div>

            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default App
