"use client";

export default function ConsultForm() {
  return (
    <section id="consult" className="py-24 bg-slate-50">
      <div className="max-w-xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Free Consultation
        </h2>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = Object.fromEntries(new FormData(form));

            const res = await fetch("/api/consult", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            });

            if (res.ok) {
              alert("Submitted successfully");
              form.reset();
            }
          }}
          className="grid gap-5"
        >
          <input name="name" required placeholder="Name" className="border p-3 rounded-xl"/>
          <input name="email" required placeholder="Email" className="border p-3 rounded-xl"/>
          <input name="phone" required placeholder="Phone" className="border p-3 rounded-xl"/>
          <textarea name="message" placeholder="Requirement" className="border p-3 rounded-xl"/>

          <button className="bg-blue-700 text-white py-3 rounded-xl font-semibold">
            Get Free Consultation
          </button>
        </form>
      </div>
    </section>
  );
}
