import { useEffect, useState } from "react";
import type { MarketingMetric } from "@/domain/MarketingMetric";

export const usePolling = (url: string, interval: number) => {
  const [data, setData] = useState<MarketingMetric[]>([]);
  const [lastFetch, setLastFetch] = useState<Date>(new Date());
  const [status, setStatus] = useState<"updated" | "fetching">("fetching");

  useEffect(() => {
    const fetchData = () => {
      setStatus("fetching");
      fetch(url)
        .then((res) => res.json())
        .then((data) => {
          setData(data.data);
          setLastFetch(new Date());
        })
        .finally(() => {
          setStatus("updated");
        });
    };

    fetchData();
    const intervalId: NodeJS.Timeout = setInterval(fetchData, interval);

    return () => clearInterval(intervalId);
  }, [url, interval]);

  return { data, lastFetch, status };
};
