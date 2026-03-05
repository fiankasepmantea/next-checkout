'use client';

import { useEffect } from "react";

declare global {
  interface Window {
    Chart: any;
  }
}

export default function Home() {

  useEffect(() => {
    // Activate feather icons
    // @ts-ignore
    if (window.feather) window.feather.replace();

    // Activate Chart.js
    // @ts-ignore
    if (window.Chart) {
      new window.Chart(document.getElementById("myChart"), {
        type: "line",
        data: {
          labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          datasets: [
            {
              data: [10, 20, 15, 30, 25, 40, 35],
            },
          ],
        },
      });
    }
  }, []);

  return (
    <>
      {/* ✅ NAVBAR */}
      <header className="navbar navbar-dark sticky-top bg-dark flex-md-nowrap p-0 shadow">
        <a className="navbar-brand col-md-3 col-lg-2 me-0 px-3" href="#">
          Company name
        </a>
        <button
          className="navbar-toggler position-absolute d-md-none collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sidebarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <input
          className="form-control form-control-dark w-100"
          type="text"
          placeholder="Search"
        />
        <div className="navbar-nav">
          <div className="nav-item text-nowrap">
            <a className="nav-link px-3" href="#">Sign out</a>
          </div>
        </div>
      </header>

      {/* ✅ LAYOUT */}
      <div className="container-fluid">
        <div className="row">

          {/* ✅ SIDEBAR */}
          <nav id="sidebarMenu" className="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse">
            <div className="position-sticky sidebar-sticky pt-3">
              <ul className="nav flex-column">
                <li className="nav-item">
                  <a className="nav-link active" href="#">
                    <span data-feather="home"></span>
                    Dashboard
                  </a>
                </li>
              </ul>
            </div>
          </nav>

          {/* ✅ CONTENT */}
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">Dashboard</h1>
            </div>

            <canvas id="myChart" className="my-4 w-100" height="380"></canvas>

            <h2>Section title</h2>
            <div className="table-responsive">
              <table className="table table-striped table-sm">
                <tbody>
                  <tr><td>1,001</td><td>random</td></tr>
                </tbody>
              </table>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
