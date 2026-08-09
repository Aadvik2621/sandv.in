/**
 * Site navigation — the complete 200-item menu tree of www.sandv.in.
 *
 * Every label is reproduced verbatim from the live site. Routes are rewritten
 * to the rebuilt pages where one exists; Acts, Rules, Forms, Bulletins and
 * Links resolve to the legacy reference library on www.sandv.in.
 *
 * GENERATED from the live-site crawl — do not hand-edit labels.
 */

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const navigation: NavItem[] = [
  {
    "label": "Home",
    "href": "/"
  },
  {
    "label": "Services",
    "href": "#",
    "children": [
      {
        "label": "Audit and Advisory",
        "href": "/services/audit-and-advisory"
      },
      {
        "label": "Tax Advisory and Management",
        "href": "/services/tax-advisory-and-management"
      },
      {
        "label": "Accounting Process Outsourcing",
        "href": "/services/accounting-process-outsourcing"
      },
      {
        "label": "Management Consulting",
        "href": "/services/management-consulting"
      },
      {
        "label": "Virtual CFOs",
        "href": "/services/virtual-cfos"
      },
      {
        "label": "Financial Structuring and Transaction",
        "href": "/services/financial-structuring-and-transaction"
      },
      {
        "label": "Technology Consulting",
        "href": "/services/technology-consulting"
      },
      {
        "label": "Company Secretarial Services",
        "href": "/services/company-secretarial-services"
      }
    ]
  },
  {
    "label": "Our Partners",
    "href": "/partners"
  },
  {
    "label": "Knowledge Bank",
    "href": "/knowledge",
    "children": [
      {
        "label": "Calculators",
        "href": "#",
        "children": [
          {
            "label": "GST MRP Calculator",
            "href": "/knowledge/calculators/gst-mrp-calculator"
          },
          {
            "label": "GST Rate Calculator",
            "href": "/knowledge/calculators/gst-rate-calculator"
          },
          {
            "label": "GST Calculator",
            "href": "/knowledge/calculators/gst-calculator"
          },
          {
            "label": "Tax Calculator",
            "href": "/knowledge/calculators/tax-calculator"
          },
          {
            "label": "TDS Calculator",
            "href": "/knowledge/calculators/tds-calculator"
          },
          {
            "label": "Calculate Net Profit",
            "href": "/knowledge/calculators/calculate-net-profit"
          },
          {
            "label": "Calculate Net Worth",
            "href": "/knowledge/calculators/calculate-net-worth"
          },
          {
            "label": "Effective Capital",
            "href": "/knowledge/calculators/effective-capital"
          },
          {
            "label": "HRA",
            "href": "/knowledge/calculators/hra"
          },
          {
            "label": "NSC",
            "href": "/knowledge/calculators/nsc"
          },
          {
            "label": "EMI",
            "href": "/knowledge/calculators/emi"
          },
          {
            "label": "Auto Loan Calculator",
            "href": "/knowledge/calculators/auto-loan-calculator"
          },
          {
            "label": "Home Loan Calculator",
            "href": "/knowledge/calculators/home-loan-calculator"
          },
          {
            "label": "Get No. Of Installment",
            "href": "/knowledge/calculators/get-no-of-installment"
          },
          {
            "label": "RERA Calculator",
            "href": "#",
            "children": [
              {
                "label": "Developers Calculator",
                "href": "/knowledge/calculators/developers-calculator"
              },
              {
                "label": "Home Buyer Delay Interest",
                "href": "/knowledge/calculators/home-buyer-delay-interest"
              },
              {
                "label": "Home Buyer Refund",
                "href": "/knowledge/calculators/home-buyer-refund"
              }
            ]
          }
        ]
      },
      {
        "label": "Bulletins",
        "href": "#",
        "children": [
          {
            "label": "RBI SEBI",
            "href": "https://www.sandv.in/resources/Bulletins/RBISEBI/RBISEBI.aspx"
          },
          {
            "label": "Notification",
            "href": "https://www.sandv.in/notificationsearch/Bulletins/Notification/BullNotification/Notification.aspx"
          },
          {
            "label": "Circular",
            "href": "https://www.sandv.in/notificationsearch/Bulletins/Circular/BullNotification/Circular.aspx"
          },
          {
            "label": "Income Tax",
            "href": "https://www.sandv.in/resources/Bulletins/Income_Tax/Income_Tax.aspx"
          },
          {
            "label": "Service Tax",
            "href": "https://www.sandv.in/resources/Bulletins/Service_Tax/Service_Tax.aspx"
          },
          {
            "label": "Central Sales Tax",
            "href": "https://www.sandv.in/resources/Bulletins/Central_Sales_Tax/Central_Sales_Tax.aspx"
          },
          {
            "label": "Excise Matters",
            "href": "https://www.sandv.in/resources/Bulletins/Excise_Matters/Excise_Matters.aspx"
          },
          {
            "label": "Customs",
            "href": "https://www.sandv.in/resources/Bulletins/Customs/Customs.aspx"
          },
          {
            "label": "Company Law",
            "href": "https://www.sandv.in/resources/Bulletins/Corporate_Matters/Corporate_Matters.aspx"
          },
          {
            "label": "Labour Laws",
            "href": "https://www.sandv.in/resources/Bulletins/Labour_Laws/Labour_Laws.aspx"
          },
          {
            "label": "FEMA",
            "href": "https://www.sandv.in/resources/Bulletins/F_E_M_A/F_E_M_A.aspx"
          },
          {
            "label": "The LLP Act 2008",
            "href": "https://www.sandv.in/resources/Bulletins/News_on_LLP/News_on_LLP.aspx"
          },
          {
            "label": "Accounting Standard (INDAS)",
            "href": "https://www.sandv.in/resources/Bulletins/Accounting_Standards_INDAS/Accounting_Standards_INDAS.aspx"
          },
          {
            "label": "Others",
            "href": "https://www.sandv.in/resources/Bulletins/Other/Other.aspx"
          },
          {
            "label": "GST",
            "href": "https://www.sandv.in/resources/Bulletins/GST/GST.aspx"
          },
          {
            "label": "VAT",
            "href": "#",
            "children": [
              {
                "label": "Delhi VAT",
                "href": "https://www.sandv.in/resources/Bulletins/Delhi_VAT/Delhi_VAT.aspx"
              },
              {
                "label": "Maharastra VAT",
                "href": "https://www.sandv.in/resources/Bulletins/Mumbai_VAT/Mumbai_VAT.aspx"
              },
              {
                "label": "Gujarat VAT",
                "href": "https://www.sandv.in/resources/Bulletins/Gujarat_VAT/.aspx"
              },
              {
                "label": "Telangana VAT",
                "href": "https://www.sandv.in/resources/Bulletins/Telangana_VAT/.aspx"
              },
              {
                "label": "Tamil Nadu VAT",
                "href": "https://www.sandv.in/resources/Bulletins/TamilNadu_VAT/.aspx"
              }
            ]
          },
          {
            "label": "IGST",
            "href": "https://www.sandv.in/resources/Bulletins/IGST/.aspx"
          },
          {
            "label": "UTGST",
            "href": "https://www.sandv.in/resources/Bulletins/UTGST/.aspx"
          },
          {
            "label": "Compensation Cess",
            "href": "https://www.sandv.in/resources/Bulletins/Compensation_Cess/.aspx"
          },
          {
            "label": "IBC Regulation",
            "href": "https://www.sandv.in/resources/Bulletins/IBC_Regulation/.aspx"
          }
        ]
      },
      {
        "label": "Utilities",
        "href": "#",
        "children": [
          {
            "label": "Rates of TDS",
            "href": "/knowledge/utilities/rates-of-tds"
          },
          {
            "label": "TDS Rates for N.R.I us 195",
            "href": "/knowledge/utilities/tds-rates-for-n-r-i-us-195"
          },
          {
            "label": "Rates of Income Tax",
            "href": "/knowledge/utilities/rates-of-income-tax"
          },
          {
            "label": "Depreciation Rates Companies Act",
            "href": "/knowledge/utilities/depreciation-rates-companies-act"
          },
          {
            "label": "Depreciation Rates Income Tax Act",
            "href": "/knowledge/utilities/depreciation-rates-income-tax-act"
          },
          {
            "label": "ROC Filing Fees (Cos Act, 2013)",
            "href": "/knowledge/utilities/roc-filing-fees-cos-act-2013"
          },
          {
            "label": "ROC Fee Structure (Cos Act, 2013)",
            "href": "/knowledge/utilities/roc-fee-structure-cos-act-2013"
          },
          {
            "label": "Cost Inflation Index",
            "href": "/knowledge/utilities/cost-inflation-index"
          },
          {
            "label": "IFSC Codes",
            "href": "/knowledge/utilities/ifsc-codes"
          },
          {
            "label": "MICR Codes",
            "href": "/knowledge/utilities/micr-codes"
          },
          {
            "label": "Rates of NSC Interest",
            "href": "/knowledge/utilities/rates-of-nsc-interest"
          },
          {
            "label": "Gold and Silver Rates",
            "href": "/knowledge/utilities/gold-and-silver-rates"
          },
          {
            "label": "Rates of Stamp Duty",
            "href": "/knowledge/utilities/rates-of-stamp-duty"
          },
          {
            "label": "LLP Fees",
            "href": "/knowledge/utilities/llp-fees"
          },
          {
            "label": "National Industries Classification",
            "href": "/knowledge/utilities/national-industries-classification"
          },
          {
            "label": "HSN Rate List",
            "href": "/knowledge/utilities/hsn-rate-list"
          },
          {
            "label": "Deduction u/s 80TTA Vs 80TTB",
            "href": "/knowledge/utilities/deduction-u-s-80tta-vs-80ttb"
          }
        ]
      },
      {
        "label": "Links",
        "href": "#",
        "children": [
          {
            "label": "Quick Links",
            "href": "https://www.sandv.in/resources/Links/Quick_Link/Quick_Link.aspx"
          },
          {
            "label": "Important Links",
            "href": "https://www.sandv.in/resources/Links/important_links/important_links.aspx"
          },
          {
            "label": "GST/VAT Links",
            "href": "https://www.sandv.in/resources/Links/Vat_Links/Vat_Links.aspx"
          },
          {
            "label": "Ease Of Doing Business",
            "href": "https://www.sandv.in/resources/Links/EASE_OF_DOING_BUSINESS/EASE_OF_DOING_BUSINESS.aspx"
          }
        ]
      },
      {
        "label": "Acts",
        "href": "#",
        "children": [
          {
            "label": "Direct Tax",
            "href": "#",
            "children": [
              {
                "label": "Income Tax Act",
                "href": "https://www.sandv.in/laws/-26/Income_Tax_Act.aspx"
              },
              {
                "label": "Wealth Tax Act",
                "href": "https://www.sandv.in/laws/-75/Wealth_Tax_Act.aspx"
              },
              {
                "label": "Income Declaration Scheme 2016",
                "href": "https://www.sandv.in/laws/-157/Income_Declaration_Scheme_2016.aspx"
              },
              {
                "label": "Income Tax 2025",
                "href": "https://www.sandv.in/laws/-260/Income_tax_2025.aspx"
              }
            ]
          },
          {
            "label": "Indirect Tax",
            "href": "#",
            "children": [
              {
                "label": "Service Tax(Finance Act, 1994)",
                "href": "https://www.sandv.in/laws/-30/Service_Tax_Act.aspx"
              },
              {
                "label": "Central Sales Tax Act, 1956",
                "href": "https://www.sandv.in/laws/-36/Central_Sales_Tax_Act,_1956.aspx"
              },
              {
                "label": "The Central Excise Act, 1944",
                "href": "https://www.sandv.in/laws/-40/The_Central_Excise_Act,_1944.aspx"
              },
              {
                "label": "Customs Act, 1962",
                "href": "https://www.sandv.in/laws/-53/Customs_Act,_1962.aspx"
              },
              {
                "label": "Entry Tax Act",
                "href": "https://www.sandv.in/laws/-102/Entry_Tax_Act.aspx"
              }
            ]
          },
          {
            "label": "Corporate Laws",
            "href": "#",
            "children": [
              {
                "label": "Companies Act, 2013",
                "href": "https://www.sandv.in/laws/-103/Companies_Act_2013.aspx"
              },
              {
                "label": "Companies Act, 1956",
                "href": "https://www.sandv.in/laws/-42/Companies_Act,_1956.aspx"
              },
              {
                "label": "LLP ACT",
                "href": "https://www.sandv.in/laws/-48/The_Limited_Liability_Partnership_ACT,_2008.aspx"
              },
              {
                "label": "SEBI Act, 1992",
                "href": "https://www.sandv.in/laws/-59/The_Securities_and_Exchange_Board_of_India_Act,_1992.aspx"
              }
            ]
          },
          {
            "label": "VAT Laws",
            "href": "#",
            "children": [
              {
                "label": "Delhi Value Added Tax Act, 2004",
                "href": "https://www.sandv.in/laws/-32/Delhi_Value_Added_Tax_Act,_2004.aspx"
              },
              {
                "label": "MVAT Act, 2002",
                "href": "https://www.sandv.in/laws/-39/Maharashtra_Value_Added_Tax_Act_(2002).aspx"
              },
              {
                "label": "West Bengal VAT Act, 2003",
                "href": "https://www.sandv.in/laws/-49/West_Bengal_Value_Added_Tax_Act,_2003.aspx"
              },
              {
                "label": "Tamilnadu VAT ACT, 2006",
                "href": "https://www.sandv.in/laws/-152/Tamilnadu_VAT_ACT_2006.aspx"
              },
              {
                "label": "Karnataka Value Added Tax Act, 2003",
                "href": "https://www.sandv.in/laws/-89/Karnataka_Value_Added_Tax_Act,_2003.aspx"
              },
              {
                "label": "Gujarat Value Added Tax Act, 2003",
                "href": "https://www.sandv.in/laws/-150/Gujarat_Value_Added_Tax_Act_2003.aspx"
              },
              {
                "label": "UP VAT Act, 2008",
                "href": "https://www.sandv.in/laws/-46/The_Uttar_Pradesh_Value_Added_Tax_Act_2008.aspx"
              },
              {
                "label": "Rajasthan Value Added Tax Act, 2003",
                "href": "https://www.sandv.in/laws/-94/Rajasthan_Value_Added_Tax_Act,_2003.aspx"
              },
              {
                "label": "Punjab Value Added Tax Act",
                "href": "https://www.sandv.in/laws/-65/Punjab_Value_Added_Tax_Act.aspx"
              },
              {
                "label": "Haryana Value Added Tax Act",
                "href": "https://www.sandv.in/laws/-68/Haryana_Value_Added_Tax_Act.aspx"
              },
              {
                "label": "Telangana VAT Act 2005",
                "href": "https://www.sandv.in/laws/-148/Telangana_VAT_Act_2005.aspx"
              },
              {
                "label": "Andhra Pradesh VAT Act, 2005",
                "href": "https://www.sandv.in/laws/-81/Andhra_Pradesh_Value_Added_Tax_Act,_2005.aspx"
              },
              {
                "label": "Bihar Value Added Tax Act, 2005",
                "href": "https://www.sandv.in/laws/-91/Bihar_Value_Added_Tax_Act,_2005.aspx"
              }
            ]
          },
          {
            "label": "Other Statutes",
            "href": "#",
            "children": [
              {
                "label": "ESI Act, 1948",
                "href": "https://www.sandv.in/laws/-57/The_Employees_State_Insurance_Act,_1948.aspx"
              },
              {
                "label": "PF Act, 1952",
                "href": "https://www.sandv.in/laws/-58/The_Employees_Provident_Funds_and_Miscellaneous_Provisions_Act,_1952.aspx"
              },
              {
                "label": "Profession Tax Act",
                "href": "https://www.sandv.in/laws/-98/Profession_Tax_Act.aspx"
              },
              {
                "label": "The Indian Partnership Act, 1932",
                "href": "https://www.sandv.in/laws/-114/The_Indian_Partnership_Act_1932.aspx"
              },
              {
                "label": "Societies Registration Act, 1860",
                "href": "https://www.sandv.in/laws/-116/Societies_Registration_Act_1860.aspx"
              },
              {
                "label": "Competition Act, 2002",
                "href": "https://www.sandv.in/laws/-118/Competition_Act_2002.aspx"
              },
              {
                "label": "Reserve Bank of India Act, 1934",
                "href": "https://www.sandv.in/laws/-119/Reserve_Bank_of_India_Act_1934.aspx"
              },
              {
                "label": "MRTP Act, 1969",
                "href": "https://www.sandv.in/laws/-120/Monopolies_and_Restrictive_Trade_Practices_Act_1969.aspx"
              },
              {
                "label": "Equalisation Levy Act, 2016",
                "href": "https://www.sandv.in/laws/-154/Equalisation_Levy_Act_2016.aspx"
              },
              {
                "label": "Right To Information Act, 2005",
                "href": "https://www.sandv.in/laws/-33/Right_To_Information_Act,_2005.aspx"
              },
              {
                "label": "FEMA, 1999",
                "href": "https://www.sandv.in/laws/-101/Foreign_Exchange_Management_Act_1999.aspx"
              },
              {
                "label": "Maharashtra RERA",
                "href": "https://www.sandv.in/laws/-210/Maharashtra_Real_Estate_Regulatory_Authority_and_Rules.aspx"
              },
              {
                "label": "RERA, 2016",
                "href": "https://www.sandv.in/laws/-214/THE_REAL_ESTATE_REGULATION_AND_DEVELOPMENT_ACT_2016.aspx"
              },
              {
                "label": "Insolvency & Bankruptcy Code, 2016",
                "href": "https://www.sandv.in/laws/-220/The_Insolvency_and_Bankruptcy_Code_2016.aspx"
              },
              {
                "label": "Benami Property Act 1988",
                "href": "https://www.sandv.in/laws/-244/Prohibition_Of_Benami_Property_Transaction_Act_1988.aspx"
              }
            ]
          },
          {
            "label": "GST Laws",
            "href": "#",
            "children": [
              {
                "label": "IGST Act , 2017",
                "href": "https://www.sandv.in/laws/-162/IGST_Act_2017.aspx"
              },
              {
                "label": "CGST Tax Act, 2017",
                "href": "https://www.sandv.in/laws/-164/Central_Goods_and_Services_Tax_Act_2017.aspx"
              },
              {
                "label": "UTGST Act, 2017",
                "href": "https://www.sandv.in/laws/-186/Union_Territory_Goods_and_Services_Tax_Act_2017.aspx"
              },
              {
                "label": "GST (Compensation to States) Act",
                "href": "https://www.sandv.in/laws/-187/GST_Compensation_to_States_Act_2017.aspx"
              }
            ]
          }
        ]
      },
      {
        "label": "Rules",
        "href": "#",
        "children": [
          {
            "label": "Direct Tax Rules",
            "href": "#",
            "children": [
              {
                "label": "Income Tax Rules",
                "href": "https://www.sandv.in/laws/-29/Income_Tax_Rules.aspx"
              },
              {
                "label": "Wealth Tax Rules 1957",
                "href": "https://www.sandv.in/laws/-76/Wealth_Tax_Rules_1957.aspx"
              },
              {
                "label": "Income Declaration Scheme Rules 2016",
                "href": "https://www.sandv.in/laws/-155/Income_Declaration_Scheme_Rules_2016.aspx"
              }
            ]
          },
          {
            "label": "Indirect Tax Rules",
            "href": "#",
            "children": [
              {
                "label": "GST Valuation Rules , 2016",
                "href": "https://www.sandv.in/laws/-163/GST_Valuation_Rules_2016.aspx"
              },
              {
                "label": "Service Tax Rules",
                "href": "https://www.sandv.in/laws/-31/Service_Tax_Rules.aspx"
              },
              {
                "label": "CST (Delhi) Rules, 2005",
                "href": "https://www.sandv.in/laws/-37/Central_Sales_Tax_(Delhi)_Rules,_2005.aspx"
              },
              {
                "label": "CST (Maharashtra) Rules",
                "href": "https://www.sandv.in/laws/-41/Central_Sales_Tax_(Maharashtra)_Rules.aspx"
              },
              {
                "label": "Customs Valuation Rules",
                "href": "https://www.sandv.in/laws/-55/Customs_Valuation_Rules.aspx"
              },
              {
                "label": "Cenvat Credit Rules, 2017",
                "href": "https://www.sandv.in/laws/-133/Cenvat_Credit_Rules_2017.aspx"
              },
              {
                "label": "Entry Tax Rules",
                "href": "https://www.sandv.in/laws/-96/Entry_Tax_Rules.aspx"
              }
            ]
          },
          {
            "label": "Corporate Laws Rules",
            "href": "#",
            "children": [
              {
                "label": "Companies Rules, 2014",
                "href": "https://www.sandv.in/laws/-104/Companies_Rules_2014.aspx"
              },
              {
                "label": "LLP Rules, 2009",
                "href": "https://www.sandv.in/laws/-84/Limited_Liability_Partnership_Rules,_2009.aspx"
              },
              {
                "label": "LLP Winding up Rules, 2012",
                "href": "https://www.sandv.in/laws/-111/LLP_Winding_up_Rules_2012.aspx"
              },
              {
                "label": "Cos Unpaid Dividend Rules, 1978",
                "href": "https://www.sandv.in/laws/-115/The_Companies_Unpaid_Dividend_Rules_1978.aspx"
              }
            ]
          },
          {
            "label": "VAT Laws Rules",
            "href": "#",
            "children": [
              {
                "label": "Delhi VAT Rules, 2005",
                "href": "https://www.sandv.in/laws/-35/Delhi_Value_Added_Tax_Rules,_2005.aspx"
              },
              {
                "label": "Maharashtra VAT Rules, 2005",
                "href": "https://www.sandv.in/laws/-38/Maharashtra_Value_Added_Tax_Rules,_2005.aspx"
              },
              {
                "label": "West Bengal VAT Rules, 2005",
                "href": "https://www.sandv.in/laws/-50/The_West_Bengal_Value_Added_Tax_Rules,_2005.aspx"
              },
              {
                "label": "Tamilnadu VAT Rules, 2007",
                "href": "https://www.sandv.in/laws/-153/Tamilnadu_VAT_Rules_2007.aspx"
              },
              {
                "label": "Karnataka VAT Rules, 2005",
                "href": "https://www.sandv.in/laws/-88/Karnataka_Value_Added_Tax_Rules,_2005.aspx"
              },
              {
                "label": "Gujarat VAT Rules, 2006",
                "href": "https://www.sandv.in/laws/-151/Gujarat_Value_Added_Tax_Rules_2006.aspx"
              },
              {
                "label": "Uttar Pradesh VAT Rules, 2008",
                "href": "https://www.sandv.in/laws/-56/The_Uttar_Pradesh_Value_Added_Tax_Rules,_2008.aspx"
              },
              {
                "label": "Rajasthan VAT Rules, 2006",
                "href": "https://www.sandv.in/laws/-95/Rajasthan_Value_Added_Tax_Rules,_2006.aspx"
              },
              {
                "label": "Punjab VAT Rules",
                "href": "https://www.sandv.in/laws/-66/Punjab_Value_Added_Tax_Rules.aspx"
              },
              {
                "label": "Haryana VAT Rules, 2003",
                "href": "https://www.sandv.in/laws/-83/Haryana_Value_Added_Tax_Rules,_2003.aspx"
              },
              {
                "label": "Telangana VAT Rules 2005",
                "href": "https://www.sandv.in/laws/-149/Telangna_VAT_Rules_2005.aspx"
              },
              {
                "label": "Andhra Pradesh VAT Rules, 2005",
                "href": "https://www.sandv.in/laws/-82/Andhra_Pradesh_Value_Added_Tax_Rules,_2005.aspx"
              },
              {
                "label": "Bihar Value Added Tax Rules, 2005",
                "href": "https://www.sandv.in/laws/-90/Bihar_Value_Added_Tax_Rules,_2005.aspx"
              }
            ]
          },
          {
            "label": "Other Statutes",
            "href": "#",
            "children": [
              {
                "label": "Profession Tax Rules",
                "href": "https://www.sandv.in/laws/-100/Profession_Tax_Rules.aspx"
              },
              {
                "label": "NBFC Deposits Directions, 1998",
                "href": "https://www.sandv.in/laws/-126/NBFC_Acceptance_of_Public_Deposits_Reserve_Bank_Directions_1998.aspx"
              },
              {
                "label": "NBFC & Misc NBC (Advt) Rules, 1977",
                "href": "https://www.sandv.in/laws/-127/NBFC_and_Miscellaneous_Non-Banking_Companies_Advertisement_Rules_1977.aspx"
              },
              {
                "label": "NBFC Auditor Report Directions, 2008",
                "href": "https://www.sandv.in/laws/-128/Non-Banking_Financial_Companies_Auditors_Report_Reserve_Bank_Directions_2008.aspx"
              },
              {
                "label": "Delhi Labour Welfare Fund Rules, 1997",
                "href": "https://www.sandv.in/laws/-129/Delhi_Labour_Welfare_Fund_Rules_1997.aspx"
              },
              {
                "label": "Cost records and audit Rules, 2014",
                "href": "https://www.sandv.in/laws/-130/Cost_records_and_audit_Rules_2014.aspx"
              },
              {
                "label": "Baggage Rules, 2016",
                "href": "https://www.sandv.in/laws/-54/Baggage_Amendment_Rules_2016.aspx"
              },
              {
                "label": "Equalisation Levy Rules, 2016",
                "href": "https://www.sandv.in/laws/-156/Equalisation_Levy_Rules_2016.aspx"
              },
              {
                "label": "NCLT And NCLAT Rules",
                "href": "https://www.sandv.in/laws/-216/NCLT_And_NCLAT_Rules.aspx"
              },
              {
                "label": "Insolvency & Bankruptcy Rules",
                "href": "https://www.sandv.in/laws/-243/The_Insolvency_and_Bankruptcy_of_India_Rules.aspx"
              },
              {
                "label": "Benami Property Rules, 2016",
                "href": "https://www.sandv.in/laws/-245/Prohibition_Of_Benami_Property_Rules_Transaction_Rules_2016.aspx"
              }
            ]
          },
          {
            "label": "GST Rules",
            "href": "#",
            "children": [
              {
                "label": "CGST Rules, 2017",
                "href": "https://www.sandv.in/laws/-193/Central_Goods_and_Services_Tax_rule_2017.aspx"
              },
              {
                "label": "IGST Rules 2017",
                "href": "https://www.sandv.in/laws/-246/IGST_Rules_2017.aspx"
              }
            ]
          }
        ]
      },
      {
        "label": "Forms",
        "href": "#",
        "children": [
          {
            "label": "Income Tax Forms",
            "href": "https://www.sandv.in/resources/Forms/Income_Tax_Forms/Income_Tax_Forms.aspx"
          },
          {
            "label": "ROC Forms (Cos Act, 2013)",
            "href": "https://www.sandv.in/resources/Forms/ROC_Forms_As_per_Companies_Act_2013/ROC_Forms_As_per_Companies_Act_2013.aspx"
          },
          {
            "label": "ROC Forms (Cos Act, 1956)",
            "href": "https://www.sandv.in/resources/Forms/ROC_Forms_1956/ROC_Forms_1956.aspx"
          },
          {
            "label": "Income Declaration Forms",
            "href": "https://www.sandv.in/resources/Forms/income_declaration_form/income_declaration_form.aspx"
          },
          {
            "label": "Wealth Tax Forms",
            "href": "https://www.sandv.in/resources/Forms/Wealth_Tax_Forms/Wealth_Tax_Forms.aspx"
          },
          {
            "label": "Service Tax Forms",
            "href": "https://www.sandv.in/resources/Forms/Service_Tax_Forms/Service_Tax_Forms.aspx"
          },
          {
            "label": "Companies Unpaid Dividend Forms",
            "href": "https://www.sandv.in/resources/Forms/Companies_Unpaid_Dividend_Forms/Companies_Unpaid_Dividend_Forms.aspx"
          },
          {
            "label": "NBFCs Forms",
            "href": "https://www.sandv.in/resources/Forms/NBFC_Forms/NBFC_Forms.aspx"
          },
          {
            "label": "LLP Winding up",
            "href": "https://www.sandv.in/resources/Forms/LLP_winding_up_forms/LLP_winding_up_forms.aspx"
          },
          {
            "label": "FEMA Forms",
            "href": "https://www.sandv.in/resources/Forms/FEMA/FEMA.aspx"
          },
          {
            "label": "LLP Forms",
            "href": "https://www.sandv.in/resources/Forms/LLP_Forms/LLP_Forms.aspx"
          },
          {
            "label": "CGST Forms",
            "href": "#",
            "children": [
              {
                "label": "Accounts and Records",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Accounts_and_Records/Accounts_and_Records.aspx"
              },
              {
                "label": "GST Forms",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/GST_Forms/GST_Forms.aspx"
              },
              {
                "label": "Advance Ruling",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Advance_Rulling/Advance_Rulling.aspx"
              },
              {
                "label": "Appeals and Revision",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Appeals_and_Revision/Appeals_and_Revision.aspx"
              },
              {
                "label": "Assessment and Audit",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Assessment_and_Audit/Assessment_and_Audit.aspx"
              },
              {
                "label": "Composition",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Composition_Forms/Composition_Forms.aspx"
              },
              {
                "label": "Demands and Recovery",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Demands_and_recovery/Demands_and_recovery.aspx"
              },
              {
                "label": "Input Tax Credit",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Input_Tax_Credit_Forms/Input_Tax_Credit_Forms.aspx"
              },
              {
                "label": "Inspection, Search and Seizure",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Inspection_Search_and_Seizure/Inspection_Search_and_Seizure.aspx"
              },
              {
                "label": "Offences and Penalties",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Offences_and_Penalties/Offences_and_Penalties.aspx"
              },
              {
                "label": "Payment of Tax",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Payment_of_Tax/Payment_of_Tax.aspx"
              },
              {
                "label": "Refund",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Refund/Refund.aspx"
              },
              {
                "label": "Registration",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Registration_Forms/Registration_Forms.aspx"
              },
              {
                "label": "Returns",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Returns/Returns.aspx"
              },
              {
                "label": "Transitional Provisions",
                "href": "https://www.sandv.in/resources/Forms/CGST_Forms/Transitional_Provisions/Transitional_Provisions.aspx"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "label": "Query",
    "href": "/query"
  },
  {
    "label": "Careers",
    "href": "/careers"
  },
  {
    "label": "Admin",
    "href": "#",
    "children": [
      {
        "label": "Login",
        "href": "/login"
      },
      {
        "label": "Time Sheet",
        "href": "https://sandv.in/Timesheet.aspx"
      }
    ]
  },
  {
    "label": "Contact Us",
    "href": "/contact"
  }
];
