
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

function Landing() {
  return (
    <div className="min-h-screen bg-[#F3F2EC] text-[#34372D]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="mx-auto flex min-h-[75vh] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">

          <span className="mb-7 rounded-full border border-[#C9C5B5] px-5 py-2 text-xs font-semibold tracking-widest text-[#81734F]">
            SMARTER WORK. BETTER RESULTS.
          </span>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Organize your work.
            <span className="block text-[#81734F]">
              Focus on what matters.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#77786F] md:text-lg">
            Pulsework AI helps you manage tasks, organize your workflow
            and stay focused on your goals in one simple workspace.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>

            <Link
              to="/login"
              className="rounded-lg border border-[#C9C5B5] px-6 py-3 font-semibold text-[#34372D] transition hover:bg-[#E9E8DF]"
            >
              Login
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="bg-[#E9E8DF] px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">

            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold tracking-tight">
                Everything in one place
              </h2>

              <p className="mt-4 text-[#77786F]">
                Simple tools to keep your daily work organized.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-3">

              {[
                {
                  title: "Task Management",
                  description:
                    "Create, organize and manage your daily tasks."
                },
                {
                  title: "Track Progress",
                  description:
                    "Monitor pending, ongoing and completed tasks."
                },
                {
                  title: "Stay Organized",
                  description:
                    "Keep deadlines and priorities in one workspace."
                }
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-[#DDDCD2] bg-white p-8 transition hover:shadow-sm"
                >
                  <div className="mb-6 h-1 w-12 rounded-full bg-[#81734F]" />

                  <h3 className="text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#77786F]">
                    {feature.description}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="px-6 py-24 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight">
            Make every task count.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#77786F]">
            Bring clarity to your workflow and make progress one task at a time.
          </p>

          <Link to="/register" className="mt-9 inline-block">
            <Button>Create Your Workspace</Button>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#DDDCD2] px-6 py-7 text-center text-sm text-[#929187]">
        © {new Date().getFullYear()} Pulsework AI. All rights reserved.
      </footer>
    </div>
  );
}

export default Landing;
