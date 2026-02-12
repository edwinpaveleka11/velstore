"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { formatPrice } from "@/lib/utils";
import {
  Lock,
  Truck,
  ArrowLeft,
  CreditCard,
  CheckCircle,
  Wallet,
  Building2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// ─── Type Definitions ───────────────────────────────────────────────────────
interface InfoPengiriman {
  namaLengkap: string;
  email: string;
  telepon: string;
  alamat: string;
  kota: string;
  kodePos: string;
}

type MetodePembayaran = "transfer_bank" | "ewallet" | "cod";

interface InfoPembayaran {
  metodePembayaran: MetodePembayaran;
  // Transfer Bank
  namaBank?: string;
  nomorRekening?: string;
  namaRekening?: string;
  // E-Wallet
  jenisEwallet?: string;
  nomorEwallet?: string;
  namaEwallet?: string;
}

type ErrorPengiriman = Partial<Record<keyof InfoPengiriman, string>>;
type ErrorPembayaran = {
  namaBank?: string;
  nomorRekening?: string;
  namaRekening?: string;
  jenisEwallet?: string;
  nomorEwallet?: string;
  namaEwallet?: string;
};

// ─── Validation Helpers ─────────────────────────────────────────────────────
const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPhone = (phone: string) =>
  /^(\+62|62|0)[0-9]{9,12}$/.test(phone.replace(/\s/g, ""));
const isValidRekening = (num: string) => /^\d{10,16}$/.test(num);

function validasiPengiriman(info: InfoPengiriman): ErrorPengiriman {
  const errors: ErrorPengiriman = {};
  if (!info.namaLengkap.trim()) errors.namaLengkap = "Wajib diisi";
  if (!info.email.trim()) errors.email = "Wajib diisi";
  else if (!isValidEmail(info.email)) errors.email = "Format email tidak valid";
  if (!info.telepon.trim()) errors.telepon = "Wajib diisi";
  else if (!isValidPhone(info.telepon))
    errors.telepon = "Format nomor tidak valid";
  if (!info.alamat.trim()) errors.alamat = "Wajib diisi";
  if (!info.kota.trim()) errors.kota = "Wajib diisi";
  if (!info.kodePos.trim()) errors.kodePos = "Wajib diisi";
  return errors;
}

function validasiPembayaran(info: InfoPembayaran): ErrorPembayaran {
  const errors: ErrorPembayaran = {};

  if (info.metodePembayaran === "transfer_bank") {
    if (!info.namaBank) errors.namaBank = "Pilih bank";
    if (!info.nomorRekening?.trim()) errors.nomorRekening = "Wajib diisi";
    else if (!isValidRekening(info.nomorRekening))
      errors.nomorRekening = "Nomor rekening tidak valid";
    if (!info.namaRekening?.trim()) errors.namaRekening = "Wajib diisi";
  } else if (info.metodePembayaran === "ewallet") {
    if (!info.jenisEwallet) errors.jenisEwallet = "Pilih e-wallet";
    if (!info.nomorEwallet?.trim()) errors.nomorEwallet = "Wajib diisi";
    else if (!isValidPhone(info.nomorEwallet))
      errors.nomorEwallet = "Nomor tidak valid";
    if (!info.namaEwallet?.trim()) errors.namaEwallet = "Wajib diisi";
  }

  return errors;
}

// ─── Reusable Input Components ──────────────────────────────────────────────
function InputField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

// ─── Data Bank & E-Wallet ───────────────────────────────────────────────────
const daftarBank = [
  { value: "bca", label: "BCA", logo: "/images/banks/bca.png" },
  { value: "mandiri", label: "Mandiri", logo: "/images/banks/mandiri.png" },
  { value: "bri", label: "BRI", logo: "/images/banks/bri.png" },
  { value: "bni", label: "BNI", logo: "/images/banks/bni.png" },
  { value: "cimb", label: "CIMB Niaga", logo: "/images/banks/cimb.png" },
  { value: "permata", label: "Permata", logo: "/images/banks/permata.png" },
  { value: "seabank", label: "Seabank", logo: "/images/banks/seabank.png" },
];

const daftarEwallet = [
  { value: "gopay", label: "GoPay", logo: "/images/ewallets/gopay.png" },
  { value: "ovo", label: "OVO", logo: "/images/ewallets/ovo.png" },
  { value: "dana", label: "DANA", logo: "/images/ewallets/dana.png" },
  { value: "shopeepay", label: "ShopeePay", logo: "/images/ewallets/shopeepay.png" },
  { value: "linkaja", label: "LinkAja", logo: "/images/ewallets/linkaja.png" },
];

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const cart = useStore((state) => state.cart);
  const clearCart = useStore((state) => state.clearCart);
  const [step, setStep] = useState<"shipping" | "payment" | "confirmation">(
    "shipping",
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [totalPesanan, setTotalPesanan] = useState(0); // Menyimpan total sebelum cart dibersihkan

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  // ── Form State ─────────────────────────────────────────────────────────────
  const [infoPengiriman, setInfoPengiriman] = useState<InfoPengiriman>({
    namaLengkap: "",
    email: "",
    telepon: "",
    alamat: "",
    kota: "",
    kodePos: "",
  });

  const [infoPembayaran, setInfoPembayaran] = useState<InfoPembayaran>({
    metodePembayaran: "transfer_bank",
  });

  // ── Errors ─────────────────────────────────────────────────────────────────
  const [errorPengiriman, setErrorPengiriman] = useState<ErrorPengiriman>({});
  const [errorPembayaran, setErrorPembayaran] = useState<ErrorPembayaran>({});

  // ── Shared input className ─────────────────────────────────────────────────
  const inputClass = (hasError: boolean) =>
    `w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors ${
      hasError
        ? "border-red-400 focus:ring-red-300 bg-red-50"
        : "focus:ring-primary-500"
    }`;

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handlePengirimanChange = (
    field: keyof InfoPengiriman,
    value: string,
  ) => {
    // Validasi khusus untuk field yang hanya boleh angka
    if (field === "telepon") {
      // Hanya izinkan angka, +, -, (, ), dan spasi untuk nomor telepon
      value = value.replace(/[^\d+\-() ]/g, "");
    } else if (field === "kodePos") {
      // Hanya izinkan angka untuk kode pos
      value = value.replace(/\D/g, "");
    }

    setInfoPengiriman((prev) => ({ ...prev, [field]: value }));
    if (errorPengiriman[field]) {
      setErrorPengiriman((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePembayaranChange = (field: keyof InfoPembayaran, value: any) => {
    // Validasi khusus untuk field yang hanya boleh angka
    if (field === "nomorRekening") {
      // Hanya izinkan angka untuk nomor rekening
      value = value.replace(/\D/g, "");
    } else if (field === "nomorEwallet") {
      // Hanya izinkan angka, +, -, (, ), dan spasi untuk nomor HP e-wallet
      value = value.replace(/[^\d+\-() ]/g, "");
    }

    setInfoPembayaran((prev) => ({ ...prev, [field]: value }));
    if (errorPembayaran[field as keyof ErrorPembayaran]) {
      setErrorPembayaran((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePengirimanSubmit = () => {
    const errors = validasiPengiriman(infoPengiriman);
    if (Object.keys(errors).length > 0) {
      setErrorPengiriman(errors);
      return;
    }
    setErrorPengiriman({});
    setStep("payment");
  };

  const handlePembayaranSubmit = () => {
    const errors = validasiPembayaran(infoPembayaran);
    if (Object.keys(errors).length > 0) {
      setErrorPembayaran(errors);
      return;
    }
    setErrorPembayaran({});
    setIsProcessing(true);

    // Simpan total sebelum cart dibersihkan
    setTotalPesanan(total);

    setTimeout(() => {
      setIsProcessing(false);
      setStep("confirmation");
      clearCart();
    }, 2000);
  };

  // ── Confirmation Screen ────────────────────────────────────────────────────
  if (step === "confirmation") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border p-10 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Pesanan Dikonfirmasi!
          </h1>
          <p className="text-gray-500 mb-1">Terima kasih atas pembelian Anda</p>
          <p className="text-sm text-gray-400 mb-6">
            Order #ORD-{Date.now().toString().slice(-8)}
          </p>
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total Pesanan</span>
              <span className="font-bold text-gray-900">
                {formatPrice(totalPesanan)}
              </span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-gray-500">Estimasi Pengiriman</span>
              <span className="font-medium text-gray-700">3-5 Hari Kerja</span>
            </div>
          </div>
          <Link href="/" className="block w-full btn btn-primary text-center">
            Lanjut Belanja
          </Link>
          <Link
            href="/account"
            className="block w-full text-sm text-gray-500 hover:text-primary-600 mt-3 py-2 transition-colors"
          >
            Lihat Detail Pesanan
          </Link>
        </div>
      </div>
    );
  }

  // ── Empty Cart ─────────────────────────────────────────────────────────────
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center py-20">
          <p className="text-xl text-gray-500 mb-4">Keranjang Anda kosong</p>
          <Link href="/products" className="btn btn-primary inline-flex">
            Lihat Produk
          </Link>
        </div>
      </div>
    );
  }

  // ── Main Layout ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container-custom py-5">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Kembali ke Toko</span>
            </Link>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">Pembayaran Aman</span>
            </div>
          </div>

          {/* Steps */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {(
              [
                { id: "shipping" as const, label: "Pengiriman", index: 0 },
                { id: "payment" as const, label: "Pembayaran", index: 1 },
                { id: "confirmation" as const, label: "Konfirmasi", index: 2 },
              ] as const
            ).map((s, i) => {
              const stepIndex =
                step === "shipping" ? 0 : step === "payment" ? 1 : 2;
              const isComplete = stepIndex > s.index;
              const isCurrent = step === s.id;

              return (
                <div key={s.id} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCurrent
                        ? "bg-primary-600 text-white"
                        : isComplete
                          ? "bg-green-500 text-white"
                          : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {isComplete ? "✓" : i + 1}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:block ${isCurrent ? "text-primary-600" : "text-gray-500"}`}
                  >
                    {s.label}
                  </span>
                  {i < 2 && <div className="w-8 h-0.5 bg-gray-200" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container-custom py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left - Form */}
          <div className="flex-1">
            {/* Shipping Form */}
            {step === "shipping" && (
              <div className="bg-white rounded-2xl shadow-sm border p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Truck className="w-5 h-5 text-primary-600" />
                  <h2 className="text-lg font-bold text-gray-900">
                    Informasi Pengiriman
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Nama Lengkap"
                      error={errorPengiriman.namaLengkap}
                    >
                      <input
                        type="text"
                        value={infoPengiriman.namaLengkap}
                        onChange={(e) =>
                          handlePengirimanChange("namaLengkap", e.target.value)
                        }
                        placeholder="Edwin Pavel Ekapagliuca"
                        className={inputClass(!!errorPengiriman.namaLengkap)}
                      />
                    </InputField>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="Email" error={errorPengiriman.email}>
                      <input
                        type="email"
                        value={infoPengiriman.email}
                        onChange={(e) =>
                          handlePengirimanChange("email", e.target.value)
                        }
                        placeholder="edwinpaveleka@contoh.com"
                        className={inputClass(!!errorPengiriman.email)}
                      />
                    </InputField>
                    <InputField label="Telepon" error={errorPengiriman.telepon}>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={infoPengiriman.telepon}
                        onChange={(e) =>
                          handlePengirimanChange("telepon", e.target.value)
                        }
                        placeholder="081234567890"
                        className={inputClass(!!errorPengiriman.telepon)}
                      />
                    </InputField>
                  </div>

                  <InputField label="Alamat" error={errorPengiriman.alamat}>
                    <input
                      type="text"
                      value={infoPengiriman.alamat}
                      onChange={(e) =>
                        handlePengirimanChange("alamat", e.target.value)
                      }
                      placeholder="Jl. Adi Sucipto No. 123"
                      className={inputClass(!!errorPengiriman.alamat)}
                    />
                  </InputField>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <InputField label="Kota" error={errorPengiriman.kota}>
                      <input
                        type="text"
                        value={infoPengiriman.kota}
                        onChange={(e) =>
                          handlePengirimanChange("kota", e.target.value)
                        }
                        placeholder="Surakarta"
                        className={inputClass(!!errorPengiriman.kota)}
                      />
                    </InputField>
                    <InputField
                      label="Kode Pos"
                      error={errorPengiriman.kodePos}
                    >
                      <input
                        type="text"
                        inputMode="numeric"
                        value={infoPengiriman.kodePos}
                        onChange={(e) =>
                          handlePengirimanChange("kodePos", e.target.value)
                        }
                        placeholder="57378"
                        maxLength={5}
                        className={inputClass(!!errorPengiriman.kodePos)}
                      />
                    </InputField>
                  </div>

                  <button
                    onClick={handlePengirimanSubmit}
                    className="w-full btn btn-primary mt-2"
                  >
                    Lanjut ke Pembayaran
                  </button>
                </div>
              </div>
            )}

            {/* Payment Form */}
            {step === "payment" && (
              <div className="bg-white rounded-2xl shadow-sm border p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Wallet className="w-5 h-5 text-primary-600" />
                  <h2 className="text-lg font-bold text-gray-900">
                    Metode Pembayaran
                  </h2>
                </div>

                {/* Pilihan Metode Pembayaran */}
                <div className="space-y-3 mb-6">
                  <button
                    onClick={() =>
                      handlePembayaranChange(
                        "metodePembayaran",
                        "transfer_bank",
                      )
                    }
                    className={`w-full flex items-center gap-3 p-4 border-2 rounded-xl transition-all ${
                      infoPembayaran.metodePembayaran === "transfer_bank"
                        ? "border-primary-600 bg-primary-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Building2 className="w-5 h-5 text-primary-600" />
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-gray-900">
                        Transfer Bank
                      </p>
                      <p className="text-xs text-gray-500">
                        BCA, Mandiri, BRI, BNI, dll
                      </p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        infoPembayaran.metodePembayaran === "transfer_bank"
                          ? "border-primary-600 bg-primary-600"
                          : "border-gray-300"
                      }`}
                    >
                      {infoPembayaran.metodePembayaran === "transfer_bank" && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  </button>

                  <button
                    onClick={() =>
                      handlePembayaranChange("metodePembayaran", "ewallet")
                    }
                    className={`w-full flex items-center gap-3 p-4 border-2 rounded-xl transition-all ${
                      infoPembayaran.metodePembayaran === "ewallet"
                        ? "border-primary-600 bg-primary-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Wallet className="w-5 h-5 text-primary-600" />
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-gray-900">E-Wallet</p>
                      <p className="text-xs text-gray-500">
                        GoPay, OVO, DANA, ShopeePay
                      </p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        infoPembayaran.metodePembayaran === "ewallet"
                          ? "border-primary-600 bg-primary-600"
                          : "border-gray-300"
                      }`}
                    >
                      {infoPembayaran.metodePembayaran === "ewallet" && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  </button>

                  <button
                    onClick={() =>
                      handlePembayaranChange("metodePembayaran", "cod")
                    }
                    className={`w-full flex items-center gap-3 p-4 border-2 rounded-xl transition-all ${
                      infoPembayaran.metodePembayaran === "cod"
                        ? "border-primary-600 bg-primary-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-primary-600" />
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-gray-900">
                        COD (Bayar di Tempat)
                      </p>
                      <p className="text-xs text-gray-500">
                        Bayar saat barang diterima
                      </p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        infoPembayaran.metodePembayaran === "cod"
                          ? "border-primary-600 bg-primary-600"
                          : "border-gray-300"
                      }`}
                    >
                      {infoPembayaran.metodePembayaran === "cod" && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  </button>
                </div>

                {/* Form Transfer Bank */}
                {infoPembayaran.metodePembayaran === "transfer_bank" && (
                  <div className="space-y-4 border-t pt-6">
                    <InputField
                      label="Pilih Bank"
                      error={errorPembayaran.namaBank}
                    >
                      <select
                        value={infoPembayaran.namaBank || ""}
                        onChange={(e) =>
                          handlePembayaranChange("namaBank", e.target.value)
                        }
                        className={inputClass(!!errorPembayaran.namaBank)}
                      >
                        <option value="">-- Pilih Bank --</option>
                        {daftarBank.map((bank) => (
                          <option key={bank.value} value={bank.value}>
                            {bank.label}
                          </option>
                        ))}
                      </select>
                    </InputField>

                    {infoPembayaran.namaBank && (
                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border">
                        <Image
                          src={
                            daftarBank.find(
                              (b) => b.value === infoPembayaran.namaBank,
                            )?.logo || ""
                          }
                          alt={
                            daftarBank.find(
                              (b) => b.value === infoPembayaran.namaBank,
                            )?.label || ""
                          }
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                        <span className="text-sm font-medium text-gray-700">
                          {
                            daftarBank.find(
                              (b) => b.value === infoPembayaran.namaBank,
                            )?.label
                          }
                        </span>
                      </div>
                    )}

                    <InputField
                      label="Nomor Rekening"
                      error={errorPembayaran.nomorRekening}
                    >
                      <input
                        type="text"
                        inputMode="numeric"
                        value={infoPembayaran.nomorRekening || ""}
                        onChange={(e) =>
                          handlePembayaranChange(
                            "nomorRekening",
                            e.target.value,
                          )
                        }
                        placeholder="1234567890"
                        maxLength={16}
                        className={inputClass(!!errorPembayaran.nomorRekening)}
                      />
                    </InputField>

                    <InputField
                      label="Nama Pemilik Rekening"
                      error={errorPembayaran.namaRekening}
                    >
                      <input
                        type="text"
                        value={infoPembayaran.namaRekening || ""}
                        onChange={(e) =>
                          handlePembayaranChange("namaRekening", e.target.value)
                        }
                        placeholder="Nama sesuai rekening"
                        className={inputClass(!!errorPembayaran.namaRekening)}
                      />
                    </InputField>
                  </div>
                )}

                {/* Form E-Wallet */}
                {infoPembayaran.metodePembayaran === "ewallet" && (
                  <div className="space-y-4 border-t pt-6">
                    <InputField
                      label="Pilih E-Wallet"
                      error={errorPembayaran.jenisEwallet}
                    >
                      <select
                        value={infoPembayaran.jenisEwallet || ""}
                        onChange={(e) =>
                          handlePembayaranChange("jenisEwallet", e.target.value)
                        }
                        className={inputClass(!!errorPembayaran.jenisEwallet)}
                      >
                        <option value="">-- Pilih E-Wallet --</option>
                        {daftarEwallet.map((wallet) => (
                          <option key={wallet.value} value={wallet.value}>
                            {wallet.label}
                          </option>
                        ))}
                      </select>
                    </InputField>

                    {infoPembayaran.jenisEwallet && (
                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border">
                        <Image
                          src={
                            daftarEwallet.find(
                              (w) => w.value === infoPembayaran.jenisEwallet,
                            )?.logo || ""
                          }
                          alt={
                            daftarEwallet.find(
                              (w) => w.value === infoPembayaran.jenisEwallet,
                            )?.label || ""
                          }
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                        <span className="text-sm font-medium text-gray-700">
                          {
                            daftarEwallet.find(
                              (w) => w.value === infoPembayaran.jenisEwallet,
                            )?.label
                          }
                        </span>
                      </div>
                    )}

                    <InputField
                      label="Nomor HP Terdaftar"
                      error={errorPembayaran.nomorEwallet}
                    >
                      <input
                        type="text"
                        inputMode="numeric"
                        value={infoPembayaran.nomorEwallet || ""}
                        onChange={(e) =>
                          handlePembayaranChange("nomorEwallet", e.target.value)
                        }
                        placeholder="081234567890"
                        className={inputClass(!!errorPembayaran.nomorEwallet)}
                      />
                    </InputField>

                    <InputField
                      label="Nama Akun E-Wallet"
                      error={errorPembayaran.namaEwallet}
                    >
                      <input
                        type="text"
                        value={infoPembayaran.namaEwallet || ""}
                        onChange={(e) =>
                          handlePembayaranChange("namaEwallet", e.target.value)
                        }
                        placeholder="Nama sesuai akun"
                        className={inputClass(!!errorPembayaran.namaEwallet)}
                      />
                    </InputField>
                  </div>
                )}

                {/* Info COD */}
                {infoPembayaran.metodePembayaran === "cod" && (
                  <div className="border-t pt-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-900 font-medium mb-2">
                        ℹ️ Informasi COD
                      </p>
                      <ul className="text-sm text-blue-800 space-y-1">
                        <li>• Pembayaran dilakukan saat barang diterima</li>
                        <li>• Siapkan uang pas sesuai total pembayaran</li>
                        <li>• Periksa barang sebelum melakukan pembayaran</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep("shipping")}
                    className="flex-1 btn btn-outline"
                  >
                    Kembali
                  </button>
                  <button
                    onClick={handlePembayaranSubmit}
                    disabled={isProcessing}
                    className="flex-1 btn btn-primary disabled:opacity-60"
                  >
                    {isProcessing
                      ? "Memproses..."
                      : `Bayar ${formatPrice(total)}`}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 mt-4">
                  <Lock className="w-3.5 h-3.5 text-gray-400" />
                  <p className="text-xs text-gray-400">
                    Pembayaran Anda aman dan terenkripsi
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right - Order Summary */}
          <aside className="lg:w-96 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border p-6 sticky top-24">
              <h3 className="font-bold text-gray-900 text-lg mb-5">
                Ringkasan Pesanan
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-14 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute -top-1.5 -right-1.5 bg-primary-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.name}
                      </p>
                      {item.selectedColor && (
                        <p className="text-xs text-gray-400">
                          {item.selectedColor}
                        </p>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t mt-5 pt-5 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Ongkir</span>
                  <span
                    className={
                      shipping === 0 ? "text-green-600 font-semibold" : ""
                    }
                  >
                    {shipping === 0 ? "GRATIS" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Pajak</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
