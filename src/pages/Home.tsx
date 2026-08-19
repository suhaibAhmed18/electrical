import type { ReactElement } from "react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { localBusiness } from "@/lib/schema";
import { Hero } from "@/components/home/Hero";
import { ContactBand, HeadlineServices, Insights, ProjectMosaic, Testimonials, TrustStrip, Welcome } from "@/components/home/blocks";

export default function Home(): ReactElement {
  return (
    <>
      <Meta route={routeFor("/")} jsonLd={[localBusiness(site, { image: "/og.jpg" })]} />
      <Hero />
      <HeadlineServices />
      <Welcome />
      <TrustStrip />
      <ProjectMosaic />
      <Insights />
      <Testimonials />
      <ContactBand />
    </>
  );
}
