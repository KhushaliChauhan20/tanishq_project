
import React from 'react'

import logo from '../assets/logo-white.svg'
import Qr from '../assets/QR-code.svg'
import playstore from '../assets/playstore.svg'
import ios from '../assets/ios.svg'
import mail from '../assets/mail-logo.svg'
import chat from '../assets/chatwithus.svg'

import insta from '../assets/instagram.svg'
import twitter from '../assets/twitter.svg'
import facebook from '../assets/Facebook.svg'
import youtube from '../assets/youtube.svg'

import { FaWhatsapp } from "react-icons/fa"

import visa from "../assets/visa.svg"
import mastercard from '../assets/mastercard.svg'
import maestro from '../assets/maestro.svg'
import paypal from '../assets/paypal.svg'
import dinnerclub from '../assets/dinnerclub.svg'
import americanexpress from '../assets/americanexpress.svg'

const Footer = () => {
  return (
    <footer className='m-3 sm:m-5'>

      <div className='bg-[#300708] text-white rounded-xl overflow-hidden'>

        {/* Top Decorative Shape */}
        <div className="hidden lg:flex justify-center items-center w-full">
          <div className="flex bg-white">
            <div className="bg-[#300708] h-10 w-16 rounded-se-4xl"></div>
            <div className="bg-[#300708] h-10 w-16 rounded-ss-4xl"></div>
          </div>
        </div>

        {/* Desktop Logo */}
        <div className=''>
          <img src={logo} alt="Tanishq" className='h-13 ms-5 my-5 lg:h-25 lg:ms-25 lg:mt-5 lg:mb-10' />
        </div>

        <div className='flex flex-col lg:flex-row'>

          {/* QR Code & App Download - Desktop Only */}
          <div className='hidden lg:flex flex-col gap-6 w-[35%] items-center px-5'>

            <div className='text-2xl text-center'>
              Download the Tanishq App Now
            </div>

            <img src={Qr} alt="QR Code" className='h-60' />

            <div className='flex flex-wrap justify-center gap-3'>
              <img src={playstore} alt="Play Store" />
              <img src={ios} alt="App Store" />
            </div>

          </div>

          {/* Right Footer Content */}
          <div className='w-full lg:w-[65%] p-4 sm:p-6 lg:p-0 lg:pe-10'>

            {/* Useful Links, Information & Contact */}
            <div className='grid grid-cols-2 lg:grid-cols-3 gap-x-3 sm:gap-x-6 gap-y-8'>

              {/* Useful Links */}
              <div className='flex flex-col gap-4 min-w-0'>

                <h3 className='text-lg sm:text-2xl'>
                  Useful Links
                </h3>

                <div className='flex flex-col gap-4 text-xs md:text-[16px]'>

                  <div>Delivery Information</div>
                  <div>International Shipping</div>
                  <div>Payment Options</div>
                  <div>Track your Order</div>
                  <div>Returns</div>
                  <div>Find a Store</div>
                  <div>Exercise Your Rights</div>

                </div>
              </div>

              {/* Information */}
              <div className='flex flex-col gap-4 min-w-0'>

                <h3 className='text-lg sm:text-2xl'>
                  Information
                </h3>

                <div className='flex flex-col gap-4 text-xs md:text-[16px]'>

                  <div>Blog</div>
                  <div>Offers & Contest Details</div>
                  <div>Help & FAQs</div>
                  <div>About Tanishq</div>
                  <div>Cookie Policy</div>
                  <div>Cookie Settings</div>

                </div>
              </div>

              {/* Contact Us */}
              <div className='col-span-2 lg:col-span-1 flex flex-col gap-4 mt-2 lg:mt-0'>

                <h3 className='text-lg sm:text-2xl'>
                  Contact Us
                </h3>

                <div className='text-sm'>
                  1800-266-0123
                </div>

                <h3 className='text-lg sm:text-2xl'>
                  Chat With Us
                </h3>

                <div className='text-sm'>
                  +91 8147349242
                </div>

                <hr className='w-28 opacity-50' />

                {/* Contact Icons */}
                <div className='flex items-center gap-6'>

                  <a href="https://wa.me/918147349242">
                    <FaWhatsapp size={24} />
                  </a>

                  <img src={mail} alt="Email" className='w-6 h-6' />

                  <img src={chat} alt="Chat" className='w-6 h-6' />

                </div>

              </div>

            </div>

            {/* Bottom Footer */}
            <div className='mt-8 lg:mt-12'>

              <hr className='opacity-50' />

              {/* Social Media */}
              <div className='flex flex-wrap items-center gap-5 py-5'>

                <span className='text-xl sm:text-2xl'>
                  Social
                </span>

                <img src={insta} alt="Instagram" className='w-6 h-6' />

                <img src={twitter} alt="Twitter" className='w-6 h-6' />

                <img src={facebook} alt="Facebook" className='w-6 h-6' />

                <img src={youtube} alt="YouTube" className='w-6 h-6' />

              </div>

              <hr className='opacity-50' />

              {/* Payment Methods */}
              <div className='flex flex-wrap items-center gap-4 py-5'>

                <img src={visa} alt="Visa" className='max-w-10 h-5' />

                <img src={mastercard} alt="Mastercard" className='max-w-10 h-5' />

                <img src={maestro} alt="Maestro" className='max-w-10 h-5' />

                <img src={paypal} alt="Paypal" className='max-w-10 h-5' />

                <img src={dinnerclub} alt="Diners Club" className='max-w-30  h-5' />

                <img src={americanexpress} alt="American Express" className='max-w-10 h-5' />

              </div>

              <hr className='opacity-50' />

              {/* Copyright */}
              <div className='flex flex-col gap-3 text-[11px] sm:text-sm py-5'>

                <p className='text-justify'>
                  <span className='text-[15px]'>© 2026 Titan Company Limited. All Rights Reserved.</span>
               

                  <span>  Cyber Security Policy</span>

                  <span>  Terms & Conditions</span>

                  <span>  Privacy Notice</span>

                  <span>  Disclaimer</span>
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Decorative Shape */}
        <div className="hidden lg:flex justify-center items-center w-full">
          <div className="flex bg-white border border-[#300708]">
            <div className="bg-[#300708] h-10 w-16 rounded-ee-4xl"></div>
            <div className="bg-[#300708] h-10 w-16 rounded-es-4xl"></div>
          </div>
        </div>

      </div>

    </footer>
  )
}

export default Footer
