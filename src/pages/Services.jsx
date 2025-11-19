import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const Services = () => {
  const { t } = useLanguage();

  const features = [
    t("services.hero.features.feature1"),
    t("services.hero.features.feature2"),
    t("services.hero.features.feature3"),
    t("services.hero.features.feature4"),
    t("services.hero.features.feature5"),
  ];

  const serviceCards = [
    {
      title: t("services.whyCustomersLove.card1.title"),
      description: t("services.whyCustomersLove.card1.description"),
      image: "/doorstep-service.webp",
    },
    {
      title: t("services.whyCustomersLove.card2.title"),
      description: t("services.whyCustomersLove.card2.description"),
      image: "/oil-change.webp",
    },
    {
      title: t("services.whyCustomersLove.card3.title"),
      description: t("services.whyCustomersLove.card3.description"),
      image: "/clean-and-repair.webp",
    },
  ];

  const servicePackages = [
    {
      title: t("services.minorPackages.package1.title"),
      description: t("services.minorPackages.package1.description"),
      image: "/loading.webp",
    },
    {
      title: t("services.minorPackages.package2.title"),
      description: t("services.minorPackages.package2.description"),
      image: "/fast-shipping.webp",
    },
    {
      title: t("services.minorPackages.package3.title"),
      description: t("services.minorPackages.package3.description"),
      image: "/clean-and-repair.webp",
    },
  ];

  // const serviceAreas = [
  //   t("services.serviceAreas.areas.area1"),
  //   t("services.serviceAreas.areas.area2"),
  //   t("services.serviceAreas.areas.area3"),
  //   t("services.serviceAreas.areas.area4"),
  //   t("services.serviceAreas.areas.area5"),
  //   t("services.serviceAreas.areas.area6"),
  // ];

  const processSteps = [
    {
      title: t("services.howItWorks.step1.title"),
      description: t("services.howItWorks.step1.description"),
      image: "/booking.webp",
    },
    {
      title: t("services.howItWorks.step2.title"),
      description: t("services.howItWorks.step2.description"),
      image: "/search.webp",
    },
    {
      title: t("services.howItWorks.step3.title"),
      description: t("services.howItWorks.step3.description"),
      image: "/online-taxi-booking.webp",
    },
    {
      title: t("services.howItWorks.step4.title"),
      description: t("services.howItWorks.step4.description"),
      image: "/market-share.webp",
    },
    {
      title: t("services.howItWorks.step5.title"),
      description: t("services.howItWorks.step5.description"),
      image: "/negotiate1.webp",
    },
  ];

  const serviceList = [
    {
      name: t("services.zeroStress.serviceList.item1"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 448 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M440.3 345.2l-33.8-19.5 26-7c8.2-2.2 13.1-10.7 10.9-18.9l-4-14.9c-2.2-8.2-10.7-13.1-18.9-10.9l-70.8 19-63.9-37 63.8-36.9 70.8 19c8.2 2.2 16.7-2.7 18.9-10.9l4-14.9c2.2-8.2-2.7-16.7-10.9-18.9l-26-7 33.8-19.5c7.4-4.3 9.9-13.7 5.7-21.1L430.4 119c-4.3-7.4-13.7-9.9-21.1-5.7l-33.8 19.5 7-26c2.2-8.2-2.7-16.7-10.9-18.9l-14.9-4c-8.2-2.2-16.7 2.7-18.9 10.9l-19 70.8-62.8 36.2v-77.5l53.7-53.7c6.2-6.2 6.2-16.4 0-22.6l-11.3-11.3c-6.2-6.2-16.4-6.2-22.6 0L256 56.4V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v40.4l-19.7-19.7c-6.2-6.2-16.4-6.2-22.6 0L138.3 48c-6.3 6.2-6.3 16.4 0 22.6l53.7 53.7v77.5l-62.8-36.2-19-70.8c-2.2-8.2-10.7-13.1-18.9-10.9l-14.9 4c-8.2 2.2-13.1 10.7-10.9 18.9l7 26-33.8-19.5c-7.4-4.3-16.8-1.7-21.1 5.7L2.1 145.7c-4.3 7.4-1.7 16.8 5.7 21.1l33.8 19.5-26 7c-8.3 2.2-13.2 10.7-11 19l4 14.9c2.2 8.2 10.7 13.1 18.9 10.9l70.8-19 63.8 36.9-63.8 36.9-70.8-19c-8.2-2.2-16.7 2.7-18.9 10.9l-4 14.9c-2.2 8.2 2.7 16.7 10.9 18.9l26 7-33.8 19.6c-7.4 4.3-9.9 13.7-5.7 21.1l15.5 26.8c4.3 7.4 13.7 9.9 21.1 5.7l33.8-19.5-7 26c-2.2 8.2 2.7 16.7 10.9 18.9l14.9 4c8.2 2.2 16.7-2.7 18.9-10.9l19-70.8 62.8-36.2v77.5l-53.7 53.7c-6.3 6.2-6.3 16.4 0 22.6l11.3 11.3c6.2 6.2 16.4 6.2 22.6 0l19.7-19.7V496c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16v-40.4l19.7 19.7c6.2 6.2 16.4 6.2 22.6 0l11.3-11.3c6.2-6.2 6.2-16.4 0-22.6L256 387.7v-77.5l62.8 36.2 19 70.8c2.2 8.2 10.7 13.1 18.9 10.9l14.9-4c8.2-2.2 13.1-10.7 10.9-18.9l-7-26 33.8 19.5c7.4 4.3 16.8 1.7 21.1-5.7l15.5-26.8c4.3-7.3 1.8-16.8-5.6-21z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item2"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M480 128h-32V80c0-8.84-7.16-16-16-16h-96c-8.84 0-16 7.16-16 16v48H192V80c0-8.84-7.16-16-16-16H80c-8.84 0-16 7.16-16 16v48H32c-17.67 0-32 14.33-32 32v256c0 17.67 14.33 32 32 32h448c17.67 0 32-14.33 32-32V160c0-17.67-14.33-32-32-32zM192 264c0 4.42-3.58 8-8 8H72c-4.42 0-8-3.58-8-8v-16c0-4.42 3.58-8 8-8h112c4.42 0 8 3.58 8 8v16zm256 0c0 4.42-3.58 8-8 8h-40v40c0 4.42-3.58 8-8 8h-16c-4.42 0-8-3.58-8-8v-40h-40c-4.42 0-8-3.58-8-8v-16c0-4.42 3.58-8 8-8h40v-40c0-4.42 3.58-8 8-8h16c4.42 0 8 3.58 8 8v40h40c4.42 0 8 3.58 8 8v16z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item3"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M416 48v416c0 26.51-21.49 48-48 48H144c-26.51 0-48-21.49-48-48V48c0-26.51 21.49-48 48-48h224c26.51 0 48 21.49 48 48zm96 58v12a6 6 0 0 1-6 6h-18v6a6 6 0 0 1-6 6h-42V88h42a6 6 0 0 1 6 6v6h18a6 6 0 0 1 6 6zm0 96v12a6 6 0 0 1-6 6h-18v6a6 6 0 0 1-6 6h-42v-48h42a6 6 0 0 1 6 6v6h18a6 6 0 0 1 6 6zm0 96v12a6 6 0 0 1-6 6h-18v6a6 6 0 0 1-6 6h-42v-48h42a6 6 0 0 1 6 6v6h18a6 6 0 0 1 6 6zm0 96v12a6 6 0 0 1-6 6h-18v6a6 6 0 0 1-6 6h-42v-48h42a6 6 0 0 1 6 6v6h18a6 6 0 0 1 6 6zM30 376h42v48H30a6 6 0 0 1-6-6v-6H6a6 6 0 0 1-6-6v-12a6 6 0 0 1 6-6h18v-6a6 6 0 0 1 6-6zm0-96h42v48H30a6 6 0 0 1-6-6v-6H6a6 6 0 0 1-6-6v-12a6 6 0 0 1 6-6h18v-6a6 6 0 0 1 6-6zm0-96h42v48H30a6 6 0 0 1-6-6v-6H6a6 6 0 0 1-6-6v-12a6 6 0 0 1 6-6h18v-6a6 6 0 0 1 6-6zm0-96h42v48H30a6 6 0 0 1-6-6v-6H6a6 6 0 0 1-6-6v-12a6 6 0 0 1 6-6h18v-6a6 6 0 0 1 6-6z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item4"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 352 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M176 80c-52.94 0-96 43.06-96 96 0 8.84 7.16 16 16 16s16-7.16 16-16c0-35.3 28.72-64 64-64 8.84 0 16-7.16 16-16s-7.16-16-16-16zM96.06 459.17c0 3.15.93 6.22 2.68 8.84l24.51 36.84c2.97 4.46 7.97 7.14 13.32 7.14h78.85c5.36 0 10.36-2.68 13.32-7.14l24.51-36.84c1.74-2.62 2.67-5.7 2.68-8.84l.05-43.18H96.02l.04 43.18zM176 0C73.72 0 0 82.97 0 176c0 44.37 16.45 84.85 43.56 115.78 16.64 18.99 42.74 58.8 52.42 92.16v.06h48v-.12c-.01-4.77-.72-9.51-2.15-14.07-5.59-17.81-22.82-64.77-62.17-109.67-20.54-23.43-31.52-53.15-31.61-84.14-.2-73.64 59.67-128 127.95-128 70.58 0 128 57.42 128 128 0 30.97-11.24 60.85-31.65 84.14-39.11 44.61-56.42 91.47-62.1 109.46a47.507 47.507 0 0 0-2.22 14.3v.1h48v-.05c9.68-33.37 35.78-73.18 52.42-92.16C335.55 260.85 352 220.37 352 176 352 78.8 273.2 0 176 0z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item5"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M629.8 160.31L416 224l-50.49-25.24a64.07 64.07 0 0 0-28.62-6.76H280v-48h56c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16c0 8.84 7.16 16 16 16h56v48h-56L37.72 166.86a31.9 31.9 0 0 0-5.79-.53C14.67 166.33 0 180.36 0 198.34v94.95c0 15.46 11.06 28.72 26.28 31.48L96 337.46V384c0 17.67 14.33 32 32 32h274.63c8.55 0 16.75-3.42 22.76-9.51l212.26-214.75c1.5-1.5 2.34-3.54 2.34-5.66V168c.01-5.31-5.08-9.15-10.19-7.69zM96 288.67l-48-8.73v-62.43l48 8.73v62.43zm453.33 84.66c0 23.56 19.1 42.67 42.67 42.67s42.67-19.1 42.67-42.67S592 288 592 288s-42.67 61.77-42.67 85.33z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item6"),
      icon: (
        <svg
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M11 15h2v2h-2v-2m0-8h2v6h-2V7m1-4a9 9 0 0 0-9 9a9 9 0 0 0 9 9a9 9 0 0 0 9-9a9 9 0 0 0-9-9m0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7s7 3.14 7 7s-3.14 7-7 7m8.5 1.5c2.16-2.19 3.5-5.19 3.5-8.5c0-3.31-1.34-6.31-3.5-8.5l-1.08 1.08C21.32 6.5 22.5 9.11 22.5 12c0 2.9-1.18 5.5-3.08 7.42l1.08 1.08M4.58 19.42C2.68 17.5 1.5 14.9 1.5 12c0-2.89 1.18-5.5 3.08-7.42L3.5 3.5C1.34 5.69 0 8.69 0 12c0 3.31 1.34 6.31 3.5 8.5l1.08-1.08Z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item7"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M143.25 220.81l-12.42 46.37c-3.01 11.25-3.63 22.89-2.41 34.39l-35.2 28.98c-6.57 5.41-16.31-.43-14.62-8.77l15.44-76.68c1.06-5.26-2.66-10.28-8-10.79l-77.86-7.55c-8.47-.82-11.23-11.83-4.14-16.54l65.15-43.3c4.46-2.97 5.38-9.15 1.98-13.29L21.46 93.22c-5.41-6.57.43-16.3 8.78-14.62l76.68 15.44c5.26 1.06 10.28-2.66 10.8-8l7.55-77.86c.82-8.48 11.83-11.23 16.55-4.14l43.3 65.14c2.97 4.46 9.15 5.38 13.29 1.98l60.4-49.71c6.57-5.41 16.3.43 14.62 8.77L262.1 86.38c-2.71 3.05-5.43 6.09-7.91 9.4l-32.15 42.97-10.71 14.32c-32.73 8.76-59.18 34.53-68.08 67.74zm494.57 132.51l-12.42 46.36c-3.13 11.68-9.38 21.61-17.55 29.36a66.876 66.876 0 0 1-8.76 7l-13.99 52.23c-1.14 4.27-3.1 8.1-5.65 11.38-7.67 9.84-20.74 14.68-33.54 11.25L515 502.62c-17.07-4.57-27.2-22.12-22.63-39.19l8.28-30.91-247.28-66.26-8.28 30.91c-4.57 17.07-22.12 27.2-39.19 22.63l-30.91-8.28c-12.8-3.43-21.7-14.16-23.42-26.51-.57-4.12-.35-8.42.79-12.68l13.99-52.23a66.62 66.62 0 0 1-4.09-10.45c-3.2-10.79-3.65-22.52-.52-34.2l12.42-46.37c5.31-19.8 19.36-34.83 36.89-42.21a64.336 64.336 0 0 1 18.49-4.72l18.13-24.23 32.15-42.97c3.45-4.61 7.19-8.9 11.2-12.84 8-7.89 17.03-14.44 26.74-19.51 4.86-2.54 9.89-4.71 15.05-6.49 10.33-3.58 21.19-5.63 32.24-6.04 11.05-.41 22.31.82 33.43 3.8l122.68 32.87c11.12 2.98 21.48 7.54 30.85 13.43a111.11 111.11 0 0 1 34.69 34.5c8.82 13.88 14.64 29.84 16.68 46.99l6.36 53.29 3.59 30.05a64.49 64.49 0 0 1 22.74 29.93c4.39 11.88 5.29 25.19 1.75 38.39zM255.58 234.34c-18.55-4.97-34.21 4.04-39.17 22.53-4.96 18.49 4.11 34.12 22.65 39.09 18.55 4.97 45.54 15.51 50.49-2.98 4.96-18.49-15.43-53.67-33.97-58.64zm290.61 28.17l-6.36-53.29c-.58-4.87-1.89-9.53-3.82-13.86-5.8-12.99-17.2-23.01-31.42-26.82l-122.68-32.87a48.008 48.008 0 0 0-50.86 17.61l-32.15 42.97 172 46.08 75.29 20.18zm18.49 54.65c-18.55-4.97-53.8 15.31-58.75 33.79-4.95 18.49 23.69 22.86 42.24 27.83 18.55 4.97 34.21-4.04 39.17-22.53 4.95-18.48-4.11-34.12-22.66-39.09z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item8"),
      icon: (
        <svg
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M15.742 2.03a1 1 0 0 1 .248.098c1.447.38 2.613 1.57 3.42 3.022C20.412 6.954 21 9.377 21 12c0 2.622-.588 5.046-1.59 6.85c-.807 1.451-1.973 2.641-3.42 3.022a1.002 1.002 0 0 1-.248.098c-3.668.917-5.837.646-7.48.04l-.344-.136a10.802 10.802 0 0 1-.33-.143c-1.397-.633-2.538-1.974-3.322-3.638C3.473 16.41 3 14.309 3 12s.473-4.41 1.266-6.093C5.05 4.243 6.19 2.902 7.587 2.27c.108-.049.218-.097.33-.143l.345-.135c1.643-.607 3.812-.878 7.48.039Zm-7.33 2.06c-.816.371-1.675 1.263-2.337 2.67C5.42 8.148 5 9.955 5 12c0 2.045.42 3.852 1.075 5.24c.662 1.407 1.52 2.299 2.338 2.67c.81.367 1.822.702 3.436.65a7.848 7.848 0 0 1-1.259-1.71C9.588 17.046 9 14.621 9 12c0-2.623.588-5.046 1.59-6.85a7.849 7.849 0 0 1 1.26-1.71c-1.615-.052-2.627.283-3.437.65ZM15 4c-.853 0-1.835.634-2.661 2.122C11.53 7.576 11 9.652 11 12c0 2.348.53 4.424 1.339 5.878C13.165 19.366 14.147 20 15 20s1.835-.634 2.661-2.122C18.47 16.424 19 14.348 19 12c0-2.348-.53-4.424-1.339-5.878C16.835 4.634 15.853 4 15 4Zm0 4c.997 0 1.63.782 1.955 1.431c.355.71.545 1.619.545 2.569s-.19 1.86-.545 2.569c-.324.649-.958 1.43-1.955 1.43c-.997 0-1.63-.781-1.955-1.43c-.355-.71-.545-1.62-.545-2.57c0-.95.19-1.859.545-2.568C13.37 8.782 14.003 8 15 8Zm0 2.06c-.043.05-.1.133-.166.266c-.189.377-.334.967-.334 1.674s.145 1.297.334 1.674c.066.133.123.216.166.266c.043-.05.1-.133.166-.266c.189-.377.334-.967.334-1.674s-.145-1.297-.334-1.674A1.329 1.329 0 0 0 15 10.06Z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item9"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M487.976 0H24.028C2.71 0-8.047 25.866 7.058 40.971L192 225.941V432c0 7.831 3.821 15.17 10.237 19.662l80 55.98C298.02 518.69 320 507.493 320 487.98V225.941l184.947-184.97C520.021 25.896 509.338 0 487.976 0z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item10"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 256 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M192 384c0 35.346-28.654 64-64 64s-64-28.654-64-64c0-23.685 12.876-44.349 32-55.417V224c0-17.673 14.327-32 32-32s32 14.327 32 32v104.583c19.124 11.068 32 31.732 32 55.417zm32-84.653c19.912 22.563 32 52.194 32 84.653 0 70.696-57.303 128-128 128-.299 0-.609-.001-.909-.003C56.789 511.509-.357 453.636.002 383.333.166 351.135 12.225 321.755 32 299.347V96c0-53.019 42.981-96 96-96s96 42.981 96 96v203.347zM208 384c0-34.339-19.37-52.19-32-66.502V96c0-26.467-21.533-48-48-48S80 69.533 80 96v221.498c-12.732 14.428-31.825 32.1-31.999 66.08-.224 43.876 35.563 80.116 79.423 80.42L128 464c44.112 0 80-35.888 80-80z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item11"),
      icon: (
        <svg
          viewBox="0 0 26 26"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M13 0c-.7 0-1.206.294-1.406.594c-.1.1-.181.306-.281.406H10c-1.1 0-2 .9-2 2H6C4.3 3 3 4.3 3 6v17c0 1.7 1.3 3 3 3h14c1.7 0 3-1.3 3-3V6c0-1.7-1.3-3-3-3h-2c0-1.1-.9-2-2-2h-1.313c-.1-.1-.18-.306-.28-.406C14.206.294 13.7 0 13 0zm-3 3h6v2h-6V3zM6 6h2.313c.3.6.987 1 1.687 1h6c.7 0 1.387-.4 1.688-1H20v17H6V6zm10.563 4.688c-.188 0-.37.068-.47.218l-4.405 4.688L10 14c-.3-.3-.8-.3-1 0l-.688.688c-.3.3-.3.8 0 1l2.782 2.624c.4.4 1.006.275 1.406-.125l5.406-5.78c.2-.2.207-.607-.093-.907l-.72-.594a.747.747 0 0 0-.53-.219z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item12"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 384 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M97.333 506.966c-129.874-129.874-129.681-340.252 0-469.933 5.698-5.698 14.527-6.632 21.263-2.422l64.817 40.513a17.187 17.187 0 0 1 6.849 20.958l-32.408 81.021a17.188 17.188 0 0 1-17.669 10.719l-55.81-5.58c-21.051 58.261-20.612 122.471 0 179.515l55.811-5.581a17.188 17.188 0 0 1 17.669 10.719l32.408 81.022a17.188 17.188 0 0 1-6.849 20.958l-64.817 40.513a17.19 17.19 0 0 1-21.264-2.422zM247.126 95.473c11.832 20.047 11.832 45.008 0 65.055-3.95 6.693-13.108 7.959-18.718 2.581l-5.975-5.726c-3.911-3.748-4.793-9.622-2.261-14.41a32.063 32.063 0 0 0 0-29.945c-2.533-4.788-1.65-10.662 2.261-14.41l5.975-5.726c5.61-5.378 14.768-4.112 18.718 2.581zm91.787-91.187c60.14 71.604 60.092 175.882 0 247.428-4.474 5.327-12.53 5.746-17.552.933l-5.798-5.557c-4.56-4.371-4.977-11.529-.93-16.379 49.687-59.538 49.646-145.933 0-205.422-4.047-4.85-3.631-12.008.93-16.379l5.798-5.557c5.022-4.813 13.078-4.394 17.552.933zm-45.972 44.941c36.05 46.322 36.108 111.149 0 157.546-4.39 5.641-12.697 6.251-17.856 1.304l-5.818-5.579c-4.4-4.219-4.998-11.095-1.285-15.931 26.536-34.564 26.534-82.572 0-117.134-3.713-4.836-3.115-11.711 1.285-15.931l5.818-5.579c5.159-4.947 13.466-4.337 17.856 1.304z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item13"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 576 512"
          xmlns="http://www.w3.org/2000/svg"
          fill="bg-gray-900"
        >
          <path d="M336 448H16c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h320c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zm208-320V80c0-8.84-7.16-16-16-16s-16 7.16-16 16v48h-32V80c0-8.84-7.16-16-16-16s-16 7.16-16 16v48h-16c-8.84 0-16 7.16-16 16v32c0 35.76 23.62 65.69 56 75.93v118.49c0 13.95-9.5 26.92-23.26 29.19C431.22 402.5 416 388.99 416 372v-28c0-48.6-39.4-88-88-88h-8V64c0-35.35-28.65-64-64-64H96C60.65 0 32 28.65 32 64v352h288V304h8c22.09 0 40 17.91 40 40v24.61c0 39.67 28.92 75.16 68.41 79.01C481.71 452.05 520 416.41 520 372V251.93c32.38-10.24 56-40.17 56-75.93v-32c0-8.84-7.16-16-16-16h-16zm-283.91 47.76l-93.7 139c-2.2 3.33-6.21 5.24-10.39 5.24-7.67 0-13.47-6.28-11.67-12.92L167.35 224H108c-7.25 0-12.85-5.59-11.89-11.89l16-107C112.9 99.9 117.98 96 124 96h68c7.88 0 13.62 6.54 11.6 13.21L192 160h57.7c9.24 0 15.01 8.78 10.39 15.76z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item14"),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="bg-gray-900"
        >
          <path d="M10 1.8c-.2 0-.4.08-.55.23C7.06 4.39 4 8 4 11a6 6 0 1 0 12 0c0-3-3.06-6.61-5.45-8.97A.78.78 0 0 0 10 1.8Z" />
        </svg>
      ),
    },
    {
      name: t("services.zeroStress.serviceList.item15"),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="512"
          height="512"
          viewBox="0 0 384 480"
          fill="bg-gray-900"
        >
          <path d="M298.5 91Q285 91 276 81.5T267 59q0-10 8-24.5T291 11l8-10q32 36 32 58q0 13-9.5 22.5t-23 9.5zM192 91q-13 0-22.5-9.5T160 59q0-10 8-24.5T184 11l8-10q32 36 32 58q0 13-9.5 22.5T192 91zM85.5 91q-13.5 0-23-9.5T53 59q0-10 8-24.5T77 11l8-10q32 36 32 58q0 13-9 22.5T85.5 91zM340 155l44 128v170q0 9-6.5 15.5T363 475h-22q-8 0-14.5-6.5T320 453v-21H64v21q0 9-6.5 15.5T43 475H21q-8 0-14.5-6.5T0 453V283l44-128q8-22 31-22h234q23 0 31 22zM74.5 368q13.5 0 23-9.5T107 336t-9.5-22.5t-23-9.5t-22.5 9.5t-9 22.5t9 22.5t22.5 9.5zm235 0q13.5 0 22.5-9.5t9-22.5t-9-22.5t-22.5-9.5t-23 9.5T277 336t9.5 22.5t23 9.5zM43 261h298l-32-96H75z" />
        </svg>
      ),
    },
  ];

  const whyChooseUs = [
    {
      title: t("services.whyChoose.item1.title"),
      description: t("services.whyChoose.item1.description"),
    },
    {
      title: t("services.whyChoose.item2.title"),
      description: t("services.whyChoose.item2.description"),
    },
    {
      title: t("services.whyChoose.item3.title"),
      description: t("services.whyChoose.item3.description"),
    },
    {
      title: t("services.whyChoose.item4.title"),
      description: t("services.whyChoose.item4.description"),
    },
    {
      title: t("services.whyChoose.item5.title"),
      description: t("services.whyChoose.item5.description"),
    },
  ];

  // const faqs = [
  //   {
  //     question: "How much does mobile car service in Sharjah cost?",
  //     answer:
  //       "Our prices depend on the service package and car type, but we keep costs transparent and competitive. You'll know the full price before we begin.",
  //   },
  //   {
  //     question: "What is included in the minor car service package UAE?",
  //     answer:
  //       "The minor car service package usually covers oil change, filter replacement, brake check, and fluid top-ups—everything needed to keep your car running smoothly.",
  //   },
  //   {
  //     question:
  //       "How quickly can you reach my location for doorstep car service UAE?",
  //     answer:
  //       "We aim to reach most locations in Sharjah the same day or at your chosen time slot for maximum convenience.",
  //   },
  //   {
  //     question:
  //       "Do you provide car servicing at home Sharjah for all car brands?",
  //     answer:
  //       "Yes, we service all major car brands, from daily-use vehicles to luxury models.",
  //   },
  //   {
  //     question: "Is mobile car service as reliable as workshop service?",
  //     answer:
  //       "Absolutely. Our certified technicians use professional tools and genuine parts, giving you the same reliability you'd expect at a trusted workshop—right at your doorstep.",
  //   },
  // ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Left Section - Text Content */}
            <div className="order-2 lg:order-1">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
                {t("services.hero.title")}{" "}
                <span className="text-green-600">
                  {t("services.hero.titleHighlight")}
                </span>{" "}
                {t("services.hero.titleEnd")}
              </h1>
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                {t("services.hero.description")}
              </p>

              {/* Features List */}
              <ul className="space-y-2 mb-4 sm:mb-5">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 me-2 sm:me-3 mt-0.5 sm:mt-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                        viewBox="0 0 475 475"
                      >
                        <title>check-svg</title>
                        <path
                          className="fill-current"
                          d="M396.3 257.1q-1.7-0.9-3.4-0.9-3.8 0-6.6 2.9l-18.3 18.3q-2.6 2.5-2.6 6.2v72.6q0.1 18.8-13.4 32.2-13.4 13.4-32.2 13.4h-237.6q-18.8 0-32.2-13.4-13.5-13.4-13.5-32.2v-237.6q0-18.8 13.5-32.2 13.4-13.5 32.2-13.5h237.6q6.3 0 12.8 1.8 1.7 0.5 2.6 0.5 3.7 0 6.5-2.8l14-14q3.5-3.4 2.6-8.3-0.9-4.6-5.1-6.6-15.4-7.1-33.4-7.1h-237.6q-33.9 0-58.1 24.1-24.1 24.2-24.1 58.1v237.6q0 33.9 24.1 58.1 24.2 24.1 58.1 24.1h237.6q33.9 0 58.1-24.1 24.1-24.2 24.1-58.1v-90.8q0-6-5.7-8.3z"
                        />
                        <path
                          className="fill-current text-green-600"
                          d="M467.9 93.2l-31.4-31.4q-6.8-6.8-16.2-6.8-9.5 0-16.3 6.8l-184.7 184.7-75.1-75.1q-6.9-6.8-16.3-6.8-9.4 0-16.3 6.8l-31.4 31.4q-6.8 6.9-6.8 16.3 0 9.4 6.8 16.3l122.8 122.8q6.8 6.8 16.3 6.8 9.4 0 16.2-6.8l232.4-232.4q6.9-6.9 6.9-16.3 0-9.4-6.9-16.3z"
                        />
                      </svg>
                    </span>
                    <span className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              {/* <div className="mb-3 sm:mb-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 bg-green-600 text-white text-sm sm:text-base md:text-lg font-semibold rounded-lg hover:bg-green-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <span className="uppercase tracking-wide">
                    Book Our Service Now
                  </span>
                </Link>
              </div> */}

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center mb-3 sm:mb-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-4 sm:px-5 md:px-6 py-3 sm:py-4 bg-gray-900 text-white text-xs sm:text-sm md:text-base font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 me-2 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="uppercase tracking-wide text-center">
                    {t("services.hero.cta")}
                  </span>
                </Link>
              </div>

              <p className="text-sm sm:text-base text-gray-700">
                {t("services.hero.phone")}{" "}
                <strong dir="ltr">{t("common.phone")}</strong>
              </p>
            </div>

            {/* Right Section - Image */}
            <div className="order-1 lg:order-2">
              <figure className="relative w-full">
                <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] xl:min-h-[450px] rounded-lg overflow-hidden">
                  <img
                    // src="/aman.webp"
                    src="/image4.jpeg"
                    alt={t("services.hero.altImage")}
                    className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] max-h-[450px] object-cover rounded-lg"
                    loading="lazy"
                  />
                </div>
                <figcaption className="text-center mt-2 sm:mt-3 text-sm sm:text-base md:text-lg text-gray-600 font-semibold">
                  {t("services.hero.caption")}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Mobile Car Service Section */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
              {t("services.professionalService.title")}{" "}
              <span className="text-green-600">
                {t("services.professionalService.titleHighlight")}
              </span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
              {t("services.professionalService.at")}{" "}
              <strong>{t("services.professionalService.amanalnukhba")}</strong>{" "}
              {t("services.professionalService.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Why Customers Love Our Doorstep Mobile Car Service */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("services.whyCustomersLove.title")}{" "}
              <span className="text-green-600">
                {t("services.whyCustomersLove.titleHighlight")}
              </span>{" "}
              {t("services.whyCustomersLove.titleEnd")}
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-600">
              {t("services.whyCustomersLove.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {serviceCards.map((card, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 sm:mb-6 flex items-center justify-center mx-auto">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 text-center">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-center">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comprehensive Home Car Service in Sharjah */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                {t("services.comprehensiveService.title")}{" "}
                <span className="text-green-600">
                  {t("services.comprehensiveService.titleHighlight")}
                </span>{" "}
                {t("services.comprehensiveService.titleEnd")}
              </h1>
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed mb-6 sm:mb-8">
                {t("services.professionalService.at")}{" "}
                <strong>
                  {t("services.professionalService.amanalnukhba")}
                </strong>
                , {t("services.comprehensiveService.description")},{" "}
                {t("services.comprehensiveService.with")}{" "}
                <strong>
                  {t("services.professionalService.amanalnukhba")}
                </strong>{" "}
                {t("services.comprehensiveService.description2")}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gray-900 text-white text-sm sm:text-base md:text-lg font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span className="uppercase tracking-wide">
                  {t("services.comprehensiveService.cta")}
                </span>
              </Link>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                <img
                  // src="/portrait.webp"
                  src="/image6.jpeg"
                  alt="Mobile Car Service"
                  className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] max-h-[500px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Minor Mobile Car Service Packages in UAE */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("services.minorPackages.title")}{" "}
              <span className="text-green-600">
                {t("services.minorPackages.titleHighlight")}
              </span>{" "}
              {t("services.minorPackages.titleEnd")}
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-600">
              {t("services.minorPackages.subtitle")}{" "}
              {t("services.professionalService.at")}{" "}
              <strong>{t("services.professionalService.amanalnukhba")}</strong>,{" "}
              {t("services.minorPackages.subtitle2")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {servicePackages.map((pkg, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 sm:mb-6 flex items-center justify-center mx-auto">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 text-center">
                  {pkg.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-center">
                  {pkg.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Vehicle Inspection Services */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("services.technicalInspection.title")}{" "}
              <span className="text-green-600">
                {t("services.technicalInspection.titleHighlight")}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Full Inspection (200 Points) */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    {t("services.technicalInspection.service1.title")}
                  </span>
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("services.technicalInspection.service1.description")}
                </p>
              </div>
            </div>

            {/* Body & Chassis Inspection */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    {t("services.technicalInspection.service2.title")}
                  </span>
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("services.technicalInspection.service2.description")}
                </p>
              </div>
            </div>

            {/* Engine Inspection */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    {t("services.technicalInspection.service3.title")}
                  </span>
                </h3>
                <ul className="text-sm sm:text-base text-gray-700 leading-relaxed space-y-2 mt-2">
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service3.items.item1")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service3.items.item2")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service3.items.item3")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service3.items.item4")}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Gearbox Inspection */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    {t("services.technicalInspection.service4.title")}
                  </span>
                </h3>
                <ul className="text-sm sm:text-base text-gray-700 leading-relaxed space-y-2 mt-2">
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service4.items.item1")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service4.items.item2")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service4.items.item3")}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Computer Diagnostic */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    {t("services.technicalInspection.service5.title")}
                  </span>
                </h3>
                <ul className="text-sm sm:text-base text-gray-700 leading-relaxed space-y-2 mt-2">
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service5.items.item1")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service5.items.item2")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service5.items.item3")}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Electrical & Electronic Systems Inspection */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    {t("services.technicalInspection.service6.title")}
                  </span>
                </h3>
                <ul className="text-sm sm:text-base text-gray-700 leading-relaxed space-y-2 mt-2">
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service6.items.item1")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service6.items.item2")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service6.items.item3")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service6.items.item4")}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Suspension System Inspection */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    {t("services.technicalInspection.service7.title")}
                  </span>
                </h3>
                <ul className="text-sm sm:text-base text-gray-700 leading-relaxed space-y-2 mt-2">
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service7.items.item1")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service7.items.item2")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service7.items.item3")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service7.items.item4")}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="me-2 text-green-600">•</span>
                    <span>
                      {t("services.technicalInspection.service7.items.item5")}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pre-Travel Inspection */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 md:col-span-2 lg:col-span-1">
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    {t("services.technicalInspection.service8.title")}
                  </span>
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t("services.technicalInspection.service8.description")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Aman Vehicle Inspection Packages */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("services.inspectionPackages.title")}{" "}
              <span className="text-green-600">
                {t("services.inspectionPackages.titleHighlight")}
              </span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed mx-auto">
              {t("services.inspectionPackages.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Basic Inspection */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border-2 border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 flex flex-col">
              <div className="mb-6">
                <div className="flex mb-4">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                    {t("services.inspectionPackages.basic.title")}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 italic mb-4">
                  {t("services.inspectionPackages.basic.bestFor")}
                </p>
              </div>

              <div className="flex-1">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                  {t("services.inspectionPackages.basic.includes")}
                </h4>
                <ul className="space-y-2 mb-6">
                  {[
                    t("services.inspectionPackages.basic.includesList.item1"),
                    t("services.inspectionPackages.basic.includesList.item2"),
                    t("services.inspectionPackages.basic.includesList.item3"),
                    t("services.inspectionPackages.basic.includesList.item4"),
                    t("services.inspectionPackages.basic.includesList.item5"),
                    t("services.inspectionPackages.basic.includesList.item6"),
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="me-2 text-green-600 flex-shrink-0 mt-1">
                        •
                      </span>
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                  {t("services.inspectionPackages.basic.deliverables")}
                </h4>
                <ul className="space-y-2">
                  {[
                    t(
                      "services.inspectionPackages.basic.deliverablesList.item1"
                    ),
                    t(
                      "services.inspectionPackages.basic.deliverablesList.item2"
                    ),
                    t(
                      "services.inspectionPackages.basic.deliverablesList.item3"
                    ),
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="me-2 text-green-600 flex-shrink-0 mt-1">
                        ✔
                      </span>
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Advanced Inspection */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border-2 border-green-300 shadow-lg hover:shadow-xl hover:border-green-400 transition-all duration-300 flex flex-col transform hover:-translate-y-1">
              <div className="mb-6">
                <div className="flex mb-4">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                    {t("services.inspectionPackages.advanced.title")}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 italic mb-4">
                  {t("services.inspectionPackages.advanced.bestFor")}
                </p>
              </div>

              <div className="flex-1">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                  {t("services.inspectionPackages.advanced.includes")}
                </h4>
                <ul className="space-y-2 mb-6">
                  {[
                    t(
                      "services.inspectionPackages.advanced.includesList.item1"
                    ),
                    t(
                      "services.inspectionPackages.advanced.includesList.item2"
                    ),
                    t(
                      "services.inspectionPackages.advanced.includesList.item3"
                    ),
                    t(
                      "services.inspectionPackages.advanced.includesList.item4"
                    ),
                    t(
                      "services.inspectionPackages.advanced.includesList.item5"
                    ),
                    t(
                      "services.inspectionPackages.advanced.includesList.item6"
                    ),
                    t(
                      "services.inspectionPackages.advanced.includesList.item7"
                    ),
                    t(
                      "services.inspectionPackages.advanced.includesList.item8"
                    ),
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="me-2 text-green-600 flex-shrink-0 mt-1">
                        •
                      </span>
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                  {t("services.inspectionPackages.advanced.deliverables")}
                </h4>
                <ul className="space-y-2">
                  {[
                    t(
                      "services.inspectionPackages.advanced.deliverablesList.item1"
                    ),
                    t(
                      "services.inspectionPackages.advanced.deliverablesList.item2"
                    ),
                    t(
                      "services.inspectionPackages.advanced.deliverablesList.item3"
                    ),
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="me-2 text-green-600 flex-shrink-0 mt-1">
                        ✔
                      </span>
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Platinum Inspection */}
            <div className="bg-gradient-to-br from-green-50 to-white p-6 sm:p-8 rounded-xl border-2 border-green-500 shadow-xl hover:shadow-2xl hover:border-green-600 transition-all duration-300 flex flex-col transform hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-green-600 text-white px-4 py-1 text-xs sm:text-sm font-bold rounded-bl-lg">
                {t("services.inspectionPackages.platinum.badge")}
              </div>
              <div className="mb-6 mt-4">
                <div className="flex mb-4">
                  <span className="me-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2L6 12L12 22L18 12L12 2Z" />
                    </svg>
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                    {t("services.inspectionPackages.platinum.title")}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 italic mb-4">
                  {t("services.inspectionPackages.platinum.bestFor")}
                </p>
              </div>

              <div className="flex-1">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                  {t("services.inspectionPackages.platinum.includes")}
                </h4>
                <ul className="space-y-2 mb-6">
                  {[
                    t(
                      "services.inspectionPackages.platinum.includesList.item1"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item2"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item3"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item4"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item5"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item6"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item7"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item8"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item9"
                    ),
                    t(
                      "services.inspectionPackages.platinum.includesList.item10"
                    ),
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="me-2 text-green-600 flex-shrink-0 mt-1">
                        •
                      </span>
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                  {t("services.inspectionPackages.platinum.deliverables")}
                </h4>
                <ul className="space-y-2">
                  {[
                    t(
                      "services.inspectionPackages.platinum.deliverablesList.item1"
                    ),
                    t(
                      "services.inspectionPackages.platinum.deliverablesList.item2"
                    ),
                    t(
                      "services.inspectionPackages.platinum.deliverablesList.item3"
                    ),
                    t(
                      "services.inspectionPackages.platinum.deliverablesList.item4"
                    ),
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="me-2 text-green-600 flex-shrink-0 mt-1">
                        ✔
                      </span>
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas Mobile Car Service Coverage */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              {t("services.serviceAreas.title")}{" "}
              <span className="text-green-600">
                {t("services.serviceAreas.titleHighlight")}
              </span>{" "}
              {t("services.serviceAreas.titleEnd")}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Left Section - Text */}
            <div className="order-2 lg:order-1 flex flex-col justify-between">
              <div>
                <p className="text-[12px] sm:text-sm md:text-base text-gray-700 mb-6 sm:mb-8 leading-relaxed">
                  <strong>
                    {t("services.professionalService.amanalnukhba")}
                  </strong>{" "}
                  {t("services.serviceAreas.description")}
                </p>

                {/* <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {serviceAreas.map((area, index) => (
                    <li key={index} className="flex items-start">
                      <span className="flex-shrink-0 me-2 sm:me-3 mt-0.5 sm:mt-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                          viewBox="0 0 475 475"
                        >
                          <title>check-svg</title>
                          <path
                            className="fill-current"
                            d="M396.3 257.1q-1.7-0.9-3.4-0.9-3.8 0-6.6 2.9l-18.3 18.3q-2.6 2.5-2.6 6.2v72.6q0.1 18.8-13.4 32.2-13.4 13.4-32.2 13.4h-237.6q-18.8 0-32.2-13.4-13.5-13.4-13.5-32.2v-237.6q0-18.8 13.5-32.2 13.4-13.5 32.2-13.5h237.6q6.3 0 12.8 1.8 1.7 0.5 2.6 0.5 3.7 0 6.5-2.8l14-14q3.5-3.4 2.6-8.3-0.9-4.6-5.1-6.6-15.4-7.1-33.4-7.1h-237.6q-33.9 0-58.1 24.1-24.1 24.2-24.1 58.1v237.6q0 33.9 24.1 58.1 24.2 24.1 58.1 24.1h237.6q33.9 0 58.1-24.1 24.1-24.2 24.1-58.1v-90.8q0-6-5.7-8.3z"
                          />
                          <path
                            className="fill-current text-green-600"
                            d="M467.9 93.2l-31.4-31.4q-6.8-6.8-16.2-6.8-9.5 0-16.3 6.8l-184.7 184.7-75.1-75.1q-6.9-6.8-16.3-6.8-9.4 0-16.3 6.8l-31.4 31.4q-6.8 6.9-6.8 16.3 0 9.4 6.8 16.3l122.8 122.8q6.8 6.8 16.3 6.8 9.4 0 16.2-6.8l232.4-232.4q6.9-6.9 6.9-16.3 0-9.4-6.9-16.3z"
                          />
                        </svg>
                      </span>
                      <span className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                        {area}
                      </span>
                    </li>
                  ))}
                </ul> */}

                <p className="text-sm sm:text-base text-gray-700 mb-6 sm:mb-8">
                  {t("services.serviceAreas.conclusion")}
                </p>
              </div>

              <div>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-4 sm:px-5 md:px-6 py-3 sm:py-4 bg-gray-900 text-white text-xs sm:text-sm md:text-base font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 me-2 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="uppercase tracking-wide text-center">
                    {t("services.serviceAreas.cta")}
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Section - Image */}
            <div className="order-1 lg:order-2">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                <img
                  // src="/new-car.webp"
                  src="/image8.jpeg"
                  alt="Mobile Car Service"
                  className="w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] max-h-[450px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Our Home Car Service in Sharjah Process Works */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("services.howItWorks.title")}
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700">
              {t("services.howItWorks.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mb-4 sm:mb-6 flex items-center justify-center mx-auto">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 text-center">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-center">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Tips & Car Care Resources */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                {t("services.expertTips.title")}{" "}
                <span className="text-green-600">
                  {t("services.expertTips.titleHighlight")}
                </span>{" "}
                {t("services.expertTips.titleEnd")}
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                {t("services.professionalService.at")}{" "}
                <strong>
                  {t("services.professionalService.amanalnukhba")}
                </strong>
                , {t("services.expertTips.description")}
              </p>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                <img
                  // src="/showing-customer-problem.webp"
                  src="/image5.jpeg"
                  alt={t("services.expertTips.altImage")}
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Zero-Stress Services at Doorstep */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("services.zeroStress.title")}{" "}
              <span className="text-green-600">
                {t("services.zeroStress.titleHighlight")}
              </span>{" "}
              {t("services.zeroStress.titleEnd")}
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-600">
              {t("services.zeroStress.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {serviceList.map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <span className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0 flex items-center justify-center">
                  {service.icon}
                </span>
                <span className="text-xs sm:text-sm md:text-base text-gray-700 leading-tight">
                  {service.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Doorstep Car Servicing in UAE */}
      <section className="bg-white py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("services.whyChoose.title")}{" "}
              <span className="text-green-600">
                {t("services.whyChoose.titleHighlight")}
              </span>
            </h2>
            <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed mb-12">
              <Link to="/contact" className="font-semibold hover:underline">
                {t("services.professionalService.amanalnukhba")}
              </Link>{" "}
              {t("services.whyChoose.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden">
                <img
                  // src="/Check-Your-Vehicle.webp"
                  src="/image1.jpeg"
                  alt={t("services.whyChoose.altImage")}
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Text Content */}
            <div className="order-1 lg:order-2">
              <ul className="space-y-2 sm:space-y-3 mb-5 sm:mb-6">
                {whyChooseUs.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 me-2 sm:me-3 mt-0.5 sm:mt-1">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 512 512"
                      >
                        <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
                      </svg>
                    </span>
                    <div>
                      <span className="text-sm sm:text-base md:text-lg font-semibold text-gray-900">
                        {item.title}
                      </span>
                      <span className="text-sm sm:text-base md:text-lg text-gray-700">
                        {" "}
                        – {item.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="text-[12px] sm:text-sm md:text-base text-gray-700 leading-relaxed">
                {t("services.whyChoose.conclusion")}{" "}
                <strong>
                  {t("services.professionalService.amanalnukhba")}
                </strong>
                , {t("services.whyChoose.conclusion2")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Book Your Mobile Car Service Now & Pay Later */}
      <section className="bg-gray-50 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container 2xl:max-w-7xl xl:max-w-6xl lg:max-w-5xl md:max-w-4xl sm:max-w-2xl max-w-[90%] mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {t("services.bookNow.title")}{" "}
              {/* <span className="text-green-600">
                {t("services.bookNow.titleHighlight")}
              </span> */}
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8 font-semibold">
              {t("services.bookNow.subtitle")}
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed mx-auto">
              {t("services.bookNow.description")}{" "}
              {t("services.comprehensiveService.with")}{" "}
              <strong>{t("services.professionalService.amanalnukhba")}</strong>,{" "}
              {t("services.bookNow.description2")}{" "}
              <strong>{t("services.professionalService.amanalnukhba")}</strong>{" "}
              {t("services.bookNow.description3")}
            </p>

            {/* Pricing */}
            <div className="mb-6 sm:mb-8">
              <p className="text-sm sm:text-base text-gray-600 mb-2">
                {t("services.bookNow.startsFrom")}
              </p>
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-lg sm:text-xl text-gray-500 line-through">
                  500 {t("common.aed")}
                </span>
                <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-green-600">
                  350
                </span>
                <span className="text-lg sm:text-xl text-gray-900">{t("common.aed")}</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600">
                {t("services.bookNow.perMonth")}
              </p>
            </div>

            {/* Countdown Timer */}
            <CountdownTimer />

            {/* CTA Button */}
            <div className="mb-6 sm:mb-8">
              <a
                href="tel:+971555000315"
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-red-600 text-white text-sm sm:text-base md:text-lg font-semibold rounded-lg hover:bg-red-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span className="uppercase tracking-wide">
                  {t("services.bookNow.callUs")} <span dir="ltr">{t("common.phone2")}</span>
                </span>
              </a>
            </div>

            {/* Tabby Payment */}
            {/* <div className="flex justify-center items-center mb-6 sm:mb-8">
              <div className="flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
                <span className="bg-green-600 text-white font-bold p-2 sm:p-3 rounded-lg">
                  tabby
                </span>
                <span className="text-gray-700">
                  {t("services.bookNow.tabby")}{" "}
                  <span className="font-bold">
                    {t("services.bookNow.tabbyBold")}
                  </span>
                </span>
              </div>
            </div> */}
          </div>
        </div>
      </section>
    </div>
  );
};

// Countdown Timer Component
const CountdownTimer = () => {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 6,
    minutes: 59,
    seconds: 1,
  });

  useEffect(() => {
    const countDownDate = new Date().getTime() + 4 * 24 * 60 * 60 * 1000; // 4 days

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = countDownDate - now;

      if (distance < 0) {
        // Reset for another 4 days
        const newCountDownDate = new Date().getTime() + 4 * 24 * 60 * 60 * 1000;
        setTimeLeft({
          days: Math.floor((newCountDownDate - now) / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            ((newCountDownDate - now) % (1000 * 60 * 60 * 24)) /
              (1000 * 60 * 60)
          ),
          minutes: Math.floor(
            ((newCountDownDate - now) % (1000 * 60 * 60)) / (1000 * 60)
          ),
          seconds: Math.floor(((newCountDownDate - now) % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-6 sm:mb-8">
      <p className="text-sm sm:text-base font-semibold text-gray-900 mb-3 sm:mb-4">
        {t("services.bookNow.limitedOffer")}
      </p>
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <span className="bg-black text-white px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-bold">
          {timeLeft.days} {t("services.bookNow.days")}
        </span>
        <span className="bg-white text-black px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-bold border border-gray-300">
          {timeLeft.hours} {t("services.bookNow.hrs")}
        </span>
        <span className="bg-white text-black px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-bold border border-gray-300">
          {timeLeft.minutes} {t("services.bookNow.min")}
        </span>
        <span className="bg-white text-black px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-bold border border-gray-300">
          {timeLeft.seconds} {t("services.bookNow.sec")}
        </span>
      </div>
    </div>
  );
};

export default Services;
