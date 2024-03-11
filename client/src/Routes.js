/* eslint-disable import/no-named-as-default */
import React from "react";
// import PropTypes from 'prop-types';
import { Routes, Route } from "react-router-dom";
import routes from "./constants/routes.json";
import Home from "./containers/Home";
import About from "./containers/About";
import Contact from "./containers/Contact";
import NotFound from "./containers/pageNotFound";
import SearchResult from "./containers/search_result";
import Results from "./containers/results";
import Template from "./containers/template";
import Login from "./containers/login";
function AppRouter() {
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
}

AppRouter.propTypes = {};

export default AppRouter;
