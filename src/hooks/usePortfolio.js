import { useEffect, useState } from "react";
import { fetchPortfolio } from "../api/portfolioApi";

export const usePortfolio = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetchPortfolio()
      .then((res) => {
        if (!active) return;

        // normalize (avoid undefined crashes)
        setData({
          ...res,
          projects: res.projects || [],
          skills: res.skills || {},
          experience: res.experience || [],
          education: res.education || [],
          testimonials: res.testimonials || [],
          stats: res.stats || []
        });

        setLoading(false);
      })
      .catch(() => setLoading(false));

    return () => (active = false);
  }, []);

  return { data, loading };
};