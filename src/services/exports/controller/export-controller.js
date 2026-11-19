import response from '../../../utils/response.js';
import ExportService from '../producers/export-service.js';

export const exportApplications = async (req, res) => {
  const { targetEmail } = req.validated;

  const message = {
    userId: req.user.id,
    targetEmail,
  };

  await ExportService.sendMessage(
    'export:applications',
    JSON.stringify(message),
  );
  return response(res, 201, 'Permintaan export lamaran dalam antrean');
};
