const { Op } = require("sequelize");
const Meeting = require("../model/meeting.model");

async function checkConflict({ userId, startTime, endTime, excludeId }) {
  return Meeting.findOne({
    where: {
      userId,
      ...(excludeId && { id: { [Op.ne]: excludeId } }),
      startTime: { [Op.lt]: endTime },
      endTime: { [Op.gt]: startTime },
    },
  });
}

async function createMeeting(data) {
  const { userId, title, startTime, endTime } = data;

  if (!userId || !title || !startTime || !endTime) {
    throw new Error("userId, title, startTime and endTime are required");
  }

  if (new Date(startTime) >= new Date(endTime)) {
    throw new Error("startTime must be before endTime");
  }

  const conflict = await checkConflict({ userId, startTime, endTime });
  if (conflict) throw new Error("Time slot already booked");

  return Meeting.create({ userId, title, startTime, endTime });
}

async function getMeetings(filters) {
  const where = {};

  if (filters.userId) where.userId = filters.userId;

  if (filters.startDate && filters.endDate) {
    where.startTime = { [Op.gte]: filters.startDate };
    where.endTime = { [Op.lte]: filters.endDate };
  }

  return Meeting.findAll({ where });
}

async function getMeetingById(id) {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) throw new Error("Meeting not found");
  return meeting;
}

async function updateMeeting(id, data) {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) throw new Error("Meeting not found");

  const { title, startTime, endTime } = data;

  if (startTime && endTime && new Date(startTime) >= new Date(endTime)) {
    throw new Error("startTime must be before endTime");
  }

  const conflict = await checkConflict({
    userId: meeting.userId,
    startTime: startTime || meeting.startTime,
    endTime: endTime || meeting.endTime,
    excludeId: id,
  });

  if (conflict) throw new Error("Time slot already booked");

  await meeting.update({ title, startTime, endTime });
  return meeting;
}

// 🆕 DELETE
async function deleteMeeting(id) {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) throw new Error("Meeting not found");
  await meeting.destroy();
}

module.exports = {
  createMeeting,
  checkConflict,
  getMeetings,
  getMeetingById,
  updateMeeting,
  deleteMeeting,
};
