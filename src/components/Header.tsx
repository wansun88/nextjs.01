import Link from "next/link"
import Image from "next/image"
import Themeswitcher from "./ThemeSwitcher"


function header() {
    return (
        <header className="header">
            <nav>
                {/* <div className="logo"><Link href="/"><Image src="vercel.svg" width={30} height={30}></Image></Link></div> */}

                <div className="logo"><Link href="/"><Image src="https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Feibm96k9y07irdwu0wlj.png" alt="Tampilan depan website Batavia Living dengan desain minimalis" width={50} height={50}></Image></Link></div>
                <div className="nav-links">
                    <Link href="/">Home</Link>
                    <Link href="/posts">Posts</Link>
                    <Link href="/about">About</Link>
                </div>
                <Themeswitcher/>
            </nav>
            
        </header>
    )
}

export default header
