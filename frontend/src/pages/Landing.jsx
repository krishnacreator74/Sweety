import { Link } from "react-router-dom";
import { ArrowRight, Activity, HeartPulse, ShieldCheck } from "lucide-react";
import BlurText from "../components/ui/BlurText";

function Landing() {
  return (
    <main className="min-h-screen bg-[#eaede9] text-[#17251e] overflow-hidden">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 md:px-16 py-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-[#244b38] text-white p-2 rounded-xl">
            <HeartPulse size={22} />
          </div>
          <span className="text-2xl font-bold tracking-tight">sweety.</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/login"
            className="font-medium hover:text-[#527c61] transition"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="bg-[#244b38] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#356449] transition"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 md:px-16 pt-20 pb-28 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white border border-[#d8dfd8] px-4 py-2 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-[#6b9d78]" />
            Your health, in better focus
          </div>

          <BlurText
            text="Understand your glucose. Take control."
            direction="bottom"
            delay={110}
            stepDuration={0.65}
            className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.08] max-w-xl"
          />

          <p className="text-lg text-[#64736a] mt-8 max-w-lg leading-relaxed">
            A simpler way to track your blood glucose readings, understand daily
            patterns, and stay informed about your health.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-10">
            <Link
              to="/register"
              className="flex items-center gap-3 bg-[#244b38] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#356449] transition"
            >
              Start tracking
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/login"
              className="px-8 py-4 rounded-full border border-[#bdc9bf] font-semibold hover:bg-white transition"
            >
              Log in
            </Link>
          </div>

          <div className="flex items-center gap-6 mt-14 text-sm text-[#64736a]">
            <span className="flex items-center gap-2">
              <ShieldCheck size={18} /> Private tracking
            </span>
            <span className="flex items-center gap-2">
              <Activity size={18} /> Clear insights
            </span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="relative">
          <div className="absolute -top-10 -right-8 w-64 h-64 bg-[#c8d9c9] rounded-full blur-3xl opacity-60" />

          <div className="relative bg-white rounded-[2rem] p-7 shadow-[0_25px_80px_rgba(35,70,48,0.12)] border border-[#e1e8e1]">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm text-[#89958c]">Your overview</p>
                <h2 className="text-xl font-semibold mt-1">Daily summary</h2>
              </div>
              <div className="bg-[#edf4ed] p-3 rounded-2xl text-[#356449]">
                <HeartPulse size={24} />
              </div>
            </div>

            <div className="bg-[#f2f6f1] rounded-2xl p-6">
              <p className="text-sm text-[#75847a]">Latest reading</p>
              <div className="flex items-end gap-2 mt-2">
                <span className="text-5xl font-semibold tracking-tight">
                  112
                </span>
                <span className="text-[#75847a] mb-2">mg/dL</span>
              </div>
              <div className="mt-5 h-2 rounded-full bg-[#dce8dc] overflow-hidden">
                <div className="h-full w-[55%] bg-[#527c61] rounded-full" />
              </div>
              <p className="text-xs text-[#75847a] mt-3">
                Example reading · Preview only
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-5">
              <div className="border border-[#e8ede8] rounded-2xl p-5">
                <p className="text-sm text-[#89958c]">Readings</p>
                <p className="text-3xl font-semibold mt-2">04</p>
                <p className="text-xs text-[#89958c] mt-1">Daily slots</p>
              </div>

              <div className="border border-[#e8ede8] rounded-2xl p-5">
                <p className="text-sm text-[#89958c]">Tracking</p>
                <p className="text-3xl font-semibold mt-2">Daily</p>
                <p className="text-xs text-[#89958c] mt-1">Stay consistent</p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 bg-[#244b38] text-white p-5 rounded-2xl">
              <Activity size={22} />
              <div>
                <p className="font-semibold">Your data, organized.</p>
                <p className="text-xs text-white/70 mt-1">
                  Track readings and view reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Landing;
