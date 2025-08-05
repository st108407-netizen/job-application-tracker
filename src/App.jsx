import React, { useState, useEffect } from 'react';
import { Plus, Download, ExternalLink, Calendar, Building2 } from 'lucide-react';

const App = () => {
  const [applications, setApplications] = useState([
    {
      id: 1,
      companyName: 'TechCorp Remote',
      dateApplied: '2024-01-15',
      companyResponse: 'Assessment',
      jobLink: 'https://example.com/job1'
    },
    {
      id: 2,
      companyName: 'Digital Nomad Inc',
      dateApplied: '2024-01-12',
      companyResponse: 'Phone Interview',
      jobLink: 'https://example.com/job2'
    },
    {
      id: 3,
      companyName: 'Remote First Co',
      dateApplied: '2024-01-10',
      companyResponse: 'Denied',
      jobLink: 'https://example.com/job3'
    }
  ]);

  const [newApplication, setNewApplication] = useState({
    companyName: '',
    dateApplied: '',
    companyResponse: 'Assessment',
    jobLink: ''
  });

  const [editingId, setEditingId] = useState(null);

  const responseOptions = [
    'Denied',
    'Assessment',
    'Phone Interview',
    'Interview Round 1',
    'Interview Round 2',
    'Interview Round 3',
    'Job Offer'
  ];

  const addApplication = () => {
    if (newApplication.companyName && newApplication.dateApplied) {
      setApplications([
        ...applications,
        {
          id: Date.now(),
          ...newApplication
        }
      ]);
      setNewApplication({
        companyName: '',
        dateApplied: '',
        companyResponse: 'Assessment',
        jobLink: ''
      });
    }
  };

  const updateApplication = (id, field, value) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, [field]: value } : app
    ));
  };

  const deleteApplication = (id) => {
    setApplications(applications.filter(app => app.id !== id));
  };

  const exportToCSV = () => {
    const headers = ['Company Name', 'Date Applied', 'Company Response', 'Job Link'];
    const csvContent = [
      headers.join(','),
      ...applications.map(app => [
        `"${app.companyName}"`,
        app.dateApplied,
        `"${app.companyResponse}"`,
        `"${app.jobLink}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'job-applications.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getResponseColor = (response) => {
    const colors = {
      'Denied': 'bg-red-100 text-red-800 border-red-200',
      'Assessment': 'bg-blue-100 text-blue-800 border-blue-200',
      'Phone Interview': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Interview Round 1': 'bg-orange-100 text-orange-800 border-orange-200',
      'Interview Round 2': 'bg-purple-100 text-purple-800 border-purple-200',
      'Interview Round 3': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Job Offer': 'bg-green-100 text-green-800 border-green-200'
    };
    return colors[response] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
      {/* Header */}
      <div className="shadow-lg" style={{ backgroundColor: '#000000', borderBottom: '4px solid #c65cc3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                style={{ background: 'linear-gradient(135deg, #c65cc3 0%, #e879f9 100%)' }}
              >
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Job Application Tracker</h1>
                <p className="font-medium" style={{ color: '#c65cc3' }}>RemotWorkLife.co</p>
              </div>
            </div>
            <button
              onClick={exportToCSV}
              className="inline-flex items-center px-6 py-3 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
              style={{ 
                background: 'linear-gradient(135deg, #c65cc3 0%, #e879f9 100%)'
              }}
              onMouseEnter={(e) => e.target.style.background = 'linear-gradient(135deg, #b84bb8 0%, #d946ef 100%)'}
              onMouseLeave={(e) => e.target.style.background = 'linear-gradient(135deg, #c65cc3 0%, #e879f9 100%)'}
            >
              <Download className="w-5 h-5 mr-2" />
              Export to Excel
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add New Application Form */}
        <div className="bg-white rounded-2xl shadow-xl mb-8 p-8" style={{ border: '2px solid #c65cc3' }}>
          <h2 className="text-xl font-bold text-black mb-6 flex items-center">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center mr-3"
              style={{ background: 'linear-gradient(135deg, #c65cc3 0%, #e879f9 100%)' }}
            >
              <Plus className="w-5 h-5 text-white" />
            </div>
            Add New Application
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Company Name"
              value={newApplication.companyName}
              onChange={(e) => setNewApplication({...newApplication, companyName: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl transition-all duration-200 font-medium focus:outline-none"
              onFocus={(e) => {
                e.target.style.borderColor = '#c65cc3';
                e.target.style.boxShadow = '0 0 0 3px rgba(198, 92, 195, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.boxShadow = 'none';
              }}
            />
            <input
              type="date"
              value={newApplication.dateApplied}
              onChange={(e) => setNewApplication({...newApplication, dateApplied: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl transition-all duration-200 font-medium focus:outline-none"
              onFocus={(e) => {
                e.target.style.borderColor = '#c65cc3';
                e.target.style.boxShadow = '0 0 0 3px rgba(198, 92, 195, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.boxShadow = 'none';
              }}
            />
            <select
              value={newApplication.companyResponse}
              onChange={(e) => setNewApplication({...newApplication, companyResponse: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl transition-all duration-200 font-medium focus:outline-none"
              onFocus={(e) => {
                e.target.style.borderColor = '#c65cc3';
                e.target.style.boxShadow = '0 0 0 3px rgba(198, 92, 195, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.boxShadow = 'none';
              }}
            >
              {responseOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <input
              type="url"
              placeholder="Job Link (optional)"
              value={newApplication.jobLink}
              onChange={(e) => setNewApplication({...newApplication, jobLink: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl transition-all duration-200 font-medium focus:outline-none"
              onFocus={(e) => {
                e.target.style.borderColor = '#c65cc3';
                e.target.style.boxShadow = '0 0 0 3px rgba(198, 92, 195, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
          <button
            onClick={addApplication}
            className="mt-6 px-8 py-3 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
            style={{ 
              background: 'linear-gradient(135deg, #c65cc3 0%, #e879f9 100%)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'linear-gradient(135deg, #b84bb8 0%, #d946ef 100%)'}
            onMouseLeave={(e) => e.target.style.background = 'linear-gradient(135deg, #c65cc3 0%, #e879f9 100%)'}
          >
            Add Application
          </button>
        </div>

        {/* Applications Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden" style={{ border: '2px solid #c65cc3' }}>
          <div className="px-8 py-6 border-b-2" style={{ borderColor: '#c65cc3', background: 'linear-gradient(135deg, rgba(198, 92, 195, 0.1) 0%, rgba(232, 121, 249, 0.1) 100%)' }}>
            <h2 className="text-xl font-bold text-black">Your Applications ({applications.length})</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead style={{ backgroundColor: '#000000' }}>
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                    Company Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                    Date Applied
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                    Company Response
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                    Job Link
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y-2" style={{ borderColor: 'rgba(198, 92, 195, 0.1)' }}>
                {applications.map((app, index) => (
                  <tr 
                    key={app.id} 
                    className="transition-colors"
                    style={{ 
                      backgroundColor: index % 2 === 0 ? '#ffffff' : 'rgba(198, 92, 195, 0.05)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(198, 92, 195, 0.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#ffffff' : 'rgba(198, 92, 195, 0.05)'}
                  >
                    <td className="px-6 py-5 whitespace-nowrap">
                      {editingId === app.id ? (
                        <input
                          type="text"
                          value={app.companyName}
                          onChange={(e) => updateApplication(app.id, 'companyName', e.target.value)}
                          className="w-full px-3 py-2 border-2 rounded-lg font-medium focus:outline-none"
                          style={{ borderColor: '#c65cc3' }}
                        />
                      ) : (
                        <div className="text-sm font-bold text-black">{app.companyName}</div>
                      )}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      {editingId === app.id ? (
                        <input
                          type="date"
                          value={app.dateApplied}
                          onChange={(e) => updateApplication(app.id, 'dateApplied', e.target.value)}
                          className="w-full px-3 py-2 border-2 rounded-lg font-medium focus:outline-none"
                          style={{ borderColor: '#c65cc3' }}
                        />
                      ) : (
                        <div className="text-sm text-black flex items-center font-medium">
                          <Calendar className="w-4 h-4 mr-2" style={{ color: '#c65cc3' }} />
                          {new Date(app.dateApplied).toLocaleDateString()}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      {editingId === app.id ? (
                        <select
                          value={app.companyResponse}
                          onChange={(e) => updateApplication(app.id, 'companyResponse', e.target.value)}
                          className="w-full px-3 py-2 border-2 rounded-lg font-medium focus:outline-none"
                          style={{ borderColor: '#c65cc3' }}
                        >
                          {responseOptions.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : (
                        <span 
                          className={`inline-flex px-3 py-2 text-xs font-bold rounded-full border-2 ${getResponseColor(app.companyResponse)}`}
                        >
                          {app.companyResponse}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      {editingId === app.id ? (
                        <input
                          type="url"
                          value={app.jobLink}
                          onChange={(e) => updateApplication(app.id, 'jobLink', e.target.value)}
                          className="w-full px-3 py-2 border-2 rounded-lg font-medium focus:outline-none"
                          style={{ borderColor: '#c65cc3' }}
                        />
                      ) : (
                        app.jobLink ? (
                          <a
                            href={app.jobLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center font-semibold transition-colors"
                            style={{ color: '#c65cc3' }}
                            onMouseEnter={(e) => e.target.style.color = '#b84bb8'}
                            onMouseLeave={(e) => e.target.style.color = '#c65cc3'}
                          >
                            <ExternalLink className="w-4 h-4 mr-1" />
                            View Job
                          </a>
                        ) : (
                          <span className="text-gray-400 font-medium">No link</span>
                        )
                      )}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-sm font-semibold">
                      {editingId === app.id ? (
                        <div className="flex space-x-3">
                          <button
                            onClick={() => setEditingId(null)}
                            className="text-green-600 hover:text-green-800 font-bold transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="text-gray-600 hover:text-gray-800 font-bold transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex space-x-3">
                          <button
                            onClick={() => setEditingId(app.id)}
                            className="font-bold transition-colors"
                            style={{ color: '#c65cc3' }}
                            onMouseEnter={(e) => e.target.style.color = '#b84bb8'}
                            onMouseLeave={(e) => e.target.style.color = '#c65cc3'}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteApplication(app.id)}
                            className="text-red-600 hover:text-red-800 font-bold transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow-xl p-6 text-center" style={{ border: '2px solid #c65cc3' }}>
            <div className="text-3xl font-bold mb-2" style={{ color: '#c65cc3' }}>{applications.length}</div>
            <div className="text-sm font-semibold text-black uppercase tracking-wide">Total Applications</div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 text-center" style={{ border: '2px solid #c65cc3' }}>
            <div className="text-3xl font-bold text-red-600 mb-2">
              {applications.filter(app => app.companyResponse === 'Denied').length}
            </div>
            <div className="text-sm font-semibold text-black uppercase tracking-wide">Denied</div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 text-center" style={{ border: '2px solid #c65cc3' }}>
            <div className="text-3xl font-bold mb-2" style={{ color: '#c65cc3' }}>
              {applications.filter(app => app.companyResponse.includes('Interview')).length}
            </div>
            <div className="text-sm font-semibold text-black uppercase tracking-wide">Interviews</div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 text-center" style={{ border: '2px solid #c65cc3' }}>
            <div className="text-3xl font-bold text-green-600 mb-2">
              {applications.filter(app => app.companyResponse === 'Job Offer').length}
            </div>
            <div className="text-sm font-semibold text-black uppercase tracking-wide">Job Offers</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
