import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | IRA Realty',
  description: 'Terms and Conditions',
};

const TermsConditions = () => {
  return (
    <div className="bg-white min-h-screen py-16 lg:py-24">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
        
        {/* Page Title */}
        <h1 className="text-[#2E2166] text-3xl lg:text-4xl font-heading font-bold uppercase tracking-wide mb-4">
          Terms and Conditions
        </h1>

        <div className="space-y-6 text-[#333333] font-sans text-[15px] lg:text-[16px] leading-[1.8] text-justify">
          <ol className="list-decimal pl-5 space-y-2">
          <li>
             The Measurements/Specifications/Elevations/Features given in the brochure shall be provided, if any modifications are warranted due to statutory compliance, the same shall be intimated to the buyer.
          </li>
          <li>
             Registration Charges, Taxes and any statutory fees are payable as per the prevailing laws and regulations by the respective statutory authorities. These taxes/charges/fees may vary time to time and to be payable by the buyer.
          </li>
          <li>
             The saleable areas furnished in the brochures/website are inclusive of carpet area, proportionate share of common areas and wall thickness.
          </li>
          <li>
             The allotment shall be confirmed only at the remittance of the full booking amount on or before the stipulated date, failing which the allotment shall be cancelled and the paid amount shall be refunded without interest.
          </li>
          </ol>

          {/* 1. Nature of Booking */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              1. NATURE OF BOOKING:
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>This is an application for provisional booking for a Residential Unit mentioned overleaf in the project being developed by IRA Realty Tech Pvt Ltd or its special purpose company or its subsidiary.</li>
              <li>This provisional booking does not convey in favour of Applicant(s) any right, title or interest of whatsoever nature unless and until required documents such as Sale Deed/ Sub Lease Deed are executed.</li>
              <li>This provisional booking shall be confirmed only when the Applicant(s) will pay 10% of the Total Cost of the residential Unit along with the applicable tax. if the Applicant(s) fail to pay this stipulated amount within the time as agreed, the application for provisional booking shall be rejected by the company, The rejection of application form shall attract cancellation charges as per Clause 7 herein below.</li>
            </ul>
          </div>

          {/* 2. Registration */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              2. REGISTRATION & OTHER CHARGES:
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Registration Charges, Stamp duty and other incidental expenses there to are as applicable at the time of registration, shall be extra and are to be borne by the Applicant(s).</li>
              <li>Other statutory taxes/charges as applicable from time to time shall be extra and shall be paid by the Applicant(s).</li>
              <li>All the statutory charges are subject to change without any prior notice.</li>
            </ul>
          </div>

          {/* 3. Modes of Payment */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              3. MODES OF PAYMENT:
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>All payments shall be made through the DEMAND DRAFTS/CHEQUES/NEFT/RTGS etc. in favour of M/s IRA Realty Tech Pvt Ltd or its special purpose vehicle or company or its subsidiary as the case may be.</li>
              <li>All payments should be deposited only at the office of the Company. Company shall not be responsible/accountable for any payment made to agent/broker/any third person. The Applicant(S) must insist for duly signed receipt from the authorized personnel of the Company.</li>
            </ul>
          </div>

          {/* 4. Execution of Allotment Letter */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              4. Execution of Allotment Letter
            </h2>
            <p className="mb-2">
              The Allotment Letter/Builder-Buyer Agreement shall be executed by the Company after realization of 10% of Total Cost of Residential Unit along with applicable tax(es). However, issuance of Allotment Letter shall not confer any claim/right to the Applicant(s) until all the terms and conditions of the application form and Allotment letter/Builder-Buyer agreement are fulfilled and complied by the Applicant(s).
            </p>
            <p>
              After payment of the requisite amount as per clause no 4.1, the Applicant(s) will get their Allotment Letter/Builder-Buyer agreement executed from the company, failing which the provisional booking shall be canceled, and clause 7 shall become applicable.
            </p>
          </div>

          {/* 5. Housing Loans */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              5. Housing Loans
            </h2>
            <p>
              The Applicant(s) at his/her discretion and cost may avail housing loan from bank/financial institution. The company shall, under no circumstances, be held responsible for non-sanctioning of the loan to the Applicant(s) for any reason whatsoever. The payments of installments/any other dues to Company shall not be linked to the loan availed/to be availed by the Applicant(s).
            </p>
          </div>

          {/* 6. Additional & Alterations */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              6. Additional & Alterations
            </h2>
            <p>
              Cost of any additional and alterations on fittings and fixtures made over and above the specifications shown in the brochure at the request of the Applicant(s) shall be charged extra.
            </p>
          </div>

          {/* 7. Possession */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              7. Possession
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong></strong> The Company shall deliver the possession of the completed Residential Unit/Plot/Commercial Space to the Applicant(s) on payment of all dues to the company.</li>
              <li><strong></strong> In case of delay in possession beyond the agreed date and its grace period, the company shall pay delay penalty to the applicant(s) as per the rules prescribed in RERA.</li>
            </ul>
          </div>

          {/* 8. Other Terms & Conditions */}
          <div className="pt-4">
            <h2 className="text-[#2E2166] text-lg lg:text-xl font-bold uppercase mb-3">
              8. Other Terms & Conditions
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong></strong> Other terms and conditions as mentioned in Allotment Letter/Builder-Buyer agreement shall apply.</li>
              <li><strong></strong> In case the Residential Unit is completed before the scheduled date of completion, the entire balance outstanding as on such date of completion shall become due and payable notwithstanding the installment and due dates mentioned herein.</li>
              <li><strong></strong> Timely payment of installments and other dues is the essence of this provisional booking/Allotment. If the Applicant(s) fails to pay due installments and other payments as per the payment schedule, the Company shall reject/cancel the application for provisional booking/allotment of the Residential unit. After cancellation, the deposited amount shall be refunded after deducting the cancellation charges as per clause no.7 herein above.</li>
              <li><strong></strong> Addition/Deletion/Substitution of the names Allottee(s) in provisional booking shall be permitted only after prior consent of the company and payment of administrative charges to the Company.</li>
              <li><strong></strong> The Company shall not be responsible for any assurance, promise, etc. made by any dealer, channel partner, estate agent, or any unauthorized person on behalf of the company.</li>
              <li><strong></strong> In case of bookings made through a dealer, channel partner, estate agent, the Company shall not be liable for any discrepancies/variations with regard to unit number, Price, PLC, other charges, specifications, etc. between the Applicant(s) and the Company. The Applicant(s) is supposed to verify and check the offers/discounts and property details represented by the dealer, channel partner, estate agent, with the company on his/her own.</li>
            </ul>
          </div>

          {/* Declaration */}
          <div className="pt-8 font-bold border-t border-gray-100 mt-8">
            <p>
              I/We hereby declare that I/We have gone through and understood the terms and conditions mentioned herein above and shall abide by the same unconditionally.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TermsConditions;