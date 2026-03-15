import { useState } from "react";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import emailjs from "@emailjs/browser";
import ContactForm from "../components/ui/ContactForm";
import ContactInfo from "../components/ui/ContactInfo";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSuccess(false);
    setIsError(false);

    try {
      await emailjs.send(
        "service_5um6kfo",
        "template_yc78go3",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "6MWa7H3sbQq1Q8p3v",
      );

      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setIsError(true);
    }

    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "samiwork0964@email.com",
      href: "mailto:samiwork0964@email.com",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "SAMI-6446",
      href: "https://github.com/SAMI-6446",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "LinkedIn",
      href: "https://linkedin.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Addis Ababa, Ethiopia",
      href: null,
    },
  ];

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Resume.pdf";
    link.download = "Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-slate-900/30 overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* CONTACT INFO */}
          <ContactInfo contactInfo={contactInfo} handleDownloadResume={handleDownloadResume} />

          {/* CONTACT FORM */}
          <ContactForm
            handleSubmit={handleSubmit}
            formData={formData}
            handleChange={handleChange}
            isSubmitting={isSubmitting}
            isSuccess={isSuccess}
            isError={isError}
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
