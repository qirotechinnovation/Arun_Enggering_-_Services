import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { services } from '../data/services';
import PageTransition from '../components/shared/PageTransition';

// Modular Components
import ServiceHero from '../components/services/ServiceDetail/ServiceHero';
import ServiceSpecs from '../components/services/ServiceDetail/ServiceSpecs';
import ServiceArchitecture from '../components/services/ServiceDetail/ServiceArchitecture';
import ServiceApplications from '../components/services/ServiceDetail/ServiceApplications';

const ServiceDetail = () => {
  const { slug } = useParams();
  const specialty = services.find(s => s.slug === slug);
  if (!specialty) return <Navigate to="/services" replace />;

  return (
    <PageTransition>
      <div className="font-sans bg-white mt-[80px] text-left min-h-screen overflow-x-hidden">
        <ServiceHero specialty={specialty} />
        <ServiceSpecs specialty={specialty} />
        <ServiceArchitecture specialty={specialty} />
        <ServiceApplications specialty={specialty} />
      </div>
    </PageTransition>
  );
};

export default ServiceDetail;
