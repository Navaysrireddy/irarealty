import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | IRA Realty',
  description: 'Privacy Policy',
};

const PrivacyPolicy = () => {
  return (
    <div className="bg-white min-h-screen w-full lg:py-24">
      <div className="container mx-auto px-6 lg:px-12 max-w-10xl">
        
        {/* Page Title */}
        <h1 className="text-[#2E2166] text-3xl lg:text-4xl font-heading font-bold uppercase tracking-wide mb-4 ">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-[#333333] font-sans text-[15px] lg:text-[16px] leading-[1.8] text-justify">
          
          <p>
            In the course of a User/Subscriber using the website <strong>www.irarealty.in</strong> ("Website") availing the Services and Facilities hereunder, <strong>IRA Realty Tech Private Limited</strong> ("Company") may become privy to the personal information of the user/subscribers, including information that is of a confidential nature.
          </p>
          
          <p>
            This Policy ("Privacy Policy") is an integral part of the Terms of Use as mentioned on the Website. This Privacy Policy is incorporated into the Terms of Use by reference. The words "You" "Your" "User" and "Subscriber" in this Privacy Policy will have the same contextual meaning unless defined otherwise.
          </p>
          
          <p>
            By visiting the website and using the Services, you agree to be bound by the terms and conditions of this Privacy Policy. If you do not agree, please do not use or access the IRA Realty Website.
          </p>
          
          <p>
            By mere use of the Website/App, you expressly consent to our use and disclosure of your personal and non-personal information in accordance with this Privacy Policy. This Privacy Policy is incorporated into and subject to the Terms of Use.
          </p>

          <p>
            The Company has taken all reasonable measures to protect the confidentiality of the personal information and its transmission through the internet, and it shall not be held liable for disclosure of the confidential information when in accordance with this Privacy Policy or in terms of the agreements, if any, with the user/subscribers. To preserve the confidentiality of all information you provide to us, the Company maintains the privacy principles mentioned hereinafter:
          </p>

          <p>
            The Company has policies and procedures concerning the collection, storage, use, and security of your information that will help protect your privacy. This Policy endeavors to help us serve you while maintaining strict privacy and security standards.
          </p>

          <p>
            The Company collects several types of information which is primarily used to serve you better and maintain authenticity of Services by identifying you. Details of such information (collectively called "Information") are as follows:
          </p>

          {/* Sub-section: Electronic Communication */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              Electronic Communication
            </h2>
            <p className="mb-4">
              When you visit our website or voluntarily send e-mails to us, you are communicating with us electronically. We will keep a record of this information so that we can respond to you periodically. We only collect information from you when you register on our website or fill out a form. Also, when filling out a form on our website, you may be asked to enter your: Name, E-mail address, or Phone / Mobile Number. You may, however, visit our website anonymously.
            </p>
            <p>
              By communicating with us and submitting your personal information and contact details, you consent to receive communication from us through Email, SMS, Call, WhatsApp or any other communication medium, even if your number has DND activated on it. You agree that all agreements, notices, disclosures, and other communications that we provide to you electronically satisfy any legal requirement that such communication be in writing.
            </p>
          </div>

          {/* Sub-section: Grievance */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              Grievance
            </h2>
            <p>
              In case of any grievance, in respect of the Privacy Policy, the Company may be contacted from Mon to Sat (10:00 to 17:00) at the following coordinates:
            </p>
            <p className="font-bold mt-2 text-[#2E2166]">
              IRA Realty Tech Pvt Ltd
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;