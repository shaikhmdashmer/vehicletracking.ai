import { useRouter } from "next/router";
import Footer from "./Footer";


export default function Layout({ children }) {
    const route = useRouter();
    let path = route.asPath;
    return (
        <>
     
            {/* <Header /> */}
         
            {path.includes("/demo/") ? null : (
                <Footer />
            )}
            
        </>
    )
}