import React from 'react';
import { MultiPageBrochureContent, ContentPage, ContactInfo, CoverPageContent, Theme, TableOfContentsItem, Section } from '../types';
import { IconPhone, IconEmail, IconWebsite, IconLocation } from './IconComponents';

const ImagePlaceholder: React.FC = () => (
    <div className="w-full h-full bg-gray-300 animate-pulse flex items-center justify-center">
        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
    </div>
);

const PageWrapper: React.FC<{children: React.ReactNode, style: React.CSSProperties, className?: string}> = ({ children, style, className = '' }) => (
    <div 
        className={`w-[840px] h-[1180px] font-sans shadow-2xl flex flex-col mb-8 overflow-hidden ${className}`} 
        style={{ ...style, fontFamily: 'Inter, sans-serif' }}
    >
        {children}
    </div>
);

const WaveImage: React.FC<{ image: string, wave: 'top' | 'bottom' | 'side' }> = ({ image, wave }) => {
    const clipPathId = `wave-clip-${wave}-${Math.random().toString(36).substring(7)}`;
    const paths = {
        top: "M0,0 H840 V880 C700,980 140,780 0,880 Z",
        bottom: "M0,300 C140,200 700,400 840,300 V1180 H0 Z",
        side: "M640,0 H840 V1180 H640 C790,980 790,200 640,0 Z",
    };
    
    return (
        <div className="absolute inset-0 bg-cover bg-center">
            <svg className="w-0 h-0 absolute">
                <defs>
                    <clipPath id={clipPathId} clipPathUnits="objectBoundingBox">
                       <path d="M0.762,0 H1 V1 H0.762 C0.94,0.831 0.94,0.169 0.762,0 Z" />
                    </clipPath>
                </defs>
            </svg>
            {image ? <img src={image} className="w-full h-full object-cover" style={wave === 'side' ? { clipPath: `url(#${clipPathId})`} : {}} alt="" /> : <ImagePlaceholder />}
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
        </div>
    )
};


const CoverPage: React.FC<{ content: CoverPageContent, image: string, theme: Theme }> = ({ content, image, theme }) => {
    return (
        <PageWrapper style={{ color: theme.colors.textOnPrimary, backgroundColor: theme.colors.background }}>
            <div className="relative h-full w-full flex flex-col justify-between p-16">
                 <div className="absolute inset-0">
                    {image ? <img src={image} className="w-full h-full object-cover" style={{clipPath: 'ellipse(100% 70% at 50% 30%)'}} alt={content.headline} /> : <ImagePlaceholder />}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                 </div>
                <div className="relative z-10 pt-48">
                    <h1 className="text-8xl font-black tracking-tighter" style={{color: theme.colors.background, textShadow: '3px 3px 10px rgba(0,0,0,0.7)'}}>{content.headline}</h1>
                    <p className="mt-4 text-3xl font-light max-w-2xl" style={{color: 'rgba(255, 255, 255, 0.9)'}}>{content.tagline}</p>
                </div>
                 <footer className="relative z-10 w-full mt-auto text-sm text-right" style={{color: theme.colors.textOnPrimary}}>
                    <span>Page 1</span>
                </footer>
            </div>
        </PageWrapper>
    );
};

const TableOfContentsPage: React.FC<{ toc: TableOfContentsItem[], companyName: string, theme: Theme, pageNumber: number }> = ({ toc, companyName, theme, pageNumber }) => (
    <PageWrapper style={{ backgroundColor: theme.colors.background, color: theme.colors.text }}>
        <main className="flex-grow p-16">
            <h2 className="text-7xl font-bold mb-12" style={{color: theme.colors.primary}}>Contents</h2>
            <ol className="grid grid-cols-2 gap-x-12 gap-y-6 text-2xl list-decimal list-inside">
                {toc.map((item, index) => (
                    <li key={index} className="mb-2"><span className="font-semibold">{item.title}</span></li>
                ))}
            </ol>
        </main>
        <PageFooter companyName={companyName} pageNumber={pageNumber} theme={theme} />
    </PageWrapper>
);

