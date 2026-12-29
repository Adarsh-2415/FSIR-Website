import { Instagram, Facebook, Youtube } from 'lucide-react';

/** Official FutureSoft India (FSIR) social media profiles displayed across the site. */
export const socialLinks = [
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/futuresoftindiarke?utm_source=qr&hvrq=MXhpMG5obzJmcnhpYQ==',
        ariaLabel: 'Follow FutureSoft India on Instagram',
        Icon: Instagram,
        darkHoverClass: 'hover:border-pink-500/50 hover:bg-pink-500/15 hover:text-pink-400',
        lightHoverClass: 'hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600',
    },
    {
        name: 'Facebook',
        href: 'https://www.facebook.com/profile.php?id=100067474423177',
        ariaLabel: 'Follow FutureSoft India on Facebook',
        Icon: Facebook,
        darkHoverClass: 'hover:border-blue-500/50 hover:bg-blue-500/15 hover:text-blue-400',
        lightHoverClass: 'hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600',
    },
    {
        name: 'YouTube',
        href: 'https://youtube.com/@fsir?si=4zxTK0pqn9wHaPlK',
        ariaLabel: 'Subscribe to FutureSoft India on YouTube',
        Icon: Youtube,
        darkHoverClass: 'hover:border-red-500/50 hover:bg-red-500/15 hover:text-red-400',
        lightHoverClass: 'hover:border-red-200 hover:bg-red-50 hover:text-red-600',
    },
];
