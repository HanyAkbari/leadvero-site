import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";

const serviceOptions = [
  { value: "web-development", label: "Web Development" },
  { value: "digital-marketing", label: "Digital Marketing" },
  { value: "ai-chatbots", label: "AI Chatbots" },
  { value: "ai-lead-capture", label: "AI Lead Capture" },
  { value: "business-automation", label: "Business Automation" },
  { value: "seo", label: "SEO" },
];

export default function UIPreview() {
  return (
    <main className="min-h-screen bg-[#090909] px-6 py-16 text-white">
      <div className="mx-auto max-w-[1200px]">

        <h1 className="mb-12 text-3xl font-semibold">
          LeadVero — UI Preview
        </h1>

        {/* Button System */}

        <div className="grid gap-12 md:grid-cols-3">

          <section className="flex flex-col items-start gap-6">
            <h2 className="text-xl font-semibold">
              Primary Button
            </h2>

            <Button variant="primary">
              Start A Project
            </Button>

            <Button variant="primary" disabled>
              Start A Project
            </Button>
          </section>

          <section className="flex flex-col items-start gap-6">
            <h2 className="text-xl font-semibold">
              Secondary Button
            </h2>

            <Button variant="secondary">
              Explore Services
            </Button>

            <Button variant="secondary" disabled>
              Explore Services
            </Button>
          </section>

          <section className="flex flex-col items-start gap-6">
            <h2 className="text-xl font-semibold">
              Text Button
            </h2>

            <Button variant="text">
              Learn More
            </Button>

            <Button variant="text" disabled>
              Learn More
            </Button>
          </section>

        </div>

        <hr className="my-16 border-[#333333]" />

        {/* Form System */}

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Input Fields */}

          <section>
            <h2 className="mb-8 text-2xl font-semibold">
              Input Fields
            </h2>

            <div className="flex w-full max-w-[360px] flex-col gap-8">

              <Input
                label="Full Name"
                name="fullName"
                placeholder="Enter your full name"
                autoComplete="name"
              />

              <Input
                label="Full Name"
                name="filledName"
                defaultValue="John Smith"
              />

              <Input
                label="Full Name"
                name="errorName"
                placeholder="Enter your full name"
                error="This field is required."
              />

              <Input
                label="Full Name"
                name="disabledName"
                placeholder="Enter your full name"
                disabled
              />

            </div>
          </section>

          {/* Textarea Fields */}

          <section>
            <h2 className="mb-8 text-2xl font-semibold">
              Textarea Fields
            </h2>

            <div className="flex w-full max-w-[360px] flex-col gap-8">

              <Textarea
                label="Project Description"
                name="projectDescription"
                placeholder="Tell us about your project..."
              />

              <Textarea
                label="Project Description"
                name="filledDescription"
                defaultValue="I would like to create a modern business website with an integrated lead capture system."
              />

              <Textarea
                label="Project Description"
                name="errorDescription"
                placeholder="Tell us about your project..."
                error="This field is required."
              />

              <Textarea
                label="Project Description"
                name="disabledDescription"
                placeholder="Tell us about your project..."
                disabled
              />

            </div>
          </section>

          {/* Select Fields */}

          <section>
            <h2 className="mb-8 text-2xl font-semibold">
              Select Fields
            </h2>

            <div className="flex w-full max-w-[360px] flex-col gap-8">

              <Select
                label="Service Interested In"
                name="service"
                placeholder="Select a service"
                options={serviceOptions}
              />

              <Select
                label="Service Interested In"
                name="filledService"
                placeholder="Select a service"
                options={serviceOptions}
                defaultValue="web-development"
              />

              <Select
                label="Service Interested In"
                name="errorService"
                placeholder="Select a service"
                options={serviceOptions}
                error="This field is required."
              />

              <Select
                label="Service Interested In"
                name="disabledService"
                placeholder="Select a service"
                options={serviceOptions}
                disabled
              />

            </div>
          </section>

        </div>
      </div>
    </main>
  );
}