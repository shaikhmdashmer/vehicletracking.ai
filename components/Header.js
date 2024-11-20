import React, { useEffect, useState } from "react";
import Link from "next/link";
import ExportedImage from "next-image-export-optimizer";
import MobileIcon from "./icons/MobileIcon";
import SignInIcon from "./icons/SignInIcon";
import UserPlusIcon from "./icons/UserPlusIcon";
import GlobeIcon from "./icons/GlobeIcon";
import { Modal } from "react-bootstrap";
import Image from "next/image";
import { useRouter } from "next/router";

// Demo Icon
import vehicle_ex_icon_active from "../public/images/Demo_icon/icons/vehicle-ex_active.svg";
import dashboard_icon_active from "../public/images/Demo_icon/icons/dashboard_active.svg";
import dispatch_icon_active from "../public/images/Demo_icon/icons/dispatch_active.svg";
import reports_icon_active from "../public/images/Demo_icon/icons/reports_active.svg";
import ParkingManagement_icon_active from "../public/images/Demo_icon/icons/ParkingManagement_icon_active.svg";
import ReplayPlayback_active from "../public/images/Demo_icon/icons/ReplayPlayback_active.svg";
import Feture_set_active from "../public/images/Demo_icon/icons/Feature_set_active.svg";
import FuelManagement_active from "../public/images/Demo_icon/icons/FuelManagement_active.svg";
import UserDashboard_active from "../public/images/Demo_icon/icons/UserDashboard_active.svg";
import VehicleInspection_active from "../public/images/Demo_icon/icons/VehicleInspection_active.svg";


