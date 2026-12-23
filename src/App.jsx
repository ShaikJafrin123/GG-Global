import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import Layout from './components/Layout';
import { LetsTalkProvider } from './components/LetsTalkModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import WorkforceSolutionsPage from './pages/WorkforceSolutionsPage';
import DomainOperationsPage from './pages/DomainOperationsPage';
import MarketingSolutionsPage from './pages/MarketingSolutionsPage';
import FinancialSolutionsPage from './pages/FinancialSolutionsPage';
import HowWeWorkPage from './pages/HowWeWorkPage';
import InsightsPage from './pages/InsightsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <LetsTalkProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route
                path="/workforce-solutions"
                element={<WorkforceSolutionsPage />}
              />
              <Route
                path="/domain-operations"
                element={<DomainOperationsPage />}
              />
              <Route
                path="/marketing-solutions"
                element={<MarketingSolutionsPage />}
              />
              <Route
                path="/financial-solutions"
                element={<FinancialSolutionsPage />}
              />
              <Route path="/how-we-work" element={<HowWeWorkPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </LetsTalkProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
