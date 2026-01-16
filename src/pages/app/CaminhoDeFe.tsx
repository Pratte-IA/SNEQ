import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TrailList from './fe/TrailList';
import TrailDetail from './fe/TrailDetail';
import TrailSubSelect from './fe/TrailSubSelect';
import TrailCommitment from './fe/TrailCommitment';
import TrailDay from './fe/TrailDay';

export default function CaminhoDeFe() {
  return (
    <Routes>
      <Route index element={<TrailList />} />
      <Route path="trilha/:trailId" element={<TrailDetail />} />
      <Route path="trilha/:trailId/escolher" element={<TrailSubSelect />} />
      <Route path="trilha/:trailId/compromisso" element={<TrailCommitment />} />
      <Route path="trilha/:trailId/dia/:dayNumber" element={<TrailDay />} />
      <Route path="trilha/:trailId/:subTrailId/compromisso" element={<TrailCommitment />} />
      <Route path="trilha/:trailId/:subTrailId/dia/:dayNumber" element={<TrailDay />} />
    </Routes>
  );
}
