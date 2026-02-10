const meetingService = require("../service/meeting.service");

async function createMeeting(req, res) {
  try {
    const meeting = await meetingService.createMeeting(req.body);
    return res.status(201).json(meeting);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function getMeetings(req, res) {
  try {
    const meetings = await meetingService.getMeetings(req.query);
    return res.status(200).json(meetings);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getMeetingById(req, res) {
  try {
    const meeting = await meetingService.getMeetingById(req.params.id);
    return res.status(200).json(meeting);
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
}

async function updateMeeting(req, res) {
  try {
    const meeting = await meetingService.updateMeeting(
      req.params.id,
      req.body
    );
    return res.status(200).json(meeting);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

// 🆕 DELETE
async function deleteMeeting(req, res) {
  try {
    await meetingService.deleteMeeting(req.params.id);
    return res.status(204).send();
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
}

module.exports = {
  createMeeting,
  getMeetings,
  getMeetingById,
  updateMeeting,
  deleteMeeting,
};
