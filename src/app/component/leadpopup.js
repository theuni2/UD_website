// 'use client';
// import { useState, useEffect } from 'react';

// export default function LeadPopup({ triggerCount }) {
//   const [isOpen, setIsOpen] = useState(false);
//   const [formData, setFormData] = useState({ name: '', email: '', level: 'undergrad' });
//   const [status, setStatus] = useState('idle'); // Changed from TypeScript union type to standard string state

// //   useEffect(() => {
// //     // Check if user has already interacted with the popup before showing it
// //     const hasInteracted = localStorage.getItem('lead_popup_interacted');

// //     if (!hasInteracted) {
// //       // Delay showing the popup by 4 seconds so it's not jarring
// //       const timer = setTimeout(() => {
// //         setIsOpen(true);
// //       }, 4000);
// //       return () => clearTimeout(timer);
// //     }
// //   }, []);


//   useEffect(() => {
//     // If the hero button was clicked, open immediately bypass localstorage checks
//     if (triggerCount > 0) {
//       setIsOpen(true);
//       return;
//     }

//     const hasInteracted = localStorage.getItem('lead_popup_interacted');
//     if (!hasInteracted) {
//       const timer = setTimeout(() => {
//         setIsOpen(true);
//       }, 4000);
//       return () => clearTimeout(timer);
//     }
//   }, [triggerCount]);

//   const handleClose = () => {
//     setIsOpen(false);
//     // Remember closing action so they aren't spammed
//     localStorage.setItem('lead_popup_interacted', 'true');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setStatus('loading');

//     try {
//       const res = await fetch('/api/lead', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });

//       if (res.ok) {
//         setStatus('success');
//         localStorage.setItem('lead_popup_interacted', 'true');
//         // Close popup automatically after a brief success message presentation
//         setTimeout(() => setIsOpen(false), 3000);
//       } else {
//         setStatus('error');
//       }
//     } catch (err) {
//       setStatus('error');
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300">

//       {/* Backdrop click to close */}
//       <div className="absolute inset-0" onClick={handleClose} />

//       {/* Popup Container */}
//       <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-2xl transition-all duration-300 border border-slate-100">

//         {/* Close Button */}
//         <button 
//           onClick={handleClose}
//           className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-50 transition-colors"
//         >
//           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//           </svg>
//         </button>

//         {status === 'success' ? (
//           <div className="py-8 text-center">
//             <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
//               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//               </svg>
//             </div>
//             <h3 className="text-xl font-bold text-slate-900">Your roadmap is inbound! 🚀</h3>
//             <p className="text-slate-500 text-sm mt-2 px-4">
//               We just sent the tailored profile-building master guide directly to <span className="font-medium text-slate-800">{formData.email}</span>.
//             </p>
//           </div>
//         ) : (
//           <>
//             {/* Header Content */}
//             <div className="mb-5 text-center sm:text-left pr-6">
//               <span className="inline-block px-2.5 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded-md mb-2">
//                 Free Insider Blueprint
//               </span>
//               <h3 className="text-xl font-bold text-slate-900">
//                 Crack the Top 30 Admissions Profile
//               </h3>
//               <p className="text-sm text-slate-500 mt-1">
//                 Get the exact framework our students use to secure Ivy League and elite global offers.
//               </p>
//             </div>

//             {/* Form */}
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">First Name</label>
//                 <input 
//                   type="text" 
//                   required 
//                   placeholder="Alex"
//                   className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-sm"
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Email Address</label>
//                 <input 
//                   type="email" 
//                   required 
//                   placeholder="alex@example.com"
//                   className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-sm"
//                   value={formData.email}
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Target Track</label>
//                 <div className="relative">
//                   <select 
//                     className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-sm cursor-pointer"
//                     value={formData.level}
//                     onChange={(e) => setFormData({ ...formData, level: e.target.value })}
//                   >
//                     <option value="undergrad">Undergraduate Admissions (High School Student)</option>
//                     <option value="master">Master's / Graduate Program Admissions</option>
//                   </select>
//                 </div>
//               </div>

//               {status === 'error' && (
//                 <p className="text-xs font-medium text-rose-600 bg-rose-50 p-2 rounded-lg text-center">
//                   Something went wrong. Please try again!
//                 </p>
//               )}

//               <button 
//                 type="submit" 
//                 disabled={status === 'loading'}
//                 className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-sm active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none mt-2 text-sm"
//               >
//                 {status === 'loading' ? 'Customizing Your Blueprint...' : 'Get Tailored Guide'}
//               </button>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }


