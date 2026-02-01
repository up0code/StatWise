"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'fr' | 'rw';

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

// Simple translation dictionary
const translations: Translations = {
  // Header
  home: { en: 'Home', fr: 'Accueil', rw: 'Ahabanza' },
  more: { en: 'More', fr: 'Plus', rw: 'Ibindi' },
  searchPlaceholder: { en: 'Search statistical topics...', fr: 'Rechercher des sujets...', rw: 'Shakisha inyigisho...' },
  selectLanguage: { en: 'Select language', fr: 'Choisir la langue', rw: 'Hitamo ururimi' },
  login: { en: 'Login', fr: 'Connexion', rw: 'Injira' },
  
  // User Dropdown
  adminPanel: { en: 'Admin Panel', fr: 'Panneau Admin', rw: 'Ibiro by\'Umuyobozi' },
  settings: { en: 'Settings', fr: 'Paramètres', rw: 'Igenamiterere' },
  myCourses: { en: 'My Courses', fr: 'Mes Cours', rw: 'Amasomo Yanjye' },
  logout: { en: 'Log out', fr: 'Déconnexion', rw: 'Sohoka' },
  
  // Mobile Menu
  toggleMenu: { en: 'Toggle Menu', fr: 'Basculer le menu', rw: 'Hindura Menu' },

  // Auth Dialog
  loginTitle: { en: 'Login to Your Account', fr: 'Connectez-vous à votre compte', rw: 'Injira muri konti yawe' },
  signupTitle: { en: 'Create an Account', fr: 'Créer un compte', rw: 'Fungura Konti' },
  welcome: { en: 'Welcome to StatWise! Please enter your details.', fr: 'Bienvenue! Veuillez entrer vos informations.', rw: 'Murakaza neza! Shyiramo amakuru yawe.' },
  loginTab: { en: 'Login', fr: 'Login', rw: 'Injira' },
  signupTab: { en: 'Sign Up', fr: 'Sign Up', rw: 'Iyandikishe' },
  emailAddress: { en: 'Email Address', fr: 'Adresse e-mail', rw: 'Aderesi imeri' },
  password: { en: 'Password', fr: 'Mot de passe', rw: 'Ijambobanga' },
  rememberMe: { en: 'Remember me', fr: 'Se souvenir de moi', rw: 'Nyibuka' },
  forgotPassword: { en: 'Forgot password?', fr: 'Mot de passe oublié?', rw: 'Wibagiwe ijambobanga?' },
  orContinueWith: { en: 'Or continue with', fr: 'Ou continuer avec', rw: 'Cyangwa ukomeze na' },
  fullName: { en: 'Full Name', fr: 'Nom complet', rw: 'Amazina yose' },
  iAmA: { en: 'I am a:', fr: 'Je suis un(e):', rw: 'Ndi:' },
  selectRole: { en: 'Select your role', fr: 'Sélectionnez votre rôle', rw: 'Hitamo uruhare rwawe' },
  student: { en: 'Student', fr: 'Étudiant', rw: 'Umunyeshuri' },
  researcher: { en: 'Researcher', fr: 'Chercheur', rw: 'Umushakashatsi' },
  professional: { en: 'Professional', fr: 'Professionnel', rw: 'Umunyamwuga' },
  educator: { en: 'Educator', fr: 'Éducateur', rw: 'Umurezi' },
  other: { en: 'Other', fr: 'Autre', rw: 'Ikindi' },
  agreeTo: { en: 'I agree to the', fr: 'J\'accepte les', rw: 'Nemeye' },
  terms: { en: 'Terms', fr: 'Conditions', rw: 'Amabwiriza' },
  privacyPolicy: { en: 'Privacy Policy', fr: 'Politique de confidentialité', rw: 'Amabwiriza y\'ibanga' },
  createAccount: { en: 'Create Account', fr: 'Créer un compte', rw: 'Fungura Konti' },
  loginAs: { en: 'Log in as', fr: 'Se connecter en tant que', rw: 'Injira nka' },
  selectLoginRole: { en: 'Select a role', fr: 'Sélectionnez un rôle', rw: 'Hitamo uruhare' },
  user: { en: 'User', fr: 'Utilisateur', rw: 'Umukoresha' },
  admin: { en: 'Admin', fr: 'Admin', rw: 'Ubuyobozi' },

  // Hero
  heroTitle: { en: 'Applied Statistics: Solving Real-World Problems with Data', fr: 'Statistiques Appliquées : Résoudre les Problèmes du Monde Réel avec des Données', rw: 'Imibare Idasanzwe: Gukemura Ibibazo by\'Isi Ukoresheje Amakuru' },
  heroSubtitle: { en: 'Using statistical methods and techniques to collect, analyze, interpret, and present data for informed decision-making across diverse fields.', fr: 'Utiliser des méthodes et techniques statistiques pour collecter, analyser, interpréter et présenter des données pour une prise de décision éclairée dans divers domaines.', rw: 'Gukoresha uburyo n\'ubuhanga mu mibare mu gukusanya, gusesengura, gusobanura, no kwerekana amakuru yo gufata ibyemezo mu nzego zitandukanye.' },
  heroButton: { en: 'Learn More', fr: 'En savoir plus', rw: 'Menya Byinshi' },

  // What Is
  whatIsTitle: { en: 'What is Applied Statistics?', fr: 'Qu\'est-ce que les statistiques appliquées ?', rw: 'Imibare Idasanzwe ni Iki?' },
  whatIsP1Strong: { en: 'Applied statistics', fr: 'Les statistiques appliquées', rw: 'Imibare idasanzwe' },
  whatIsP1: { en: 'is the branch of statistics that focuses on using statistical methods and techniques to solve real-world problems in various fields such as medicine, business, social sciences, engineering, and more.', fr: 'est la branche des statistiques qui se concentre sur l\'utilisation de méthodes et de techniques statistiques pour résoudre des problèmes du monde réel dans divers domaines tels que la médecine, les affaires, les sciences sociales, l\'ingénierie, etc.', rw: 'ni ishami ry\'imibare ryibanda ku gukoresha uburyo n\'ubuhanga mu mibare mu gukemura ibibazo bifatika mu nzego zitandukanye nk\'ubuvuzi, ubucuruzi, siyanse muntu, ubwubatsi, n\'ibindi.' },
  whatIsP2: { en: 'It is about applying statistical tools to collect, analyze, interpret, and present data to make informed decisions. Unlike theoretical statistics, which focuses on the mathematical underpinnings of statistical methods, applied statistics emphasizes practical application.', fr: 'Il s\'agit d\'appliquer des outils statistiques pour collecter, analyser, interpréter et présenter des données afin de prendre des décisions éclairées. Contrairement aux statistiques théoriques, qui se concentrent sur les fondements mathématiques des méthodes statistiques, les statistiques appliquées mettent l\'accent sur l\'application pratique.', rw: 'Ni ugukoresha ibikoresho by\'imibare mu gukusanya, gusesengura, gusobanura, no kwerekana amakuru kugira ngo hafatwe ibyemezo. Bitandukanye n\'imibare y\'ibitekerezo, yibanda ku nkomoko y\'imibare y\'uburyo, imibare idasanzwe ishimangira ishyirwa mu bikorwa.' },
  whatIsP3: { en: 'Applied statisticians work with real data from various domains, designing studies, analyzing results, and communicating findings to stakeholders who may not have a statistical background.', fr: 'Les statisticiens appliqués travaillent avec des données réelles de divers domaines, conçoivent des études, analysent les résultats et communiquent les résultats aux parties prenantes qui n\'ont peut-être pas de formation en statistique.', rw: 'Abahanga mu mibare idasanzwe bakorana n\'amakuru nyayo ava mu nzego zitandukanye, bategura ubushakashatsi, basesengura ibisubizo, kandi bageza ibyavuye mu bushakashatsi ku bafatanyabikorwa bashobora kuba badafite ubumenyi mu mibare.' },
  whatIsP4: { en: 'The ultimate goal of applied statistics is to extract meaningful insights from data to drive decision-making, solve problems, and predict future outcomes.', fr: 'L\'objectif ultime des statistiques appliquées est d\'extraire des informations significatives des données pour orienter la prise de décision, résoudre des problèmes et prédire les résultats futurs.', rw: 'Intego nyamukuru y\'imibare idasanzwe ni ugukura ubumenyi bufite ireme mu makuru kugira ngo bifashe mu gufata ibyemezo, gukemura ibibazo, no guhanura ibizaba.' },

  // Personalized Learning
  plTitle: { en: 'Personalized Learning Path', fr: 'Parcours d\'apprentissage personnalisé', rw: 'Inzira yihariye y\'imyigire' },
  plSubtitle: { en: 'Let our AI craft a custom study plan based on your experience and ambitions.', fr: 'Laissez notre IA élaborer un plan d\'étude personnalisé en fonction de votre expérience et de vos ambitions.', rw: 'Reka ubwenge bwacu bw\'ubukorano bugukorere gahunda yihariye y\'amasomo ishingiye ku bunararibonye bwawe n\'intego zawe.' },
  plCardTitle: { en: 'Tell us about yourself', fr: 'Parlez-nous de vous', rw: 'Tubwire ibyawe' },
  plCardDescription: { en: 'The more detail you provide, the better your path will be.', fr: 'Plus vous fournissez de détails, meilleur sera votre parcours.', rw: 'Uko utanga amakuru arambuye, ni ko inzira yawe izaba nziza kurushaho.' },
  plFormBackgroundLabel: { en: 'Your Statistical Background', fr: 'Votre parcours en statistiques', rw: 'Ubumenyi bwawe mu mibare' },
  plFormBackgroundPlaceholder: { en: "e.g., 'Completed an introductory statistics course in college. Familiar with concepts like mean, median, and standard deviation. No programming experience.'", fr: "Ex : 'J'ai suivi un cours d'introduction aux statistiques à l'université. Je connais des concepts comme la moyenne, la médiane et l'écart type. Aucune expérience en programmation.'", rw: "Urugero: 'Narangije isomo ry'ibanze ry'imibare muri kaminuza. Nzi ibitekerezo nk'impuzandengo, hagati, n'itandukaniro risanzwe. Nta bunararibonye mu guhanga porogaramu.'" },
  plFormGoalsLabel: { en: 'Your Career Goals', fr: 'Vos objectifs de carrière', rw: 'Intego zawe z\'umwuga' },
  plFormGoalsPlaceholder: { en: "e.g., 'I want to become a data analyst in the healthcare industry. I need to learn how to analyze clinical trial data and present findings to doctors.'", fr: "Ex : 'Je veux devenir analyste de données dans le secteur de la santé. Je dois apprendre à analyser les données d'essais cliniques et à présenter les résultats aux médecins.'", rw: "Urugero: 'Nshaka kuba umusesenguzi w'amakuru mu rwego rw'ubuzima. Nkeneye kwiga gusesengura amakuru y'igeragezwa ry'imiti no kwerekana ibyavuyemo ku baganga.'" },
  plFormButtonLoading: { en: 'Generating Path...', fr: 'Génération du parcours...', rw: 'Inzira irimo gukorwa...' },
  plFormButton: { en: 'Generate My Learning Path', fr: 'Générer mon parcours d\'apprentissage', rw: 'Nkora inzira yanjye y\'imyigire' },
  plLoadingTitle: { en: 'Crafting your personalized path...', fr: 'Création de votre parcours personnalisé...', rw: 'Turimo gukora inzira yawe yihariye...' },
  plLoadingSubtitle: { en: 'This may take a moment.', fr: 'Cela peut prendre un moment.', rw: 'Ibi bishobora gufata akanya.' },
  plResultTitle: { en: 'Your Custom Learning Path', fr: 'Votre parcours d\'apprentissage personnalisé', rw: 'Inzira yawe yihariye y\'imyigire' },
  plResultDifficulty: { en: 'Difficulty', fr: 'Difficulté', rw: 'Urwego' },
  plResultEstTime: { en: 'Estimated Time', fr: 'Temps estimé', rw: 'Igihe giteganijwe' },
  plResultDuration: { en: 'Estimated Duration', fr: 'Durée estimée', rw: 'Igihe giteganijwe' },
  plResultAccessResource: { en: 'Access Resource', fr: 'Accéder à la ressource', rw: 'Gera ku isoko' },
  plInitialTitle: { en: 'Your learning journey starts here', fr: 'Votre parcours d\'apprentissage commence ici', rw: 'Urugendo rwawe rw\'imyigire rutangirira hano' },
  plInitialSubtitle: { en: 'Fill out the form to generate your path.', fr: 'Remplissez le formulaire pour générer votre parcours.', rw: 'Uzuza urupapuro kugira ngo ukorerwe inzira yawe.' },
  plSuccessToastTitle: { en: 'Success!', fr: 'Succès !', rw: 'Byakunze!' },
  plSuccessToastDesc: { en: 'Your personalized learning path has been generated.', fr: 'Votre parcours d\'apprentissage personnalisé a été généré.', rw: 'Inzira yawe yihariye y\'imyigire yakozwe.' },
  plErrorToastTitle: { en: 'Error', fr: 'Erreur', rw: 'Ikosa' },
  plErrorToastDesc: { en: 'Failed to generate learning path.', fr: 'Échec de la génération du parcours d\'apprentissage.', rw: 'Ntibyakunze gukora inzira y\'imyigire.' },

  // Applications
  applicationsTitle: { en: 'Application Areas', fr: 'Domaines d\'application', rw: 'Amashami Yikoreshwamo' },
  
  // Process
  processTitle: { en: 'The Statistical Process', fr: 'Le processus statistique', rw: 'Inzira y\'Imibare' },

  // Tools & Techniques
  toolsTitle: { en: 'Common Tools & Techniques', fr: 'Outils et techniques courants', rw: 'Ibikoresho n\'Uburyo bikunze gukoreshwa' },

  // Interactive Demo
  demoTitle: { en: 'Interactive Data Demos', fr: 'Démos de données interactives', rw: 'Urugero rw\'Amakuru Rukorana' },
  demoCardTitle: { en: 'Regression Analysis Demo', fr: 'Démo d\'analyse de régression', rw: 'Urugero rw\'Isesengura ryo Gusubira Inyuma' },
  demoSampleSize: { en: 'Sample Size', fr: 'Taille de l\'échantillon', rw: 'Ingano y\'icyitegererezo' },
  demoNoiseLevel: { en: 'Noise Level', fr: 'Niveau de bruit', rw: 'Urwego rw\'urusaku' },
  demoCorrelationStrength: { en: 'Correlation Strength', fr: 'Force de corrélation', rw: 'Imbaraga z\'isano' },
  demoGenerateButton: { en: 'Generate New Data', fr: 'Générer de nouvelles données', rw: 'Kora Amakuru Mashya' },
  demoXAxis: { en: 'Independent Variable (X)', fr: 'Variable indépendante (X)', rw: 'Impindurwa yigenga (X)' },
  demoYAxis: { en: 'Dependent Variable (Y)', fr: 'Variable dépendante (Y)', rw: 'Impindurwa ishingiye (Y)' },
  demoTooltipName: { en: 'Data Points', fr: 'Points de données', rw: 'Ingingo z\'amakuru' },
  demoR2: { en: 'R²', fr: 'R²', rw: 'R²' },
  demoCorrelation: { en: 'Correlation', fr: 'Corrélation', rw: 'Isano' },
  demoPValue: { en: 'P-value', fr: 'Valeur p', rw: 'Agaciro ka P' },

  // Case Studies
  caseStudiesTitle: { en: 'Real-World Applications', fr: 'Applications du monde réel', rw: 'Ingero zifatika zo mu buzima busanzwe' },
  csTab1: { en: 'Healthcare', fr: 'Santé', rw: 'Ubuzima' },
  csTab2: { en: 'Business', fr: 'Affaires', rw: 'Ubucuruzi' },
  csTab3: { en: 'Social Science', fr: 'Sciences sociales', rw: 'Siyanse Muntu' },
  csTab4: { en: 'Engineering', fr: 'Ingénierie', rw: 'Ubwubatsi' },
  csProblem: { en: 'Problem', fr: 'Problème', rw: 'Ikibazo' },
  csMethod: { en: 'Statistical Method', fr: 'Méthode statistique', rw: 'Uburyo bw\'Imibare' },
  csOutcome: { en: 'Outcome', fr: 'Résultat', rw: 'Igisubizo' },
  csImpact: { en: 'Impact', fr: 'Impact', rw: 'Ingaruka' },
  
  // Resources
  resourcesTitle: { en: 'Learning Resources', fr: 'Ressources d\'apprentissage', rw: 'Aho Usanga Ubumenyi' },
  resTextbooksTitle: { en: 'Recommended Textbooks', fr: 'Manuels recommandés', rw: 'Ibitabo Byatoranijwe' },
  resSoftwareTitle: { en: 'Software Tools', fr: 'Outils logiciels', rw: 'Porogaramu Z\'ibikoresho' },
  resCoursesTitle: { en: 'Online Courses', fr: 'Cours en ligne', rw: 'Amasomo yo kuri interineti' },
  
  // Calculators
  calculatorsTitle: { en: 'Statistical Calculators', fr: 'Calculateurs statistiques', rw: 'Imashini Zibara Z\'imibare' },
  calcTab1: { en: 'Mean/SD', fr: 'Moyenne/ET', rw: 'Impuzandengo/SD' },
  calcTab2: { en: 'T-Test', fr: 'Test T', rw: 'Test T' },
  calcTab3: { en: 'Correlation', fr: 'Corrélation', rw: 'Isano' },
  calcInputLabel: { en: 'Enter comma-separated values:', fr: 'Entrez des valeurs séparées par des virgules :', rw: 'Shyiramo imibare itandukanyijwe n\'akarongo:' },
  calcInput2Label: { en: 'Second dataset (for {tab}):', fr: 'Deuxième ensemble de données (pour {tab}) :', rw: 'Itsinda rya kabiri ry\'amakuru (kuri {tab}):' },
  calcButton: { en: 'Calculate', fr: 'Calculer', rw: 'Bara' },
  calcResultsTitle: { en: 'Results:', fr: 'Résultats :', rw: 'Ibisubizo:' },
  calcSampleSize: { en: 'Sample Size', fr: 'Taille de l\'échantillon', rw: 'Ingano y\'icyitegererezo' },
  calcMean: { en: 'Mean', fr: 'Moyenne', rw: 'Impuzandengo' },
  calcStdDev: { en: 'Standard Deviation', fr: 'Écart-type', rw: 'Itandukaniro risanzwe' },
  calcTStat: { en: 'T-statistic', fr: 'Statistique T', rw: 'Imibare ya T' },
  
  // Careers
  careersTitle: { en: 'Career Opportunities', fr: 'Opportunités de carrière', rw: 'Amahirwe y\'Akazi' },
  careersJobsTitle: { en: 'Common Job Titles in Applied Statistics:', fr: 'Titres d\'emploi courants en statistiques appliquées :', rw: 'Amazina y\'akazi asanzwe mu mibare idasanzwe:' },

  // Newsletter
  newsletterTitle: { en: 'Stay Updated with Statistical Trends', fr: 'Restez à jour sur les tendances statistiques', rw: 'Komeza Kumenya Amakuru y\'Imibare' },
  newsletterSubtitle: { en: 'Receive monthly insights, case studies, and industry updates in applied statistics.', fr: 'Recevez chaque mois des informations, des études de cas et des actualités du secteur des statistiques appliquées.', rw: 'Buri kwezi jya ubona ubumenyi, ingero zifatika, n\'amakuru y\'uruganda mu mibare idasanzwe.' },
  newsletterEmailPlaceholder: { en: 'Your email address', fr: 'Votre adresse e-mail', rw: 'Aderesi imeri yawe' },
  newsletterInterestPlaceholder: { en: 'Select your primary interest', fr: 'Sélectionnez votre principal intérêt', rw: 'Hitamo icyo ushishikajwe na cyo cyane' },
  newsletterInterest1: { en: 'Healthcare Statistics', fr: 'Statistiques de la santé', rw: 'Imibare y\'Ubuzima' },
  newsletterInterest2: { en: 'Business Analytics', fr: 'Analyse commerciale', rw: 'Isesengura ry\'Ubucuruzi' },
  newsletterInterest3: { en: 'Academic Research', fr: 'Recherche universitaire', rw: 'Ubushakashatsi bwa Kaminuza' },
  newsletterInterest4: { en: 'Engineering Applications', fr: 'Applications d\'ingénierie', rw: 'Ibyerekeye Ubwubatsi' },
  newsletterInterest5: { en: 'Social Sciences', fr: 'Sciences sociales', rw: 'Siyanse Muntu' },
  newsletterSubscribeButton: { en: 'Subscribe', fr: 'S\'abonner', rw: 'Iyandikishe' },

  // FAQ
  faqTitle: { en: 'Frequently Asked Questions', fr: 'Questions fréquemment posées', rw: 'Ibibazo Bikunze Kubazwa' },
  
  // Contact
  contactTitle: { en: 'Get In Touch', fr: 'Contactez-nous', rw: 'Tuvugishe' },
  contactNamePlaceholder: { en: 'Name', fr: 'Nom', rw: 'Izina' },
  contactEmailPlaceholder: { en: 'Email', fr: 'E-mail', rw: 'Imeri' },
  contactInquiryPlaceholder: { en: 'Select inquiry type', fr: 'Sélectionnez le type de demande', rw: 'Hitamo ubwoko bw\'ikibazo' },
  contactInquiry1: { en: 'Statistical Consultation', fr: 'Consultation statistique', rw: 'Ubujyanama mu mibare' },
  contactInquiry2: { en: 'Training/Workshops', fr: 'Formation/Ateliers', rw: 'Amahugurwa/Amahuriro' },
  contactInquiry3: { en: 'Research Collaboration', fr: 'Collaboration de recherche', rw: 'Ubufatanye mu bushakashatsi' },
  contactInquiry4: { en: 'General Inquiry', fr: 'Demande générale', rw: 'Ikibazo rusange' },
  contactMessagePlaceholder: { en: 'Your message...', fr: 'Votre message...', rw: 'Ubutumwa bwawe...' },
  contactSendButton: { en: 'Send Message', fr: 'Envoyer le message', rw: 'Ohereza Ubutumwa' },
  contactSendingButton: { en: 'Sending...', fr: 'Envoi...', rw: 'Biragenda...' },
  
  // Footer
  footerDescription: { en: 'Using statistical methods to solve real-world problems. Our mission is to promote evidence-based decision making through proper statistical analysis.', fr: 'Utiliser des méthodes statistiques pour résoudre des problèmes du monde réel. Notre mission est de promouvoir la prise de décision fondée sur des preuves grâce à une analyse statistique appropriée.', rw: 'Gukoresha uburyo bw\'imibare mu gukemura ibibazo by\'isi. Intego yacu ni uguteza imbere ifatwa ry\'ibyemezo bishingiye ku bimenyetso binyuze mu isesengura ry\'imibare rikwiye.' },
  quickLinks: { en: 'Quick Links', fr: 'Liens rapides', rw: 'Inzira z\'Ibyihuse' },
  contactInfo: { en: 'Contact Information', fr: 'Coordonnées', rw: 'Aho Wadusanga' },
  followUs: { en: 'Follow Us', fr: 'Suivez-nous', rw: 'Dukurikire' },
  footerRights: { en: 'All rights reserved. | Designed for educational purposes.', fr: 'Tous droits réservés. | Conçu à des fins éducatives.', rw: 'Uburenganzira bwose burubahirijwe. | Gikozwe mu buryo bwo kwigisha.' },

  // From data.ts
  'data.nav.home': { en: "Home", fr: "Accueil", rw: "Ahabanza" },
  'data.nav.what-is': { en: "About", fr: "À propos", rw: "Ibijyanye" },
  'data.nav.learning-path': { en: "Learning Path", fr: "Parcours", rw: "Inzira y'Imyigire" },
  'data.nav.applications': { en: "Applications", fr: "Applications", rw: "Uko Bikoreshwa" },
  'data.nav.process': { en: "Process", fr: "Processus", rw: "Inzira" },
  'data.nav.tools': { en: "Tools", fr: "Outils", rw: "Ibikoresho" },
  'data.nav.resources': { en: "Resources", fr: "Ressources", rw: "Aho Usanga Ubumenyi" },
  'data.nav.visualization': { en: "Demos", fr: "Démos", rw: "Urugero" },
  'data.nav.case-studies': { en: "Case Studies", fr: "Études de cas", rw: "Ingero zifatika" },
  'data.nav.calculator': { en: "Calculators", fr: "Calculateurs", rw: "Imibare" },
  'data.app.area1.title': { en: 'Medicine & Healthcare', fr: 'Médecine et santé', rw: 'Ubuvuzi n\'Ubuzima' },
  'data.app.area1.desc': { en: 'Clinical trials, epidemiology, public health research, and medical decision-making rely heavily on applied statistics to analyze patient data and treatment outcomes.', fr: 'Les essais cliniques, l\'épidémiologie, la recherche en santé publique et la prise de décision médicale reposent fortement sur les statistiques appliquées pour analyser les données des patients et les résultats des traitements.', rw: 'Igeragezwa ry\'imiti, indwara z\'ibyorezo, ubushakashatsi mu buzima rusange, n\'ifatwa ry\'ibyemezo mu buvuzi byishingikiriza cyane ku mibare idasanzwe mu gusesengura amakuru y\'abarwayi n\'ibisubizo by\'ubuvuzi.' },
  'data.app.area2.title': { en: 'Business & Economics', fr: 'Affaires et économie', rw: 'Ubucuruzi n\'Ubukungu' },
  'data.app.area2.desc': { en: 'Market research, forecasting, quality control, risk assessment, and financial analysis use statistical methods to drive business decisions and strategy.', fr: 'La recherche marketing, les prévisions, le contrôle qualité, l\'évaluation des risques et l\'analyse financière utilisent des méthodes statistiques pour orienter les décisions et la stratégie commerciales.', rw: 'Ubushakashatsi bw\'isoko, iteganyabikorwa, igenzura ry\'ubuziranenge, isuzuma ry\'ingaruka, n\'isesengura ry\'imari bikoresha uburyo bw\'imibare mu gufata ibyemezo by\'ubucuruzi n\'ingamba.' },
  'data.app.area3.title': { en: 'Science & Engineering', fr: 'Science et ingénierie', rw: 'Siyanse n\'Ubwubatsi' },
  'data.app.area3.desc': { en: 'Experimental design, process optimization, reliability testing, and data analysis in scientific research and engineering applications.', fr: 'La conception expérimentale, l\'optimisation des processus, les tests de fiabilité et l\'analyse des données dans la recherche scientifique et les applications d\'ingénierie.', rw: 'Igishushanyo mbonera cy\'igerageza, kunoza inzira, isuzuma ry\'izewe, n\'isesengura ry\'amakuru mu bushakashatsi bwa siyanse no mu bikorwa by\'ubwubatsi.' },
  'data.app.area4.title': { en: 'Social Sciences', fr: 'Sciences sociales', rw: 'Siyanse Muntu' },
  'data.app.area4.desc': { en: 'Survey analysis, demographic studies, educational research, psychology experiments, and political polling all depend on statistical methods.', fr: 'L\'analyse d\'enquêtes, les études démographiques, la recherche en éducation, les expériences en psychologie et les sondages politiques dépendent tous de méthodes statistiques.', rw: 'Isesengura ry\'ubushakashatsi, ubushakashatsi ku mibereho y\'abaturage, ubushakashatsi mu burezi, igeragezwa ryo mu bitekerezo, n\'amatora byose bishingiye ku buryo bw\'imibare.' },
  'data.proc.step1.title': { en: 'Problem Definition', fr: 'Définition du problème', rw: 'Kugaragaza Ikibazo' },
  'data.proc.step1.desc': { en: 'Clearly define the research question or business problem that needs to be addressed using statistical methods.', fr: 'Définissez clairement la question de recherche ou le problème commercial qui doit être traité à l\'aide de méthodes statistiques.', rw: 'Sobanura neza ikibazo cy\'ubushakashatsi cyangwa ikibazo cy\'ubucuruzi kigomba gukemurwa hakoreshejwe uburyo bw\'imibare.' },
  'data.proc.step2.title': { en: 'Data Collection', fr: 'Collecte de données', rw: 'Ikusanyamakuru' },
  'data.proc.step2.desc': { en: 'Design and implement methods to gather relevant data through experiments, surveys, observations, or existing datasets.', fr: 'Concevoir et mettre en œuvre des méthodes pour collecter des données pertinentes par le biais d\'expériences, d\'enquêtes, d\'observations ou d\'ensembles de données existants.', rw: 'Shyiraho kandi ushyire mu bikorwa uburyo bwo gukusanya amakuru afatika binyuze mu igeragezwa, ubushakashatsi, indorerezi, cyangwa amakuru asanzwe.' },
  'data.proc.step3.title': { en: 'Data Analysis', fr: 'Analyse de données', rw: 'Isesenguramakuru' },
  'data.proc.step3.desc': { en: 'Apply appropriate statistical techniques to explore, model, and analyze the data to uncover patterns and relationships.', fr: 'Appliquer les techniques statistiques appropriées pour explorer, modéliser et analyser les données afin de découvrir des modèles et des relations.', rw: 'Koresha uburyo bukwiye bw\'imibare mu gushakisha, gutegura, no gusesengura amakuru kugira ngo uvumbure imiterere n\'isano.' },
  'data.proc.step4.title': { en: 'Interpretation & Communication', fr: 'Interprétation et communication', rw: 'Ibisobanuro n\'Itumanaho' },
  'data.proc.step4.desc': { en: 'Translate statistical findings into actionable insights and communicate results effectively to stakeholders.', fr: 'Traduire les résultats statistiques en informations exploitables et communiquer efficacement les résultats aux parties prenantes.', rw: 'Hindura ibyavuye mu mibare mo ubumenyi bushobora gukoreshwa kandi ugeze ibisubizo ku bafatanyabikorwa mu buryo bwumvikana.' },
  'data.tool.1': { en: 'Regression Analysis', fr: 'Analyse de régression', rw: 'Isesengura ryo gusubira inyuma' },
  'data.tool.2': { en: 'Hypothesis Testing', fr: 'Test d\'hypothèse', rw: 'Igeragezwa ry\'ibitekerezo' },
  'data.tool.3': { en: 'Machine Learning', fr: 'Apprentissage automatique', rw: 'Imashini yigisha' },
  'data.tool.4': { en: 'Experimental Design', fr: 'Conception expérimentale', rw: 'Igishushanyo mbonera cy\'igerageza' },
  'data.tool.5': { en: 'Data Visualization', fr: 'Visualisation de données', rw: 'Kwerekana amakuru' },
  'data.tool.6': { en: 'Statistical Software', fr: 'Logiciel statistique', rw: 'Porogaramu y\'imibare' },
  'data.cs.health.title': { en: 'Clinical Trial Analysis: COVID-19 Treatment', fr: 'Analyse d\'essais cliniques : traitement du COVID-19', rw: 'Isesengura ry\'Igeragezwa ry\'Imiti: Ubuvuzi bwa COVID-19' },
  'data.cs.health.problem': { en: 'Determining drug efficacy for COVID-19 treatment across diverse patient populations.', fr: 'Détermination de l\'efficacité des médicaments pour le traitement du COVID-19 dans diverses populations de patients.', rw: 'Kumenya ubushobozi bw\'umuti mu kuvura COVID-19 mu baturage batandukanye.' },
  'data.cs.health.method': { en: 'Randomized controlled trial with Bayesian hierarchical modeling to account for demographic variations.', fr: 'Essai contrôlé randomisé avec modélisation hiérarchique bayésienne pour tenir compte des variations démographiques.', rw: 'Igeragezwa ryagenzuwe ry\'ubuhanga bwa Bayesian kugira ngo hisuzumwe itandukaniro ry\'abaturage.' },
  'data.cs.health.outcome': { en: '35% reduction in hospitalization rates (p < 0.01) with identified subgroup variations in treatment response.', fr: 'Réduction de 35 % des taux d\'hospitalisation (p < 0,01) avec des variations de sous-groupes identifiées dans la réponse au traitement.', rw: 'Kugabanuka kwa 35% kw\'ijyanwa mu bitaro (p < 0.01) hamwe n\'itandukaniro ryagaragaye mu matsinda mato mu gisubizo cy\'ubuvuzi.' },
  'data.cs.health.impact': { en: 'Treatment protocol adopted in 15 countries, estimated to have prevented 50,000+ hospitalizations.', fr: 'Protocole de traitement adopté dans 15 pays, estimé avoir empêché plus de 50 000 hospitalisations.', rw: 'Gahunda y\'ubuvuzi yakoreshejwe mu bihugu 15, bivugwa ko yarinze abantu barenga 50,000 kujyanwa mu bitaro.' },
  'data.cs.business.title': { en: 'Market Segmentation Analysis', fr: 'Analyse de la segmentation du marché', rw: 'Isesengura ry\'Igabanywa ry\'Isoko' },
  'data.cs.business.problem': { en: 'Identifying distinct customer segments for targeted marketing campaigns.', fr: 'Identification de segments de clientèle distincts pour des campagnes marketing ciblées.', rw: 'Kumenya ibyiciro bitandukanye by\'abakiriya kugira ngo habeho kwamamaza kwihariye.' },
  'data.cs.business.method': { en: 'Cluster analysis with k-means algorithm and principal component analysis (PCA) for dimensionality reduction.', fr: 'Analyse de cluster avec l\'algorithme k-means et l\'analyse en composantes principales (ACP) pour la réduction de la dimensionnalité.', rw: 'Isesengura ry\'amatsinda hakoreshejwe uburyo bwa k-means n\'isesengura ry\'ibice nyamukuru (PCA) mu kugabanya ubunini.' },
  'data.cs.business.outcome': { en: 'Identified 5 distinct customer segments with 92% silhouette score, enabling personalized marketing.', fr: 'Identification de 5 segments de clientèle distincts avec un score de silhouette de 92 %, permettant un marketing personnalisé.', rw: 'Byagaragaye ibyiciro 5 bitandukanye by\'abakiriya bifite amanota ya 92% ya silhouette, bituma habaho kwamamaza kwihariye.' },
  'data.cs.business.impact': { en: '27% increase in marketing ROI and 15% improvement in customer retention.', fr: 'Augmentation de 27 % du retour sur investissement marketing et amélioration de 15 % de la fidélisation des clients.', rw: 'Inyongera ya 27% mu nyungu z\'iyamamaza n\'izamuka rya 15% mu kugumana abakiriya.' },
  'data.cs.social.title': { en: 'Educational Intervention Study', fr: 'Étude d\'intervention éducative', rw: 'Ubushakashatsi ku Ihuriro ry\'Uburezi' },
  'data.cs.social.problem': { en: 'Evaluating the effectiveness of a new teaching method on student performance.', fr: 'Évaluation de l\'efficacité d\'une nouvelle méthode d\'enseignement sur les performances des élèves.', rw: 'Gusuzuma ubushobozi bw\'uburyo bushya bwo kwigisha ku mitsindire y\'abanyeshuri.' },
  'data.cs.social.method': { en: 'Mixed-effects modeling to account for classroom-level and student-level variability.', fr: 'Modélisation à effets mixtes pour tenir compte de la variabilité au niveau de la classe et de l\'élève.', rw: 'Gutegura imiterere ivanze kugira ngo hisuzumwe itandukaniro ryo ku rwego rw\'ishuri n\'urwego rw\'umunyeshuri.' },
  'data.cs.social.outcome': { en: 'New teaching method improved test scores by 18% (p < 0.001) after controlling for prior achievement.', fr: 'Une nouvelle méthode d\'enseignement a amélioré les résultats des tests de 18 % (p < 0,001) après contrôle des résultats antérieurs.', rw: 'Uburyo bushya bwo kwigisha bwongereye amanota y\'ibizamini ku kigero cya 18% (p < 0.001) nyuma yo kugenzura imitsindire ya mbere.' },
  'data.cs.social.impact': { en: 'Method adopted by 200+ schools, benefiting approximately 15,000 students annually.', fr: 'Méthode adoptée par plus de 200 écoles, bénéficiant à environ 15 000 élèves par an.', rw: 'Uburyo bwakoreshejwe n\'amashuri arenga 200, bufasha abanyeshuri bagera ku 15,000 buri mwaka.' },
  'data.cs.eng.title': { en: 'Manufacturing Process Optimization', fr: 'Optimisation du processus de fabrication', rw: 'Kunoza Inzira yo Gukora' },
  'data.cs.eng.problem': { en: 'Reducing defect rates in semiconductor manufacturing.', fr: 'Réduction des taux de défauts dans la fabrication de semi-conducteurs.', rw: 'Kugabanya igipimo cy\'ibipfuye mu gukora ibyuma by\'ikoranabuhanga.' },
  'data.cs.eng.method': { en: 'Design of Experiments (DOE) with factorial design and response surface methodology.', fr: 'Conception d\'expériences (DOE) avec conception factorielle et méthodologie de surface de réponse.', rw: 'Igishushanyo mbonera cy\'Igeragezwa (DOE) gifite igishushanyo mbonera n\'uburyo bwo hejuru bw\'igisubizo.' },
  'data.cs.eng.outcome': { en: 'Identified optimal temperature and pressure settings, reducing defects by 42%.', fr: 'Identification des réglages optimaux de température et de pression, réduisant les défauts de 42 %.', rw: 'Byagaragaye ubushyuhe n\'umuvuduko bikwiye, bigabanya ibipfuye ku kigero cya 42%.' },
  'data.cs.eng.impact': { en: 'Annual savings of $2.3M and 15% increase in production yield.', fr: 'Économies annuelles de 2,3 millions de dollars et augmentation de 15 % du rendement de la production.', rw: 'Ubwizigame bwa miliyoni 2.3 z\'amadolari ku mwaka n\'izamuka rya 15% ry\'umusaruro.' },
  'data.res.book1': { en: '"Applied Statistics for Business and Economics" by Allen Webster', fr: '"Statistiques appliquées aux affaires et à l\'économie" par Allen Webster', rw: '"Imibare Idasanzwe mu Bucuruzi n\'Ubukungu" na Allen Webster' },
  'data.res.book2': { en: '"Statistical Methods in Medical Research" by Peter Armitage', fr: '"Méthodes statistiques en recherche médicale" par Peter Armitage', rw: '"Uburyo bw\'Imibare mu Bushakashatsi bw\'Ubuvuzi" na Peter Armitage' },
  'data.res.book3': { en: '"Practical Data Science with R" by Nina Zumel and John Mount', fr: '"Science des données pratique avec R" par Nina Zumel et John Mount', rw: '"Siyanse y\'Amakuru Ikoreshwa na R" na Nina Zumel na John Mount' },
  'data.res.book4': { en: '"Introduction to Statistical Learning" by Gareth James et al.', fr: '"Introduction à l\'apprentissage statistique" par Gareth James et al.', rw: '"Intangiriro yo Kwiga Imibare" na Gareth James n\'abandi.' },
  'data.res.book5': { en: '"Regression Modeling Strategies" by Frank Harrell', fr: '"Stratégies de modélisation de régression" par Frank Harrell', rw: '"Ingamba zo Gutegura Gusubira Inyuma" na Frank Harrell' },
  'data.res.course1': { en: 'Coursera: Statistics with R Specialization', fr: 'Coursera : Spécialisation en statistiques avec R', rw: 'Coursera: Ubuhanga mu Mibare na R' },
  'data.res.course2': { en: 'edX: MITx Introduction to Probability and Statistics', fr: 'edX : MITx Introduction aux probabilités et aux statistiques', rw: 'edX: Intangiriro ya MITx mu Mahirwe n\'Imibare' },
  'data.res.course3': { en: 'DataCamp: Applied Statistics Track', fr: 'DataCamp : Parcours de statistiques appliquées', rw: 'DataCamp: Inzira y\'Imibare Idasanzwe' },
  'data.faq.q1': { en: "What's the difference between applied and theoretical statistics?", fr: 'Quelle est la différence entre les statistiques appliquées et théoriques ?', rw: 'Ni irihe tandukaniro riri hagati y\'imibare idasanzwe n\'imibare y\'ibitekerezo?' },
  'data.faq.a1': { en: 'Applied statistics focuses on using statistical methods to solve real-world problems, while theoretical statistics deals with the mathematical foundations and development of new statistical methods. Applied statisticians work directly with data from specific domains, whereas theoretical statisticians develop the mathematical proofs and properties of statistical methods.', fr: 'Les statistiques appliquées se concentrent sur l\'utilisation de méthodes statistiques pour résoudre des problèmes du monde réel, tandis que les statistiques théoriques traitent des fondements mathématiques et du développement de nouvelles méthodes statistiques. Les statisticiens appliqués travaillent directement avec des données de domaines spécifiques, tandis que les statisticiens théoriques développent les preuves mathématiques et les propriétés des méthodes statistiques.', rw: 'Imibare idasanzwe yibanda ku gukoresha uburyo bw\'imibare mu gukemura ibibazo by\'isi, mu gihe imibare y\'ibitekerezo yita ku ishingiro ry\'imibare n\'iterambere ry\'uburyo bushya bw\'imibare. Abahanga mu mibare idasanzwe bakorana n\'amakuru ava mu nzego zihariye, mu gihe abahanga mu mibare y\'ibitekerezo bateza imbere ibimenyetso by\'imibare n\'ibiranga uburyo bw\'imibare.' },
  'data.faq.q2': { en: 'What programming languages are most important for applied statistics?', fr: 'Quels langages de programmation sont les plus importants pour les statistiques appliquées ?', rw: 'Ni izihe ndimi za porogaramu z\'ingenzi cyane mu mibare idasanzwe?' },
  'data.faq.a2': { en: 'R and Python are the most widely used programming languages in applied statistics today. R is specifically designed for statistical computing and has an extensive ecosystem of packages for specialized analyses. Python has become increasingly popular due to its versatility and strong libraries for data analysis (pandas, NumPy, SciPy) and machine learning (scikit-learn, TensorFlow).', fr: 'R et Python sont les langages de programmation les plus utilisés aujourd\'hui en statistiques appliquées. R est spécialement conçu pour le calcul statistique et dispose d\'un vaste écosystème de packages pour des analyses spécialisées. Python est devenu de plus en plus populaire en raison de sa polyvalence et de ses bibliothèques puissantes pour l\'analyse de données (pandas, NumPy, SciPy) et l\'apprentissage automatique (scikit-learn, TensorFlow).', rw: 'R na Python ni zo ndimi za porogaramu zikoreshwa cyane mu mibare idasanzwe muri iki gihe. R yagenewe by\'umwihariko kubara imibare kandi ifite urusobe runini rwa porogaramu zo gusesengura byihariye. Python yamenyekanye cyane kubera ubushobozi bwayo bwinshi n\'ibitabo byayo bikomeye byo gsesengura amakuru (pandas, NumPy, SciPy) n\'imashini yigisha (scikit-learn, TensorFlow).' },
  'data.faq.q3': { en: 'How is applied statistics different from data science?', fr: 'En quoi les statistiques appliquées sont-elles différentes de la science des données ?', rw: 'Ni gute imibare idasanzwe itandukanye na siyanse y\'amakuru?' },
  'data.faq.a3': { en: 'Applied statistics is a core component of data science, but data science is broader and includes elements of computer science, machine learning, and data engineering. Applied statistics emphasizes rigorous inference, uncertainty quantification, and experimental design, while data science often focuses more on prediction, automation, and working with large-scale data systems.', fr: 'Les statistiques appliquées sont un élément central de la science des données, mais la science des données est plus large et comprend des éléments d\'informatique, d\'apprentissage automatique et d\'ingénierie des données. Les statistiques appliquées mettent l\'accent sur l\'inférence rigoureuse, la quantification de l\'incertitude et la conception expérimentale, tandis que la science des données se concentre souvent davantage sur la prédiction, l\'automatisation et le travail avec des systèmes de données à grande échelle.', rw: 'Imibare idasanzwe ni igice cy\'ingenzi cya siyanse y\'amakuru, ariko siyanse y\'amakuru ni ngari kandi ikubiyemo ibice bya siyanse ya mudasobwa, imashini yigisha, n\'ubwubatsi bw\'amakuru. Imibare idasanzwe ishimangira imyanzuro ikaze, kumenya ukutamenya, n\'igishushanyo mbonera cy\'igeragezwa, mu gihe siyanse y\'amakuru ikunze kwibanda cyane ku guhanura, kwikora, no gukorana na gahunda nini z\'amakuru.' },
  'data.career.stat1.label': { en: 'Growth in data-related jobs (2020-2030)', fr: 'Croissance des emplois liés aux données (2020-2030)', rw: 'Ukwiyongera kw\'akazi gafitanye isano n\'amakuru (2020-2030)' },
  'data.career.stat2.label': { en: 'Average salary for statisticians (US Bureau of Labor Statistics)', fr: 'Salaire moyen des statisticiens (Bureau américain des statistiques du travail)', rw: 'Umushahara mpuzandengo w\'abahanga mu mibare (Ikigo cy\'Amerika gishinzwe imibare y\'umurimo)' },
  'data.career.stat3.label': { en: 'Projected growth for statisticians (2020-2030, much faster than average)', fr: 'Croissance projetée pour les statisticiens (2020-2030, beaucoup plus rapide que la moyenne)', rw: 'Ukwiyongera guteganijwe ku bahanga mu mibare (2020-2030, byihuse cyane kurusha impuzandengo)' },
  'data.career.job1': { en: 'Data Analyst', fr: 'Analyste de données', rw: 'Umusesenguzi w\'Amakuru' },
  'data.career.job2': { en: 'Biostatistician', fr: 'Biostatisticien', rw: 'Umuhanga mu Mibare y\'ibinyabuzima' },
  'data.career.job3': { en: 'Statistical Consultant', fr: 'Consultant en statistiques', rw: 'Umujyanama mu Mibare' },
  'data.career.job4': { en: 'Quantitative Analyst', fr: 'Analyste quantitatif', rw: 'Umusesenguzi w\'ibipimo' },
  'data.career.job5': { en: 'Research Scientist', fr: 'Chercheur scientifique', rw: 'Umuhanga mu Bushakashatsi' },
  'data.career.job6': { en: 'Statistical Programmer', fr: 'Programmeur statistique', rw: 'Umuhanga mu Gukora Porogaramu z\'Imibare' },
  'data.career.job7': { en: 'Data Scientist', fr: 'Scientifique des données', rw: 'Umuhanga mu Siyanse y\'Amakuru' },
  'data.career.job8': { en: 'Epidemiologist', fr: 'Épidémiologiste', rw: 'Umuhanga mu Ndwara z\'Ibyorezo' },
  'data.career.job9': { en: 'Market Research Analyst', fr: 'Analyste de recherche de marché', rw: 'Umusesenguzi w\'Ubushakashatsi bw\'Isoko' },
  'data.career.job10': { en: 'Quality Assurance Analyst', fr: 'Analyste de l\'assurance qualité', rw: 'Umusesenguzi ushinzwe Igenzura ry\'Ubuziranenge' },
  'data.footer.contact1': { en: 'info@appliedstats.org', fr: 'info@appliedstats.org', rw: 'info@appliedstats.org' },
  'data.footer.contact2': { en: '+1 (555) 123-4567', fr: '+1 (555) 123-4567', rw: '+1 (555) 123-4567' },
  'data.footer.contact3': { en: '123 Data Street, Analytics City', fr: '123 Data Street, Analytics City', rw: '123 Data Street, Analytics City' },

};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, replacements?: {[key: string]: string}) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string, replacements: {[key: string]: string} = {}): string => {
    let translation = translations[key]?.[language] || key;
    Object.keys(replacements).forEach(rKey => {
      translation = translation.replace(`{${rKey}}`, replacements[rKey]);
    });
    return translation;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
