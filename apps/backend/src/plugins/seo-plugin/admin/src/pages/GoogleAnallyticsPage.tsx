import { Box, Typography } from '@strapi/design-system';
import { useEffect, useState } from 'react';
import Chart from 'react-apexcharts';
import { useSeoData } from '../components/SeoContext';
import { fetchData } from '../utils/utils';

export const sliceDate = (date: string) => {
  return `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6, 8)}`;
};

const GoogleAnalyticsPage = () => {
  const [data, setData] = useState<any[]>([]);

  const { public_folder_location } = useSeoData();

  useEffect(() => {
    // fetch
    const fetchGoogleData = async () => {
      const response = await fetchData(public_folder_location + '/analytics');
      setData(response.data);
    };

    if (public_folder_location) {
      fetchGoogleData();
    }
  }, [public_folder_location]);

  return (
    <Box style={{ color: 'black' }} padding={8}>
      <Typography variant="alpha">Google Analytics Configuration</Typography>
      <Box paddingTop={4}>
        <Typography>Configure your Google Analytics settings here.</Typography>
      </Box>

      <Box paddingTop={4} style={{ width: '100%', height: 350 }}>
        <Chart
          options={{
            chart: {
              height: 350,
              type: 'area',
              fontFamily: 'Nunito, sans-serif',
              zoom: {
                enabled: true,
              },
              toolbar: {
                show: true,
                tools: {
                  download: true,
                  selection: false,
                  zoom: true,
                  zoomin: false,
                  zoomout: false,
                  pan: false,
                  reset: true,
                },
              },
            },

            dataLabels: {
              enabled: false,
            },
            stroke: {
              show: true,
              curve: 'smooth',
              width: 2,
              lineCap: 'square',
            },

            // colors: ['#000', '#000'],

            xaxis: {
              axisBorder: {
                show: false,
              },
              categories: data?.map((lead: any) => sliceDate(lead.date)) || [],
            },
            yaxis: {
              tickAmount: 7,
              labels: {
                offsetX: -10,
                style: {
                  fontSize: '12px',
                },
              },
            },

            legend: {
              position: 'top',
              horizontalAlign: 'left',
              fontSize: '12px',
              markers: {
                offsetX: -2,
              },
              itemMargin: {
                horizontal: 10,
                vertical: 5,
              },
            },
            tooltip: {
              marker: {
                show: true,
              },
              x: {
                show: false,
              },
            },
            fill: {
              type: 'gradient',
              gradient: {
                shadeIntensity: 1,
                gradientToColors: ['#fff', '#4945ff'],
                opacityFrom: 0.3,
                opacityTo: 0.2,
                stops: [0, 100],
              },
            },
          }}
          series={[
            {
              name: 'Active Users',
              data: data?.map((lead: any) => lead.activeUsers) || [],
              color: '#4945ff',
            },
          ]}
          type="area"
          height={350}
        />
      </Box>
    </Box>
  );
};

export { GoogleAnalyticsPage };
