import { upsertUser, getProfileByUid, updatePreferences } from '../models/userModel.js';

export async function syncUser(req, res, next) {
  try {
    const { displayName, email } = req.body || {};
    const user = await upsertUser({
      uid: req.user.uid,
      email: email || req.user.email,
      displayName: displayName || req.user.displayName
    });
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

export async function getProfile(req, res, next) {
  try {
    let profile = await getProfileByUid(req.user.uid);
    if (!profile) {
      profile = await upsertUser({
        uid: req.user.uid,
        email: req.user.email,
        displayName: req.user.displayName
      });
    }
    res.json({ profile });
  } catch (err) {
    next(err);
  }
}

export async function savePreferences(req, res, next) {
  try {
    const { displayName, learningLevel, reduceMotion, learningReminders } = req.body || {};
    const profile = await updatePreferences(req.user.uid, {
      displayName,
      learningLevel,
      reduceMotion,
      learningReminders
    });
    res.json({ profile });
  } catch (err) {
    next(err);
  }
}