export default function Header() {
  const [dedmoModal, setDemoModal] = useState(false);
  const [demoBTn, setDemoBTn] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");
  const [utmSource, setUtmSource] = useState("");
  const [loading, setLoading] = useState(false);
 
  function sidebarmenuClickChangeClass(event) {
     document.querySelector(".main-sidebarmenu").classList.toggle("main-sidebarmenu-active");
}
  
  const router = useRouter();
  const postData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://api-demo.vehicletracking.qa:3019/api/vt-qa/demo/send-demo-path",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            demoPath: selectedValue,
            utm_source: utmSource,
          }),
        }
      );

      const data = await response.json();
      console.log(data);
      if (response.ok) {
        // Replace 'your-demo-page' with the actual path of your demo page
        router.push("/demo");
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
    console.log(selectedValue, utmSource);
  };

  useEffect(() => {
    postData();
  }, [utmSource, selectedValue]);

  const handleClose = () => {
    setDemoModal(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDemoModal(true);
    }, 10000000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <nav className="navbar navbar-expand-lg" id="customnavbar">
        <div className="container">
          <Link href="/" className="navbar-brand">
            <ExportedImage
              src="/images/logo.svg"
              alt="Vehicle Tracking"
              width={180}
              height={55}
            />
            {/* <p>Effy Solutions</p> */}
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {/* topheader */}
            <ul className="navbar-nav ms-auto" id="topheader">
              <li className="nav-item">
                <Link className="nav-link" href="tel:+97471300388">
                  <MobileIcon />
                  +97 4713 00388
                </Link>
              </li>
              
              <li className="nav-item">
                <Link
                  className="nav-link"
                  href="https://webapps.vehicletracking.qa/"
                  target="_blank"
                  rel="noreferrer"
                  onClick={sidebarmenuClickChangeClass}
                >
                  <SignInIcon />
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  // href="https://app.vehicletracking.qa/register/customer"
                  href="https://webapps.vehicletracking.qa/Register"
                  target="_blank"
                  rel="noreferrer"
                  onClick={sidebarmenuClickChangeClass}
                >
                  <UserPlusIcon />
                  Register
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link"
                  href="/vehicle-tracking-system-price/"
                  onClick={sidebarmenuClickChangeClass}
                >
                  <MobileIcon />
                  Get Free Quote
                </Link>
              </li>
              <li
                className="nav-item DemoHeaderBtn"
                onClick={() => {
                  setDemoModal(true);
                }}
              >
                <Link className="nav-link" 
                href="#">
                  <GlobeIcon />
                  Free Demo
                </Link>
              </li>

              {/* <li
                 className="nav-item DemoHeaderBtn">
                <Link className="nav-link" 
                onClick={sidebarmenuClickChangeClass}
                href="/vehicle-tracking-system-price/">
                  <i className="fa fa-dollar-sign dollar-sign-p space-10" aria-hidden="true"></i>Get Free Quote
                </Link>
              </li> */}
            </ul>

            {/* below header list */}
            <ul className="navbar-nav ms-auto" id="belowheadernav">
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle "
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  About
                </Link>
                <ul className="dropdown-menu">
                <li>
                    <Link className="dropdown-item" 
                    target="_blank"
                    rel="noreferrer"
                    href="https://wp.trackschoolbus.com/wp-content/uploads/2024/08/Vehicle-Tracking-Profile.pdf" onClick={sidebarmenuClickChangeClass}>
                     Company Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/about/" onClick={sidebarmenuClickChangeClass}>
                      Who We Are
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/digital-marketing-partner/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Digital Marketing Partner
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/software-testing-partner/"
                    >
                      Software Testing Partner
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/mobile-app-development-partner/"
                    >
                      Mobile App Development Partner
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/software-development-partner/"
                    >
                      Software Development Partner
                    </Link>
                  </li>
                  
                </ul>
              </li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Our Services
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/campus-security-monitoring-system/"
                    >
                      Campus Security Monitoring System
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/car-tracking-system-qatar/"
                    >
                      Car Tracking System
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/fleet-management-software-in-qatar/"
                    >
                      Fleet Management Software in Qatar
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/gps-tracking-system-qatar/"
                    >
                      GPS Tracking System
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/gps-vehicle-tracking-device-qatar/"
                    >
                      GPS Vehicle Tracking Device
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/gps-vehicle-tracking-system-qatar/"
                    >
                      GPS Vehicle Tracking System
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/real-time-gps-tracker-qatar/"
                    >
                      Real Time GPS Tracker
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/mobile-data-terminal/"
                    >
                      Mobile Data Terminal(MDT)
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/corporate-transportation/"
                    >
                      Corporate Transportation
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" 
                    href="/tour-operators/"
                    onClick={sidebarmenuClickChangeClass}
                    >
                      Tour Operators
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" 
                    onClick={sidebarmenuClickChangeClass}
                    href="/offline-tracking/">
                      Offline Tracking
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" 
                    onClick={sidebarmenuClickChangeClass}
                    href="/support/">
                      Support
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Our Products
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/car-rental-software/"
                    >
                      Car Rental Software
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/school-transportation-software/"
                    >
                      School Transportation Software
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/corporate-transportation/"
                    >
                      Employee Transport Management Software
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/fleet-management-software-in-qatar/"
                    >
                      Fleet Management Software
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/waste-management-software/"
                    >
                      Waste Management Software
                    </Link>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://www.fleetmanagement.ae/delivery-dispatch-management/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Delivery Dispatch Management
                    </a>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/in-vehicle-monitoring-system/"
                    >
                      In-Vehicle Monitoring System
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Our Apps
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-tracking-driver-app/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Vehicle Tracking Driver App
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-tracking-transport-manager-app/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Vehicle Tracking Transport Manager App
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-tracking-customer-app/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Vehicle Tracking Customer App
                    </Link>
                  </li>

                </ul>
              </li>

              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Features
                </Link>
                <ul className="dropdown-menu">
                  {/* <li>
                    <Link className="dropdown-item" href="/roi/">
                      ROI
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/document-management/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Document Management
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-booking-and-availability-management/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Vehicle booking and availability management
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-tracking-reports/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Vehicle Tracking Reports
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/immobilisation-and-remobilisation/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Immobilisation & Remobilisation
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/add-on/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Addon Feature
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-tracking-software-feature/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Vehicle Tracking Software Feature
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      href="/parking-management/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Parking Management
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      href="/trip-management/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Trip Management
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      href="/user-management/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      User Management
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      href="/communication-management/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Communication Management
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-maintenance/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Vehicle Maintenance
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-tracking-hardware/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Vehicle Tracking Hardware
                    </Link>
                  </li>

                </ul>
              </li>



              {/* <li className="nav-item">
                <Link className="nav-link" href="/pricing-page/">
                  Pricing
                </Link>
              </li> */}

              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Price
                </Link>
                <ul className="dropdown-menu">

                {/* <li>
                    <Link
                      className="dropdown-item"
                      href="/vehicle-tracking-system-price/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Pricing
                    </Link>
                  </li> */}

                <li>
                    <Link
                      className="dropdown-item"
                      href="/pricing-page/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      Pricing
                    </Link>
                  </li>
                  
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/roi/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                      ROI
                    </Link>
                  </li>
                </ul>
              </li>
              


              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Contact us
                </Link>
                <ul className="dropdown-menu">

                  
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/contact-us/"
                      onClick={sidebarmenuClickChangeClass}
                    >
                    Contact us
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/software-faqs/"
                    >
                      Frequently Asked Questions
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      onClick={sidebarmenuClickChangeClass}
                      href="/software-help-support/"
                    >
                     Software Help And Support
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <a
        href="#"
        className="FreeDemoSticky"
        onClick={() => {
          setDemoModal(true);
        }}
      >
        <GlobeIcon />
        <span className="ps-2">Free Demo</span>
      </a>

      <Modal
        show={dedmoModal}
        centered
        onHide={handleClose}
        className="common-model"
      >
        <Modal.Header closeButton>
          <Modal.Title>Free Demos</Modal.Title>
        </Modal.Header>
        <Modal.Body>
         
          <p>
            A few <b>Free Demos</b> for you.
          </p>
          <div className=" innerSelectBox weekcounder ">
            <div className="customRow">
              <div className="row">
                <div className="col-lg-6">
                  <label
                    htmlFor="label1"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("VehicleBooking");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=VB_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={UserDashboard_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span>Vehicle Booking</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label1"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label2"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("VehicleInspectionDashboard");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=VI_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={VehicleInspection_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span>Vehicle Inspection</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label2"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label3"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("FuelManagementDashbord");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=FM_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={FuelManagement_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span htmlFor="">Fuel Management</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label3"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label4"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("ParkingManagement");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=PM_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={ParkingManagement_icon_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span htmlFor="">Parking Management</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label4"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label5"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("VehicleAccident");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=VA_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={vehicle_ex_icon_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span>Vehicle Expense Management</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label5"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label6"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("DeliveryDispatchManagement");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=DDM_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={dispatch_icon_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span htmlFor="">Delivery Dispatch Management</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label6"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label7"
                    className="singleConatinBox"
                    o
                    onClick={() => {
                      setSelectedValue("Dashboard");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=VDashboard_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={dashboard_icon_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span htmlFor="">s</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label7"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label8"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("Reports");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=VReports_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={reports_icon_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span htmlFor="">Reports</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label8"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label9"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("ReplayPlayback");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=VHRP_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={ReplayPlayback_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span htmlFor="">Replay Playback</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label9"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
                <div className="col-lg-6">
                  <label
                    htmlFor="label10"
                    className="singleConatinBox"
                    onClick={() => {
                      setSelectedValue("IVMS");
                      setUtmSource(
                        "https://vehicletracking.qa/demo/?utm_source=VT&utm_medium=IVMS_LP_Hero_Btn&utm_campaign=Lead_gen"
                      );
                    }}
                  >
                    <Image
                      src={Feture_set_active}
                      alt=""
                      loader={({ src }) => src}
                    />
                    <span htmlFor="">IVMS</span>
                    <input
                      type="radio"
                      name="labelz"
                      id="label10"
                      className="cheackcat"
                    />
                    <div className="cheackcatdiv"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>

    </>
  );
}
