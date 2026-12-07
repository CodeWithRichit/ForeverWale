import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import FindMatches from './pages/FindMatches';
import PostDetails from './pages/PostDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Loading from './pages/Loading';

// The page is rebuilt when its web address changes, so the filters always match the address
// (for example after the Home page search, or after clicking "Find Matches" in the menu).
function FindMatchesRoute() {
  const { search } = useLocation();
  return <FindMatches key={search} />;
}

// Every page of the website. Pages inside <Layout> get the header and footer.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/find-matches" element={<FindMatchesRoute />} />
        <Route path="/post-your-details" element={<PostDetails />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<Home />} />
      </Route>
      <Route path="/loading" element={<Loading />} />
    </Routes>
  );
}
