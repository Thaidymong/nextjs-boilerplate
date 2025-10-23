// 'use client'

// import Link from 'next/link'
// import { Github, Linkedin } from 'lucide-react'
// import { useTranslations } from 'next-intl'

// const SOCIAL_LINKS = [
//     {
//         name: 'GitHub',
//         href: 'https://github.com/Thaidymong',
//         icon: Github,
//     },
//     {
//         name: 'LinkedIn',
//         href: 'https://www.linkedin.com/in/thai-dymong-0a17a7324/',
//         icon: Linkedin,
//     },
// ] as const

// export default function Footer() {
//     const t = useTranslations('Footer')
//     const currentYear = new Date().getFullYear()

//     return (
//         <footer className="bg-background border-t border-primary/20 py-8">
//             <div className="container mx-auto px-4 md:px-6 lg:px-8">
//                 <div className="flex flex-col items-center space-y-6">


//                     {/* Social Links */}
//                     <div className="flex items-center space-x-6">
//                         {SOCIAL_LINKS.map((social) => {
//                             const Icon = social.icon
//                             return (
//                                 <Link
//                                     key={social.name}
//                                     href={social.href}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="text-muted-foreground hover:text-primary transition-colors duration-200"
//                                     aria-label={social.name}
//                                 >
//                                     <Icon className="h-5 w-5" />
//                                 </Link>
//                             )
//                         })}
//                     </div>

//                     {/* Copyright */}
//                     <div className="text-center">
//                         <p className="text-sm text-muted-foreground">
//                             {t('copyright_name')}   © {currentYear}
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     )
// }
