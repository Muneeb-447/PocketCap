

import SidebarNavigation from '../comp/SidebarNavigation';

import Link from 'next/link';
const DashboardSidebar = () => {





    return (
        <aside className=' hidden md:flex md:flex-col flex-1 md:max-w-53 lg:max-w-59 xl:max-w-64 p-4 bg-zinc-50 w-full border-r border-zinc-300'>

            <div className="px-4 pt-2 pb-6">
                <Link href="/" className="inline-block  text-xl font-bold text-emerald-600 tracking-tight ">
                    PocketCap
                </Link>

            </div>

            <div>

                <SidebarNavigation />
            </div>



        </aside>
    )
}

export default DashboardSidebar
