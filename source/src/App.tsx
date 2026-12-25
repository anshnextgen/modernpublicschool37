import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { SiteLayout } from './components/layout/SiteLayout'
import { HomePage } from './pages/HomePage'
import { AdmissionPage } from './pages/AdmissionPage'
import { ContactPage } from './pages/ContactPage'
import {
  OurStrengthPage,
  OrganisationalStructurePage,
  FacultyPage,
  EvaluationPage,
  ResultsPage,
  AchievementsPage,
  StudentsPage,
  LegacyPage,
} from './pages/StrengthPages'
import {
  AtSchoolPage,
  BookListPage,
  AdminBlockPage,
  BuildingPremisesPage,
  PrePrimaryPage,
  LabsLibraryPage,
  GamesSportsPage,
  ConveyancePage,
  GalleryPage,
} from './pages/AtSchoolPages'
import {
  MandatoryDisclosureHubPage,
  GeneralInfoPage,
  DocumentsInfoPage,
  ResultsAcademicsPage,
  StaffTeachingPage,
  SchoolInfrastructurePage,
  AppendixIXPage,
  HomeworkPage,
  TransferCertificatePage,
  PrivacyPolicyPage,
  TermsConditionsPage,
} from './pages/DisclosureAndUtilityPages'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <SiteLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />

            {/* Our Strength */}
            <Route path="/our-strength" element={<OurStrengthPage />} />
            <Route path="/organisational-structure" element={<OrganisationalStructurePage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/evaluation-and-assessment" element={<EvaluationPage />} />
            <Route path="/result" element={<ResultsPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/legacy" element={<LegacyPage />} />

            {/* At School */}
            <Route path="/at-school" element={<AtSchoolPage />} />
            <Route path="/book-list" element={<BookListPage />} />
            <Route path="/administrative-block" element={<AdminBlockPage />} />
            <Route path="/school-building" element={<BuildingPremisesPage />} />
            <Route path="/pre-primary-wing" element={<PrePrimaryPage />} />
            <Route path="/labs-and-library" element={<LabsLibraryPage />} />
            <Route path="/games-and-sports" element={<GamesSportsPage />} />
            <Route path="/school-conveyance" element={<ConveyancePage />} />
            <Route path="/gallery" element={<GalleryPage />} />

            {/* Admissions, Homework, Contact */}
            <Route path="/admission" element={<AdmissionPage />} />
            <Route path="/homework" element={<HomeworkPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Mandatory Public Disclosure (CBSE) */}
            <Route path="/mandatory-public-disclosure" element={<MandatoryDisclosureHubPage />} />
            <Route path="/disclosure/general-information" element={<GeneralInfoPage />} />
            <Route path="/disclosure/documents-and-information" element={<DocumentsInfoPage />} />
            <Route path="/disclosure/results-and-academics" element={<ResultsAcademicsPage />} />
            <Route path="/disclosure/staff-teaching" element={<StaffTeachingPage />} />
            <Route path="/disclosure/school-infrastructure" element={<SchoolInfrastructurePage />} />
            <Route path="/disclosure/appendix-ix-cbse" element={<AppendixIXPage />} />

            {/* Utility & Legal */}
            <Route path="/transfer-certificate" element={<TransferCertificatePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-conditions" element={<TermsConditionsPage />} />
            <Route path="/terms-and-conditions" element={<Navigate to="/terms-conditions" replace />} />

            {/* Legacy /page/* URL redirects so old bookmarks keep working */}
            <Route path="/page/ourstrength" element={<Navigate to="/our-strength" replace />} />
            <Route path="/page/theorganisationalstructure" element={<Navigate to="/organisational-structure" replace />} />
            <Route path="/page/faculty" element={<Navigate to="/faculty" replace />} />
            <Route path="/page/facultydetails" element={<Navigate to="/faculty" replace />} />
            <Route path="/page/evaluationandassessment" element={<Navigate to="/evaluation-and-assessment" replace />} />
            <Route path="/page/result" element={<Navigate to="/result" replace />} />
            <Route path="/page/scholasticandcoscholasticachievements" element={<Navigate to="/achievements" replace />} />
            <Route path="/page/student" element={<Navigate to="/students" replace />} />
            <Route path="/page/atschool" element={<Navigate to="/at-school" replace />} />
            <Route path="/page/book-list" element={<Navigate to="/book-list" replace />} />
            <Route path="/page/adminstrativeblock" element={<Navigate to="/administrative-block" replace />} />
            <Route path="/page/schoolbuildingandpremises" element={<Navigate to="/school-building" replace />} />
            <Route path="/page/preprimarywing" element={<Navigate to="/pre-primary-wing" replace />} />
            <Route path="/page/labsandlibrary" element={<Navigate to="/labs-and-library" replace />} />
            <Route path="/page/gamesandsports" element={<Navigate to="/games-and-sports" replace />} />
            <Route path="/page/schoolconveyance" element={<Navigate to="/school-conveyance" replace />} />
            <Route path="/page/admission" element={<Navigate to="/admission" replace />} />
            <Route path="/page/homework" element={<Navigate to="/homework" replace />} />
            <Route path="/page/contact" element={<Navigate to="/contact" replace />} />
            <Route path="/page/mandatory-public-disclosure" element={<Navigate to="/mandatory-public-disclosure" replace />} />
            <Route path="/page/generalinformation" element={<Navigate to="/disclosure/general-information" replace />} />
            <Route path="/page/documents-and-information" element={<Navigate to="/disclosure/documents-and-information" replace />} />
            <Route path="/page/results-and-academics" element={<Navigate to="/disclosure/results-and-academics" replace />} />
            <Route path="/page/staffteaching" element={<Navigate to="/disclosure/staff-teaching" replace />} />
            <Route path="/page/school-infrastructure" element={<Navigate to="/disclosure/school-infrastructure" replace />} />
            <Route path="/page/appendix-ix-cbse" element={<Navigate to="/disclosure/appendix-ix-cbse" replace />} />
            <Route path="/page/transfercertificate" element={<Navigate to="/transfer-certificate" replace />} />
            <Route path="/page/privacy-policy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/page/terms-conditions" element={<Navigate to="/terms-conditions" replace />} />
            <Route path="/page/45-years-of-excellence-in-education" element={<Navigate to="/legacy" replace />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SiteLayout>
      </HashRouter>
    </MotionConfig>
  )
}

export default App
