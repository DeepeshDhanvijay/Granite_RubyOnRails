import React from "react";

import { Tooltip } from "components/commons";
import PropTypes from "prop-types";

const Row = ({ data }) => (
  <tbody className="divide-y divide-gray-100 bg-white/50">
    {data.map(rowData => (
      <tr
        className="transition-colors duration-150 hover:bg-primary-50/50"
        key={rowData.id}
      >
        <td className="px-6 py-4 text-sm font-medium text-gray-900">
          <Tooltip tooltipContent={rowData.title}>
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-primary-500" />
              <span className="capitalize">{rowData.title}</span>
            </div>
          </Tooltip>
        </td>
      </tr>
    ))}
  </tbody>
);

Row.propTypes = {
  data: PropTypes.array.isRequired,
};

export default Row;
