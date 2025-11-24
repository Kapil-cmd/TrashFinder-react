import React, { useState, useEffect } from 'react';
import styles from '../Role/Role.module.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CDropdown, CDropdownItem, CDropdownMenu, CDropdownToggle } from '@coreui/react'
import '@coreui/coreui/dist/css/coreui.min.css';

function Role() {
  const [currentPage, setCurrentPage] = useState(1);
  const [roleList, setRoleList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Role";
    getRoleList();
  }, []);

  async function getRoleList() {
    try {
      const response = await axios.get(
        "https://localhost:44335/apiv1/UserRole/RoleList"
      );

      console.log("Response Data:", response.data.data);

      const cleanData = Array.isArray(response.data.data)
        ? response.data.data
        : [];

      setRoleList(cleanData);

    } catch (err) {
      console.error("Error Fetching List:", err);
    }
  }

  useEffect(() => {
    console.log("Updated roleList:", roleList);
  }, [roleList]);


  function handlePaginationIncrease() {
    setCurrentPage(prev => prev + 1);
  }

  function handlePaginationDecrease() {
    setCurrentPage(prev => Math.max(1, prev - 1));
  }

  function handleAdd() {
    navigate("/Role/addRole");
  }
function handleView(roleId) {
  navigate(`/role/view/${roleId}`);
}

function handleUpdate(roleId) {
  navigate(`/role/update/${roleId}`);
}

function handleAssign(roleId) {
  navigate(`/role/rolePermission/${roleId}`);
}
  return (
    <div className={styles.main}>

      <div className={styles.add}>
        <button onClick={handleAdd}>Add Role</button>
      </div>

      <div className={styles.filter}>
        <label>Role Name</label>
        <input type="text" aria-label="roleName" />
        <button type="submit">Search</button>
      </div>

      <div className={styles.table}>
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Created By</th>
              <th>Created DateTime</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {roleList.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No Role Found!!!
                </td>
              </tr>
            ) : (
              roleList.map((role, index) => (
                <tr key={role.roleId || index}>
                  <td>{index + 1}</td>
                  <td>{role.roleName}</td>
                  <td>{role.createdBy}</td>
                  <td>{role.createdDateTime}</td>
            <td>
  <CDropdown variant="btn-group">
    <CDropdownToggle color="warning">Actions</CDropdownToggle>
    <CDropdownMenu>
      <CDropdownItem onClick={() => handleView(role.roleId)}>
        View Details
      </CDropdownItem>

      <CDropdownItem onClick={() => handleUpdate(role.roleId)}>
        Update Role
      </CDropdownItem>

      <CDropdownItem onClick={() => handleAssign(role.roleId)}>
        Assign Permission
      </CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <button
          onClick={handlePaginationDecrease}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span>Page {currentPage}</span>

        <button onClick={handlePaginationIncrease}>Next</button>
      </div>

    </div>
  );
}

export default Role;
