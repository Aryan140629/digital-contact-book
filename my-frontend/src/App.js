import { useEffect, useState } from "react";

import {
  getContacts,
  addContact,
  deleteContact,
  searchContacts,
  updateContact,
  getCategories,
} from "./api/contactApi";

function App() {

  const [contacts, setContacts] = useState([]);

  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    category: "",
  });


  // FETCH CONTACTS
  const fetchContacts = async () => {

    const res = await getContacts();

    setContacts(res.data);
  };


  // FETCH CATEGORIES
  const fetchCategories = async () => {

    const res = await getCategories();

    setCategories(res.data);
  };


  useEffect(() => {

    fetchContacts();

    fetchCategories();

  }, []);


  // HANDLE INPUTS
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  // ADD OR UPDATE
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editingId) {

        await updateContact(editingId, form);

        setEditingId(null);

      } else {

        await addContact(form);
      }

      setForm({
        name: "",
        phone: "",
        email: "",
        address: "",
        category: "",
      });

      fetchContacts();

    } catch (error) {

      console.log(error);
    }
  };


  // DELETE
  const handleDelete = async (id) => {

    await deleteContact(id);

    fetchContacts();
  };


  // SEARCH
  const handleSearch = async (e) => {

    const value = e.target.value;

    setSearch(value);

    const res = await searchContacts(value);

    setContacts(res.data);
  };


  // EDIT
  const handleEdit = (contact) => {

    setEditingId(contact.id);

    setForm({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      address: contact.address,
      category: contact.category || "",
    });
  };


  // GET CATEGORY NAME
  const getCategoryName = (id) => {

    const category = categories.find(
      (c) => c.id === id
    );

    return category ? category.name : "No Category";
  };


  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-6">

      <div className="max-w-6xl mx-auto">

        <div className="mb-10 text-center">

          <h1 className="text-5xl font-extrabold text-slate-800 mb-3">
            Digital Contact Book
          </h1>

          <p className="text-slate-500 text-lg">
            Manage your contacts beautifully
          </p>

        </div>


        <div className="grid lg:grid-cols-3 gap-8">

          {/* FORM */}

          <div className="lg:col-span-1">

            <div className="bg-white rounded-3xl shadow-xl p-6">

              <h2 className="text-2xl font-bold mb-6 text-slate-800">

                {editingId ? "Edit Contact" : "Add New Contact"}

              </h2>


              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                />

                <textarea
                  name="address"
                  placeholder="Address"
                  value={form.address}
                  onChange={handleChange}
                  rows="4"
                  className="w-full border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                />


                {/* CATEGORY DROPDOWN */}

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                >

                  <option value="">
                    Select Category
                  </option>

                  {categories.map((cat) => (

                    <option
                      key={cat.id}
                      value={cat.id}
                    >
                      {cat.name}
                    </option>

                  ))}

                </select>


                <button
                  type="submit"
                  className={`w-full text-white font-semibold py-4 rounded-2xl transition ${
                    editingId
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >

                  {editingId ? "Update Contact" : "Add Contact"}

                </button>

              </form>

            </div>

          </div>


          {/* CONTACTS */}

          <div className="lg:col-span-2">

            {/* SEARCH */}

            <div className="bg-white rounded-3xl shadow-xl p-5 mb-6">

              <input
                type="text"
                placeholder="Search contacts..."
                value={search}
                onChange={handleSearch}
                className="w-full border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>


            {/* LIST */}

            <div className="grid md:grid-cols-2 gap-6">

              {contacts.map((c) => (

                <div
                  key={c.id}
                  className="bg-white rounded-3xl shadow-xl p-6 hover:scale-[1.02] transition"
                >

                  <div className="flex items-start justify-between mb-4">

                    <div>

                      <h3 className="text-2xl font-bold text-slate-800">
                        {c.name}
                      </h3>

                      <p className="text-slate-500 mt-1">
                        {c.email}
                      </p>

                    </div>

                    <div className="text-4xl">
                      👤
                    </div>

                  </div>


                  <div className="space-y-2 text-slate-700">

                    <p>
                      📞 {c.phone}
                    </p>

                    <p>
                      📍 {c.address}
                    </p>

                    <p>
                      🏷️ {getCategoryName(c.category)}
                    </p>

                  </div>


                  <div className="flex gap-3 mt-6">

                    <button
                      onClick={() => handleEdit(c)}
                      className="flex-1 bg-yellow-500 hover:bg-yellow-600 transition text-white py-3 rounded-2xl"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(c.id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-2xl"
                    >
                      Delete
                    </button>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;