//  Note :
//    - You can modify the font style and form style to suit your website. 
//    - Code lines with comments Do not remove this code are required for the form to work properly, make sure that you do not remove these lines of code. 
//    - The Mandatory check script can modified as to suit your business needs. 
//    - It is important that you test the modified form before going live.-->
// <div id = 'crmWebToEntityForm' class = 'zcwf_lblLeft crmWebToEntityForm' style = 'background-color: white;color: black;max-width: 600px;'>
// 	<meta name = 'viewport' content = 'width=device-width, initial-scale=1.0'>
// 		<META HTTP-EQUIV = 'content-type' CONTENT = 'text/html;charset=UTF-8'>
// 			<script src = 'https://ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js'>
// 		</script>
// 		<style>
// 			.wf_customMessageBox{
// 				font-family: Arial, Helvetica, sans-serif;
// 				color:  #132C14;
// 				background:   #F5FAF5;
// 				box-shadow: 0 2px 6px 0 rgba(0,0,0,0.25);
// 				max-width: 90%;
// 				width: max-content;
// 				word-break: break-word;
// 				z-index: 11000;
// 				border-radius: 6px;
// 				border: 1px solid  #A9D3AB;
// 				min-width: 100px;
// 				padding: 10px 15px;
// 				display: flex;
// 				align-items: center;
// 				position: fixed;
// 				top: 20px;
// 				left: 50%;
// 				transform: translate(-50%, 0);
// 			}
// 			.wf_customCircle{
// 				position: relative;
// 				background-color:  #12AA67;
// 				border-radius: 100%;
// 				width: 20px;
// 				height: 20px;
// 				flex: none;
// 				margin-right: 7px;
// 			}
// 			.wf_customCheckMark{
// 				box-sizing: unset !important;
// 				position: absolute;
// 				transform: rotate(45deg)translate(-50%, -50%);
// 				left: 6px;
// 				top: 9px;
// 				height: 8px;
// 				width: 3px;
// 				border-bottom: 2px solid  #fff;
// 				border-right: 2px solid  #fff;
// 			}
// 			.wf_customClose{
// 				box-sizing: border-box;
// 				position: relative;
// 				width: 18px;
// 				height: 18px;
// 			}
// 			.wf_customClose::after,
// .wf_customClose::before{
// 				content: '';
// 				display: block;
// 				box-sizing: border-box;
// 				position: absolute;
// 				width: 12px;
// 				height: 1.5px;
// 				background:  #616E88;
// 				transform: rotate(45deg);
// 				border-radius: 5px;
// 				top: 8px;
// 				left: 1px }
// 			.wf_customClose::after{
// 				transform: rotate(-45deg)}
// 		</style>
// 		<div class = 'wf_customMessageBox' id = 'wf_splash' style = 'display:none'>
// 			<div class = 'wf_customCircle'>
// 				<div class = 'wf_customCheckMark'>
// 				</div>
// 			</div>
// 			<span id = 'wf_splash_info'>
// 			</span>
// 		</p>
// 	</div>
// 	<form id = 'webform1280887000000611003' name = WebToLeads1280887000000611003 accept-charset = 'UTF-8'>
// 		<input type = 'text' style = 'display:none;' name = 'xnQsjsdp' value = '3acab17f9749033c4faf8bfeae6fa6110c3c2cd3f854d5c2a9c6243749760691'>
// 		</input>
// 		<input type = 'hidden' name = 'zc_gad' id = 'zc_gad' value = ''>
// 		</input>
// 		<input type = 'text' style = 'display:none;' name = 'xmIwtLD' value = 'ddb52ced6ba3a381b2b46584418602468b958b6126931b78bc31e345a89fa2109d1e0c25d7e6cdf8fc5812d951a244c3'>
// 		</input>
// 		<input type = 'text' style = 'display:none;' name = 'actionType' value = 'TGVhZHM='>
// 		</input>
// 		<input type = 'text' style = 'display:none;' name = 'returnURL' value = 'null'>
// 		</input>
// 		<!-- Do not remove this code. -->
// 		<style>
// 			html,body{
// 				margin: 0px;
// 			}
// 			.formsubmit.zcwf_button{
// 				color: white !important;
// 				background: transparent linear-gradient(0deg, #0279FF 0%, #00A3F3 100%);
// 			}
// 			#crmWebToEntityForm.zcwf_lblLeft{
// 				width: 100%;
// 				padding: 25px;
// 				margin: 0 auto;
// 				box-sizing: border-box;
// 			}
// 			#crmWebToEntityForm.zcwf_lblLeft *{
// 				box-sizing: border-box;
// 			}
// 			#crmWebToEntityForm{
// 				text-align: left;
// 			}
// 			#crmWebToEntityForm *{
// 				direction: ltr;
// 			}
// 			.zcwf_lblLeft .zcwf_title{
// 				word-wrap: break-word;
// 				padding: 0px 6px 10px;
// 				font-weight: bold }
// 			.zcwf_lblLeft.cpT_primaryBtn:hover{
// 				background: linear-gradient(#02acff 0,#006be4 100%)no-repeat padding-box !important;
// 				box-shadow: 0 -2px 0 0  #0159b9 inset !important;
// 				border: 0 !important;
// 				color:  #fff !important;
// 				outline: 0 !important;
// 			}
// 			.zcwf_lblLeft .zcwf_col_fld input[ type  = text], input[ type  = password], .zcwf_lblLeft .zcwf_col_fld textarea{
// 				width: 60%;
// 				border: 1px solid  #c0c6cc !important;
// 				resize: vertical;
// 				border-radius: 2px;
// 				float: left;
// 			}
// 			.zcwf_lblLeft .zcwf_col_lab{
// 				width: 30%;
// 				word-break: break-word;
// 				padding: 0px 6px 0px;
// 				margin-right: 10px;
// 				margin-top: 5px;
// 				float: left;
// 				min-height: 1px;
// 			}
// 			.zcwf_lblLeft .zcwf_col_fld{
// 				float: left;
// 				width: 68%;
// 				padding: 0px 6px 0px;
// 				position: relative;
// 				margin-top: 5px;
// 			}
// 			.zcwf_lblLeft .zcwf_privacy{
// 				padding: 6px;
// 			}
// 			.zcwf_lblLeft .wfrm_fld_dpNn{
// 				display: none;
// 			}
// 			.dIB{
// 				display: inline-block;
// 			}
// 			.zcwf_lblLeft .zcwf_col_fld_slt{
// 				width: 60%;
// 				border: 1px solid  #ccc;
// 				background:  #fff;
// 				border-radius: 4px;
// 				font-size: 12px;
// 				float: left;
// 				resize: vertical;
// 				padding: 2px 5px;
// 			}
// 			.zcwf_lblLeft .zcwf_row:after, .zcwf_lblLeft .zcwf_col_fld:after{
// 				content: '';
// 				display: table;
// 				clear: both;
// 			}
// 			.zcwf_lblLeft .zcwf_col_help{
// 				float: left;
// 				margin-left: 7px;
// 				font-size: 12px;
// 				max-width: 35%;
// 				word-break: break-word;
// 			}
// 			.zcwf_lblLeft .zcwf_help_icon{
// 				cursor: pointer;
// 				width: 16px;
// 				height: 16px;
// 				display: inline-block;
// 				background:  #fff;
// 				border: 1px solid  #c0c6cc;
// 				color:  #c1c1c1;
// 				text-align: center;
// 				font-size: 11px;
// 				line-height: 16px;
// 				font-weight: bold;
// 				border-radius: 50%;
// 			}
// 			.zcwf_lblLeft .zcwf_row{
// 				margin: 15px 0px;
// 			}
// 			.zcwf_lblLeft .formsubmit{
// 				margin-right: 5px;
// 				cursor: pointer;
// 				color:  #313949;
// 				font-size: 12px;
// 			}
// 			.zcwf_lblLeft .zcwf_privacy_txt{
// 				width: 90%;
// 				color: rgb(0, 0, 0);
// 				font-size: 12px;
// 				font-family: Arial;
// 				display: inline-block;
// 				vertical-align: top;
// 				color:  #313949;
// 				padding-top: 2px;
// 				margin-left: 6px;
// 			}
// 			.zcwf_lblLeft .zcwf_button{
// 				font-size: 12px;
// 				color:  #313949;
// 				border: 1px solid  #c0c6cc;
// 				padding: 3px 9px;
// 				border-radius: 4px;
// 				cursor: pointer;
// 				max-width: 120px;
// 				overflow: hidden;
// 				text-overflow: ellipsis;
// 				white-space: nowrap;
// 			}
// 			.zcwf_lblLeft .zcwf_tooltip_over{
// 				position: relative;
// 			}
// 			.zcwf_lblLeft .zcwf_tooltip_ctn{
// 				position: absolute;
// 				background:  #dedede;
// 				padding: 3px 6px;
// 				top: 3px;
// 				border-radius: 4px;
// 				word-break: break-word;
// 				min-width: 100px;
// 				max-width: 150px;
// 				color:  #313949;
// 				z-index: 100;
// 			}
// 			.zcwf_lblLeft .zcwf_ckbox{
// 				float: left;
// 			}
// 			.zcwf_lblLeft .zcwf_file{
// 				width: 55%;
// 				box-sizing: border-box;
// 				float: left;
// 			}
// 			.cBoth:after{
// 				content: '';
// 				display: block;
// 				clear: both;
// 			}
// 			@media all and  (max-width: 600px){
// 				.zcwf_lblLeft .zcwf_col_lab, .zcwf_lblLeft .zcwf_col_fld{
// 					width: auto;
// 					float: none !important;
// 				}
// 				.zcwf_lblLeft .zcwf_col_help{
// 					width: 40%;
// 				}
// 			}
// 		</style>
// 		<div class = 'zcwf_title' style = 'max-width: 600px;color: black; font-family:Arial;'>uni-website</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'First_Name'>First Name</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<input type = 'text' id = 'First_Name' aria-required = 'false' aria-label = 'First Name' name = 'First Name' aria-valuemax = '40' maxlength = '40'>
// 				</input>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'Last_Name'>Last Name
// 					<span style = 'color:red;'>*</span>
// 				</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<input type = 'text' id = 'Last_Name' aria-required = 'true' aria-label = 'Last Name' name = 'Last Name' aria-valuemax = '80' maxlength = '80'>
// 				</input>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'Email'>Email</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<input type = 'text' ftype = 'email' autocomplete = 'false' id = 'Email' aria-required = 'false' aria-label = 'Email' name = 'Email' aria-valuemax = '100' crmlabel = '' maxlength = '100'>
// 				</input>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'Phone'>Phone</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<input type = 'text' id = 'Phone' aria-required = 'false' aria-label = 'Phone' name = 'Phone' aria-valuemax = '30' maxlength = '30'>
// 				</input>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'LEADCF3'>Grade</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<input type = 'text' id = 'LEADCF3' aria-required = 'false' aria-label = 'LEADCF3' name = 'LEADCF3' aria-valuemax = '255' maxlength = '255'>
// 				</input>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'LEADCF4'>School Name</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<input type = 'text' id = 'LEADCF4' aria-required = 'false' aria-label = 'LEADCF4' name = 'LEADCF4' aria-valuemax = '255' maxlength = '255'>
// 				</input>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'LEADCF2'>Service interested</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<select class = 'zcwf_col_fld_slt' role = 'combobox' aria-expanded = 'false' aria-haspopup = 'listbox' id = 'LEADCF2' onChange = 'addAriaSelected1280887000000611003()' aria-required = 'false' aria-label = 'LEADCF2' name = 'LEADCF2' multiple >
// 					<option value = 'Profile&#x20;Building'>Profile Building</option>
// 					<option value = 'College&#x20;Admissions'>College Admissions</option>
// 					<option value = 'Test&#x20;Preparation'>Test Preparation</option>
// 					<option value = 'Psychometric&#x20;Test'>Psychometric Test</option>
// 					<option value = 'Boarding&#x20;School&#x20;Admissions'>Boarding School Admissions</option>
// 					<option value = 'All'>All</option>
// 					<option value = 'Other'>Other</option>
// 				</select>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'Lead_Source'>Lead Source</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<select class = 'zcwf_col_fld_slt' role = 'combobox' aria-expanded = 'false' aria-haspopup = 'listbox' id = 'Lead_Source' onChange = 'addAriaSelected1280887000000611003()' aria-required = 'false' aria-label = 'Lead Source' name = 'Lead Source'>
// 					<option value = '-None-'>-None-</option>
// 					<option value = 'Advertisement'>Advertisement</option>
// 					<option value = 'Cold&#x20;Call'>Cold Call</option>
// 					<option value = 'Employee&#x20;Referral'>Employee Referral</option>
// 					<option value = 'External&#x20;Referral'>External Referral</option>
// 					<option value = 'Online&#x20;Store'>Online Store</option>
// 					<option value = 'Partner'>Partner</option>
// 					<option value = 'Public&#x20;Relations'>Public Relations</option>
// 					<option value = 'Sales&#x20;Email&#x20;Alias'>Sales Email Alias</option>
// 					<option value = 'Seminar&#x20;Partner'>Seminar Partner</option>
// 					<option value = 'Internal&#x20;Seminar'>Internal Seminar</option>
// 					<option value = 'Trade&#x20;Show'>Trade Show</option>
// 					<option value = 'Web&#x20;Download'>Web Download</option>
// 					<option value = 'Web&#x20;Research'>Web Research</option>
// 					<option value = 'Chat'>Chat</option>
// 					<option value = 'X&#x20;&#x28;Twitter&#x29;'>X &#x28;Twitter&#x29;</option>
// 					<option value = 'Facebook'>Facebook</option>
// 					<option value = 'Website'>Website</option>
// 				</select>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'Lead_Status'>Lead Status</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<select class = 'zcwf_col_fld_slt' role = 'combobox' aria-expanded = 'false' aria-haspopup = 'listbox' id = 'Lead_Status' onChange = 'addAriaSelected1280887000000611003()' aria-required = 'false' aria-label = 'Lead Status' name = 'Lead Status'>
// 					<option value = '-None-'>-None-</option>
// 					<option value = 'Contact&#x20;in&#x20;Future'>Contact in Future</option>
// 					<option value = 'Contacted'>Contacted</option>
// 					<option value = 'Junk&#x20;Lead'>Junk Lead</option>
// 					<option value = 'Lost&#x20;Lead'>Lost Lead</option>
// 					<option value = 'Not&#x20;Contacted'>Not Contacted</option>
// 					<option value = 'Pre-Qualified'>Pre-Qualified</option>
// 					<option value = 'Not&#x20;Qualified'>Not Qualified</option>
// 					<option value = 'New&#x20;Lead'>New Lead</option>
// 					<option value = 'Session&#x20;Booking&#x20;Pending'>Session Booking Pending</option>
// 					<option value = 'Session&#x20;Booked'>Session Booked</option>
// 					<option value = 'Contacted&#x20;for&#x20;Payment'>Contacted for Payment</option>
// 					<option value = 'Follow-up&#x20;Required'>Follow-up Required</option>
// 					<option value = 'Payment&#x20;Pending'>Payment Pending</option>
// 					<option value = 'Converted'>Converted</option>
// 				</select>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<div class = 'zcwf_row wfrm_fld_dpNn'>
// 			<div class = 'zcwf_col_lab' style = 'font-size:12px; font-family: Arial;'>
// 				<label for = 'Company'>Company</label>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<input type = 'text' id = 'Company' aria-required = 'false' aria-label = 'Company' name = 'Company' aria-valuemax = '200' maxlength = '200' value = 'Uni&#x20;Discovery'>
// 				</input>
// 				<div class = 'zcwf_col_help'>
// 				</div>
// 			</div>
// 		</div>
// 		<input type = 'text' type = 'hidden' style = 'display: none;' name = 'aG9uZXlwb3Q' value = ''/>
// 		<div class = 'zcwf_row'>
// 			<div class = 'zcwf_col_lab'>
// 			</div>
// 			<div class = 'zcwf_col_fld'>
// 				<input type = 'submit' id = 'formsubmit' role = 'button' class = 'formsubmit zcwf_button' value = 'Submit' aria-label = 'Submit' title = 'Submit'>
// 					<input type = 'reset' class = 'zcwf_button' role = 'button' name = 'reset' value = 'Reset' aria-label = 'Reset' title = 'Reset'>
// 					</div>
// 				</div>
// 				<script>
// 					function addAriaSelected1280887000000611003(){
// 						var optionElem = event.target;
// 						var previousSelectedOption = optionElem.querySelector('[aria-selected=true]');
// 						if (previousSelectedOption) {
// 							previousSelectedOption.removeAttribute('aria-selected');
// 						}
// 						optionElem.querySelectorAll('option') [optionElem.selectedIndex] .ariaSelected = 'true';
// 					}
// 					function validateEmail1280887000000611003(){
// 						var form = document.forms['WebToLeads1280887000000611003'];
// 						var emailFld = form.querySelectorAll('[ftype=email]');
// 						var i;
// 						for(i = 0; i < emailFld.length; i++ ) {
// 							var emailVal = emailFld[i].value;
// 							if ((emailVal.replace (/^\s+|\s+$/g,'') ) .length != 0) {
// 								var atpos = emailVal.indexOf('@');
// 								var dotpos = emailVal.lastIndexOf('.');
// 								if(atpos < 1 || dotpos < atpos + 2 || dotpos + 2 >= emailVal.length) {
// 									alert('Please enter a valid email address. ');
// 									emailFld[i].focus();
// 									return false;
// 								}
// 							}
// 						}
// 						return true;
// 					}
// 					function checkMandatory1280887000000611003(){
// 						var mndFileds = new Array('Last Name');
// 						var fldLangVal = new Array('Last\x20Name');
// 						for (i = 0; i < mndFileds.length; i++ ) {
// 							var fieldObj = document.forms['WebToLeads1280887000000611003'] [mndFileds[i]];
// 							if (fieldObj) {
// 								if(((fieldObj.value) .replace (/^\s+|\s+$/g,'') ) .length == 0) {
// 									if (fieldObj.type == 'file') {
// 										alert('Please select a file to upload.');
// 										fieldObj.focus();
// 										return false;
// 									}
// 									alert(fldLangVal[i] + ' cannot be empty.');
// 									fieldObj.focus();
// 									return false;
// 								} else if (fieldObj.nodeName == 'SELECT') {
// 									if (fieldObj.options[fieldObj.selectedIndex].value == '-None-') {
// 										alert(fldLangVal[i] + ' cannot be none.');
// 										fieldObj.focus();
// 										return false;
// 									}
// 								} else if (fieldObj.type == 'checkbox') {
// 									if (fieldObj.checked == false) {
// 										alert('Please accept  ' + fldLangVal[i]);
// 										fieldObj.focus();
// 										return false;
// 									}
// 								}
// 								try{
// 									if (fieldObj.name == 'Last Name') {
// 										name = fieldObj.value;
// 									}
// 								} catch (e){}
// 							}
// 						}
// 						if ( !validateEmail1280887000000611003 () ) {
// 							return false;
// 						}
// 						var urlparams = new URLSearchParams(window.location.search);
// 						if (urlparams.has ('service') && (urlparams.get ('service') === 'smarturl') ) {
// 							var webform = document.getElementById('webform1280887000000611003');
// 							var service = urlparams.get('service');
// 							var smarturlfield = document.createElement('input');
// 							smarturlfield.setAttribute('type', 'hidden');
// 							smarturlfield.setAttribute('value', service);
// 							smarturlfield.setAttribute('name', 'service');
// 							webform.appendChild(smarturlfield);
// 						}
// 						document.querySelector('.crmWebToEntityForm .formsubmit').setAttribute('disabled', true);
// 						return true;
// 					}
// 					$(
// 					document).ready(function(){
// 						$(
// 						'#webform1280887000000611003').submit(function(e){
// 							var ismandatory = checkMandatory1280887000000611003();
// 							e.preventDefault();
// 							if (ismandatory) {
// 								if (typeof _wfa_track != 'undefined' && _wfa_track.wfa_submit) {
// 									_wfa_track.wfa_submit(e);
// 								}
// 								var formData = new FormData(this );
// 								$.ajax({
// 									url: 'https://crm.zoho.in/crm/WebToLeadForm',
// 									type: 'POST',
// 									data: formData,
// 									cache: false,
// 									contentType: false,
// 									processData: false,
// 									success: function(data){
// 										var splashinfodom = document.getElementById('wf_splash_info');
// 										splashinfodom.innerText = data.actionvalue;
// 										var splashdom = document.getElementById('wf_splash');
// 										document.getElementById('webform1280887000000611003').reset.click();
// 										splashdom.style.display = '';
// 										setTimeout(function(){
// 											splashdom.style.display = 'none';
// 										},
// 										5000);
// 										document.querySelector('.crmWebToEntityForm .formsubmit').removeAttribute('disabled');
// 									},
// 									error: function(data){
// 										alert('an error occurred');
// 									}
// 								});
// 							}
// 						});
// 					});
// 					function tooltipShow1280887000000611003(el){
// 						var tooltip = el.nextElementSibling;
// 						var tooltipDisplay = tooltip.style.display;
// 						if (tooltipDisplay == 'none') {
// 							var allTooltip = document.getElementsByClassName('zcwf_tooltip_over');
// 							for (i = 0; i < allTooltip.length; i++ ) {
// 								allTooltip[i].style.display = 'none';
// 							}
// 							tooltip.style.display = 'block';
// 						} else {
// 							tooltip.style.display = 'none';
// 						}
// 					}
// 				</script>
// 			</form>
// 		</div>



