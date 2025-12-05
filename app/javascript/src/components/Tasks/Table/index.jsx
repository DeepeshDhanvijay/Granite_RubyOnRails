import React from "react";

import Header from "./Header";
import Row from "./Row";

const Table = ({ data }) => (
  <div className="glass-card overflow-hidden">
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <Header />
        <Row data={data} />
      </table>
    </div>
  </div>
);

export default Table;