const SectionDividerPage: React.FC<{ section: Section, sectionIndex: number, companyName: string, theme: Theme, pageNumber: number }> = ({ section, sectionIndex, companyName, theme, pageNumber }) => (
     <PageWrapper style={{ backgroundColor: theme.colors.secondary, color: theme.colors.text }}>
        <main className="flex-grow p-16 flex flex-col justify-center">
            <div className="text-9xl font-black" style={{color: theme.colors.primary, opacity: 0.5}}>0{sectionIndex + 1}</div>
            <h2 className="text-6xl font-bold mt-4" style={{color: theme.colors.primary}}>{section.title}</h2>
        </main>
        <PageFooter companyName={companyName} pageNumber={pageNumber} theme={theme} />
    </PageWrapper>
);


const PageFooter: React.FC<{ companyName: string, pageNumber: number, theme: Theme }> = ({ companyName, pageNumber, theme }) => (
    <footer className="w-full mt-auto p-6 text-sm flex justify-between items-center" style={{ backgroundColor: theme.colors.primary, color: theme.colors.textOnPrimary }}>
        <span>{companyName}</span>
        <span>Page {pageNumber}</span>
    </footer>
);

const InnerContentPage: React.FC<{ page: ContentPage, image: string, pageNumber: number, companyName: string, theme: Theme }> = ({ page, image, pageNumber, companyName, theme }) => {
    
    const layoutType = (pageNumber - 1) % 3;

    const renderLayout = () => {
        const contentBlock = (
            <div>
                <h2 className="text-5xl font-bold mb-6" style={{color: theme.colors.primary}}>{page.title}</h2>
                <div className="text-lg leading-relaxed space-y-4" style={{color: theme.colors.text}}>
                    {page.paragraph.split('\n').map((para, i) => <p key={i}>{para}</p>)}
                </div>
                <ul className="list-disc list-inside text-lg space-y-2 my-6 pl-2" style={{color: theme.colors.text}}>
                   {page.bulletPoints.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
                <div className="p-4 rounded-lg mt-6" style={{backgroundColor: theme.colors.secondary, color: theme.colors.textOnSecondary}}>
                    <p className="font-bold text-lg">{page.callout}</p>
                </div>
            </div>
        );

        const imageBlock = (
            <div className="h-[600px] w-full overflow-hidden rounded-lg shadow-xl">
                {image ? <img src={image} alt={page.title} className="w-full h-full object-cover" /> : <ImagePlaceholder />}
            </div>
        );

        switch (layoutType) {
            case 1: // Image on right
                return <main className="flex-grow p-12 grid grid-cols-2 gap-10 items-center">{contentBlock}{imageBlock}</main>;
            case 2: // Full width header image
                 return (
                    <>
                        <div className="h-[400px] w-full relative flex items-end p-12" style={{color: theme.colors.textOnPrimary}}>
                            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: image ? `url(${image})` : 'none' }}>
                                { !image && <ImagePlaceholder /> }
                            </div>
                            <div className="absolute inset-0 bg-black/50"></div>
                            <h2 className="relative z-10 text-6xl font-bold">{page.title}</h2>
                        </div>
                        <main className="flex-grow p-12">
                             <div className="text-lg leading-relaxed space-y-4" style={{color: theme.colors.text}}>
                                {page.paragraph.split('\n').map((para, i) => <p key={i}>{para}</p>)}
                            </div>
                            <div className="grid grid-cols-2 gap-8 mt-6">
                                <ul className="list-disc list-inside text-lg space-y-2 pl-2" style={{color: theme.colors.text}}>
                                   {page.bulletPoints.map((point, i) => <li key={i}>{point}</li>)}
                                </ul>
                                <div className="p-4 rounded-lg" style={{backgroundColor: theme.colors.secondary, color: theme.colors.textOnSecondary}}>
                                    <p className="font-bold text-lg">{page.callout}</p>
                                </div>
                            </div>
                        </main>
                    </>
                );
            case 0: // Image on left
            default:
                return <main className="flex-grow p-12 grid grid-cols-2 gap-10 items-center">{imageBlock}{contentBlock}</main>;
        }
    };

    return (
        <PageWrapper style={{ backgroundColor: theme.colors.background, color: theme.colors.text }}>
            {renderLayout()}
            <PageFooter companyName={companyName} pageNumber={pageNumber} theme={theme}/>
        </PageWrapper>
    );
};