// "use client";

// import React, { useState } from "react";
// import emailjs from "@emailjs/browser";
// import { motion, AnimatePresence } from "framer-motion";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";

// export default function LeadPopup({ isOpen, onClose, level }) {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phoneValue, setPhoneValue] = useState("");
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [loading, setLoading] = useState(false);

//   if (!isOpen && !showSuccess) return null;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     // 1. Replicate a standard multi-part Form payload just like your main contact page
//     const formData = new FormData();
//     formData.append("First Name", name);
//     formData.append("Last Name", "Prospect"); // Satisfies mandatory CRM validations
//     formData.append("Email", email);
//     formData.append("Phone", phoneValue);
//     formData.append("Company", "Uni Discovery");
//     formData.append("Lead Status", "New Lead");
//     formData.append("Lead Source", "Website Popup Form");

//     // Dynamic Context Mapping based on user track
//     formData.append("LEADCF3", level === "undergrad" ? "Undergraduate Track" : "Masters Track"); // Grade
//     formData.append("LEADCF2", level === "undergrad" ? "Profile Building" : "College Admissions"); // Service

//     // Your unique hidden authentication keys from the webform source code
//     formData.append("xnQsjsdp", "700024531e8bd49eeda61842c35ade4a3f32c8cb97adeb74c03e50b09bf95327");
//     formData.append("xmIwtLD", "f930a1a23f5cf33381249dddf1fc60174c3c29e053c313e792d26550746d4daebf906ad47d4b0104446d4bf6100f10c5");
//     formData.append("actionType", "TGVhZHM=");
//     formData.append("returnURL", "null");

