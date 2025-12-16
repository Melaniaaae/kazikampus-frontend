export interface Listing {
id: string;
title: string;
business: string;
shortDescription: string;
fullDescription: string;
location: string;
payment: string;
postedAt: string; // ISO date or human
expiry: string; // ISO date or human
applicants: number;
}