import { Link, useParams } from "react-router";
import { useState } from "react";
import { alertConfirm, alertSuccess } from "../../lib/alert.js";
import { useContactList } from "../../store/contact.store.js";
// import { useAddressStore } from "../../store/address.store.js";

export default function ContactDetail() {
  const { id } = useParams();
  const contactList = useContactList((state) => state.contactList);
  const contact = contactList.find((c) => c.id == id) || {};

  return (
    <>
      <div className="flex items-center mb-6">
        <Link
          to="/"
          className="text-blue-400 hover:text-blue-300 mr-4 flex items-center transition-colors duration-200"
        >
          <i className="fas fa-arrow-left mr-2"></i> Back to Contacts
        </Link>
        <h1 className="text-2xl font-bold text-white flex items-center">
          <i className="fas fa-id-card text-blue-400 mr-3"></i> Contact Details
        </h1>
      </div>

      <div className="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden max-w-2xl mx-auto animate-fade-in">
        <div className="p-8">
          <div className="mb-8 text-center">
            <div className="w-20 h-20 bg-gradient rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg">
              <i className="fas fa-user text-3xl text-white"></i>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {contact.first_name} {contact.last_name}
            </h2>
            <div className="w-24 h-1 bg-gradient mx-auto rounded-full"></div>
          </div>

          <div className="space-y-5 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 transition-all duration-200 hover:bg-opacity-70">
                <div className="flex items-center mb-2">
                  <i className="fas fa-user-tag text-blue-400 mr-2"></i>
                  <h3 className="text-gray-300 text-sm font-medium">
                    First Name
                  </h3>
                </div>
                <p className="text-white text-lg ml-6">{contact.first_name}</p>
              </div>
              <div className="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 transition-all duration-200 hover:bg-opacity-70">
                <div className="flex items-center mb-2">
                  <i className="fas fa-user-tag text-blue-400 mr-2"></i>
                  <h3 className="text-gray-300 text-sm font-medium">
                    Last Name
                  </h3>
                </div>
                <p className="text-white text-lg ml-6">{contact.last_name}</p>
              </div>
            </div>

            <div className="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 transition-all duration-200 hover:bg-opacity-70">
              <div className="flex items-center mb-2">
                <i className="fas fa-envelope text-blue-400 mr-2"></i>
                <h3 className="text-gray-300 text-sm font-medium">Email</h3>
              </div>
              <p className="text-white text-lg ml-6">{contact.email}</p>
            </div>

            <div className="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 transition-all duration-200 hover:bg-opacity-70">
              <div className="flex items-center mb-2">
                <i className="fas fa-phone text-blue-400 mr-2"></i>
                <h3 className="text-gray-300 text-sm font-medium">Phone</h3>
              </div>
              <p className="text-white text-lg ml-6">{contact.phone}</p>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <Link
              to="/"
              className="px-5 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 flex items-center shadow-md"
            >
              <i className="fas fa-arrow-left mr-2"></i> Back
            </Link>
            <Link
              to={`/contacts/${id}/edit`}
              className="px-5 py-3 bg-gradient text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5 flex items-center"
            >
              <i className="fas fa-user-edit mr-2"></i> Edit Contact
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
