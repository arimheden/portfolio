"use client";

export default function Header() {
  return (          
      <div className="row p-5 mt-5 text-left bg-image flush jumbotron text-white">
        <div className="col-2"></div>
        <div className="col">
          <div className="container">
            <h1 className="display-2 maintitle">Andreas Rimheden</h1>
            <p><a href="https://arimheden.github.io/cv/" className="btn btn-dark">Mitt CV</a></p>
          </div>
        </div>
        <div className="col-2"></div>
      </div>
  );
}      