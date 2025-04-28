import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, Alert } from '@strapi/design-system';
import { Textarea } from '../components/StyledComponents';
import { useSeoData } from '../components/SeoContext';
import { fetchData, sendFileData } from '../utils/utils';

const RobotsPage = () => {
  const robotsContentRef = React.useRef<HTMLTextAreaElement>(null);
  const { public_folder_location } = useSeoData();
  const [alertVisible, setAlertVisible] = useState(false);

  useEffect(() => {
    async function fetchFileContent() {
      const response = await fetchData(public_folder_location + '/seo?fileName=robots.txt');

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
      fileName: 'robots.txt',
      fileContent: robotsContentRef.current.value,
    });

    setAlertVisible(true);
    setTimeout(() => setAlertVisible(false), 3000);
  };

  return (
    <Box padding={8}>
      <Typography variant="alpha">Robots.txt Configuration</Typography>
      <Box paddingTop={4}>
        <Typography tag={'p'} style={{ margin: '0 0 1rem 0' }}>
          Edit your robots.txt file here.
        </Typography>
        <Textarea placeholder="Enter robots.txt content" ref={robotsContentRef} />
        <Button style={{ marginTop: '8px' }} onClick={sendData}>
          Save
        </Button>
        {alertVisible && (
          <Box position="fixed" top="16px" right="16px">
            <Alert closeLabel="Close" variant="success">
              Saved
            </Alert>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export { RobotsPage };
