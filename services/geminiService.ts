
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getRepairDiagnostic = async (issue: string, deviceModel: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Anda adalah teknisi laptop profesional di SeuramoeTech. 
                 Seorang pelanggan memiliki ${deviceModel} dengan masalah berikut: ${issue}. 
                 Berikan diagnosis terstruktur dalam Bahasa Indonesia yang mencakup:
                 1. Potensi Penyebab Akar Masalah
                 2. Estimasi Tingkat Kesulitan (1-10)
                 3. Rekomendasi Suku Cadang Pengganti
                 4. Estimasi biaya perbaikan rata-rata dalam Rupiah (IDR).`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Kesalahan Gemini:", error);
    return "Diagnosis AI saat ini tidak tersedia. Harap hubungi teknisi kami secara manual.";
  }
};

export const generateProductDescription = async (productName: string, specs: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Buatkan deskripsi produk premium yang siap dipasarkan untuk ${productName} dengan spesifikasi berikut: ${specs}. 
                 Gunakan Bahasa Indonesia yang menarik. Tekankan manfaatnya bagi profesional atau pelajar di Sumatra. Buat deskripsi yang elegan dan berorientasi teknologi.`,
    });
    return response.text;
  } catch (error) {
    return "Gagal menghasilkan deskripsi pemasaran.";
  }
};
