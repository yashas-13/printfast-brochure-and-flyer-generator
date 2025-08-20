export interface ContactInfo {
  companyName: string;
  phone: string;
  email: string;
  website: string;
  address: string;
}

export interface CoverPageContent {
    headline: string;
    tagline: string;
    imagePrompt: string;
}

export interface ContentPage {
    title: string;
    paragraph: string;
    bulletPoints: string[];
    callout: string;
    imagePrompt: string;
}

export interface Section {
    title: string;
    pages: ContentPage[];
}

export interface TableOfContentsItem {
    title: string;
}

export interface MultiPageBrochureContent {
    coverPage: CoverPageContent;
    tableOfContents: TableOfContentsItem[];
    sections: Section[];
    contactInfo: ContactInfo;
}

export interface Theme {
    name: string;
    description: string;
    colors: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
        textOnPrimary: string;
        textOnSecondary: string;
    }
}