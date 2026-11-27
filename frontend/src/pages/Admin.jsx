
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";

function Admin() {
  const navigate = useNavigate();

  const [testimonials, setTestimonials] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Load testimonials and verify admin session.
  const loadTestimonials = async () => {
    try {
      const admin = await api.getCurrentAdmin();

      if (!admin.success) {
        navigate("/", { replace: true });
        return;
      }

      const result = await api.getTestimonials();
      setTestimonials(result.testimonials || []);
    } catch (error) {
      console.error("Loading testimonials error:", error);
      setError(error.message || "Failed to load testimonials.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  // Reset form.
  const resetForm = () => {
    setName("");
    setMessage("");
    setEditingId(null);
  };

  // Add or update testimonial.
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setNotice("");

    const testimonialData = {
      name: name.trim(),
      message: message.trim(),
    };

    console.log("Sending testimonial:", testimonialData);

    if (!testimonialData.name || !testimonialData.message) {
      setError("Please enter both customer name and testimonial message.");
      return;
    }

    if (
      testimonialData.name.length > 100 ||
      testimonialData.message.length > 500
    ) {
      setError("Name must be at most 100 characters and message at most 500 characters.");
      return;
    }

    setSaving(true);

    try {
      if (editingId) {
        await api.updateTestimonial(editingId, testimonialData);
        setNotice("Testimonial updated successfully.");
      } else {
        await api.addTestimonial(testimonialData);
        setNotice("Testimonial added successfully.");
      }

      resetForm();
      await loadTestimonials();
    } catch (error) {
      console.error("Saving testimonial error:", error);
      setError(error.message || "Failed to save testimonial.");
    } finally {
      setSaving(false);
    }
  };

  // Select testimonial for editing.
  const handleEdit = (testimonial) => {
    setEditingId(testimonial.id);
    setName(testimonial.name);
    setMessage(testimonial.message);
    setError("");
    setNotice("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete testimonial.
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this testimonial?"
    );

    if (!confirmed) return;

    setError("");
    setNotice("");

    try {
      await api.deleteTestimonial(id);

      setTestimonials((previous) =>
        previous.filter((item) => item.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setNotice("Testimonial deleted successfully.");
    } catch (error) {
      console.error("Deleting testimonial error:", error);
      setError(error.message || "Failed to delete testimonial.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#C5B0E5] py-20 text-center">
        <p className="font-semibold text-[#4A148C]">
          Loading admin dashboard...
        </p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#C5B0E5] py-12">
      <div className="mx-auto w-[90%] max-w-[1100px]">

        {/* Dashboard Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#4A148C] md:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-[#5E4779]">
            Manage customer testimonials for Carla's Haven.
          </p>
        </div>

        {/* Feedback Messages */}
        {notice && (
          <div
            role="status"
            className="mb-6 rounded-md border border-green-300 bg-green-100 p-4 text-green-800"
          >
            {notice}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-md border border-red-300 bg-red-100 p-4 text-red-800"
          >
            {error}
          </div>
        )}

        {/* Add / Edit Form */}
        <div className="mb-10 rounded-xl border border-[#B49AD8] bg-[#F3E5F5] p-6 shadow-md md:p-8">

          <h2 className="mb-6 text-2xl font-bold text-[#4A148C]">
            {editingId ? "Update Testimonial" : "Add New Testimonial"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label
                htmlFor="testimonialName"
                className="mb-2 block font-bold text-[#4A148C]"
              >
                Customer Name
              </label>

              <input
                id="testimonialName"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={100}
                required
                className="w-full rounded-md border border-[#C4B0D9] bg-white px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#7B1FA2]"
                placeholder="Enter customer name"
              />
            </div>

            <div>
              <label
                htmlFor="testimonialMessage"
                className="mb-2 block font-bold text-[#4A148C]"
              >
                Testimonial Message
              </label>

              <textarea
                id="testimonialMessage"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                maxLength={500}
                rows="4"
                required
                className="w-full resize-y rounded-md border border-[#C4B0D9] bg-white px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#7B1FA2]"
                placeholder="Enter customer testimonial"
              />

              <p className="mt-1 text-right text-xs text-[#806A96]">
                {message.length}/500 characters
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-md bg-[#4A148C] px-6 py-3 font-semibold text-white transition hover:bg-[#6A1B9A] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Testimonial"
                    : "Add Testimonial"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-md bg-[#D8C6ED] px-6 py-3 font-semibold text-[#4A148C] transition hover:bg-[#C5B0E5]"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Testimonial List */}
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-[#4A148C]">
              Customer Testimonials
            </h2>

            <span className="rounded-full bg-[#4A148C] px-4 py-2 text-sm font-semibold text-white">
              {testimonials.length} Entries
            </span>
          </div>

          {testimonials.length === 0 ? (
            <div className="rounded-xl border border-[#B49AD8] bg-[#F3E5F5] p-10 text-center text-[#806A96]">
              No testimonials available. Add your first testimonial above.
            </div>
          ) : (
            <div className="space-y-4">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="rounded-xl border-l-4 border-[#7B1FA2] bg-[#F3E5F5] p-5 shadow-sm md:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                    <div className="flex-1">
                      <p className="mb-3 italic text-[#5E4779]">
                        "{testimonial.message}"
                      </p>

                      <p className="font-bold text-[#4A148C]">
                        {testimonial.name}
                      </p>
                    </div>

                    <div className="flex flex-shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(testimonial)}
                        className="rounded-md bg-[#D8C6ED] px-4 py-2 font-semibold text-[#4A148C] transition hover:bg-[#C5B0E5]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(testimonial.id)}
                        className="rounded-md bg-[#7B1FA2] px-4 py-2 font-semibold text-white transition hover:bg-[#4A148C]"
                      >
                        Delete
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

export default Admin;
