export default function UKDriverRecruitmentWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      <section className="bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h1 className="text-5xl font-bold mb-6">
            Professional HGV & Delivery Driver Recruitment in the UK
          </h1>

          <p className="text-lg mb-8">
            Connecting experienced drivers with trusted transport and logistics companies across the United Kingdom.
          </p>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSeD3rz5EfQM-dmKMw7CIiRsgW5sc4kVpJEuphFFYyKUqCPn4A/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-blue-900 px-6 py-3 rounded-xl font-bold"
          >
            Apply Now
          </a>
        </div>
      </section>

      <section className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6 text-center">
            Driver Application Form
          </h2>

          <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
            <iframe
              title="Google Form"
              src="https://docs.google.com/forms/d/e/1FAIpQLSeD3rz5EfQM-dmKMw7CIiRsgW5sc4kVpJEuphFFYyKUqCPn4A/viewform?embedded=true"
              width="100%"
              height="900"
              frameBorder="0"
              className="w-full"
            >
              Loading…
            </iframe>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-6">Contact Us</h3>

          <p className="text-lg">07427 902 398</p>
          <p className="text-lg">07802 346 303</p>
        </div>
      </section>

      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        <a
          href="https://wa.me/447427902398"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-5 py-3 rounded-full shadow-xl font-semibold"
        >
          WhatsApp 07427 902 398
        </a>

        <a
          href="https://wa.me/447802346303"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-5 py-3 rounded-full shadow-xl font-semibold"
        >
          WhatsApp 07802 346 303
        </a>
      </div>
    </div>
  );
}
