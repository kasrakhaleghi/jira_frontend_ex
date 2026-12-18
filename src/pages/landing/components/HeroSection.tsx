
import {
  ArrowRight,
  CheckCircle2,
  Layers3,
  Users,
  Zap,
  ShieldCheck,
} from "lucide-react";

import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

const features = [
  {
    icon: Layers3,
    title: "Organize Projects",
    description:
      "Keep all your projects, tasks, and important information organized in one place.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work together with your team, share updates, and keep everyone on the same page.",
  },
  {
    icon: Zap,
    title: "Boost Productivity",
    description:
      "Simplify your workflow, track progress, and focus on what really matters.",
  },
];

export function HeroSection() {
  return (
    <section className="flex min-h-screen flex-col justify-center bg-gray-50 py-20">
        <div className="flex flex-col items-center gap-14">

          {/* Hero Content */}
          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              <Zap size={16} />
              <span>Manage your work smarter</span>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Manage Your Projects.
              <span className="mt-2 block text-blue-600">
                Empower Your Team.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              Bring your team, projects, and tasks together in one powerful
              workspace. Plan your work, track progress, collaborate with
              teammates, and turn great ideas into successful results.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button size="lg">
                Get Started
                <ArrowRight className="ml-2" size={18} />
              </Button>

              <Button variant="outline" size="lg">
                Explore Features
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-gray-500">
              <CheckCircle2 size={16} className="text-green-500" />
              <span>Organize your workflow</span>
              <span className="mx-2">•</span>
              <CheckCircle2 size={16} className="text-green-500" />
              <span>Collaborate effortlessly</span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="w-full max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-xl sm:p-5">

              {/* Image Placeholder */}
              <div className="flex aspect-[16/7] w-full items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100">

                {/* Replace this block with your dashboard image */}
                <div className="text-center">
                  <Layers3
                    size={48}
                    className="mx-auto mb-4 text-blue-500"
                  />

                  <p className="font-semibold text-gray-700">
                    Your Dashboard Preview
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Add your product screenshot here
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Card
                  key={feature.title}
                  variant="bordered"
                  padding="lg"
                  className="h-full transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex flex-col gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900">
                      {feature.title}
                    </h3>

                    <p className="text-sm leading-7 text-gray-600">
                      {feature.description}
                    </p>

                  </div>
                </Card>
              );
            })}
          </div>

        </div>
    </section>
  );
}
