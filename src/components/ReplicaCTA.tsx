import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const ReplicaCTA = () => {
  return (
    <section id="call-to-action" className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
          Ready to start your Yiwu sourcing journey?
        </h2>
        <p className="text-blue-100 mb-6 max-w-2xl mx-auto">Get dedicated support, verified suppliers, and fast global fulfillment from one platform.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a href="https://yiwusourcingagent.com" target="_blank" rel="noreferrer">
            <Button className="rounded-full bg-orange-500 border-orange-500 hover:bg-orange-600" size="lg">
              Visit yiwusourcingagent
            </Button>
          </a>
          <a href="https://wa.me/18680393310" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-orange-500 text-white px-6 py-3 font-semibold hover:bg-orange-600 transition">
            <MessageCircle className="h-5 w-5" />
            WhatsApp Chat
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReplicaCTA;