//     try {
//       // 2. Direct client-side POST dispatch to Zoho's Indian cluster cloud node
//       const zohoPromise = fetch("https://crm.zoho.in/crm/WebToLeadForm", {
//         method: "POST",
//         body: formData,
//       });

//       // 3. Mirror data capture over to EmailJS instance 
//       const emailPromise = emailjs.send(
//         "service_dss4hbr",
//         "template_vgt8laj",
//         {
//           first_name: name,
//           last_name: "Prospect (Popup)",
//           email: email,
//           phone: phoneValue,
//           school: "N/A - Popup",
//           undergrad_grade: level === "undergrad" ? "Undergraduate Track" : "N/A",
//           masters_work_ex: level === "master" ? "Masters Track" : "N/A",
//           service: level === "undergrad" ? "Profile Building" : "College Admissions",
//         },
//         "pKw9md76NO9BmXPcI"
//       );

//       await Promise.all([zohoPromise, emailPromise]);

//       setShowSuccess(true);
//     } catch (err) {
//       console.error("Popup lead routing failure:", err);
//       alert("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCloseAll = () => {
//     setShowSuccess(false);
//     setName("");
//     setEmail("");
//     setPhoneValue("");
//     onClose();
//   };

//   return (
//     <AnimatePresence>
//       {(isOpen || showSuccess) && (
//         <motion.div 
//           className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//         >
//           {!showSuccess ? (
//             /* POPUP FORM CARD */
//             <motion.div 
//               className="bg-white rounded-2xl p-8 relative w-full max-w-md shadow-2xl border border-gray-200 mx-4 text-gray-900"
//               initial={{ scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.9, opacity: 0 }}
//             >
//               <button onClick={handleCloseAll} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-lg">✖</button>

