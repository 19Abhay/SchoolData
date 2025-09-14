import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState } from 'react';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  contact: yup.string().matches(/^\d+$/, 'Contact must be a number').required('Contact is required'),
  email_id: yup.string().email('Invalid email').required('Email is required'),
  image: yup.mixed().required('Image is required'),
});

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, watch } = useForm({
    resolver: yupResolver(schema),
  });
  const [message, setMessage] = useState('');

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('address', data.address);
    formData.append('city', data.city);
    formData.append('state', data.state);
    formData.append('contact', data.contact);
    formData.append('email_id', data.email_id);
    formData.append('image', data.image[0]);

    try {
      const res = await fetch('/api/schools', {
        method: 'POST',
        body: formData,
      });
      const result = await res.json();
      if (res.ok) {
        setMessage('✅ School added successfully!');
        reset();
      } else {
        setMessage(result.error || '❌ Failed to add school');
      }
    } catch (error) {
      setMessage('❌ An error occurred');
    }
  };

  const image = watch('image');

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-2xl w-full max-w-lg p-8 space-y-6 border border-gray-200">
        <h1 className="text-3xl font-bold text-indigo-700 text-center">Add New School</h1>

        <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data" className="space-y-5">
          {[
            { label: 'School Name', name: 'name', type: 'text' },
            { label: 'Address', name: 'address', type: 'text' },
            { label: 'City', name: 'city', type: 'text' },
            { label: 'State', name: 'state', type: 'text' },
            { label: 'Contact Number', name: 'contact', type: 'text' },
            { label: 'Email Address', name: 'email_id', type: 'email' },
          ].map(({ label, name, type }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700">{label}</label>
              <input
                type={type}
                {...register(name)}
                className={`mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm transition-all duration-200
                  focus:ring-2 focus:ring-indigo-400 focus:outline-none
                  ${errors[name] ? 'border-red-500 focus:ring-red-400' : 'border-gray-300 focus:ring-indigo-400'}
                  hover:border-indigo-500`}
                placeholder={`Enter ${label.toLowerCase()}`}
              />
              {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]?.message}</p>}
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700">School Image</label>
            <input
              type="file"
              {...register('image')}
              className={`mt-1 block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0 file:text-sm file:font-semibold
                file:bg-indigo-100 file:text-indigo-700 hover:file:bg-indigo-200
                transition-all duration-200`}
            />
            {image && image.length > 0 && (
              <p className="text-sm text-gray-500 mt-1">Selected file: {image[0].name}</p>
            )}
            {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image?.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 text-white font-semibold rounded-lg transition-all duration-200
              ${isSubmitting ? 'bg-indigo-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            {isSubmitting ? 'Submitting...' : 'Add School'}
          </button>
        </form>

        {message && (
          <div className="text-center text-sm font-medium text-gray-700 mt-4 animate-fadeIn">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
