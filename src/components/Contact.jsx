import { MessageCircle, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 bg-blue-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-10 tracking-tight">
          Let&apos;s build the next generation of APIs.
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {/* Email */}
          <a
            href="mailto:rishabhprajapati53@gmail.com"
            className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-xl"
          >
            Contact Me
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/919265072377?text=Hi%20Rishabh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-10 py-4 rounded-2xl font-bold hover:bg-green-600 transition-all shadow-xl flex items-center gap-2"
          >
            <MessageCircle />
            WhatsApp Me
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/rishabh-prajapati"
            target="_blank"
            rel="me noopener noreferrer"
            className="bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-800 transition-all shadow-xl flex items-center gap-2"
          >
            <Linkedin />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
