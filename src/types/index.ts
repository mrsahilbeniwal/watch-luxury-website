// Product Types
export interface Product {
    id: string;
    name: string;
    collection: string;
    price: number;
    description: string;
    shortDescription: string;
    images: string[];
    specifications: {
        movement: string;
        case: string;
        caseDiameter: string;
        caseThickness: string;
        crystal: string;
        waterResistance: string;
        bracelet: string;
        dial: string;
        functions: string[];
    };
    materials: string[];
    features: string[];
    isNew?: boolean;
    isLimitedEdition?: boolean;
    stock?: number;
}

export interface Collection {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    productCount: number;
}

// Boutique Types
export interface Boutique {
    id: string;
    name: string;
    city: string;
    country: string;
    address: string;
    phone: string;
    email: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    image: string;
    hours: {
        weekdays: string;
        saturday: string;
        sunday: string;
    };
    services: string[];
    consultants: Consultant[];
}

export interface Consultant {
    id: string;
    name: string;
    title: string;
    image: string;
    specialization: string;
    languages: string[];
    experience: number;
    bio: string;
}

// Appointment Types
export interface AppointmentRequest {
    boutiqueId: string;
    consultantId?: string;
    date: string;
    time: string;
    name: string;
    email: string;
    phone: string;
    interests: string[];
    message?: string;
}

// Timeline Types
export interface TimelineEvent {
    year: number;
    title: string;
    description: string;
    image?: string;
}

// Filter Types
export interface ProductFilters {
    collection?: string;
    movement?: string;
    material?: string;
    priceRange?: {
        min: number;
        max: number;
    };
    sortBy?: 'price-asc' | 'price-desc' | 'name' | 'newest';
}
