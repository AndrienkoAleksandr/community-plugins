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
import { ReactNode } from 'react';

import { Container, Header, PluginHeader } from '@backstage/ui';

export type HeaderVariant = 'legacy' | 'bui';

export const RolePageLayout = ({
  headerVariant,
  title,
  children,
}: {
  headerVariant: HeaderVariant;
  title: string;
  children: ReactNode;
}) => {
  return (
    <>
      {headerVariant === 'bui' ? (
        <Header title={title} />
      ) : (
        <PluginHeader
          title={title}
          breadcrumbs={[
            { label: 'RBAC', href: '..' },
            { label: title, href: '' },
          ]}
        />
      )}
      <Container>{children}</Container>
    </>
  );
};
