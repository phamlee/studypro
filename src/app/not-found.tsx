import Image from "next/image";
import Link from "next/link";
// import image from "public/images/404.gif";

export default function NotFound() {
  return (
    <section className="container bg-green-300 h-[100vh]">
      <div className="bg-green-300 page_404">
        <div className="">
          <div className="row">
            <div className="col-sm-12 ">
              <div className="col-sm-10 col-sm-offset-1  text-center">
                <h1 className="text-center text-red-600 text-7xl">
                  <Image width={200} height={100} src="/images/404.gif" className="mx-auto" alt="404" />
                </h1>
                <div className="four_zero_four_bg w-full"></div>

                <div className="contant_box_404 text-green-700">
                  <h3 className="h2">Look like you&apos;re lost</h3>

                  <p>the page you are looking for not avaible!</p>

                  <Link href="/" className="link_404">
                    Go to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
