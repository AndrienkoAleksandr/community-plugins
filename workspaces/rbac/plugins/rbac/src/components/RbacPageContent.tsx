/*
 * Copyright 2026 The Backstage Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { FocusEvent } from 'react';
import { useSearchParams } from 'react-router-dom';

import { type Key, Tab, TabList, TabPanel, Tabs } from '@backstage/ui';

import { useTranslation } from '../hooks/useTranslation';
import { AccessCheck } from './AccessCheck/AccessCheck';
import { PermissionsMatrix } from './PermissionsMatrix/PermissionsMatrix';
import { RolesList } from './RolesList/RolesList';

const VIEW_PARAM = 'view';
const ROLES_VIEW = 'roles';
const PERMISSIONS_VIEW = 'permissions';
const ACCESS_CHECK_VIEW = 'access-check';

/**
 * Switches between the roles list, the read-only permissions matrix and the
 * access checker. The selected view lives in the URL so it survives
 * navigating to a role and back.
 */
export const RbacPageContent = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const viewParam = searchParams.get(VIEW_PARAM);
  const selectedView =
    viewParam === PERMISSIONS_VIEW || viewParam === ACCESS_CHECK_VIEW
      ? viewParam
      : ROLES_VIEW;

  // Material-UI components (e.g. Select in TablePagination) mutate synthetic blur
  // events by replacing event.target with { value, name }, which is not a DOM Node.
  // When such an event bubbles up to @backstage/ui Tabs (React Aria useFocusWithin),
  // React Aria calls node.contains(event.target), causing TypeError: parameter 1 is not of type 'Node'.
  // Stopping propagation of non-Node blur events in the bubble phase prevents this crash.
  const handleBlur = (e: FocusEvent) => {
    if (
      (e.target && !(e.target instanceof Node)) ||
      (e.relatedTarget && !(e.relatedTarget instanceof Node))
    ) {
      e.stopPropagation();
    }
  };

  const handleSelectionChange = (key: Key) => {
    setSearchParams(
      params => {
        if (key === ROLES_VIEW) {
          params.delete(VIEW_PARAM);
        } else {
          params.set(VIEW_PARAM, String(key));
        }
        return params;
      },
      { replace: true },
    );
  };

  return (
    <Tabs selectedKey={selectedView} onSelectionChange={handleSelectionChange}>
      <TabList aria-label={t('permissionsMatrix.tabs.label')}>
        <Tab id={ROLES_VIEW}>{t('permissionsMatrix.tabs.roles')}</Tab>
        <Tab id={PERMISSIONS_VIEW}>
          {t('permissionsMatrix.tabs.permissionsByPlugin')}
        </Tab>
        <Tab id={ACCESS_CHECK_VIEW}>{t('accessCheck.tab')}</Tab>
      </TabList>
      <TabPanel id={ROLES_VIEW}>
        <div onBlur={handleBlur}>
          <RolesList />
        </div>
      </TabPanel>
      <TabPanel id={PERMISSIONS_VIEW}>
        <div onBlur={handleBlur}>
          <PermissionsMatrix />
        </div>
      </TabPanel>
      <TabPanel id={ACCESS_CHECK_VIEW}>
        <div onBlur={handleBlur}>
          <AccessCheck />
        </div>
      </TabPanel>
    </Tabs>
  );
};
