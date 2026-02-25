import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | IRA Realty',
  description: 'Refund & Cancellation Policy',
};

const RefundPolicy = () => {
  return (
    <div className="bg-white min-h-screen py-16 lg:py-24">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
        
        {/* Page Title */}
        <h1 className="text-[#2E2166] text-3xl lg:text-4xl font-heading font-bold uppercase tracking-wide mb-4 ">
          Refund & Cancellation Policy
        </h1>

        <div className="space-y-6 text-[#333333] font-sans text-[15px] lg:text-[16px] leading-[1.8] text-justify">
          
          {/* Delayed Payments */}
          <div>
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              DELAYED PAYMENTS:
            </h2>
            <p className="mb-3">
              In case of delayed payment of instalments/any other dues by the Applicant(s), the company may condone the delay at its discretion. In that case, an interest charge per month or for any part of a month shall be charged on such amount for the entire period of delay as prescribed in the RERA rules.
            </p>
            <p>
              The delay condonation period shall be a maximum of 2 months. If the Applicant(s) does not clear the payment due along with interest for a maximum period of 2 (two) months, then the Company shall be fully entitled to cancel the Booking/Allotment and deduct the cancellation charges as per clause no.7.
            </p>
          </div>

          {/* Cancellation Charges */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              CANCELLATION CHARGES:
            </h2>
            <p className="mb-3">
              In case of cancellation/rejection either of Provisional Booking or Allotment of the Residential Unit without any fault of the company, the company herein shall be entitled to forfeit the booking amount for the allotment. The balance amount paid by the allottee shall be returned by the company to the applicant(s).
            </p>
            <p>
              Refund shall be made to the Applicant(s) within 90 days from the date of completion of all formalities with respect to such cancellation.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;