//               <h2 className="text-xl font-semibold mb-2">Download Your Free Guide</h2>
//               <p className="text-sm text-gray-600 mb-6">Enter your details to register and claim your resource instantly.</p>

//               <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//                 <div>
//                   <label className="text-xs font-medium text-gray-600 block mb-1">Your Name*</label>
//                   <input 
//                     type="text" 
//                     required 
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     className="w-full bg-gray-50 rounded-lg border border-gray-300 py-2 px-4 outline-none focus:border-indigo-500 transition" 
//                   />
//                 </div>

//                 <div>
//                   <label className="text-xs font-medium text-gray-600 block mb-1">Email Address*</label>
//                   <input 
//                     type="email" 
//                     required 
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     className="w-full bg-gray-50 rounded-lg border border-gray-300 py-2 px-4 outline-none focus:border-indigo-500 transition" 
//                   />
//                 </div>

//                 <div>
//                   <label className="text-xs font-medium text-gray-600 block mb-1">Phone Number*</label>
//                   <PhoneInput
//                     country={"in"}
//                     value={phoneValue}
//                     onChange={(val) => setPhoneValue(`+${val}`)}
//                     containerClass="!w-full"
//                     inputClass="!w-full !h-10 !bg-gray-50 !border-gray-300 !rounded-lg focus:!border-indigo-500"
//                     buttonClass="!bg-gray-50 !border-gray-300 !rounded-l-lg"
//                     inputProps={{ required: true }}
//                   />
//                 </div>

