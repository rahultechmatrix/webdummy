"use client";

export default function CConsultSection() {

  async function handleSubmit(e: any) {
    e.preventDefault();

    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    await fetch("/api/consult", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    alert("Consultation request submitted");
    form.reset();
  }

  return (
    <section id="consult" className="py-28 bg-gray-700 text-white">
      <div className="max-w-xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-8">
          Free Consultation
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <input name="name" required placeholder="Name" className="p-4 rounded text-white"/>
          <input name="email" required placeholder="Email" className="p-4 rounded text-white"/>
          <input name="phone" required placeholder="Phone" className="p-4 rounded text-white"/>
          <textarea name="message" placeholder="Requirement" className="p-4 rounded text-white"/>

          <button className="bg-white text-blue-700 py-4 rounded-xl font-semibold">
            Get Free Consultation
          </button>
        </form>
      </div>
    </section>
  );
}
