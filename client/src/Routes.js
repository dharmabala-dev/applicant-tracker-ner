/* eslint-disable import/no-named-as-default */
import React, { useEffect, useState } from "react";
// import PropTypes from 'prop-types';
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import routes from "./constants/routes.json";
import Home from "./containers/Home";
import About from "./containers/About";
import Contact from "./containers/Contact";
import NotFound from "./containers/pageNotFound";
import SearchResult from "./containers/search_result";
import Template from "./containers/template";
import Results from "./containers/results";
import Login from "./containers/login";
import { useMsal } from "@azure/msal-react";

function AppRouter() {
  const location = useLocation();
  const pathname = location?.pathname;
  const navigate = useNavigate();
  const { instance } = useMsal();

<<<<<<< HEAD
    const location = useLocation();
    const pathname = location?.pathname;
    const navigate = useNavigate();
    const { instance } = useMsal();
    const [name, setname] = useState();

    useEffect(() => {
        if (instance) {
            const activeAccount = instance.getActiveAccount();
            if (activeAccount) {
                setname(activeAccount.name)
                navigate(pathname)
            } else {
                navigate(routes?.LOGIN)
            }
        }
    }, [pathname]);

    return (
        <Routes>
            <Route exact path={routes?.HOME} element={
                <Template screen={<Home />} title={`Welcome Back ${name}`} />
            } />
            <Route exact path={routes?.ABOUT} element={
                <Template screen={<About />} title={`About`} />
            } />
            <Route exact path={routes?.CONTACT} element={
                <Template screen={<Contact />} title={`Contact`} />
            } />
            <Route exact path={routes?.SEARCHRESULT} element={
                <Template screen={<SearchResult />} title={`Search Result`} />
            } />
            <Route exact path={routes?.LOGIN} element={
                <Login />
            } />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
=======
  useEffect(() => {
    if (instance) {
      const activeAccount = instance.getActiveAccount();
      if (activeAccount) {
        navigate(pathname);
      } else {
        navigate(routes?.LOGIN);
      }
    }
  }, [pathname]);

  return (
    <Routes>
      <Route
        exact
        path={routes?.DEFAULT}
        element={<Template screen={<Home />} title={`Welcome Back`} />}
      />
      <Route
        exact
        path={routes?.HOME}
        element={<Template screen={<Home />} title={`Welcome Back`} />}
      />
      <Route
        exact
        path={routes?.ABOUT}
        element={<Template screen={<About />} title={`About`} />}
      />
      <Route
        exact
        path={routes?.CONTACT}
        element={<Template screen={<Contact />} title={`Contact`} />}
      />
      <Route
        exact
        path={routes?.SEARCHRESULT}
        element={<Template screen={<SearchResult />} title={`Search Result`} />}
      />
      <Route exact path={routes?.LOGIN} element={<Login />} />
      <Route
        exact
        path={routes?.RESULTS}
        element={<Template screen={<Results />} title={`Results`} />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
>>>>>>> 149b8bc960a1169904adbed6b9a62b24fe6c31e2
}

AppRouter.propTypes = {};

export default AppRouter;