//                 <button 
//                   type="submit" 
//                   disabled={loading}
//                   className="w-full text-white font-medium bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] py-3 rounded-xl shadow-md transition hover:opacity-90 active:scale-95 disabled:opacity-50 mt-2"
//                 >
//                   {loading ? "Registering..." : "Get Access Now 🎉"}
//                 </button>
//               </form>
//             </motion.div>
//           ) : (
//             /* SUCCESS CONFIRMATION CARD */
//             <motion.div 
//               className="bg-white rounded-2xl p-8 relative w-96 shadow-2xl border border-gray-200 text-center text-gray-900 mx-4"
//               initial={{ scale: 0.8 }}
//               animate={{ scale: 1 }}
//             >
//               <button onClick={handleCloseAll} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-lg">✖</button>
//               <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl mb-4">✔</div>
//               <h2 className="text-2xl font-bold mb-3">Thank You 🎉</h2>
//               <p className="text-gray-600 mb-6 text-sm">
//                 🎓 You’re on the Waitlist!<br/><br/>
//                 Our team will reach out for your 1:1 session with the founder soon.<br/><br/>
//                 💬 Join the WhatsApp group for early updates and bonus resources.
//               </p>
//               <a 
//                 href="https://chat.whatsapp.com/EAKODY0LEBm0hc8qSnoNFL" 
//                 target="_blank" 
//                 rel="noopener noreferrer"
//                 className="inline-block w-full bg-gradient-to-r from-green-400 to-green-600 text-white font-medium py-3 rounded-xl shadow-lg transition hover:scale-102"
//               >
//                 Join WhatsApp Group
//               </a>
//             </motion.div>
//           )}
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }


