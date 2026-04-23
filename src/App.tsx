import Form from "@/components/Form/Form";

export default function App() {
  return (
    <div className="min-h-screen mx-auto py-23 flex items-center justify-center bg-custom-red400 bg-hero-mobile lg:bg-hero-desktop bg-contain bg-center bg-no-repeat">
      <div className="max-space mx-auto flex flex-col px-6 lg:px-12 gap-15.75 lg:flex-row justify-between">
        <div className="w-full sm:w-1/2 lg:w-170 flex flex-col text-center lg:text-start lg:justify-center gap-5.25">
          <h1 className="font-bold text-white leading-9 sm:leading-12 lg:leading-16 title">
            Learn to code by watching others
          </h1>
          <p className="sub-title text-white font-light tracking-tight leading-6.5 lg:leading-8">
            See how experienced developers solve problems in real-time. Watching
            scripted tutorials is great, but understanding how developers think
            is invaluable.
          </p>
        </div>
        <div className="sm:w-1/2 lg:w-170 flex flex-col gap-6">
          {/* TODO: Button md:w-170 */}
          <button className="w-full outline-none bg-custom-purple700 py-5 px-12 rounded-[10px] shadow-[0_8px_0_rgba(0,0,0,0.15)] cursor-pointer transition">
            <p className="w-full text-white text-[16px]">
              <span className="font-bold">Try it free 7 days</span> then $20/mo.
              thereafter
            </p>
          </button>
          <Form />
        </div>
      </div>
    </div>
  );
}
