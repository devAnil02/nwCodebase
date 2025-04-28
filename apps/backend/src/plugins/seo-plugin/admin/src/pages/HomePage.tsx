// HomePage.tsx
import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@strapi/design-system';
import { Flex } from '@strapi/design-system';
import { SubNav } from '@strapi/design-system';
import { SubNavHeader } from '@strapi/design-system';
import { SubNavSections } from '@strapi/design-system';
import { SubNavSection } from '@strapi/design-system';
import { SubNavLink } from '@strapi/design-system';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const HomePage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname.split('/').pop() || '';
  useEffect(() => {
    if (currentPath === 'seo-plugin') {
      navigate('/plugins/seo-plugin/google-analytics', { replace: true });
    }
  }, []);

  const sections = [
    {
      label: 'Analytics',
      items: [
        {
          id: 'google-analytics',
          label: 'Google Analytics',
          path: 'google-analytics',
        },
      ],
    },
    {
      label: 'SEO',
      items: [
        { id: 'sitemap', label: 'Sitemap.xml', path: 'sitemap' },
        { id: 'robots', label: 'Robots.txt', path: 'robots' },
      ],
    },
    {
      label: 'SERP Preview',
      items: [
        {
          id: 'google-search-preview',
          label: 'Google Search Preview',
          path: 'google-search-preview',
        },
      ],
    },
  ];

  return (
    <Flex>
      <Box
        style={{
          height: '100vh',
          borderRight: '1px solid #eaeaef',
          alignSelf: 'stretch',
        }}
      >
        <SubNav aria-label="SEO Plugin">
          <SubNavHeader label="SEO Sections" />
          <SubNavSections>
            {sections.map((section) => (
              <SubNavSection key={section.label} label={section.label}>
                {section.items.map((item) => {
                  return (
                    <SubNavLink
                      key={item.id}
                      href={`/plugins/seo-plugin/${item.path}`}
                      className={currentPath === item.path ? 'active' : ''}
                      onClick={(e: any) => {
                        e.preventDefault();
                        navigate(`/plugins/seo-plugin/${item.path}`);
                      }}
                    >
                      {item.label}
                    </SubNavLink>
                  );
                })}
              </SubNavSection>
            ))}
          </SubNavSections>
        </SubNav>
      </Box>
      <Box
        style={{
          flexGrow: 1,
          background: 'white',
          alignSelf: 'stretch',
        }}
      >
        <Outlet />
      </Box>
    </Flex>
  );
};

export { HomePage };
