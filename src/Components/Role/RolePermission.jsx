import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../../AuthContext';
import styles from '../Role/AssignPermission.module.css';

function RolePermission() {
  const { authData } = useContext(AuthContext);
  const { roleId } = useParams();

  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');
  const [userPermissions, setUserPermissions] = useState([]);
  const [rolePermissions, setRolePermissions] = useState([]);
  const [checkedPermissions, setCheckedPermissions] = useState(new Set());
  const [initialCheckedPermissions, setInitialCheckedPermissions] = useState(new Set());

  useEffect(() => {
    document.title = "Assign/Remove Permission";

    const name = authData?.userName || '';
    const id = authData?.userId || 1044;

    setUserName(name);
    setUserId(id);

    fetchUserPermissions(id);

    if (roleId) fetchRolePermissions(roleId);
  }, [authData, roleId]);

  async function fetchUserPermissions(id) {
    try {
      const response = await fetch(`https://localhost:44335/apiv1/UserRole/GetUserPermission?userId=${id}`);
      const data = await response.json();
      const cleanData = Array.isArray(data?.data?.permissionList) ? data.data.permissionList : [];
      setUserPermissions(cleanData);
    } catch (error) {
      console.error("Error fetching user permissions:", error);
    }
  }

  async function fetchRolePermissions(id) {
    try {
      const response = await fetch(`https://localhost:44335/apiv1/UserRole/GetRolePermission?roleId=${id}`);
      const data = await response.json();
      const cleanData = Array.isArray(data?.data?.permissionList) ? data.data.permissionList : [];
      setRolePermissions(cleanData);

      // Initialize checked permissions
      const initialChecked = new Set(cleanData.map(p => p.permissionId));
      setCheckedPermissions(new Set(initialChecked));
      setInitialCheckedPermissions(new Set(initialChecked));
    } catch (error) {
      console.error("Error fetching role permissions:", error);
    }
  }

  // Only called when an initially checked permission is unchecked
  function checkedPermission(permissionId) {
    console.log("Unassigning permission:", permissionId);
    // Call API here to unassign immediately if needed
  }

  function handleCheckboxClick(permissionId) {
    const newChecked = new Set(checkedPermissions);

    if (newChecked.has(permissionId)) {
      // Currently checked → will be unchecked
      newChecked.delete(permissionId);

      // Call checkedPermission only if it was initially checked
      if (initialCheckedPermissions.has(permissionId)) {
        checkedPermission(permissionId);
      }
    } else {
      // Currently unchecked → will be checked
      newChecked.add(permissionId);
    }

    setCheckedPermissions(newChecked);
  }

  function handleSubmit() {
    const permissionsToAssign = Array.from(checkedPermissions);
    console.log("Permissions to assign:", permissionsToAssign);
  }

  function handleClear() {
    setCheckedPermissions(new Set(initialCheckedPermissions));
  }
function togglePermission(permissionId, shouldCheck) {
  const newChecked = new Set(checkedPermissions);

  if (shouldCheck) {
    newChecked.add(permissionId);
  } else {
    newChecked.delete(permissionId);

    if (initialCheckedPermissions.has(permissionId)) {
      checkedPermission(permissionId);
    }
  }

  setCheckedPermissions(newChecked);
}

  return (
<div className={styles.head}>
  <h2>Role Permissions</h2>
  <label>Select All:</label>
  <input type="checkbox" />

  <div className={styles.permissionGrid}>
    {userPermissions.length === 0 ? (
      <p>No permissions assigned to this user.</p>
    ) : (
      Object.entries(
        userPermissions.reduce((acc, perm) => {
          if (!acc[perm.controllerName]) acc[perm.controllerName] = [];
          acc[perm.controllerName].push(perm);
          return acc;
        }, {})
      ).map(([controller, perms]) => (
        <div key={controller} className={styles.permissionGroup}>
          <h4>{controller}</h4>
          <div className={styles.cardGrid}>
            {perms.map((perm) => {
              const isChecked = rolePermissions.some(
                (rolePerm) => rolePerm.permissionId === perm.permissionId
              );

              const handleCheckboxChange = () => {
                togglePermission(perm.permissionId, !isChecked);
              };

              return (
                <div key={perm.permissionId} className={styles.checkboxWrapper59}>
                  <div className={styles.labelText}>{perm.permissionName}</div>
                  <div className={styles.actionName}>({perm.actionName})</div>
                  <label className={styles.switch}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={handleCheckboxChange}
                    />
                    <span className={styles.slider}></span>
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      ))
    )}
  </div>
  <button type="submit" onClick={handleSubmit()}>Submit</button>
  <button type="button">Clear</button>
</div>

  );
}

export default RolePermission;
