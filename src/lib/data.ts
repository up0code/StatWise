import { BarChart3, BrainCircuit, Blocks, Database, FlaskConical, HeartPulse, Laptop, LineChart, PieChart, SlidersHorizontal, Users, Waypoints, Book, GraduationCap } from "lucide-react";

export const navLinks = [
    { href: "/#home", labelKey: "data.nav.home" },
    { href: "/#what-is", labelKey: "data.nav.what-is" },
    { href: "/#learning-path", labelKey: "data.nav.learning-path" },
    { href: "/#applications", labelKey: "data.nav.applications" },
    { href: "/#process", labelKey: "data.nav.process" },
    { href: "/#tools", labelKey: "data.nav.tools" },
    { href: "/#resources", labelKey: "data.nav.resources" },
    { href: "/#visualization", labelKey: "data.nav.visualization" },
    { href: "/#case-studies", labelKey: "data.nav.case-studies" },
    { href: "/#calculator", labelKey: "data.nav.calculator" },
];

export const applicationAreas = [
    {
        icon: HeartPulse,
        titleKey: "data.app.area1.title",
        descriptionKey: "data.app.area1.desc",
    },
    {
        icon: BarChart3,
        titleKey: "data.app.area2.title",
        descriptionKey: "data.app.area2.desc",
    },
    {
        icon: FlaskConical,
        titleKey: "data.app.area3.title",
        descriptionKey: "data.app.area3.desc",
    },
    {
        icon: Users,
        titleKey: "data.app.area4.title",
        descriptionKey: "data.app.area4.desc",
    },
];

export const statisticalProcess = [
    {
        titleKey: "data.proc.step1.title",
        descriptionKey: "data.proc.step1.desc",
    },
    {
        titleKey: "data.proc.step2.title",
        descriptionKey: "data.proc.step2.desc",
    },
    {
        titleKey: "data.proc.step3.title",
        descriptionKey: "data.proc.step3.desc",
    },
    {
        titleKey: "data.proc.step4.title",
        descriptionKey: "data.proc.step4.desc",
    },
];

export const toolsAndTechniques = [
    { icon: SlidersHorizontal, nameKey: "data.tool.1", href: "/#visualization" },
    { icon: Waypoints, nameKey: "data.tool.2", href: "/#calculator" },
    { icon: BrainCircuit, nameKey: "data.tool.3", href: "/#learning-path" },
    { icon: Blocks, nameKey: "data.tool.4", href: "/#process" },
    { icon: PieChart, nameKey: "data.tool.5", href: "/#visualization" },
    { icon: Database, nameKey: "data.tool.6", href: "/#resources" },
];

export const caseStudies = {
    healthcare: {
        titleKey: "data.cs.health.title",
        problemKey: "data.cs.health.problem",
        methodKey: "data.cs.health.method",
        outcomeKey: "data.cs.health.outcome",
        impactKey: "data.cs.health.impact",
    },
    business: {
        titleKey: "data.cs.business.title",
        problemKey: "data.cs.business.problem",
        methodKey: "data.cs.business.method",
        outcomeKey: "data.cs.business.outcome",
        impactKey: "data.cs.business.impact",
    },
    social: {
        titleKey: "data.cs.social.title",
        problemKey: "data.cs.social.problem",
        methodKey: "data.cs.social.method",
        outcomeKey: "data.cs.social.outcome",
        impactKey: "data.cs.social.impact",
    },
    engineering: {
        titleKey: "data.cs.eng.title",
        problemKey: "data.cs.eng.problem",
        methodKey: "data.cs.eng.method",
        outcomeKey: "data.cs.eng.outcome",
        impactKey: "data.cs.eng.impact",
    },
};

export const resourceLinks = {
    textbooks: [
        { titleKey: 'data.res.book1', url: "#" },
        { titleKey: 'data.res.book2', url: "#" },
        { titleKey: 'data.res.book3', url: "#" },
        { titleKey: 'data.res.book4', url: "#" },
        { titleKey: 'data.res.book5', url: "#" },
    ],
    software: ["R", "Python", "SPSS", "SAS", "STATA", "JMP", "Excel", "Tableau"],
    courses: [
        { titleKey: 'data.res.course1', url: "#" },
        { titleKey: 'data.res.course2', url: "#" },
        { titleKey: 'data.res.course3', url: "#" },
    ],
};

export const faqItems = [
    {
        questionKey: "data.faq.q1",
        answerKey: "data.faq.a1",
    },
    {
        questionKey: "data.faq.q2",
        answerKey: "data.faq.a2",
    },
    {
        questionKey: "data.faq.q3",
        answerKey: "data.faq.a3",
    },
];

export const careerStats = [
    { value: "85%", labelKey: "data.career.stat1.label" },
    { value: "$95,000", labelKey: "data.career.stat2.label" },
    { value: "31%", labelKey: "data.career.stat3.label" },
];

export const jobRoles = [
    "data.career.job1", "data.career.job2", "data.career.job3", "data.career.job4",
    "data.career.job5", "data.career.job6", "data.career.job7", "data.career.job8",
    "data.career.job9", "data.career.job10"
];

export const footerLinks = {
    quickLinks: [
        { href: "/#home", labelKey: "data.nav.home" },
        { href: "/#what-is", labelKey: "data.nav.what-is" },
        { href: "/#applications", labelKey: "data.nav.applications" },
        { href: "/#process", labelKey: "data.nav.process" },
        { href: "/#tools", labelKey: "data.nav.tools" },
        { href: "/#resources", labelKey: "data.nav.resources" },
        { href: "/#careers", labelKey: "careers" },
    ],
    contactInfo: [
        { icon: 'Mail', textKey: 'data.footer.contact1' },
        { icon: 'Phone', textKey: 'data.footer.contact2' },
        { icon: 'MapPin', textKey: 'data.footer.contact3' },
    ],
    socialLinks: [
        { icon: 'Twitter', href: '#' },
        { icon: 'Linkedin', href: '#' },
        { icon: 'Github', href: '#' },
    ]
}
