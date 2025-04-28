type SendFileDataProps = {
  url: string;
  fileContent: string;
  fileName: string;
};

export const sendFileData = async (params: SendFileDataProps) => {
  try {
    const { url, fileContent, fileName } = params;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileName,
        fileContent,
      }),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    return await response.json();
  } catch (error) {
    console.error('Error:', error);
    alert(`Failed to update file ${error}`);
  }
};

export const fetchData = async (url: string) => {
  try {
    const response = await fetch(url, { method: 'GET' });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    return await response.json();
  } catch (error) {
    console.error('Error:', error);
    alert(`Failed to fetch file ${error}`);
  }
};