"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function LeadPopup({ isOpen, onClose, level }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneValue, setPhoneValue] = useState("");
  const [studentTrack, setStudentTrack] = useState(level || "undergrad");
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (level) setStudentTrack(level);
  }, [level]);

  if (!isOpen && !showSuccess) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Define your distinct download resource URLs here



    const undergradLink = "https://drive.google.com/file/d/12ZwuYtoxZenjArRTuB1KulhAHAkP1vGq/view?usp=sharing";
    const mastersLink = "https://drive.google.com/file/d/1T87XEpxP2zlpPcZrmXlrOptghvVGHMvn/view?usp=sharing";
    const undergradWhatsapp = "https://chat.whatsapp.com/I1uH8uAx1fVCSeAgAxZ0B8?s=cl&p=i&mlu=4&ilr=4";
    const mastersWhatsapp = "https://chat.whatsapp.com/L3RySp319vw6pQCSOdHvUX?s=cl&p=a&mlu=4&ilr=4";
    const selectedLink = studentTrack === "undergrad" ? undergradLink : mastersLink;
    const selectedWhatsapp = studentTrack === "master" ? mastersWhatsapp : undergradWhatsapp;

    const formData = new FormData();
    formData.append("First Name", name);
    formData.append("Last Name", "Prospect");
    formData.append("Email", email);
    formData.append("Phone", phoneValue);
    formData.append("Company", "Uni Discovery");
    formData.append("Lead Status", "New Lead");
    formData.append("Lead Source", "Website Popup Form");

    // Dynamic CRM custom mappings (LEADCF3 = Grade field)
    formData.append("LEADCF3", studentTrack === "undergrad" ? "Undergraduate Track" : "Masters Track");
    formData.append("LEADCF2", studentTrack === "undergrad" ? "Profile Building" : "College Admissions");

    // Zoho hidden authentication keys
    formData.append("xnQsjsdp", "700024531e8bd49eeda61842c35ade4a3f32c8cb97adeb74c03e50b09bf95327");
    formData.append("xmIwtLD", "f930a1a23f5cf33381249dddf1fc60174c3c29e053c313e792d26550746d4daebf906ad47d4b0104446d4bf6100f10c5");
    formData.append("actionType", "TGVhZHM=");
    formData.append("returnURL", "null");

    try {
      const zohoPromise = fetch("https://crm.zoho.in/crm/WebToLeadForm", {
        method: "POST",
        body: formData,
      });

      // Pass the selective link into EmailJS parameters configuration fields

      //creted account from unidiscoveryfiles@gmail.com
      const emailPromise = emailjs.send(
        "service_dss4hbr",
        "template_22i0n7n",
        {
          first_name: name,
          last_name: "Prospect (Popup)",
          email: email,
          phone: phoneValue,
          school: "N/A - Popup",
          undergrad_grade: studentTrack === "undergrad" ? "Undergraduate Track" : "N/A",
          masters_work_ex: studentTrack === "master" ? "Masters Track" : "N/A",
          service: studentTrack === "undergrad" ? "Profile Building" : "College Admissions",
          download_link: selectedLink, // Use {{download_link}} in your EmailJS template editor
          whatsapp_link: selectedWhatsapp, // Use {{whatsapp_link}} in your EmailJS template editor
          masters_whatsapp_link: mastersWhatsapp,
          undergrad_whatsapp_link: undergradWhatsapp,
        },
        "pKw9md76NO9BmXPcI"
      );

      await Promise.all([zohoPromise, emailPromise]);
      setShowSuccess(true);
    } catch (err) {
      console.error("Popup lead routing failure:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCloseAll = () => {
    setShowSuccess(false);
    setName("");
    setEmail("");
    setPhoneValue("");
    onClose();
  };

  return (
    <AnimatePresence>
      {(isOpen || showSuccess) && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {!showSuccess ? (
            /* POPUP FORM CARD */
            <motion.div
              className="bg-white rounded-2xl p-8 relative w-full max-w-md shadow-2xl border border-gray-200 mx-4 text-gray-900"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <button onClick={handleCloseAll} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-lg">✖</button>

              <h2 className="text-xl font-semibold mb-2">Download Your Free Guide</h2>
              <p className="text-sm text-gray-600 mb-6">Enter your details to register and claim your resource instantly.</p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Current Academic Focus*</label>
                  <select
                    value={studentTrack}
                    onChange={(e) => setStudentTrack(e.target.value)}
                    className="w-full bg-gray-50 rounded-lg border border-gray-300 py-2 px-4 outline-none focus:border-indigo-500 transition text-base text-gray-900 font-medium"
                  >
                    <option value="undergrad">Undergraduate (Bachelors / School Track)</option>
                    <option value="master">Master's (Grad / Post-Grad Track)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Your Name*</label>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-50 rounded-lg border border-gray-300 py-2 px-4 outline-none focus:border-indigo-500 transition" />
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Email Address*</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-50 rounded-lg border border-gray-300 py-2 px-4 outline-none focus:border-indigo-500 transition" />
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Phone Number*</label>
                  <PhoneInput country={"in"} value={phoneValue} onChange={(val) => setPhoneValue(`+${val}`)} containerClass="!w-full" inputClass="!w-full !h-10 !bg-gray-50 !border-gray-300 !rounded-lg focus:!border-indigo-500" buttonClass="!bg-gray-50 !border-gray-300 !rounded-l-lg" inputProps={{ required: true }} />
                </div>

                <button type="submit" disabled={loading} className="w-full text-white font-medium bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] py-3 rounded-xl shadow-md transition hover:opacity-90 active:scale-95 disabled:opacity-50 mt-2">
                  {loading ? "Registering..." : "Get Access Now 🎉"}
                </button>
              </form>
            </motion.div>
          ) : (
            /* SUCCESS CONFIRMATION CARD */
            <motion.div
              className="bg-white rounded-2xl p-8 relative w-96 shadow-2xl border border-gray-200 text-center text-gray-900 mx-4"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              <button onClick={handleCloseAll} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-lg">✖</button>
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl mb-4">✔</div>

              <h2 className="text-2xl font-bold mb-3">Thank You 🎉</h2>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Please check your email for the guide. <br /><br />Our previous community is currently full. Please join our new community to receive regular updates, opportunities, and important announcements from us.<br /><br />
                We look forward to having you in our new community!
              </p>

              <a
                href="https://chat.whatsapp.com/I1uH8uAx1fVCSeAgAxZ0B8?s=cl&p=i&mlu=4&ilr=4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-3 rounded-xl shadow-lg transition hover:scale-102"
              >
                Join New UG WhatsApp Community
              </a>
               <br/>
               <br/>
              <a
                href="https://chat.whatsapp.com/BXyEP4bur015xDPD25n8ps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-3 rounded-xl shadow-lg transition hover:scale-102"
              >
                Join PG WhatsApp Community
              </a>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}