const BackPage: React.FC<{ contact: ContactInfo, totalPages: number, theme: Theme }> = ({ contact, totalPages, theme }) => {
    return (
        <PageWrapper style={{ backgroundColor: theme.colors.primary, color: theme.colors.textOnPrimary }}>
            <div className="h-full flex flex-col justify-between p-16">
                <div>
                  <h3 className="text-6xl font-extrabold mb-4">{contact.companyName}</h3>
                  <p className="text-2xl opacity-80 mb-12">We'd love to hear from you</p>
                  
                  <div className="space-y-6 text-lg">
                      <div className="flex items-start gap-4">
                          <IconLocation className="w-6 h-6 mt-1 flex-shrink-0" style={{color: theme.colors.secondary}}/>
                          <div><strong>Address:</strong><br/>{contact.address}</div>
                      </div>
                      <div className="flex items-center gap-4">
                          <IconPhone className="w-6 h-6 flex-shrink-0" style={{color: theme.colors.secondary}}/>
                          <div><strong>Phone:</strong> {contact.phone}</div>
                      </div>
                      <div className="flex items-center gap-4">
                          <IconEmail className="w-6 h-6 flex-shrink-0" style={{color: theme.colors.secondary}}/>
                          <div><strong>Email:</strong> {contact.email}</div>
                      </div>
                      <div className="flex items-center gap-4">
                          <IconWebsite className="w-6 h-6 flex-shrink-0" style={{color: theme.colors.secondary}}/>
                          <div><strong>Website:</strong> <a href={contact.website} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{color: theme.colors.textOnPrimary, opacity: 0.9}}>{contact.website}</a></div>
                      </div>
                  </div>
                </div>

                <footer className="w-full mt-auto text-center opacity-70 text-sm">
                   <p>Page {totalPages}</p>
                </footer>
            </div>
        </PageWrapper>
    );
};


interface BrochurePreviewProps {
  content: MultiPageBrochureContent;
  images: string[];
  theme: Theme;
}

export const BrochurePreview: React.FC<BrochurePreviewProps> = ({ content, images, theme }) => {
  const coverImage = images[0] || '';
  const contentImages = images.slice(1);
  
  let pageCounter = 1;
  let imageCounter = 0;

  const totalPages = 1 + 1 + content.sections.length + content.sections.reduce((acc, section) => acc + section.pages.length, 0) + 1;

  return (
    <div className="flex flex-col items-center">
      {/* Page 1: Cover */}
      <CoverPage content={content.coverPage} image={coverImage} theme={theme} />
      
      {/* Page 2: Table of Contents */}
      <TableOfContentsPage toc={content.tableOfContents} companyName={content.contactInfo.companyName} theme={theme} pageNumber={++pageCounter}/>
      
      {/* Sections and Content Pages */}
      {content.sections.map((section, sectionIndex) => {
        const sectionPages: React.ReactNode[] = [];
        
        // Section Divider Page
        sectionPages.push(
            <SectionDividerPage 
                key={`divider-${sectionIndex}`}
                section={section}
                sectionIndex={sectionIndex}
                companyName={content.contactInfo.companyName}
                theme={theme}
                pageNumber={++pageCounter}
            />
        );
        
        // Pages within the section
        section.pages.forEach((page) => {
           sectionPages.push(
                <InnerContentPage 
                    key={`${sectionIndex}-${page.title}`}
                    page={page} 
                    image={contentImages[imageCounter++] || ''} 
                    pageNumber={++pageCounter} 
                    companyName={content.contactInfo.companyName}
                    theme={theme}
                />
           );
        });
        
        return sectionPages;
      })}

      {/* Final Page: Back Cover */}
      <BackPage contact={content.contactInfo} totalPages={pageCounter + 1} theme={theme} />
    </div>
  );
};