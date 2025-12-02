import { ArrowDown, ArrowUp } from 'lucide-react';
import { useState } from 'react';
import { endPoints } from '../api/endpoints';
import { getApiCall } from '../api/methods';

const useSeoAnalysis = (activeIds) => {
  const [loading, setLoading] = useState(false);
  const [seoAnalysis, setSeoAnalysis] = useState({});

  const fetchSeoAnalysis = async () => {
    setLoading(true);
    try {
      const response = await getApiCall(
        endPoints.stories.storySeoAnalytics,
        activeIds
      );
      setSeoAnalysis(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeoButtonProps = (score) => {
    if (score <= 30) {
      return {
        color: 'error',
        arrow: ArrowDown,
        className: 'seo-rating-btn seo-error',
      };
    } else if (score <= 70) {
      return {
        color: 'warning',
        arrow: ArrowUp,
        className: 'seo-rating-btn seo-warning',
      };
    } else {
      return {
        color: 'success',
        arrow: ArrowUp,
        className: 'seo-rating-btn seo-success',
      };
    }
  };

  return { loading, seoAnalysis, fetchSeoAnalysis, getSeoButtonProps };
};

export default useSeoAnalysis; 