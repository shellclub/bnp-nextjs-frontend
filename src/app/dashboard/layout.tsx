"use client";
import Header from "@/Component/Header/Header";
import SideBarSection from "@/Component/SideBar";
import Footer from "@/Component/Footer";
import { RootState } from "@/Redux/ReduxStore";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { useEffect } from "react";
// import Themecustomizer from "@/Component/ThemeCustomizer"; // Optional, maybe remove to simplify

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { sideBarType } = useSelector((store: RootState) => store.themeSlice);
  const backgroundColor = useSelector((store: RootState) => store.headerSlice.backGroundChange);
  const path = usePathname();

  useEffect(() => {
    // Basic sidebar toggle logic
    if (window.innerWidth < 992) {
       document.getElementById("page-wrapper")?.classList.remove("horizontal-wrapper");
       document.getElementById("page-wrapper")?.classList.add("compact-wrapper");
    }
  }, []);

  return (
    <div className={`page-wrapper ${sideBarType}`} id="page-wrapper">
       <Header />
       <div className='page-body-wrapper'>
          <SideBarSection />
          <div className='page-body'>
              <div className="container-fluid">
                {children}
              </div>
          </div>
          <Footer />
       </div>
    </div>
  );
}
