
import SidebarNavigation from './SidebarNavigation';


const DashboardSidebar = () => {

   
   


    return (
        <aside className=' hidden md:flex md:flex-col flex-1 max-w-64 p-4 bg-zinc-50 w-full border-r border-zinc-300'>

            <div className="font-bold px-4 pt-2 pb-6 text-xl text-emerald-600 tracking-tight">
                FinTrack
            </div>

            <div>

                <SidebarNavigation />
            </div>



        </aside>
    )
}

export default DashboardSidebar
