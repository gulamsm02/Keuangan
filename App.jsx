import React, { useState, useEffect } from 'react';
import { 
  Wallet, 
  RefreshCw, 
  LogOut,
  User,
  ArrowUpRight,
  ArrowDownLeft,
  Settings,
  X,
  Mail,
  ShieldCheck,
  LayoutDashboard,
  FileDown,
  FileText
} from 'lucide-react';

const App = () => {
  const [userData, setUserData] = useState({
    email: 'gulamsm02@gmail.com'
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isExportingCSV, setIsExportingCSV] = useState(false);
  const [isExportingPDF, setIsExportingPDF] = useState(false);

  // Load Library PDF secara dinamis
  const loadPDFLibraries = async () => {
    if (window.jspdf) return true;
    try {
      await Promise.all([
        import('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'),
        import('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js')
      ]);
      return true;
    } catch (err) {
      console.error("Gagal memuat library PDF:", err);
      return false;
    }
  };

  // Fungsi Export ke CSV
  const handleExportCSV = () => {
    setIsExportingCSV(true);
    const reportData = [
      ["Kategori", "Nilai"],
      ["Email Akun", userData.email],
      ["Total Saldo", "6750000"],
      ["Total Pemasukan", "6750000"],
      ["Total Pengeluaran", "0"],
      ["Tanggal Laporan", new Date().toLocaleString()]
    ];
    const csvContent = reportData.map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Laporan_SakuDigital_${userData.email.split('@')[0]}.csv`);
    document.body.appendChild(link);
    
    setTimeout(() => {
      link.click();
      document.body.removeChild(link);
      setIsExportingCSV(false);
    }, 800);
  };

  // Fungsi Export ke PDF dengan Logo
  const handleExportPDF = async () => {
    setIsExportingPDF(true);
    const success = await loadPDFLibraries();
    
    if (!success) {
      alert("Gagal memuat sistem PDF. Periksa koneksi internet.");
      setIsExportingPDF(false);
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Gambar Logo Sederhana (Base64 Circle Icon)
    // Ini adalah representasi logo SakuDigital dalam PDF
    doc.setFillColor(79, 70, 229); // Indigo
    doc.circle(22, 22, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text("S", 20.5, 23.5);

    // Header PDF
    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229); 
    doc.text("SakuDigitalKu", 34, 24);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Laporan Keuangan Digital - ${userData.email}`, 34, 30);
    doc.text(`Dicetak pada: ${new Date().toLocaleString()}`, 14, 45);
    
    // Garis Pemisah
    doc.setDrawColor(230);
    doc.line(14, 48, 196, 48);

    // Tabel Data
    const tableData = [
      ["Keterangan Akun", userData.email],
      ["Status Akun", "Terverifikasi (Admin)"],
      ["Total Saldo Saat Ini", "Rp 6.750.000"],
      ["Total Pemasukan", "Rp 6.750.000"],
      ["Total Pengeluaran", "Rp 0"],
      ["Kesehatan Finansial", "Sangat Baik"]
    ];

    doc.autoTable({
      startY: 55,
      head: [['Deskripsi', 'Detail Informasi']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillStyle: [79, 70, 229], fontStyle: 'bold' },
      styles: { fontSize: 10, cellPadding: 5 }
    });

    // Footer
    const finalY = doc.lastAutoTable.finalY || 150;
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text("Dokumen ini dihasilkan secara otomatis oleh sistem SakuDigitalKu.", 14, finalY + 10);
    doc.text("Segala bentuk transaksi telah diverifikasi melalui enkripsi sistem.", 14, finalY + 15);

    doc.save(`Laporan_SakuDigital_${userData.email.split('@')[0]}.pdf`);
    setIsExportingPDF(false);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsLoggingOut(false);
    }, 1000);
  };

  const getInitials = (email) => {
    return email ? email.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans relative">
      
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg">
              <Wallet className="text-white w-5 h-5" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-xl tracking-tight text-slate-800">SakuDigitalKu</span>
              <span className="text-[9px] font-bold text-emerald-500 flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> SISTEM ONLINE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-sm font-black text-slate-800 uppercase">Administrator</span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wider">{userData.email}</span>
            </div>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="h-11 w-11 bg-indigo-600 rounded-2xl flex items-center justify-center border-2 border-white shadow-xl hover:scale-105 transition-all active:scale-95"
            >
               <span className="font-black text-white text-lg">{getInitials(userData.email)}</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 bg-[#3d3fb5] rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[220px]">
              <div>
                <p className="text-indigo-200 text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">Total Saldo Tersimpan</p>
                <h2 className="text-4xl font-black tracking-tight">Rp 6.750.000</h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div>
                <p className="text-[10px] font-bold text-indigo-300">Akun: {userData.email}</p>
              </div>
              <div className="absolute top-1/2 right-4 -translate-y-1/2 opacity-10"><Wallet size={120} /></div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border border-emerald-100 shadow-sm border-t-[6px] border-t-emerald-500 flex flex-col justify-between">
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Total Pemasukan</p>
                <h2 className="text-3xl font-black text-slate-800">Rp 6.750.000</h2>
              </div>
              <div className="text-emerald-500 font-black text-[10px] flex items-center gap-2"><ArrowDownLeft size={14} /> DANA MASUK TERVERIFIKASI</div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border border-rose-100 shadow-sm border-t-[6px] border-t-rose-500 flex flex-col justify-between">
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Total Pengeluaran</p>
                <h2 className="text-3xl font-black text-slate-800">Rp 0</h2>
              </div>
              <div className="text-rose-500 font-black text-[10px] flex items-center gap-2"><ArrowUpRight size={14} /> PENGELUARAN TERKONTROL</div>
            </div>
          </div>

          {/* Visualisasi Dashboard */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
             <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
               <div>
                 <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                   <LayoutDashboard size={20} className="text-indigo-600" />
                   Visualisasi Arus Kas
                 </h3>
                 <p className="text-slate-400 text-sm font-medium">Laporan ringkasan aktivitas akun {userData.email}</p>
               </div>
               
               <div className="flex gap-2">
                 <button 
                  onClick={handleExportCSV}
                  disabled={isExportingCSV}
                  className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-200 transition-all active:scale-95 disabled:opacity-50"
                 >
                   <FileDown size={14} />
                   {isExportingCSV ? 'CSV...' : 'Unduh CSV'}
                 </button>

                 <button 
                  onClick={handleExportPDF}
                  disabled={isExportingPDF}
                  className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-slate-200"
                 >
                   {isExportingPDF ? (
                     <RefreshCw size={14} className="animate-spin" />
                   ) : (
                     <FileText size={14} />
                   )}
                   {isExportingPDF ? 'PDF...' : 'Unduh PDF'}
                 </button>
               </div>
             </div>
             
             <div className="h-64 w-full flex items-end gap-12 px-12 border-b border-slate-100 pb-2 relative">
                <div className="flex-1 flex flex-col items-center">
                   <div className="w-full max-w-[80px] bg-emerald-500 rounded-t-2xl h-[180px] shadow-lg shadow-emerald-100"></div>
                   <span className="absolute -bottom-8 text-[10px] font-black text-slate-400">MASUK</span>
                </div>
                <div className="flex-1 flex flex-col items-center">
                   <div className="w-full max-w-[80px] bg-rose-200 rounded-t-2xl h-[4px]"></div>
                   <span className="absolute -bottom-8 text-[10px] font-black text-slate-400">KELUAR</span>
                </div>
             </div>
          </div>
        </div>
      </main>

      {/* MODAL PROFIL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="relative bg-white w-full max-w-sm rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-indigo-600 h-32 relative flex items-end justify-center">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white">
                <X size={16}/>
              </button>
              <div className="translate-y-1/2 h-24 w-24 bg-white rounded-[2rem] shadow-2xl border-4 border-white flex items-center justify-center">
                <span className="text-4xl font-black text-indigo-600">{getInitials(userData.email)}</span>
              </div>
            </div>
            
            <div className="px-10 pt-16 pb-10 text-center">
              <h3 className="text-xl font-black text-slate-800 mb-1">User Administrator</h3>
              <p className="text-emerald-500 text-[10px] font-black flex items-center justify-center gap-1 mb-8 tracking-widest uppercase">
                <ShieldCheck size={16}/> Akses Terverifikasi
              </p>

              <div className="space-y-4 text-left">
                <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 flex items-center gap-4">
                  <div className="p-3 bg-white rounded-2xl shadow-sm">
                    <Mail size={16} className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-tighter">Email Terdaftar</p>
                    <p className="text-sm font-black text-slate-700">{userData.email}</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 flex items-center gap-4">
                  <div className="p-3 bg-white rounded-2xl shadow-sm">
                    <Settings size={16} className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-tighter">Status Sesi</p>
                    <p className="text-sm font-black text-emerald-600">Aktif & Online</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleLogout}
                disabled={isLoggingOut}
                className={`w-full mt-10 flex items-center justify-center gap-3 p-5 rounded-[2rem] font-black text-sm transition-all active:scale-95 shadow-lg shadow-rose-100 ${
                  isLoggingOut ? 'bg-slate-100 text-slate-400' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                }`}
              >
                <LogOut size={16} />
                {isLoggingOut ? 'MENGELUARKAN...' : 'KELUAR APLIKASI'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;