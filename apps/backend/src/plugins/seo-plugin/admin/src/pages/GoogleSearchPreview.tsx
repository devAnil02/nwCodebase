import React, { useState } from 'react';
import { Box, Typography, Button, Toggle } from '@strapi/design-system';
import { TextInput, Textarea } from '@strapi/design-system';
import { Flex } from '@strapi/design-system';

export default function GoogleSearchPreview() {
  const [url, setUrl] = useState('https://www.pharmahopers.com');
  const [metaTitle, setMetaTitle] = useState(
    'PharmaHopers - Pharmaceutical B2B Marketplace & Pharma Directory'
  );
  const [metaDescription, setMetaDescription] = useState(
    'PharmaHopers is a complete B2B Pharmaceutical marketplace in India where you can find top-rated Pharma companies in India who are dealing in PCD Pharma ...'
  );
  const [showRating, setShowRating] = useState(true);

  return (
    <Box padding={8}>
      <Typography variant="alpha">Google search result preview</Typography>
      <Typography tag={'p'} style={{ margin: '0 0 1rem 0' }}>
        Edit your metas for the preview.
      </Typography>

      <Flex style={{ justifyContent: 'center' }}>
        <Box
          paddingTop={4}
          style={{
            border: '1px solid lightgray',
            padding: '1rem',
            borderRadius: '8px',
            maxWidth: 700,
          }}
        >
          <Typography variant="beta" style={{ color: '#1a0dab' }}>
            {metaTitle}
          </Typography>
          <Typography tag={'p'} style={{ color: '#006621', margin: '0.5rem 0' }}>
            {url}
          </Typography>
          <Typography tag={'p'} style={{ color: '#545454' }}>
            {metaDescription.substring(0, 200)}...
          </Typography>
          {showRating && (
            <Typography tag={'p'} style={{ color: '#ff9900' }}>
              ★★★★☆ , 115 reviews
            </Typography>
          )}
        </Box>
      </Flex>

      <Box paddingTop={4}>
        <Typography tag={'p'} style={{ margin: '0 0 0.5rem 0', color: 'gray' }}>
          Enter url
        </Typography>
        <TextInput
          type="url"
          placeholder="Enter url"
          value={url}
          onChange={(e: any) => setUrl(e.target.value)}
        />

        <Typography tag={'p'} style={{ margin: '1rem 0 0.5rem 0', color: 'gray' }}>
          Enter meta title
        </Typography>
        <TextInput
          placeholder="Enter meta title"
          value={metaTitle}
          onChange={(e: any) => setMetaTitle(e.target.value)}
        />

        <Typography tag={'p'} style={{ margin: '1rem 0 0.5rem 0', color: 'gray' }}>
          Enter meta description
        </Typography>
        <Textarea
          placeholder="Enter meta description"
          value={metaDescription}
          onChange={(e: any) => setMetaDescription(e.target.value)}
        />

        <Typography tag={'p'} style={{ margin: '1rem 0 0.5rem 0', color: 'gray' }}>
          Rating
        </Typography>
        <Toggle
          onLabel="Show Rating"
          offLabel="Hide Rating"
          checked={showRating}
          onChange={() => setShowRating(!showRating)}
        />
      </Box>
    </Box>
  );
}
