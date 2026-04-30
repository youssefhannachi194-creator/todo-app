import React from 'react'
import { Dropdown, DropdownHeader } from 'react-bootstrap';

const FilterTasks = () => {
  return (
    <Dropdown>
    
      <Dropdown.Toggle variant="outline-dark" id="dropdown-basic">
        All
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">All</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Done</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Undone</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
  

export default FilterTasks