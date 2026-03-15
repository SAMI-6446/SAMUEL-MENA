import { Download } from "lucide-react";
import ContactInfoItem from "./ConactInfoItem";
function ContactInfo({ contactInfo, handleDownloadResume }: { contactInfo: any[]; handleDownloadResume: () => void }) {
  return (
    <div>
      <h3 className="text-2xl font-bold text-white mb-8">
        Contact Information
      </h3>

            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => {
                return <ContactInfoItem key={index} info={info} />;
              })}
            </div>

            <button
              onClick={handleDownloadResume}
              className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-cyan-600 text-white rounded-xl font-semibold"
            >
              <Download size={20} />
              Download Resume
            </button>
          </div>
  )
}

export default ContactInfo;