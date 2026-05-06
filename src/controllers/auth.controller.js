const authService = require('../services/auth.service');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { validateRegisterPayload, validateLoginPayload } = require('../utils/validators');

const register = asyncHandler(async (req, res) => {
  const validationError = validateRegisterPayload(req.body);
  if (validationError) throw new ApiError(400, validationError);

  const user = await authService.register(req.body);

  res.status(201).json({
    success: true,
    message: 'Kullanıcı başarıyla oluşturuldu.',
    data: user
  });
});

const login = asyncHandler(async (req, res) => {
  const validationError = validateLoginPayload(req.body);
  if (validationError) throw new ApiError(400, validationError);

  const result = await authService.login(req.body);

  res.status(200).json({
    success: true,
    message: 'Giriş başarılı.',
    data: result
  });
});

const profile = asyncHandler(async (req, res) => {
  const user = await authService.getProfile(req.user.sub);

  res.status(200).json({
    success: true,
    data: user
  });
});

module.exports = {
  register,
  login,
  profile
};
