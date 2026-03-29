import { ShieldCheck } from "lucide-react";

const BusinessLicense = () => {
    return (
        <section className="py-16 bg-gradient-to-r from-gray-50 to-blue-50">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <ShieldCheck className="h-12 w-12 text-orange mx-auto mb-4" />
                        <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
                            正规注册公司 / Legally Registered Company
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                            深圳优尼全球国际贸易有限公司正式注册并获得中国政府颁发的合法营业执照，确保您的业务安全可靠。
                        </p>
                        <p className="text-sm text-muted-foreground/70 mt-2">
                            Shenzhen Uni Global International Trade Co., Ltd. is officially registered with valid business license issued by Chinese government.
                        </p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 max-w-3xl mx-auto">
                        <img
                            src="/certificate license .jpeg"
                            alt="Business License - 深圳优尼全球国际贸易有限公司"
                            className="w-full max-h-[500px] object-contain rounded-xl shadow-md mx-auto"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BusinessLicense;

