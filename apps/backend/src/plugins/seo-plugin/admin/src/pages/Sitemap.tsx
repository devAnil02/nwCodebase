import React, { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@strapi/design-system';
import { Textarea } from '../components/StyledComponents';
import { useSeoData } from '../components/SeoContext';
import { fetchData, sendFileData } from '../utils/utils';
import { Alert } from '@strapi/design-system';
import { Flex } from '@strapi/design-system';

const SitemapPage = () => {
  const robotsContentRef = React.useRef<HTMLTextAreaElement>(null);
  const { public_folder_location, backendURL } = useSeoData();
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    async function fetchFileContent() {
      const response = await fetchData(public_folder_location + '/seo?fileName=sitemap.xml');

      const { success, fileContent } = response;
      if (success && robotsContentRef.current) {
        robotsContentRef.current.value = fileContent;
      }
    }

    if (public_folder_location) {
      fetchFileContent();
    }
  }, [public_folder_location]);

  const sendData = async () => {
    if (!robotsContentRef.current?.value) {
      alert('Please enter some content');
      return;
    }

    await sendFileData({
      url: public_folder_location + '/seo',
      fileName: 'sitemap.xml',
      fileContent: robotsContentRef.current.value,
    });

    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000); // Hide alert after 3 seconds
  };

  const generateSiteMap = async () => {
    console.log(backendURL);
    const response = await fetch(backendURL + '/api/seo-plugin/sitemap');
    const xmlString = await response.json();
    if (response && robotsContentRef.current) {
      robotsContentRef.current.value = xmlString.sitemap;
    }

    // ** Generate sitemap.xml content and save it to the server
    await sendData();
  };

  return (
    <Box padding={8}>
      <Typography variant="alpha">Sitemap.xml Configuration</Typography>
      <Box paddingTop={4} style={{ height: 'auto' }}>
        <Typography tag={'p'} style={{ margin: '0 0 1rem 0' }}>
          Manage your sitemap settings here.
        </Typography>

        <Textarea placeholder="Enter sitemap.xml content" ref={robotsContentRef} />

        {showAlert && (
          <Box position="fixed" top="16px" right="16px">
            <Alert closeLabel="Close" variant="success">
              Saved
            </Alert>
          </Box>
        )}

        <Flex gap={2}>
          <Button
            variant={'tertiary'}
            style={{ marginTop: '8px', display: 'block' }}
            onClick={generateSiteMap}
          >
            Generate Sitemap
          </Button>
          <Button
            style={{ marginTop: '8px', display: 'block' }}
            onClick={sendData} // Directly reference the function
          >
            Save
          </Button>
        </Flex>
      </Box>
    </Box>
  );
};

export { SitemapPage };
