interface FooterProps {
  language: "en" | "ar";
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 ${language === "ar" ? "text-right" : ""}`}>
          <div>
            <h3 className="font-bold mb-2">
              {language === "en" ? "Report Prepared By" : "تم إعداد التقرير من قبل"}
            </h3>
            <p className="text-gray-300">Eng. Emir Ismail</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">
              {language === "en" ? "Phone" : "الهاتف"}
            </h3>
            <p className="text-gray-300">+974 3145 3911</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">
              {language === "en" ? "Email" : "البريد الإلكتروني"}
            </h3>
            <p className="text-gray-300">eng.emir.ismailoglu@gmail.com</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>
            {language === "en"
              ? "© 2025 Ezdan Real Estate. All rights reserved."
              : "© 2025 إزدان للعقارات. جميع الحقوق محفوظة."}
          </p>
        </div>
      </div>
    </footer>
  );
}
