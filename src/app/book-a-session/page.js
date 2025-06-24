'use client'; // If you're using Next.js App Router (optional but safe)

import React, { useEffect } from 'react';
import Nav from '../component/landing_page/nav';
import Footer from '../component/footer';
import Form from '../component/landing_page/form';
import Country from '../component/college_counselling/country';
import ExpertCounselingSection from '../component/landing_page/hero';

export default function Page() {
  useEffect(() => {
    // Inject Facebook Pixel script only once
    if (!window.fbq) {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod
            ? n.callMethod.apply(n, arguments)
            : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

      fbq('init', '500524676125850');
      fbq('track', 'PageView');
    } else {
      fbq('track', 'PageView');
    }
  }, []);

  return (
    <div>
      <Nav />
      <ExpertCounselingSection />
      <Country />
      <Form />
      <Footer />
    </div>
  );
}

