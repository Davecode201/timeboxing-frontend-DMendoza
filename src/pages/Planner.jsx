import { Link } from "react-router-dom";

export default function Planner() {
  const hours = [5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  return (
    <div className="page">
      <div className="plannerSheet">
        <header className="sheetHeader">
          <div className="sheetTitleWrap">
            <h1 className="sheetTitle">Daily Timeboxing</h1>
            <p className="sheetSubtitle">Planner</p>
          </div>

          <div className="sheetHeaderRight">
            <div className="dateField">
              <span className="dateLabel">Date:</span>
              <div className="dateLine" />
            </div>

            <Link to="/dashboard" className="btnPrimary">
              Volver al dashboard
            </Link>
          </div>
        </header>

        <div className="sheetGrid">

          <section className="timeTableCard">
            <div className="timeHead">
              <div className="timeHeadSpacer" />
              <div className="timeHeadCol">:00</div>
              <div className="timeHeadCol">:30</div>
            </div>

            <div className="timeBody">
              {hours.map((h, i) => (
                <div key={`${h}-${i}`} className="timeRow">
                  <div className="timeHour">{h}</div>
                  <input className="timeCell" placeholder="" />
                  <input className="timeCell" placeholder="" />
                </div>
              ))}
            </div>
          </section>

          <aside className="rightPanel">
            <section className="panelCard">
              <h2 className="panelTitle">Top Priorities</h2>
              <div className="priorities">
                <input className="lineInput" placeholder="" />
                <input className="lineInput" placeholder="" />
                <input className="lineInput" placeholder="" />
              </div>
            </section>

            <section className="panelCard panelDump">
              <h2 className="panelTitle">Brain Dump</h2>
              <textarea className="dumpArea" placeholder="" />
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}