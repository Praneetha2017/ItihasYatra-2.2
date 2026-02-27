import { createContext, useContext, useState, useEffect } from "react";

const PortalDataContext = createContext();

export const PortalDataProvider = ({ children }) => {

  /* ================= GUIDE REQUESTS ================= */
  const [guideRequests, setGuideRequests] = useState(() => {
    const saved = localStorage.getItem("guideRequests");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  /* ================= SAFETY ALERTS ================= */
  const [safetyAlerts, setSafetyAlerts] = useState(() => {
    const saved = localStorage.getItem("safetyAlerts");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  /* ================= EXPLORE DATA ================= */
  const [exploreData, setExploreData] = useState(() => {
    const saved = localStorage.getItem("exploreData");
    try {
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  /* ================= ADD ITEM ================= */
  const addExploreItem = ({ state, domain, title, image, description }) => {
    setExploreData(prev => {
      const updated = { ...prev };

      if (!updated[state]) updated[state] = {};
      if (!Array.isArray(updated[state][domain])) {
        updated[state][domain] = [];
      }

      updated[state][domain].push({
        title,
        image,
        description
      });

      return updated;
    });
  };

  /* ================= DELETE ITEM ================= */
  const deleteExploreItem = (state, domain, index) => {
    setExploreData(prev => {
      const updated = { ...prev };

      if (
        updated[state] &&
        Array.isArray(updated[state][domain])
      ) {
        updated[state][domain] =
          updated[state][domain].filter((_, i) => i !== index);
      }

      return updated;
    });
  };

  /* ================= UPDATE ITEM ================= */
  const updateExploreItem = (state, domain, index, updatedItem) => {
    setExploreData(prev => {
      const updated = { ...prev };

      if (
        updated[state] &&
        Array.isArray(updated[state][domain]) &&
        updated[state][domain][index]
      ) {
        updated[state][domain][index] = {
          title: updatedItem.title,
          image: updatedItem.image,
          description: updatedItem.description
        };
      }

      return updated;
    });
  };

  /* ================= PERSIST TO LOCAL STORAGE ================= */
  useEffect(() => {
    localStorage.setItem("guideRequests", JSON.stringify(guideRequests));
  }, [guideRequests]);

  useEffect(() => {
    localStorage.setItem("safetyAlerts", JSON.stringify(safetyAlerts));
  }, [safetyAlerts]);

  useEffect(() => {
    localStorage.setItem("exploreData", JSON.stringify(exploreData));
  }, [exploreData]);

  return (
    <PortalDataContext.Provider
      value={{
        guideRequests,
        setGuideRequests,
        safetyAlerts,
        setSafetyAlerts,
        exploreData,
        addExploreItem,
        deleteExploreItem,
        updateExploreItem
      }}
    >
      {children}
    </PortalDataContext.Provider>
  );
};

export const usePortalData = () => useContext(PortalDataContext);