import React from "react";

const Header = () => (
  <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
    <tr>
      <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-700">
        Tasks
      </th>
      <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-700">
        Assigned To
      </th>
    </tr>
  </thead>
);

export default Header;
